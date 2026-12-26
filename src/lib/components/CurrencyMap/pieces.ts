/** Outlines in pieces: dashes that lie on the land, and only what the globe shows of a shape. */
import { geoDistance, type GeoPermissibleObjects } from 'd3-geo';
import type { Box } from './borders.js';
import type { Feature, Geometry, MultiLineString, MultiPolygon, Position } from 'geojson';

/**
 * An outline in dashes of so many degrees. A canvas's own dashes are measured on the screen from
 * where a line begins, so that they ran along it whenever the map was zoomed or the globe turned.
 */
export function dashes(outline: Feature<MultiPolygon>, dash: number, gap: number): MultiLineString {
	const coordinates: Position[][] = [];
	for (const ring of outline.geometry.coordinates.flat()) {
		let on = true;
		/** What is left of this dash or gap. */
		let left = dash;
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
				if (on) coordinates.push([...line, at]);
				on = !on;
				left = on ? dash : gap;
				line = [at];
			}
			left -= length - done;
			if (on) line.push([bx, by]);
		}
		if (on && line.length > 1) coordinates.push(line);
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
