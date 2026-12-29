import type { Position } from 'geojson';
import { describe, expect, it } from 'vitest';
import { bandOf } from './draw.js';
import { islandsIn } from './rim.js';

const box = (west: number, south: number, east: number, north: number): Position[] => [
	[west, south],
	[west, north],
	[east, north],
	[east, south],
	[west, south]
];
/** Each island's middle, how far it reaches and how large it is: the same for its six corners. */
const read = (data: Float32Array) =>
	Array.from({ length: data.length / 42 }, (_, i) => [...data.slice(i * 42, i * 42 + 5)]);
const degree = Math.PI / 180;

it('is as wide round a small area as round a large one, but for a speck', () => {
	const across = (pixels: number) => bandOf({ part: pixels ** 2 }, 1);
	expect(across(20)).toEqual(across(600));
	expect(across(6).casing).toBeLessThan(across(20).casing);
});

describe('islandsIn', () => {
	it('has the middle and the size of each', () => {
		const [island] = read(islandsIn('plate-carree', [box(10, 20, 12, 22)]));
		expect(island![0]).toBeCloseTo(11 * degree);
		expect(Math.abs(island![1]!)).toBeCloseTo(21 * degree);
		expect(island![3]).toBeCloseTo(degree);
		expect(island![4]).toBeCloseTo(2 * degree);
	});

	it('lays them on the globe, as large as they are there', () => {
		const [island] = read(islandsIn('globe', [box(30, 60, 32, 61)]));
		expect(Math.hypot(...island!.slice(0, 3))).toBeCloseTo(1);
		expect(island![2]).toBeCloseTo(Math.sin(60.5 * degree));
		// A degree across is half as far there.
		expect(island![4]).toBeCloseTo(degree, 3);
	});

	it('leaves out continents, and takes a narrow one by its length', () => {
		const all = read(islandsIn('plate-carree', [box(0, 0, 60, 40), box(0, 0, 4, 0.01)]));
		expect(all).toHaveLength(1);
		expect(all[0]![4]).toBeCloseTo(2 * degree);
	});
});
