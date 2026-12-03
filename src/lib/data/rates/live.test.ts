import { describe, expect, it, vi } from 'vitest';
import type { RateSnapshot } from '#lib/domain/types.js';
import { loadLiveRates } from './live.js';
import { FAWAZAHMED0_URLS, FRANKFURTER_URL } from './providers.js';

const now = Temporal.Instant.from('2026-11-29T12:00:00Z');

const frankfurterBody = [
	{ date: '2026-11-28', base: 'USD', quote: 'EUR', rate: 0.9 },
	{ date: '2026-11-28', base: 'USD', quote: 'GBP', rate: 0.75 }
];
const fawazBody = {
	date: '2026-11-29',
	usd: { eur: 0.91, gbp: 0.76, kpw: 900, syp: 13006, lbp: 90400 }
};

type Routes = Record<string, unknown | Error>;

function mockFetch(routes: Routes) {
	return vi.fn(async (url: string | URL | Request) => {
		const body = routes[String(url)];
		if (body === undefined || body instanceof Error) throw body ?? new Error(`unrouted ${url}`);
		return new Response(JSON.stringify(body), { status: 200 });
	}) as unknown as typeof fetch & ReturnType<typeof vi.fn>;
}

const fallback: RateSnapshot = {
	date: '2026-11-20',
	generatedAt: '2026-11-20T00:00:00Z',
	base: 'USD',
	rates: { KPW: { perUsd: 899, date: '2026-11-20', source: 'fawazahmed0', tier: 'B' } },
	sources: [{ id: 'fawazahmed0', name: 'fawazahmed0/exchange-api', url: '' }]
};

describe('loadLiveRates', () => {
	it('uses Frankfurter alone when it covers everything', async () => {
		const fetch = mockFetch({ [FRANKFURTER_URL]: frankfurterBody });
		const r = await loadLiveRates(fetch, { wanted: new Set(['USD', 'EUR', 'GBP']), now });
		expect(fetch).toHaveBeenCalledTimes(1);
		expect(r.snapshot.rates.EUR).toMatchObject({ perUsd: 0.9, source: 'frankfurter', tier: 'A' });
		expect(r.snapshot.rates.USD?.perUsd).toBe(1);
		expect(r.stale).toEqual([]);
		expect(r.missing).toEqual([]);
	});

	it('fills gaps from fawazahmed0 at tier B (D for official-only rates) without overriding Frankfurter', async () => {
		const fetch = mockFetch({
			[FRANKFURTER_URL]: frankfurterBody,
			[FAWAZAHMED0_URLS[0]]: fawazBody
		});
		const r = await loadLiveRates(fetch, { wanted: new Set(['EUR', 'KPW', 'LBP', 'SYP']), now });
		expect(r.snapshot.rates.LBP).toMatchObject({ perUsd: 90_400, tier: 'B' });
		// Quoted in the pound of before 2026, 100 to the new one.
		expect(r.snapshot.rates.SYP?.perUsd).toBeCloseTo(130.06, 6);
		expect(r.snapshot.rates.EUR?.source).toBe('frankfurter');
		expect(r.snapshot.rates.KPW).toMatchObject({ perUsd: 900, source: 'fawazahmed0', tier: 'D' });
		expect(r.snapshot.rates.KPW!.note).toContain('official rate');
	});

	it('falls back to the fawazahmed0 mirror when Frankfurter and jsDelivr fail', async () => {
		const fetch = mockFetch({
			[FRANKFURTER_URL]: new Error('down'),
			[FAWAZAHMED0_URLS[0]]: new Error('down'),
			[FAWAZAHMED0_URLS[1]]: fawazBody
		});
		const r = await loadLiveRates(fetch, { wanted: new Set(['EUR']), now });
		expect(r.snapshot.rates.EUR).toMatchObject({ perUsd: 0.91, source: 'fawazahmed0' });
	});

	it('serves currencies no live provider has from the bundled snapshot, marked stale', async () => {
		const fetch = mockFetch({
			[FRANKFURTER_URL]: frankfurterBody,
			[FAWAZAHMED0_URLS[0]]: new Error('down'),
			[FAWAZAHMED0_URLS[1]]: new Error('down')
		});
		const r = await loadLiveRates(fetch, {
			wanted: new Set(['EUR', 'KPW', 'XYZ']),
			fallback,
			now
		});
		expect(r.snapshot.rates.KPW).toEqual(fallback.rates.KPW);
		expect(r.snapshot.sources.map((s) => s.id)).toContain('fawazahmed0');
		expect(r.stale).toEqual(['KPW']);
		expect(r.missing).toEqual(['XYZ']);
	});

	it('throws when every live provider fails', async () => {
		const fetch = mockFetch({});
		await expect(loadLiveRates(fetch, { wanted: new Set(['EUR']), now })).rejects.toThrow(
			'All live rate providers failed'
		);
	});
});
