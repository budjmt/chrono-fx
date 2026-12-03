<script lang="ts" module>
	/** A year marked on the slider's track, with what happened. */
	export interface SliderMark {
		year: Year;
		kind: 'changeover' | 'repeg' | 'symbol';
		text: string;
	}

	import type { Tier, Year } from '#lib/domain/types.js';

	export interface Band {
		tier: Tier | null;
		/** Position and width along the track, in percent. */
		left: number;
		width: number;
	}

	/**
	 * The slider track as bands, one per run of years with the same tier (U2). Each tier is drawn
	 * with its own pattern as well as its colour, so the shading doesn't rely on colour alone.
	 */
	export function trackBands(tiers: (Tier | null)[]): Band[] {
		const out: Band[] = [];
		let i = 0;
		while (i < tiers.length) {
			let j = i;
			while (j + 1 < tiers.length && tiers[j + 1] === tiers[i]) j++;
			out.push({
				tier: tiers[i] ?? null,
				left: (i / tiers.length) * 100,
				width: ((j + 1 - i) / tiers.length) * 100
			});
			i = j + 1;
		}
		return out;
	}
</script>

<script lang="ts">
	import { TIER_INFO } from '#lib/domain/reliability.js';
	import type { TierRange } from '#lib/format/why.js';
	import Flyout from '#lib/components/primitives/Flyout.svelte';
	import WhyList from '#lib/components/primitives/WhyList.svelte';

	interface Props {
		id: string;
		/** e.g. "source" — used in accessible names. */
		side: string;
		year?: Year;
		min: Year;
		max: Year;
		/** Coverage tier per year from `min` to `max`; undefined while history loads. */
		tiers?: (Tier | null)[];
		/** The years at a level (null: no data) and why, for the legend's flyouts. */
		explain?: (tier: Tier | null) => TierRange[];
		/** Years to mark on the track: currency changeovers and fixed-rate changes, each told. */
		marks?: SliderMark[];
		onchange: (year: Year | undefined) => void;
	}

	let { id, side, year, min, max, tiers, explain, marks = [], onchange }: Props = $props();

	const shown = $derived(marks.filter((m) => m.year >= min && m.year <= max));
	/** A year's place on the track, at the middle of its band. */
	const at = (y: Year) => ((y - min + 0.5) / (max - min + 1)) * 100;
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

	let draft = $state('');
	let editing = $state(false);
	$effect(() => {
		if (!editing) draft = year === undefined ? '' : String(year);
	});

	const tierAt = (y: Year) => tiers?.[y - min] ?? null;
	const currentTier = $derived(year === undefined ? null : tierAt(year));
	const outOfRange = $derived(
		editing && /^\d{4}$/.test(draft) && (Number(draft) < min || Number(draft) > max)
	);

	function onType(value: string) {
		draft = value.replace(/\D/g, '').slice(0, 4);
		const y = Number(draft);
		if (draft.length === 4 && y >= min && y <= max) onchange(y);
	}

	const bands = $derived(tiers ? trackBands(tiers) : []);
	/** The tiers on this track, in order, for the legend. */
	const present = $derived(
		(['A', 'B', 'C', 'D'] as const).filter((t) => bands.some((b) => b.tier === t))
	);

	const valueText = (y: Year | undefined) => {
		if (y === undefined) return undefined;
		const t = tierAt(y);
		const base = t ? `${y}, data ${TIER_INFO[t].label.toLowerCase()}` : `${y}, no data`;
		const here = shown.filter((m) => m.year === y).map((m) => m.text);
		return here.length ? `${base}; ${here.join('; ')}` : base;
	};
</script>

{#if year !== undefined}
	<div class="pin" role="group" aria-label="Year for the {side} amount">
		<div class="row">
			<label class="visually-hidden" for="{id}-year">Year for the {side} amount</label>
			<input
				id="{id}-year"
				class="year"
				type="text"
				inputmode="numeric"
				autocomplete="off"
				aria-invalid={outOfRange}
				aria-describedby="{id}-range"
				value={draft}
				onfocus={() => (editing = true)}
				onblur={() => (editing = false)}
				oninput={(e) => onType(e.currentTarget.value)}
			/>
			<!-- Re-created when the bounds change: a range input clamps its value to the bounds it
			     had when the value was set, so a URL year below the initial default min stuck. -->
			<div class="track">
				<div class="bands" aria-hidden="true">
					{#each bands as b, i (i)}
						<span
							class="band tier-fill-{b.tier ?? 'none'}"
							style:left="{b.left}%"
							style:width="{b.width}%"
						></span>
					{/each}
				</div>
				<!-- Changeovers and fixed-rate changes; told in the legend, and in each year's text. -->
				<div class="marks" aria-hidden="true">
					{#each shown as m, i (i)}
						<span class="mark {m.kind}" style:left="{at(m.year)}%" title={m.text}></span>
					{/each}
				</div>
				{#key `${min}-${max}`}
					<input
						class="slider"
						type="range"
						{min}
						{max}
						step="1"
						value={year}
						aria-label="Year for the {side} amount"
						aria-valuetext={valueText(year)}
						oninput={(e) => onchange(Number(e.currentTarget.value))}
					/>
				{/key}
			</div>
		</div>
		{#if present.length > 1 || bands.some((b) => b.tier === null) || shown.length}
			<!-- Each level explains, on click, which years have it and why. Screen readers also get
			     each year's level from aria-valuetext. -->
			<div class="legend">
				<div class="legend-row">
					{#each [...present, ...(bands.some((b) => b.tier === null) ? [null] : [])] as t (t)}
						{@const label = t ? TIER_INFO[t].label : 'No data'}
						<Flyout
							label="{label}: which years, and why"
							title="{label}: which years, and why?"
							class="key"
						>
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
										<span class="years">{r.from === r.to ? r.from : `${r.from}–${r.to}`}</span>
										{#if t}<WhyList reasons={r.reasons} />{:else}<span class="muted">
												No exchange rate or price data for these years.
											</span>{/if}
									</li>
								{/each}
							</ul>
						</Flyout>
					{/each}
				</div>
				{#if shown.length}<div class="legend-row">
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
											<li><span class="years">{m.year}</span> {m.text}</li>
										{/each}
									</ul>
								</Flyout>
							{/if}
						{/each}
					</div>{/if}
			</div>
		{/if}
		<p class="meta" id="{id}-range" class:quiet={!outOfRange && !!currentTier}>
			{#if outOfRange}
				<span class="warn">Data covers {min}–{max}.</span>
			{:else if !tiers}
				Loading coverage…
			{:else if currentTier}
				{TIER_INFO[currentTier].label} data for {year}
			{:else}
				<span class="warn">No data for {year}</span>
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
	.year {
		width: 4.2em;
		padding: 0.2rem 0.4rem;
		border: 1.5px solid var(--border);
		border-radius: var(--radius-sm);
		background: var(--surface-2);
		color: inherit;
		font-family: var(--mono);
		font-size: 0.95rem;
		font-variant-numeric: tabular-nums slashed-zero;
		text-align: center;
	}
	.year[aria-invalid='true'] {
		border-color: var(--negative);
	}
	/* The native range input sits over the patterned bands, with a transparent track. */
	.track {
		position: relative;
		flex: 1;
		min-width: 0;
		display: flex;
		align-items: center;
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
	.slider {
		position: relative;
		flex: 1;
		min-width: 0;
		height: 1.5rem;
		margin: 0;
		background: transparent;
		appearance: none;
		cursor: pointer;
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
	/* Tiers on one row, marks on the next. */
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
		flex-wrap: nowrap;
		gap: 0 0.2rem;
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
		/* One run of keys, wrapping only when the line is full. */
		.legend {
			flex-flow: row wrap;
			gap: 0 0.1rem;
		}
		.legend-row {
			display: contents;
		}
		.legend :global(.key) {
			min-height: 1.6rem;
			gap: 0.25rem;
			padding-inline: 0.2rem;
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
