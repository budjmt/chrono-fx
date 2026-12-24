<!--
	The wordmark's F on a clock face: its foot runs on round the dial, past a gold midnight, to a point
	with a short stroke flicked back, like an arrow. Faint diamonds mark 3 and 6. static/favicon.svg is
	the same with heavier lines and only midnight, for small sizes.
	The drawing is in the page as prerendered. The browser's scripts leave it out, being most of
	its weight again (N1): Svelte keeps what `{@html}` finds in the page, if it is
	given anything at all (not '').
-->
<script lang="ts">
	import drawing from './emblem.svg?raw';
</script>

<!-- A file of this app's own. -->
<!-- eslint-disable-next-line svelte/no-at-html-tags -->
<span>{@html import.meta.env.SSR || import.meta.env.DEV ? drawing : ' '}</span>

<style>
	span {
		display: block;
	}
	span :global(svg) {
		/* A little quieter on the dark page. */
		--disc: light-dark(#1f3ee0, #4055bb);
		display: block;
		width: 100%;
	}
</style>
