import { describe, expect, it } from 'vitest';
import { CURRENCY_EVENTS } from './currency-events.js';

const find = (currency: string, date: string) =>
	CURRENCY_EVENTS.find((e) => e.currency === currency && e.date === date);

describe('currency events (R-100)', () => {
	it('pins a few, with their rates and tiers', () => {
		expect(find('GBP', '1949-09-19')).toMatchObject({
			kind: 'devaluation',
			against: 'USD',
			tier: 'B'
		});
		expect(1 / find('GBP', '1949-09-19')!.rate!).toBeCloseTo(2.8, 10);
		expect(find('HKD', '1983-10-17')).toMatchObject({ kind: 'peg', rate: 7.8, against: 'USD' });
		expect(find('CHF', '2011-09-06')).toMatchObject({ kind: 'floor', rate: 1.2, against: 'EUR' });
		expect(find('XAF', '1994-01-12')).toMatchObject({ rate: 100, against: 'FRF' });
		expect(find('USD', '1971-08-15')).toMatchObject({ kind: 'inconvertible' });
	});

	it('are in date order, each once, each quoted from a source', () => {
		const dates = CURRENCY_EVENTS.map((e) => e.date);
		expect(dates).toEqual([...dates].sort());
		const keys = CURRENCY_EVENTS.map((e) => `${e.currency} ${e.date} ${e.kind}`);
		expect(new Set(keys).size).toBe(keys.length);
		for (const e of CURRENCY_EVENTS)
			expect(e.citation && e.url, `${e.currency} ${e.date}`).toBeTruthy();
	});
});
