import { describe, expect, it } from 'vitest';
import type { CurrentRate, RateSnapshot } from '#lib/domain/types.js';
import { loadLiveRates } from './live.js';
import { mergeRates } from './merge.js';
import { fromPrb, isFreshPrb, PRB, PRB_CURRENCY, prbRate, prbUrl, previousPrb } from './prb.js';

const today = '2026-12-25';
const csv = [
	'25.12.2026,"\ufffd\ufffd \ufffd",USD,1,16.1000,840',
	'25.12.2026,\ufffd,EUR,1,17.2109,978',
	'25.12.2026,"\ufffd \ufffd",RUB,1,0.1927,643'
].join('\n');
const rate: CurrentRate = { perUsd: 16.1, date: today, source: PRB.id, tier: 'A' };

describe('the Transnistrian Republican Bank’s rate (R-162)', () => {
	it('reads the dollar’s line, for the units it is quoted in', () => {
		expect(prbRate(csv, today)).toEqual({ perUsd: 16.1, date: today });
		expect(prbRate('24.12.2026,x,USD,10,161.0000,840\r\n', today)).toEqual({
			perUsd: 16.1,
			date: '2026-12-24'
		});
	});

	for (const [why, body] of [
		['a page in place of the table', '<!DOCTYPE html>'],
		['a table without the dollar', csv.split('\n').slice(1).join('\n')],
		['a rate of nothing', '25.12.2026,x,USD,1,0.0000,840'],
		['a rate dated after today', '26.12.2026,x,USD,1,16.1000,840'],
		['a rate over 30 days old', '24.11.2026,x,USD,1,16.1000,840']
	] as const)
		it(`refuses ${why}`, () => expect(() => prbRate(body, today)).toThrow());

	it('asks for today’s table and gives an official rate', async () => {
		const p = await fromPrb(
			(async (url: string | URL | Request) =>
				String(url) === prbUrl(today)
					? new Response(csv)
					: new Response('', { status: 404 })) as typeof fetch,
			today
		);
		const { snapshot } = mergeRates({
			wanted: new Set(['USD', PRB_CURRENCY]),
			providers: [p],
			today,
			now: ''
		});
		expect(snapshot.rates[PRB_CURRENCY]).toEqual(rate);
		expect(snapshot.sources.map((s) => s.id)).toContain(PRB.id);
	});

	it('keeps the last snapshot’s rate while it is recent', () => {
		expect(previousPrb(rate, '2027-01-24')?.rates.get(PRB_CURRENCY)?.date).toBe(today);
		expect(previousPrb(rate, '2027-01-25')).toBeUndefined();
		expect(isFreshPrb({ ...rate, source: 'frankfurter' }, today)).toBe(false);
	});

	it('is taken from the bundle without a second provider being asked for it', async () => {
		const asked: string[] = [];
		const fallback: RateSnapshot = {
			...{ date: today, generatedAt: '', base: 'USD' as const },
			...{ rates: { [PRB_CURRENCY]: rate }, sources: [PRB] }
		};
		const live = (now: string) =>
			loadLiveRates(
				(async (url: string | URL | Request) => {
					asked.push(String(url));
					return Response.json([{ date: today, base: 'USD', quote: 'EUR', rate: 0.9 }]);
				}) as typeof fetch,
				{
					wanted: new Set(['USD', 'EUR', PRB_CURRENCY]),
					fallback,
					now: Temporal.Instant.from(now)
				}
			);
		const { snapshot, stale, missing } = await live('2026-12-26T12:00:00Z');
		expect(asked).toHaveLength(1);
		expect(snapshot.rates[PRB_CURRENCY]).toEqual(rate);
		expect(snapshot.sources.map((s) => s.id)).toContain(PRB.id);
		expect([stale, missing]).toEqual([[], []]);
		expect((await live('2027-03-01T12:00:00Z')).stale).toEqual([PRB_CURRENCY]);
	});
});
