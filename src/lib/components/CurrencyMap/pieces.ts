/** Outlines in pieces: dashes that lie on the land, and only what the globe shows of a shape. */
import { geoDistance, type GeoPermissibleObjects } from 'd3-geo';
import type { Box, Shape } from './borders.js';
import { STRETCH } from './projections.js';
import { dot, vector, type Axes, type Vector } from './sphere.js';
import type { Feature, Geometry, MultiLineString, MultiPolygon, Position } from 'geojson';

/**
 * An outline in dashes: the lengths, in degrees, of a dash, a gap, a dash and so on, over and over. A canvas's own dashes are measured on the screen from
 * where a line begins, so that they ran along it whenever the map was zoomed or the globe turned.
 */
export function dashes(outline: Feature<MultiPolygon>, lengths: number[]): MultiLineString {
	const coordinates: Position[][] = [];
	for (const ring of outline.geometry.coordinates.flat()) {
		let turn = 0;
		/** What is left of this dash or gap. */
		let left = lengths[0]!;
		let line: Position[] = [ring[0]!];
		for (let i = 1; i < ring.length; i++) {
			const [ax, ay] = ring[i - 1] as [number, number];
			const [bx, by] = ring[i] as [number, number];
			const length = Math.hypot((bx - ax) * Math.cos((((ay + by) / 2) * Math.PI) / 180), by - ay);
			let done = 0;
			while (length - done > left) {
				done += left;
				const t = done / length;
				const at = [ax + (bx - ax) * t, ay + (by - ay) * t];
				if (turn % 2 === 0) coordinates.push([...line, at]);
				turn = (turn + 1) % lengths.length;
				left = lengths[turn]!;
				line = [at];
			}
			left -= length - done;
			if (turn % 2 === 0) line.push([bx, by]);
		}
		if (turn % 2 === 0 && line.length > 1) coordinates.push(line);
	}
	return { type: 'MultiLineString', coordinates };
}

/** The smallest circle, or near it, that a line lies in: its middle, and its radius in radians. */
interface Cap {
	middle: [number, number];
	radius: number;
}
const caps = new WeakMap<Position[], Cap>();
function capOf(line: Position[]): Cap {
	let cap = caps.get(line);
	if (cap) return cap;
	let [x, y, z] = [0, 0, 0];
	for (const [lon, lat] of line as [number, number][]) {
		const [l, p] = [(lon * Math.PI) / 180, (lat * Math.PI) / 180];
		x += Math.cos(p) * Math.cos(l);
		y += Math.cos(p) * Math.sin(l);
		z += Math.sin(p);
	}
	const middle: [number, number] = [
		(Math.atan2(y, x) * 180) / Math.PI,
		(Math.atan2(z, Math.hypot(x, y)) * 180) / Math.PI
	];
	let radius = 0;
	for (const p of line) radius = Math.max(radius, geoDistance(middle, p as [number, number]));
	caps.set(line, (cap = { middle, radius }));
	return cap;
}

/** Points in a piece of a coast: that of a continent is one line. */
const PIECE = 40;
const cut = new WeakMap<MultiLineString, Position[][]>();
function piecesOf(lines: MultiLineString): Position[][] {
	let pieces = cut.get(lines);
	if (!pieces) {
		pieces = lines.coordinates.flatMap((line) =>
			line.length <= PIECE
				? [line]
				: Array.from({ length: Math.ceil((line.length - 1) / PIECE) }, (_, i) =>
						line.slice(i * PIECE, (i + 1) * PIECE + 1)
					)
		);
		cut.set(lines, pieces);
	}
	return pieces;
}

/**
 * What of an outline or a coast lies within `radius` (in radians) of a place: near a pole all the
 * world's points were projected for every frame, however little of it was in view.
 */
export function within(
	object: GeoPermissibleObjects,
	middle: [number, number],
	radius: number
): GeoPermissibleObjects {
	const near = (line: Position[]) => {
		const cap = capOf(line);
		return geoDistance(cap.middle, middle) - cap.radius < radius;
	};
	const geometry = (object.type === 'Feature' ? (object as Feature).geometry : object) as Geometry;
	if (geometry.type === 'MultiPolygon')
		return {
			type: 'MultiPolygon',
			coordinates: geometry.coordinates.filter(([outer]: Position[][]) => near(outer!))
		};
	if (geometry.type === 'MultiLineString')
		return { type: 'MultiLineString', coordinates: piecesOf(geometry).filter(near) };
	return object;
}

/** Some of a shape's polygons, close enough together for one pattern to lie flat on the globe over them. */
export interface Part {
	centre: [number, number];
	reach: number;
	/** The polygons; none where it is the whole shape. */
	of?: MultiPolygon;
}
/** How far from its middle, in radians, a pattern is laid: farther off its grid is pulled apart. */
export const FLAT = 0.6;
const parts = new WeakMap<Shape, { middles: [number, number][]; at: Part[][] }>();
/**
 * An empire by its lands: laid from the middle of the Spanish one, in America, the dots over the
 * Philippines ran into each other. The same at every level of detail, as the middles are the full one's.
 */
export function partsOf(shape: Shape, level: number): Part[] {
	if (shape.reach <= FLAT) return [shape];
	let known = parts.get(shape);
	if (!known) {
		const middles: [number, number][] = [];
		for (const { middle } of shape.outline.geometry.coordinates
			.map(([outer]) => capOf(outer!))
			.sort((a, b) => b.radius - a.radius))
			if (!middles.some((m) => geoDistance(m, middle) < FLAT)) middles.push(middle);
		parts.set(shape, (known = { middles, at: [] }));
	}
	const { middles, at } = known;
	return (at[level] ??= [
		...Map.groupBy(shape.outlineAt(level)?.geometry.coordinates ?? [], ([outer]) => {
			const { middle } = capOf(outer!);
			return middles.reduce((a, b) => (geoDistance(b, middle) < geoDistance(a, middle) ? b : a));
		})
	].map(([centre, coordinates]) => ({
		centre,
		reach: Math.max(
			...coordinates.map(([outer]) => {
				const cap = capOf(outer!);
				return geoDistance(centre, cap.middle) + cap.radius;
			})
		),
		of: { type: 'MultiPolygon', coordinates }
	})));
}

const vectors = new WeakMap<Position[], Float32Array>();
/**
 * A line's points on the globe, with more along its long parts, as `straight` gives a flat map: joined
 * by the shortest way, the colour of the United States ran over the 49th parallel (the user, 2026-12-27).
 */
function vectorsOf(line: Position[]): Float32Array {
	let all = vectors.get(line);
	if (!all) {
		const points: number[] = [];
		line.forEach((point, i) => {
			const [bx, by] = point as [number, number];
			const [ax, ay] = (line[i - 1] ?? point) as [number, number];
			const steps = Math.max(
				1,
				Math.ceil(Math.max(Math.abs(bx - ax), Math.abs(by - ay)) / STRETCH)
			);
			for (let k = i ? 1 : steps; k <= steps; k++)
				points.push(...vector([ax + ((bx - ax) * k) / steps, ay + ((by - ay) * k) / steps]));
		});
		vectors.set(line, (all = new Float32Array(points)));
	}
	return all;
}
/**
 * Traces on the globe what lies wholly on its near side, each point by itself: d3 also looks for where
 * a line goes behind the globe, which took most of the time. Returns what does go behind it, for d3.
 */
export function traceNear(
	path: Pick<Path2D, 'moveTo' | 'lineTo' | 'closePath'>,
	object: GeoPermissibleObjects,
	{ near, right, up }: Axes,
	[x, y]: [number, number],
	scale: number
): GeoPermissibleObjects | undefined {
	const geometry = (object.type === 'Feature' ? (object as Feature).geometry : object) as Geometry;
	if (geometry.type !== 'MultiPolygon' && geometry.type !== 'MultiLineString') return object;
	const front = (line: Position[]) => {
		const { middle, radius } = capOf(line);
		// Its widest angle from the viewer, with a little to spare.
		return Math.acos(Math.max(-1, Math.min(1, dot(vector(middle), near)))) + radius < 1.56;
	};
	const [rx, ry, rz] = right.map((v) => v * scale) as Vector;
	const [ux, uy, uz] = up.map((v) => v * scale) as Vector;
	const trace = (line: Position[], closed: boolean) => {
		const v = vectorsOf(line);
		// A ring's last point is its first.
		const end = closed ? v.length - 3 : v.length;
		for (let i = 0; i < end; i += 3) {
			const [a, b, c] = [v[i]!, v[i + 1]!, v[i + 2]!];
			const px = x + a * rx + b * ry + c * rz;
			const py = y - (a * ux + b * uy + c * uz);
			if (i) path.lineTo(px, py);
			else path.moveTo(px, py);
		}
		if (closed) path.closePath();
	};
	if (geometry.type === 'MultiLineString') {
		const behind = geometry.coordinates.filter((line) => {
			if (!front(line)) return true;
			trace(line, false);
			return false;
		});
		return behind.length ? { type: 'MultiLineString', coordinates: behind } : undefined;
	}
	const behind = geometry.coordinates.filter((rings) => {
		if (!front(rings[0]!)) return true;
		for (const ring of rings) trace(ring, true);
		return false;
	});
	return behind.length ? { type: 'MultiPolygon', coordinates: behind } : undefined;
}

/** How large the squares of a coast are, in degrees. */
const SQUARE = 10;
export interface Tile {
	lines: MultiLineString;
	box: Box;
}
const tiled = new WeakMap<MultiLineString, Tile[]>();
/** A coast by squares, so that only what is in view need be drawn: the world's took most of a frame. */
export function tilesOf(coast: MultiLineString): Tile[] {
	let tiles = tiled.get(coast);
	if (!tiles) {
		const squares = Map.groupBy(piecesOf(coast), (line) => {
			const [x, y] = line[line.length >> 1] as [number, number];
			return `${Math.floor(x / SQUARE)} ${Math.floor(y / SQUARE)}`;
		});
		tiles = [...squares.values()].map((coordinates) => {
			const box: Box = [180, 90, -180, -90];
			for (const [x, y] of coordinates.flat() as [number, number][]) {
				box[0] = Math.min(box[0], x);
				box[1] = Math.min(box[1], y);
				box[2] = Math.max(box[2], x);
				box[3] = Math.max(box[3], y);
			}
			return { lines: { type: 'MultiLineString', coordinates }, box };
		});
		tiled.set(coast, tiles);
	}
	return tiles;
}
