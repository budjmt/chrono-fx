import { describe, expect, it } from 'vitest';
import { monthNumber } from '../../src/lib/domain/period.js';
import {
	episodesOf,
	highYears,
	mean,
	peakOf,
	rateJumps,
	rateMonth,
	scalePrices,
	toMonthlySeries,
	unitFactor,
	type MonthlyPrices
} from './monthly.js';

/** Months from January of `year`, each `rate` times the one before. */
const growing = (year: number, n: number, rate: (i: number) => number, from = 1) => {
	let v = from;
	return new Map(
		Array.from({ length: n }, (_, i): [number, number] => [
			monthNumber(year, 1) + i,
			(v = i ? v * rate(i) : v)
		])
	);
};
const prices = (values: Map<number, number>, more: Partial<MonthlyPrices> = {}): MonthlyPrices => ({
	source: 'm',
	values,
	tier: () => 'A',
	...more
});
const yearly = (values: Record<number, number>) =>
	new Map(
		Object.entries(values).map(([y, value]) => [
			Number(y),
			{ value, source: 'y', tier: 'A' as const }
		])
	);
const yearsOf = (m: Map<number, number>, ...ys: number[]) =>
	yearly(
		Object.fromEntries(
			ys.map((y) => [y, mean(Array.from({ length: 12 }, (_, i) => m.get(monthNumber(y, 1) + i)!))])
		)
	);

describe('periods of high inflation', () => {
	it('are years prices doubled in, on the year before or within the year', () => {
		expect([...highYears(yearly({ 1990: 1, 1991: 2.5, 1992: 3 }), [])]).toEqual([1991]);
		// The first year of a series has no year before it.
		expect([...highYears(yearly({ 1992: 1 }), [prices(growing(1992, 12, () => 1.2))])]).toEqual([
			1992
		]);
	});

	it('don’t include a calm year after a steep one', () => {
		// Doubling monthly, then flat: the second year is far above the first one's average.
		const m = growing(1923, 24, (i) => (i < 12 ? 2 : 1));
		expect([...highYears(yearsOf(m, 1923, 1924), [prices(m)])]).toEqual([1923]);
	});

	it('join across short pauses, with the last steady year before', () => {
		const y = yearly({ 1970: 1, 1971: 1.1, 1972: 1.8, 1973: 4, 1974: 5, 1975: 12 });
		expect(episodesOf('XX', new Set([1973, 1975]), y)).toEqual([
			{ economy: 'XX', from: 1973, to: 1975, stableYear: 1971 }
		]);
		expect(episodesOf('XX', new Set([1973, 1977]), y)).toHaveLength(2);
	});
});

describe('monthly prices', () => {
	const ep = { economy: 'XX', from: 1990, to: 1991 };

	it('average to the yearly values', () => {
		const m = growing(1990, 24, () => 1.1);
		const y = yearsOf(m, 1990, 1991);
		for (const p of y.values()) p.value *= 7;
		const { points } = scalePrices(ep, y, [prices(m)])!;
		expect(points.size).toBe(24);
		expect(points.get(monthNumber(1990, 3))!.value).toBeCloseTo(7 * 1.21, 9);
	});

	it('refuse an index that moves away from the yearly one, and say when it differs a little', () => {
		const m = growing(1990, 24, () => 1.1);
		const off = (f: number) => {
			const y = yearsOf(m, 1990, 1991);
			y.get(1991)!.value *= f;
			return scalePrices(ep, y, [prices(m)]);
		};
		expect(off(1.5)).toBeUndefined();
		const p = off(1.1)!.points.get(monthNumber(1990, 5))!;
		expect(p.tier).toBe('C');
		expect(p.note).toMatch(/move 10% apart/);
		expect(off(1.01)!.points.get(monthNumber(1990, 5))!.tier).toBe('A');
	});

	it('can give a month its own source, rating and note', () => {
		const m = growing(1990, 24, () => 1.1);
		const own = new Map([
			[monthNumber(1990, 5), { source: 'n', tier: 'D' as const, note: 'Other.' }]
		]);
		const { points } = scalePrices(ep, yearsOf(m, 1990, 1991), [
			prices(m, { own, note: () => 'All.' })
		])!;
		expect(points.get(monthNumber(1990, 5))).toMatchObject({
			source: 'n',
			tier: 'D',
			note: 'Other.'
		});
		expect(points.get(monthNumber(1990, 6))).toMatchObject({
			source: 'm',
			tier: 'A',
			note: 'All.'
		});
	});

	it('can be anchored to a year, and leave out months known to be wrong', () => {
		const m = growing(1990, 6, () => 1.1);
		const at = { ...ep, to: 1990 };
		expect(scalePrices(at, yearly({ 1985: 3 }), [prices(m)])).toBeUndefined();
		const wrong = new Set([monthNumber(1990, 2)]);
		const { points } = scalePrices(at, yearly({ 1985: 3 }), [prices(m, { base: 1985, wrong })])!;
		expect(points.get(monthNumber(1990, 1))!.value).toBe(3);
		expect(points.has(monthNumber(1990, 2))).toBe(false);
	});

	it('are rated by how fast prices rose in the month', () => {
		const tier = (r: number) => rateMonth({ tier: 'A' as const }, r).tier;
		expect([1.5, 1.51, 2, 2.01].map(tier)).toEqual(['A', 'C', 'C', 'D']);
		const points = new Map(
			[1, 1.2, 3, 3.3].map((value, i) => [
				monthNumber(1990, 1) + i,
				{ value, source: 's', tier: 'A' as const }
			])
		);
		expect(peakOf(points)).toEqual({ month: '1990-03', rate: 1.5 });
	});
});

describe('monthly exchange rates', () => {
	it('are matched to the yearly rate’s unit by the lineage’s own ratios', () => {
		const months = Array.from({ length: 12 }, () => 5);
		expect(unitFactor(months, 5.1, [1, 1000])).toBe(1);
		expect(unitFactor(months, 5000, [1, 1000])).toBe(1000);
		expect(unitFactor(months, 50, [1, 1000])).toBeUndefined();
		// Fewer months: the yearly rate may cover others.
		expect(unitFactor(months, 5.4, [1])).toBeUndefined();
		expect(unitFactor(months.slice(6), 5.4, [1])).toBe(1);
	});

	it('are rated D either side of a jump', () => {
		const points = new Map(
			[1, 1.1, 100, 101].map((value, i) => [
				monthNumber(1990, 1) + i,
				{ value, source: 's', tier: 'A' as 'A' | 'D' }
			])
		);
		rateJumps(points);
		expect([...points.values()].map((p) => p.tier)).toEqual(['A', 'D', 'D', 'A']);
	});

	it('keep their tier across a jump in a market’s own rate', () => {
		const points = new Map(
			[1, 100].map((value, i) => [
				monthNumber(1944, 9) + i,
				{ value, source: 's', tier: 'C' as 'C' | 'D', market: true as const, note: undefined }
			])
		);
		rateJumps(points as never);
		expect([...points.values()].map((p) => [p.tier, p.note])).toEqual([
			['C', undefined],
			['C', undefined]
		]);
	});

	it('are written as runs from the first month, with gaps', () => {
		const p = (value: number, tier: 'A' | 'B') => ({ value, source: 's', tier });
		const s = toMonthlySeries(
			new Map([
				[monthNumber(1990, 11), p(1, 'A')],
				[monthNumber(1990, 12), p(2, 'A')],
				[monthNumber(1991, 2), p(3, 'B')]
			]),
			() => 0,
			() => 0
		);
		expect(s).toEqual({
			start: '1990-11',
			values: [1, 2, null, 3],
			segments: [
				[0, 1, 0, 'A'],
				[3, 3, 0, 'B']
			]
		});
	});
});
