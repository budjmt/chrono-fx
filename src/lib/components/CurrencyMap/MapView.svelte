<script lang="ts" module>
	/** The view as it was last, kept outside the drawing, which is taken down when the map is closed. */
	export interface Left {
		view?: {
			kind: MapProjection;
			transform: ZoomTransform;
			rotation: Turn;
			size: { width: number; height: number; ratio: number };
			base: { scale: number; translate: [number, number] };
		};
	}
</script>

<script lang="ts">
	import { geoCentroid, geoDistance, geoPath, type GeoProjection } from 'd3-geo';
	import { select } from 'd3-selection';
	import { zoom, zoomIdentity, type ZoomTransform } from 'd3-zoom';
	import type { FeatureCollection } from 'geojson';
	import { onMount, untrack } from 'svelte';
	import type { MapProjection } from '#lib/stores/prefs.svelte.js';
	import type { Shape } from './borders.js';
	import {
		DOT,
		draw,
		drawLabels,
		drawMarks,
		facing,
		isDot,
		isRing,
		RING,
		type Colours,
		type Scene
	} from './draw.js';
	import { PROJECTIONS, uncut } from './projections.js';
	import { flat, flatOn } from './flat.js';
	import { globe as onGlobe } from './globe.js';
	import { createStage, type Stage } from './stage.js';
	import { sharpest, Tiles, type Look, type View } from './tiles.js';
	import { turned, type Turn } from './turn.js';

	/**
	 * The drawing itself, on a canvas: wheel, pinch, double click and drag from d3-zoom; the arrow
	 * keys, plus, minus and nought when it has the focus. On the globe, dragging turns it.
	 */
	let {
		left,
		scene,
		projection: kind,
		label,
		describedby,
		onpoint
	}: {
		left: Left;
		scene: Scene;
		projection: MapProjection;
		label: string;
		describedby: string;
		/** A place on the map pointed at (`chosen`: clicked or tapped; `low`: in its lower half), or left. */
		onpoint: (
			at: [number, number] | undefined,
			near: Shape[],
			chosen: boolean,
			low?: boolean
		) => void;
	} = $props();

	const MOST = 300;
	const STEP = 1.6;
	const HOME: Turn = [-15, -20, 0];

	let canvas: HTMLCanvasElement | undefined = $state();
	let swatches: HTMLDivElement | undefined = $state();
	let size = $state.raw({ width: 0, height: 0, ratio: 1 });
	let transform = $state.raw<ZoomTransform>(zoomIdentity);
	let rotation = $state.raw<Turn>(HOME);
	/** The view is being set as a whole: the globe has been turned already. */
	let placing = false;
	/** Counts changes of theme, whose colours are read again. */
	let theme = $state(0);
	/** The page itself is magnified: a finger on the map moves the page, or there'd be no way back. */
	let magnified = $state(false);
	const globe = $derived(kind === 'globe');

	/** The whole world in view: the scale and place that zooming starts from. */
	const base = $derived.by(() => {
		const p = PROJECTIONS.find((x) => x.id === kind)!.make();
		const { width, height } = size;
		if (kind === 'mercator') p.scale(width / (2 * Math.PI)).translate([width / 2, height * 0.6]);
		else if (width)
			p.fitExtent(
				[
					[8, 8],
					[width - 8, height - 8]
				],
				{ type: 'Sphere' }
			);
		return { scale: p.scale(), translate: p.translate() };
	});

	/** Where the middle of a flat map is, on a whole pixel: between two, all of it would blur as it moved. */
	const middleOf = (): [number, number] => {
		const { k, x, y } = transform;
		const whole = (v: number) => Math.round(v * size.ratio) / size.ratio;
		return [whole(base.translate[0] * k + x), whole(base.translate[1] * k + y)];
	};
	const at = (scale: number, x: number, y: number) =>
		PROJECTIONS.find((p) => p.id === kind)!
			.make()
			.scale(scale)
			.translate([x, y])
			.precision(0.5);
	type Any = Pick<Tiles<never>, 'frame' | 'jump' | 'clear'>;
	let stage: Stage | undefined;
	let kept: { flat: Any; globe?: Any } | undefined;
	/** How often the graphics chip may be taken away: a phone does so while the app is out of sight. */
	let chances = 5;
	/** The tiles of the kind of map on show; none for a globe without WebGL. */
	function tilesNow(): Any | undefined {
		if (!kept || stage?.lost()) {
			stage = chances-- > 0 ? createStage() : undefined;
			const turned = (scale: number, x: number, y: number, turn: Turn) =>
				at(scale, x, y).rotate(turn);
			kept = stage
				? { flat: new Tiles(flatOn(stage, at)), globe: new Tiles(onGlobe(stage, turned)) }
				: { flat: new Tiles(flat(at)) };
		}
		(globe ? kept.flat : kept.globe)?.clear();
		return globe ? kept.globe : kept.flat;
	}

	function projectionNow(): GeoProjection {
		const p = PROJECTIONS.find((x) => x.id === kind)!.make();
		const { k } = transform;
		p.scale(base.scale * k).precision(0.5);
		if (globe) p.translate(base.translate).rotate(rotation);
		else {
			p.translate(middleOf());
			uncut(p);
		}
		return p.clipExtent([
			[-20, -20],
			[size.width + 20, size.height + 20]
		]);
	}

	const colours = $derived.by((): Colours | undefined => {
		void theme;
		if (!swatches) return undefined;
		return Object.fromEntries(
			[...swatches.children].map((e) => [
				(e as HTMLElement).dataset.name!,
				getComputedStyle(e).color
			])
		) as unknown as Colours;
	});

	/**
	 * What to draw in the next frame. A frame that is asked for is kept, not put off: an animated zoom
	 * changes the view at the start of every frame, and nothing was drawn until it had ended.
	 */
	let next: ((now: number) => boolean) | undefined;
	let frame = 0;
	function run(now: number) {
		frame = 0;
		// Tiles are left to draw: again in the next.
		if (next?.(now)) frame = requestAnimationFrame(run);
	}
	$effect(() => {
		const ctx = canvas?.getContext('2d');
		if (!ctx || !size.width || !colours) return;
		const [p, s, c, d] = [projectionNow(), scene, colours, size];
		const font = getComputedStyle(canvas!).fontFamily;
		const [x, y] = globe ? base.translate : middleOf();
		const view: View = {
			scale: base.scale * transform.k,
			home: base.scale,
			x,
			y,
			turn: globe ? rotation : [0, 0, 0],
			focus
		};
		const look: Look = { kind, scene: s, colours: c, font, ...d };
		const key = [kind, transform, ...rotation, d.width, d.height].join();
		next = (now) => {
			const over = () => {
				ctx.setTransform(d.ratio, 0, 0, d.ratio, 0, 0);
				drawMarks(ctx, p, d, s, c, look.kind);
				drawLabels(ctx, p, d, s, c, look);
			};
			const tiles = tilesNow();
			if (tiles) return tiles.frame(ctx, view, look, now, over);
			draw(ctx, p, d, s, c, { kind: look.kind, key });
			over();
			ctx.canvas.dataset.settled = 'true';
			return false;
		};
		ctx.canvas.dataset.settled = 'false';
		frame ||= requestAnimationFrame(run);
	});

	// ── Moving ───────────────────────────────────────────────────────────────
	/** The point of the screen last zoomed about. Read with the view, which changes when it does. */
	let focus: readonly [number, number] | undefined;
	const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
	const behaviour = zoom<HTMLCanvasElement, unknown>()
		.scaleExtent([1, MOST])
		// A mouse that slips a little still clicks.
		.clickDistance(4)
		// Its own double tap wants the second within a few pixels of the first: `lifted` has another.
		.tapDistance(0)
		.filter(
			(e: MouseEvent | TouchEvent) =>
				!('touches' in e && magnified) &&
				!(e.type === 'dblclick' && e.isTrusted && e.timeStamp - tapped < 700) &&
				(!e.ctrlKey || (e.type === 'wheel' && !stepped(e as WheelEvent))) &&
				!('button' in e && e.button)
		)
		// Until the last finger is lifted.
		.on('start', (e: { sourceEvent?: Event }) => {
			if (e.sourceEvent?.type === 'touchstart') stage?.hold(true);
		})
		.on('end', () => stage?.hold(false))
		.on('zoom', (e: { transform: ZoomTransform }) => {
			const last = transform;
			const { k, x, y } = e.transform;
			if (k !== last.k) {
				// The one point that stays where it is, or the nearest to it on the screen.
				const still = (was: number, now: number) => (now * last.k - was * k) / (last.k - k);
				focus = [clamp(still(last.x, x), 0, size.width), clamp(still(last.y, y), 0, size.height)];
			}
			if (globe && !placing) {
				// How far the middle moved, whether dragged or by zooming in on another place.
				const moved = (middle: number, was: number, now: number) =>
					((middle - was) / last.k) * k - (middle - now);
				rotation = turned(
					rotation,
					moved(size.width / 2, last.x, x),
					moved(size.height / 2, last.y, y),
					base.scale * k
				);
			}
			transform = e.transform;
		});
	const target = () => select(canvas!);

	/** Whether the Ctrl key itself is down: a touchpad's pinch says that it is, too. */
	let ctrl = false;
	/** Ctrl and the wheel, not a pinch, which has many small steps, and follows the fingers. */
	const stepped = (e: WheelEvent) =>
		e.ctrlKey && (ctrl || e.deltaMode !== 0 || Math.abs(e.deltaY) >= 40);
	/**
	 * What is left of a zoom by Ctrl and the wheel, as a logarithm, and where. D3 takes ten times the
	 * wheel's own step for it, meant for a pinch: four times closer at one notch, and all at once.
	 */
	let gliding: { left: number; at: [number, number]; last: number; frame: number } | undefined;
	/** The most of it at one event: a third closer. */
	const NOTCH = 0.3;
	/** How soon it is there: in so many milliseconds, about two thirds of the way. */
	const GLIDE = 70;
	function glide(e: WheelEvent) {
		if (!stepped(e)) return;
		// Or the browser magnifies the page.
		e.preventDefault();
		const pixels = e.deltaY * [1, 33, 100][e.deltaMode]!;
		const by = clamp(-pixels * (NOTCH / 100), -NOTCH, NOTCH);
		const at: [number, number] = [e.offsetX, e.offsetY];
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
			target().call(behaviour.scaleBy, Math.exp(by), at);
			return;
		}
		const now = performance.now();
		gliding ??= { left: 0, at, last: now, frame: requestAnimationFrame(glided) };
		// Not beyond the closest or the farthest: turned back from there, it would wait.
		const k = Math.log(transform.k);
		gliding.left = clamp(gliding.left + by, -k, Math.log(MOST) - k);
		gliding.at = at;
	}
	function glided() {
		const g = gliding;
		if (!g) return;
		const now = performance.now();
		// After a long frame no more than after a short one, or it would be there at once.
		const rest = g.left * Math.exp(-Math.min(34, now - g.last) / GLIDE);
		const done = Math.abs(rest) < 0.002;
		const step = done ? g.left : g.left - rest;
		g.last = now;
		g.left = rest;
		if (done) gliding = undefined;
		else g.frame = requestAnimationFrame(glided);
		target().call(behaviour.scaleBy, Math.exp(step), g.at);
	}
	/** Anything else that moves the map takes over. */
	function halt() {
		if (gliding) cancelAnimationFrame(gliding.frame);
		gliding = undefined;
	}

	/** To another view at once, with nothing between. */
	const jump = () => {
		halt();
		tilesNow()?.jump();
		stage?.jump();
	};
	const zoomBy = (k: number) => {
		jump();
		target().call(behaviour.scaleBy, k);
	};
	export const zoomIn = () => zoomBy(STEP);
	export const zoomOut = () => zoomBy(1 / STEP);
	function turnTo(to: Turn, k: number) {
		jump();
		rotation = to;
		placing = true;
		target().call(behaviour.transform, zoomIdentity.scale(k));
		placing = false;
	}
	export const reset = () => turnTo(HOME, 1);
	const pan = (x: number, y: number) => {
		halt();
		target().call(behaviour.translateBy, x / transform.k, y / transform.k);
	};

	/** After a change of size, the place that was in the middle is again, at the same scale. */
	function keepMiddle(from: typeof size, was: typeof base) {
		const k = clamp((transform.k * was.scale) / base.scale, 1, MOST);
		const moved = (middle: number, offset: number, axis: 0 | 1, now: number) => {
			const place = ((middle - offset) / transform.k - was.translate[axis]) / was.scale;
			return now - k * (base.translate[axis] + place * base.scale);
		};
		const x = moved(from.width / 2, transform.x, 0, size.width / 2);
		const y = moved(from.height / 2, transform.y, 1, size.height / 2);
		target().call(behaviour.transform, zoomIdentity.translate(x, y).scale(k));
	}

	/** Brings the shapes into view, as large as they fit. */
	export function fit(shapes: readonly Shape[]) {
		if (!canvas || !size.width || !shapes.length) return;
		const all: FeatureCollection = {
			type: 'FeatureCollection',
			features: shapes.map((s) => s.outline)
		};
		const { width, height } = size;
		if (globe) {
			// Around the largest: a middle between scattered islands may be open sea.
			const middle = shapes.length > 12 ? geoCentroid(all) : largest(shapes).centre;
			const reach = Math.max(
				...shapes.map((s) => geoDistance(middle, s.centre) + Math.sqrt(s.area) / 1.5)
			);
			const k = clamp(0.85 / Math.sin(Math.min(reach, Math.PI / 2)), 1, 20);
			turnTo([-middle[0], -middle[1], 0], k);
			return;
		}
		const p = PROJECTIONS.find((x) => x.id === kind)!.make();
		const [[x0, y0], [x1, y1]] = geoPath(p.scale(base.scale).translate(base.translate)).bounds(all);
		const k = clamp(0.85 / Math.max((x1 - x0) / width, (y1 - y0) / height), 1, 20);
		jump();
		target().call(
			behaviour.transform,
			zoomIdentity
				.translate(width / 2 - (k * (x0 + x1)) / 2, height / 2 - (k * (y0 + y1)) / 2)
				.scale(k)
		);
	}
	const largest = (shapes: readonly Shape[]) => shapes.reduce((a, b) => (b.area > a.area ? b : a));

	function onkeydown(e: KeyboardEvent) {
		if (e.ctrlKey || e.metaKey || e.altKey) return;
		const by = e.shiftKey ? 180 : 60;
		const act = {
			ArrowLeft: () => pan(by, 0),
			ArrowRight: () => pan(-by, 0),
			ArrowUp: () => pan(0, by),
			ArrowDown: () => pan(0, -by),
			'+': zoomIn,
			'=': zoomIn,
			'-': zoomOut,
			'0': reset
		}[e.key];
		if (!act) return;
		e.preventDefault();
		act();
	}

	// ── Pointing ─────────────────────────────────────────────────────────────
	/** How far outside a dot still counts, in pixels. */
	const CLOSE = 4;
	/** And for a fingertip, where there is nothing else: islands in the sea. */
	const TOUCH = 14;
	/**
	 * A tap by finger or pencil, told from where it was put down and lifted. The click that follows
	 * doesn't do: a pencil trembles, which d3-zoom takes for a drag, and Safari then sends none.
	 */
	const TREMBLE = 10;
	let press: { id: number; x: number; y: number; at: number } | undefined;
	let tapped = -Infinity;
	/**
	 * A second tap soon after the first, and near it, zooms in there. Two taps of a finger or a pencil
	 * are rarely at one place, and the second, being quick, moves more.
	 */
	const TWICE = { within: 400, near: 40, tremble: 24 };
	let once: { x: number; y: number; at: number } | undefined;
	function pressed(e: PointerEvent) {
		halt();
		// A second finger makes it a pinch.
		if (!e.isPrimary) once = undefined;
		press =
			e.pointerType === 'mouse' || !e.isPrimary
				? undefined
				: { id: e.pointerId, x: e.clientX, y: e.clientY, at: e.timeStamp };
	}
	function lifted(e: PointerEvent) {
		const from = press;
		if (from?.id !== e.pointerId) return;
		press = undefined;
		if (e.timeStamp - from.at > 600) return;
		const last = once;
		once = undefined;
		const again =
			!!last &&
			from.at - last.at < TWICE.within &&
			Math.hypot(from.x - last.x, from.y - last.y) < TWICE.near;
		const moved = Math.hypot(e.clientX - from.x, e.clientY - from.y);
		if (moved > (again ? TWICE.tremble : TREMBLE)) return;
		tapped = e.timeStamp;
		if (again && !magnified) {
			// To d3-zoom, a double click, for which it glides. What the first tap chose stays.
			const { clientX, clientY } = e;
			canvas!.dispatchEvent(new MouseEvent('dblclick', { clientX, clientY }));
			return;
		}
		once = { x: e.clientX, y: e.clientY, at: e.timeStamp };
		point(e, true);
	}
	let asked = 0;
	/** Whether the mouse is over something that a click selects. */
	let over = $state(false);
	function point(e: MouseEvent, chosen: boolean) {
		const xy: [number, number] = [e.offsetX, e.offsetY];
		const touch = ['touch', 'pen'].includes((e as PointerEvent).pointerType);
		cancelAnimationFrame(asked);
		const look = () => {
			const p = projectionNow();
			const at = p.invert?.(xy);
			const back = at && p(at);
			// Beyond the edge of the world, a point comes back somewhere else.
			if (!at || !back || Math.hypot(back[0] - xy[0], back[1] - xy[1]) > 1) {
				over = false;
				return onpoint(undefined, [], chosen);
			}
			const away = (s: Shape) => {
				const dot = isDot(s, p) && facing(p, s.centre, globe) && p(s.centre);
				return dot ? Math.hypot(dot[0] - xy[0], dot[1] - xy[1]) : Infinity;
			};
			const used = [...new Set([...scene.painted.map((x) => x.shape), ...scene.time])];
			const inside = used.filter((s) => s.contains(at));
			/** The shapes that hold the place, and the nearest dot: one it is not in only if close. */
			const among = (shapes: Shape[], within: Shape[], radius: number) => {
				const far = !inside.length && touch ? TOUCH : CLOSE;
				const nearest = shapes
					.map((shape) => ({ shape, far: away(shape) }))
					.reduce((a, b) => (b.far < a.far ? b : a), {
						shape: undefined as Shape | undefined,
						far: Infinity
					});
				const dot = nearest.far <= radius + far ? nearest.shape : undefined;
				return dot && !within.includes(dot) ? [dot, ...within] : within;
			};
			const disputed = scene.disputed.filter((s) => s.contains(at));
			const shapes = [
				...(disputed.length
					? disputed
					: among(
							scene.disputed.filter((s) => isRing(s, p)),
							[],
							RING
						)),
				...among(used, inside, DOT)
			];
			over = shapes.length > 0;
			onpoint(at, shapes, chosen, xy[1] > size.height / 2);
		};
		// At once when chosen: the mouse's next move would put off what waits for a frame.
		if (chosen) look();
		else asked = requestAnimationFrame(look);
	}

	onMount(() => {
		const element = canvas!;
		/** The view as it was left, unless the projection is another by now: once there is a size to fit it in. */
		const was = left.view;
		const asLeft = () => {
			if (was?.kind !== kind) return;
			if (globe) turnTo(was.rotation, was.transform.k);
			else if (was.size.width === size.width && was.size.height === size.height)
				target().call(behaviour.transform, was.transform);
			else if (was.transform.k > 1) {
				transform = was.transform;
				keepMiddle(was.size, was.base);
			}
		};
		const measure = () => {
			const box = element.getBoundingClientRect();
			if (!box.width || !box.height) return;
			const has = devicePixelRatio || 1;
			const ratio = sharpest(box.width, box.height, has);
			// The screen's own pixels that it covers, a whole number of them. Of a size between two, the
			// browser stretched the drawing by a part of a pixel, which blurred all of it.
			const pixels = (from: number, to: number) =>
				Math.round(((Math.round(to * has) - Math.round(from * has)) * ratio) / has);
			const [across, down] = [pixels(box.left, box.right), pixels(box.top, box.bottom)];
			const [width, height] = [across / ratio, down / ratio];
			// The observer's first call, as the map opens: setting the same size would clear the drawing.
			if (width === size.width && height === size.height && ratio === size.ratio) return;
			element.width = across;
			element.height = down;
			const [from, at] = [size, base];
			size = { width, height, ratio };
			if (!from.width) asLeft();
			else if (!globe && transform.k > 1) keepMiddle(from, at);
		};
		// A double click or tap glides, unless the device asks for less motion.
		const still = matchMedia('(prefers-reduced-motion: reduce)');
		const calm = () => behaviour.duration(still.matches ? 0 : 250);
		calm();
		still.addEventListener('change', calm);
		target().call(behaviour);
		element.addEventListener('wheel', glide, { passive: false });
		const observer = new ResizeObserver(measure);
		observer.observe(element);
		measure();
		const page = window.visualViewport;
		const magnify = () => (magnified = (page?.scale ?? 1) > 1.01);
		magnify();
		page?.addEventListener('resize', magnify);
		const dark = matchMedia('(prefers-color-scheme: dark)');
		const changed = () => theme++;
		dark.addEventListener('change', changed);
		return () => {
			observer.disconnect();
			page?.removeEventListener('resize', magnify);
			dark.removeEventListener('change', changed);
			still.removeEventListener('change', calm);
			element.removeEventListener('wheel', glide);
			halt();
			cancelAnimationFrame(asked);
			cancelAnimationFrame(frame);
			kept?.flat.clear();
			stage?.end();
		};
	});

	$effect(() => {
		if (size.width) left.view = { kind, transform, rotation, size, base };
	});

	// D3 sets it on the element, so a class wouldn't do.
	$effect(() => {
		if (canvas) canvas.style.touchAction = magnified ? 'auto' : 'none';
	});

	// Flat maps can't be dragged out of view; the globe turns without end.
	$effect(() => {
		const { width, height } = size;
		behaviour.extent([
			[0, 0],
			[width, height]
		]);
		behaviour.translateExtent(
			globe
				? [
						[-Infinity, -Infinity],
						[Infinity, Infinity]
					]
				: [
						[0, kind === 'mercator' ? -height : 0],
						[width, kind === 'mercator' ? 2 * height : height]
					]
		);
	});
	// Another projection starts from the whole world.
	let shown: MapProjection | undefined;
	$effect(() => {
		const now = kind;
		untrack(() => {
			if (shown && shown !== now && canvas) reset();
			shown = now;
		});
	});
</script>

<svelte:window
	onkeydown={(e) => e.key === 'Control' && (ctrl = true)}
	onkeyup={(e) => e.key === 'Control' && (ctrl = false)}
	onblur={() => (ctrl = false)}
/>
<!-- A drawing to move around in; the lists beside it say the same in words. -->
<!-- svelte-ignore a11y_no_interactive_element_to_noninteractive_role -->
<canvas
	bind:this={canvas}
	class:over
	tabindex="0"
	role="application"
	aria-label={label}
	aria-describedby={describedby}
	{onkeydown}
	onpointermove={(e) => e.pointerType === 'mouse' && !e.buttons && point(e, false)}
	onpointerleave={() => {
		cancelAnimationFrame(asked);
		over = false;
		onpoint(undefined, [], false);
	}}
	onpointerdown={pressed}
	onpointerup={lifted}
	onpointercancel={() => (press = undefined)}
	onclick={(e) => e.timeStamp - tapped > 700 && point(e, true)}
></canvas>
<div class="swatches" bind:this={swatches} aria-hidden="true">
	{#each ['sea', 'ice', 'land', 'state', 'grid', 'text', 'halo', 'time', 'today', 'disputed', 'chosen', 'casing'] as name (name)}
		<i class={name} data-name={name}></i>
	{/each}
</div>

<style>
	canvas {
		display: block;
		width: 100%;
		height: 100%;
		/* No hand that opens and closes as the map is dragged: it drew the eye off the map. */
		cursor: default;
		touch-action: none;
	}
	canvas.over {
		cursor: pointer;
	}
	canvas:focus-visible {
		outline: 3px solid var(--focus);
		outline-offset: -3px;
	}
	/* The drawing's colours, as the browser works them out from the theme's. */
	.swatches {
		display: none;
	}
	.sea {
		color: var(--water);
	}
	.ice {
		color: var(--ice);
	}
	.land {
		color: var(--surface-2);
	}
	.state {
		color: color-mix(in srgb, var(--text) 13%, var(--surface-2));
	}
	.grid {
		color: color-mix(in srgb, var(--text) 16%, transparent);
	}
	.text {
		color: var(--text);
	}
	.halo {
		color: var(--surface);
	}
	.time {
		color: color-mix(in srgb, var(--text) 70%, transparent);
	}
	.today {
		color: var(--accent);
	}
	.disputed {
		color: var(--accent-2);
	}
	.chosen {
		color: #ffd60a;
	}
	.casing {
		color: #14161a;
	}
</style>
