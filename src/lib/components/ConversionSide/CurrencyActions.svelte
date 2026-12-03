<script lang="ts">
	/**
	 * Beside a picker on the main screen: favourite the chosen currency, or open its details (the
	 * same two actions as on its card in the browser). Stacked, so they take little width.
	 */
	let {
		name,
		favorite,
		onfavorite,
		oninfo
	}: { name: string; favorite: boolean; onfavorite: () => void; oninfo: () => void } = $props();
</script>

<div class="actions">
	<button
		type="button"
		class="star"
		aria-pressed={favorite}
		aria-label="Favorite {name}"
		title={favorite ? `Remove ${name} from favorites` : `Add ${name} to favorites`}
		onclick={onfavorite}
	>
		<svg viewBox="0 0 20 20" aria-hidden="true">
			<path
				d="M10 2.2l2.4 5 5.4.6-4 3.7 1.1 5.3L10 14.1l-4.9 2.7 1.1-5.3-4-3.7 5.4-.6z"
				stroke-linejoin="round"
			/>
		</svg>
	</button>
	<button
		type="button"
		class="info"
		aria-label="Details of {name}"
		title="Details of {name}"
		onclick={oninfo}
	>
		<svg viewBox="0 0 20 20" aria-hidden="true">
			<circle cx="10" cy="10" r="7.5" />
			<path d="M10 9v5M10 6.2v.1" />
		</svg>
	</button>
</div>

<style>
	.actions {
		display: grid;
		grid-template-rows: 1fr 1fr;
		gap: 0.3rem;
		flex: none;
		width: 2.4rem;
	}
	button {
		display: grid;
		place-items: center;
		padding: 0;
		border: 1.5px solid var(--border);
		border-radius: var(--radius-sm);
		background: transparent;
		color: var(--text-muted);
		cursor: pointer;
	}
	button:hover,
	button:focus-visible {
		border-color: var(--accent);
		color: var(--accent);
	}
	svg {
		width: 1.05rem;
		height: 1.05rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.6;
		stroke-linecap: round;
	}
	.star[aria-pressed='true'] {
		color: var(--accent-2);
	}
	.star[aria-pressed='true'] svg {
		fill: currentColor;
	}
</style>
