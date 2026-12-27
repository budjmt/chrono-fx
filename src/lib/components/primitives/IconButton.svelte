<script lang="ts">
	/** A small square button (or link, given `href`) with a picture alone; its name is its tooltip. */
	let {
		icon,
		label,
		href,
		busy = false,
		onclick
	}: {
		icon: keyof typeof ICONS;
		label: string;
		href?: string;
		busy?: boolean;
		onclick?: (e: MouseEvent) => void;
	} = $props();

	const ICONS = {
		/** The header's map button has the same. */
		map: 'M2.5 5 7.5 3l5 2 5-2v12l-5 2-5-2-5 2zM7.5 3v12M12.5 5v12',
		/** A character and a letter, as browsers and translators show it. */
		translate:
			'M2 4.8h9.5M6.7 2.6v2.2M9.4 4.8c-.8 3-3.2 5.7-6.6 7.2M4.3 4.8c.8 2.6 2.6 4.6 5 5.8M9.8 17.5l3.9-9 3.9 9M11.1 14.6h5.2'
	};
</script>

{#snippet picture()}
	<svg viewBox="0 0 20 20" aria-hidden="true"><path d={ICONS[icon]} /></svg>
{/snippet}

{#if href}
	<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
	<a class="icon-button" {href} title={label} aria-label={label} data-sveltekit-reload>
		{@render picture()}
	</a>
{:else}
	<button
		type="button"
		class="icon-button"
		title={label}
		aria-label={label}
		aria-busy={busy}
		disabled={busy}
		{onclick}
	>
		{@render picture()}
	</button>
{/if}

<style>
	.icon-button {
		display: inline-grid;
		place-items: center;
		width: 2rem;
		height: 2rem;
		padding: 0;
		vertical-align: middle;
		border: 1.5px solid var(--border);
		border-radius: var(--radius-sm);
		background: transparent;
		color: var(--text-muted);
		cursor: pointer;
	}
	.icon-button:hover:not(:disabled),
	.icon-button:focus-visible {
		border-color: var(--accent);
		color: var(--accent);
	}
	.icon-button:disabled {
		cursor: progress;
		opacity: 0.6;
	}
	svg {
		width: 1.15rem;
		height: 1.15rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.6;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
</style>
