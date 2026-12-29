/** Which way rings go and how large they are, on a sphere. */
import { geoArea } from 'd3-geo';
import type { MultiPolygon, Polygon, Position } from 'geojson';

const RADIAN = Math.PI / 180;

/**
 * A ring's area on a unit sphere, below nought if it goes the other way, and how far off that may be: its edges
 * are taken as straight on the plate, not as arcs. None for a ring that may have a pole in it, or
 * cross the 180th meridian. D3 takes some fifty times as long.
 */
export function roughly(ring: Position[]): { area: number; off: number } | undefined {
	let [sum, off, west, east] = [0, 0, Infinity, -Infinity];
	let [x0, y0] = ring.at(-1)! as [number, number];
	let s0 = Math.sin(y0 * RADIAN);
	for (const [x, y] of ring as [number, number][]) {
		if (Math.abs(y) > 89) return undefined;
		if (x < west) west = x;
		if (x > east) east = x;
		const s = Math.sin(y * RADIAN);
		const [dx, dy] = [(x - x0) * RADIAN, (y - y0) * RADIAN];
		sum += dx * (s + s0);
		off += Math.abs(dx) * (dx * dx + dy * dy);
		[x0, y0, s0] = [x, y, s];
	}
	if (east - west >= 170) return undefined;
	// Besides the arcs, what rounding adds.
	return { area: sum / 2, off: off + 1e-12 };
}

const areaOf = (rings: Position[][]) => geoArea({ type: 'Polygon', coordinates: rings });

/**
 * Rings the way D3 reads them on a sphere: a polygon is what lies to the right of its outer ring,
 * so one drawn the other way would cover the rest of the world.
 */
export function wound(shape: Polygon | MultiPolygon): MultiPolygon {
	const polygons = shape.type === 'Polygon' ? [shape.coordinates] : shape.coordinates;
	/** Whether it is what lies outside the ring. */
	const outside = (ring: Position[]) => {
		const near = roughly(ring);
		return near && Math.abs(near.area) > near.off ? near.area < 0 : areaOf([ring]) > 2 * Math.PI;
	};
	const turn = (ring: Position[], hole: boolean) =>
		outside(ring) !== hole ? ring.toReversed() : ring;
	return {
		type: 'MultiPolygon',
		coordinates: polygons.map((rings) => rings.map((r, i) => turn(r, i > 0)))
	};
}

/** A shape's largest part, whose centre lies in it more often than the whole's; its rings as `wound`. */
export function largest(shape: MultiPolygon): Polygon {
	const parts = shape.coordinates.map((rings) => {
		const all = rings.map(roughly);
		let exact: number | undefined;
		return {
			rings,
			near: all.every((r) => r !== undefined)
				? {
						area: all.reduce((sum, r) => sum + r.area, 0),
						off: all.reduce((sum, r) => sum + r.off, 0)
					}
				: undefined,
			exactly: () => (exact ??= areaOf(rings))
		};
	});
	const { rings } = parts.reduce((a, b) => {
		if (a.near && b.near && Math.abs(a.near.area - b.near.area) > a.near.off + b.near.off)
			return b.near.area > a.near.area ? b : a;
		return b.exactly() > a.exactly() ? b : a;
	});
	return { type: 'Polygon', coordinates: rings };
}
