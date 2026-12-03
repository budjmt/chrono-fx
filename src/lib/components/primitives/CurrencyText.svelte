<script lang="ts">
	import type { CurrencyId } from '#lib/domain/types.js';
	import { currencyLinks } from './currency-links.js';
	import CurrencyLink from './CurrencyLink.svelte';

	/** Text in which each currency named opens its details (format/currency-links.ts). */
	let {
		text,
		near,
		except
	}: {
		text: string;
		/** The currencies it is about, to settle a name several share. */
		near?: CurrencyId[];
		/** Not marked: the currency whose details these are. */
		except?: CurrencyId;
	} = $props();

	const links = currencyLinks();
	const parts = $derived(links ? links.names.split(text, near, except) : [{ text }]);
</script>

<!-- prettier-ignore -->
{#each parts as p, i (i)}{#if p.id}<CurrencyLink id={p.id} text={p.text} />{:else}{p.text}{/if}{/each}
