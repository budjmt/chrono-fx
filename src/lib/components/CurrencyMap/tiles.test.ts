import type { MultiLineString, Position } from 'geojson';
import { expect, it } from 'vitest';
import { tilesOf } from './pieces.js';

it('keeps every part of a coast in a tile whose box holds it', () => {
	const long: Position[] = Array.from({ length: 500 }, (_, i) => [
		-170 + i * 0.6,
		Math.sin(i / 9) * 60
	]);
	const island: Position[] = [
		[2, 48],
		[2.1, 48.1],
		[2, 48]
	];
	const coast: MultiLineString = { type: 'MultiLineString', coordinates: [long, island] };
	const tiles = tilesOf(coast);
	expect(tiles.length).toBeGreaterThan(10);
	const parts = (lines: Position[][]) =>
		lines.flatMap((l) => l.slice(1).map((p, i) => `${l[i]!.join()} ${p.join()}`)).sort();
	expect(parts(tiles.flatMap((t) => t.lines.coordinates))).toEqual(parts(coast.coordinates));
	for (const { lines, box } of tiles)
		for (const [x, y] of lines.coordinates.flat() as [number, number][])
			expect(x >= box[0] && y >= box[1] && x <= box[2] && y <= box[3]).toBe(true);
	// Worked out once
	expect(tilesOf(coast)).toBe(tiles);
});
