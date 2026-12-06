import { describe, expect, it } from 'vitest';
import {
	centreOf,
	GAP_WEIGHT,
	squeezedGaps,
	trackBands,
	trackScale,
	trackTicks,
	yearAt,
	type YearData
} from './scale.js';

const rated = (n: number, t: YearData = 'B'): YearData[] => Array.from({ length: n }, () => t);
const width = (edges: number[], i: number) => edges[i + 1]! - edges[i]!;

describe('trackScale', () => {
	it('is linear for short tracks and while the data loads', () => {
		for (const [min, max, tiers] of [
			[1800, 2026, rated(227)],
			[1727, 2026, rated(300)],
			[1209, 2026, undefined]
		] as const) {
			const edges = trackScale(min, max, tiers as YearData[] | undefined);
			const n = max - min + 1;
			expect(edges).toHaveLength(n + 1);
			edges.forEach((e, i) => expect(e).toBe(i / n));
		}
	});

	it('runs strictly upward from 0 to 1', () => {
		const tiers = [...rated(500, 'D'), ...rated(1700, null), ...rated(37)];
		for (const edges of [trackScale(1209, 2026, rated(818)), trackScale(-210, 2026, tiers)]) {
			expect(edges[0]).toBe(0);
			expect(Math.abs(edges.at(-1)! - 1)).toBeLessThan(1e-12);
			for (let i = 1; i < edges.length; i++) expect(edges[i]!).toBeGreaterThan(edges[i - 1]!);
		}
	});

	it('gives recent centuries more of a long track, 6:2:1 by era', () => {
		const edges = trackScale(1209, 2026, rated(818));
		const modern = 1 - edges[1900 - 1209]!;
		expect(modern).toBeGreaterThan(0.4);
		expect(modern).toBeLessThan(0.42);
		const [old, mid, recent] = [1300, 1700, 1950].map((y) => width(edges, y - 1209));
		expect(mid! / old!).toBeCloseTo(2, 9);
		expect(recent! / old!).toBeCloseTo(6, 9);
	});

	it('squeezes a long run without data, and only a long one', () => {
		// The denarius: data to 289 CE, then nothing to today.
		const tiers = [...rated(500, 'D'), ...rated(1737, null)];
		const edges = trackScale(-210, 2026, tiers);
		expect(squeezedGaps(-210, 2026, tiers)).toEqual([[290, 2026]]);
		const total = 500 + GAP_WEIGHT;
		expect(1 - edges[290 + 210]!).toBeCloseTo(GAP_WEIGHT / total, 12);

		// Nothing but a gap: nothing to squeeze it for.
		expect(squeezedGaps(1209, 2026, rated(818, null))).toEqual([]);

		const short = [...rated(400), ...rated(49, null), ...rated(369)];
		expect(squeezedGaps(1209, 2026, short)).toEqual([]);
		const plain = trackScale(1209, 2026, rated(818));
		expect(trackScale(1209, 2026, short)).toEqual(plain);
	});

	it('finds each year again at its own middle, BCE included', () => {
		const tiers = [...rated(500, 'D'), ...rated(1737, null)];
		const edges = trackScale(-210, 2026, tiers);
		for (let y = -210; y <= 2026; y++)
			expect(yearAt(edges, -210, centreOf(edges, -210, y) / 100)).toBe(y);
		expect(yearAt(edges, -210, -0.5)).toBe(-210);
		expect(yearAt(edges, -210, 1)).toBe(2026);
		expect(yearAt(edges, -210, 2)).toBe(2026);
	});
});

describe('trackBands', () => {
	it('merges runs and fills the track', () => {
		const tiers: YearData[] = [...rated(300, 'C'), ...rated(200, null), ...rated(318, 'B')];
		for (const edges of [undefined, trackScale(1209, 2026, tiers)]) {
			const bands = trackBands(tiers, edges);
			expect(bands.map((b) => [b.tier, b.years])).toEqual([
				['C', 300],
				[null, 200],
				['B', 318]
			]);
			expect(bands.reduce((s, b) => s + b.width, 0)).toBeCloseTo(100, 9);
			expect(bands[1]!.left).toBeCloseTo(bands[0]!.width, 9);
		}
		expect(trackBands(['A', 'A', 'B', 'A']).map((b) => [b.left, b.width])).toEqual([
			[0, 50],
			[50, 25],
			[75, 25]
		]);
	});
});

describe('trackTicks', () => {
	it('labels the ends and the era boundaries of a long track', () => {
		const ticks = trackTicks(1209, 2026, rated(818));
		expect(ticks.filter((t) => t.label).map((t) => t.year)).toEqual([1209, 1500, 1900, 2026]);
		expect(ticks.filter((t) => t.seam !== undefined).map((t) => t.year)).toEqual([1500, 1900]);
		expect(trackTicks(1800, 2026, rated(227))).toEqual([]);
	});

	it('skips era boundaries inside a squeezed gap, and labels where data starts again', () => {
		// The denarius: the gap is squeezed so far that only the ends are labelled.
		const denarius = trackTicks(-210, 2026, [...rated(500, 'D'), ...rated(1737, null)]);
		expect(denarius.filter((t) => t.label).map((t) => t.year)).toEqual([-210, 2026]);
		expect(denarius.some((t) => t.seam !== undefined)).toBe(false);
		// Data again from 1700: no seam at 1500, a label where the data resumes, and 1900.
		const tiers = [...rated(800, 'D'), ...rated(1110, null), ...rated(327, 'B')];
		const ticks = trackTicks(-210, 2026, tiers);
		expect(ticks.filter((t) => t.label).map((t) => t.year)).toEqual([-210, 1700, 1900, 2026]);
		expect(ticks.filter((t) => t.seam !== undefined).map((t) => t.year)).toEqual([1900]);
	});

	it('drops a label too near another, keeping 1900 over 1500', () => {
		// 1450–2026: 1500 falls close to the start.
		const ticks = trackTicks(1450, 2026, rated(577));
		const labelled = ticks.filter((t) => t.label).map((t) => t.year);
		expect(labelled).toContain(1900);
		expect(labelled).not.toContain(1500);
		// Its seam still shows.
		expect(ticks.find((t) => t.year === 1500)?.seam).toBeDefined();
	});
});
