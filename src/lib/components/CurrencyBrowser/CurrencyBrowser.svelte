<script lang="ts">
	import { flushSync, tick, untrack } from 'svelte';
	import { SvelteSet } from 'svelte/reactivity';
	import { browse, DEFAULT_FILTERS, type BrowseFilters, type SortKey } from '#lib/data/browse.js';
	import { COMMON, type CurrencyIndex } from '#lib/data/catalog.js';
	import { LOWEST_TIER, TIER_INFO, TIERS } from '#lib/domain/reliability.js';
	import type {
		CurrencyId,
		CurrencyKind,
		Details,
		History,
		ImageCredit,
		Region,
		Summary
	} from '#lib/domain/types.js';
	import { meetsTier, territoryName } from '#lib/format/coverage.js';
	import type { AssetPack } from '#lib/domain/assets.js';
	import type { Side } from '#lib/stores/converter.svelte.js';
	import type { Preferences } from '#lib/stores/prefs.svelte.js';
	import { currencyLinks, setCurrencyLinks } from '#lib/components/primitives/currency-links.js';
	import Dialog from '#lib/components/primitives/Dialog.svelte';
	import CurrencyCard from './CurrencyCard.svelte';
	import { KIND_LABELS, REGION_LABELS } from './CurrencyTags.svelte';
	import CurrencyDetail from './CurrencyDetail.svelte';
	import { setCoverageWhy, type CoverageWhy } from './coverage-why.js';
	import { Layer } from '#lib/stores/layers.svelte.js';

	/** S4: the advanced search dialog, a filterable, sortable grid of every currency. */
	let {
		id = 'browser',
		over = false,
		open = $bindable(false),
		side = 'from',
		locale,
		detail,
		index,
		prefs,
		summary,
		summaryError,
		details,
		detailsError,
		assets,
		assetsError,
		history,
		territoryNames,
		imageCredits,
		selected,
		onchoose,
		onretry,
		ondetails,
		onretrydetails,
		coverageWhy
	}: {
		/** There can be two: one opened from the map, which may itself have been opened from the other. */
		id?: string;
		/** Opened over the map at a currency's details: Back from those is to the map, not the grid. */
		over?: boolean;
		open?: boolean;
		side?: Side;
		/** The reader's locale, for numbers in the details. */
		locale?: string;
		/** Open at this currency's details (the details button beside a picker). */
		detail?: CurrencyId;
		index: CurrencyIndex;
		prefs: Preferences;
		summary: Summary | undefined;
		summaryError: string | undefined;
		details: Details | undefined;
		detailsError: string | undefined;
		/** Digital assets' prices, asked for with `ondetails` when one's page opens. */
		assets?: AssetPack;
		assetsError?: string;
		history: History | undefined;
		territoryNames?: Record<string, string>;
		imageCredits?: ImageCredit[];
		selected: Record<Side, CurrencyId>;
		onchoose: (side: Side, id: CurrencyId) => void;
		onretry: () => void;
		/** A detail view opened: load the article text and the citations. */
		ondetails: (id: CurrencyId) => void;
		onretrydetails: (id: CurrencyId) => void;
		/** Why a stretch of a coverage line has its tier, for its flyout. */
		coverageWhy?: CoverageWhy;
	} = $props();
	// The page's, which doesn't change.
	// svelte-ignore state_referenced_locally
	if (coverageWhy) setCoverageWhy(coverageWhy);

	let f = $state<BrowseFilters>({ ...DEFAULT_FILTERS });

	const REGIONS = Object.entries(REGION_LABELS) as [Region, string][];
	// Only the kinds the catalog has.
	const kinds = $derived(
		(Object.keys(KIND_LABELS) as CurrencyKind[]).filter((k) => index.all.some((c) => c.kind === k))
	);

	const favorites = $derived(new SvelteSet(prefs.favorites));
	/**
	 * First under "Best match", as in the picker; as they were when the dialog opened, so marking a
	 * favourite doesn't move its card away.
	 */
	let first = $state.raw<CurrencyId[]>(COMMON);
	$effect.pre(() => {
		if (open) first = untrack(() => [...prefs.favorites, ...prefs.recents, ...COMMON]);
	});
	const names = {
		region: (r: Region) => REGION_LABELS[r],
		territory: (t: string) => territoryName(t, territoryNames)
	};
	const results = $derived(browse(index, f, { summary, favorites, first, names }));
	const active = $derived(
		(f.region !== 'all' ? 1 : 0) +
			(f.status !== 'all' ? 1 : 0) +
			(f.kind !== 'all' ? 1 : 0) +
			(f.from !== undefined || f.to !== undefined ? 1 : 0) +
			(f.minTier !== LOWEST_TIER ? 1 : 0) +
			(f.issuer ? 1 : 0) +
			(f.favoritesOnly ? 1 : 0)
	);
	/** Every issuer in the catalog, by name, for the country filter. */
	/** Each continent's subregions among the currencies (CLDR), by name. */
	const subregions = $derived.by(() => {
		// Built anew each time, not kept: no reactive map needed.
		// eslint-disable-next-line svelte/prefer-svelte-reactivity
		const out = new Map<string, { code: string; name: string }[]>();
		for (const c of index.all) {
			if (!c.subregion) continue;
			const list = out.get(c.region) ?? [];
			if (!list.some((s) => s.code === c.subregion!.code)) list.push(c.subregion);
			out.set(c.region, list);
		}
		for (const list of out.values()) list.sort((a, b) => a.name.localeCompare(b.name));
		return out;
	});
	const countries = $derived(
		[...new Set(index.all.flatMap((c) => c.issuers))]
			.map((code) => ({ code, name: territoryName(code, territoryNames) }))
			.sort((a, b) => a.name.localeCompare(b.name, 'en'))
	);
	const nameOf = (id: CurrencyId) => index.get(id)?.name ?? id;

	/** On a phone the filters fold away under the search; elsewhere they always show. */
	let filtersOpen = $state(false);

	// ── Cards made as they come near, and taken down as they go. A card costs ~1 ms to make
	// (several on a phone) and is some 70 elements, so each currency has a light placeholder in
	// the grid, one element, and its card is there only within three screens of view: made
	// before it's scrolled to, and taken down again once it's further off, back to a placeholder
	// of the card's own height, so nothing moves. Every card's place is there from the start:
	// going to one far down (a lineage link, back from details) makes only the cards around it.
	// All of them at once (25,000 elements) made Firefox take seconds to open or close a dialog
	// over the details, which it restyles the whole page for.
	/**
	 * Made on opening, before the placeholders can be seen: about a screenful, as the dialog fits
	 * them (cards are at least 17rem wide and about 19rem tall), from 4 on a phone to 9 or so.
	 */
	function screenful() {
		const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
		// The dialog's size (Dialog, wide), less its padding.
		const width = Math.min(64 * rem, innerWidth - 2 * rem) - 2 * rem;
		const height = Math.min(46 * rem, innerHeight);
		const columns = Math.max(1, Math.floor(width / (17.75 * rem)));
		return Math.min(12, columns * Math.ceil(height / (19 * rem)));
	}
	let grid: HTMLElement | undefined = $state();
	const made = new SvelteSet<CurrencyId>();
	$effect.pre(() => {
		// Opened at a currency's details: none yet, the grid is out of sight.
		if (open && !detail)
			untrack(() => results.slice(0, screenful()).forEach((c) => made.add(c.id)));
	});
	/**
	 * A new search, filter or order (favourites and recents first, as they were when it opened)
	 * starts again from the top with a screenful of cards. The rest go back to placeholders
	 * first, and only then does the grid (`listed`) take the new order, a moment later but before
	 * it's drawn: so it moves placeholders, not every card made (moving hundreds of cards took
	 * most of a second on a phone). Compared by value: leaving the details makes the filter
	 * controls again, and they write the same filters back.
	 */
	const orderKey = $derived(JSON.stringify(f) + first.join());
	let shownKey = untrack(() => orderKey);
	let listed = $state.raw(untrack(() => results));
	$effect.pre(() => {
		const next = results;
		const key = orderKey;
		untrack(() => {
			if (key === shownKey) return void (listed = next);
			shownKey = key;
			const keep = new Set(next.slice(0, screenful()).map((c) => c.id));
			[...made].forEach((id) => keep.has(id) || made.delete(id));
			keep.forEach((id) => made.add(id));
			heights.clear();
			queueMicrotask(() => (listed = results));
		});
	});
	/** After a change of filters: the cards taken down, then the grid in its new order. */
	const settled = async () => {
		await tick();
		await tick();
	};
	$effect(() => {
		void orderKey;
		untrack(() => scroller()?.scrollTo({ top: 0 }));
	});
	const slot = (id: CurrencyId | undefined) =>
		id
			? (grid?.querySelector<HTMLElement>(`[data-slot="${CSS.escape(id)}"]`) ?? undefined)
			: undefined;
	/** Make `id`'s card now, and return it. */
	function make(id: CurrencyId | undefined) {
		if (!id || !slot(id)) return undefined;
		if (!made.has(id)) flushSync(() => made.add(id));
		return slot(id)?.querySelector<HTMLElement>('[data-id]') ?? undefined;
	}

	/** Near the view, but not in it: made a few a frame, so scrolling stays smooth. */
	// Bookkeeping only, never shown: no reactive set needed.
	// eslint-disable-next-line svelte/prefer-svelte-reactivity
	const due = new Set<CurrencyId>();
	/** Gone further off: taken down a few a frame. */
	// eslint-disable-next-line svelte/prefer-svelte-reactivity
	const away = new Set<CurrencyId>();
	/**
	 * The height of each card taken down, for its placeholder: read when `made` changes, so not
	 * reactive itself. A card not made yet has the placeholder's estimate (.slot).
	 */
	// eslint-disable-next-line svelte/prefer-svelte-reactivity
	const heights = new Map<CurrencyId, number>();
	let observers: IntersectionObserver[] = [];
	$effect(() => {
		if (!grid) return;
		// Measured against what scrolls (the dialog, not the window), so the margin counts.
		const root = scroller();
		const near = new IntersectionObserver(
			(entries) => {
				for (const e of entries) {
					const id = (e.target as HTMLElement).dataset.slot as CurrencyId;
					// Drawn while near; further off, skipped (see .grid > li).
					e.target.classList.toggle('near', e.isIntersecting);
					if (e.isIntersecting) {
						away.delete(id);
						if (!made.has(id)) due.add(id);
					} else {
						due.delete(id);
						if (made.has(id)) away.add(id);
					}
				}
				if (due.size || away.size) makeSoon();
			},
			{ root, rootMargin: '300% 0px' }
		);
		// In view: made at once, whatever the budget.
		const inView = new IntersectionObserver(
			(entries) => {
				for (const e of entries)
					if (e.isIntersecting) made.add((e.target as HTMLElement).dataset.slot as CurrencyId);
			},
			{ root }
		);
		observers = [near, inView];
		for (const li of grid.children) observers.forEach((o) => o.observe(li));
		return () => {
			observers.forEach((o) => o.disconnect());
			observers = [];
			due.clear();
		};
	});
	const watch = (li: HTMLElement) => {
		observers.forEach((o) => o.observe(li));
		return () => observers.forEach((o) => o.unobserve(li));
	};
	/** A placeholder as tall as its card was. */
	const slotHeight = (id: CurrencyId) => {
		const h = made.has(id) ? undefined : heights.get(id);
		return h ? `${h}px` : undefined;
	};

	/** Work for when the browser has nothing else to do (Safari has no idle callbacks: a pause). */
	const idle = (f: IdleRequestCallback): number =>
		typeof requestIdleCallback === 'function'
			? requestIdleCallback(f)
			: window.setTimeout(() => f({ didTimeout: false, timeRemaining: () => 8 }), 100);

	let frameId = 0;
	function makeSoon() {
		frameId ||= requestAnimationFrame(() => {
			frameId = 0;
			takeDown();
			// Within a few milliseconds a frame; the rest wait for the next.
			const end = performance.now() + 6;
			for (const id of due) {
				due.delete(id);
				if (!made.has(id)) flushSync(() => made.add(id));
				if (performance.now() > end) break;
			}
			if (due.size || away.size) makeSoon();
		});
	}
	/**
	 * The cards gone far off, each back to a placeholder of its height: all measured first, then
	 * all taken down, so the page is laid out once. Not while the details cover the grid (it's
	 * out of view, so nothing seems near), nor the card with the focus.
	 */
	function takeDown() {
		if (viewed || !away.size) return;
		const gone: CurrencyId[] = [];
		for (const id of away) {
			const li = slot(id);
			if (li && made.has(id) && !li.contains(document.activeElement)) {
				// Exactly: rounded to a pixel, a page of them shifted what was in view.
				heights.set(id, li.getBoundingClientRect().height);
				gone.push(id);
			}
		}
		away.clear();
		if (gone.length) flushSync(() => gone.forEach((id) => made.delete(id)));
	}

	/** A year box: blank or an integer; anything else is ignored. */
	function year(v: string): number | undefined {
		const n = Number(v);
		return v.trim() && Number.isInteger(n) ? n : undefined;
	}

	function reset() {
		f = { ...DEFAULT_FILTERS, query: f.query, sort: f.sort, desc: f.desc };
	}

	/** What scrolls the grid: the dialog's body, or on a small screen the whole dialog. */
	function scroller(): HTMLElement | undefined {
		for (let e = grid?.parentElement; e; e = e.parentElement)
			if (/auto|scroll/.test(getComputedStyle(e).overflowY)) return e;
		return undefined;
	}

	const frame = () =>
		new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));

	/**
	 * Bring `card` to the middle. The placeholders around it have an estimated height; once in
	 * view they become cards of their real one and move it. Scroll again until it stays put.
	 */
	async function centre(card: HTMLElement) {
		for (let i = 0; i < 6; i++) {
			card.scrollIntoView({ block: 'center' });
			const top = card.getBoundingClientRect().top;
			await frame();
			if (!card.isConnected || Math.abs(card.getBoundingClientRect().top - top) < 1) return;
		}
	}

	/** Show `id`'s card: clear filters that hide it, scroll to it and flash it. */
	async function jump(id: CurrencyId) {
		// An earlier code (AFA) is on its currency's card (AFN).
		id = index.entry(id)?.id ?? id;
		leaveDetails();
		if (!results.some((c) => c.id === id)) f = { ...DEFAULT_FILTERS, sort: f.sort, desc: f.desc };
		await settled();
		const card = make(id);
		if (!card) return;
		card.focus({ preventScroll: true });
		await centre(card);
		card.classList.remove('flash');
		void card.offsetWidth;
		card.classList.add('flash');
	}

	/** Every currency of a territory: a search or filter left from before would hide some. */
	async function byIssuer(territory: string) {
		leaveDetails();
		f = { ...DEFAULT_FILTERS, sort: f.sort, desc: f.desc, issuer: territory };
		await settled();
		scroller()?.scrollTo({ top: 0 });
		document.getElementById('browse-country')?.focus();
	}

	/** The widest used and the latest first are what those orders are for. */
	const DESC_FIRST: SortKey[] = ['countries', 'end'];
	function setSort(sort: SortKey) {
		f.sort = sort;
		f.desc = DESC_FIRST.includes(sort);
	}
	const SORT_LABELS: [SortKey, string][] = [
		['match', 'Best match'],
		['name', 'Name'],
		['code', 'Code'],
		['start', 'Start year'],
		['end', 'End year'],
		['region', 'Region'],
		['country', 'Country'],
		['countries', 'Number of countries']
	];

	// ── Detail view, inside the dialog; the grid keeps its place underneath. ──
	/** The currencies whose details were opened in turn, the one shown last; Back goes down it. */
	let trail = $state<CurrencyId[]>([]);
	const view = $derived(trail.at(-1));
	let savedScroll = 0;
	/** The card the details were opened from, to return focus to. */
	let origin: CurrencyId | undefined;
	const viewed = $derived(view ? index.get(view) : undefined);

	// A currency named in here is shown here.
	const outer = currencyLinks();
	if (outer)
		setCurrencyLinks({
			get names() {
				return outer.names;
			},
			nameOf: outer.nameOf,
			open: (id) => void showDetails(id)
		});

	/**
	 * The browser's Back (a phone's back gesture) goes back through the currencies viewed, then
	 * to the grid, then closes the dialog: an entry each for the dialog and each currency.
	 */
	let direct = false;
	// svelte-ignore state_referenced_locally
	const layer = new Layer(id, (depth) => {
		if (depth === 0 || (depth === 1 && direct)) {
			trail = [];
			open = false;
		} else if (depth - 1 < trail.length) {
			trail = trail.slice(0, depth - 1);
			if (trail.length) void showTop();
			else void toGrid();
		}
	});
	$effect(() => {
		if (!open) return;
		untrack(() => {
			void layer.push(() => open);
			direct = over && !!detail;
			// Opened for one currency: straight to its details; otherwise at the top of the grid.
			if (detail) void showDetails(detail);
			else void tick().then(() => scroller()?.scrollTo({ top: 0 }));
		});
	});
	function closed() {
		layer.pop();
		trail = [];
		savedScroll = 0;
		heights.clear();
		tearDown();
	}

	/**
	 * Closing: the cards are taken down a few at a time when the browser is idle, not all at once
	 * as the dialog closes, which held it on screen (the dialog keeps them till then). Reopened
	 * before that's done, it keeps those still up.
	 */
	let tearing = $state(false);
	function tearDown() {
		tearing = true;
		const step = (deadline: IdleDeadline) => {
			if (open) return void (tearing = false);
			for (const id of [...made]) {
				if (deadline.timeRemaining() < 3) return void idle(step);
				flushSync(() => made.delete(id));
			}
			tearing = false;
		};
		idle(step);
	}
	/** Back to the grid, from details opened anywhere along the trail. */
	function leaveDetails() {
		layer.pop(trail.length);
		trail = [];
		direct = false;
	}

	/** Open `id`'s details; from another currency's details, the grid's place is kept. */
	async function showDetails(id: CurrencyId) {
		// An earlier code (AFA) is shown as its currency (AFN).
		id = index.entry(id)?.id ?? id;
		if (id === view) return;
		if (!view) {
			savedScroll = scroller()?.scrollTop ?? 0;
			origin = id;
		}
		trail = [...trail, id];
		void layer.push(() => open && trail.includes(id));
		ondetails(id);
		await showTop();
	}
	async function showTop() {
		await tick();
		scroller()?.scrollTo({ top: 0 });
		document.getElementById('detail-title')?.focus();
	}

	/** The details' own Back button: the currency viewed before, or the grid. */
	function back() {
		layer.pop(1);
		trail = trail.slice(0, -1);
		if (trail.length) void showTop();
		else void toGrid();
	}

	async function toGrid() {
		const id = origin ?? view;
		await tick();
		const box = scroller();
		box?.scrollTo({ top: savedScroll });
		// Not made yet if the details were opened from the main screen.
		const card = make(id);
		// Where the list was, unless that doesn't show the card just viewed (details opened from
		// the main screen, or the dialog reopened): then bring the card to the middle.
		if (card && box) {
			const r = card.getBoundingClientRect();
			const v = box.getBoundingClientRect();
			if (r.top < v.top || r.bottom > v.bottom) {
				card
					.querySelector<HTMLElement>('button[aria-label^="Details"]')
					?.focus({ preventScroll: true });
				await centre(card);
				return;
			}
		}
		card
			?.querySelector<HTMLElement>('button[aria-label^="Details"]')
			?.focus({ preventScroll: true });
	}
</script>

{#snippet controls()}
	<div class="top">
		<label class="search">
			<span class="visually-hidden">Search currencies</span>
			<input
				type="search"
				bind:value={f.query}
				placeholder="Search code, name, country or symbol"
				autocomplete="off"
				spellcheck="false"
			/>
		</label>
		<button
			type="button"
			class="filters-toggle"
			class:set={active > 0}
			aria-expanded={filtersOpen}
			aria-controls="browse-filters"
			onclick={() => (filtersOpen = !filtersOpen)}
		>
			<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 5h14M6 10h8M8.5 15h3" /></svg>
			Filters{active ? ` (${active})` : ''}
		</button>
	</div>
	<!-- Every filter and the sort order on one line, each named above its control. -->
	<div
		id="browse-filters"
		class="filters"
		class:folded={!filtersOpen}
		role="group"
		aria-label="Filters and sorting"
	>
		<div class="field">
			<label class="name" for="browse-region">Region</label>
			<select id="browse-region" bind:value={f.region} class:set={f.region !== 'all'}>
				<option value="all">All</option>
				{#each REGIONS as [id, label] (id)}
					{@const subs = subregions.get(id)}
					{#if subs?.length}
						<optgroup {label}>
							<option value={id}>All of {id === 'americas' ? 'the Americas' : label}</option>
							{#each subs as sub (sub.code)}<option value={sub.code}>{sub.name}</option>{/each}
						</optgroup>
					{:else}<option value={id}>{label}</option>{/if}
				{/each}
			</select>
		</div>
		<div class="field">
			<label class="name" for="browse-country">Country</label>
			<select id="browse-country" class="country" bind:value={f.issuer} class:set={!!f.issuer}>
				<option value={undefined}>All</option>
				{#each countries as t (t.code)}<option value={t.code}>{t.name}</option>{/each}
			</select>
		</div>
		<div class="field">
			<label class="name" for="browse-status">Status</label>
			<select id="browse-status" bind:value={f.status} class:set={f.status !== 'all'}>
				<option value="all">Any</option>
				<option value="current">Current</option>
				<option value="historical">Historical</option>
			</select>
		</div>
		<div class="field">
			<label class="name" for="browse-type">Type</label>
			<select id="browse-type" bind:value={f.kind} class:set={f.kind !== 'all'}>
				<option value="all">All</option>
				{#each kinds as k (k)}<option value={k}>{KIND_LABELS[k]}</option>{/each}
			</select>
		</div>
		<fieldset class="field era" class:set={f.from !== undefined || f.to !== undefined}>
			<legend class="name">In use</legend>
			<span class="row">
				<input
					type="text"
					inputmode="numeric"
					aria-label="In use from year"
					placeholder="from"
					value={f.from ?? ''}
					oninput={(e) => (f.from = year(e.currentTarget.value))}
				/>
				<span aria-hidden="true">–</span>
				<input
					type="text"
					inputmode="numeric"
					aria-label="In use to year"
					placeholder="to"
					value={f.to ?? ''}
					oninput={(e) => (f.to = year(e.currentTarget.value))}
				/>
			</span>
		</fieldset>
		<!-- The same swatches as the year slider's legend: pick the lowest level to include. -->
		<fieldset class="field">
			<legend class="name">Reliability</legend>
			<span class="row tiers">
				{#each TIERS as t (t)}
					<label
						class="tier"
						class:included={meetsTier(t, f.minTier)}
						title={t === LOWEST_TIER
							? 'Any reliability'
							: `${TIER_INFO[t].label}${t === 'A' ? ' only' : ' or better'}`}
					>
						<input
							type="radio"
							class="overlay"
							name="browse-tier"
							value={t}
							bind:group={f.minTier}
						/>
						<i class="swatch tier-fill-{t}" aria-hidden="true"></i>
						<span class="letter" aria-hidden="true">{t}</span>
						<span class="visually-hidden">
							{t === LOWEST_TIER
								? 'Any'
								: `${TIER_INFO[t].label}${t === 'A' ? ' only' : ' or better'}`}
						</span>
					</label>
				{/each}
			</span>
		</fieldset>
		<div class="field">
			<label class="name" for="browse-sort">Sort</label>
			<span class="sort">
				<select
					id="browse-sort"
					value={f.sort}
					onchange={(e) => setSort(e.currentTarget.value as SortKey)}
				>
					{#each SORT_LABELS as [id, label] (id)}<option value={id}>{label}</option>{/each}
				</select>
				<button
					type="button"
					class="direction"
					disabled={f.sort === 'match'}
					aria-label="Reverse the order"
					aria-pressed={f.desc}
					title={f.sort === 'match'
						? 'Best match has no reverse'
						: f.desc
							? 'Descending; click for ascending'
							: 'Ascending; click for descending'}
					onclick={() => (f.desc = !f.desc)}
				>
					<svg viewBox="0 0 16 16" aria-hidden="true">
						<path d={f.desc ? 'M8 2.5v11M3.5 9 8 13.5 12.5 9' : 'M8 13.5v-11M3.5 7 8 2.5 12.5 7'} />
					</svg>
				</button>
			</span>
		</div>
		<label class="fav" title="Favorites only">
			<input type="checkbox" class="overlay" bind:checked={f.favoritesOnly} />
			<svg viewBox="0 0 20 20" aria-hidden="true">
				<path
					d="M10 2.2l2.4 5 5.4.6-4 3.7 1.1 5.3L10 14.1l-4.9 2.7 1.1-5.3-4-3.7 5.4-.6z"
					stroke-linejoin="round"
				/>
			</svg>
			<span class="visually-hidden">Favorites only</span>
		</label>
		<!-- Always takes its place, so turning a filter on never pushes anything along. -->
		<button type="button" class="reset" disabled={!active} onclick={reset}>
			Clear{active ? ` (${active})` : ''}
		</button>
	</div>
{/snippet}

<Dialog
	{id}
	title="Browse currencies"
	note={viewed
		? 'Details'
		: `${results.length} ${results.length === 1 ? 'currency' : 'currencies'}`}
	wide
	keep={tearing}
	bind:open
	header={viewed ? undefined : controls}
	onclose={closed}
>
	{#if viewed}
		<CurrencyDetail
			currency={viewed}
			summary={summary?.currencies[viewed.id]}
			{details}
			{detailsError}
			{assets}
			{assetsError}
			{history}
			{territoryNames}
			{imageCredits}
			{locale}
			{nameOf}
			favorite={favorites.has(viewed.id)}
			{selected}
			{side}
			onchoose={(s) => onchoose(s, viewed.id)}
			onfavorite={() => prefs.toggleFavorite(viewed.id)}
			onback={() => {
				leaveDetails();
				void toGrid();
			}}
			previous={trail.length > 1 ? nameOf(trail.at(-2)!) : undefined}
			onprevious={back}
			onjump={showDetails}
			onissuer={byIssuer}
			onretry={() => onretrydetails(viewed.id)}
		/>
	{/if}
	<!-- Kept laid out behind the details, not removed from the layout (display: none), so going
	     back is quick. -->
	<div class="cards" class:away={!!viewed}>
		<!-- The count shows in the title bar; announced here as it changes. -->
		<p class="visually-hidden" role="status">
			{results.length}
			{results.length === 1 ? 'currency' : 'currencies'}
		</p>
		{#if f.minTier !== LOWEST_TIER && !summary && !summaryError}
			<p class="status">Loading reliability data…</p>
		{/if}
		{#if summaryError}
			<p class="error">
				{summaryError}
				<button type="button" onclick={onretry}>Retry</button>
			</p>
		{/if}

		{#if results.length}
			<ul class="grid" bind:this={grid}>
				{#each listed as c (c.id)}
					<li
						data-slot={c.id}
						class:slot={!made.has(c.id)}
						style:height={slotHeight(c.id)}
						aria-hidden={made.has(c.id) ? undefined : 'true'}
						{@attach watch}
					>
						{#if made.has(c.id)}
							<CurrencyCard
								currency={c}
								summary={summary?.currencies[c.id]}
								loading={!summary && !summaryError}
								{territoryNames}
								{nameOf}
								favorite={favorites.has(c.id)}
								{selected}
								{side}
								onchoose={(s) => onchoose(s, c.id)}
								onfavorite={() => prefs.toggleFavorite(c.id)}
								ondetails={() => showDetails(c.id)}
								onjump={jump}
								onissuer={byIssuer}
							/>
						{/if}
					</li>
				{/each}
			</ul>
		{:else}
			<p class="empty">
				No currencies match{f.query.trim() ? ` “${f.query.trim()}”` : ''}{active
					? ' with these filters'
					: ''}.
			</p>
		{/if}
	</div>
</Dialog>

<style>
	.top {
		display: flex;
		gap: 0.5rem;
	}
	.search {
		flex: 1;
		min-width: 0;
	}
	.filters-toggle {
		display: none;
		align-items: center;
		gap: 0.35rem;
		flex: none;
		padding: 0 0.7rem;
		border: 1.5px solid var(--border);
		border-radius: var(--radius-sm);
		background: var(--surface);
		color: inherit;
		font: inherit;
		font-size: 0.88rem;
		font-weight: 600;
		cursor: pointer;
	}
	.filters-toggle svg {
		width: 1rem;
		height: 1rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.7;
		stroke-linecap: round;
	}
	.filters-toggle[aria-expanded='true'] {
		border-color: var(--rule);
	}
	.filters-toggle.set {
		border-color: var(--accent);
		color: var(--accent);
	}
	.search input {
		width: 100%;
		padding: 0.6rem 0.7rem;
		border: 1.5px solid var(--rule);
		border-radius: var(--radius-sm);
		background: var(--surface);
		color: inherit;
		font: inherit;
	}
	.search input:placeholder-shown {
		text-overflow: ellipsis;
	}
	fieldset {
		margin: 0;
		padding: 0;
		border: 0;
		min-width: 0;
	}
	.filters {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		gap: 0.45rem 0.55rem;
		margin-top: 0.55rem;
		font-size: 0.85rem;
	}
	.field {
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
		min-width: 0;
	}
	.name {
		float: none;
		padding: 0;
		font-size: 0.62rem;
		font-weight: 600;
		font-stretch: 85%;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--text-muted);
	}
	.row {
		display: flex;
		align-items: center;
		gap: 0.2rem;
		height: 2rem;
	}
	select,
	.era input {
		height: 2rem;
		padding: 0 0.3rem;
		border: 1.5px solid var(--border);
		border-radius: var(--radius-sm);
		background: var(--surface);
		color: var(--text);
		font: inherit;
		font-size: 0.82rem;
	}
	/* Each select only as wide as its current choice ("All" is narrow). */
	select {
		field-sizing: content;
		min-width: 3.4rem;
		max-width: 10rem;
	}
	/* A filter that is narrowing the list. */
	select.set,
	.era.set input {
		border-color: var(--accent);
	}
	.era input {
		width: 3.4rem;
		font-family: var(--mono);
		text-align: center;
	}
	.sort {
		display: flex;
	}
	.sort select {
		border-radius: var(--radius-sm) 0 0 var(--radius-sm);
	}
	.direction {
		display: grid;
		place-items: center;
		width: 1.9rem;
		height: 2rem;
		padding: 0;
		border: 1.5px solid var(--border);
		border-left: 0;
		border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
		background: var(--surface);
		color: var(--text);
		cursor: pointer;
	}
	.direction:disabled {
		color: var(--text-muted);
		cursor: default;
	}
	.direction:disabled svg {
		opacity: 0.4;
	}
	.direction svg {
		width: 0.95rem;
		height: 0.95rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.7;
	}
	.tiers {
		gap: 0.1rem;
	}
	/* Swatch over its letter, like a key. */
	.tier {
		position: relative;
		display: inline-flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 0.05rem;
		height: 2rem;
		padding: 0 0.2rem;
		border: 1.5px solid transparent;
		border-radius: var(--radius-sm);
		font-family: var(--mono);
		font-size: 0.66rem;
		font-weight: 600;
		line-height: 1;
		color: var(--text-muted);
		cursor: pointer;
	}
	/* The real control covers its label, invisibly: it takes the clicks and the focus. */
	.overlay {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		margin: 0;
		opacity: 0;
		cursor: pointer;
	}
	/* Levels left out by the minimum are faded. */
	.tier:not(.included) {
		opacity: 0.35;
	}
	.tier:has(input:checked) {
		border-color: var(--accent);
		color: var(--text);
	}
	.tier:has(input:focus-visible),
	.fav:has(input:focus-visible) {
		outline: 2px solid var(--focus);
		outline-offset: 1px;
	}
	.swatch {
		display: block;
		box-sizing: content-box;
		width: 18px;
		height: 12px;
		border: 1px solid var(--rule);
	}
	.fav {
		position: relative;
		display: inline-grid;
		place-items: center;
		width: 2rem;
		height: 2rem;
		border: 1.5px solid var(--border);
		border-radius: var(--radius-sm);
		color: var(--text-muted);
		cursor: pointer;
	}
	.fav svg {
		width: 1.15rem;
		height: 1.15rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.6;
	}
	.fav:has(input:checked) {
		border-color: var(--accent-2);
		color: var(--accent-2);
	}
	.fav:has(input:checked) svg {
		fill: currentColor;
	}
	.reset {
		height: 2rem;
		margin-left: auto;
		font-size: 0.8rem;
		color: var(--text-muted);
		white-space: nowrap;
	}
	.reset:disabled {
		opacity: 0.45;
		cursor: default;
	}
	.error button,
	.status {
		margin: 0 0 0.75rem;
		font-size: 0.8rem;
		color: var(--text-muted);
	}
	.error {
		color: var(--negative);
	}
	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 17rem), 1fr));
		gap: 0.75rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}
	/* Cards out of view skip layout and paint until they come within three screens (near):
	   drawn then, so a quick scroll meets them ready. */
	.grid > li {
		content-visibility: auto;
		contain-intrinsic-size: auto 19rem;
	}
	.grid > li:global(.near) {
		content-visibility: visible;
	}
	/* A card not made yet, drawn as its skeleton: the header band, then bars where the name,
	   tags and details go, and the two buttons. Backgrounds only, so a placeholder stays one
	   element; and still: an animation on each of hundreds of them made opening the dialog
	   several times slower. */
	.grid > li.slot {
		--bar: color-mix(in oklab, var(--text) 9%, var(--surface));
		--b: linear-gradient(var(--bar), var(--bar));
		/* Darker on the header band. */
		--h: linear-gradient(var(--head-bar), var(--head-bar));
		--head-bar: color-mix(in oklab, var(--text) 18%, var(--surface));
		height: 19rem;
		border: 1.5px solid var(--border);
		border-top-width: 5px;
		border-radius: var(--radius-sm);
		background:
			var(--h) 0.8rem 1.2rem / 2rem 1.2rem,
			var(--h) 3.3rem 1.3rem / 4.5rem 1rem,
			var(--b) 0.8rem 4.3rem / 55% 1.2rem,
			var(--b) 0.8rem 6.2rem / 62% 0.95rem,
			var(--b) 0.8rem 8rem / 78% 0.7rem,
			var(--b) 0.8rem 9.5rem / 64% 0.7rem,
			var(--b) 0.8rem 11rem / 72% 0.7rem,
			var(--b) 0.8rem 12.5rem / 58% 0.7rem,
			var(--b) 0.8rem calc(100% - 0.75rem) / calc(50% - 1.15rem) 2.1rem,
			var(--b) calc(100% - 0.8rem) calc(100% - 0.75rem) / calc(50% - 1.15rem) 2.1rem,
			linear-gradient(var(--bar), var(--bar)) 0 0 / 100% 3.4rem,
			var(--surface);
		background-repeat: no-repeat;
	}
	/* Out of sight and of the accessibility tree, its layout kept for coming back. */
	.cards.away {
		content-visibility: hidden;
		contain-intrinsic-size: 0 0;
	}
	.grid :global(article:focus) {
		outline: 3px solid var(--focus);
		outline-offset: 2px;
	}
	@media (max-width: 43.99rem), (max-height: 30rem) {
		.filters-toggle {
			display: inline-flex;
		}
		.filters.folded {
			display: none;
		}
	}
	/* Four to a line, then the rest, all big enough for a finger. */
	@media (max-width: 43.99rem) {
		.filters {
			gap: 0.5rem;
		}
		.field:has(> select) {
			flex: 1 1 auto;
		}
		select {
			width: 100%;
			max-width: none;
		}
		select,
		.era input,
		.row,
		.direction,
		.tier,
		.fav,
		.reset {
			height: 2.5rem;
		}
		.sort select {
			width: auto;
			field-sizing: content;
		}
		.fav,
		.direction {
			width: 2.5rem;
		}
		.tier {
			padding: 0 0.35rem;
		}
	}
	.empty {
		font-family: var(--serif);
		font-style: italic;
		color: var(--text-muted);
	}
</style>
