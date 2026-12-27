import { describe, expect, it } from 'vitest';
import { partsIn } from './lines.js';

/** The parts as [from, along, to, along]. */
const read = (data: Float32Array) =>
	Array.from({ length: data.length / 8 }, (_, i) => [...data.slice(i * 8, i * 8 + 8)]);

describe('partsIn', () => {
	it('cuts a line into short parts that follow on from each other', () => {
		const parts = read(
			partsIn('plate-carree', [
				[
					[0, 0],
					[3, 0]
				]
			])
		);
		expect(parts).toHaveLength(3);
		const degree = Math.PI / 180;
		parts.forEach((p, i) => {
			expect(p[0]).toBeCloseTo(i * degree);
			expect(p[3]).toBeCloseTo(i * degree);
			expect(p[7]).toBeCloseTo((i + 1) * degree);
		});
	});

	it('lays them on the globe at a radius of 1', () => {
		for (const p of read(
			partsIn('globe', [
				[
					[10, 40],
					[12, 45]
				]
			])
		))
			expect(Math.hypot(p[0]!, p[1]!, p[2]!)).toBeCloseTo(1);
	});

	it('marks where the files are cut, which is no border', () => {
		const [cut] = read(
			partsIn('globe', [
				[
					[180, 60],
					[180, 60.5]
				]
			])
		);
		expect([cut![3], cut![7]]).toEqual([-1, -1]);
	});
});
