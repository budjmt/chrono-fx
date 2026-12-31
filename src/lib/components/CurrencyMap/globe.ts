/**
 * The globe's tiles: pieces of about the same size between parallels, each drawn as seen from right
 * above it, and laid on a sphere by the graphics chip, which turns them in no time.
 */
import { geoDistance, type GeoProjection } from 'd3-geo';
import { drawing } from './draw.js';
import { axes, dot, vector, type Axes, type Vector } from './sphere.js';
import type { Laid, Stage } from './stage.js';
import type { Look, Surface, View } from './tiles.js';
import type { Turn } from './turn.js';

/** A tile's side, in CSS pixels. */
const SIDE = 192;
/** Triangles along each side of a tile. */
const PARTS = 8;
/** Tiles are drawn this much finer than the screen: they lie on it at any angle, and a line would blur. */
const FINER = 1.6;
/** But no finer than this: a phone's own pixels are fine enough, and its memory small. */
const FINEST = 3.2;
/** Tiles overlap by this much, or gaps would show between them. */
const OVER = 1;
/**
 * How far from its middle, in radians, a picture is of use once the globe is turned: at the edge a
 * few pixels hold a whole country, and were smeared over it.
 */
const CLEAR = 1.1;
/** And how far from it a tile that the picture shows needn't be drawn yet. */
const PLAIN = 0.9;
const RAD = Math.PI / 180;

export interface GlobeTile extends Laid {
	/** Of a picture: how it was turned, and how many of the triangles are clear of the globe's edge. */
	seen?: { near: Vector; inner: number };
}

interface Cell {
	key: string;
	west: number;
	east: number;
	south: number;
	north: number;
}
/** The pieces between two parallels: fewer towards the poles. */
function band(scale: number, i: number) {
	const bands = Math.max(6, Math.round((Math.PI * scale) / SIDE));
	const high = 180 / bands;
	const [south, north] = [-90 + i * high, -90 + (i + 1) * high];
	const widest = south < 0 && north > 0 ? 0 : Math.min(Math.abs(south), Math.abs(north));
	const pieces = Math.max(4, Math.ceil((360 * Math.cos(widest * RAD)) / high));
	return { bands, high, south, north, pieces, wide: 360 / pieces };
}
function cell(scale: number, key: string): Cell {
	const [i, j] = key.split(' ').map(Number) as [number, number];
	const { south, north, wide } = band(scale, i);
	return { key, south, north, west: -180 + j * wide, east: -180 + (j + 1) * wide };
}
const middleOf = (c: Cell): [number, number] => [(c.west + c.east) / 2, (c.south + c.north) / 2];

interface Lie {
	key: string;
	middle: Vector;
	/** How far its corners are from that, in radians. */
	size: number;
	/** Its corners, the middles of its sides and its own. */
	places: Vector[];
}
/** Where the tiles of the scales drawn of late lie: worked out for every frame, it took much of one. */
const known = new Map<number, Map<string, Lie>>();
function liesAt(scale: number): (key: string) => Lie {
	const lies = known.get(scale) ?? new Map<string, Lie>();
	// The last asked for goes last; the first is let go.
	known.delete(scale);
	known.set(scale, lies);
	if (known.size > 4) known.delete(known.keys().next().value!);
	return (key) => {
		let lie = lies.get(key);
		if (!lie) {
			const c = cell(scale, key);
			const { west, east, south, north } = c;
			const middle = middleOf(c);
			lie = {
				key,
				middle: vector(middle),
				size: Math.max(...[south, north].map((lat) => geoDistance(middle, [west, lat]))),
				places: [west, (west + east) / 2, east].flatMap((lon) =>
					[south, (south + north) / 2, north].map((lat) => vector([lon, lat]))
				)
			};
			lies.set(key, lie);
		}
		return lie;
	};
}

/** The tiles within `radius` (in radians) of a place, the nearest first. */
export const around = (scale: number, at: [number, number], radius: number): string[] =>
	liesAround(scale, at, radius).map((t) => t.key);
function liesAround(scale: number, at: [number, number], radius: number): Lie[] {
	const { bands, high } = band(scale, 0);
	const reach = radius / RAD;
	const lieOf = liesAt(scale);
	const from = vector(at);
	const out: { lie: Lie; far: number }[] = [];
	const lowest = Math.max(0, Math.floor((at[1] - reach + 90) / high));
	const highest = Math.min(bands - 1, Math.floor((at[1] + reach + 90) / high));
	for (let i = lowest; i <= highest; i++) {
		const { pieces, wide, south, north } = band(scale, i);
		const top = Math.max(Math.abs(south), Math.abs(north), Math.abs(at[1]) + reach);
		const across = top < 89 ? reach / Math.cos(top * RAD) : 180;
		const [first, last] =
			across + wide >= 180
				? [0, pieces - 1]
				: [at[0] - across, at[0] + across].map((lon) => Math.floor((lon + 180) / wide));
		for (let j = first!; j <= last!; j++) {
			const lie = lieOf(`${i} ${((j % pieces) + pieces) % pieces}`);
			const far = Math.acos(Math.max(-1, Math.min(1, dot(lie.middle, from))));
			if (far - lie.size < radius) out.push({ lie, far });
		}
	}
	return out.sort((a, b) => a.far - b.far).map((t) => t.lie);
}

type Screen = Pick<Look, 'width' | 'height'>;
const across = ({ width, height }: Screen, scale: number) => {
	const half = (Math.hypot(width, height) / 2 + 2) / scale;
	return half < 1 ? Math.asin(half) : Math.PI / 2;
};
const frontOf = (near: Vector): [number, number] => [
	Math.atan2(near[1], near[0]) / RAD,
	Math.asin(near[2]) / RAD
];
/**
 * The tiles at `scale` that a view shows some of, and those `more` tiles around it, the nearest first. Not all
 * within the circle around the screen: of a wide one, half of that is above and below it.
 */
export function inSight(view: View, scale: number, look: Screen, more = 0): string[] {
	const { near, right, up } = axes(view.turn);
	const side = (SIDE * view.scale) / scale;
	// Between the places looked at, a tile's sides bend outwards.
	const margin = (more + 0.15) * side;
	const radius = Math.min(Math.PI / 2, across(look, view.scale) + (more * SIDE) / scale);
	const [k, left, top] = [view.scale, -margin, -margin];
	const [end, bottom] = [look.width + margin, look.height + margin];
	const seen = liesAround(scale, frontOf(near), radius).filter(({ places }) => {
		// Not all of it past the same edge.
		let [past, before, below, above] = [true, true, true, true];
		for (const p of places) {
			// Partly behind the globe.
			if (dot(p, near) < 0.05) return true;
			const [x, y] = [view.x + dot(p, right) * k, view.y - dot(p, up) * k];
			if (x > left) before = false;
			if (x < end) past = false;
			if (y > top) above = false;
			if (y < bottom) below = false;
		}
		return !(past || before || below || above);
	});
	return seen.map((t) => t.key);
}
/**
 * The tiles that a picture of a view shows all of, but for those near the globe's edge, of which it has little.
 * Taken for a circle as wide as the screen is high, most of a wide picture was drawn again in tiles, before
 * what a pan had brought into view.
 */
export function within(view: View, look: Screen): string[] {
	const { near, right, up } = axes(view.turn);
	const radius = Math.min(PLAIN, across(look, view.scale));
	const shown = liesAround(view.scale, frontOf(near), radius).filter(({ places }) =>
		places.every((p) => {
			const [x, y] = [view.x + dot(p, right) * view.scale, view.y - dot(p, up) * view.scale];
			return (
				dot(p, near) > Math.cos(PLAIN) &&
				x > 5 &&
				y > 5 &&
				x < look.width - 5 &&
				y < look.height - 5
			);
		})
	);
	return shown.map((t) => t.key);
}

/** The globe on the graphics chip, which draws its dots and bands too (`stage.ts`). */
export function globe(
	stage: Stage,
	project: (scale: number, x: number, y: number, turn: Turn) => GeoProjection
): Surface<GlobeTile> {
	const palette = stage.palette();

	/** Draws what is seen with the globe turned so, `half` its size, and lays it on these triangles. */
	function* tile(
		look: Look,
		scale: number,
		pattern: number | undefined,
		to: Turn,
		half: [number, number],
		corners: Vector[],
		{ right, up }: Axes,
		ratio: number
	): Generator<void, GlobeTile> {
		const [width, height] = [2 * half[0], 2 * half[1]];
		const { drawn, mask, coarse } = stage.sheets(width, height, ratio);
		yield* drawing(
			drawn.getContext('2d')!,
			project(scale, half[0], half[1], to).clipExtent([
				[-20, -20],
				[width + 20, height + 20]
			]),
			{ width, height, ratio },
			look.scene,
			look.colours,
			{
				kind: 'globe',
				key: `globe ${scale} ${to.join()} ${width} ${height}`,
				pattern,
				mask: { ctx: mask.getContext('2d')!, ratio: coarse, palette }
			}
		);
		yield;
		const data = new Float32Array(corners.length * 5);
		corners.forEach((p, i) =>
			data.set(
				[...p, 0.5 + (dot(p, right) * scale) / width, 0.5 - (dot(p, up) * scale) / height],
				i * 5
			)
		);
		return stage.upload({ drawn, mask }, data);
	}
	/** Two triangles for each square of a grid. */
	const grid = (columns: number, rows: number, place: (x: number, y: number) => Vector) => {
		const out: Vector[] = [];
		for (let i = 0; i < columns; i++)
			for (let j = 0; j < rows; j++) {
				const [a, b, c, d] = [place(i, j), place(i + 1, j), place(i + 1, j + 1), place(i, j + 1)];
				out.push(a, b, c, a, c, d);
			}
		return out;
	};
	return {
		clear: () => palette.clear(),
		needed: inSight,
		inside: within,
		shows(of, view, { width, height }) {
			const [then, now] = [axes(of.turn), axes(view.turn)];
			// Little of the globe's edge can be made out, and the whole world's tiles have that.
			const small = view.scale < 2.2 * view.home;
			for (let i = 0; i <= 6; i++)
				for (let j = 0; j <= 6; j++) {
					const a = ((i / 6) * width - view.x) / view.scale;
					const b = (view.y - (j / 6) * height) / view.scale;
					const c = 1 - a * a - b * b;
					if (c <= 0) continue;
					const place = [0, 1, 2].map(
						(k) => a * now.right[k]! + b * now.up[k]! + Math.sqrt(c) * now.near[k]!
					) as Vector;
					if (dot(place, then.near) < Math.cos(CLEAR)) {
						if (small) continue;
						return false;
					}
					const x = of.x + dot(place, then.right) * of.scale;
					const y = of.y - dot(place, then.up) * of.scale;
					if (x < -1 || y < -1 || x > width + 1 || y > height + 1) return false;
				}
			return true;
		},
		wider: (view, scale) => ({ ...view, scale }),
		// The side that is seen first: zoomed out soon after a new year, the rest of it was missing.
		all: (scale, _, view) => around(scale, frontOf(axes(view.turn).near), Math.PI),
		paint(look, scale, key, pattern) {
			const c = cell(scale, key);
			const middle = middleOf(c);
			const to: Turn = [-middle[0], -middle[1], 0];
			const seen = axes(to);
			const over = OVER / scale / RAD;
			const wide =
				over / Math.max(0.05, Math.cos(Math.max(Math.abs(c.south), Math.abs(c.north)) * RAD));
			const [w, e] = [c.west - Math.min(wide, 2), c.east + Math.min(wide, 2)];
			const [s, n] = [Math.max(-90, c.south - over), Math.min(90, c.north + over)];
			const corners = grid(PARTS, PARTS, (x, y) =>
				vector([w + ((e - w) * x) / PARTS, s + ((n - s) * y) / PARTS])
			);
			const half = [seen.right, seen.up].map((way) =>
				Math.ceil(Math.max(...corners.map((p) => Math.abs(dot(p, way)))) * scale + 2)
			) as [number, number];
			return tile(
				look,
				scale,
				pattern,
				to,
				half,
				corners,
				seen,
				Math.max(look.ratio, Math.min(FINEST, look.ratio * FINER))
			);
		},
		*picture(look, view) {
			const seen = axes(view.turn);
			const far = across(look, view.scale);
			// Rings round the middle of the screen, closer together towards the globe's edge.
			const rings = 24;
			const corners = grid(rings, 96, (i, j) => {
				const [r, a] = [far * (1 - (1 - i / rings) ** 1.5), (j / 96) * 2 * Math.PI];
				const [x, y, z] = [Math.sin(r) * Math.cos(a), Math.sin(r) * Math.sin(a), Math.cos(r)];
				return [0, 1, 2].map(
					(k) => x * seen.right[k]! + y * seen.up[k]! + z * seen.near[k]!
				) as Vector;
			});
			const made = yield* tile(
				look,
				view.scale,
				view.pattern,
				view.turn,
				[look.width / 2, look.height / 2],
				corners,
				seen,
				look.ratio
			);
			let inner = 0;
			while (inner < rings && far * (1 - (1 - (inner + 1) / rings) ** 1.5) < CLEAR) inner++;
			return { ...made, seen: { near: seen.near, inner: (made.count / rings) * inner } };
		},
		put(ctx, look, view, tiles, fading) {
			const { right, up, near } = axes(view.turn);
			const turn = [0, 1, 2].flatMap((k) => [right[k]!, up[k]!, near[k]!]);
			const [fx, fy] = view.focus ?? [view.x, view.y];
			let [px, py] = [(fx - view.x) / view.scale, (view.y - fy) / view.scale];
			// Beside the globe: the nearest of it.
			const off = Math.max(1, Math.hypot(px, py) / 0.98);
			[px, py] = [px / off, py / off];
			const pz = Math.sqrt(1 - px * px - py * py);
			const about = [0, 1, 2].map((k) => px * right[k]! + py * up[k]! + pz * near[k]!);
			const laying = stage.begin(look, palette, view, about, { turn, near });
			const inner = (t: GlobeTile) =>
				t.seen && dot(t.seen.near, near) < 1 - 1e-6 ? t.seen.inner : t.count;
			for (const t of tiles) stage.lay(t, inner(t));
			if (fading) stage.lay(fading.tile, inner(fading.tile), fading.strength);
			const more = stage.lines(look, { ...view, round: { turn, near } }) || laying;
			ctx.setTransform(1, 0, 0, 1, 0, 0);
			ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
			ctx.setTransform(look.ratio, 0, 0, look.ratio, 0, 0);
			ctx.beginPath();
			ctx.arc(view.x, view.y, view.scale, 0, 2 * Math.PI);
			ctx.fillStyle = look.colours.sea;
			ctx.fill();
			ctx.drawImage(stage.canvas, 0, 0, look.width, look.height);
			ctx.strokeStyle = look.colours.grid;
			ctx.lineWidth = 1;
			ctx.stroke();
			return more;
		},
		drop: (t) => stage.drop(t)
	};
}
