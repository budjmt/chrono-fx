<script lang="ts">
	import type { CurrencyImage, ImageCredit } from '#lib/domain/types.js';
	import { loadFlags, PICTURE_KIND, pictureSrc } from './pictures.svelte.js';

	/** Thumbnails to choose which of a currency's pictures is shown. */
	let {
		images,
		credits,
		index = $bindable(0),
		vertical = false
	}: {
		images: CurrencyImage[];
		credits: ImageCredit[];
		index?: number;
		/** A column beside the picture, rather than a row beneath it. */
		vertical?: boolean;
	} = $props();

	$effect(() => loadFlags(images));
</script>

<div class="thumbs" class:vertical role="group" aria-label="Pictures">
	{#each images as img, i (i)}
		{@const t = pictureSrc(img, credits, 160)}
		<button
			type="button"
			class="thumb"
			aria-pressed={i === index}
			aria-label="{PICTURE_KIND[img.kind]}: {img.alt}"
			title={img.alt}
			onclick={() => (index = i)}
		>
			{#if t}<img src={t} alt="" loading="lazy" />{:else}<span class="kind">
					{PICTURE_KIND[img.kind]}
				</span>{/if}
		</button>
	{/each}
</div>

<style>
	.thumbs {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin-top: 0.6rem;
	}
	.vertical {
		flex-direction: column;
		flex-wrap: nowrap;
		margin-top: 0;
		/* Scrolls when there are more than fit beside the picture. */
		max-height: 100%;
		overflow-y: auto;
		padding: 2px;
	}
	.thumb {
		display: grid;
		/* One cell exactly the size of the content box, for the picture to fit within. */
		grid-template: minmax(0, 1fr) / minmax(0, 1fr);
		place-items: center;
		width: 4.5rem;
		height: 3.4rem;
		flex: none;
		padding: 0.2rem;
		overflow: hidden;
		border: 1.5px solid var(--border);
		border-radius: var(--radius-sm);
		background: var(--surface-2);
		cursor: pointer;
	}
	.thumb[aria-pressed='true'] {
		border-color: var(--accent);
		box-shadow: 0 0 0 1.5px var(--accent);
	}
	/* Sized to the button's content box, so a tall picture can't spill over its border. */
	.thumb img {
		display: block;
		width: 100%;
		height: 100%;
		min-height: 0;
		object-fit: contain;
	}
	.kind {
		font-size: 0.7rem;
		color: var(--text-muted);
	}
</style>
