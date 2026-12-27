import { geoLength } from 'd3-geo';
import type { Feature, MultiPolygon } from 'geojson';
import { expect, it } from 'vitest';
import { dashes, within } from './pieces.js';

const square = (x: number, y: number): MultiPolygon['coordinates'][number] => [
	[
		[x, y],
		[x, y + 1],
		[x + 1, y + 1],
		[x + 1, y],
		[x, y]
	]
];
const outline = (...at: [number, number][]): Feature<MultiPolygon> => ({
	type: 'Feature',
	properties: {},
	geometry: { type: 'MultiPolygon', coordinates: at.map(([x, y]) => square(x, y)) }
});

it('cuts an outline into dashes that stay where they are on the land', () => {
	const { coordinates } = dashes(outline([0, 0]), [0.3, 0.2]);
	// Four degrees round, in halves of a degree.
	expect(coordinates).toHaveLength(8);
	for (const line of coordinates) {
		const long = (geoLength({ type: 'LineString', coordinates: line }) * 180) / Math.PI;
		expect(long).toBeCloseTo(0.3, 2);
	}
	expect(coordinates[0]).toEqual([
		[0, 0],
		[0, 0.3]
	]);
});

it('bends a dash round a corner', () => {
	const { coordinates } = dashes(outline([0, 0]), [0.4, 0.2]);
	expect(coordinates.some((line) => line.length === 3)).toBe(true);
});

it('keeps only what is near a place', () => {
	const near = within(outline([10, 80], [100, 80], [10, -20]), [10, 88], 0.2);
	expect(near).toEqual({ type: 'MultiPolygon', coordinates: [square(10, 80), square(100, 80)] });
	const coast = Array.from({ length: 200 }, (_, i) => [0, i / 4]);
	const kept = within({ type: 'MultiLineString', coordinates: [coast] }, [0, 0], 0.05);
	expect(kept).toEqual({ type: 'MultiLineString', coordinates: [coast.slice(0, 41)] });
});
