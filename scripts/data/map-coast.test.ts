import { describe, expect, it } from 'vitest';
import type { MultiPolygon, Polygon } from 'geojson';
import { overTheShore } from './map-coast';

const box = (x0: number, y0: number, x1: number, y1: number): Polygon => ({
	type: 'Polygon',
	coordinates: [
		[
			[x0, y0],
			[x0, y1],
			[x1, y1],
			[x1, y0],
			[x0, y0]
		]
	]
});

/** Whether a point is inside, by how many edges a line from it to the east crosses. */
function holds(shape: Polygon | MultiPolygon, x: number, y: number): boolean {
	const polygons = shape.type === 'Polygon' ? [shape.coordinates] : shape.coordinates;
	return polygons.some((rings) => {
		let inside = false;
		for (const ring of rings)
			for (let i = 1; i < ring.length; i++) {
				const [ax, ay] = ring[i - 1] as [number, number];
				const [bx, by] = ring[i] as [number, number];
				if (ay > y !== by > y && x < ax + ((y - ay) / (by - ay)) * (bx - ax)) inside = !inside;
			}
		return inside;
	});
}

describe('overTheShore', () => {
	// Two states whose own coasts stop short of the shore, with a narrow gap between them.
	const states = [
		{ name: 'west', from: 1638, to: 1655, shape: box(0, 0.04, 4.98, 10) },
		{ name: 'east', from: 1634, to: 1776, shape: box(5.02, 0.04, 10, 10) }
	];
	const land = [box(0, 0, 10, 10)];
	const count = (year: typeof states, x: number, y: number) =>
		overTheShore(year, land).filter((s) => holds(s.shape as Polygon | MultiPolygon, x, y)).length;

	it('reaches over the shore near a state', () => {
		expect(count(states, 2.013, 0.021)).toBe(1);
		expect(count(states, 8.013, 0.021)).toBe(1);
	});

	it('gives no land to two states of the same years', () => {
		for (let x = 4.9; x < 5.1; x += 0.0073)
			for (let y = -0.05; y < 0.1; y += 0.0073) expect(count(states, x, y)).toBeLessThan(2);
	});
});
