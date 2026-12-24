<script lang="ts">
	import type { CurrencyId } from '#lib/domain/types.js';
	import { currencyLinks } from './currency-links.js';
	import CurrencyLink from './CurrencyLink.svelte';
	import { glossaryParts } from './glossary.svelte.js';
	import type { Term } from '#lib/format/glossary.js';
	import { splitFractions } from '#lib/format/fraction.js';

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
		const named: Part[] = links?.names ? links.names.split(text, near, except) : [{ text }];
		const terms = glossary && glossaryParts.value;
		if (!terms) return named;
		const seen = new Set<string>();
		return named.flatMap((p) => (p.id ? [p] : terms.splitTerms(p.text, seen)));
	});
</script>

<!-- Fractions drawn as such ("¹⁄₁₀"), not left to fonts, most of which have no forms for them. -->
<!-- prettier-ignore -->
{#snippet plain(t: string)}{#each splitFractions(t) as f, k (k)}{#if typeof f === 'string'}{f}{:else}<span class="frac">{#if f.whole}{f.whole}&#8239;{/if}<sup>{f.num}</sup>⁄<sub>{f.den}</sub></span>{/if}{/each}{/snippet}

<!-- prettier-ignore -->
{#each parts as p, i (i)}{#if p.id}<CurrencyLink id={p.id} text={p.text} />{:else if p.term && glossaryParts.value}<glossaryParts.value.GlossaryLink id={p.term.id} text={p.text} />{:else}{@render plain(p.text)}{/if}{/each}

<style>
	.frac {
		white-space: nowrap;
	}
	/* Raised and lowered without opening up the line. */
	.frac sup,
	.frac sub {
		font-size: 0.68em;
		line-height: 0;
	}
	.frac sup {
		vertical-align: 0.45em;
	}
	.frac sub {
		vertical-align: -0.1em;
	}
</style>
