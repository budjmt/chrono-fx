<script lang="ts">
	import type { Snippet } from 'svelte';
	import Flyout from './Flyout.svelte';

	/**
	 * Controls on one line. Where they don't all fit, the first stays and the rest move into a menu.
	 */
	let {
		label,
		first,
		rest
	}: {
		/** On the menu's button. */
		label: string;
		first?: Snippet;
		/** Given a prefix for names that must be unique: the menu has its own copies. */
		rest: Snippet<[prefix: string]>;
	} = $props();

	let width = $state(0);
	let firstWidth = $state(0);
	/** Measured also while they are in the menu, so they come back as soon as they fit. */
	let restWidth = $state(0);
	let gap = $state(0);
	let row: HTMLElement | undefined = $state();
	$effect(() => {
		void width;
		if (row) gap = parseFloat(getComputedStyle(row).columnGap) || 0;
	});
	const collapsed = $derived(width > 0 && (first ? firstWidth + gap : 0) + restWidth > width);
</script>

<div class="row" class:collapsed class:alone={!first} bind:this={row} bind:clientWidth={width}>
	{#if first}<div class="first" bind:offsetWidth={firstWidth}>{@render first()}</div>{/if}
	<div class="shelf" inert={collapsed}>
		<div class="rest" bind:offsetWidth={restWidth}>{@render rest('')}</div>
	</div>
	{#if collapsed}
		<div class="more">
			<Flyout {label} class="more-button">
				{#snippet trigger()}
					<span class="face">
						{label}
						<svg viewBox="0 0 10 6" aria-hidden="true"><path d="M1.5 1.2 5 4.6l3.5-3.4" /></svg>
					</span>
				{/snippet}
				<span class="menu">{@render rest('menu-')}</span>
			</Flyout>
		</div>
	{/if}
</div>

<style>
	.row {
		position: relative;
		display: flex;
		align-items: flex-end;
		column-gap: 1.25rem;
	}
	.first {
		flex: none;
	}
	.rest {
		display: flex;
		gap: 1.25rem;
		width: max-content;
	}
	.collapsed .shelf {
		position: absolute;
		inset: 0 0 auto;
		height: 0;
		overflow: hidden;
		visibility: hidden;
	}
	.face {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		min-height: calc(2.25rem + 3px);
		padding: 0.3rem 0.7rem;
		border: 1.5px solid var(--rule);
		border-radius: var(--radius-sm);
		background: var(--surface);
		font-size: 0.88rem;
	}
	.face:hover {
		background: var(--surface-2);
	}
	svg {
		width: 0.65rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.5;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	.menu {
		display: flex;
		flex-direction: column;
		gap: 0.8rem;
	}
	/* Four methods, on two lines each, leave room for the rest; which are then as tall. */
	@media (min-width: 44rem) {
		.first {
			max-width: 27rem;
		}
		/* Five or six (in wheat, by weight of metal, for ancient money) take the room they need;
		   the rest go to the menu. */
		.first:has(:global(.buttons label:nth-of-type(5))) {
			max-width: 42rem;
		}
		.row:not(.alone) > :is(.first, .shelf) :global(.buttons label),
		.row:not(.alone) .face {
			min-height: 2.75rem;
		}
	}
	/* The first takes the whole line there; the menu goes on its heading's. */
	@media (max-width: 43.99rem) {
		.collapsed .first {
			flex: 1;
			min-width: 0;
		}
		.collapsed:not(.alone) .more {
			position: absolute;
			top: -0.55rem;
			right: 0;
		}
		.collapsed:not(.alone) .face {
			min-height: 1.75rem;
			padding: 0.1rem 0.6rem;
			border-color: var(--border);
			font-size: 0.8rem;
		}
	}
</style>
