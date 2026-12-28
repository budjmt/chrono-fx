<script lang="ts">
	import type { Currency } from '#lib/domain/types.js';
	import GlyphBadge from './GlyphBadge.svelte';
	import { iconArt, loadSprite } from './icons.svelte.js';
	import { showPictures } from '#lib/stores/lightbox.svelte.js';

	/**
	 * I1 / D10: the primary icon (a coin, note or flag) leads, with the glyph badge tucked into
	 * its corner; without one, the badge alone. The footprint is always 4:3 at height `size`, so
	 * lists line up. Decorative unless `labelled`: the code and name are always written next to
	 * it (I2).
	 *
	 * With `view`, a click shows the currency's pictures large. A `button` on its own; `inside`
	 * another control (a picker's row, which a click would otherwise choose), the click is the
	 * icon's alone, and the control's keys are unchanged.
	 */
	let {
		currency,
		size = '2rem',
		labelled = false,
		view
	}: {
		currency: Currency;
		size?: string;
		labelled?: boolean;
		view?: 'button' | 'inside';
	} = $props();

	const icon = $derived(currency.icon);
	const bg = $derived(icon && iconArt(icon.cell));
	$effect(() => {
		if (bg && !bg.first) void loadSprite();
	});
	const open = () => showPictures(currency);
</script>

{#if icon && view === 'button'}
	<button
		type="button"
		class="icon view"
		style:--h={size}
		aria-label="View larger: {icon.alt}"
		title="View larger: {icon.alt}"
		onclick={open}
	>
		{@render art(false)}
	</button>
{:else if icon && view === 'inside'}
	<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
	<span
		class="icon view"
		style:--h={size}
		title="View larger: {icon.alt}"
		onclick={(e) => {
			e.stopPropagation();
			e.preventDefault();
			open();
		}}
	>
		{@render art(labelled)}
	</span>
{:else}
	<span class="icon" style:--h={size}>{@render art(labelled)}</span>
{/if}

{#snippet art(labelled: boolean)}
	{#if icon}
		<span
			class="art sprite-art {icon.kind}"
			class:first={bg?.first}
			class:ready={bg?.ready}
			style:--ph={icon.color}
			style:--bg-size={bg?.size}
			style:--bg-pos={bg?.position}
			title={view ? undefined : icon.alt}
			role={labelled ? 'img' : undefined}
			aria-label={labelled ? icon.alt : undefined}
			aria-hidden={labelled ? undefined : 'true'}
		></span>
		<span class="corner"><GlyphBadge {currency} size="calc({size} * 0.62)" compact /></span>
	{:else}
		<span class="solo"><GlyphBadge {currency} {size} /></span>
	{/if}
{/snippet}

<style>
	.icon {
		position: relative;
		display: inline-block;
		flex: none;
		width: calc(var(--h) * 4 / 3);
		height: var(--h);
	}
	.view {
		padding: 0;
		border: none;
		background: none;
		color: inherit;
		font: inherit;
		cursor: zoom-in;
	}
	.view:hover .art {
		filter: brightness(1.08);
	}
	.art {
		position: absolute;
		inset: 0;
	}
	/* Placeholder in the picture's own colour, shaped like it, faded out once the sprite is in. */
	.art::before {
		content: '';
		position: absolute;
		inset: 0;
		border-radius: 2px;
		background: var(--ph);
		transition: opacity 0.25s ease-out;
	}
	.art.coin::before {
		inset: 0 12.5%;
		border-radius: 50%;
	}
	.art.note::before {
		inset: 15% 0;
		opacity: 0.6;
	}
	.art.ready::before {
		opacity: 0;
	}
	.art::after {
		content: '';
		position: absolute;
		inset: 0;
		border-radius: 2px;
		background-size: var(--bg-size);
		background-position: var(--bg-pos);
		background-repeat: no-repeat;
	}
	.art.flag::after,
	.art.era-flag::after {
		box-shadow: inset 0 0 0 1px rgb(0 0 0 / 0.14);
	}
	.corner {
		position: absolute;
		right: calc(var(--h) * -0.2);
		bottom: calc(var(--h) * -0.18);
		display: flex;
	}
	.solo {
		position: absolute;
		inset: 0;
		display: flex;
		justify-content: center;
	}
	@media (prefers-reduced-motion: reduce) {
		.art::before {
			transition: none;
		}
	}
</style>
