<script lang="ts">
	import type { Reason } from '#lib/format/why.js';
	import CurrencyText from './CurrencyText.svelte';

	/** The reasons for a rating, under a lead-in ("Set by:"). */
	let { lead, reasons }: { lead?: string; reasons: Reason[] } = $props();
</script>

{#if reasons.length}
	{#if lead}<p class="lead">{lead}</p>{/if}
	<ul>
		{#each reasons as r (r.text)}
			<li>
				<CurrencyText text={r.text} />
				{#if r.detail}<span class="detail"><CurrencyText text={r.detail} /></span>{/if}
			</li>
		{/each}
	</ul>
{/if}

<style>
	.lead {
		font-weight: 600;
	}
	ul {
		margin: 0;
		padding-left: 1.1rem;
	}
	li + li {
		margin-top: 0.2rem;
	}
	.detail {
		display: block;
		color: var(--text-muted);
	}
</style>
