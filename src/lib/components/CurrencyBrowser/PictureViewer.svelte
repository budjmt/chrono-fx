<script lang="ts">
	import type { Currency, ImageCredit } from '#lib/domain/types.js';
	import { cellBackground, loadSprite } from '#lib/components/primitives/icons.svelte.js';
	import PictureThumbs from './PictureThumbs.svelte';
	import {
		captionOf,
		isIcon,
		loadFlags,
		otherSide,
		PICTURE_KIND,
		pictureSrc,
		picturesOf
	} from './pictures.svelte.js';

	/**
	 * A currency's pictures inline in its details: the chosen one large, thumbnails beneath.
	 * The large picture opens the lightbox at that picture (`onopen`).
	 */
	let {
		currency: c,
		credits,
		index = $bindable(0),
		onopen
	}: {
		currency: Currency;
		credits: ImageCredit[];
		index?: number;
		onopen: () => void;
	} = $props();

	const images = $derived(picturesOf(c));
	const shown = $derived(images[Math.min(index, images.length - 1)]);
	const src = $derived(shown && pictureSrc(shown, credits, 640));
	let failed = $state(false);
	/** Its other side, beside it. */
	const other = $derived(otherSide(shown));
	const otherSrc = $derived(other && pictureSrc(other, credits, 640));
	let otherFailed = $state(false);

	$effect(() => loadFlags(images));
	$effect(() => {
		void src;
		failed = false;
	});
	$effect(() => {
		void otherSrc;
		otherFailed = false;
	});
</script>

{#if shown}
	<div class="viewer" class:single={images.length === 1}>
		<button
			type="button"
			class="large"
			class:flag={shown.kind === 'flag' || shown.kind === 'era-flag'}
			aria-label="View larger: {PICTURE_KIND[shown.kind]}, {captionOf(shown)}"
			title="View larger"
			onclick={onopen}
		>
			{#if src && !failed}
				{#if otherSrc && !otherFailed}
					<span class="sides">
						<img {src} alt="" onerror={() => (failed = true)} />
						<img src={otherSrc} alt="" onerror={() => (otherFailed = true)} />
					</span>
				{:else}
					<img {src} alt="" onerror={() => (failed = true)} />
				{/if}
			{:else if c.icon && isIcon(c, shown)}
				<!-- Offline, or the single-file build (no flag files): the sprite's copy, enlarged. -->
				<span
					class="cell sprite-cell"
					{@attach () => void loadSprite()}
					style:background-size={cellBackground(c.icon.cell).size}
					style:background-position={cellBackground(c.icon.cell).position}
				></span>
			{:else}
				<span class="missing">{shown.alt}</span>
			{/if}
			<svg class="zoom" viewBox="0 0 16 16" aria-hidden="true">
				<circle cx="7" cy="7" r="4.2" /><path d="M10.2 10.2 13.5 13.5M7 5v4M5 7h4" />
			</svg>
		</button>
		{#if images.length > 1}
			<div class="side"><PictureThumbs {images} {credits} bind:index layout="column" /></div>
		{/if}
		<p class="caption">{captionOf(shown)}</p>
	</div>
{/if}

<style>
	/* The picture with its thumbnails in a column beside it, as tall as the picture. */
	.viewer {
		display: grid;
		grid-template-columns: 1fr auto;
		grid-template-rows: auto auto;
		gap: 0.6rem;
	}
	.single {
		grid-template-columns: 1fr;
	}
	.side {
		position: relative;
	}
	/*
	 * Pinned on all four sides, so its width is the column's, known before any thumbnail loads.
	 * Left to shrink to fit, its width hung on the pictures' own sizes, and Safari on iPad laid it
	 * out before the lazy thumbnails arrived and didn't redo it: they showed cut off until a tap.
	 */
	.side > :global(.thumbs) {
		position: absolute;
		inset: 0;
	}
	.side {
		width: calc(4.5rem + 4px);
	}
	.large {
		position: relative;
		display: grid;
		/* One cell exactly the size of the content box, for the picture to fit within. */
		grid-template: minmax(0, 1fr) / minmax(0, 1fr);
		place-items: center;
		width: 100%;
		aspect-ratio: 16 / 10;
		min-width: 0;
		padding: 0.6rem;
		border: 1.5px solid var(--border);
		border-radius: var(--radius-sm);
		background: var(--surface-2);
		cursor: zoom-in;
	}
	.large:hover {
		border-color: var(--cur, var(--accent));
	}
	.large img {
		display: block;
		width: 100%;
		height: 100%;
		min-height: 0;
		object-fit: contain;
	}
	/* A note's or coin's two sides, each half the width, meeting at the middle. */
	.sides {
		display: grid;
		grid-template: minmax(0, 1fr) / repeat(2, minmax(0, 1fr));
		gap: 0.5rem;
		width: 100%;
		height: 100%;
		min-height: 0;
	}
	.sides img:first-child {
		object-position: right center;
	}
	.sides img:last-child {
		object-position: left center;
	}
	.flag img {
		box-shadow: 0 0 0 1px rgb(0 0 0 / 0.14);
	}
	.cell {
		display: block;
		height: 100%;
		aspect-ratio: 4 / 3;
		max-width: 100%;
		background-repeat: no-repeat;
	}
	.missing {
		color: var(--text-muted);
		font-size: 0.85rem;
		text-align: center;
	}
	.zoom {
		position: absolute;
		top: 0.4rem;
		right: 0.4rem;
		width: 1.4rem;
		height: 1.4rem;
		padding: 0.15rem;
		border-radius: 50%;
		background: var(--surface);
		fill: none;
		stroke: var(--text);
		stroke-width: 1.6;
		stroke-linecap: round;
		opacity: 0.85;
	}
	.caption {
		grid-column: 1 / -1;
		margin: 0;
		font-size: 0.8rem;
		color: var(--text-muted);
	}
</style>
