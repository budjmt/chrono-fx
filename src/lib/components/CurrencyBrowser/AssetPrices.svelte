<script lang="ts">
	import { priceStory, type DatedClose } from '#lib/domain/asset-history.js';
	import type { AssetSeries } from '#lib/domain/assets.js';

	/** A digital asset's closes in short, on its page: the turning points, then each year's. */
	let {
		series,
		error,
		locale,
		onretry
	}: {
		/** Loading when undefined. */
		series: AssetSeries | undefined;
		error: string | undefined;
		locale?: string;
		onretry: () => void;
	} = $props();

	const story = $derived(series && priceStory(series));
	/** Four decimals where every price is a few dollars or less, so a stablecoin's year isn't all $1.00. */
	const decimals = $derived(story && story.highest.usd < 10 ? 4 : 2);
	/** Four figures below ten cents, so $0.0001503 isn't $0.00. */
	const usd = (n: number) =>
		n.toLocaleString(locale, {
			style: 'currency',
			currency: 'USD',
			...(n >= 0.1
				? { minimumFractionDigits: decimals, maximumFractionDigits: decimals }
				: { minimumSignificantDigits: 4, maximumSignificantDigits: 4 })
		});
	const day = (iso: string) =>
		new Date(`${iso}T00:00:00Z`).toLocaleDateString(locale, {
			day: 'numeric',
			month: 'short',
			year: 'numeric',
			timeZone: 'UTC'
		});
	const points = $derived<[string, DatedClose][]>(
		story
			? [
					['First', story.first],
					['Highest', story.highest],
					['Lowest', story.lowest],
					['Last', story.last]
				]
			: []
	);
	const years = $derived(story ? story.years.toReversed() : []);
</script>

{#if story}
	<dl>
		{#each points as [label, p] (label)}
			<dt>{label}</dt>
			<dd><span class="num">{usd(p.usd)}</span>, {day(p.date)}</dd>
		{/each}
	</dl>
	<div class="scroll">
		<table>
			<thead>
				<tr>
					<th scope="col">Year</th>
					<th scope="col">Lowest</th>
					<th scope="col">Average</th>
					<th scope="col">Highest</th>
				</tr>
			</thead>
			<tbody>
				{#each years as y (y.year)}
					<tr>
						<th scope="row">{y.year}</th>
						<td>{usd(y.lowest)}</td>
						<td>
							{#if y.average === undefined}
								<span aria-hidden="true">–</span><span class="visually-hidden">
									Not a whole year
								</span>
							{:else}{usd(y.average)}{/if}
						</td>
						<td>{usd(y.highest)}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
	<p class="muted">
		Closing prices, by UTC day. A year without a price for every day has no average.
	</p>
{:else if error}
	<p class="error">{error} <button type="button" onclick={onretry}>Retry</button></p>
{:else}
	<p class="muted">Loading prices…</p>
{/if}

<style>
	dl {
		display: grid;
		grid-template-columns: auto 1fr;
		gap: 0.2rem 0.9rem;
		margin: 0.3rem 0 0.8rem;
	}
	dt {
		color: var(--muted);
	}
	dd {
		margin: 0;
	}
	.scroll {
		overflow-x: auto;
	}
	table {
		border-collapse: collapse;
	}
	th,
	td {
		padding: 0.2rem 1.2rem 0.2rem 0;
		text-align: right;
		white-space: nowrap;
		font-variant-numeric: tabular-nums;
	}
	th:first-child {
		text-align: left;
	}
	thead th {
		color: var(--muted);
		font-weight: 600;
	}
	tbody tr {
		border-top: 1px solid var(--border);
	}
	.num {
		font-variant-numeric: tabular-nums;
	}
	.muted {
		color: var(--muted);
	}
</style>
