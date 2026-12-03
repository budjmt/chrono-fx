<script lang="ts">
	import { tick } from 'svelte';
	import { displayCode, firstYear, listName, type CurrencyIndex } from '#lib/data/catalog.js';
	import type { Currency, CurrencyId, Year } from '#lib/domain/types.js';
	import { currencySymbol, isIsoCode, NON_ISO_NOTE } from '#lib/format/currency.js';
	import CurrencyIcon from '#lib/components/primitives/CurrencyIcon.svelte';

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
			{ label: 'Current', items: rest.filter((c) => c.validTo === undefined) },
			{ label: 'Historical', items: rest.filter((c) => c.validTo !== undefined) }
		].filter((g) => g.items.length);
	});

	const flat = $derived(groups.flatMap((g) => g.items));
	const optionId = (i: number) => `${id}-opt-${i}`;

	async function show() {
		open = true;
		query = '';
		await tick();
		active = Math.max(
			0,
			flat.findIndex((c) => c.id === value)
		);
		input?.focus();
		scrollActive();
	}

	function hide(restoreFocus = true) {
		open = false;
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

	$effect(() => {
		// Reset the highlight whenever the query changes.
		void query;
		active = 0;
	});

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
			/>
			<span class="trigger-text" id="{id}-value">
				<span
					class="code"
					class:non-iso={!isIsoCode(shownCode)}
					title={isIsoCode(shownCode) ? undefined : NON_ISO_NOTE}
				>
					{displayCode(shownCode.id)}
				</span>
				<span class="name">{selected.name}</span>
			</span>
		{/if}
		<svg class="chevron" viewBox="0 0 20 20" aria-hidden="true">
			<path d="M5 7.5l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2" />
		</svg>
	</button>

	{#if open}
		<div class="panel">
			<input
				class="search"
				bind:this={input}
				bind:value={query}
				{onkeydown}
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
						<input type="checkbox" bind:checked={showAll} onchange={() => input?.focus()} />
						Show all
					</label>
				</div>
			{/if}
			<ul bind:this={listbox} id="{id}-listbox" role="listbox" aria-label={label} tabindex="-1">
				{#each groups as group, g (group.label)}
					{@const offset = groups.slice(0, g).reduce((n, x) => n + x.items.length, 0)}
					<li role="presentation" class="group-label" id="{id}-group-{g}">{group.label}</li>
					{#each group.items as c, i (c.id)}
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
							<CurrencyIcon currency={c} size="1.75rem" />
							<span
								class="code"
								class:non-iso={!isIsoCode(c)}
								title={isIsoCode(c) ? undefined : NON_ISO_NOTE}
							>
								{displayCode(c.id)}
							</span>
							<span class="name">{listName(c)}</span>
							{#if c.validTo !== undefined}
								<span class="years">{firstYear(c) ?? '?'}–{c.validTo}</span>
							{:else if firstYear(c) !== undefined}
								<span class="years">since {firstYear(c)}</span>
							{/if}
						</li>
					{/each}
				{:else}
					<li role="presentation" class="empty">No currencies match “{query}”.</li>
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
		text-decoration: underline dotted;
		text-underline-offset: 0.2em;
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
		padding: 0.5rem 0.75rem;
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
		grid-template-columns: auto 3.25rem 1fr auto;
		align-items: center;
		gap: 0.6rem;
		padding: 0.4rem 0.75rem;
		border-left: 3px solid transparent;
		cursor: pointer;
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
	[role='option'] .name {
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
			grid-template-columns: auto 2.6rem 1fr auto;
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
