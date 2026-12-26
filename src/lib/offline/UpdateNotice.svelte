<script lang="ts">
	import { update } from './update.svelte.js';

	/** Shown when the site has been updated under an open page, or can be (docs/spec.md U7). */
	let busy = $state(false);
</script>

{#if update.outdated || update.ready}
	<p class="update" role="status">
		<span>
			{update.outdated
				? 'ChronoFX has been updated since you opened this page. Load it again to go on.'
				: 'A new version of ChronoFX is ready.'}
		</span>
		<button
			type="button"
			disabled={busy}
			onclick={() => {
				busy = true;
				void update.reload();
			}}
		>
			{busy ? 'Loading…' : 'Load again'}
		</button>
	</p>
{/if}

<style>
	.update {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.5rem 1rem;
		margin: 0 0 1rem;
		padding: 0.6rem 0.8rem;
		border-radius: var(--radius-sm);
		background: var(--warn-bg);
		color: var(--warn-text);
		font-size: 0.88rem;
	}
	button {
		padding: 0.35rem 0.8rem;
		border: 1.5px solid currentColor;
		border-radius: var(--radius-sm);
		background: transparent;
		color: inherit;
		font: inherit;
		font-weight: 600;
		cursor: pointer;
	}
</style>
