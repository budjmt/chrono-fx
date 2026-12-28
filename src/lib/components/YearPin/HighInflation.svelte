<script lang="ts">
	import { monthName } from '#lib/domain/period.js';
	import type { Side } from '#lib/stores/converter.svelte.js';
	import type { AppSession } from '#lib/stores/session.svelte.js';
	import type { datedFor, inflationFor } from './coverage.js';
	import DayCalendar from './DayCalendar.svelte';
	import InflationPrompt from './InflationPrompt.svelte';
	import MonthRow from './MonthRow.svelte';
	import PickerDisclosure from './PickerDisclosure.svelte';

	/** Below a side's slider: a year's months and days, and in high inflation a way out. */
	let {
		side,
		session,
		inflation: e,
		dated,
		open = $bindable()
	}: {
		side: Side;
		session: AppSession;
		inflation: ReturnType<typeof inflationFor>;
		dated: ReturnType<typeof datedFor>;
		/** Which of its pickers are open. */
		open: { months: boolean; days: boolean };
	} = $props();

	const conv = $derived(session.conv);
	const year = $derived(side === 'from' ? conv.fromYear : conv.toYear);
	const name = $derived(side === 'from' ? 'source' : 'target');
</script>

<!-- Household purchasing power is for whole years: a month is shown only to be taken off. -->
{#if (e || dated) && year !== undefined && (!conv.byHousehold || conv.pin(side)?.month)}
	{@const month = conv.pin(side)?.month}
	{#if dated}
		{@const days = conv.past?.dayTiers(side)}
		<PickerDisclosure
			label="Month"
			value={month ? monthName(month) : 'Whole year'}
			bind:open={open.months}
		>
			<MonthRow
				id={side}
				side={name}
				{year}
				{month}
				tiers={conv.past?.monthTiers(side)}
				withDays={conv.past?.monthsWithDays(side)}
				yearTier={dated.yearTier}
				onchange={(m) => conv.setMonth(side, m)}
			/>
		</PickerDisclosure>
		{#if month && days}
			{@const day = conv.pin(side)?.day}
			<PickerDisclosure
				label="Day"
				value={day ? String(day) : `All of ${monthName(month)}`}
				bind:open={open.days}
			>
				<DayCalendar
					id={side}
					side={name}
					{year}
					{month}
					{day}
					tiers={days}
					monthTier={conv.past?.monthTiers(side)?.[month - 1]}
					onchange={(d) => conv.setDay(side, d)}
				/>
			</PickerDisclosure>
		{/if}
		{#if session.monthlyError}<p class="months-error" role="status">
				{session.monthlyError}
				<button type="button" class="retry" onclick={() => session.retryHistory()}>Retry</button>
			</p>{/if}
	{/if}
	{#if e && month === undefined}
		<InflationPrompt
			economy={e.economy}
			from={e.from}
			to={e.to}
			months={e.months}
			ratesOnly={e.ratesOnly}
			yearly={e.yearTier ? undefined : year}
			stable={e.stable}
			onstable={(y) => conv.setYear(side, y)}
		/>
	{/if}
{/if}

<style>
	.months-error {
		margin: 0.2rem 0 0;
		font-size: 0.8rem;
		color: var(--negative);
	}
	.retry {
		margin-left: 0.5rem;
		padding: 0.15rem 0.6rem;
		border: 1.5px solid currentColor;
		border-radius: var(--radius-sm);
		background: transparent;
		color: inherit;
		font: inherit;
		font-weight: 600;
		cursor: pointer;
	}
</style>
