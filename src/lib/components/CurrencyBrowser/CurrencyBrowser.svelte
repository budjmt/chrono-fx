<script lang="ts">
	import { tick, untrack } from 'svelte';
	import { SvelteSet } from 'svelte/reactivity';
	import { browse, DEFAULT_FILTERS, type BrowseFilters } from '#lib/data/browse.js';
	import type { CurrencyIndex } from '#lib/data/catalog.js';
	import { TIER_INFO, TIERS } from '#lib/domain/reliability.js';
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
	import type { Side } from '#lib/stores/converter.svelte.js';
	import type { Preferences } from '#lib/stores/prefs.svelte.js';
	import Dialog from '#lib/components/primitives/Dialog.svelte';
	import CurrencyCard, { KIND_LABELS, REGION_LABELS } from './CurrencyCard.svelte';
	import CurrencyDetail from './CurrencyDetail.svelte';

	/** S4: the advanced search dialog, a filterable, sortable grid of every currency. */
	let {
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
		history,
		territoryNames,
		imageCredits,
		selected,
		onchoose,
		onretry,
		ondetails,
		onretrydetails
	}: {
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
		history: History | undefined;
		territoryNames?: Record<string, string>;
		imageCredits?: ImageCredit[];
		selected: Record<Side, CurrencyId>;
		onchoose: (side: Side, id: CurrencyId) => void;
		onretry: () => void;
		/** A detail view opened: load the article text and the citations. */
		ondetails: () => void;
		onretrydetails: () => void;
	} = $props();

	let f = $state<BrowseFilters>({ ...DEFAULT_FILTERS });

	const REGIONS = Object.entries(REGION_LABELS) as [Region, string][];
	// Only the kinds the catalog has.
	const kinds = $derived(
		(Object.keys(KIND_LABELS) as CurrencyKind[]).filter((k) => index.all.some((c) => c.kind === k))
	);

	const favorites = $derived(new SvelteSet(prefs.favorites));
	const results = $derived(browse(index, f, { summary, favorites }));
	const active = $derived(
		(f.region !== 'all' ? 1 : 0) +
			(f.status !== 'all' ? 1 : 0) +
			(f.kind !== 'all' ? 1 : 0) +
			(f.from !== undefined || f.to !== undefined ? 1 : 0) +
			(f.minTier !== 'D' ? 1 : 0) +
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

	// ── Rendering in batches: a card costs ~1 ms, so draw a screenful, then more on scroll. ──
	const PAGE = 24;
	let limit = $state(PAGE);
	let sentinel: HTMLElement | undefined = $state();
	let grid: HTMLElement | undefined = $state();
	$effect(() => {
		// A new search or filter starts again from the top.
		void JSON.stringify(f);
		untrack(() => (limit = PAGE));
	});
	$effect(() => {
		if (!sentinel) return;
		const io = new IntersectionObserver(
			(entries) => {
				if (entries.some((e) => e.isIntersecting)) limit += PAGE * 2;
			},
			{ rootMargin: '600px 0px' }
		);
		io.observe(sentinel);
		return () => io.disconnect();
	});
	const shown = $derived(results.slice(0, limit));

	/** A year box: blank or an integer; anything else is ignored. */
	function year(v: string): number | undefined {
		const n = Number(v);
		return v.trim() && Number.isInteger(n) ? n : undefined;
	}

	function reset() {
		f = { ...DEFAULT_FILTERS, query: f.query, sort: f.sort };
	}

	const scroller = () => grid?.closest<HTMLElement>('.body') ?? undefined;

	/** Show `id`'s card: clear filters that hide it, scroll to it and flash it. */
	async function jump(id: CurrencyId) {
		view = undefined;
		if (!results.some((c) => c.id === id)) f = { ...DEFAULT_FILTERS };
		await tick();
		const i = results.findIndex((c) => c.id === id);
		if (i >= limit) limit = i + PAGE;
		await tick();
		const card = grid?.querySelector<HTMLElement>(`[data-id="${CSS.escape(id)}"]`);
		if (!card) return;
		card.scrollIntoView({ block: 'center' });
		card.focus({ preventScroll: true });
		card.classList.remove('flash');
		void card.offsetWidth;
		card.classList.add('flash');
	}

	function byIssuer(territory: string) {
		view = undefined;
		f = { ...f, issuer: territory };
		void tick().then(() => scroller()?.scrollTo({ top: 0 }));
	}

	// ── Detail view, inside the dialog; the grid keeps its place underneath. ──
	let view = $state<CurrencyId>();
	let savedScroll = 0;
	/** The card the details were opened from, to return focus to. */
	let origin: CurrencyId | undefined;
	const viewed = $derived(view ? index.get(view) : undefined);

	// Opened for one currency: straight to its details.
	$effect(() => {
		if (open && detail) untrack(() => void showDetails(detail));
	});

	/** Open `id`'s details; from another currency's details, the grid's place is kept. */
	async function showDetails(id: CurrencyId) {
		// An earlier code (AFA) is shown as its currency (AFN).
		id = index.entry(id)?.id ?? id;
		if (!view) {
			savedScroll = scroller()?.scrollTop ?? 0;
			origin = id;
		}
		view = id;
		ondetails();
		await tick();
		scroller()?.scrollTo({ top: 0 });
		document.getElementById('detail-title')?.focus();
	}

	async function back() {
		const id = origin ?? view;
		view = undefined;
		await tick();
		scroller()?.scrollTo({ top: savedScroll });
		const card = grid?.querySelector<HTMLElement>(`[data-id="${CSS.escape(id ?? '')}"]`);
		// Where the list was, unless that doesn't show the card just viewed (details opened from
		// the main screen, or the dialog reopened): then bring the card into view.
		card?.scrollIntoView({ block: 'nearest' });
		card
			?.querySelector<HTMLElement>('button[aria-label^="Details"]')
			?.focus({ preventScroll: true });
	}
</script>

{#snippet controls()}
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
	<!-- Every filter and the sort order on one line, each named above its control. -->
	<div class="filters" role="group" aria-label="Filters and sorting">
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
						title={t === 'D'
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
							{t === 'D' ? 'Any' : `${TIER_INFO[t].label}${t === 'A' ? ' only' : ' or better'}`}
						</span>
					</label>
				{/each}
			</span>
		</fieldset>
		<div class="field">
			<label class="name" for="browse-sort">Sort</label>
			<select id="browse-sort" bind:value={f.sort}>
				<option value="match">Best match</option>
				<option value="name">Name</option>
				<option value="code">Code</option>
				<option value="start">Start year</option>
			</select>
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
	id="browser"
	title="Browse currencies"
	wide
	bind:open
	header={viewed ? undefined : controls}
	onclose={() => (view = undefined)}
>
	{#if viewed}
		<CurrencyDetail
			currency={viewed}
			summary={summary?.currencies[viewed.id]}
			{details}
			{detailsError}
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
			onback={back}
			onjump={showDetails}
			onissuer={byIssuer}
			onretry={onretrydetails}
		/>
	{/if}
	<div hidden={!!viewed}>
		<p class="status" role="status">
			{results.length}
			{results.length === 1 ? 'currency' : 'currencies'}
			{#if f.minTier !== 'D' && !summary && !summaryError}
				· loading reliability data…
			{/if}
		</p>
		{#if summaryError}
			<p class="error">
				{summaryError}
				<button type="button" onclick={onretry}>Retry</button>
			</p>
		{/if}

		{#if results.length}
			<ul class="grid" bind:this={grid}>
				{#each shown as c (c.id)}
					<li>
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
					</li>
				{/each}
			</ul>
			{#if limit < results.length}
				<p class="more" bind:this={sentinel}>
					<button type="button" onclick={() => (limit += PAGE * 2)}>
						Show more ({results.length - limit} left)
					</button>
				</p>
			{/if}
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
	.search {
		display: block;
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
		white-space: nowrap;
	}
	.reset:disabled {
		opacity: 0.45;
		cursor: default;
	}
	.reset,
	.error button,
	.more button {
		padding: 0.35rem 0.7rem;
		border: 1.5px solid var(--rule);
		border-radius: var(--radius-sm);
		background: var(--surface);
		color: inherit;
		font: inherit;
		font-weight: 600;
		cursor: pointer;
	}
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
	.grid > li {
		/* Off-screen cards skip layout and paint until scrolled to. */
		content-visibility: auto;
		contain-intrinsic-size: auto 18rem;
	}
	.grid :global(article:focus) {
		outline: 3px solid var(--focus);
		outline-offset: 2px;
	}
	.more {
		margin: 1rem 0 0;
		text-align: center;
	}
	.empty {
		font-family: var(--serif);
		font-style: italic;
		color: var(--text-muted);
	}
</style>
