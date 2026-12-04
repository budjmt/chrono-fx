<script lang="ts">
	import type { CurrencyId } from '#lib/domain/types.js';
	import { currencyLinks } from './currency-links.js';
	import CurrencyLink from './CurrencyLink.svelte';
	import GlossaryLink from './GlossaryLink.svelte';
	import { splitTerms, type Term } from '#lib/format/glossary.js';

	/** Text in which each currency named opens its details (format/currency-links.ts). */
	let {
		text,
		near,
		except,
		glossary = false
	}: {
		text: string;
		/** The currencies it is about, to settle a name several share. */
		near?: CurrencyId[];
		/** Not marked: the currency whose details these are. */
		except?: CurrencyId;
		/** Link the glossary's terms too, each at its first mention. */
		glossary?: boolean;
	} = $props();

	const links = currencyLinks();
	interface Part {
		text: string;
		id?: CurrencyId;
		term?: Term;
	}
	const parts = $derived.by((): Part[] => {
		const named: Part[] = links ? links.names.split(text, near, except) : [{ text }];
		if (!glossary) return named;
		const seen = new Set<string>();
		return named.flatMap((p) => (p.id ? [p] : splitTerms(p.text, seen)));
	});
</script>

<!-- prettier-ignore -->
{#each parts as p, i (i)}{#if p.id}<CurrencyLink id={p.id} text={p.text} />{:else if p.term}<GlossaryLink id={p.term.id} text={p.text} />{:else}{p.text}{/if}{/each}
