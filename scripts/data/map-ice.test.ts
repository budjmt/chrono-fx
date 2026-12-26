import { expect, it } from 'vitest';
import { COLUMNS, gridded, iceByDecade, ROWS, toPolar } from './map-ice.js';

it('places degrees on the grid of the National Snow and Ice Data Center', () => {
	// The corners of its northern grid (NSIDC, “Polar Stereographic Data”).
	const corners: [x: number, y: number, lon: number, lat: number][] = [
		[-3850000, 5850000, 168.35, 30.98],
		[3750000, 5850000, 102.34, 31.37],
		[3750000, -5350000, -9.97, 34.35],
		[-3850000, -5350000, -80.74, 33.92]
	];
	for (const [x, y, lon, lat] of corners) {
		const at = toPolar(lon, lat);
		expect(Math.abs(at[0] - x)).toBeLessThan(2000);
		expect(Math.abs(at[1] - y)).toBeLessThan(2000);
	}
});

it('draws where there was ice in half of a decade’s Septembers or more', () => {
	/** Ice down to a latitude. */
	const to = (lat: number) =>
		new Uint8Array(COLUMNS * ROWS).map((_, i) => (90 - Math.floor(i / COLUMNS) / 4 > lat ? 90 : 0));
	const [ice, next] = iceByDecade(
		new Map([
			[1901, to(70)],
			[1902, to(75)],
			[1903, to(75)],
			[1911, to(80)]
		])
	);
	expect([ice!.from, ice!.to, next!.from]).toEqual([1900, 1909, 1910]);
	const lats = ice!.shape.coordinates.flat(2).map(([, lat]) => lat!);
	expect(Math.min(...lats)).toBeCloseTo(75, 0);
	expect(Math.max(...lats)).toBe(90);
});

it('puts the Sea Ice Index’s rings on the same grid, without the land', () => {
	const land = new Uint8Array(COLUMNS * ROWS);
	land[0] = 120;
	const far = 1.1e6; // about 10° from the pole
	const ring = [
		[-far, -far],
		[-far, far],
		[far, far],
		[far, -far],
		[-far, -far]
	];
	const at = gridded([ring], land);
	expect(at[0]).toBe(120);
	expect(at[1]).toBe(100);
	expect(at[(ROWS - 1) * COLUMNS]).toBe(0);
});
