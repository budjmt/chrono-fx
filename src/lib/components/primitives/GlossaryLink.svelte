<script lang="ts">
	import { anchorOf, TERMS } from '#lib/format/glossary.js';

	/** A term in running text, which leads to its glossary entry. */
	let { id, text }: { id: string; text: string } = $props();

	const meaning = $derived(TERMS.find((t) => t.id === id)?.meaning);
	/** Already the address's hash, the link wouldn't open a glossary since closed. */
	function open() {
		const entry = document.getElementById(anchorOf(id));
		const glossary = entry?.closest('details');
		if (glossary) glossary.open = true;
	}
</script>

<!-- On one line, as in CurrencyLink. -->
<!-- prettier-ignore -->
<a class="term" href="#{anchorOf(id)}" title={meaning} onclick={open}>{text}</a>

<style>
	/* Quieter than a currency's: the words read as before, and can be looked up. */
	.term {
		color: inherit;
		text-decoration: underline dotted 1px;
		text-decoration-color: color-mix(in srgb, currentColor 45%, transparent);
		text-underline-offset: 0.2em;
	}
	.term:hover {
		color: var(--accent);
		text-decoration-color: currentColor;
	}
</style>
