<script lang="ts">
	interface Props {
		/** e.g. "source" — used in the accessible name. */
		side: string;
		pinned: boolean;
		onpin: () => void;
		onunpin: () => void;
	}

	let { side, pinned, onpin, onunpin }: Props = $props();

	const label = $derived(
		pinned ? `Unpin the ${side} year (use today)` : `Pin a year for the ${side} amount`
	);
</script>

<!-- F2: icon-only toggle beside the currency picker: the same calendar either way, its days
     replaced by an × once a year is pinned. -->
<button
	type="button"
	class="pin-button"
	class:pinned
	aria-label={label}
	aria-pressed={pinned}
	title={label}
	onclick={() => (pinned ? onunpin() : onpin())}
>
	<svg viewBox="0 0 20 20" aria-hidden="true">
		<path d="M2.5 4h15v13.5h-15zM2.5 7.5h15M6.5 2v3.5M13.5 2v3.5" />
		{#if pinned}<path d="m7 9.5 6 6M13 9.5l-6 6" />
		{:else}<path d="M5.6 10.8h2M9 10.8h2M12.4 10.8h2M5.6 14.2h2M9 14.2h2" />{/if}
	</svg>
</button>

<style>
	.pin-button {
		display: grid;
		place-items: center;
		flex: none;
		width: 3.4rem;
		align-self: stretch;
		border: 1.5px dashed var(--border);
		border-radius: var(--radius-sm);
		background: transparent;
		color: var(--text-muted);
		cursor: pointer;
	}
	.pin-button svg {
		width: 1.75rem;
		height: 1.75rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.3;
	}
	.pin-button:hover,
	.pin-button:focus-visible {
		border-color: var(--accent);
		color: var(--accent);
	}
	.pinned {
		border-style: solid;
		color: var(--text);
	}
	.pinned:hover,
	.pinned:focus-visible {
		border-color: var(--negative);
		color: var(--negative);
	}
</style>
