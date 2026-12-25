import { describe, expect, it } from 'vitest';
import type { CurrentRate, RateSnapshot } from '#lib/domain/types.js';
import { loadLiveRates } from './live.js';
import { FEWS } from './monthly-market.js';
import { addSomaliland, SOMALILAND_RATE, SOMALILAND_RATE_SOURCE } from './somaliland.js';

const empty = (): RateSnapshot => ({
	date: '2026-12-25',
	generatedAt: '',
	base: 'USD',
	rates: {},
	sources: []
});

describe('the Somaliland shilling’s current rate (R-165)', () => {
	it('is put into the snapshot once, with its own date and source', () => {
		const s = empty();
		expect(addSomaliland(s, '2026-12-25')).toBeUndefined();
		addSomaliland(s, '2026-12-25');
		expect(s.rates['X-SOH']).toMatchObject({ perUsd: 11_050, date: '2026-08-06', tier: 'C' });
		expect(s.sources).toEqual([SOMALILAND_RATE_SOURCE]);
	});

	it('warns the build when it is old', () => {
		expect(addSomaliland(empty(), '2027-03-01')).toMatch(/207 days old/);
	});

	it('is kept beside live rates, and not called stale', async () => {
		const fallback = empty();
		addSomaliland(fallback, '2026-12-25');
		const live = await loadLiveRates(
			(async () =>
				new Response(
					JSON.stringify([{ date: '2026-12-25', base: 'USD', quote: 'EUR', rate: 0.9 }])
				)) as typeof fetch,
			{
				wanted: new Set(['USD', 'EUR', 'X-SOH']),
				fallback,
				now: Temporal.Instant.from('2026-12-25T12:00:00Z')
			}
		);
		expect(live.snapshot.rates['X-SOH']).toEqual(SOMALILAND_RATE);
		expect(live.snapshot.sources).toContainEqual(SOMALILAND_RATE_SOURCE);
		expect(live.stale).toEqual([]);
		expect(live.missing).toEqual([]);
	});

	it('gives way to the market’s monthly rate for 100 days, then comes back', async () => {
		const market: CurrentRate = { perUsd: 10_900, date: '2026-10-31', source: FEWS.id, tier: 'C' };
		const fallback: RateSnapshot = {
			...empty(),
			rates: { 'X-SOH': market },
			market: { 'X-SOH': market },
			sources: [FEWS]
		};
		const on = async (day: string) =>
			(
				await loadLiveRates(
					(async () =>
						Response.json([{ date: day, base: 'USD', quote: 'EUR', rate: 0.9 }])) as typeof fetch,
					{
						wanted: new Set(['USD', 'EUR', 'X-SOH']),
						fallback,
						now: Temporal.Instant.from(`${day}T12:00:00Z`)
					}
				)
			).snapshot;
		const fresh = await on('2027-02-08');
		expect(fresh.rates['X-SOH']).toEqual(market);
		expect(fresh.sources).toContainEqual(FEWS);
		const old = await on('2027-02-09');
		expect(old.rates['X-SOH']).toEqual(SOMALILAND_RATE);
		expect(old.sources).toContainEqual(SOMALILAND_RATE_SOURCE);
	});
});
