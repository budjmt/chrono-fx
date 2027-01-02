<script lang="ts">
	import type { Currency, CurrencyImage, ImageCredit } from '#lib/domain/types.js';
	import { SvelteSet } from 'svelte/reactivity';
	import { listName } from '#lib/data/catalog.js';
	import Dialog from '#lib/components/primitives/Dialog.svelte';
	import { cellBackground, loadSprite } from '#lib/components/primitives/icons.svelte.js';
	import PictureThumbs from './PictureThumbs.svelte';
	import {
		captionOf,
		isIcon,
		loadFlags,
		otherSide,
		pictureCredit,
		pictureSrc,
		picturesOf
	} from './pictures.svelte.js';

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
	const otherCredit = $derived(pictureCredit(otherSide(shown), credits));
	/** The sprite holds a small copy of the primary icon. */
	const inSprite = $derived(isIcon(c, shown));
	/** The pictures' addresses that couldn't be loaded. */
	const broken = new SvelteSet<string>();
	const src = $derived(shown && pictureSrc(shown, credits, 900));
	/** A sharper copy, fetched once the picture is zoomed. */
	const big = $derived(shown && pictureSrc(shown, credits, 2000));
	/** "Swiss Franc, 2 of 5". */
	const caption = $derived(
		images.length > 1
			? `${listName(c)}, ${Math.min(index, images.length - 1) + 1} of ${images.length}`
			: listName(c)
	);
	const failed = $derived(!!src && broken.has(src));

	$effect(() => {
		if (open) loadFlags(images);
	});
	const at = $derived(Math.min(index, images.length - 1));
	/** The one shown and those either side, ready to slide in. */
	const slots = $derived([at - 1, at, at + 1].filter((i) => i >= 0 && i < images.length));
	function onkeydown(e: KeyboardEvent) {
		if (e.altKey || e.ctrlKey || e.metaKey) return;
		if (e.key === '+' || e.key === '=') zoomBy(1.5);
		else if (e.key === '-') zoomBy(1 / 1.5);
		else if (e.key === '0') reset();
		else if (images.length > 1 && (e.key === 'ArrowLeft' || e.key === 'ArrowRight'))
			go(e.key === 'ArrowLeft' ? -1 : 1);
		else return;
		e.preventDefault();
	}
	$effect(() => {
		void src;
		sharp = false;
	});

	/*
	 * Zoom and swipe, on the picture only, never the page (the stage takes every touch itself):
	 * pinch, Ctrl and the wheel (a touchpad's pinch), a double tap or click, or + and −; zoomed,
	 * a drag moves it. Unzoomed, a drag or a touchpad's sideways swipe brings the next or the
	 * previous picture.
	 */
	const MAX_ZOOM = 8;
	let stage: HTMLElement | undefined = $state();
	let zoom = $state(1);
	/** The picture's offset from the middle of the stage, in pixels. */
	let x = $state(0);
	let y = $state(0);
	/** How far the row of pictures has moved sideways, toward another. */
	let slide = $state(0);
	/** Eased into place, after a gesture rather than during one. */
	let easing = $state(false);
	let sharp = $state(false);
	const shownSrc = $derived(sharp && big && !broken.has(big) ? big : src);
	const zoomable = $derived(!!src && !failed);

	$effect(() => {
		if (zoom > 1.3) sharp = true;
	});
	// Another picture starts whole, and so does the lightbox opened again.
	$effect.pre(() => {
		void at;
		void open;
		zoom = 1;
		x = y = slide = 0;
	});

	function reset() {
		easing = true;
		zoom = 1;
		x = y = 0;
	}
	/**
	 * Slides the next or the previous picture in, then makes it the one shown. The pictures are a
	 * row, a stage's width apart (the stage's padding on either side), so the row moves that far.
	 */
	let pending: { from: number; to: number; timer: ReturnType<typeof setTimeout> } | undefined;
	function go(by: number) {
		finish();
		const to = Math.min(images.length - 1, Math.max(0, at + by));
		easing = true;
		if (to === at || !stage || matchMedia('(prefers-reduced-motion: reduce)').matches) {
			slide = 0;
			index = to;
			return;
		}
		slide = (to < at ? 1 : -1) * stage.clientWidth;
		pending = { from: at, to, timer: setTimeout(finish, 200) };
	}
	/** At once, and only if no thumbnail has been chosen meanwhile. */
	function finish() {
		if (!pending) return;
		clearTimeout(pending.timer);
		const { from, to } = pending;
		pending = undefined;
		easing = false;
		if (at === from) index = to;
		slide = 0;
	}

	/** The picture's size unzoomed, fitted in the stage; two sides' is that of both, which meet at the middle. */
	function fitted() {
		const sizes = [...(stage?.querySelectorAll<HTMLImageElement>('.current img') ?? [])].map(
			(pic) => {
				const w = pic.clientWidth;
				const h = pic.clientHeight;
				const nw = pic.naturalWidth || w;
				const nh = pic.naturalHeight || h;
				const r = nw && nh ? Math.min(w / nw, h / nh) : 1;
				return { w: nw * r, h: nh * r };
			}
		);
		return {
			w: Math.max(0, ...sizes.map((s) => s.w)) * sizes.length,
			h: Math.max(0, ...sizes.map((s) => s.h))
		};
	}
	/** Never zoomed out past whole, nor moved further than the picture's edges reach. */
	function clamp() {
		if (zoom <= 1) {
			zoom = 1;
			x = y = 0;
			return;
		}
		const f = fitted();
		const mx = Math.max(0, (zoom * f.w - (stage?.clientWidth ?? 0)) / 2);
		const my = Math.max(0, (zoom * f.h - (stage?.clientHeight ?? 0)) / 2);
		x = Math.min(mx, Math.max(-mx, x));
		y = Math.min(my, Math.max(-my, y));
	}
	/** Relative to the stage's middle. */
	function local(cx: number, cy: number) {
		const r = stage!.getBoundingClientRect();
		return { px: cx - r.left - r.width / 2, py: cy - r.top - r.height / 2 };
	}
	/** To `z`, keeping the point under (cx, cy) where it is. */
	function zoomAt(z: number, cx: number, cy: number) {
		if (!stage || !zoomable) return;
		z = Math.min(MAX_ZOOM, Math.max(1, z));
		const { px, py } = local(cx, cy);
		x = px - ((px - x) * z) / zoom;
		y = py - ((py - y) * z) / zoom;
		zoom = z;
		clamp();
	}
	function zoomBy(f: number) {
		if (!stage) return;
		const r = stage.getBoundingClientRect();
		easing = true;
		zoomAt(zoom * f, r.left + r.width / 2, r.top + r.height / 2);
	}

	type Point = { x: number; y: number };
	// The fingers down on the stage; nothing shown depends on them.
	// eslint-disable-next-line svelte/prefer-svelte-reactivity
	const pointers = new Map<number, Point>();
	type Start = { x: number; y: number; zoom: number; tx: number; ty: number; d: number };
	let start: Start | undefined;
	let mode: 'none' | 'swipe' | 'pan' | 'pinch' = 'none';
	let moved = false;
	let lastTap = { t: 0, x: 0, y: 0 };
	let downAt = 0;

	const spread = ([a, b]: Point[]) => (a && b ? Math.hypot(a.x - b.x, a.y - b.y) : 0);
	function begin() {
		const ps = [...pointers.values()];
		const mx = ps.reduce((a, p) => a + p.x, 0) / ps.length;
		const my = ps.reduce((a, p) => a + p.y, 0) / ps.length;
		const d = spread(ps);
		start = { x: mx, y: my, zoom, tx: x, ty: y, d };
	}
	function onpointerdown(e: PointerEvent) {
		if (e.pointerType === 'mouse' && e.button !== 0) return;
		finish();
		stage?.setPointerCapture(e.pointerId);
		pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
		easing = false;
		if (pointers.size === 1) {
			moved = false;
			downAt = e.timeStamp;
			mode = zoom > 1 ? 'pan' : 'swipe';
		} else {
			mode = zoomable ? 'pinch' : 'none';
			slide = 0;
		}
		begin();
	}
	function onpointermove(e: PointerEvent) {
		if (!pointers.has(e.pointerId) || !start) return;
		pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
		const ps = [...pointers.values()];
		const mx = ps.reduce((a, p) => a + p.x, 0) / ps.length;
		const my = ps.reduce((a, p) => a + p.y, 0) / ps.length;
		const dx = mx - start.x;
		const dy = my - start.y;
		if (Math.hypot(dx, dy) > 6) moved = true;
		if (mode === 'pinch' && ps.length > 1 && start.d > 0) {
			const d = spread(ps);
			const z = Math.min(MAX_ZOOM, Math.max(1, (start.zoom * d) / start.d));
			// The point that was under the fingers' middle stays under it.
			const a = local(start.x, start.y);
			const b = local(mx, my);
			x = b.px - ((a.px - start.tx) * z) / start.zoom;
			y = b.py - ((a.py - start.ty) * z) / start.zoom;
			zoom = z;
			clamp();
		} else if (mode === 'pan') {
			x = start.tx + dx;
			y = start.ty + dy;
			clamp();
		} else if (mode === 'swipe') {
			// Resisting past the first and the last.
			const end = (dx > 0 && at === 0) || (dx < 0 && at === images.length - 1);
			slide = end ? dx / 3 : dx;
		}
	}
	function onpointerup(e: PointerEvent) {
		if (!pointers.delete(e.pointerId)) return;
		if (pointers.size > 0) {
			// One finger left after a pinch: it moves the picture, if zoomed.
			mode = zoom > 1 ? 'pan' : 'none';
			begin();
			return;
		}
		easing = true;
		const w = stage?.clientWidth ?? 0;
		if (mode === 'swipe' && moved && Math.abs(slide) > Math.min(80, w / 6)) go(slide < 0 ? 1 : -1);
		else slide = 0;
		if (!moved && e.type === 'pointerup' && e.timeStamp - downAt < 350) tap(e);
		mode = 'none';
		start = undefined;
	}
	/** Two taps or clicks in quick succession: zoom in there, or back out. */
	function tap(e: PointerEvent) {
		const near = Math.hypot(e.clientX - lastTap.x, e.clientY - lastTap.y) < 30;
		if (near && e.timeStamp - lastTap.t < 350) {
			lastTap = { t: 0, x: 0, y: 0 };
			easing = true;
			if (zoom > 1) reset();
			else zoomAt(2.5, e.clientX, e.clientY);
		} else lastTap = { t: e.timeStamp, x: e.clientX, y: e.clientY };
	}

	/** A touchpad's sideways swipe, added up until it is far enough to change the picture. */
	let swept = 0;
	let sweepDone = false;
	let sweepTimer: ReturnType<typeof setTimeout> | undefined;
	function onwheel(e: WheelEvent) {
		const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 400 : 1;
		const dx = e.deltaX * unit;
		const dy = e.deltaY * unit;
		if (e.ctrlKey || e.metaKey) {
			// Ctrl and the wheel, and a touchpad's pinch, which browsers report as such.
			e.preventDefault();
			easing = false;
			zoomAt(zoom * Math.exp(-Math.max(-0.5, Math.min(0.5, dy * 0.01))), e.clientX, e.clientY);
		} else if (zoom > 1) {
			e.preventDefault();
			easing = false;
			x -= dx;
			y -= dy;
			clamp();
		} else if (images.length > 1 && Math.abs(dx) > Math.abs(dy)) {
			// Also keeps the browser from taking it as Back or Forward.
			e.preventDefault();
			clearTimeout(sweepTimer);
			sweepTimer = setTimeout(() => {
				swept = 0;
				sweepDone = false;
			}, 200);
			if (sweepDone) return;
			swept += dx;
			if (Math.abs(swept) > 60) {
				go(swept > 0 ? 1 : -1);
				sweepDone = true;
			}
		}
	}
	// Safari's own pinch events, on a Mac's touchpad: the page's zoom is held off, and the
	// picture zooms instead. On a touch screen, the pointers do it.
	let gestureFrom = 1;
	function ongesture(e: Event) {
		e.preventDefault();
		const g = e as Event & { scale: number; clientX: number; clientY: number };
		if (e.type === 'gesturestart') gestureFrom = zoom;
		else if (pointers.size < 2) zoomAt(gestureFrom * g.scale, g.clientX, g.clientY);
	}
	$effect(() => {
		const s = stage;
		if (!s) return;
		// Not passive, to stop the page zooming or going back.
		s.addEventListener('wheel', onwheel, { passive: false });
		s.addEventListener('gesturestart', ongesture);
		s.addEventListener('gesturechange', ongesture);
		const fit = new ResizeObserver(() => clamp());
		fit.observe(s);
		return () => {
			s.removeEventListener('wheel', onwheel);
			s.removeEventListener('gesturestart', ongesture);
			s.removeEventListener('gesturechange', ongesture);
			fit.disconnect();
			clearTimeout(sweepTimer);
			clearTimeout(pending?.timer);
			pending = undefined;
		};
	});
</script>

<!-- A credit: the file, who made it, its licence and where it is from. -->
{#snippet source(credit: ImageCredit)}
	<!-- eslint-disable svelte/no-navigation-without-resolve -->
	<a href={credit.url} target="_blank" rel="noopener noreferrer">
		{credit.file}
	</a>.
	{#if credit.author}<bdi>{credit.author}</bdi>,{/if}
	{#if credit.licenseUrl}<a href={credit.licenseUrl} target="_blank" rel="noopener noreferrer">
			{credit.license}
		</a>{:else}{credit.license}{/if}, via {credit.via ?? 'Wikimedia Commons'}
	<!-- eslint-enable svelte/no-navigation-without-resolve -->
{/snippet}

<!-- A note or coin with both its sides: the two side by side, while the other one can be shown. -->
{#snippet picture(p: CurrencyImage, current: boolean)}
	{@const other = otherSide(p)}
	{@const own = other && pictureSrc(other, credits, 900)}
	{@const larger = other && current && sharp ? pictureSrc(other, credits, 2000) : undefined}
	{@const url = larger && !broken.has(larger) ? larger : own}
	{#if other && own && !broken.has(own)}
		<div class="sides">
			{@render side(p, current)}
			<img
				src={url}
				alt={other.alt}
				draggable="false"
				onload={() => current && clamp()}
				onerror={() => url && broken.add(url)}
			/>
		</div>
	{:else}
		{@render side(p, current)}
	{/if}
{/snippet}

{#snippet side(p: CurrencyImage, current: boolean)}
	{@const own = pictureSrc(p, credits, 900)}
	{#if own && !broken.has(own)}
		{@const url = current ? shownSrc : own}
		<img
			src={url}
			alt={p.alt}
			draggable="false"
			onload={() => current && clamp()}
			onerror={() => url && broken.add(url)}
		/>
	{:else if c.icon && isIcon(c, p)}
		<!-- Offline, or the single-file build: the sprite's small picture, enlarged. -->
		<span
			class="cell sprite-cell"
			{@attach () => void loadSprite()}
			role="img"
			aria-label={p.alt}
			style:background-size={cellBackground(c.icon.cell).size}
			style:background-position={cellBackground(c.icon.cell).position}
		></span>
	{:else}
		<p class="missing">{p.alt}</p>
	{/if}
{/snippet}

{#if shown}
	<Dialog id="gallery" title="Pictures" note={caption} fill bind:open>
		<!-- The picture as large as the screen allows; the thumbnails right under it, in one row
		     that never moves when one is chosen; then the credit, in a space of its own. -->
		<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
		<figure {onkeydown}>
			<!-- svelte-ignore a11y_no_static_element_interactions (the keys and buttons do the same) -->
			<div
				bind:this={stage}
				class="stage"
				class:zoomed={zoom > 1}
				class:swipes={images.length > 1}
				data-zoom={zoom}
				aria-live="polite"
				{onpointerdown}
				{onpointermove}
				{onpointerup}
				onpointercancel={onpointerup}
			>
				<div class="track" class:easing style:transform="translateX({slide}px)">
					{#each slots as i (i)}
						{@const p = images[i]!}
						<!-- The ones either side only wait, out of sight, to slide in. -->
						<div
							class="slot"
							class:current={i === at}
							class:flag={p.kind === 'flag' || p.kind === 'era-flag'}
							style:--k={i - at}
							aria-hidden={i === at ? undefined : 'true'}
						>
							<div
								class="pane"
								class:easing
								style:transform={i === at ? `translate(${x}px, ${y}px) scale(${zoom})` : undefined}
							>
								{@render picture(p, i === at)}
							</div>
						</div>
					{/each}
				</div>
				{#if zoom > 1}
					<button
						type="button"
						class="unzoom"
						aria-label="Reset zoom"
						title="Reset zoom (0)"
						onpointerdown={(e) => e.stopPropagation()}
						onclick={reset}
					>
						<svg viewBox="0 0 16 16" aria-hidden="true">
							<circle cx="7" cy="7" r="4.2" /><path d="M10.2 10.2 13.5 13.5M5 7h4" />
						</svg>
					</button>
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
						onclick={() => go(-1)}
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
						onclick={() => go(1)}
					>
						<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3l5 5-5 5" /></svg>
					</button>
				</div>
			{/if}
			<figcaption>
				<span class="what">{captionOf(shown)}</span>
				{#if credit}
					{@render source(credit)}{#if shown.dated}; dated by
						<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
						<a href={shown.dated.url} target="_blank" rel="noopener noreferrer">
							{shown.dated.citation}
						</a>{:else}{shown.infobox
							? ', as shown in the Wikipedia article'
							: shown.kind === 'era-flag'
								? '; dated by Wikidata'
								: shown.kind === 'flag'
									? '; the current flag on Wikidata'
									: ''}{/if}.
					{#if otherCredit}
						Its other side: {@render source(otherCredit)}.
					{/if}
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
	.stage {
		position: relative;
		overflow: hidden;
		/* Every touch is the picture's: no scrolling, and no zooming the page. */
		touch-action: none;
		user-select: none;
		-webkit-user-select: none;
	}
	.swipes,
	.zoomed {
		cursor: grab;
	}
	.swipes:active,
	.zoomed:active {
		cursor: grabbing;
	}
	.track {
		display: grid;
		grid-template: minmax(0, 1fr) / minmax(0, 1fr);
		place-self: stretch;
		min-height: 0;
	}
	/* Side by side, 2rem apart: the stage's padding, either side. */
	.slot {
		grid-area: 1 / 1;
		display: grid;
		grid-template: minmax(0, 1fr) / minmax(0, 1fr);
		min-width: 0;
		min-height: 0;
		transform: translateX(calc(var(--k) * (100% + 2rem)));
	}
	.pane {
		display: grid;
		grid-template: minmax(0, 1fr) / minmax(0, 1fr);
		place-items: center;
		width: 100%;
		height: 100%;
		min-height: 0;
		transform-origin: center;
		will-change: transform;
	}
	.easing {
		transition: transform 0.2s ease-out;
	}
	@media (prefers-reduced-motion: reduce) {
		.easing {
			transition: none;
		}
	}
	.unzoom {
		position: absolute;
		top: 0.5rem;
		right: 0.5rem;
		display: grid;
		place-items: center;
		width: 2.25rem;
		height: 2.25rem;
		padding: 0;
		border: 1.5px solid var(--border);
		border-radius: 50%;
		background: var(--surface);
		color: var(--text);
		cursor: pointer;
	}
	.unzoom:hover {
		border-color: var(--accent);
	}
	.unzoom svg {
		width: 1.2rem;
		height: 1.2rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.6;
		stroke-linecap: round;
	}
	.stage img {
		-webkit-user-drag: none;
		display: block;
		width: 100%;
		height: 100%;
		min-height: 0;
		object-fit: contain;
	}
	/* The two sides of a note or coin, each half the width, meeting at the middle. */
	.sides {
		display: grid;
		grid-template: minmax(0, 1fr) / repeat(2, minmax(0, 1fr));
		place-items: center;
		gap: 0.75rem;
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
