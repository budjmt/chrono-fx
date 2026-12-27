import { geoDistance } from 'd3-geo';
import { expect, it } from 'vitest';
import type { Shape } from './borders.js';
import { partsOf } from './pieces.js';

const square = (x: number, y: number, by: number) => [
	[
		[x, y],
		[x, y + by],
		[x + by, y + by],
		[x + by, y],
		[x, y]
	]
];

it('lays a pattern over the lands of an empire from the middle of each', () => {
	const [america, spain, luzon, mindanao] = [
		square(-80, -20, 20),
		square(-8, 36, 6),
		square(120, 14, 4),
		square(124, 6, 3)
	];
	const outline = (coordinates: number[][][][]) => ({
		geometry: { type: 'MultiPolygon', coordinates }
	});
	const full = outline([mindanao!, luzon!, spain!, america!]);
	const empire = {
		reach: Math.PI,
		centre: [-70, -10],
		outline: full,
		outlineAt: (level: number) => (level ? full : outline([luzon!, america!]))
	} as unknown as Shape;
	const parts = partsOf(empire, 3);
	expect(parts.map((p) => p.of!.coordinates.length).sort()).toEqual([1, 1, 2]);
	for (const part of parts) expect(part.reach).toBeLessThan(0.6);
	// The Philippines are one, laid from the same place at every level of detail.
	const philippines = parts.find((p) => p.of!.coordinates.length === 2)!;
	expect(geoDistance(philippines.centre, [122, 16])).toBeLessThan(0.05);
	expect(partsOf(empire, 0).map((p) => p.centre)).toContainEqual(philippines.centre);
	// What is close together stays one.
	const small = { reach: 0.3 } as unknown as Shape;
	expect(partsOf(small, 0)).toEqual([small]);
});
