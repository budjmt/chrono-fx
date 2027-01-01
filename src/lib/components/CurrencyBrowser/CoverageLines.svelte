<script lang="ts" module>
	import type { CoverageSeries } from '#lib/data/coverage-series.js';
	import type { Currency, CurrencySummary, GoodsMethod } from '#lib/domain/types.js';

	export interface CoverageLine {
		series: CoverageSeries;
		label: string;
		/** Its underline's and legend key's colour. */
		colour: string;
		spans: readonly CoverageSpan[] | undefined;
	}

	/**
	 * Each series' colour, for its line's underline and the legend: hues apart from the tiers' own
	 * (green, blue, orange, red, purple) where they can be.
	 */
	const COLOUR = {
		prices: 'oklch(0.58 0.11 200)',
		fx: 'var(--text)',
		gold: 'oklch(0.72 0.14 85)',
		silver: 'oklch(0.66 0.01 250)',
		wheat: 'oklch(0.7 0.14 135)',
		barley: 'oklch(0.62 0.1 55)',
		labour: 'oklch(0.58 0.12 300)'
	};
	/** What a currency's years without prices or rates (all of them before 1500) are valued by. */
	const GOODS: {
		method: GoodsMethod;
		label: (c: Currency) => string;
		colour: (c: Currency) => string;
	}[] = [
		{
			method: 'metal',
			label: (c) => (c.metal === 'XAU' ? 'Gold' : 'Silver'),
			colour: (c) => (c.metal === 'XAU' ? COLOUR.gold : COLOUR.silver)
		},
		{ method: 'wheat', label: () => 'Wheat', colour: () => COLOUR.wheat },
		{ method: 'barley', label: () => 'Barley', colour: () => COLOUR.barley },
		{ method: 'labour', label: () => 'Days of work', colour: () => COLOUR.labour }
	];

	/** A currency's lines: its prices and rate to the dollar, and what its other years are valued by. */
	export function coverageLines(c: Currency, summary: CurrencySummary | undefined): CoverageLine[] {
		const goods = GOODS.flatMap(({ method, label, colour }) => {
			const spans = summary?.goods?.[method];
			return spans?.length ? [{ series: method, label: label(c), colour: colour(c), spans }] : [];
		});
		const prices = {
			series: 'prices' as const,
			label: 'Prices',
			colour: COLOUR.prices,
			spans: summary?.prices
		};
		const fx = {
			series: 'fx' as const,
			label: 'Rate to USD',
			colour: COLOUR.fx,
			spans: summary?.fx
		};
		const own = c.id === 'USD' ? [prices] : [prices, fx];
		// Goods fill the years the others leave empty; an empty line beside them says nothing.
		return goods.length ? [...own.filter((l) => l.spans?.length), ...goods] : own;
	}
</script>

<script lang="ts">
	import { tick } from 'svelte';
	import { formatYear, formatYears } from '#lib/domain/period.js';
	import { TIER_INFO } from '#lib/domain/reliability.js';
	import type { CoverageSpan } from '#lib/domain/types.js';
	import { describeCoverage, timelineTicks } from '#lib/format/coverage.js';
	import { firstYear } from '#lib/data/catalog.js';
	import { squeezedGaps, trackScale, type YearData } from '#lib/components/YearPin/scale.js';
	import WhyList from '#lib/components/primitives/WhyList.svelte';
	import { coverageWhy } from './coverage-why.js';

	/**
	 * A currency's coverage as lines across one axis of years, one a series (prices, the rate to the
	 * dollar, or what an ancient currency is valued by), each run of years in its tier's fill as on
	 * the year slider's track. Each line is ruled above and below in its series' colour, named in the
	 * legend. Over a stretch of a line, or on a line with the keyboard, a flyout says which sources
	 * set its tier.
	 */
	let {
		currency,
		lines,
		loading = false
	}: {
		currency: Currency;
		lines: CoverageLine[];
		/** The summary is still loading (as opposed to absent). */
		loading?: boolean;
	} = $props();

	/** The years of the data, on any line. */
	const data = $derived.by(() => {
		const all = lines.flatMap((l) => l.spans ?? []);
		return all.length
			? { from: Math.min(...all.map((s) => s[0])), to: Math.max(...all.map((s) => s[1])) }
			: undefined;
	});
	/**
	 * The timeline: the currency's own years, from its first to its last (or the data's last, in
	 * use still); the data's where the catalogue doesn't say.
	 */
	const lo = $derived(firstYear(currency) ?? data?.from ?? 0);
	const hi = $derived(Math.max(lo, currency.validTo ?? data?.to ?? lo));
	/** Each line's stretches within those years (prices run back through what it replaced). */
	const shown = $derived(
		lines.map((l) => ({
			...l,
			spans: l.spans
				?.filter(([a, b]) => b >= lo && a <= hi)
				.map(([a, b, t]): CoverageSpan => [Math.max(a, lo), Math.min(b, hi), t])
		}))
	);
	/** Where the data begins and ends inside them, marked on the timeline. */
	const marks = $derived.by(() => {
		const all = shown.flatMap((l) => l.spans ?? []);
		if (!all.length) return [];
		const from = Math.min(...all.map((s) => s[0]));
		const to = Math.max(...all.map((s) => s[1]));
		return [
			...(from > lo ? [{ y: from, x: at(from), edge: 'from' as const }] : []),
			...(to < hi ? [{ y: to, x: at(to + 1), edge: 'to' as const }] : [])
		];
	});
	/** Inclusive years, so a span's last year has its width. */
	/** Each year's best tier on any line, or null: where there is data, for the scale. */
	const yearData = $derived.by(() => {
		const out: YearData[] = Array.from({ length: hi - lo + 1 }, () => null);
		for (const l of shown)
			for (const [a, b, t] of l.spans ?? [])
				for (let y = a; y <= b; y++) if (out[y - lo] === null || out[y - lo]! > t) out[y - lo] = t;
		return out;
	});
	/**
	 * The year slider's scale (YearPin/scale.ts): linear for a few centuries; over more, recent
	 * years get more room and long runs without data are squeezed, as on a broken axis.
	 */
	const edges = $derived(trackScale(lo, hi, yearData));
	const gaps = $derived(squeezedGaps(lo, hi, yearData));
	const inGap = (y: number) => gaps.some(([a, b]) => a < y && y <= b);
	/** Where year y starts, in percent of the line; hi + 1 is its end. */
	const at = (y: number) => edges[Math.min(Math.max(y, lo), hi + 1) - lo]! * 100;
	/** The timeline's width, to keep its labels apart. */
	let width = $state(0);
	/** About a character of its labels, in pixels (0.68rem of a monospace face). */
	const CH = 6.6;
	/**
	 * Its labels: the first and last years always, at its ends, and between them the round years
	 * (each at the start of its year, ticked) that have room. All BCE, the era is written once, on
	 * the last, as in "510–100 BCE".
	 */
	const labels = $derived.by(() => {
		const text = (y: number, last = false) => (hi <= 0 && !last ? String(1 - y) : formatYear(y));
		const first = {
			y: lo,
			x: 0,
			text: text(lo, lo === hi),
			align: 'start',
			tick: false,
			mark: false
		};
		const last = { y: hi, x: 100, text: text(hi, true), align: 'end', tick: false, mark: false };
		const kept = lo === hi ? [first] : [first, last];
		const room = (l: { x: number; text: string; align: string }) => {
			const w = l.text.length * CH;
			const from = (l.x / 100) * width - (l.align === 'start' ? 0 : l.align === 'end' ? w : w / 2);
			return [from - CH, from + w + CH] as const;
		};
		// The data's first and last years next, then the first after each squeezed gap, then round
		// years outside them; none twice.
		const years = [
			...marks.map((m) => ({ y: m.y, x: m.x, mark: true })),
			...gaps.map(([, b]) => ({ y: b + 1, x: at(b + 1), mark: false })),
			...timelineTicks(lo, hi)
				.filter((y) => !inGap(y))
				.map((y) => ({ y, x: at(y), mark: false }))
		].filter((t, i, all) => t.y !== lo && t.y !== hi && all.findIndex((u) => u.y === t.y) === i);
		for (const { y, x, mark } of years) {
			const l = { y, x, text: text(y), align: 'middle', tick: !mark, mark };
			const [a, b] = room(l);
			if (
				width &&
				kept.every((k) => {
					const [c, d] = room(k);
					return b <= c || a >= d;
				})
			)
				kept.push(l);
		}
		return kept;
	});

	const why = coverageWhy();
	/** For screen readers: each line's years and tiers. */
	const summaryText = $derived.by(() => {
		const parts = shown.flatMap((l) => {
			const cov = l.spans && describeCoverage(l.spans);
			return cov ? [`${l.label}: ${cov.range}, reliability ${cov.tiers}`] : [];
		});
		return parts.length ? `${parts.join('; ')}. Sources by year` : undefined;
	});
	const focusItems = $derived(
		shown.flatMap((l) => (l.spans?.length ? [{ line: l, spans: l.spans }] : []))
	);
	/** The flyout's line and stretches (one under the pointer, or all of a line focused). */
	let active = $state<{ line: CoverageLine; spans: readonly CoverageSpan[] }[]>();
	let panel: HTMLElement | undefined = $state();
	/** Where the flyout points: the stretch, and the pointer's x along it. */
	let anchor: { rect: DOMRect; x: number } | undefined;
	let closing = 0;

	async function show(
		items: { line: CoverageLine; spans: readonly CoverageSpan[] }[],
		el: Element,
		x?: number
	) {
		if (!items.length) return;
		clearTimeout(closing);
		const rect = el.getBoundingClientRect();
		anchor = { rect, x: x ?? rect.left + rect.width / 2 };
		active = items;
		why?.want();
		if (!panel) return;
		if (!panel.matches(':popover-open')) panel.showPopover();
		await tick();
		// Another stretch's sources are read from their start.
		panel.scrollTop = 0;
		place();
	}
	function hide(now = false) {
		clearTimeout(closing);
		const go = () => {
			active = undefined;
			if (panel?.matches(':popover-open')) panel.hidePopover();
		};
		if (now) go();
		else closing = window.setTimeout(go, 150);
	}
	/**
	 * Above the stretch, or below it without room; where it fits neither way, on the roomier side,
	 * no taller than that, so that all of it can be scrolled to.
	 */
	function place() {
		if (!panel || !anchor) return;
		panel.style.maxHeight = '';
		const p = panel.getBoundingClientRect();
		const { rect, x } = anchor;
		// Near enough to cover the next line's reach, which the pointer would cross on its way here.
		const gap = 5;
		const margin = 8;
		const over = rect.top - gap - margin;
		const under = innerHeight - rect.bottom - gap - margin;
		const above = over >= p.height || (under < p.height && over > under);
		const height = Math.min(p.height, above ? over : under);
		if (height < p.height) panel.style.maxHeight = `${height}px`;
		panel.style.top = `${above ? rect.top - gap - height : rect.bottom + gap}px`;
		panel.style.left = `${Math.min(Math.max(margin, x - p.width / 2), innerWidth - margin - p.width)}px`;
	}
	$effect(() => {
		if (!active) return;
		// A tap elsewhere, a scroll of anything but itself, or Escape closes it.
		const away = (e: PointerEvent) => {
			if (!(e.target instanceof Node) || !panel?.contains(e.target)) hide(true);
		};
		const key = (e: KeyboardEvent) => e.key === 'Escape' && hide(true);
		const scrolled = (e: Event) => e.target !== panel && hide(true);
		addEventListener('pointerdown', away, { capture: true });
		addEventListener('keydown', key);
		addEventListener('scroll', scrolled, { capture: true, passive: true });
		return () => {
			removeEventListener('pointerdown', away, { capture: true });
			removeEventListener('keydown', key);
			removeEventListener('scroll', scrolled, { capture: true });
		};
	});
	// Opened before the sources were in, it has grown since.
	$effect(() => {
		const item = active?.[0];
		const span = item?.spans[0];
		if (item && span && why?.explain(currency, item.line.series, ...span)) place();
	});
	/** Whether the flyout is open with more in it than it shows. */
	const scrollable = () => !!active && !!panel && panel.scrollHeight > panel.clientHeight;
	/**
	 * The wheel over the lines scrolls a flyout with more to read: the page would take it, and
	 * close the flyout by moving.
	 */
	function wheel(e: WheelEvent) {
		if (e.ctrlKey || !e.deltaY || !scrollable()) return;
		e.preventDefault();
		const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? panel!.clientHeight : 1;
		panel!.scrollTop += e.deltaY * unit;
	}
	/** So do the arrow and page keys, from the lines' focus. */
	function scrollKey(e: KeyboardEvent) {
		if (e.ctrlKey || e.altKey || e.metaKey || e.shiftKey || !scrollable()) return;
		const page = panel!.clientHeight * 0.85;
		const by = { ArrowDown: 40, ArrowUp: -40, PageDown: page, PageUp: -page }[e.key];
		if (by === undefined) return;
		e.preventDefault();
		panel!.scrollTop += by;
	}
	/** How near the pointer a stretch may be, in pixels: a few years on a long line are thinner. */
	const REACH = 10;
	/**
	 * Its stretch under the pointer, from the position along the line; or else the nearest within
	 * reach (the cacao bean's 19 years of data on a line of 2,200).
	 */
	function spanAt(line: CoverageLine, e: PointerEvent): CoverageSpan | undefined {
		const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
		const x = ((e.clientX - r.left) / r.width) * 100;
		const px = (pct: number) => (pct * r.width) / 100;
		let best: CoverageSpan | undefined;
		let near = REACH;
		for (const s of line.spans ?? []) {
			const d = px(Math.max(0, at(s[0]) - x, x - at(s[1] + 1)));
			if (d === 0) return s;
			if (d <= near) [best, near] = [s, d];
		}
		return best;
	}
	function hover(line: CoverageLine, e: PointerEvent) {
		if (e.pointerType !== 'mouse') return;
		const s = spanAt(line, e);
		if (!s) return hide();
		if (active?.length === 1 && active[0]!.spans[0] === s && active[0]!.line === line) {
			clearTimeout(closing);
			return;
		}
		void show([{ line, spans: [s] }], e.currentTarget as Element, e.clientX);
	}
	function tap(line: CoverageLine, e: PointerEvent) {
		if (e.pointerType === 'mouse') return;
		const s = spanAt(line, e);
		if (s) {
			e.stopPropagation();
			void show([{ line, spans: [s] }], e.currentTarget as Element, e.clientX);
		}
	}
</script>

<div class="coverage">
	<ul class="legend" aria-hidden="true">
		{#each shown as l (l.label)}
			<li><i class="key" style:--key={l.colour}></i>{l.label}</li>
		{/each}
	</ul>
	<!-- The keyboard's way to the flyout: all the lines as one target, big enough to hit (WCAG
	     2.5.8), with every stretch of each; the pointer's, a stretch at a time. -->
	<div
		class="lines"
		role="button"
		tabindex={summaryText ? 0 : -1}
		aria-label={summaryText ?? (loading ? 'Coverage loading' : 'No coverage')}
		onfocus={(e) => show(focusItems, e.currentTarget)}
		onblur={() => {
			// Not when it goes by a press on the flyout: on its scrollbar, say.
			if (!panel?.matches(':hover')) hide(true);
		}}
		onwheel={wheel}
		onkeydown={scrollKey}
	>
		{#each shown as l (l.label)}
			<span class="line" style:--key={l.colour}>
				<!-- Pointer only: the keyboard has the lines' button. -->
				<span
					class="track"
					role="presentation"
					onpointermove={(e) => hover(l, e)}
					onpointerleave={(e) => e.pointerType === 'mouse' && hide()}
					onpointerdown={(e) => tap(l, e)}
				>
					{#each l.spans ?? [] as [a, b, t], i (i)}
						<span
							class="band"
							data-tier={t}
							style:left="min({at(a)}%, calc(100% - 3px))"
							style:width="{at(b + 1) - at(a)}%"
						></span>
					{/each}
				</span>
			</span>
		{/each}
	</div>
	<span
		bind:this={panel}
		popover="manual"
		class="flyout"
		role="tooltip"
		onpointerenter={() => clearTimeout(closing)}
		onpointerleave={(e) => e.pointerType === 'mouse' && hide()}
	>
		{#each active ?? [] as item (item.line.label)}
			<span class="fly-line">
				<span class="fly-title">{item.line.label}</span>
				{#each item.spans as [a, b, t] (a)}
					{@const ranges = why?.explain(currency, item.line.series, a, b, t)}
					<span class="fly-item">
						<span class="fly-head">
							<i class="swatch" data-tier={t}></i>
							<strong>{formatYears(a, b)}</strong>
							<span class="tier-name">{t} · {TIER_INFO[t].label}</span>
						</span>
						{#if !why}
							<span class="fly-desc">{TIER_INFO[t].description}</span>
						{:else if !ranges}
							<span class="muted">Loading the sources…</span>
						{:else}
							{#each ranges as r (r.from)}
								<span class="range">
									{#if ranges.length > 1}<span class="years">{formatYears(r.from, r.to)}</span>{/if}
									<WhyList reasons={r.reasons} />
								</span>
							{/each}
						{/if}
					</span>
				{/each}
			</span>
		{/each}
		{#if active?.length === 1 && active[0]!.spans.length === 1}
			<span class="fly-desc">{TIER_INFO[active[0]!.spans[0]![2]].description}</span>
		{/if}
	</span>
	{#if data}
		<div class="timeline" aria-hidden="true" bind:clientWidth={width}>
			{#each gaps as [a, b] (a)}
				<!-- Many years without data, cut short as on a broken axis (the slider's mark). -->
				<svg
					class="break"
					style:left="{(at(a) + at(b + 1)) / 2}%"
					viewBox="0 0 10 16"
					preserveAspectRatio="none"
				>
					<title>{formatYears(a, b)}: no data, years cut short</title>
					<path class="cut" d="M2 16 6 0h2L4 16z" />
					<path d="M2 16 6 0M4 16 8 0" />
				</svg>
			{/each}
			{#each marks as m (m.edge)}
				<i
					class="data-mark {m.edge}"
					style:left="{m.x}%"
					title="Data {m.edge === 'from' ? 'from' : 'to'} {formatYear(m.y)}"
				></i>
			{/each}
			{#each labels as t (`${t.align}${t.y}`)}
				<span
					class="tick {t.align}"
					class:ticked={t.tick}
					class:marked={t.mark}
					style:left="{t.x}%"
				>
					{t.text}
				</span>
			{/each}
		</div>
	{/if}
</div>

<style>
	.coverage {
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
		padding-top: 0.45rem;
		border-top: 1px solid var(--border);
	}
	.legend {
		display: flex;
		flex-wrap: wrap;
		gap: 0.1rem 0.8rem;
		margin: 0 0 0.1rem;
		padding: 0;
		list-style: none;
		font-size: 0.68rem;
		font-weight: 600;
		font-stretch: 85%;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--text-muted);
	}
	.legend li {
		display: flex;
		align-items: center;
		gap: 0.35rem;
	}
	.key {
		width: 0.9rem;
		height: 3px;
		border-radius: 1px;
		background: var(--key);
	}
	.lines {
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
	}
	.lines:focus-visible {
		outline: 2px solid var(--focus);
		outline-offset: 3px;
	}
	/* Ruled above and below in its series' colour; colours softened, so the patterns don't glare. */
	.line {
		display: flex;
		padding: 1px 0;
		border-block: 1.5px solid color-mix(in srgb, var(--key) 55%, var(--surface));
	}
	.track {
		position: relative;
		flex: 1;
		height: 4px;
		background: color-mix(in srgb, var(--surface-2) 60%, var(--surface));
	}
	/* A reach for the pointer and a finger beyond its few pixels. */
	.track::after {
		content: '';
		position: absolute;
		inset: -4px 0;
	}
	.band {
		position: absolute;
		top: 0;
		bottom: 0;
		/* A year or two is still seen. */
		min-width: 3px;
	}
	/*
	 * The tiers on a line too thin for the slider's fills (app.css .tier-fill-*), told apart along
	 * it as well as by colour, after them: A solid, B its stripes as dashes, C its dots, D its
	 * crosses as dash and dot, E its rules as two hairlines. Also the flyout's swatches.
	 */
	[data-tier] {
		--soft: 68%;
	}
	[data-tier='A'] {
		--t: color-mix(in srgb, var(--tier-a) var(--soft), var(--surface));
		background: var(--t);
	}
	[data-tier='B'] {
		--t: color-mix(in srgb, var(--tier-b) var(--soft), var(--surface));
		background: linear-gradient(90deg, var(--t) 0 6px, transparent 6px) 0 0 / 8px 100%;
	}
	[data-tier='C'] {
		--t: color-mix(in srgb, var(--tier-c) var(--soft), var(--surface));
		background: radial-gradient(circle at 2px 2px, var(--t) 1.7px, transparent 2.1px) 0 0 / 5px 100%;
	}
	[data-tier='D'] {
		--t: color-mix(in srgb, var(--tier-d) var(--soft), var(--surface));
		background: linear-gradient(
				90deg,
				var(--t) 0 6px,
				transparent 6px 8px,
				var(--t) 8px 10px,
				transparent 10px
			)
			0 0 / 12px 100%;
	}
	[data-tier='E'] {
		--t: color-mix(in srgb, var(--tier-e) var(--soft), var(--surface));
		background: linear-gradient(
			var(--t) 0 1px,
			color-mix(in srgb, var(--tier-e) 12%, var(--surface)) 1px calc(100% - 1px),
			var(--t) calc(100% - 1px)
		);
	}
	.break {
		position: absolute;
		top: -7px;
		width: 8px;
		height: 12px;
		margin-left: -4px;
		overflow: visible;
	}
	.break path {
		fill: none;
		stroke: var(--text-muted);
		stroke-width: 1.2;
		vector-effect: non-scaling-stroke;
	}
	.break .cut {
		fill: var(--surface);
		stroke: none;
	}
	/* Where the data begins and ends: a notch through the timeline, its year written in full. */
	.data-mark {
		position: absolute;
		top: -6px;
		width: 2px;
		height: 10px;
		margin-left: -1px;
		background: var(--text);
	}
	.tick.marked {
		color: var(--text);
	}
	.flyout:popover-open {
		display: block;
	}
	.flyout {
		position: fixed;
		inset: auto;
		margin: 0;
		width: max-content;
		max-width: min(24rem, calc(100vw - 16px));
		max-height: min(22rem, calc(100vh - 16px));
		overflow: auto;
		/* At its end, the wheel doesn't go on to the page, which would close it. */
		overscroll-behavior: contain;
		padding: 0.6rem 0.8rem;
		border: 1.5px solid var(--rule);
		border-radius: var(--radius-sm);
		background: var(--surface);
		color: var(--text);
		box-shadow: var(--shadow);
		font-family: var(--font);
		font-size: 0.8rem;
		line-height: 1.45;
	}
	.fly-line,
	.fly-desc,
	.fly-item,
	.range {
		display: block;
	}
	.fly-title {
		font-size: 0.68rem;
		font-weight: 600;
		font-stretch: 85%;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--text-muted);
	}
	.fly-line + .fly-line {
		margin-top: 0.6rem;
	}
	.fly-item + .fly-item {
		margin-top: 0.5rem;
	}
	.fly-head {
		display: flex;
		align-items: center;
		gap: 0.45rem;
		margin: 0.2rem 0 0.15rem;
	}
	.swatch {
		width: 1.6rem;
		height: 4px;
		flex: none;
	}
	.tier-name {
		color: var(--text-muted);
	}
	.years {
		font-variant-numeric: tabular-nums;
		font-weight: 600;
	}
	.range + .range {
		margin-top: 0.3rem;
	}
	.fly-desc {
		margin-top: 0.4rem;
		color: var(--text-muted);
	}
	.muted {
		color: var(--text-muted);
	}
	/* The years, as a ruled line with round years ticked and written below. */
	.timeline {
		position: relative;
		height: 1.25rem;
		margin-top: 0.1rem;
		border-top: 1.5px solid var(--text-muted);
		font-family: var(--mono);
		font-size: 0.68rem;
		font-variant-numeric: tabular-nums;
		color: var(--text-muted);
	}
	/* Its ends, so it reads as the span of the lines above. */
	.timeline::before,
	.timeline::after {
		content: '';
		position: absolute;
		top: -4px;
		width: 1.5px;
		height: 7px;
		background: var(--text-muted);
	}
	.timeline::before {
		left: 0;
	}
	.timeline::after {
		right: 0;
	}
	.tick {
		position: absolute;
		top: 0;
		padding-top: 5px;
		transform: translateX(-50%);
		white-space: nowrap;
		line-height: 1;
	}
	.tick.ticked::before {
		content: '';
		position: absolute;
		top: 0;
		left: 50%;
		width: 1px;
		height: 4px;
		background: var(--text-muted);
	}
	.tick.start {
		transform: none;
	}
	.tick.end {
		transform: translateX(-100%);
	}
</style>
