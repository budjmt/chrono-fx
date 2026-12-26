<script lang="ts">
	import type { Snippet } from 'svelte';

	/**
	 * A modal dialog on the native <dialog> element: focus moves in and is trapped, Escape and
	 * the backdrop close it, and focus returns to whatever opened it (S6).
	 */
	let {
		id,
		title,
		note,
		open = $bindable(false),
		wide = false,
		fill = false,
		keep = false,
		onclose,
		header,
		children
	}: {
		id: string;
		title: string;
		/** Beside the title, quieter: a count, or what is shown. */
		note?: string;
		open?: boolean;
		wide?: boolean;
		/** Nearly the whole screen, and the body doesn't scroll: it lays itself out to fit. */
		fill?: boolean;
		/**
		 * Keep the content after closing, until this turns false: for content that is slow to
		 * remove, taken down a little at a time rather than all at once as the dialog closes.
		 */
		keep?: boolean;
		onclose?: () => void;
		/** Controls under the title that stay put while the body scrolls. */
		header?: Snippet;
		children: Snippet;
	} = $props();

	let dialog: HTMLDialogElement | undefined = $state();

	$effect(() => {
		if (!dialog) return;
		if (open && !dialog.open) {
			if (fill) wholePage();
			dialog.showModal();
		} else if (!open && dialog.open) shut();
	});

	/**
	 * A magnified page goes back to its own size: a dialog as large as the screen would be partly out
	 * of view, and what fills it may take every drag and pinch for itself. The limit is lifted again
	 * at once, so that the page can still be magnified.
	 */
	function wholePage() {
		if ((window.visualViewport?.scale ?? 1) <= 1.01) return;
		const meta = document.querySelector<HTMLMetaElement>('meta[name="viewport"]');
		if (!meta || meta.content.includes('maximum-scale')) return;
		const own = meta.content;
		meta.content = `${own}, maximum-scale=1`;
		setTimeout(() => (meta.content = own), 400);
	}

	function closed() {
		open = false;
		onclose?.();
	}

	/**
	 * Closes now and says so now. The dialog's own close event comes a task later: a click or a
	 * page load in between (reopening it from a link, say) would have been undone by it.
	 */
	let early = 0;
	function shut() {
		if (!dialog?.open) return;
		early++;
		dialog.close();
		closed();
	}
	function onCloseEvent() {
		if (early > 0) early--;
		else closed();
	}
</script>

<!-- Clicks on the backdrop land on the dialog itself; Escape (cancel) closes it the same way. -->
<dialog
	bind:this={dialog}
	class:wide
	class:fill
	aria-labelledby="{id}-title{note ? ` ${id}-note` : ''}"
	onclose={onCloseEvent}
	oncancel={(e) => {
		e.preventDefault();
		shut();
	}}
	onclick={(e) => {
		if (e.target === dialog) shut();
	}}
>
	<div class="frame">
		<header>
			<h2 id="{id}-title">{title}</h2>
			{#if note}<p class="note" id="{id}-note">{note}</p>{/if}
			<button type="button" class="close" onclick={shut} aria-label="Close">
				<svg viewBox="0 0 20 20" aria-hidden="true">
					<path d="M5 5l10 10M15 5 5 15" stroke="currentColor" stroke-width="2" />
				</svg>
			</button>
		</header>
		{#if header}<div class="controls">{@render header()}</div>{/if}
		<div class="body">
			{#if open || keep}{@render children()}{/if}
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
	dialog.fill {
		width: min(80rem, calc(100vw - 2rem));
		height: calc(100dvh - 2rem);
		max-height: calc(100dvh - 2rem);
	}
	/* A tablet or a phone: what fills it needs the room more than the page behind. */
	@media (max-width: 80rem) {
		dialog.fill {
			width: calc(100vw - 1rem);
			max-width: none;
			height: calc(100dvh - 1rem);
			max-height: none;
		}
	}
	/* Clipped, not hidden: hidden can still be scrolled, by a focus, with no way to scroll back. */
	.fill .body {
		display: flex;
		flex-direction: column;
		overflow: clip;
	}
	dialog::backdrop {
		background: rgb(14 13 11 / 0.6);
	}
	.frame {
		display: flex;
		flex-direction: column;
		height: 100%;
		max-height: inherit;
	}
	/* A title bar in ink, as the app's panels are ruled: unmistakably the frame, not content. */
	header {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		min-height: 2.75rem;
		padding-left: 1rem;
		background: var(--bar);
		color: var(--bar-text);
	}
	h2 {
		margin: 0;
		font-family: var(--font);
		font-size: 1rem;
		font-weight: 600;
		line-height: 1.2;
		white-space: nowrap;
	}
	.note {
		min-width: 0;
		margin: 0;
		padding-left: 0.75rem;
		border-left: 1px solid color-mix(in srgb, currentColor 35%, transparent);
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
		font-size: 0.85rem;
		color: color-mix(in srgb, var(--bar-text) 78%, var(--bar));
	}
	.close {
		display: grid;
		place-items: center;
		align-self: stretch;
		width: 2.75rem;
		flex: none;
		margin-left: auto;
		border: 0;
		background: transparent;
		color: inherit;
		cursor: pointer;
	}
	.close:hover {
		background: color-mix(in srgb, var(--bar-text) 18%, var(--bar));
	}
	.close:focus-visible {
		outline: 2px solid var(--bar-text);
		outline-offset: -4px;
	}
	.close svg {
		width: 1.1rem;
		height: 1.1rem;
	}
	.controls {
		padding: 0.75rem 1rem;
		border-bottom: 1.5px solid var(--rule);
		background: var(--surface-2);
	}
	.body {
		flex: 1;
		min-height: 0;
		overflow-y: auto;
		overscroll-behavior: contain;
		padding: 1rem;
	}
	/* A phone on its side: everything but the title bar scrolls, or the controls fill the screen. */
	@media (max-height: 30rem) {
		.frame {
			overflow-y: auto;
		}
		header {
			position: sticky;
			top: 0;
			z-index: 3;
			flex: none;
		}
		.body {
			flex: none;
			overflow: visible;
		}
		.fill .frame {
			overflow: hidden;
		}
		.fill .body {
			flex: 1;
			overflow: hidden;
			padding-block: 0.5rem;
		}
	}
	@media (max-width: 43.99rem) {
		.controls {
			padding: 0.6rem 0.75rem;
		}
		.body {
			padding-inline: 0.75rem;
		}
	}
	@media (max-width: 40rem) {
		dialog,
		dialog.wide,
		dialog.fill {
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
