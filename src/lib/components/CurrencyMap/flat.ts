/** A flat map's tiles: squares, counted from its middle. */
import type { GeoProjection } from 'd3-geo';
import { drawing } from './draw.js';
import type { Look, Surface, View } from './tiles.js';

/** A tile's side, in CSS pixels. */
const SIDE = 192;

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
	{ width, height }: { width: number; height: number },
	around = 0
): string[] {
	const f = view.scale / scale;
	const at = (screen: number, middle: number) => (screen - middle) / f / SIDE;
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

/** `project`: the projection at a scale, with its middle at a place. */
export function flat(
	project: (scale: number, x: number, y: number) => GeoProjection
): Surface<FlatTile> {
	function* paint(look: Look, scale: number, x: number, y: number, width: number, height: number) {
		const canvas = document.createElement('canvas');
		canvas.width = Math.round(width * look.ratio);
		canvas.height = Math.round(height * look.ratio);
		yield* drawing(
			canvas.getContext('2d')!,
			project(scale, -x, -y),
			{ width, height, ratio: look.ratio },
			look.scene,
			look.colours,
			{ kind: look.kind, key: `${look.kind} ${scale} ${x} ${y}` }
		);
		return { canvas, scale, x, y, width, height };
	}
	return {
		needed,
		all: (scale, look) => needed({ scale, x: look.width / 2, y: look.height / 2 }, scale, look),
		paint(look, scale, key) {
			const [i, j] = key.split(' ').map(Number) as [number, number];
			return paint(look, scale, i * SIDE, j * SIDE, SIDE, SIDE);
		},
		picture: (look, view) => paint(look, view.scale, -view.x, -view.y, look.width, look.height),
		put(ctx, { width, height, ratio }, view, tiles) {
			ctx.setTransform(1, 0, 0, 1, 0, 0);
			ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
			for (const t of tiles) {
				const f = (view.scale / t.scale) * ratio;
				// Edges on whole pixels, so that no gap shows between two tiles.
				const [x0, x1] = [t.x, t.x + t.width].map((v) => Math.round(view.x * ratio + v * f));
				const [y0, y1] = [t.y, t.y + t.height].map((v) => Math.round(view.y * ratio + v * f));
				if (x1! <= 0 || y1! <= 0 || x0! >= width * ratio || y0! >= height * ratio) continue;
				ctx.drawImage(t.canvas, x0!, y0!, x1! - x0!, y1! - y0!);
			}
		},
		drop(tile) {
			// Safari holds on to a canvas's memory for a while otherwise.
			tile.canvas.width = tile.canvas.height = 0;
		}
	};
}
