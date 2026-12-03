<script lang="ts">
	import type { CurrencyId } from '#lib/domain/types.js';
	import type { Side } from '#lib/stores/converter.svelte.js';

	/**
	 * Pick a currency for either side of the converter; the side the browser was opened for is
	 * emphasised.
	 */
	let {
		id,
		name,
		selected,
		side,
		onchoose
	}: {
		id: CurrencyId;
		/** For the buttons' accessible names. */
		name: string;
		selected: Record<Side, CurrencyId>;
		/** The side the browser was opened for. */
		side: Side;
		onchoose: (side: Side) => void;
	} = $props();

	const WORD: Record<Side, string> = { from: 'source', to: 'target' };
</script>

<div class="use" role="group" aria-label="Use {name}">
	{#each ['from', 'to'] as const as s (s)}
		{@const chosen = selected[s] === id}
		<button
			type="button"
			class:primary={s === side}
			disabled={chosen}
			aria-label={chosen ? `${name} is the ${WORD[s]}` : `Use ${name} as ${WORD[s]}`}
			onclick={() => onchoose(s)}
		>
			{#if chosen}<svg viewBox="0 0 16 16" aria-hidden="true">
					<path d="M3.5 8.4 6.6 11.3 12.5 4.8" />
				</svg>{/if}
			{chosen ? `The ${WORD[s]}` : `As ${WORD[s]}`}
		</button>
	{/each}
</div>

<style>
	.use {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0.4rem;
	}
	button {
		display: inline-flex;
		justify-content: center;
		align-items: center;
		gap: 0.3rem;
		padding: 0.4rem 0.6rem;
		border: 1.5px solid var(--rule);
		border-radius: var(--radius-sm);
		background: var(--surface);
		color: inherit;
		font: inherit;
		font-size: 0.85rem;
		font-weight: 600;
		cursor: pointer;
	}
	button.primary {
		background: var(--ink);
		color: var(--ink-contrast);
	}
	button:hover:not(:disabled) {
		background: var(--accent);
		border-color: var(--accent);
		color: var(--accent-contrast);
	}
	button:disabled {
		border-color: var(--accent);
		background: var(--surface);
		color: var(--accent);
		cursor: default;
	}
	svg {
		width: 0.9rem;
		height: 0.9rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 2.2;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
</style>
