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

<!-- F2: icon-only toggle beside the currency picker; once pinned, × over a faint calendar. -->
<button
	type="button"
	class="pin-button"
	class:pinned
	aria-label={label}
	aria-pressed={pinned}
	title={label}
	onclick={() => (pinned ? onunpin() : onpin())}
>
	<svg viewBox="0 0 16 16" aria-hidden="true">
		<g class="calendar" stroke-width="1.4">
			<rect x="1.5" y="2.5" width="13" height="12" fill="none" stroke="currentColor" />
			<path d="M1.5 6h13M5 1v3M11 1v3" stroke="currentColor" />
			{#if !pinned}<path
					d="M4 8.5h2M7 8.5h2M10 8.5h2M4 11.5h2M7 11.5h2"
					stroke="currentColor"
				/>{/if}
		</g>
		{#if pinned}<path d="M5 7.25l6 6M11 7.25l-6 6" stroke="currentColor" stroke-width="1.2" />{/if}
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
		width: 1.4rem;
		height: 1.4rem;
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
	/* Larger, so the × fits inside the calendar's page without touching its lines. */
	.pinned svg {
		width: 2.4rem;
		height: 2.4rem;
	}
	/* A quiet backdrop, whatever colour the × takes. */
	.pinned .calendar {
		color: var(--border);
		stroke-width: 0.7;
	}
	.pinned:hover,
	.pinned:focus-visible {
		border-color: var(--negative);
		color: var(--negative);
	}
</style>
