import { describe, expect, it } from 'vitest';
import { equalProducts, pop, push } from './clipper.js';

/** The same numbers each time. */
function numbers(seed: number) {
	return (below: number) => {
		seed = (seed * 48271) % 2147483647;
		return seed % below;
	};
}

describe('equalProducts', () => {
	it('is exact where the products are too large for a number to hold', () => {
		const next = numbers(7);
		const degree = 1e6;
		for (let i = 0; i < 2000; i++) {
			const [a, b, k, m] = [next(1e4) - 5e3, next(1e4) - 5e3, next(36000) + 1, next(36000) + 1];
			// The same slope twice, and one a millionth of a degree off it.
			for (const off of [0, 1, -1])
				expect(equalProducts(a * k, b * m, a * m + off, b * k)).toBe(
					BigInt(a * k) * BigInt(b * m) === BigInt(a * m + off) * BigInt(b * k)
				);
		}
		expect(equalProducts(360 * degree, 180 * degree - 1, 360 * degree - 1, 180 * degree)).toBe(
			false
		);
		expect(equalProducts(0, 180 * degree, 360 * degree, 0)).toBe(true);
	});
});

describe('the heap', () => {
	it('gives the greatest first', () => {
		const next = numbers(3);
		const heap: number[] = [];
		const all = Array.from({ length: 500 }, () => next(200) - 100);
		for (const y of all) push(heap, y);
		expect(all.map(() => pop(heap))).toEqual(all.toSorted((a, b) => b - a));
		expect(heap).toEqual([]);
	});
});
