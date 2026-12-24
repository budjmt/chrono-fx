<script lang="ts" generics="Money">
	import type { Snippet } from 'svelte';
	import { roundForTier } from '#lib/domain/reliability.js';
	import type { CurrencyId, Period, Tier } from '#lib/domain/types.js';
	import type { ConverterState } from '#lib/stores/converter.svelte.js';

	/** Where each side's money is spent, and the usual conversion beside the comparison (R-063). */
	let {
		conv,
		names,
		money,
		moneyText
	}: {
		conv: ConverterState;
		names: (id: CurrencyId) => string;
		/** An amount of a side's money, as the page writes it. */
		money: (side: 'from' | 'to', amount: number, period: Period | undefined, tier: Tier) => Money;
		moneyText: Snippet<[Money]>;
	} = $props();

	const usual = $derived.by(() => {
		const r = conv.usual;
		if (!conv.result.ok || !r?.ok || !Number.isFinite(r.amount)) return undefined;
		const side = conv.edited === 'from' ? 'to' : 'from';
		return money(side, roundForTier(r.amount, r.tier), conv.pin(side), r.tier);
	});
</script>

<div class="places">
	{#each ['from', 'to'] as const as side (side)}
		{@const places = conv.places(side)}
		{@const value = conv.place(side)}
		{#if places.length || value}
			<label>
				<!-- Both may be the same currency. -->
				<span>
					{side === 'from' ? 'From' : 'To'}: where the {names(conv.era(side))} is spent
				</span>
				<select
					id="household-{side}"
					value={value ?? ''}
					onchange={(e) => conv.setPlace(side, e.currentTarget.value || undefined)}
				>
					{#if !value}<option value="">Choose a place</option>{/if}
					<!-- A place whose money was another that year is kept, and the result says so. -->
					{#if value && !places.some((p) => p.code === value)}<option {value}>
							{conv.household?.data.places[value]?.name ?? value}
						</option>{/if}
					{#each places as p (p.code)}<option value={p.code}>{p.name}</option>{/each}
				</select>
			</label>
		{/if}
	{/each}
</div>
{#if usual}<p>The usual conversion gives {@render moneyText(usual)}.</p>{/if}

<style>
	.places {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr));
		gap: 0.7rem 1.25rem;
		margin-top: 0.7rem;
	}
	label {
		display: grid;
		gap: 0.3rem;
		min-width: 0;
	}
	p {
		margin: 0.6rem 0 0;
		font-size: 0.82rem;
		color: var(--text-muted);
	}
	select {
		width: 100%;
		min-width: 0;
		min-height: 2.5rem;
		padding: 0.3rem 0.5rem;
		border: 1.5px solid var(--rule);
		border-radius: var(--radius-sm);
		background: var(--surface);
		color: inherit;
		font: inherit;
	}
	select:focus-visible {
		outline: 2px solid var(--focus);
		outline-offset: 2px;
	}
	@media (max-width: 43.99rem) {
		select {
			min-height: 2.75rem;
			/* Below 16px, iOS zooms the page into the field. */
			font-size: 1rem;
		}
	}
</style>
