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
		if (open) loadFlags(images, credits);
	});
	const at = $derived(Math.min(index, images.length - 1));
	function step(by: number) {
		index = Math.min(images.length - 1, Math.max(0, at + by));
	}
	function onkeydown(e: KeyboardEvent) {
		if (images.length < 2 || e.altKey || e.ctrlKey || e.metaKey) return;
		if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
		step(e.key === 'ArrowLeft' ? -1 : 1);
		e.preventDefault();
	}
	$effect(() => {
		void src;
		failed = false;
	});
</script>

{#if shown}
	<Dialog id="gallery" title="Pictures" note={caption} fill bind:open>
		<!-- The picture as large as the screen allows; the thumbnails right under it, in one row
		     that never moves when one is chosen; then the credit, in a space of its own. -->
		<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
		<figure {onkeydown}>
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
			{#if images.length > 1}
				<div class="strip">
					<button
						type="button"
						class="arrow"
						aria-label="Previous picture"
						title="Previous picture"
						disabled={at === 0}
						onclick={() => step(-1)}
					>
						<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5" /></svg>
					</button>
					<PictureThumbs {images} {credits} bind:index layout="row" />
					<button
						type="button"
						class="arrow"
						aria-label="Next picture"
						title="Next picture"
						disabled={at === images.length - 1}
						onclick={() => step(1)}
					>
						<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3l5 5-5 5" /></svg>
					</button>
				</div>
			{/if}
			<figcaption>
				<span class="what">{shown.alt}</span>
				{#if credit}
					<!-- eslint-disable svelte/no-navigation-without-resolve -->
					<a href={credit.url} target="_blank" rel="noopener noreferrer">
						{credit.file}
					</a>.
					{#if credit.author}{credit.author},{/if}
					{#if credit.licenseUrl}<a
							href={credit.licenseUrl}
							target="_blank"
							rel="noopener noreferrer"
						>
							{credit.license}
						</a>{:else}{credit.license}{/if}, via {credit.via ??
						'Wikimedia Commons'}{#if shown.dated}; dated by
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
	</Dialog>
{/if}

<style>
	figure {
		display: grid;
		grid-template-rows: minmax(0, 1fr) auto auto;
		gap: 0.6rem;
		flex: 1;
		min-height: 0;
		margin: 0;
	}
	/* A fixed box, the picture fitted inside: another picture doesn't move what's below. */
	.stage {
		display: grid;
		grid-template: minmax(0, 1fr) / minmax(0, 1fr);
		place-items: center;
		min-height: 8rem;
		padding: 1rem;
		background: var(--surface-2);
	}
	.stage img {
		display: block;
		width: 100%;
		height: 100%;
		min-height: 0;
		object-fit: contain;
	}
	.flag img {
		box-shadow: none;
		filter: drop-shadow(0 0 1px rgb(0 0 0 / 0.3));
	}
	.strip {
		display: grid;
		grid-template-columns: auto minmax(0, 1fr) auto;
		align-items: center;
		gap: 0.4rem;
	}
	.arrow {
		display: grid;
		place-items: center;
		width: 2.5rem;
		height: 4.5rem;
		padding: 0;
		border: 1.5px solid var(--border);
		border-radius: var(--radius-sm);
		background: var(--surface);
		color: var(--text);
		cursor: pointer;
	}
	.arrow:hover:not(:disabled) {
		border-color: var(--accent);
	}
	.arrow:disabled {
		opacity: 0.35;
		cursor: default;
	}
	.arrow svg {
		width: 1.1rem;
		height: 1.1rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 2;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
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
	/* Its own space, scrolling if a credit is long, so the rows above stay where they are. */
	figcaption {
		height: 4.6rem;
		overflow-y: auto;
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
