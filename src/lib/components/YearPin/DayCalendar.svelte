<script lang="ts">
	import { formatPeriod, monthName, weekday } from '#lib/domain/period.js';
	import { TIER_INFO } from '#lib/domain/reliability.js';
	import type { Month, Tier, Year } from '#lib/domain/types.js';

	interface Props {
		id: string;
		/** e.g. "source" — used in accessible names. */
		side: string;
		year: Year;
		month: Month;
		day?: number;
		/** Each day's reliability (null: the dollar wasn't quoted). */
		tiers: (Tier | null)[];
		/** The whole month's. */
		monthTier?: Tier | null;
		onchange: (day: number | undefined) => void;
	}

	let { id, side, year, month, day, tiers, monthTier, onchange }: Props = $props();

	const WEEK = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
	const lead = $derived(weekday(year, month, 1) - 1);
	/** Empty cells after the last day, so the grid's lines close. */
	const tail = $derived((7 - ((lead + tiers.length) % 7)) % 7);
	const rating = (t: Tier | null) =>
		t ? `data ${TIER_INFO[t].label.toLowerCase()}` : 'no quotation';
</script>

<!-- F11: a day of a month in which the currency lost most of its value. -->
<fieldset class="days">
	<legend class="visually-hidden">Day for the {side} amount</legend>
	<label class="whole" title="{formatPeriod({ year, month })} as a whole">
		<input
			type="radio"
			name="{id}-day"
			checked={day === undefined}
			onchange={() => onchange(undefined)}
		/>
		<span class="name">All of {monthName(month)}</span>
		<i class="fill tier-fill-{monthTier ?? 'none'}" aria-hidden="true"></i>
	</label>
	{#each WEEK as w (w)}<span class="weekday" aria-hidden="true">{w}</span>{/each}
	{#each { length: lead }, i (i)}<span class="blank" aria-hidden="true"></span>{/each}
	{#each tiers as t, i (i)}
		{@const name = `${WEEK[(lead + i) % 7]} ${formatPeriod({ year, month, day: i + 1 })}`}
		<label title="{name}: {rating(t)}" class:off={!t}>
			<input
				type="radio"
				name="{id}-day"
				aria-label="{formatPeriod({ year, month, day: i + 1 })}, {rating(t)}"
				checked={day === i + 1}
				disabled={!t}
				onchange={() => onchange(i + 1)}
			/>
			<span class="name" aria-hidden="true">{i + 1}</span>
			<i class="fill tier-fill-{t ?? 'none'}" aria-hidden="true"></i>
		</label>
	{/each}
	{#each { length: tail }, i (i)}<span class="blank" aria-hidden="true"></span>{/each}
</fieldset>

<style>
	/* As MonthRow: the whole month across the top, then its weeks from Monday. */
	.days {
		display: grid;
		grid-template-columns: repeat(7, minmax(0, 1fr));
		gap: 1px;
		margin: 0.35rem 0 0;
		padding: 0;
		border: 1px solid var(--border);
		border-radius: var(--radius-sm);
		background: var(--border);
		overflow: hidden;
	}
	label,
	.weekday,
	.blank {
		background: var(--surface);
	}
	label {
		position: relative;
		display: flex;
		flex-direction: column;
		font-size: 0.76rem;
		font-variant-numeric: tabular-nums;
		text-align: center;
		cursor: pointer;
	}
	.whole {
		grid-column: 1 / -1;
	}
	.weekday {
		padding: 0.1rem 0;
		color: var(--text-muted);
		font-size: 0.68rem;
		text-align: center;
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
		padding: 0.16rem 0.1rem;
	}
	.fill {
		display: block;
		height: 5px;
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
	@media (max-width: 43.99rem) {
		.name {
			padding-block: 0.4rem;
		}
	}
</style>
