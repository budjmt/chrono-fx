<script lang="ts">
	import type { Snippet } from 'svelte';

	/**
	 * A button inside running text. A real <button> is an atomic inline box: a long name can't
	 * wrap like words, and a line may break between it and the comma after it. This is an
	 * inline span with a button's role and keys (Enter and Space), so it wraps like text.
	 */
	let {
		title,
		label,
		onclick,
		children
	}: { title?: string; label?: string; onclick: () => void; children: Snippet } = $props();

	function keydown(e: KeyboardEvent) {
		if (e.key !== 'Enter' && e.key !== ' ') return;
		e.preventDefault();
		onclick();
	}
</script>

<span
	class="text-button"
	role="button"
	tabindex="0"
	{title}
	aria-label={label}
	{onclick}
	onkeydown={keydown}
>
	{@render children()}
</span>

<style>
	.text-button {
		color: var(--accent);
		text-decoration: underline dotted;
		text-underline-offset: 0.2em;
		cursor: pointer;
	}
	.text-button:hover {
		text-decoration-style: solid;
	}
</style>
