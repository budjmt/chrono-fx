import { describe, expect, it, vi } from 'vitest';
import type { CurrentRate, RateSnapshot } from '#lib/domain/types.js';
import { addMonthly } from '../../../../scripts/rates/monthly.js';
import { fewsRate, fewsUrl } from './fews.js';
import { FEWS } from './monthly-market.js';

const today = '2026-12-24';
const official: CurrentRate = {
	...{ perUsd: 570.96, date: '2026-12-23', source: 'frankfurter', tier: 'D' }
};
const row = (period_date: string, value: unknown, more = {}) => ({
	...{ from_currency: 'USD', to_currency: 'SOS', period_date, value },
	...{ source_document: 'FSNAU/FEWS NET, Somalia, Exchange rate', data_usage_policy: 'Public' },
	...more
});
const body = {
	results: [
		row('2026-09-30', 31_250),
		row('2026-10-31', 31_250),
		row('2026-10-31', 10_900, { to_currency: 'SLS' })
	]
};

describe('the Somali shilling’s market rate (R-008)', () => {
	it('takes the newest month at C, with the month in the note', () => {
		expect(fewsRate(body, today, official)).toEqual({
			perUsd: 31_250,
			date: '2026-10-31',
			source: FEWS.id,
			tier: 'C',
			note: 'What a dollar cost on Somalia’s markets in October 2026, from the monthly survey by FSNAU and FEWS NET. The official rate was 571 on 2026-12-23.'
		});
	});

	for (const [why, b] of [
		['another shape', { detail: 'x' }],
		['no rows', { results: [] }],
		['a missing value', { results: [row('2026-10-31', null)] }],
		['rows no longer public', { results: [row('2026-10-31', 31_250, { data_usage_policy: 'x' })] }],
		['an implausible value', { results: [row('2026-10-31', 312)] }],
		['a value in cents', { results: [row('2026-10-31', 3_125_000)] }],
		['an old value', { results: [row('2026-08-31', 35_000)] }]
	] as const)
		it(`refuses ${why}`, () => expect(() => fewsRate(b, today, official)).toThrow());

	it('is bundled and credited, or falls back to the official rate', async () => {
		const snapshot = (): RateSnapshot => ({
			...{ date: today, generatedAt: '', base: 'USD' as const },
			...{ rates: { SOS: official }, sources: [] }
		});
		const up = vi.fn(async (url: string | URL | Request) =>
			String(url) === fewsUrl('2026-07-17')
				? Response.json(body)
				: new Response('', { status: 503 })
		) as unknown as typeof fetch;
		const s = snapshot();
		await addMonthly(up, s, undefined, today);
		expect(s.rates.SOS!.perUsd).toBe(31_250);
		expect(s.sources).toEqual([FEWS]);
		const down = snapshot();
		await addMonthly(
			(async () => new Response('', { status: 503 })) as unknown as typeof fetch,
			down,
			undefined,
			today
		);
		expect(down).toEqual(snapshot());
	});
});
