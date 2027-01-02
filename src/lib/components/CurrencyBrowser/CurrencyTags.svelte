<script lang="ts" module>
	import type { Currency, CurrencyKind, Region } from '#lib/domain/types.js';

	export const REGION_LABELS: Record<Region, string> = {
		africa: 'Africa',
		americas: 'Americas',
		asia: 'Asia',
		europe: 'Europe',
		oceania: 'Oceania',
		international: 'International'
	};
	export const KIND_LABELS: Record<CurrencyKind, string> = {
		national: 'National',
		union: 'Monetary union',
		colonial: 'Colonial',
		private: 'Company or private money',
		camp: 'Ghetto or camp money',
		account: 'Unit of account',
		other: 'Other',
		digital: 'Digital asset'
	};
</script>

<script lang="ts">
	import { shortRegion } from '#lib/format/place.js';

	/** A currency's region, status and type, kept to one line of a card where they fit. */
	let { currency: c }: { currency: Currency } = $props();

	const region = $derived(c.subregion?.name ?? REGION_LABELS[c.region]);
	const short = $derived(shortRegion(region));
</script>

<ul aria-label="Classification">
	{#if short === region}
		<li>{region}</li>
	{:else}
		<li title={region}>
			<span aria-hidden="true">{short}</span><span class="visually-hidden">{region}</span>
		</li>
	{/if}
	<li>{c.validTo === undefined ? 'Current' : 'Historical'}</li>
	<li>{KIND_LABELS[c.kind]}</li>
</ul>

<style>
	ul {
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}
	li {
		padding: 0.05rem 0.35rem;
		border: 1px solid var(--border);
		border-radius: var(--radius-sm);
		background: var(--surface);
		font-size: 0.68rem;
		font-weight: 600;
		font-stretch: 85%;
		letter-spacing: 0.03em;
		text-transform: uppercase;
		color: var(--text-muted);
	}
</style>
