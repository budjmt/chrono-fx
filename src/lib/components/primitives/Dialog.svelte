<script lang="ts">
	import type { Snippet } from 'svelte';

	/**
	 * A modal dialog on the native <dialog> element: focus moves in and is trapped, Escape and
	 * the backdrop close it, and focus returns to whatever opened it (S6).
	 */
	let {
		id,
		title,
		open = $bindable(false),
		wide = false,
		onclose,
		header,
		children
	}: {
		id: string;
		title: string;
		open?: boolean;
		wide?: boolean;
		onclose?: () => void;
		/** Controls under the title that stay put while the body scrolls. */
		header?: Snippet;
		children: Snippet;
	} = $props();

	let dialog: HTMLDialogElement | undefined = $state();

	$effect(() => {
		if (!dialog) return;
		if (open && !dialog.open) dialog.showModal();
		else if (!open && dialog.open) dialog.close();
	});

	function closed() {
		open = false;
		onclose?.();
	}
</script>

<!-- Clicks on the backdrop land on the dialog itself; Escape is handled natively. -->
<dialog
	bind:this={dialog}
	class:wide
	aria-labelledby="{id}-title"
	onclose={closed}
	onclick={(e) => {
		if (e.target === dialog) dialog?.close();
	}}
>
	<div class="frame">
		<header>
			<h2 id="{id}-title">{title}</h2>
			<button type="button" class="close" onclick={() => dialog?.close()} aria-label="Close">
				<svg viewBox="0 0 20 20" aria-hidden="true">
					<path d="M5 5l10 10M15 5 5 15" stroke="currentColor" stroke-width="2" />
				</svg>
			</button>
		</header>
		{#if header}<div class="controls">{@render header()}</div>{/if}
		<div class="body">
			{#if open}{@render children()}{/if}
		</div>
	</div>
</dialog>

<style>
	dialog {
		width: min(32rem, calc(100vw - 2rem));
		max-height: min(46rem, calc(100dvh - 2rem));
		padding: 0;
		border: 1.5px solid var(--rule);
		border-radius: var(--radius);
		background: var(--surface);
		color: var(--text);
		box-shadow: var(--shadow-pop);
	}
	dialog.wide {
		width: min(64rem, calc(100vw - 2rem));
		height: min(46rem, calc(100dvh - 2rem));
	}
	dialog::backdrop {
		background: rgb(12 14 21 / 0.55);
	}
	.frame {
		display: flex;
		flex-direction: column;
		height: 100%;
		max-height: inherit;
	}
	header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		padding: 0.85rem 1rem 0.7rem;
		border-bottom: 3px double var(--rule);
	}
	h2 {
		margin: 0;
		font-family: var(--serif);
		font-size: 1.45rem;
		font-weight: 600;
		line-height: 1.15;
	}
	.close {
		display: inline-grid;
		place-items: center;
		width: 2.25rem;
		height: 2.25rem;
		flex: none;
		border: 1.5px solid var(--border);
		border-radius: var(--radius-sm);
		background: var(--surface);
		color: inherit;
		cursor: pointer;
	}
	.close:hover {
		border-color: var(--rule);
	}
	.close svg {
		width: 1rem;
		height: 1rem;
	}
	.controls {
		padding: 0.75rem 1rem;
		border-bottom: 1px solid var(--border);
		background: var(--surface-2);
	}
	.body {
		flex: 1;
		min-height: 0;
		overflow-y: auto;
		overscroll-behavior: contain;
		padding: 1rem;
	}
	@media (max-width: 40rem) {
		dialog,
		dialog.wide {
			width: 100vw;
			max-width: 100vw;
			height: 100dvh;
			max-height: 100dvh;
			margin: 0;
			border: 0;
			box-shadow: none;
		}
	}
</style>
