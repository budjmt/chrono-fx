<!--
	The name as drawn, in outlines, so no font is loaded: "Chrono" in IBM Plex Sans,
	Regular after a tall, narrow C (Condensed Medium, its straight side lengthened); "FX" in KJV 1611
	(the King James Bible's black letter, by Fredrick R. Brennan; SIL Open Font License), centred on
	the C. The X's tail bends into a ruled line, as calligraphers rule under black
	letter: bars with slanted pen cuts, parted by diamonds. It ends in a thorn, as on the F's stem, two
	waves with the cut tip of the F's own foot, and a last diamond.
	Decorative: put the name as text beside it.
	The drawing is in the page as prerendered. The browser's scripts leave it out, being most of
	its weight again (N1): Svelte keeps what `{@html}` finds in the page, if it is
	given anything at all (not '').
-->
<script lang="ts">
	import drawing from './wordmark.svg?raw';
</script>

<!-- A file of this app's own. -->
<!-- eslint-disable-next-line svelte/no-at-html-tags -->
<span>{@html import.meta.env.SSR || import.meta.env.DEV ? drawing : ' '}</span>

<style>
	span {
		display: block;
	}
	span :global(svg) {
		display: block;
		width: 100%;
		fill: currentColor;
	}
	span :global(.fx) {
		fill: var(--accent);
	}
</style>
