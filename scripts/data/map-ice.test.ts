import { expect, it } from 'vitest';
import { fromPolar, iceWithin } from './map-ice.js';

it('reads the grid of the National Snow and Ice Data Center', () => {
	// The corners of its northern grid (NSIDC, “Polar Stereographic Data”).
	const corners: [x: number, y: number, lon: number, lat: number][] = [
		[-3850000, 5850000, 168.35, 30.98],
		[3750000, 5850000, 102.34, 31.37],
		[3750000, -5350000, -9.97, 34.35],
		[-3850000, -5350000, -80.74, 33.92]
	];
	for (const [x, y, lon, lat] of corners) {
		const at = fromPolar([x, y]);
		expect(at[0]).toBeCloseTo(lon, 1);
		expect(at[1]).toBeCloseTo(lat, 1);
	}
});

it('stops at an edge that does not go round the pole', () => {
	expect(() =>
		iceWithin([
			[
				[0, -1e6],
				[1e5, -1e6]
			]
		])
	).toThrow('round the pole');
});
