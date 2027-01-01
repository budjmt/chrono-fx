<script lang="ts" module>
	/** A year marked on the slider's track, with what happened. */
	export interface SliderMark {
		year: Year;
		kind: 'changeover' | 'repeg' | 'symbol';
		text: string;
	}

	import type { Tier, Year } from '#lib/domain/types.js';

	/** A run of years marked along the track: high inflation, and how finely it can be pinned. */
	export interface SliderSpan {
		from: Year;
		to: Year;
		/** The finest that can be chosen in these years. */
		detail: 'year' | 'month' | 'day';
		text: string;
	}

	export { trackBands, type Band, type YearData } from './scale.js';
	import type { YearData } from './scale.js';
</script>

<script lang="ts">
	import { TIER_INFO, TIERS } from '#lib/domain/reliability.js';
	import { formatYear, formatYears, parsePeriod } from '#lib/domain/period.js';
	import type { TierRange } from '#lib/format/why.js';
	import {
		centreOf,
		leftOf,
		trackBands,
		trackScale,
		squeezedGaps,
		trackTicks,
		widthOf,
		yearAt
	} from './scale.js';
	import Flyout from '#lib/components/primitives/Flyout.svelte';
	import WhyList from '#lib/components/primitives/WhyList.svelte';
	import CurrencyText from '#lib/components/primitives/CurrencyText.svelte';

	interface Props {
		id: string;
		/** e.g. "source" — used in accessible names. */
		side: string;
		year?: Year;
		min: Year;
		max: Year;
		/** Coverage tier per year from `min` to `max`; undefined while history loads. */
		tiers?: YearData[];
		/** The places of household purchasing power are still to choose: no year can be rated. */
		waiting?: boolean;
		/** The result's tier, when it uses the year: it has data, whatever `tiers` says. */
		used?: Tier;
		/** The year just ended, where the latest figures stand in for its own. */
		latestFor?: Year;
		/** The month or day chosen in the year, and its reliability. */
		within?: { text: string; tier: Tier | null };
		/** The years at a level (null: no data) and why, for the legend's flyouts. */
		explain?: (tier: YearData) => TierRange[];
		/** Years to mark on the track: currency changeovers and fixed-rate changes, each told. */
		marks?: SliderMark[];
		/** Periods of high inflation, drawn along the track's lower edge. */
		spans?: SliderSpan[];
		onchange: (year: Year | undefined) => void;
	}

	let {
		id,
		side,
		year,
		min,
		max,
		tiers,
		waiting,
		used,
		latestFor,
		within,
		explain,
		marks = [],
		spans = [],
		onchange
	}: Props = $props();

	/**
	 * Where each year sits along the track: linear for short tracks; long ones give recent
	 * centuries more room and squeeze long runs without data (scale.ts). Never depends on the
	 * year chosen, so the track doesn't move under the user.
	 */
	const edges = $derived(trackScale(min, max, tiers));
	const gaps = $derived(squeezedGaps(min, max, tiers));
	const ticks = $derived(trackTicks(min, max, tiers));
	/**
	 * Labels spaced by share of the track can still crowd on a narrow one, or with larger text:
	 * hide each that touches one ranked before it.
	 */
	let tickRow: HTMLElement | undefined = $state();
	$effect(() => {
		const row = tickRow;
		void ticks;
		if (!row) return;
		const fit = () => {
			const labels = [...row.querySelectorAll<HTMLElement>('.tick')].sort(
				(a, b) => Number(a.dataset.rank) - Number(b.dataset.rank)
			);
			const kept: DOMRect[] = [];
			for (const l of labels) {
				l.removeAttribute('data-crowded');
				const r = l.getBoundingClientRect();
				if (kept.some((k) => r.left < k.right + 6 && k.left < r.right + 6))
					l.setAttribute('data-crowded', '');
				else kept.push(r);
			}
		};
		fit();
		const watch = new ResizeObserver(fit);
		watch.observe(row);
		void document.fonts?.ready.then(fit);
		return () => watch.disconnect();
	});
	const shown = $derived(marks.filter((m) => m.year >= min && m.year <= max));
	const shownSpans = $derived(
		spans
			.filter((s) => s.to >= min && s.from <= max)
			.map((s) => {
				const [a, b] = [Math.max(s.from, min), Math.min(s.to, max)];
				const [left, width] = [leftOf(edges, min, a), widthOf(edges, min, a, b)];
				return { ...s, left, width, middle: left + width / 2 };
			})
	);
	/** A year's place on the track, at the middle of its band. */
	const at = (y: Year) => centreOf(edges, min, y);
	const MARK_KINDS = [
		{
			kind: 'changeover' as const,
			label: 'Changeover',
			about: 'The currency took a new code or was replaced, at a fixed ratio.'
		},
		{
			kind: 'repeg' as const,
			label: 'Repeg',
			about:
				'An exchange rate held fixed against another currency for years was set at a new level: a devaluation or revaluation. Read from the yearly exchange-rate data.'
		},
		{
			kind: 'symbol' as const,
			label: 'New symbol',
			about: 'The symbol in daily use changed (each cited in the currency’s details).'
		}
	];

	const SPAN_KINDS = [
		{
			detail: 'month' as const,
			label: 'Monthly data',
			about:
				'Years of high inflation in which you can choose a month: pin one of them, and “Month” appears below the slider.'
		},
		{
			detail: 'day' as const,
			label: 'Daily data',
			about:
				'Within these years you can also choose a day: pick a month marked the same way, and “Day” appears below it.'
		},
		{
			detail: 'year' as const,
			label: 'High inflation',
			about:
				'Years only: prices more than doubled in a year, but no monthly data was found. A yearly average is a rough guide to any date in these years.'
		}
	];

	let draft = $state('');
	let editing = $state(false);
	$effect(() => {
		if (!editing) draft = year === undefined ? '' : formatYear(year);
	});

	/** A year's level: for the year in use, the result's where `tiers` (or a track starting later) has none. */
	const tierAt = (y: Year): YearData => {
		const t = tiers?.[y - min] ?? null;
		return used && y === year && (t === null || t === 'months') ? used : t;
	};
	/** `tiers` with the year in use as above. The scale keeps to `tiers`: it mustn't move. */
	const rated = $derived(
		tiers && year !== undefined && year >= min && year <= max && tierAt(year) !== tiers[year - min]
			? tiers.with(year - min, tierAt(year))
			: tiers
	);
	const currentTier = $derived(year === undefined ? null : tierAt(year));
	/** What the line below tells of: the month or day chosen, or else the year. */
	const told = $derived(within ?? { text: formatYear(year!), tier: currentTier });

	/**
	 * The year typed, once it can't be the start of another: four digits, or a number with its
	 * era ("44 BCE", "79 CE"), or anything readable once the box is left or Enter pressed.
	 * "44" alone waits, as it may become "44 BCE".
	 */
	function typed(text: string, done = false): Year | undefined {
		const t = text.trim();
		if (!done && !/^\d{4}$/.test(t) && !/\d\s*(b?ce|bc|ad)$/i.test(t) && !/^ad\s*\d/i.test(t))
			return undefined;
		const p = parsePeriod(t);
		return p && !p.month ? p.year : undefined;
	}
	const draftYear = $derived(editing ? typed(draft) : undefined);
	const outOfRange = $derived(draftYear !== undefined && (draftYear < min || draftYear > max));

	function onType(value: string) {
		// Digits, a minus for an astronomical year, and the letters of an era.
		draft = value.replace(/[^\d\s\-bcdeaBCDEA]/g, '').slice(0, 10);
		const y = typed(draft);
		if (y !== undefined && y >= min && y <= max && y !== year) onchange(y);
	}

	/** On leaving the box or pressing Enter: take a shorter year ("79", "-43"), or show the pinned one again. */
	function commit() {
		const y = typed(draft, true);
		if (y !== undefined && y >= min && y <= max && y !== year) onchange(y);
		else if (year !== undefined) draft = formatYear(year);
	}

	/** Up or down from the year shown, never out of the range. */
	function step(by: number) {
		if (year === undefined) return;
		const y = Math.min(max, Math.max(min, year + by));
		draft = formatYear(y);
		if (y !== year) onchange(y);
	}
	const STEPS: Record<string, number> = { ArrowUp: 1, ArrowDown: -1, PageUp: 10, PageDown: -10 };
	/** Page Up and Down move ten years, a hundred with Shift; arrows one (the year box only). */
	function keyStep(e: KeyboardEvent, arrows: boolean): number | undefined {
		if (e.altKey || e.ctrlKey || e.metaKey) return undefined;
		if (!arrows && e.key.startsWith('Arrow')) return undefined;
		const by = STEPS[e.key];
		return by !== undefined && e.shiftKey && e.key.startsWith('Page') ? by * 10 : by;
	}
	function onYearKey(e: KeyboardEvent) {
		if (e.key === 'Enter') return commit();
		const by = keyStep(e, true);
		if (by === undefined) return;
		e.preventDefault();
		step(by);
	}
	/** The range input's own Page Up/Down step a tenth of its range: hundreds of years on a long one. */
	function onSliderKey(e: KeyboardEvent) {
		const by = keyStep(e, false);
		if (by === undefined || year === undefined) return;
		e.preventDefault();
		const y = Math.min(max, Math.max(min, year + by));
		if (y !== year) onchange(y);
	}

	// An arrow held down keeps going, as a number field's do.
	let repeat: ReturnType<typeof setTimeout> | undefined;
	function hold(e: PointerEvent, by: number) {
		if (e.button !== 0) return;
		// Leaves the focus where it is: on a phone, no keyboard comes up.
		e.preventDefault();
		(e.currentTarget as Element).setPointerCapture(e.pointerId);
		step(by);
		const again = () => {
			step(by);
			repeat = setTimeout(again, 70);
		};
		clearTimeout(repeat);
		repeat = setTimeout(again, 450);
	}
	const release = () => clearTimeout(repeat);
	$effect(() => release);

	/**
	 * Every pointer is handled here, not by the range input (which takes none, see the styles):
	 * the track's scale isn't the input's linear one, and zoomed in, browsers take a drag on a
	 * range input for moving around the page. The input keeps the focus, keys and role.
	 */
	let track: HTMLElement | undefined = $state();
	let slider: HTMLInputElement | undefined = $state();
	let drag: { id: number; before: Year } | undefined;
	let zoomed = $state(false);
	$effect(() => {
		const v = window.visualViewport;
		if (!v) return;
		const on = () => (zoomed = v.scale > 1.01);
		on();
		v.addEventListener('resize', on);
		return () => v.removeEventListener('resize', on);
	});
	function slideTo(e: PointerEvent) {
		const r = track!.getBoundingClientRect();
		const y = yearAt(edges, min, (e.clientX - r.left) / r.width);
		if (y !== year) onchange(y);
	}
	function onTrackDown(e: PointerEvent) {
		if (e.button !== 0 || drag || year === undefined) return;
		// No mouse events follow, so the focus given to the slider stays, and no text is selected.
		e.preventDefault();
		drag = { id: e.pointerId, before: year };
		track!.setPointerCapture(e.pointerId);
		// Focus first: leaving the year box commits what it shows, which mustn't undo the slide.
		slider?.focus({ preventScroll: true });
		slideTo(e);
	}
	function onTrackMove(e: PointerEvent) {
		if (drag?.id === e.pointerId) slideTo(e);
	}
	function onTrackUp(e: PointerEvent) {
		if (drag?.id !== e.pointerId) return;
		// The touch turned out to be a scroll: put the year back.
		if (e.type === 'pointercancel' && drag.before !== year) onchange(drag.before);
		drag = undefined;
	}

	const bands = $derived(rated ? trackBands(rated, edges) : []);
	const labelOf = (t: Tier | null) => (t ? TIER_INFO[t].label : 'No data');
	/** The tiers on this track, in order, for the legend. Not "months only": too few years to see. */
	const present = $derived(TIERS.filter((t) => bands.some((b) => b.tier === t)));
	/** Some years have no data: no level, so the legend has it with the marks, if there are any. */
	const blank = $derived(bands.some((b) => b.tier === null));
	const hasMarks = $derived(shown.length > 0 || shownSpans.length > 0);

	const valueText = (y: Year | undefined) => {
		if (y === undefined) return undefined;
		const t = tierAt(y);
		const base =
			t === 'months'
				? `${formatYear(y)}, data for its months only`
				: t && y === latestFor
					? `${formatYear(y)}, latest data in place of its own`
					: t
						? `${formatYear(y)}, data ${TIER_INFO[t].label.toLowerCase()}`
						: `${formatYear(y)}, no data`;
		const here = [
			...shown.filter((m) => m.year === y),
			...shownSpans.filter((s) => s.from <= y && y <= s.to)
		].map((m) => ('detail' in m && m.detail === 'month' ? `${m.text}; monthly data` : m.text));
		return here.length ? `${base}; ${here.join('; ')}` : base;
	};
</script>

{#snippet spanKey(detail: SliderSpan['detail'])}
	{#if detail === 'day'}<i class="by-day key-mark"></i>{:else}<i
			class="span-key"
			class:by-month={detail === 'month'}
		></i>{/if}
{/snippet}

{#snippet levelKey(t: Tier | null)}
	{@const label = labelOf(t)}
	<Flyout label="{label}: which years, and why" title="{label}: which years, and why?" class="key">
		{#snippet trigger()}
			<i class="swatch tier-fill-{t ?? 'none'}"></i>{label}
		{/snippet}
		<p class="fly-head">
			<i class="swatch tier-fill-{t ?? 'none'}"></i>
			<strong>{t ? `${t} · ${label}` : label}</strong>
		</p>
		{#if t}<p class="fly-desc">{TIER_INFO[t].description}</p>{/if}
		<ul class="ranges">
			{#each explain?.(t) ?? [] as r (r.from)}
				<li>
					<span class="years">{formatYears(r.from, r.to)}</span>
					{#if t}<WhyList reasons={r.reasons} />{:else}<span class="muted">
							No exchange rate or price data for these years.
						</span>{/if}
				</li>
			{/each}
		</ul>
	</Flyout>
{/snippet}

{#if year !== undefined}
	<div class="pin" role="group" aria-label="Year for the {side} amount">
		<div class="row" class:ticked={ticks.length > 0}>
			<label class="visually-hidden" for="{id}-year">Year for the {side} amount</label>
			<!-- A number field's keys and arrows on a text box: type="number" also takes "e" and "-",
			     changes the year when the page is scrolled over it, and has no arrows on phones. -->
			<span class="year-box" class:invalid={outOfRange}>
				<input
					id="{id}-year"
					class="year"
					class:era={min < 1000}
					type="text"
					role="spinbutton"
					inputmode={min <= 0 ? 'text' : 'numeric'}
					autocomplete="off"
					aria-valuemin={min}
					aria-valuemax={max}
					aria-valuenow={year}
					aria-valuetext={formatYear(year)}
					aria-invalid={outOfRange}
					aria-describedby="{id}-range"
					value={draft}
					onfocus={() => (editing = true)}
					onblur={() => {
						commit();
						editing = false;
					}}
					oninput={(e) => onType(e.currentTarget.value)}
					onkeydown={onYearKey}
				/>
				<!-- For pointers; the box itself has the keys. -->
				<span class="arrows" aria-hidden="true">
					{#each [1, -1] as by (by)}
						<button
							type="button"
							tabindex="-1"
							title={by > 0 ? 'A year later' : 'A year earlier'}
							disabled={by > 0 ? year >= max : year <= min}
							onpointerdown={(e) => hold(e, by)}
							onpointerup={release}
							onpointercancel={release}
							onlostpointercapture={release}
							oncontextmenu={(e) => e.preventDefault()}
						>
							<svg viewBox="0 0 10 6">
								<path d={by > 0 ? 'M1.5 4.8 5 1.4l3.5 3.4' : 'M1.5 1.2 5 4.6l3.5-3.4'} />
							</svg>
						</button>
					{/each}
				</span>
			</span>
			<!-- Re-created when the bounds change: a range input clamps its value to the bounds it
			     had when the value was set, so a URL year below the initial default min stuck. -->
			<!-- The range input in it has the role and the keys; the track takes every pointer. -->
			<!-- svelte-ignore a11y_no_static_element_interactions -->
			<div
				class="track"
				class:zoomed
				bind:this={track}
				onpointerdown={onTrackDown}
				onpointermove={onTrackMove}
				onpointerup={onTrackUp}
				onpointercancel={onTrackUp}
			>
				<div class="bands" aria-hidden="true">
					{#each bands as b, i (i)}
						{@const squeezed = gaps.some(([a]) => a === min + b.start)}
						<span
							class="band tier-fill-{b.tier ?? 'none'}"
							class:squeezed
							style:left="{b.left}%"
							style:width="{b.width}%"
						>
							{#if squeezed}
								<!-- Many years cut short, as on a broken axis. -->
								<svg class="break" viewBox="0 0 10 16" preserveAspectRatio="none">
									<path class="cut" d="M2 16 6 0h2L4 16z" />
									<path d="M2 16 6 0M4 16 8 0" />
								</svg>
							{/if}
						</span>
					{/each}
				</div>
				<!-- Changeovers and fixed-rate changes; told in the legend, and in each year's text. -->
				<div class="marks" aria-hidden="true">
					{#each shown as m, i (i)}
						<span class="mark {m.kind}" style:left="{at(m.year)}%" title={m.text}></span>
					{/each}
				</div>
				<div class="spans" aria-hidden="true">
					{#each shownSpans as s (`${s.detail}-${s.from}`)}
						{#if s.detail === 'day'}
							<!-- Two years or so: too short for a line of their own, so a mark on the months’. -->
							<i class="by-day" style:left="{s.middle}%" title={s.text}></i>
						{:else}
							<span
								class:by-month={s.detail === 'month'}
								style:left="{s.left}%"
								style:width="{s.width}%"
								title={s.text}
							></span>
						{/if}
					{/each}
				</div>
				{#key `${min}-${max}`}
					<input
						bind:this={slider}
						class="slider"
						type="range"
						{min}
						{max}
						step="1"
						value={year}
						aria-label="Year for the {side} amount"
						aria-valuetext={valueText(year)}
						oninput={(e) => onchange(Number(e.currentTarget.value))}
						onkeydown={onSliderKey}
					/>
				{/key}
				<!-- Drawn here, on the track's own scale; the input's own thumb is invisible. -->
				<span class="thumb" aria-hidden="true" style:left="{at(year)}%"></span>
				{#if ticks.length}
					<!-- Where the scale changes density, and years labelled: the spacing isn't even. -->
					{#each ticks.filter((t) => t.seam !== undefined) as t (t.year)}
						<i class="seam" aria-hidden="true" style:left="{t.seam}%"></i>
					{/each}
					<div class="ticks" aria-hidden="true" bind:this={tickRow}>
						{#each ticks.filter((t) => t.label) as t (t.year)}
							<span
								class="tick {t.end ?? 'mid'}"
								data-rank={t.rank}
								style:left={t.end ? undefined : `${t.at}%`}
							>
								{formatYear(t.year)}
							</span>
						{/each}
					</div>
				{/if}
			</div>
		</div>
		{#if present.length > 1 || blank || hasMarks}
			<!-- Each level explains, on click, which years have it and why. Screen readers also get
			     each year's level from aria-valuetext. -->
			<div class="legend">
				{#if present.length || !hasMarks}<div class="legend-row">
						{#each present as t (t)}{@render levelKey(t)}{/each}
						{#if blank && !hasMarks}{@render levelKey(null)}{/if}
					</div>{/if}
				{#if hasMarks}<div class="legend-row">
						{#if blank}{@render levelKey(null)}{/if}
						{#each MARK_KINDS as k (k.kind)}
							{@const list = shown.filter((m) => m.kind === k.kind)}
							{#if list.length}
								<Flyout label="{k.label}: which years" title="{k.label}: which years?" class="key">
									{#snippet trigger()}<i class="mark-key {k.kind}"></i>{k.label}{/snippet}
									<p class="fly-head">
										<i class="mark-key {k.kind}"></i>
										<strong>{k.label}</strong>
									</p>
									<p class="fly-desc">{k.about}</p>
									<ul class="ranges">
										{#each list as m, i (i)}
											<li>
												<span class="years">{formatYear(m.year)}</span>
												<CurrencyText text={m.text} />
											</li>
										{/each}
									</ul>
								</Flyout>
							{/if}
						{/each}
						{#each SPAN_KINDS as k (k.label)}
							{@const list = shownSpans.filter((s) => s.detail === k.detail)}
							{#if list.length}
								<Flyout label="{k.label}: which years" title="{k.label}: which years?" class="key">
									{#snippet trigger()}{@render spanKey(k.detail)}{k.label}{/snippet}
									<p class="fly-head">{@render spanKey(k.detail)}<strong>{k.label}</strong></p>
									<p class="fly-desc">{k.about}</p>
									<ul class="ranges">
										{#each list as s (s.from)}
											<li>
												<span class="years">{formatYears(s.from, s.to)}</span>
												{s.text}
											</li>
										{/each}
									</ul>
								</Flyout>
							{/if}
						{/each}
					</div>{/if}
			</div>
		{/if}
		<p class="meta" id="{id}-range" class:quiet={!outOfRange && !waiting && !!told.tier}>
			{#if outOfRange}
				<span class="warn">Data covers {formatYears(min, max)}.</span>
			{:else if waiting}
				Choose the places below to see which years have data
			{:else if !tiers}
				Loading coverage…
			{:else if told.tier === 'months'}
				Data for the months of {told.text} only
			{:else if told.tier && year === latestFor}
				Latest data, in place of {told.text}’s own
			{:else if told.tier}
				{TIER_INFO[told.tier].label} data for {told.text}
			{:else}
				<span class="warn">No data for {told.text}</span>
			{/if}
		</p>
	</div>
{/if}

<style>
	.pin {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}
	.row {
		display: flex;
		align-items: center;
		gap: 0.5rem;
	}
	.year-box {
		display: flex;
		flex: none;
		border: 1.5px solid var(--border);
		border-radius: var(--radius-sm);
		background: var(--surface-2);
	}
	.year-box:focus-within {
		border-color: var(--accent);
	}
	.arrows {
		display: flex;
		flex-direction: column;
		width: 1.35rem;
		border-left: 1px solid var(--border);
	}
	.arrows button {
		flex: 1;
		display: grid;
		place-items: center;
		min-height: 0;
		padding: 0;
		border: 0;
		background: none;
		color: var(--text-muted);
		cursor: pointer;
		touch-action: none;
		user-select: none;
		-webkit-user-select: none;
	}
	.arrows button + button {
		border-top: 1px solid var(--border);
	}
	.arrows button:hover:enabled {
		color: var(--accent);
	}
	.arrows button:disabled {
		opacity: 0.35;
		cursor: default;
	}
	.arrows svg {
		width: 0.6rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.6;
	}
	.year {
		width: 3.6em;
		padding: 0.2rem 0.3rem;
		border: 0;
		background: none;
		color: inherit;
		font-family: var(--mono);
		font-size: 0.95rem;
		font-variant-numeric: tabular-nums slashed-zero;
		text-align: center;
	}
	/* Room for "2100 BCE" where the years reach back so far. */
	.year.era {
		width: 6.6em;
	}
	.year-box.invalid {
		border-color: var(--negative);
	}
	/* Room under a long track for its labelled years. */
	.row.ticked {
		padding-bottom: 0.9rem;
	}
	/*
	 * The native range input sits over the patterned bands, invisible: the thumb is drawn on the
	 * track's own scale, and the track takes the pointer (onTrackDown).
	 */
	.track {
		position: relative;
		flex: 1;
		min-width: 0;
		min-height: 1.5rem;
		display: flex;
		align-items: center;
		cursor: pointer;
		user-select: none;
		-webkit-user-select: none;
	}
	.bands {
		position: absolute;
		inset: 50% 0 auto;
		box-sizing: content-box;
		height: 12px;
		transform: translateY(-50%);
		border: 1px solid var(--rule);
		background: var(--surface-2);
		overflow: hidden;
	}
	.band {
		position: absolute;
		top: 0;
		bottom: 0;
	}
	/* A long run without data, squeezed: two slanted strokes, as where an axis is broken. */
	.break {
		position: absolute;
		top: 0;
		left: 50%;
		width: 8px;
		height: 100%;
		margin-left: -4px;
		overflow: visible;
	}
	.break path {
		fill: none;
		stroke: var(--rule);
		stroke-width: 1.2;
		vector-effect: non-scaling-stroke;
	}
	.break .cut {
		fill: var(--surface);
		stroke: none;
	}
	/* A notch through the band's top edge where the years get more or less room. */
	.seam {
		position: absolute;
		top: calc(50% - 10px);
		width: 1px;
		height: 4px;
		margin-left: -0.5px;
		background: var(--rule);
		pointer-events: none;
	}
	.ticks {
		position: absolute;
		inset: calc(50% + 14px) 0 auto;
		height: 0.8rem;
		font-size: 0.68rem;
		line-height: 1;
		color: var(--text-muted);
		font-variant-numeric: tabular-nums;
		pointer-events: none;
	}
	.tick {
		position: absolute;
		top: 0;
		white-space: nowrap;
	}
	.tick.mid {
		transform: translateX(-50%);
	}
	.ticks :global(.tick[data-crowded]) {
		visibility: hidden;
	}
	.tick.start {
		left: 0;
	}
	.tick.end {
		right: 0;
	}
	/* Over the bands, marks and spans, as the native thumb was. */
	.thumb {
		position: absolute;
		top: 50%;
		width: 0.7rem;
		height: 1.25rem;
		margin-left: -0.35rem;
		box-sizing: border-box;
		border: 1.5px solid var(--rule);
		background: var(--surface);
		transform: translateY(-50%);
		pointer-events: none;
	}
	.slider:focus-visible ~ .thumb {
		outline: 2px solid var(--accent);
		outline-offset: 2px;
	}
	/* Marks stand a little proud of the band, so they read over any pattern. */
	.marks {
		position: absolute;
		inset: 50% 0 auto;
		height: 20px;
		transform: translateY(-50%);
		pointer-events: none;
	}
	/* Solid lines, each with a halo of the page colour so it reads over any band pattern. Told
	   apart by colour (none of them a level's), and a new symbol's by its round head too. */
	.mark {
		position: absolute;
		top: 0;
		bottom: 0;
		width: 2px;
		margin-left: -1px;
		background: var(--text);
		box-shadow: 0 0 0 1.5px var(--surface);
	}
	.repeg {
		--mark: var(--accent-2);
	}
	.symbol {
		--mark: light-dark(#b0129a, #dd9fd0);
	}
	.mark.repeg,
	.mark.symbol {
		background: var(--mark);
	}
	.mark.symbol::before,
	.mark-key.symbol::before {
		content: '';
		position: absolute;
		top: -3px;
		left: 50%;
		width: 7px;
		height: 7px;
		border-radius: 50%;
		background: var(--mark);
		transform: translateX(-50%);
	}
	.mark.symbol::before {
		box-shadow: 0 0 0 1.5px var(--surface);
	}
	.mark-key {
		position: relative;
		display: inline-block;
		width: 3px;
		height: 12px;
		margin: 0 0.3rem 0 0.15rem;
		vertical-align: -1px;
		background: var(--mark, var(--text));
	}
	/*
	 * Under the band, so its rating still shows: a heavy line for years with months to choose, a
	 * thin dotted one for high inflation known by the year only.
	 */
	.spans {
		position: absolute;
		inset: calc(50% + 8px) 0 auto;
		height: 5px;
		pointer-events: none;
	}
	.spans span {
		position: absolute;
		top: 1px;
		min-width: 3px;
		border-top: 2px dotted var(--tier-d);
	}
	.span-key {
		display: inline-block;
		width: 14px;
		margin-right: 0.15rem;
		border-top: 2px dotted var(--tier-d);
		vertical-align: 3px;
	}
	.spans .by-month,
	.span-key.by-month {
		border-top: 5px solid var(--tier-d);
	}
	.spans .by-month {
		top: 0;
	}
	/* A diamond on the months' line; the month picker marks its months with days the same way. */
	.by-day {
		position: absolute;
		top: -1px;
		width: 7px;
		height: 7px;
		margin-left: -3.5px;
		background: var(--text);
		box-shadow: 0 0 0 1.5px var(--surface);
		transform: rotate(45deg);
	}
	.by-day.key-mark {
		position: static;
		display: inline-block;
		margin: 0 0.25rem;
		box-shadow: none;
	}
	/* Kept in place over the track, so screen readers' touch exploration still finds it. */
	.slider {
		position: relative;
		flex: 1;
		min-width: 0;
		height: 1.5rem;
		margin: 0;
		background: transparent;
		appearance: none;
		opacity: 0;
		pointer-events: none;
	}
	.slider::-webkit-slider-runnable-track {
		height: 0.7rem;
		background: transparent;
	}
	.slider::-moz-range-track {
		height: 0.7rem;
		background: transparent;
	}
	.slider::-webkit-slider-thumb {
		appearance: none;
		width: 0.7rem;
		height: 1.25rem;
		margin-top: -0.275rem;
		border: 1.5px solid var(--rule);
		border-radius: 0;
		background: var(--surface);
	}
	.slider::-moz-range-thumb {
		width: 0.7rem;
		height: 1.25rem;
		border: 1.5px solid var(--rule);
		border-radius: 0;
		background: var(--surface);
	}
	/* Tiers, then “No data” and the marks, each from a new line; each wraps when its line is full. */
	.legend {
		display: flex;
		flex-direction: column;
		gap: 0.1rem;
		margin: 0 0 0 -0.3rem;
		font-size: 0.72rem;
		color: var(--text-muted);
	}
	.legend-row {
		display: flex;
		flex-wrap: wrap;
		/* Wrapped keys as far apart as two rows: 24px targets (SC 2.5.8). */
		gap: 0.1rem 0.2rem;
		white-space: nowrap;
	}
	.legend :global(.key) {
		display: inline-flex;
		align-items: center;
		gap: 0.3rem;
		padding: 0.1rem 0.3rem;
		border: 1px solid transparent;
		border-radius: var(--radius-sm);
	}
	.legend :global(.key:hover),
	.legend :global(.key[aria-expanded='true']) {
		border-color: var(--border);
		color: var(--text);
	}
	/* 24 × 12 inside the border: whole pattern tiles (6px dots, 4px hatching). */
	.swatch {
		display: inline-block;
		flex: none;
		box-sizing: content-box;
		width: 18px;
		height: 12px;
		border: 1px solid var(--rule);
	}
	@media (max-width: 43.99rem) {
		.legend-row {
			gap: 0 0.1rem;
		}
		.legend :global(.key) {
			min-height: 1.6rem;
			gap: 0.25rem;
			padding-inline: 0.2rem;
		}
	}
	/* A finger drags the track (onTrackDown); sideways only, so the page still scrolls from it. */
	@media (pointer: coarse) {
		.year-box {
			height: 3rem;
		}
		.arrows {
			width: 2.1rem;
		}
		.arrows svg {
			width: 0.8rem;
		}
		.track {
			height: 3rem;
			touch-action: pan-y;
		}
		/* Zoomed in, any drag would move the page under the finger. */
		.track.zoomed {
			touch-action: none;
		}
	}
	/* The browser drew the native thumb in system colours; the drawn one needs them set. */
	@media (forced-colors: active) {
		.thumb {
			forced-color-adjust: none;
			border-color: CanvasText;
			background: Canvas;
		}
		.slider:focus-visible ~ .thumb {
			outline-color: Highlight;
		}
		.seam,
		.break path {
			forced-color-adjust: none;
		}
		.seam {
			background: CanvasText;
		}
		.break path {
			stroke: CanvasText;
		}
		.break .cut {
			fill: Canvas;
		}
	}
	.fly-head {
		display: flex;
		align-items: center;
		gap: 0.45rem;
		margin: 0 0 0.3rem;
	}
	.fly-desc {
		margin: 0 0 0.45rem;
		color: var(--text-muted);
	}
	.ranges {
		margin: 0;
		padding: 0;
		list-style: none;
		max-height: 50vh;
		overflow-y: auto;
	}
	.ranges li {
		padding: 0.35rem 0;
		border-top: 1px solid var(--border);
	}
	.years {
		font-family: var(--mono);
		font-weight: 600;
	}
	.muted {
		color: var(--text-muted);
	}
	/* Only warnings show; the year's level is for screen readers (the legend explains levels). */
	.meta.quiet {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip: rect(0 0 0 0);
		white-space: nowrap;
	}
	.meta {
		margin: 0;
		font-size: 0.78rem;
		color: var(--text-muted);
	}
	.warn {
		color: var(--negative);
	}
</style>
