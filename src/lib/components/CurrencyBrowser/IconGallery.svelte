<script lang="ts">
	import type { Currency, ImageCredit } from '#lib/domain/types.js';
	import { listName } from '#lib/data/catalog.js';
	import Dialog from '#lib/components/primitives/Dialog.svelte';
	import { cellBackground, SPRITE_URL } from '#lib/components/primitives/icons.svelte.js';
	import PictureThumbs from './PictureThumbs.svelte';
	import { loadFlags, pictureCredit, pictureSrc, picturesOf } from './pictures.svelte.js';

	/** Every picture of the currency, large: flags, banknotes and coins, each credited (I4). */
	let {
		open = $bindable(false),
		index = $bindable(0),
		currency: c,
		credits
	}: { open?: boolean; index?: number; currency: Currency; credits: ImageCredit[] } = $props();

	const images = $derived(picturesOf(c));
	const shown = $derived(images[Math.min(index, images.length - 1)]);
	const credit = $derived(pictureCredit(shown, credits));
	/** The primary icon is the first picture; the sprite holds a small copy of it. */
	const inSprite = $derived(index === 0 && !!c.icon);
	const src = $derived(shown && pictureSrc(shown, credits, 900));
	/** "Swiss Franc, 2 of 5". */
	const caption = $derived(
		images.length > 1
			? `${listName(c)}, ${Math.min(index, images.length - 1) + 1} of ${images.length}`
			: listName(c)
	);
	let failed = $state(false);

	$effect(() => {
		if (open) loadFlags(images);
	});
	$effect(() => {
		void src;
		failed = false;
	});
</script>

{#if shown}
	<Dialog id="gallery" title="Pictures" note={caption} bind:open>
		<figure>
			<div
				class="stage"
				class:flag={shown.kind === 'flag' || shown.kind === 'era-flag'}
				aria-live="polite"
			>
				{#if src && !failed}
					<img {src} alt={shown.alt} onerror={() => (failed = true)} />
				{:else if inSprite && c.icon}
					<!-- Offline, or the single-file build: the sprite's small picture, enlarged. -->
					<span
						class="cell"
						role="img"
						aria-label={shown.alt}
						style:background-image="url({SPRITE_URL})"
						style:background-size={cellBackground(c.icon.cell).size}
						style:background-position={cellBackground(c.icon.cell).position}
					></span>
				{:else}
					<p class="missing">{shown.alt}</p>
				{/if}
			</div>
			<figcaption>
				<span class="what">{shown.alt}</span>
				{#if credit}
					<!-- eslint-disable svelte/no-navigation-without-resolve -->
					<a href={credit.url} target="_blank" rel="noopener noreferrer">
						{credit.file}
					</a>.
					{#if credit.licenseUrl}<a
							href={credit.licenseUrl}
							target="_blank"
							rel="noopener noreferrer"
						>
							{credit.license}
						</a>{:else}{credit.license}{/if}, via Wikimedia Commons{#if shown.dated}; dated by
						<a href={shown.dated.url} target="_blank" rel="noopener noreferrer">
							{shown.dated.citation}
						</a>{:else}{shown.infobox
							? ', as shown in the Wikipedia article'
							: shown.kind === 'era-flag'
								? '; dated by Wikidata'
								: shown.kind === 'flag'
									? '; the current flag on Wikidata'
									: ''}{/if}.
					<!-- eslint-enable svelte/no-navigation-without-resolve -->
				{:else}
					Flag from flag-icons (MIT license).
				{/if}
				{#if failed || !src}
					<span class="muted">
						{inSprite
							? 'Showing the small version; the full image couldn’t be loaded.'
							: 'The image couldn’t be loaded.'}
					</span>
				{/if}
			</figcaption>
		</figure>
		{#if images.length > 1}<PictureThumbs {images} {credits} bind:index />{/if}
	</Dialog>
{/if}

<style>
	figure {
		margin: 0;
	}
	.stage {
		display: grid;
		place-items: center;
		min-height: 14rem;
		padding: 1rem;
		background: var(--surface-2);
	}
	.stage img {
		display: block;
		max-width: 100%;
		max-height: 55vh;
		object-fit: contain;
	}
	.flag img,
	.flag .cell {
		box-shadow: 0 0 0 1px rgb(0 0 0 / 0.14);
	}
	.cell {
		display: block;
		width: min(100%, 20rem);
		aspect-ratio: 4 / 3;
		background-repeat: no-repeat;
	}
	.missing {
		color: var(--text-muted);
		text-align: center;
	}
	figcaption {
		margin-top: 0.6rem;
		font-size: 0.82rem;
		color: var(--text-muted);
		overflow-wrap: break-word;
	}
	.what {
		display: block;
		color: var(--text);
		font-weight: 600;
		margin-bottom: 0.2rem;
	}
	.muted {
		display: block;
		margin-top: 0.3rem;
	}
</style>
