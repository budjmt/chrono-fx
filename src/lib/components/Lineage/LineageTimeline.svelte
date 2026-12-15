<script lang="ts">
	import { onMount, tick } from 'svelte';
	import Dialog from '#lib/components/primitives/Dialog.svelte';
	import CurrencyLink from '#lib/components/primitives/CurrencyLink.svelte';
	import TierBadge from '#lib/components/primitives/TierBadge.svelte';
	import CurrencyCard from '#lib/components/CurrencyBrowser/CurrencyCard.svelte';
	import { displayCode, listName, normalize, type CurrencyIndex } from '#lib/data/catalog.js';
	import {
		lineageFamilies,
		lineageTimeline,
		type LineageDot,
		type LineageEvent,
		type RowPoint
	} from '#lib/domain/lineage-tree.js';
	import { formatDate, formatYear } from '#lib/domain/period.js';
	import { worstTier } from '#lib/domain/reliability.js';
	import type { CurrencyId, LineageLink, Summary } from '#lib/domain/types.js';
	import { territoryName } from '#lib/format/coverage.js';
	import type { Side } from '#lib/stores/converter.svelte.js';
	import type { Preferences } from '#lib/stores/prefs.svelte.js';

	/**
	 * Every currency's lineage on one timeline, oldest at the top. Each currency has a line, in a
	 * lane of its own, from its first changeover to its last; a dotted end means it was in use
	 * before, or went on after. At a changeover the predecessors' dots are above the successors',
	 * with a branch for each link: a split fans out in the colours of the new currencies, and a
	 * merge gathers in the colour of the one they became. Hovering over a dot names its currency;
	 * clicking it shows the currency's card. Each currency named in the text opens its details.
	 */
	let {
		open = $bindable(false),
		index,
		links,
		error,
		locale,
		onretry,
		summary,
		summaryError,
		territoryNames,
		prefs,
		selected,
		side,
		onchoose,
		ondetails
	}: {
		open?: boolean;
		index: CurrencyIndex;
		/** The lineage, once the history has loaded. */
		links?: readonly LineageLink[];
		error?: string;
		locale?: string;
		onretry: () => void;
		/** For the cards: coverage per currency. */
		summary?: Summary;
		summaryError?: string;
		territoryNames?: Record<string, string>;
		prefs: Preferences;
		selected: Record<Side, CurrencyId>;
		side: Side;
		onchoose: (side: Side, id: CurrencyId) => void;
		ondetails: (id: CurrencyId) => void;
	} = $props();

	const families = $derived(links ? lineageFamilies(links) : []);
	let query = $state('');

	const nameOf = (id: CurrencyId) => {
		const c = index.get(id);
		return c ? listName(c) : id;
	};
	/** With its years where the catalog gives them: the Russian rouble of 1991 and of 1998. */
	const fullName = (id: CurrencyId) => index.get(id)?.name ?? id;
	/** What a family is searched by: its currencies' codes, names and other names. */
	const haystacks = $derived(
		new Map(
			families.map((f) => [
				f,
				normalize(
					f.currencies
						.flatMap((id) => {
							const c = index.get(id);
							return [displayCode(id), c?.name ?? '', ...(c?.aliases ?? [])];
						})
						.join('\n')
				)
			])
		)
	);
	/** The families a search matches, whole: a currency with all it came from and became. */
	const shown = $derived.by(() => {
		const q = normalize(query.trim());
		return q ? families.filter((f) => haystacks.get(f)!.includes(q)) : families;
	});
	/** One timeline of what is shown, laid out again for a search, which needs fewer lanes. */
	const timeline = $derived(lineageTimeline(shown.flatMap((f) => f.links)));
	const currencyCount = $derived(families.reduce((n, f) => n + f.currencies.length, 0));

	// ── Geometry, in CSS pixels ────────────────────────────────────────────────
	let rem = $state(16);
	onMount(() => {
		rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
	});
	let boxWidth = $state(0);
	const narrow = $derived(boxWidth > 0 && boxWidth < 36 * rem);
	/** What the text needs beside the lanes: the date and a readable line. */
	const textWidth = $derived((narrow ? 12 : 24) * rem);
	/** A lane: as wide as there is room for, but never so narrow the lines run together. */
	const lane = $derived(
		Math.min(18, Math.max(11, (boxWidth - textWidth) / Math.max(timeline.width, 1)))
	);
	const gutter = $derived(timeline.width * lane + 8);
	const x = (l: number) => (l + 0.5) * lane;
	/** The predecessors' dots, level with the date. */
	const top = $derived((narrow ? 0.65 : 1.05) * rem);
	/** From the predecessors' dots down to the successors': more for branches that go further. */
	const drops = $derived(
		timeline.rows.map((r) => {
			const reach = Math.max(0, ...r.branches.map((b) => Math.abs(b.to - b.from)));
			return reach ? Math.min(2.6 * rem, Math.max(1.1 * rem, reach * lane * 0.3)) : 1.1 * rem;
		})
	);
	/** How far a dotted end runs. */
	const stub = $derived(0.8 * rem);

	let rowList = $state<HTMLOListElement>();
	let tops = $state<number[]>([]);
	let height = $state(0);
	function measure() {
		if (!rowList) return;
		tops = [...rowList.children].map((li) => (li as HTMLElement).offsetTop);
		height = rowList.offsetHeight;
	}
	$effect(() => {
		if (!rowList) return;
		const observer = new ResizeObserver(measure);
		observer.observe(rowList);
		return () => observer.disconnect();
	});
	$effect(() => {
		void timeline;
		void lane;
		void tick().then(measure);
	});
	const y = (p: RowPoint) => (tops[p.row] ?? 0) + top + (p.at === 'to' ? (drops[p.row] ?? 0) : 0);
	const measured = $derived(tops.length === timeline.rows.length && tops.length > 0);

	/** Neighbouring lanes in far-apart colours; a line of descent keeps its lane's. */
	const colour = (l: number) =>
		`oklch(var(--badge-l) var(--badge-c) ${((l * 137.508 + 25) % 360).toFixed(1)})`;

	function branchPath(from: number, to: number, row: number) {
		const y1 = y({ row, at: 'from' });
		const y2 = y({ row, at: 'to' });
		const mid = (y1 + y2) / 2;
		return `M${x(from)} ${y1}C${x(from)} ${mid} ${x(to)} ${mid} ${x(to)} ${y2}`;
	}

	// ── Hover and cards ────────────────────────────────────────────────────────
	let tip = $state<{ text: string; x: number; y: number }>();
	const label = (id: CurrencyId) => `${displayCode(id)} · ${fullName(id)}`;
	function showTip(d: LineageDot) {
		tip = { text: label(d.currency), x: x(d.lane), y: y(d) };
	}

	let pop = $state<HTMLElement>();
	let picked = $state<{ id: CurrencyId; anchor: HTMLElement }>();
	const card = $derived(picked ? index.entry(picked.id) : undefined);
	async function pick(id: CurrencyId, anchor: HTMLElement) {
		picked = { id, anchor };
		if (!pop) return;
		if (!pop.matches(':popover-open')) pop.showPopover();
		await tick();
		place();
	}
	/** Beside the dot, to its right where there is room; kept inside the viewport. */
	function place() {
		if (!pop || !picked) return;
		const b = picked.anchor.getBoundingClientRect();
		const p = pop.getBoundingClientRect();
		const margin = 8;
		const right = b.right + margin + p.width <= innerWidth - margin;
		const left = right ? b.right + margin : Math.max(margin, b.left - margin - p.width);
		const at = Math.min(b.top - p.height / 3, innerHeight - margin - p.height);
		pop.style.left = `${left}px`;
		pop.style.top = `${Math.max(margin, at)}px`;
	}
	function closeCard() {
		if (pop?.matches(':popover-open')) pop.hidePopover();
	}

	const dateOf = (date: string) =>
		/^[+-]?\d{4,6}$/.test(date) ? formatYear(Number(date)) : formatDate(date, locale);
	const num = (n: number) => n.toLocaleString(locale, { maximumSignificantDigits: 8 });
	const code = (id: CurrencyId) => displayCode(id);
	const sep = ' · ';
	const tierOf = (e: LineageEvent) => worstTier(e.links.map((l) => l.tier));
</script>

{#snippet currency(id: CurrencyId)}<CurrencyLink {id} text={fullName(id)} />{/snippet}
{#snippet several(ids: CurrencyId[])}{#each ids as id, i (id)}{i ? ', ' : ''}{@render currency(
			id
		)}{/each}{/snippet}

<Dialog
	id="lineage"
	title="Currency lineage"
	note={links ? `${currencyCount} currencies, ${links.length} changeovers` : undefined}
	wide
	bind:open
	onclose={closeCard}
>
	{#snippet header()}
		<label class="search">
			<span class="visually-hidden">Find a currency's family</span>
			<input
				type="search"
				bind:value={query}
				placeholder="Find a currency by code or name"
				autocomplete="off"
				spellcheck="false"
			/>
		</label>
	{/snippet}
	{#if error}
		<p class="status" role="alert">
			{error} <button type="button" class="retry" onclick={onretry}>Try again</button>
		</p>
	{:else if !links}
		<p class="status" role="status">Loading the lineage…</p>
	{:else}
		<p class="intro">
			Each changeover in which a currency replaced another, oldest first, with the number of old
			units each new one was worth. Each currency has a line from its first changeover to its last;
			a dotted end means it was in use before, or went on after. Splits fan out, merges gather in.
			Point at a dot for its currency, select it for its card, or search to see one currency's
			family on its own.
		</p>
		{#if !timeline.rows.length}
			<p class="status" role="status">No currency with a predecessor or successor matches.</p>
		{:else}
			<div class="timeline" bind:clientWidth={boxWidth}>
				<div class="canvas" style:--gutter="{gutter}px" style:min-width="{gutter + textWidth}px">
					{#if measured}
						<svg class="lines" width={gutter} {height} aria-hidden="true">
							{#each timeline.segments as s (s.currency)}
								{@const c = colour(s.lane)}
								{#if s.start.row !== s.end.row || s.start.at !== s.end.at}
									<line
										x1={x(s.lane)}
										x2={x(s.lane)}
										y1={y(s.start)}
										y2={y(s.end)}
										style:stroke={c}
									/>
								{/if}
								{#if s.before}
									<line
										class="dotted"
										x1={x(s.lane)}
										x2={x(s.lane)}
										y1={y(s.start) - stub}
										y2={y(s.start)}
										style:stroke={c}
									/>
								{/if}
								{#if s.after}
									<line
										class="dotted"
										x1={x(s.lane)}
										x2={x(s.lane)}
										y1={y(s.end)}
										y2={y(s.end) + stub}
										style:stroke={c}
									/>
								{/if}
							{/each}
							{#each timeline.rows as row, r (r)}
								{#each row.branches as b, i (i)}
									<path
										class="branch"
										class:split={row.event.kind === 'split'}
										d={branchPath(b.from, b.to, r)}
										style:stroke={colour(b.to)}
									/>
								{/each}
							{/each}
						</svg>
						<div class="dots" style:width="{gutter}px">
							{#each timeline.rows as row, r (r)}
								{#each row.dots as d (d.currency)}
									<button
										type="button"
										class="dot"
										class:hollow={d.first || d.last}
										style:left="{x(d.lane)}px"
										style:top="{y(d)}px"
										style:--c={colour(d.lane)}
										aria-label="{label(d.currency)}: show its card"
										onpointerenter={() => showTip(d)}
										onpointerleave={() => (tip = undefined)}
										onfocus={() => showTip(d)}
										onblur={() => (tip = undefined)}
										onclick={(e) => pick(d.currency, e.currentTarget)}
									></button>
								{/each}
							{/each}
						</div>
						<!-- Over the text, which sits over the lanes to stay in view. -->
						{#if tip}
							<span class="tip" style:left="{tip.x}px" style:top="{tip.y}px" aria-hidden="true">
								{tip.text}
							</span>
						{/if}
					{/if}
					<ol bind:this={rowList}>
						{#each timeline.rows as row, r (r)}
							{@const e = row.event}
							<li
								class:informational={e.links.every((l) => l.informational)}
								style:min-height="{top + (drops[r] ?? 0) + stub + 0.35 * rem}px"
							>
								<div class="label">
									<time datetime={e.date}>{dateOf(e.date)}</time>
									<div class="what">
										<div class="names">
											{#if e.kind === 'split'}
												{@render currency(e.from[0]!)} split into {@render several(e.to)}
											{:else if e.kind === 'merge'}
												{@render several(e.from)} merged into {@render currency(e.to[0]!)}
											{:else}
												{#each e.links as l, i (i)}{i ? '; ' : ''}{@render currency(l.from)} → {@render currency(
														l.to
													)}{/each}
											{/if}
											<TierBadge tier={tierOf(e)} compact subject="this changeover">
												{#each e.links as l, i (i)}
													<p>
														{code(l.from)} → {code(l.to)}:
														{#if l.url}
															<!-- eslint-disable svelte/no-navigation-without-resolve -->
															<a href={l.url} target="_blank" rel="noopener">{l.citation}</a>
															<!-- eslint-enable svelte/no-navigation-without-resolve -->
														{:else}{l.citation}{/if}
													</p>
													{#if l.note}<p>{l.note}</p>{/if}
												{/each}
											</TierBadge>
										</div>
										<p class="ratios">
											{#each e.links as l, i (i)}{#if i}<span class="sep">{sep}</span>{/if}<span
													class="ratio"
													title={l.informational
														? 'Shown for reference; not used to convert'
														: undefined}
												>
													{num(l.ratio)}
													{code(l.from)} = 1 {code(l.to)}{#if l.informational}*{/if}
												</span>{/each}
										</p>
									</div>
								</div>
							</li>
						{/each}
					</ol>
				</div>
			</div>
		{/if}
		{#if timeline.rows.some((r) => r.event.links.some((l) => l.informational))}
			<p class="footnote">
				* A changeover in years the data doesn't cover yet: shown for reference, not used to
				convert.
			</p>
		{/if}
	{/if}
	<div
		class="card-pop"
		popover="auto"
		bind:this={pop}
		ontoggle={(e) => {
			if ((e as ToggleEvent).newState === 'closed') picked = undefined;
		}}
	>
		{#if card}
			<CurrencyCard
				currency={card}
				summary={summary?.currencies[card.id]}
				loading={!summary && !summaryError}
				{territoryNames}
				{nameOf}
				favorite={prefs.isFavorite(card.id)}
				{selected}
				{side}
				onchoose={(s) => {
					closeCard();
					onchoose(s, card.id);
				}}
				onfavorite={() => prefs.toggleFavorite(card.id)}
				ondetails={() => {
					closeCard();
					ondetails(card.id);
				}}
				onjump={(id) => {
					closeCard();
					ondetails(id);
				}}
				onissuer={(t) => {
					closeCard();
					query = territoryName(t, territoryNames);
				}}
			/>
		{/if}
	</div>
</Dialog>

<style>
	.search input {
		width: 100%;
		padding: 0.6rem 0.7rem;
		border: 1.5px solid var(--rule);
		border-radius: var(--radius-sm);
		background: var(--surface);
		color: inherit;
		font: inherit;
	}
	.status,
	.intro,
	.footnote {
		margin: 0 0 1rem;
		color: var(--text-muted);
		font-size: 0.9rem;
		line-height: 1.45;
	}
	.retry {
		padding: 0.2rem 0.6rem;
		border: 1.5px solid var(--rule);
		border-radius: var(--radius-sm);
		background: var(--surface);
		color: inherit;
		font: inherit;
		cursor: pointer;
	}
	/* Sideways, where the lanes leave the text too little room; the text stays in view. */
	.timeline {
		overflow-x: auto;
		margin-bottom: 1rem;
		border-top: 1.5px solid var(--rule);
	}
	.canvas {
		position: relative;
	}
	.lines,
	.dots {
		position: absolute;
		top: 0;
		left: 0;
	}
	.dots {
		z-index: 1;
		height: 100%;
		pointer-events: none;
	}
	line,
	.branch {
		fill: none;
		stroke-width: 2.5;
		stroke-linecap: round;
	}
	.dotted {
		stroke-dasharray: 0.5 5;
		stroke-width: 3;
	}
	/* A split's branches: wider, in each new currency's colour. */
	.branch.split {
		stroke-width: 3.5;
	}
	.dot {
		position: absolute;
		width: 0.8rem;
		height: 0.8rem;
		margin: -0.4rem 0 0 -0.4rem;
		padding: 0;
		border: 2px solid var(--surface);
		border-radius: 50%;
		background: var(--c);
		box-shadow: 0 0 0 1.5px var(--c);
		cursor: pointer;
		pointer-events: auto;
	}
	/* Its first or last changeover here. */
	.dot.hollow {
		background: var(--surface);
		border-color: var(--c);
		box-shadow: none;
	}
	/* A finger's reach. */
	.dot::after {
		content: '';
		position: absolute;
		inset: -0.3rem;
		border-radius: 50%;
	}
	.dot:hover,
	.dot:focus-visible {
		transform: scale(1.35);
		z-index: 1;
	}
	.dot:focus-visible {
		outline: 2px solid var(--focus);
		outline-offset: 2px;
	}
	.tip {
		/* To the right of the dot: the lanes start at the left edge, where it would be cut off. */
		position: absolute;
		z-index: 3;
		transform: translate(0.75rem, -50%);
		padding: 0.2rem 0.5rem;
		border-radius: var(--radius-sm);
		background: var(--bar);
		color: var(--bar-text);
		font-size: 0.8rem;
		font-weight: 600;
		white-space: nowrap;
		pointer-events: none;
	}
	ol {
		margin: 0;
		padding: 0;
		list-style: none;
	}
	/* No padding for the lanes: the text may slide over them, to stay in view. */
	li {
		display: flex;
		justify-content: flex-end;
	}
	li + li .label {
		border-top: 1px solid color-mix(in srgb, var(--border) 60%, transparent);
	}
	.label {
		/* A width, not a margin, beside the lanes: a margin would hold it in place. */
		position: sticky;
		z-index: 2;
		right: 0;
		flex: none;
		width: calc(100% - var(--gutter));
		display: grid;
		grid-template-columns: 7.5rem 1fr;
		align-content: start;
		column-gap: 0.75rem;
		padding: 0.4rem 0 0.4rem 0.6rem;
		background: var(--surface);
	}
	time {
		font-size: 0.85rem;
		line-height: 1.5;
		color: var(--text-muted);
		font-variant-numeric: tabular-nums;
		white-space: nowrap;
	}
	.what p,
	.names {
		margin: 0;
	}
	.names {
		line-height: 1.5;
	}
	.names :global(.badge-button) {
		margin-left: 0.3rem;
	}
	.ratios {
		font-size: 0.82rem;
		line-height: 1.45;
		color: var(--text-muted);
		font-variant-numeric: tabular-nums;
	}
	.ratio {
		white-space: nowrap;
	}
	.informational .names {
		color: var(--text-muted);
	}
	.card-pop:popover-open {
		display: block;
	}
	.card-pop {
		position: fixed;
		inset: auto;
		margin: 0;
		width: min(22rem, calc(100vw - 16px));
		max-height: calc(100dvh - 16px);
		overflow-y: auto;
		padding: 0;
		border: 0;
		background: transparent;
		box-shadow: var(--shadow-pop);
	}
	@media (max-width: 40rem) {
		.label {
			grid-template-columns: 1fr;
		}
		time {
			font-size: 0.8rem;
		}
	}
	@media (forced-colors: active) {
		line,
		.branch {
			stroke: CanvasText !important;
		}
		.dot {
			forced-color-adjust: none;
			background: CanvasText;
		}
	}
</style>
