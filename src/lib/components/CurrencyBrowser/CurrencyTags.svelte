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
	/** Types whose full name would take a second line of a card. */
	const SHORT_KINDS: Partial<Record<CurrencyKind, string>> = {
		union: 'Union',
		private: 'Private',
		camp: 'Ghetto/camp',
		account: 'Account unit'
	};
</script>

<script lang="ts">
	import { shortRegion } from '#lib/format/place.js';

	/** A currency's region, status and type, kept to one line of a card where they fit. */
	let { currency: c }: { currency: Currency } = $props();

	const region = $derived(c.subregion?.name ?? REGION_LABELS[c.region]);
	const kind = $derived(KIND_LABELS[c.kind]);
</script>

<!-- Shortened, with the full name in the tooltip and for screen readers. -->
{#snippet tag(full: string, short: string)}
	{#if short === full}
		<li>{full}</li>
	{:else}
		<li title={full}>
			<span aria-hidden="true">{short}</span><span class="visually-hidden">{full}</span>
		</li>
	{/if}
{/snippet}

<ul aria-label="Classification">
	{@render tag(region, shortRegion(region))}
	<li>{c.validTo === undefined ? 'Current' : 'Historical'}</li>
	{@render tag(kind, SHORT_KINDS[c.kind] ?? kind)}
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
