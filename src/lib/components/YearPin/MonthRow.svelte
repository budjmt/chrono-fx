<script lang="ts">
	import { formatYear, monthName } from '#lib/domain/period.js';
	import { TIER_INFO } from '#lib/domain/reliability.js';
	import type { Month, Tier, Year } from '#lib/domain/types.js';

	interface Props {
		id: string;
		/** e.g. "source" — used in accessible names. */
		side: string;
		year: Year;
		month?: Month;
		/** Each month's reliability (null: no data); undefined while the months load. */
		tiers?: (Tier | null)[];
		/** Months with days to choose from. */
		withDays?: Month[];
		/** The whole year's. */
		yearTier?: Tier | null;
		onchange: (month: Month | undefined) => void;
	}

	let { id, side, year, month, tiers, withDays = [], yearTier, onchange }: Props = $props();

	const MONTHS = Array.from({ length: 12 }, (_, i) => (i + 1) as Month);
	const rating = (m: Month, t: Tier | null | undefined) =>
		(t ? `data ${TIER_INFO[t].label.toLowerCase()}` : 'no data') +
		(t && withDays.includes(m) ? ', by the day too' : '');
</script>

<!-- F11: a month of a year of high inflation, whose yearly average says little. -->
<fieldset class="months" aria-busy={!tiers}>
	<legend class="visually-hidden">Month for the {side} amount</legend>
	<label class="whole" title="The average of {formatYear(year)}">
		<input
			type="radio"
			name="{id}-month"
			checked={month === undefined}
			onchange={() => onchange(undefined)}
		/>
		<span class="name">Whole year</span>
		<i class="fill tier-fill-{yearTier ?? 'none'}" aria-hidden="true"></i>
	</label>
	{#each MONTHS as m (m)}
		{@const t = tiers?.[m - 1]}
		{@const name = `${monthName(m)} ${formatYear(year)}`}
		<label title="{name}: {tiers ? rating(m, t) : 'loading'}" class:off={!t}>
			<input
				type="radio"
				name="{id}-month"
				aria-label="{name}, {tiers ? rating(m, t) : 'loading'}"
				checked={month === m}
				disabled={!t && month !== m}
				onchange={() => onchange(m)}
			/>
			<span class="name" aria-hidden="true">{monthName(m, 'en', 'short')}</span>
			{#if t && withDays.includes(m)}<i class="by-day" aria-hidden="true"></i>{/if}
			<i class="fill tier-fill-{t ?? 'none'}" aria-hidden="true"></i>
		</label>
	{/each}
</fieldset>
{#if withDays.some((m) => tiers?.[m - 1])}
	<p class="key" aria-hidden="true"><i class="by-day"></i> Has daily data</p>
{/if}

<style>
	/* Whole year across the top, then the months in one run of six by two. */
	.months {
		display: grid;
		grid-template-columns: repeat(6, minmax(0, 1fr));
		margin: 0.15rem 0 0;
		padding: 0;
		border: 1px solid var(--border);
		border-radius: var(--radius-sm);
		overflow: hidden;
	}
	label {
		position: relative;
		display: flex;
		flex-direction: column;
		font-size: 0.76rem;
		text-align: center;
		cursor: pointer;
	}
	.whole {
		grid-column: 1 / -1;
	}
	label:not(.whole) {
		border-top: 1px solid var(--border);
	}
	label:not(.whole, :nth-of-type(6n + 2)) {
		border-left: 1px solid var(--border);
	}
	/* Over the whole cell, so it takes the click and the focus ring. */
	input {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		margin: 0;
		opacity: 0;
		cursor: inherit;
	}
	.name {
		padding: 0.22rem 0.1rem;
	}
	/* As on the year slider (YearPin). */
	.by-day {
		width: 6px;
		height: 6px;
		background: currentColor;
		transform: rotate(45deg);
	}
	label .by-day {
		position: absolute;
		top: 4px;
		right: 4px;
		width: 5px;
		height: 5px;
		pointer-events: none;
	}
	label:has(:checked) .by-day {
		background: var(--surface);
	}
	.key {
		display: flex;
		align-items: center;
		gap: 0.4rem;
		margin: 0.25rem 0 0 0.2rem;
		color: var(--text-muted);
		font-size: 0.72rem;
	}
	.fill {
		display: block;
		height: 6px;
		border-top: 1px solid var(--rule);
	}
	label:hover:not(.off) .name {
		background: var(--surface-2);
	}
	label:has(:checked) .name {
		background: var(--text);
		color: var(--surface);
		font-weight: 600;
	}
	label:has(:focus-visible) {
		outline: 2px solid var(--accent);
		outline-offset: -2px;
	}
	.off {
		color: var(--text-muted);
		cursor: default;
	}
	.off .name {
		text-decoration: line-through;
	}
	.months[aria-busy='true'] .off .name {
		text-decoration: none;
	}
	@media (max-width: 43.99rem) {
		.name {
			padding-block: 0.4rem;
		}
	}
</style>
