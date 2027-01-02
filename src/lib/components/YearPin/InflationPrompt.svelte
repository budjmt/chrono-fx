<script lang="ts">
	import type { CurrencyId, Year } from '#lib/domain/types.js';
	import { formatYear } from '#lib/domain/period.js';
	import CurrencyLink from '#lib/components/primitives/CurrencyLink.svelte';

	interface Props {
		/** "Argentina" */
		economy: string;
		from: Year;
		to: Year;
		/** Months are on offer, just above. */
		months: boolean;
		/** Those months are exchange rates, with no prices known. */
		ratesOnly: boolean;
		/** The year pinned, when it has no figure of its own. */
		yearly?: Year;
		/** The last steady year before, and the currency then if it was another. */
		stable?: { year: Year; currency?: { id: CurrencyId; name: string } };
		onstable: (year: Year) => void;
	}

	let { economy, from, to, months, ratesOnly, yearly, stable, onstable }: Props = $props();

	const when = $derived(from === to ? `in ${from}` : `between ${from} and ${to}`);
	const said = $derived(
		ratesOnly
			? `Exchange rates in ${economy} are known by the month ${from === to ? `in ${from}` : `from ${from} to ${to}`}.`
			: `Prices in ${economy} rose very fast ${when}, ` +
					(yearly === undefined
						? 'so a yearly average is only a rough guide.'
						: `and there is no average for ${yearly}.`)
	);
</script>

<!-- F11: one line, not a dialog. It goes once a month is chosen. -->
<p class="prompt">
	{said}
	{#if months && stable}Choose a month above, or{:else if months}Choose a month above.{/if}
	{#if stable}
		<span class="choice">
			<button type="button" onclick={() => onstable(stable.year)}>
				{months ? 'use' : 'Use'}
				{formatYear(stable.year)}
			</button>{#if !stable.currency},{/if}
		</span>
		{#if stable.currency}(<CurrencyLink
				id={stable.currency.id}
				text={stable.currency.name}
			/>),{/if}
		the last steady year before.
	{/if}
</p>

<style>
	.prompt {
		margin: 0.35rem 0 0;
		padding-left: 0.6rem;
		border-left: 3px solid var(--tier-d);
		font-size: 0.8rem;
		line-height: 1.4;
		color: var(--text-muted);
	}
	/* The comma stays with the button. */
	.choice {
		white-space: nowrap;
	}
	button {
		padding: 0;
		border: 0;
		background: none;
		color: var(--accent);
		font: inherit;
		font-weight: 600;
		text-decoration: underline;
		text-underline-offset: 2px;
		cursor: pointer;
	}
	button:hover {
		color: var(--text);
	}
	@media (max-width: 43.99rem) {
		button {
			padding-block: 0.25rem;
		}
	}
</style>
