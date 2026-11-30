<script lang="ts" module>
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

	interface Props {
		id: string;
		/** e.g. "source" — used in accessible names. */
		side: string;
		year?: Year;
		min: Year;
		max: Year;
		/** Coverage tier per year from `min` to `max`; undefined while history loads. */
		tiers?: (Tier | null)[];
		onchange: (year: Year | undefined) => void;
	}

	let { id, side, year, min, max, tiers, onchange }: Props = $props();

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

	const valueText = (y: Year) => {
		const t = tierAt(y);
		return t ? `${y}, data ${TIER_INFO[t].label.toLowerCase()}` : `${y}, no data`;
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
						<span class="band t-{b.tier ?? 'none'}" style:left="{b.left}%" style:width="{b.width}%"
						></span>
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
		{#if present.length > 1 || bands.some((b) => b.tier === null)}
			<!-- Screen readers get each year's level from aria-valuetext instead. -->
			<p class="legend" aria-hidden="true">
				{#each present as t (t)}
					<span><i class="swatch t-{t}"></i>{TIER_INFO[t].label}</span>
				{/each}
				{#if bands.some((b) => b.tier === null)}<span>
						<i class="swatch t-none"></i>No data
					</span>{/if}
			</p>
		{/if}
		<p class="meta" id="{id}-range">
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
		height: 0.7rem;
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
	/* One pattern per tier, so the shading reads without colour: solid, stripes, dots, hatch. */
	.t-A {
		background: var(--tier-a);
	}
	.t-B {
		background: repeating-linear-gradient(
			135deg,
			var(--tier-b) 0 3px,
			color-mix(in srgb, var(--tier-b) 30%, var(--surface)) 3px 5px
		);
	}
	.t-C {
		background:
			radial-gradient(circle, var(--tier-c) 1.4px, transparent 1.7px) 0 0 / 4px 4px,
			color-mix(in srgb, var(--tier-c) 25%, var(--surface));
	}
	.t-D {
		background:
			repeating-linear-gradient(45deg, var(--tier-d) 0 1.5px, transparent 1.5px 4px),
			repeating-linear-gradient(-45deg, var(--tier-d) 0 1.5px, transparent 1.5px 4px),
			color-mix(in srgb, var(--tier-d) 20%, var(--surface));
	}
	.t-none {
		background: var(--surface-2);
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
	.legend {
		display: flex;
		flex-wrap: wrap;
		gap: 0.15rem 0.7rem;
		margin: 0;
		font-size: 0.7rem;
		color: var(--text-muted);
	}
	.legend span {
		display: inline-flex;
		align-items: center;
		gap: 0.3rem;
	}
	.swatch {
		display: inline-block;
		width: 1.4rem;
		height: 0.6rem;
		border: 1px solid var(--rule);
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
