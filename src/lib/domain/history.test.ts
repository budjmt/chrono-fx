import { describe, expect, it } from 'vitest';
import { history } from '#lib/test/fixtures.js';
import { anchorAt, hubAt, pointAt, seriesRange } from './history.js';
import { priceRatio } from './inflation.js';
import type { AnnualSeries, History } from './types.js';

/** Yearly values from 1500, with points before them: c. 100 BCE, c. 150 CE, 1300 and 1400. */
const sparse: AnnualSeries = {
	start: 1500,
	values: [100, 110],
	segments: [[1500, 1501, 0, 'C']],
	anchors: [
		{ year: -99, span: 0, value: 1, tier: 'D', source: 0 },
		{ year: 150, span: 25, value: 2, low: 1, high: 4, tier: 'D', source: 0 },
		{ year: 1300, span: 0, value: 40, tier: 'C', source: 0 },
		{ year: 1400, span: 10, value: 80, low: 60, high: 100, tier: 'C', source: 0 }
	],
	reach: 150
};

describe('series anchors (sparse data)', () => {
	it('give a point’s value through its span, with its range', () => {
		expect(anchorAt(sparse, 150)).toMatchObject({ value: 2, tier: 'D', low: 1, high: 4 });
		expect(anchorAt(sparse, 125)).toMatchObject({ value: 2 });
		expect(anchorAt(sparse, 175)).toMatchObject({ value: 2 });
		expect(pointAt(sparse, 1405)).toMatchObject({ value: 80, tier: 'C' });
	});

	it('give the same answer when asked again, and each series its own', () => {
		for (const year of [150, 1345, 0]) expect(anchorAt(sparse, year)).toBe(anchorAt(sparse, year));
		const other = { ...sparse, anchors: [{ ...sparse.anchors![1]!, value: 3 }] };
		expect(anchorAt(other, 150)).toMatchObject({ value: 3 });
		expect(anchorAt(sparse, 150)).toMatchObject({ value: 2 });
	});

	it('join two points within reach, geometrically, rated E', () => {
		// 1300 (40) and the edge of 1400's span, 1390 (80): halfway in log terms at 1345.
		const p = anchorAt(sparse, 1345)!;
		expect(p.tier).toBe('E');
		expect(p.value).toBeCloseTo(40 * Math.SQRT2);
		expect(p.low).toBeUndefined(); // 1300 gives no range, so the stretch has none
	});

	it('invent nothing between points further apart than reach', () => {
		expect(anchorAt(sparse, 0)).toBeUndefined(); // 100 BCE to 125 CE: 224 years
		expect(anchorAt(sparse, 700)).toBeUndefined(); // 175 to 1300
		expect(anchorAt(sparse, -500)).toBeUndefined(); // before the first
		expect(anchorAt({ ...sparse, reach: undefined }, 1345)).toBeUndefined();
	});

	it('fill a year the yearly values leave empty, only where a point’s span covers it', () => {
		const holed: AnnualSeries = {
			start: 1500,
			values: [100, null, 120, null, 140],
			segments: [[1500, 1504, 0, 'B']],
			anchors: [
				{ year: 1480, span: 21, value: 5, tier: 'C', source: 0 },
				{ year: 1510, span: 0, value: 9, tier: 'C', source: 0 }
			],
			reach: 150,
			hub: 'XAG'
		};
		expect(pointAt(holed, 1500)).toMatchObject({ value: 100, tier: 'B' });
		expect(hubAt(holed, 1500)).toBe('USD');
		expect(pointAt(holed, 1501)).toMatchObject({ value: 5, tier: 'C' });
		expect(hubAt(holed, 1501)).toBe('XAG');
		// 1503: no point covers it, and none is estimated between 1480's span and 1510.
		expect(pointAt(holed, 1503)).toBeUndefined();
		expect(hubAt(holed, 1503)).toBe('USD');
	});

	it('keep a point’s own hub, and never join points in different hubs', () => {
		const mixed: AnnualSeries = {
			...sparse,
			hub: 'XAG',
			anchors: [
				{ year: 1300, span: 0, value: 40, tier: 'C', source: 0 },
				{ year: 1400, span: 10, value: 2, tier: 'C', source: 0, hub: 'X-XRS' }
			]
		};
		expect(hubAt(mixed, 1300)).toBe('XAG');
		expect(hubAt(mixed, 1400)).toBe('X-XRS');
		expect(anchorAt(mixed, 1345)).toBeUndefined();
		expect(hubAt(mixed, 1345)).toBe('XAG'); // no value: the series' hub
		expect(hubAt(mixed, 1500)).toBe('USD'); // yearly values are per dollar
		expect(hubAt(sparse, 1300)).toBe('USD'); // no hub at all
	});

	it('leave the yearly values as they were', () => {
		expect(pointAt(sparse, 1501)).toMatchObject({ value: 110, tier: 'C' });
		expect(pointAt(sparse, 1450)).toBeUndefined(); // between the last point and the values
	});

	it('count in the series’ range', () => {
		expect(seriesRange(sparse)).toEqual([-99, 1501]);
		expect(seriesRange({ start: 0, values: [], segments: [], anchors: sparse.anchors })).toEqual([
			-99, 1410
		]);
	});

	it('carry their rating into a price ratio, E across a stretch between points', () => {
		const h: History = { ...history, cpi: { XX: sparse } };
		const within = priceRatio(h, 'XX', { year: 1300 }, { year: 1400 });
		expect(within.ok && within.factor).toBeCloseTo(2);
		expect(within.ok && within.tier).toBe('E'); // passes through 1301–1389, joined
		const point = priceRatio(h, 'XX', { year: 1395 }, { year: 1405 });
		expect(point.ok && [point.factor, point.tier]).toEqual([1, 'C']);
		const far = priceRatio(h, 'XX', { year: 150 }, { year: 1300 });
		expect(far.ok).toBe(false);
	});
});
