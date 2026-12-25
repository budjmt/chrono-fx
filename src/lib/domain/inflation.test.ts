import { describe, expect, it } from 'vitest';
import { history } from '#lib/test/fixtures.js';
import type { History, Monthly, Period } from './types.js';
import { dailyOf, latestYear, pricePeriod, priceRatio } from './inflation.js';

const withGap = (gap: number): History => {
	const values = [100, ...Array(gap).fill(null), 200];
	return {
		...history,
		cpi: {
			XX: {
				start: 2000,
				values,
				segments: [
					[2000, 2000, 1, 'A'],
					[2001 + gap, 2001 + gap, 1, 'A']
				]
			}
		}
	};
};

describe('priceRatio', () => {
	it('is the ratio of index values', () => {
		const r = priceRatio(history, 'US', { year: 1970 }, { year: 2020 });
		expect(r.ok && r.factor).toBeCloseTo(5);
		expect(r.ok && r.tier).toBe('A');
		expect(r.ok && r.sources).toEqual(['test-cpi']);
	});

	it('deflates when going back in time', () => {
		const r = priceRatio(history, 'US', { year: 2020 }, { year: 1970 });
		expect(r.ok && r.factor).toBeCloseTo(0.2);
	});

	it('interpolates an endpoint inside a short gap and flags it tier D', () => {
		const r = priceRatio(withGap(3), 'XX', { year: 2000 }, { year: 2002 });
		expect(r.ok && r.interpolated).toEqual([2002]);
		expect(r.ok && r.tier).toBe('D');
		// log-linear: 100 → 200 over 4 years, so year 2 is 100·2^(2/4)
		expect(r.ok && r.factor).toBeCloseTo(Math.SQRT2);
	});

	it('refuses gaps longer than five years', () => {
		const r = priceRatio(withGap(6), 'XX', { year: 2000 }, { year: 2007 });
		expect(r.ok).toBe(false);
		expect(!r.ok && r.missing).toEqual([2001, 2002, 2003, 2004, 2005, 2006]);
	});

	it('never bridges a gap that ends at a break', () => {
		const h = withGap(2);
		h.cpi.XX!.breaks = [2003];
		const across = priceRatio(h, 'XX', { year: 2000 }, { year: 2003 });
		expect(across.ok).toBe(false);
		expect(!across.ok && across.missing).toEqual([2001, 2002]);
		// Neither side of the break can interpolate into the gap either.
		expect(priceRatio(h, 'XX', { year: 2000 }, { year: 2001 }).ok).toBe(false);
		expect(priceRatio(h, 'XX', { year: 2002 }, { year: 2003 }).ok).toBe(false);
		// Without the break the same gap is bridged.
		expect(priceRatio(withGap(2), 'XX', { year: 2000 }, { year: 2003 }).ok).toBe(true);
	});

	it('never crosses a break at the later end, with no gap before it (R-065)', () => {
		const h = withGap(0);
		h.cpi.XX!.breaks = [2001];
		for (const [x, y] of [
			[2000, 2001],
			[2001, 2000]
		] as const)
			expect(priceRatio(h, 'XX', { year: x }, { year: y })).toEqual({ ok: false, missing: [2001] });
		// The break year itself starts the new base, so it compares with what follows.
		const later = withGap(0);
		later.cpi.XX!.breaks = [2000];
		expect(priceRatio(later, 'XX', { year: 2000 }, { year: 2001 }).ok).toBe(true);
	});

	it('does not interpolate a year inside a hyperinflation, but compares the years either side', () => {
		const h = withGap(1);
		const s = h.cpi.XX!;
		s.values[s.values.length - 1] = s.values[0]! * 1e9;
		expect(priceRatio(h, 'XX', { year: 2000 }, { year: 2002 })).toMatchObject({ ok: true });
		expect(priceRatio(h, 'XX', { year: 2000 }, { year: 2001 })).toMatchObject({
			ok: false,
			missing: [2001]
		});
	});

	it('reports a missing economy', () => {
		expect(priceRatio(history, 'ZZ', { year: 1990 }, { year: 2000 }).ok).toBe(false);
	});
});

describe('latestYear', () => {
	it('is the last year with data', () => {
		expect(latestYear(history, 'US')).toBe(2025);
	});
});

describe('days of two currencies in one economy', () => {
	// One currency's days end with the year; the next one's start in January. A thousand old to a new.
	const seg = (to: number): Monthly['cpi'][string]['segments'] => [[0, to, 0, 'D']];
	const monthly: Monthly = {
		version: 'test',
		generatedAt: '',
		sources: [{ id: 'test-cpi', name: 'Test', url: 'https://example.org' }],
		notes: [],
		cpi: { XX: { start: '1999-12', values: [100, 1000], segments: seg(1) } },
		fx: {
			OLD: { start: '1999-12', values: [50], segments: seg(0) },
			NEW: { start: '2000-01', values: [0.5], segments: seg(0) }
		},
		days: {
			OLD: { economy: 'XX', start: '1999-12-30', values: [80], segments: seg(0) },
			NEW: { economy: 'XX', start: '2000-01-03', values: [0.2, null, 1], segments: seg(2) }
		}
	};
	const h: History = {
		...history,
		cpi: { XX: { start: 1999, values: [50, 500], segments: [[1999, 2000, 1, 'A']] } }
	};
	const december: Period = { year: 1999, month: 12, day: 30 };
	const january: Period = { year: 2000, month: 1, day: 5 };

	it('are each read from the currency quoted that day', () => {
		expect(dailyOf(monthly, 'XX', december)?.[0]).toBe('OLD');
		expect(dailyOf(monthly, 'XX', january)?.[0]).toBe('NEW');
		expect(dailyOf(monthly, 'XX', { ...january, day: 4 })).toBeUndefined();
	});

	it('move the month’s prices by that currency’s dollar', () => {
		expect(pricePeriod(monthly, 'XX', january)).toEqual(january);
		// 100 × 80 / 50 in December; 1,000 × 1 / 0.5 in January.
		const r = priceRatio(h, 'XX', december, january, monthly);
		expect(r.ok && r.factor).toBeCloseTo(2000 / 160);
	});

	it('leave a day without a quotation at its month', () => {
		expect(pricePeriod(monthly, 'XX', { ...january, day: 4 })).toEqual({ year: 2000, month: 1 });
	});
});
