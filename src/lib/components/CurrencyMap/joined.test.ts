import { geoDistance } from 'd3-geo';
import { describe, expect, it } from 'vitest';
import type { Box, Shape } from './borders.js';
import type { Painted } from './draw.js';
import { joinedIn } from './joined.js';

const area = (
	[west, south, east, north]: Box,
	colours = ['blue'],
	more: Partial<Painted> = {}
): Painted => {
	const box: Box = [west, south, east, north];
	const centre: [number, number] = [(west + east) / 2, (south + north) / 2];
	const outline = {
		geometry: {
			coordinates: [
				[
					[west, south],
					[west, north],
					[east, north],
					[east, south],
					[west, south]
				]
			].map((ring) => [ring])
		}
	};
	const shape = {
		box,
		centre,
		outline,
		outlineAt: () => outline,
		part: ((((east - west) * (north - south) * Math.PI) / 180) * Math.PI) / 180,
		reach: geoDistance(centre, [west, south]),
		meets: ([w, s, e, n]: Box) => west <= e && east >= w && south <= n && north >= s,
		contains: ([x, y]: [number, number]) => x > west && x < east && y > south && y < north
	} as unknown as Shape;
	return { shape, colours, approximate: true, blank: true, ...more };
};

describe('joinedIn', () => {
	it('lays one pattern over areas alike that touch, through those between', () => {
		const [large, next, far] = [area([0, 0, 6, 6]), area([6, 0, 8, 4]), area([8, 1, 9, 2])];
		const joined = joinedIn([far, large, next]);
		expect(joined.get(large)).toMatchObject({ first: large, centre: [3, 3] });
		expect(joined.get(next)).toBe(joined.get(large));
		expect(joined.get(far)).toBe(joined.get(large));
		expect(joined.get(large)!.extent).toBeGreaterThan(Math.sqrt(large.shape.part));
	});

	it('has an area inside another too', () => {
		const [around, inside] = [area([0, 0, 9, 9]), area([3, 3, 5, 5])];
		expect(joinedIn([around, inside]).get(inside)?.first).toBe(around);
	});

	it('leaves apart what does not touch, or has other money, or is plain', () => {
		const areas = [
			area([0, 0, 6, 6]),
			area([7, 0, 9, 6]),
			area([0, 6, 6, 9], ['blue', 'red']),
			area([0, -3, 6, 0], ['blue'], { ground: 'red' }),
			area([-3, 0, 0, 6], ['blue'], { approximate: false })
		];
		expect(joinedIn(areas).size).toBe(0);
	});

	it('does not reach so far that the pattern would be pulled apart on the globe', () => {
		const row = Array.from({ length: 8 }, (_, i) => area([i * 10, 0, i * 10 + 10, 10]));
		const joined = joinedIn(row);
		expect(joined.get(row[0]!)).toBeDefined();
		expect(joined.get(row[7]!)).not.toBe(joined.get(row[0]!));
		for (const { reach } of joined.values()) expect(reach).toBeLessThanOrEqual(0.6);
	});
});
