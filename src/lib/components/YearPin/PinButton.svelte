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

<!-- F2: icon-only toggle beside the currency picker; the calendar becomes × once pinned. -->
<button
	type="button"
	class="pin-button"
	class:pinned
	aria-label={label}
	aria-pressed={pinned}
	title={label}
	onclick={() => (pinned ? onunpin() : onpin())}
>
	{#if pinned}
		<svg viewBox="0 0 16 16" aria-hidden="true">
			<path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.8" />
		</svg>
	{:else}
		<svg viewBox="0 0 16 16" aria-hidden="true">
			<rect
				x="1.5"
				y="2.5"
				width="13"
				height="12"
				fill="none"
				stroke="currentColor"
				stroke-width="1.4"
			/>
			<path d="M1.5 6h13M5 1v3M11 1v3" stroke="currentColor" stroke-width="1.4" />
			<path
				d="M4 8.5h2M7 8.5h2M10 8.5h2M4 11.5h2M7 11.5h2"
				stroke="currentColor"
				stroke-width="1.4"
			/>
		</svg>
	{/if}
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
		width: 1.25rem;
		height: 1.25rem;
	}
	.pin-button:hover,
	.pin-button:focus-visible {
		border-color: var(--accent);
		color: var(--accent);
	}
	.pinned {
		border-style: solid;
	}
	.pinned:hover,
	.pinned:focus-visible {
		border-color: var(--negative);
		color: var(--negative);
	}
</style>
