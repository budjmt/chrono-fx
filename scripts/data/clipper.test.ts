import { createRequire } from 'node:module';
import { describe, expect, it } from 'vitest';
import clipper, { equalProducts, pop, push } from './clipper.js';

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

describe('the sweep', () => {
	/** The library again, without what clipper.ts changes in it. */
	const require = createRequire(import.meta.url);
	delete require.cache[require.resolve('clipper-lib')];
	const plain = require('clipper-lib') as typeof clipper;

	/** Rings of points at random: jagged, crossing themselves and each other. */
	const rings = (next: (below: number) => number, size: number) =>
		Array.from({ length: 1 + next(4) }, () => {
			const [x, y] = [next(size), next(size)];
			return Array.from({ length: 3 + next(12) }, () => ({
				X: x + next(size),
				Y: y + next(size)
			}));
		});

	// About 2 s alone, and over the usual limit of 5 s when every test file runs at once.
	it('gives the same paths as the library, in the same order', () => {
		expect(plain.Clipper).not.toBe(clipper.Clipper);
		const next = numbers(11);
		for (let i = 0; i < 1500; i++) {
			// Small ones have many points at one height, and level edges.
			const size = [8, 60, 5e6][i % 3]!;
			const [subject, clip] = [rings(next, size), rings(next, size)];
			const [type, fill] = [next(4), next(2)];
			const [ours, theirs] = [clipper, plain].map((lib) => {
				const c = new lib.Clipper();
				c.AddPaths(structuredClone(subject), lib.PolyType.ptSubject, true);
				c.AddPaths(structuredClone(clip), lib.PolyType.ptClip, true);
				const out: { X: number; Y: number }[][] = [];
				c.Execute(type, out, fill, fill);
				return out.map((path) => path.map(({ X, Y }) => [X, Y]));
			});
			expect(ours, `case ${i}`).toEqual(theirs);
		}
	}, 20_000);
});
