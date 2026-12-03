<script lang="ts" module>
	const counter = { next: 0 };
</script>

<script lang="ts">
	import { tick, type Snippet } from 'svelte';

	/**
	 * A button that opens a small panel of explanation beside it. Built on the popover API:
	 * Escape and clicks elsewhere close it, it sits above dialogs, and the button reports
	 * whether it is expanded.
	 */
	let {
		label,
		title,
		class: cls = '',
		trigger,
		children
	}: {
		/** Accessible name of the button. */
		label: string;
		/** Tooltip on the button. */
		title?: string;
		class?: string;
		trigger: Snippet;
		children: Snippet;
	} = $props();

	const id = `flyout-${++counter.next}`;
	let button: HTMLButtonElement | undefined = $state();
	let panel: HTMLElement | undefined = $state();
	let open = $state(false);

	/** Below the button, or above it when there is no room; kept inside the viewport. */
	function place() {
		if (!button || !panel) return;
		const b = button.getBoundingClientRect();
		const p = panel.getBoundingClientRect();
		const gap = 6;
		const margin = 8;
		const below = b.bottom + gap + p.height <= innerHeight - margin || b.top < p.height + gap;
		const top = below ? b.bottom + gap : b.top - gap - p.height;
		const left = Math.min(Math.max(margin, b.left), innerWidth - margin - p.width);
		panel.style.top = `${Math.max(margin, top)}px`;
		panel.style.left = `${Math.max(margin, left)}px`;
	}

	/** The content is only rendered while open (long lists have hundreds of badges). */
	function opening(e: ToggleEvent) {
		if (e.newState !== 'open' || !panel) return;
		panel.style.visibility = 'hidden';
		open = true;
	}

	async function toggled(e: ToggleEvent) {
		open = e.newState === 'open';
		if (!open || !panel) return;
		await tick();
		place();
		panel.style.visibility = '';
	}

	$effect(() => {
		if (!open) return;
		// The page or a dialog body may scroll or resize under it: follow the button.
		let frame = 0;
		const follow = () => {
			cancelAnimationFrame(frame);
			frame = requestAnimationFrame(place);
		};
		addEventListener('scroll', follow, { capture: true, passive: true });
		addEventListener('resize', follow);
		return () => {
			cancelAnimationFrame(frame);
			removeEventListener('scroll', follow, { capture: true });
			removeEventListener('resize', follow);
		};
	});
</script>

<button
	bind:this={button}
	type="button"
	class="trigger {cls}"
	aria-label={label}
	{title}
	popovertarget={id}
	onclick={(e) => e.stopPropagation()}
>
	{@render trigger()}
</button>
<!-- A span: flyouts sit inside paragraphs, where a div isn't allowed (the server-rendered page
     would be re-parsed differently from the app's, and fail to hydrate). -->
<span
	bind:this={panel}
	{id}
	popover="auto"
	class="flyout"
	role="dialog"
	aria-label={label}
	onbeforetoggle={opening}
	ontoggle={toggled}
>
	{#if open}{@render children()}{/if}
</span>

<style>
	.trigger {
		display: inline-flex;
		align-items: center;
		vertical-align: middle;
		margin: 0;
		padding: 0;
		border: 0;
		background: none;
		color: inherit;
		font: inherit;
		cursor: pointer;
	}
	/* Small keys and badges: a finger's reach around each, without moving anything. */
	@media (pointer: coarse) {
		.trigger {
			position: relative;
		}
		.trigger::after {
			content: '';
			position: absolute;
			inset: -0.35rem -0.15rem;
		}
	}
	.flyout:popover-open {
		display: block;
	}
	.flyout {
		position: fixed;
		inset: auto;
		margin: 0;
		width: max-content;
		max-width: min(24rem, calc(100vw - 16px));
		padding: 0.7rem 0.85rem;
		border: 1.5px solid var(--rule);
		border-radius: var(--radius-sm);
		background: var(--surface);
		color: var(--text);
		box-shadow: var(--shadow);
		font-family: var(--font);
		font-size: 0.84rem;
		font-weight: 400;
		line-height: 1.45;
		letter-spacing: normal;
		text-transform: none;
		text-align: left;
		white-space: normal;
		/* Inherited from where the button is, though the panel floats free of it: a reference's
		   hanging indent would push its first lines out of the panel. */
		text-indent: 0;
		font-style: normal;
		font-stretch: normal;
		overflow-wrap: break-word;
		cursor: auto;
	}
</style>
