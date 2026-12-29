import { geoArea } from 'd3-geo';
import type { Position } from 'geojson';
import { describe, expect, it } from 'vitest';
import { largest, roughly, wound } from './map-rings.js';

/** Clockwise. */
const square = (x: number, y: number, size: number): Position[] => [
	[x, y],
	[x, y + size],
	[x + size, y + size],
	[x + size, y],
	[x, y]
];
const area = (...rings: Position[][]) => geoArea({ type: 'Polygon', coordinates: rings });

describe('roughly', () => {
	it('is as near to the area as it says, and below nought the other way round', () => {
		for (const [x, y, size] of [
			[0, 0, 1],
			[-179, -80, 8],
			[100, 60, 20],
			[10, 40, 0.001]
		] as const) {
			const ring = square(x, y, size);
			const near = roughly(ring)!;
			expect(Math.abs(near.area - area(ring))).toBeLessThanOrEqual(near.off);
			expect(roughly(ring.toReversed())!.area).toBeCloseTo(-near.area, 12);
		}
	});

	it('leaves a ring round a pole, or round the world, to D3', () => {
		expect(
			roughly([
				[-180, -90],
				[-180, -70],
				[180, -70],
				[180, -90],
				[-180, -90]
			])
		).toBeUndefined();
		expect(
			roughly([
				[-179, 10],
				[0, 20],
				[179, 10],
				[-179, 10]
			])
		).toBeUndefined();
	});
});

describe('wound', () => {
	it('turns outer rings one way and holes the other', () => {
		const [outer, hole] = [square(0, 0, 10), square(4, 4, 2)];
		const right = { type: 'MultiPolygon', coordinates: [[outer, hole.toReversed()]] };
		expect(wound({ type: 'Polygon', coordinates: [outer, hole] })).toEqual(right);
		expect(
			wound({ type: 'Polygon', coordinates: [outer.toReversed(), hole.toReversed()] })
		).toEqual(right);
	});
});

it('finds the largest part by its area on the sphere, without its holes', () => {
	const [north, south] = [square(0, 70, 12), square(0, 0, 9)];
	const parts = (...coordinates: Position[][][]) =>
		largest({ type: 'MultiPolygon', coordinates }).coordinates;
	expect(parts([north], [south])).toEqual([south]);
	expect(parts([south, square(1, 1, 7).toReversed()], [north])).toEqual([north]);
	expect(parts([south], [structuredClone(south)])[0]).toBe(south);
});
