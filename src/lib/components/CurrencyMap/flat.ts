/** A flat map's tiles: squares, counted from its middle. */
import type { GeoProjection } from 'd3-geo';
import type { MapProjection } from '#lib/stores/prefs.svelte.js';
import { drawing } from './draw.js';
import { DATE_LINE, MERCATOR_EDGE, projectionAhead } from './projections.js';
import type { Laid, Stage } from './stage.js';
import type { Look, Surface, View } from './tiles.js';

/** A tile's side, in CSS pixels: a whole number of the screen's, or all of it would be drawn blurred. */
const sideOf = (ratio: number) => Math.round(192 * ratio) / ratio;

export interface FlatTile {
	canvas: HTMLCanvasElement;
	scale: number;
	/** Its corner, from the middle of the map, and its size. */
	x: number;
	y: number;
	width: number;
	height: number;
}

export function needed(
	view: Pick<View, 'scale' | 'x' | 'y'>,
	scale: number,
	{ width, height, ratio }: { width: number; height: number; ratio: number },
	around = 0
): string[] {
	const side = sideOf(ratio);
	const f = view.scale / scale;
	const at = (screen: number, middle: number) => (screen - middle) / f / side;
	const [x0, x1] = [at(0, view.x), at(width, view.x)];
	const [y0, y1] = [at(0, view.y), at(height, view.y)];
	const out: { key: string; far: number }[] = [];
	for (let i = Math.floor(x0) - around; i < Math.ceil(x1) + around; i++)
		for (let j = Math.floor(y0) - around; j < Math.ceil(y1) + around; j++)
			out.push({
				key: `${i} ${j}`,
				far: Math.hypot(i + 0.5 - (x0 + x1) / 2, j + 0.5 - (y0 + y1) / 2)
			});
	return out.sort((a, b) => a.far - b.far).map((t) => t.key);
}

const halves = new Map<MapProjection, [number, number]>();
/** Half the world's width and height on a flat map, at a scale of 1. */
function halfOf(kind: MapProjection): [number, number] {
	let half = halves.get(kind);
	if (!half) {
		const project = projectionAhead(kind, 1);
		const top = kind === 'mercator' ? MERCATOR_EDGE : 90;
		half = [project([DATE_LINE, 0])![0], -project([0, top])![1]];
		halves.set(kind, half);
	}
	return half;
}
/** Whether some of the world is in a tile: beyond its edge there is nothing to draw. */
export function inWorld(kind: MapProjection, scale: number, ratio: number) {
	const side = sideOf(ratio);
	const [across, down] = halfOf(kind).map((v) => v * scale + 2) as [number, number];
	return (key: string) => {
		const [i, j] = key.split(' ').map(Number) as [number, number];
		return (
			i * side < across && (i + 1) * side > -across && j * side < down && (j + 1) * side > -down
		);
	};
}

/** Which tiles there are, and what they show. */
const LIES = {
	needed: (view, scale, look, around) =>
		needed(view, scale, look, around).filter(inWorld(look.kind, scale, look.ratio)),
	inside: (view, look) => needed(view, view.scale, look, -1),
	shows(of, view, { width, height }) {
		// The whole world: around it is nothing.
		if (of.scale <= view.home * 1.001) return true;
		const f = view.scale / of.scale;
		const [x, y] = [view.x - of.x * f, view.y - of.y * f];
		return x <= 1 && y <= 1 && x + width * f >= width - 1 && y + height * f >= height - 1;
	},
	wider(view, scale, { width, height }) {
		const f = scale / view.scale;
		const [x, y] = [width / 2, height / 2];
		return { ...view, scale, x: x + (view.x - x) * f, y: y + (view.y - y) * f };
	},
	all: (scale, look) =>
		needed({ scale, x: look.width / 2, y: look.height / 2 }, scale, look).filter(
			inWorld(look.kind, scale, look.ratio)
		)
} satisfies Partial<Surface<unknown>>;
type Project = (scale: number, x: number, y: number) => GeoProjection;

/** A flat map laid on the screen by the graphics chip, which draws its dots and bands (`stage.ts`). */
export function flatOn(stage: Stage, project: Project): Surface<Laid> {
	const palette = stage.palette();
	function* paint(
		look: Look,
		scale: number,
		pattern: number | undefined,
		x: number,
		y: number,
		width: number,
		height: number
	) {
		const { drawn, mask, coarse } = stage.sheets(width, height, look.ratio);
		yield* drawing(
			drawn.getContext('2d')!,
			project(scale, -x, -y),
			{ width, height, ratio: look.ratio },
			look.scene,
			look.colours,
			{
				kind: look.kind,
				key: `${look.kind} ${scale} ${x} ${y}`,
				pattern,
				mask: { ctx: mask.getContext('2d')!, ratio: coarse, palette }
			}
		);
		yield;
		const [x0, y0, x1, y1] = [x, y, x + width, y + height].map((v) => v / scale) as [
			number,
			number,
			number,
			number
		];
		const corner = (i: number, j: number) => [i ? x1 : x0, j ? y1 : y0, 0, i, j];
		return stage.upload(
			{ drawn, mask },
			new Float32Array(
				[
					[0, 0],
					[1, 0],
					[1, 1],
					[0, 0],
					[1, 1],
					[0, 1]
				].flatMap(([i, j]) => corner(i!, j!))
			)
		);
	}
	return {
		...LIES,
		clear: () => palette.clear(),
		paint(look, scale, key, pattern) {
			const [i, j] = key.split(' ').map(Number) as [number, number];
			const side = sideOf(look.ratio);
			return paint(look, scale, pattern, i * side, j * side, side, side);
		},
		picture: (look, view) =>
			paint(look, view.scale, view.pattern, -view.x, -view.y, look.width, look.height),
		put(ctx, look, view, tiles, fading) {
			const [fx, fy] = view.focus ?? [look.width / 2, look.height / 2];
			const laying = stage.begin(look, palette, view, [
				(fx - view.x) / view.scale,
				(fy - view.y) / view.scale
			]);
			for (const t of tiles) stage.lay(t, t.count);
			if (fading) stage.lay(fading.tile, fading.tile.count, fading.strength);
			const more = stage.lines(look, view) || laying;
			ctx.setTransform(1, 0, 0, 1, 0, 0);
			ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
			ctx.drawImage(stage.canvas, 0, 0);
			return more;
		},
		drop: (t) => stage.drop(t)
	};
}

/** The same where the browser has no WebGL. `project`: the projection at a scale, its middle at a place. */
export function flat(project: Project): Surface<FlatTile> {
	/** One that was let go, for the next picture: a new one each time takes the browser a while. */
	let spare: HTMLCanvasElement | undefined;
	function* paint(
		look: Look,
		scale: number,
		pattern: number | undefined,
		x: number,
		y: number,
		width: number,
		height: number
	) {
		const [across, down] = [Math.round(width * look.ratio), Math.round(height * look.ratio)];
		let canvas: HTMLCanvasElement;
		if (spare?.width === across && spare.height === down) {
			canvas = spare;
			spare = undefined;
		} else {
			canvas = document.createElement('canvas');
			canvas.width = across;
			canvas.height = down;
		}
		yield* drawing(
			canvas.getContext('2d')!,
			project(scale, -x, -y),
			{ width, height, ratio: look.ratio },
			look.scene,
			look.colours,
			{ kind: look.kind, key: `${look.kind} ${scale} ${x} ${y}`, pattern }
		);
		return { canvas, scale, x, y, width, height };
	}
	return {
		...LIES,
		paint(look, scale, key, pattern) {
			const [i, j] = key.split(' ').map(Number) as [number, number];
			const side = sideOf(look.ratio);
			return paint(look, scale, pattern, i * side, j * side, side, side);
		},
		picture: (look, view) =>
			paint(look, view.scale, view.pattern, -view.x, -view.y, look.width, look.height),
		put(ctx, { width, height, ratio }, view, tiles, fading) {
			ctx.setTransform(1, 0, 0, 1, 0, 0);
			ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
			for (const t of fading ? [...tiles, fading.tile] : tiles) {
				const f = (view.scale / t.scale) * ratio;
				// Edges on whole pixels, so that no gap shows between two tiles.
				const [x0, x1] = [t.x, t.x + t.width].map((v) => Math.round(view.x * ratio + v * f));
				const [y0, y1] = [t.y, t.y + t.height].map((v) => Math.round(view.y * ratio + v * f));
				if (x1! <= 0 || y1! <= 0 || x0! >= width * ratio || y0! >= height * ratio) continue;
				ctx.globalAlpha = t === fading?.tile ? fading.strength : 1;
				ctx.drawImage(t.canvas, x0!, y0!, x1! - x0!, y1! - y0!);
			}
			ctx.globalAlpha = 1;
		},
		drop({ canvas }) {
			if (canvas.width !== canvas.height) {
				if (spare) spare.width = spare.height = 0;
				spare = canvas;
			} else {
				// Safari holds on to a canvas's memory for a while otherwise.
				canvas.width = canvas.height = 0;
			}
		}
	};
}
