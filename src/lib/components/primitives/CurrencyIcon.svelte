<script lang="ts">
	import type { Currency } from '#lib/domain/types.js';
	import GlyphBadge from './GlyphBadge.svelte';
	import { cellBackground, sprite, SPRITE_URL } from './icons.svelte.js';

	/**
	 * I1 / D10: the primary icon (a coin, note or flag) leads, with the glyph badge tucked into
	 * its corner; without one, the badge alone. The footprint is always 4:3 at height `size`, so
	 * lists line up. Decorative unless `labelled`: the code and name are always written next to
	 * it (I2).
	 */
	let {
		currency,
		size = '2rem',
		labelled = false
	}: { currency: Currency; size?: string; labelled?: boolean } = $props();

	const icon = $derived(currency.icon);
	const bg = $derived(icon ? cellBackground(icon.cell) : undefined);
</script>

<span class="icon" style:--h={size}>
	{#if icon}
		<span
			class="art {icon.kind}"
			class:ready={sprite.ready}
			style:--ph={icon.color}
			style:--sprite="url({SPRITE_URL})"
			style:--bg-size={bg?.size}
			style:--bg-pos={bg?.position}
			title={icon.alt}
			role={labelled ? 'img' : undefined}
			aria-label={labelled ? icon.alt : undefined}
			aria-hidden={labelled ? undefined : 'true'}
		></span>
		<span class="corner"><GlyphBadge {currency} size="calc({size} * 0.62)" compact /></span>
	{:else}
		<span class="solo"><GlyphBadge {currency} {size} /></span>
	{/if}
</span>

<style>
	.icon {
		position: relative;
		display: inline-block;
		flex: none;
		width: calc(var(--h) * 4 / 3);
		height: var(--h);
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
		background-image: var(--sprite);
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
