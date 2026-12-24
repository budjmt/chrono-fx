<script lang="ts">
	import { flushSync, onMount, tick } from 'svelte';
	import { displayCode, firstYear, listName, type CurrencyIndex } from '#lib/data/catalog.js';
	import { formatYear, formatYears } from '#lib/domain/period.js';
	import type { Currency, CurrencyId, Year } from '#lib/domain/types.js';
	import { currencySymbol, codeNote, isIsoCode } from '#lib/format/currency.js';
	import CurrencyIcon from '#lib/components/primitives/CurrencyIcon.svelte';
	import { Layer } from '#lib/stores/layers.svelte.js';

	interface Props {
		id: string;
		label: string;
		value: CurrencyId;
		/** The code in use for the side's year, when the currency had several (AFA for AFN in 1990). */
		era?: CurrencyId;
		/** The side's pinned year, for the symbol on the badge then. */
		year?: Year;
		index: CurrencyIndex;
		/** Restrict selectable currencies (e.g. those with rates). */
		filter?: (c: Currency) => boolean;
		/**
		 * S3: a default narrowing the user can switch off ("In use in 1975"), applied on top of
		 * `filter`.
		 */
		scope?: { label: string; test: (c: Currency) => boolean };
		/** Shown at the top when the query is empty, in this order (S2), each without repeats. */
		favorites?: CurrencyId[];
		recents?: CurrencyId[];
		common?: CurrencyId[];
		onchange: (id: CurrencyId) => void;
		/** Open the advanced search dialog (S4) for this side. */
		onbrowse?: () => void;
	}

	let {
		id,
		label,
		value,
		era,
		year,
		index,
		filter,
		scope,
		favorites = [],
		recents = [],
		common = [],
		onchange,
		onbrowse
	}: Props = $props();

	let showAll = $state(false);
	const test = $derived.by(() => {
		const narrow = scope && !showAll ? scope.test : undefined;
		if (!filter && !narrow) return undefined;
		return (c: Currency) => (!filter || filter(c)) && (!narrow || narrow(c));
	});

	let open = $state(false);
	let query = $state('');
	let active = $state(0);
	let root: HTMLDivElement | undefined = $state();
	let trigger: HTMLButtonElement | undefined = $state();
	let input: HTMLInputElement | undefined = $state();
	let listbox: HTMLUListElement | undefined = $state();

	const selected = $derived(index.get(value));
	/** Whose code to show: the side's year's, for a currency known by several. */
	const shownCode = $derived((era && index.get(era)) || selected!);

	interface Group {
		label: string;
		items: Currency[];
	}

	const groups: Group[] = $derived.by(() => {
		const results = index.search(query, test);
		if (query.trim()) {
			const label = `${results.length} result${results.length === 1 ? '' : 's'}`;
			return results.length ? [{ label, items: results }] : [];
		}
		// S2: favorites, recent and common first, then current, then historical (results are
		// already in that order). Each currency appears once, in the first group that has it.
		// A plain Set: built and discarded within this derivation.
		// eslint-disable-next-line svelte/prefer-svelte-reactivity
		const seen = new Set<CurrencyId>();
		const pick = (ids: CurrencyId[]) =>
			ids
				.map((c) => index.get(c))
				.filter((c): c is Currency => {
					if (!c || seen.has(c.id) || (test && !test(c))) return false;
					seen.add(c.id);
					return true;
				});
		const top = [
			{ label: 'Favorites', items: pick(favorites) },
			{ label: 'Recent', items: pick(recents) },
			{ label: 'Common', items: pick(common) }
		];
		const rest = results.filter((c) => !seen.has(c.id));
		return [
			...top,
			{ label: 'Current', items: rest.filter((c) => c.validTo === undefined && !c.asset) },
			{ label: 'Digital assets', items: rest.filter((c) => c.asset) },
			{ label: 'Historical', items: rest.filter((c) => c.validTo !== undefined) }
		].filter((g) => g.items.length);
	});

	const flat = $derived(groups.flatMap((g) => g.items));
	const optionId = (i: number) => `${id}-opt-${i}`;

	// ── Building the list ahead: making its rows takes far longer than showing them (over a
	// second on a phone), so they are made while the page is idle, a few at a time, and kept. ──
	const FIRST_ROWS = 24;
	let built = $state(false);
	/** The groups in the page. While closed they follow `groups` only once it settles. */
	let shown = $state.raw<Group[]>([]);
	/** How many rows are in the page so far. */
	let rows = $state(0);
	const count = (gs: Group[]) => gs.reduce((n, g) => n + g.items.length, 0);

	/** Safari has no idle callbacks: a pause, then a few milliseconds' work. */
	const whenIdle = (f: (deadline: IdleDeadline) => void) => {
		if (!window.requestIdleCallback) {
			const t = setTimeout(() => {
				const end = performance.now() + 8;
				f({ didTimeout: false, timeRemaining: () => Math.max(0, end - performance.now()) });
			}, 200);
			return () => clearTimeout(t);
		}
		const id = requestIdleCallback(f);
		return () => cancelIdleCallback(id);
	};

	onMount(() => {
		let cancel: (() => void) | undefined;
		let gone = false;
		// The badges' symbols are measured as they are made, so not before the fonts are in.
		void document.fonts?.ready.then(() => {
			if (!gone)
				cancel = whenIdle(() => {
					sheet = byFinger();
					if (sheet) fit();
					built = true;
				});
		});
		return () => {
			gone = true;
			cancel?.();
		};
	});

	$effect.pre(() => {
		if (open) shown = groups;
	});
	$effect(() => {
		if (!built || open || groups === shown) return;
		const next = groups;
		let cancel: (() => void) | undefined;
		// Not at every year a slider passes.
		const timer = setTimeout(() => {
			cancel = whenIdle(() => {
				// After a search most rows are gone: make them again in pieces, too.
				rows = Math.min(rows, count(shown));
				shown = next;
			});
		}, 400);
		return () => {
			clearTimeout(timer);
			cancel?.();
		};
	});
	$effect(() => {
		if (rows >= count(shown)) return;
		// A row at a time, a few each time the browser is idle: a row takes several milliseconds,
		// and a dozen at once held up a click for a tenth of a second (more on a phone) for the
		// first seconds after the page loaded. (Each row made runs this again, which only moves
		// the next call along.)
		if (!open)
			return whenIdle((deadline) => {
				// No more than about 10 ms in all, though the browser may offer 50.
				const end = performance.now() + 10;
				do flushSync(() => rows++);
				while (
					!open &&
					rows < count(shown) &&
					performance.now() < end &&
					deadline.timeRemaining() > 4
				);
			});
		let timer: ReturnType<typeof setTimeout> | undefined;
		// After the frame is drawn, not before it.
		const frame = requestAnimationFrame(() => {
			timer = setTimeout(() => (rows += FIRST_ROWS));
		});
		return () => {
			cancelAnimationFrame(frame);
			clearTimeout(timer);
		};
	});

	// Closed and complete: scrolled to the currency chosen, so those rows are laid out too.
	$effect(() => {
		if (open || !built || !listbox || rows < count(shown)) return;
		const at = shown.flatMap((g) => g.items).findIndex((c) => c.id === value);
		const list = listbox;
		return whenIdle(() => {
			const row = list.querySelector<HTMLElement>(`#${CSS.escape(optionId(Math.max(0, at)))}`);
			// Not scrollIntoView, which would move the page as well.
			if (row) list.scrollTop = row.offsetTop - list.offsetTop - list.clientHeight / 2;
		});
	});

	/** By finger the list opens as a sheet over the page, without the on-screen keyboard. */
	let sheet = $state(false);
	const byFinger = () => window.matchMedia?.('(pointer: coarse)').matches ?? false;
	/** The part of the window the sheet can use: what the on-screen keyboard leaves. */
	let room = $state<{ top: number; height: number; typing: boolean }>();
	function fit() {
		const v = window.visualViewport;
		if (!v) return;
		// Zoomed in, the visible part is small for another reason: take the whole window.
		const whole = v.scale > 1.01;
		room = whole
			? { top: 0, height: innerHeight, typing: false }
			: { top: v.offsetTop, height: v.height, typing: v.height < innerHeight * 0.8 };
	}
	$effect(() => {
		const v = window.visualViewport;
		if (!open || !sheet || !v) return;
		v.addEventListener('resize', fit);
		v.addEventListener('scroll', fit);
		return () => {
			v.removeEventListener('resize', fit);
			v.removeEventListener('scroll', fit);
		};
	});

	/** Back closes the list, as it would a page (a phone's back gesture most of all). */
	// svelte-ignore state_referenced_locally
	const layer = new Layer(id, () => {
		if (open) hide(false);
	});

	async function show() {
		void layer.push(() => open);
		sheet = byFinger();
		query = '';
		active = Math.max(
			0,
			flat.findIndex((c) => c.id === value)
		);
		rows = Math.max(rows, active + FIRST_ROWS);
		// Before the list shows, so it is laid out once.
		if (sheet) fit();
		open = true;
		await tick();
		// Focusing the search brings up the keyboard, over most of the list: on a phone that waits
		// until the search is tapped.
		if (sheet) listbox?.focus({ preventScroll: true });
		else input?.focus();
		scrollActive();
	}

	function hide(restoreFocus = true) {
		layer.pop();
		open = false;
		query = '';
		if (restoreFocus) trigger?.focus();
	}

	function choose(c: Currency | undefined) {
		if (!c) return;
		onchange(c.id);
		hide();
	}

	async function scrollActive() {
		await tick();
		listbox
			?.querySelector(`#${CSS.escape(optionId(active))}`)
			?.scrollIntoView({ block: 'nearest' });
	}

	function move(delta: number) {
		if (!flat.length) return;
		active = Math.min(flat.length - 1, Math.max(0, active + delta));
		rows = Math.max(rows, active + 1);
		scrollActive();
	}

	function onkeydown(e: KeyboardEvent) {
		switch (e.key) {
			case 'ArrowDown':
				move(1);
				break;
			case 'ArrowUp':
				move(-1);
				break;
			case 'PageDown':
				move(10);
				break;
			case 'PageUp':
				move(-10);
				break;
			case 'Enter':
				choose(flat[active]);
				break;
			case 'Escape':
				hide();
				break;
			case 'Tab':
				// Moving on to "Show all" or "Browse all" keeps the panel; leaving closes it
				// (onfocusout).
				return;
			default:
				return;
		}
		e.preventDefault();
	}

	function onfocusout(e: FocusEvent) {
		if (open && root && !root.contains(e.relatedTarget as Node | null)) hide(false);
	}

	/** Another search starts again from its best match. */
	function onsearch() {
		active = 0;
		rows = FIRST_ROWS;
	}

	$effect(() => {
		// Keep the highlight on an existing option when the list shrinks ("Show all" off), so
		// aria-activedescendant never names a missing id and Enter still chooses something.
		if (active > flat.length - 1) active = Math.max(0, flat.length - 1);
	});
</script>

<div class="picker" bind:this={root} {onfocusout}>
	<span class="visually-hidden" id="{id}-label">{label}</span>
	<button
		bind:this={trigger}
		type="button"
		class="trigger"
		aria-haspopup="listbox"
		aria-expanded={open}
		aria-labelledby="{id}-label {id}-value"
		onclick={() => (open ? hide() : show())}
	>
		{#if selected}
			<!-- The currency's picture, with the symbol of the year (BYR's Br, the lira's YTL in 2006). -->
			<CurrencyIcon
				currency={shownCode === selected && year === undefined
					? selected
					: { ...selected, symbol: currencySymbol(shownCode, year), sign: undefined }}
				view="inside"
			/>
			<span class="trigger-text" id="{id}-value">
				<span class="code" class:non-iso={!isIsoCode(shownCode)} title={codeNote(shownCode)}>
					{displayCode(shownCode.id)}
				</span>
				<span class="name">{selected.name}</span>
			</span>
		{/if}
		<svg class="chevron" viewBox="0 0 20 20" aria-hidden="true">
			<path d="M5 7.5l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2" />
		</svg>
	</button>

	{#if built || open}
		<!-- The list has the focus when opened by finger; keys then still work from it. -->
		<div
			class="panel"
			class:closed={!open}
			inert={!open}
			aria-hidden={!open}
			class:sheet
			class:typing={sheet && room?.typing}
			style:--top={room ? `${room.top}px` : undefined}
			style:--height={room ? `${room.height}px` : undefined}
			onkeydown={(e) => {
				if (e.target === listbox || e.key === 'Escape') onkeydown(e);
			}}
		>
			{#if sheet}<button type="button" class="close" aria-label="Close" onclick={() => hide()}>
					<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3.5 3.5 9 9M12.5 3.5l-9 9" /></svg>
				</button>{/if}
			<input
				class="search"
				bind:this={input}
				bind:value={query}
				{onkeydown}
				oninput={onsearch}
				type="text"
				role="combobox"
				aria-expanded="true"
				aria-controls="{id}-listbox"
				aria-activedescendant={flat.length ? optionId(active) : undefined}
				aria-autocomplete="list"
				aria-label="Search currencies"
				placeholder="Search code, name, country or symbol"
				autocomplete="off"
				spellcheck="false"
			/>
			{#if scope}
				<div class="scope">
					<span class="showing">Showing {showAll ? 'all currencies' : scope.label}</span>
					<!-- Keep focus in the search box so clicking the label doesn't close the panel; the
					     checkbox itself stays keyboard-operable. -->
					<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
					<label onmousedown={(e) => e.preventDefault()}>
						<input
							type="checkbox"
							bind:checked={showAll}
							onchange={() => {
								if (!sheet) input?.focus();
							}}
						/>
						Show all
					</label>
				</div>
			{/if}
			<ul bind:this={listbox} id="{id}-listbox" role="listbox" aria-label={label} tabindex="-1">
				{#each shown as group, g (g)}
					{@const offset = shown.slice(0, g).reduce((n, x) => n + x.items.length, 0)}
					{#if offset < rows}
						<li role="presentation" class="group-label" id="{id}-group-{g}">{group.label}</li>
					{/if}
					{#each group.items.slice(0, Math.max(0, rows - offset)) as c, i (c.id)}
						{@const n = offset + i}
						<!-- svelte-ignore a11y_click_events_have_key_events (keyboard handled on the combobox input) -->
						<li
							id={optionId(n)}
							role="option"
							aria-selected={n === active}
							aria-describedby="{id}-group-{g}"
							class:active={n === active}
							class:current={c.id === value}
							onmousedown={(e) => e.preventDefault()}
							onclick={() => choose(c)}
							onmousemove={() => (active = n)}
						>
							<CurrencyIcon currency={c} size="1.75rem" view="inside" />
							<span
								class="code"
								class:non-iso={!isIsoCode(c)}
								class:long={displayCode(c.id).length > 5}
								title={codeNote(c)}
							>
								{displayCode(c.id)}
							</span>
							<span class="name">{listName(c)}</span>
							{#if c.validTo !== undefined}
								<span class="years">{formatYears(firstYear(c), c.validTo)}</span>
							{:else if firstYear(c) !== undefined}
								<!-- An asset's first price, not when it began. -->
								<span class="years">
									{c.asset ? 'prices from' : 'since'}
									{formatYear(firstYear(c)!)}
								</span>
							{/if}
						</li>
					{/each}
				{:else}
					{#if open}
						<li role="presentation" class="empty">No currencies match “{query}”.</li>
					{/if}
				{/each}
			</ul>
			{#if onbrowse}
				<button
					type="button"
					class="browse"
					onmousedown={(e) => e.preventDefault()}
					onclick={() => {
						hide(false);
						onbrowse();
					}}
				>
					Browse all currencies, with filters…
				</button>
			{/if}
		</div>
	{/if}
</div>

<style>
	/* This app's own code for a pre-ISO currency, not an ISO 4217 one. */
	.code.non-iso {
		font-style: italic;
		text-decoration: underline dotted 1px;
		text-underline-offset: 0.15em;
	}
	.picker {
		position: relative;
	}
	.scope {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.25rem 0.75rem;
		padding: 0.4rem 0.75rem;
		border-bottom: 1px solid var(--border);
		font-size: 0.8rem;
	}
	.showing {
		color: var(--text-muted);
	}
	.scope label {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		font-weight: 600;
		white-space: nowrap;
		cursor: pointer;
	}
	.scope input {
		margin: 0;
		accent-color: var(--accent);
	}
	.trigger {
		display: flex;
		align-items: center;
		gap: 0.7rem;
		width: 100%;
		min-height: 3.4rem;
		padding: 0.4rem 0.75rem;
		border: 1.5px solid var(--border);
		border-radius: var(--radius-sm);
		background: var(--surface);
		color: inherit;
		font: inherit;
		text-align: left;
		cursor: pointer;
		transition: border-color 0.15s;
	}
	.trigger:hover,
	.trigger[aria-expanded='true'] {
		border-color: var(--rule);
	}
	.trigger-text {
		display: flex;
		flex-direction: column;
		min-width: 0;
		flex: 1;
		/* Room between a code's dotted underline and the name. */
		gap: 0.2rem;
		line-height: 1.2;
	}
	.trigger .code {
		font-family: var(--mono);
		font-weight: 600;
		letter-spacing: 0.02em;
	}
	.trigger .name {
		font-family: var(--serif);
		font-size: 0.95rem;
		color: var(--text-muted);
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
	.chevron {
		width: 1.1rem;
		height: 1.1rem;
		flex: none;
		color: var(--text-muted);
		transition: transform 0.15s;
	}
	[aria-expanded='true'] .chevron {
		transform: rotate(180deg);
		color: var(--accent);
	}
	.panel {
		position: absolute;
		z-index: 20;
		top: calc(100% + 0.35rem);
		left: 0;
		right: 0;
		min-width: min(22rem, calc(100vw - 2rem));
		border: 1.5px solid var(--rule);
		border-radius: var(--radius-sm);
		background: var(--surface);
		box-shadow: var(--shadow-pop);
		overflow: hidden;
	}
	/* Laid out, ready to show, but clipped away whole (and inert). Faster to undo than display or
	   visibility, which would mean styling every row again. Its rendering is kept but skipped
	   (content-visibility), so restyling the whole page, as opening or closing any dialog does,
	   passes over its rows: that halves the time those take. */
	.panel.closed {
		clip-path: inset(100%);
		content-visibility: hidden;
	}
	/* Over the page, as tall as the window or what the keyboard leaves of it. */
	.panel.sheet {
		position: fixed;
		z-index: 50;
		top: calc(var(--top, 0px) + 0.5rem);
		left: 0.5rem;
		right: 0.5rem;
		display: flex;
		flex-direction: column;
		max-width: 40rem;
		min-width: 0;
		height: calc(var(--height, 100dvh) - 1rem);
		margin-inline: auto;
		box-shadow: 0 0 0 100vmax rgb(0 0 0 / 0.45);
	}
	.sheet > * {
		flex: none;
	}
	.sheet ul {
		flex: 1 1 0;
		min-height: 0;
		max-height: none;
	}
	.sheet ul:focus {
		outline: none;
	}
	.sheet .search {
		padding-right: 3.25rem;
	}
	/* Every line for the list while the keyboard is up. */
	.typing .browse {
		display: none;
	}
	.close {
		position: absolute;
		top: 0;
		right: 0;
		display: grid;
		place-items: center;
		width: 3rem;
		height: 3rem;
		border: 0;
		background: none;
		color: inherit;
		cursor: pointer;
	}
	.close svg {
		width: 1.1rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.8;
	}
	.search {
		width: 100%;
		padding: 0.75rem;
		border: 0;
		border-bottom: 1.5px solid var(--rule);
		background: var(--surface-2);
		color: inherit;
		font: inherit;
	}
	.search:placeholder-shown {
		text-overflow: ellipsis;
	}
	.search::placeholder {
		color: var(--text-muted);
	}
	.search:focus-visible {
		outline: none;
		box-shadow: inset 0 -3px 0 var(--accent);
	}
	ul {
		list-style: none;
		margin: 0;
		padding: 0 0 0.25rem;
		max-height: min(22rem, 55vh);
		overflow-y: auto;
		overscroll-behavior: contain;
	}
	.group-label {
		position: sticky;
		top: 0;
		z-index: 1;
		padding: 0.55rem 0.75rem 0.3rem;
		border-bottom: 1px solid var(--border);
		background: var(--surface);
		font-size: 0.68rem;
		font-weight: 600;
		font-stretch: 85%;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--accent);
	}
	[role='option'] {
		display: grid;
		/* One width for every row's code, so the names line up: wide enough for the longest code
		   (DENARIUS, KHR-1953) set as .long below. */
		grid-template-columns: auto 3.75rem 1fr auto;
		align-items: center;
		gap: 0.6rem;
		padding: 0.4rem 0.75rem;
		border-left: 3px solid transparent;
		cursor: pointer;
		/* Rows out of view are laid out and drawn only when scrolled to: their symbols are in dozens
		   of scripts, and laying all of them out made the list slow to open. */
		content-visibility: auto;
		contain-intrinsic-size: auto 1.75rem;
		/* The badge's ring and shadow reach just past the row. */
		overflow-clip-margin: 4px;
	}
	[role='option'] + [role='option'] {
		border-top: 1px solid color-mix(in srgb, var(--border) 50%, transparent);
	}
	[role='option'].active {
		border-left-color: var(--accent);
		background: var(--surface-2);
	}
	[role='option'].current .code {
		color: var(--accent);
	}
	[role='option'] .code {
		font-weight: 600;
		font-family: var(--mono);
		font-size: 0.9rem;
	}
	/* The app's own longer codes, smaller and condensed to keep to the column on one line. */
	[role='option'] .code.long {
		font-size: var(--long-code-size, 0.8rem);
		font-stretch: 75%;
		white-space: nowrap;
	}
	[role='option'] .name {
		min-width: 0;
		font-family: var(--serif);
		font-size: 1.02rem;
		/* Long names in full, on two lines if need be. */
		line-height: 1.15;
		overflow-wrap: anywhere;
	}
	.years {
		font-family: var(--mono);
		font-size: 0.75rem;
		color: var(--text-muted);
	}
	.browse {
		display: block;
		width: 100%;
		padding: 0.6rem 0.75rem;
		border: 0;
		border-top: 1.5px solid var(--rule);
		background: var(--surface-2);
		color: var(--accent);
		font: inherit;
		font-size: 0.85rem;
		font-weight: 600;
		text-align: left;
		cursor: pointer;
	}
	.browse:hover {
		text-decoration: underline;
	}
	@media (max-width: 43.99rem) {
		.panel {
			min-width: 0;
		}
		[role='option'] {
			min-height: 2.75rem;
		}
	}
	@media (max-width: 24.49rem) {
		[role='option'] {
			grid-template-columns: auto 3.4rem 1fr auto;
			--long-code-size: 0.72rem;
			gap: 0.5rem;
			padding-inline: 0.5rem;
		}
		.scope {
			flex-wrap: nowrap;
			gap: 0.4rem;
			padding-inline: 0.6rem;
			font-size: 0.76rem;
		}
	}
	@media (max-width: 22.49rem) {
		.trigger {
			gap: 0.45rem;
			padding-inline: 0.5rem;
		}
		/* The names need the room. */
		.years {
			display: none;
		}
	}
	.empty {
		padding: 1rem 0.75rem;
		font-family: var(--serif);
		font-style: italic;
		color: var(--text-muted);
	}
</style>
