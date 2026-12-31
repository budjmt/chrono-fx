<script lang="ts">
	import type { CurrencyImage, ImageCredit } from '#lib/domain/types.js';
	import { captionOf, loadFlags, PICTURE_KIND, pictureSrc } from './pictures.svelte.js';

	/** Thumbnails to choose which of a currency's pictures is shown. */
	let {
		images,
		credits,
		index = $bindable(0),
		layout = 'wrap'
	}: {
		images: CurrencyImage[];
		credits: ImageCredit[];
		index?: number;
		/**
		 * `column`: beside the picture, scrolling down. `row`: one line under it, scrolling across
		 * (a carousel). `wrap`: as many lines as they take.
		 */
		layout?: 'wrap' | 'column' | 'row';
	} = $props();

	let list: HTMLElement | undefined = $state();
	/** Chosen here, so in view already: the list stays exactly where it is. */
	let tapped = false;

	$effect(() => loadFlags(images));

	// Chosen otherwise (arrows, keys, or before the list was shown): brought into view if it
	// isn't. By hand, not scrollIntoView, which would also scroll whatever holds the list.
	function reveal() {
		const b = list?.children[index] as HTMLElement | undefined;
		if (!list || !b) return;
		const pad = 4;
		if (layout === 'row') {
			if (b.offsetLeft < list.scrollLeft) list.scrollLeft = b.offsetLeft - pad;
			else if (b.offsetLeft + b.offsetWidth > list.scrollLeft + list.clientWidth)
				list.scrollLeft = b.offsetLeft + b.offsetWidth - list.clientWidth + pad;
		} else if (layout === 'column') {
			if (b.offsetTop < list.scrollTop) list.scrollTop = b.offsetTop - pad;
			else if (b.offsetTop + b.offsetHeight > list.scrollTop + list.clientHeight)
				list.scrollTop = b.offsetTop + b.offsetHeight - list.clientHeight + pad;
		}
	}
	$effect(() => {
		void index;
		if (tapped) tapped = false;
		else reveal();
	});
	/**
	 * Commons makes a small copy when it is first asked for, which took up to ten seconds, while the
	 * larger one was often there already. So both are asked for once one is in view: whichever comes
	 * first is shown, and the larger one stays (the user, 2026-12-27). Not where data is to be saved.
	 */
	const sharpened = (larger: string | undefined) => (img: HTMLImageElement) => {
		const saving = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
		if (!larger || saving) return;
		let gone = false;
		const seen = new IntersectionObserver((all) => {
			if (!all.some((e) => e.isIntersecting)) return;
			seen.disconnect();
			const full = new Image();
			full.src = larger;
			// Decoded first, so that nothing blinks as it takes the small one's place.
			full.decode().then(
				() => !gone && (img.src = larger),
				() => {}
			);
		});
		seen.observe(img);
		return () => {
			gone = true;
			seen.disconnect();
		};
	};

	// In a dialog just opening, the list has no size yet when the effect runs: measured then,
	// every thumbnail looks in view. Again once it is laid out, and whenever it changes size.
	$effect(() => {
		if (!list) return;
		const o = new ResizeObserver(() => reveal());
		o.observe(list);
		return () => o.disconnect();
	});
</script>

<div
	bind:this={list}
	class="thumbs"
	class:column={layout === 'column'}
	class:row={layout === 'row'}
	role="group"
	aria-label="Pictures"
>
	{#each images as img, i (i)}
		{@const t = pictureSrc(img, credits, 250)}
		<button
			type="button"
			class="thumb"
			aria-pressed={i === index}
			aria-label="{PICTURE_KIND[img.kind]}: {captionOf(img)}"
			title={captionOf(img)}
			onclick={() => {
				tapped = i !== index;
				index = i;
			}}
		>
			{#if t}<img
					src={t}
					alt=""
					loading="lazy"
					{@attach sharpened(pictureSrc(img, credits, 960))}
				/>{:else}<span class="kind">
					{PICTURE_KIND[img.kind]}
				</span>{/if}
		</button>
	{/each}
</div>

<style>
	.thumbs {
		position: relative;
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin-top: 0.6rem;
	}
	.column {
		flex-direction: column;
		flex-wrap: nowrap;
		margin-top: 0;
		/* Scrolls down when there are more than fit beside the picture; never across. */
		max-height: 100%;
		overflow: hidden auto;
		scrollbar-width: thin;
		padding: 2px;
	}
	/* As wide as the column leaves, beside a scrollbar if there is one, so each shows whole. */
	.column .thumb {
		width: 100%;
	}
	.row {
		flex-wrap: nowrap;
		margin-top: 0;
		overflow: auto hidden;
		scrollbar-width: thin;
		padding: 2px;
	}
	.row .thumb {
		width: 6rem;
		height: 4.5rem;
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
