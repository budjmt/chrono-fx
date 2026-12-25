import { describe, expect, it, vi } from 'vitest';
import type { RateSnapshot } from '#lib/domain/types.js';
import { loadLiveRates, type LiveRatesResult } from './live.js';
import { FAWAZAHMED0_URLS, FRANKFURTER_URL, RATE_SUDAN, RATE_SUDAN_URL } from './providers.js';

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

	describe('the Sudanese pound (R-008)', () => {
		const official = { date: '2026-11-29', usd: { sdg: 600.39 } };
		const sudan = (date: string, buy: unknown, sell: unknown) => ({
			rates: { parallel: { USD: { date, buy, sell }, EUR: { date, buy: 1, sell: 2 } } }
		});
		const routes = (body: unknown): Routes => ({
			[FRANKFURTER_URL]: frankfurterBody,
			[FAWAZAHMED0_URLS[0]]: official,
			[RATE_SUDAN_URL]: body
		});
		const bundled: RateSnapshot = {
			...fallback,
			rates: {
				SDG: {
					perUsd: 11000,
					date: '2026-11-27',
					source: RATE_SUDAN.id,
					tier: 'C',
					note: 'n'
				}
			},
			sources: [RATE_SUDAN]
		};

		it('takes the parallel midpoint at C over the official rate', async () => {
			const fetch = mockFetch(routes(sudan('2026-11-28', 11551.19, 12071.7)));
			const r = await loadLiveRates(fetch, { wanted: new Set(['EUR', 'SDG']), now });
			expect(r.snapshot.rates.SDG).toMatchObject({
				source: RATE_SUDAN.id,
				tier: 'C',
				date: '2026-11-28'
			});
			expect(r.snapshot.rates.SDG!.perUsd).toBeCloseTo(11811.445, 6);
			expect(r.snapshot.rates.SDG!.note).toContain('parallel-market midpoint');
			expect(r.snapshot.sources.map((s) => s.id)).toContain(RATE_SUDAN.id);
			// Only SDG is taken from it.
			expect(r.snapshot.rates.EUR?.source).toBe('frankfurter');
		});

		for (const [why, body] of [
			['is down', new Error('down')],
			['is too old', sudan('2026-11-25', 11551.19, 12071.7)],
			['is dated in the future', sudan('2026-11-30', 11551.19, 12071.7)],
			['has crossed quotes', sudan('2026-11-28', 12071.7, 11551.19)],
			['lacks a quote', sudan('2026-11-28', 11551.19, undefined)],
			['has a bad date', sudan('28/11/2026', 11551.19, 12071.7)]
		] as const)
			it(`keeps the official rate at D when Rate Sudan ${why}`, async () => {
				const r = await loadLiveRates(mockFetch(routes(body)), {
					wanted: new Set(['EUR', 'SDG']),
					now
				});
				expect(r.snapshot.rates.SDG).toMatchObject({
					perUsd: 600.39,
					source: 'fawazahmed0',
					tier: 'D'
				});
			});

		it('prefers a recent bundled parallel rate to a live official one, marked stale', async () => {
			const r = await loadLiveRates(mockFetch(routes(new Error('down'))), {
				wanted: new Set(['EUR', 'SDG']),
				fallback: bundled,
				now
			});
			expect(r.snapshot.rates.SDG).toEqual(bundled.rates.SDG);
			expect(r.stale).toEqual(['SDG']);
			expect(r.snapshot.sources.map((s) => s.id)).toContain(RATE_SUDAN.id);
		});

		it('ignores an old bundled parallel rate', async () => {
			const old = { ...bundled, rates: { SDG: { ...bundled.rates.SDG!, date: '2026-11-20' } } };
			const r = await loadLiveRates(mockFetch(routes(new Error('down'))), {
				wanted: new Set(['EUR', 'SDG']),
				fallback: old,
				now
			});
			expect(r.snapshot.rates.SDG).toMatchObject({ perUsd: 600.39, tier: 'D' });
			expect(r.stale).toEqual([]);
		});

		it('doesn’t ask Rate Sudan when SDG isn’t wanted', async () => {
			const fetch = mockFetch({ [FRANKFURTER_URL]: frankfurterBody });
			await loadLiveRates(fetch, { wanted: new Set(['EUR']), now });
			expect(fetch).toHaveBeenCalledTimes(1);
		});
	});

	describe('as the providers answer', () => {
		/** Providers that answer when told to. */
		function answers() {
			const waiting = new Map<string, (body: unknown) => void>();
			const fetch = ((url: string | URL | Request) =>
				new Promise<Response>((ok, fail) =>
					waiting.set(String(url), (body) =>
						body instanceof Error ? fail(body) : ok(new Response(JSON.stringify(body)))
					)
				)) as typeof globalThis.fetch;
			const answer = async (url: string, body: unknown) => {
				await vi.waitFor(() => expect(waiting.has(url)).toBe(true));
				waiting.get(url)!(body);
				await new Promise((r) => setTimeout(r, 0));
			};
			return { fetch, answer };
		}
		const rate = (perUsd: number, source: string) =>
			({ perUsd, date: '2026-11-27', source, tier: 'C' }) as const;
		const shown = {
			snapshot: {
				...fallback,
				rates: { EUR: rate(0.8, 'x'), LBP: rate(80_000, 'x'), SDG: rate(11_000, RATE_SUDAN.id) },
				sources: [{ id: 'x', name: 'x', url: '' }, RATE_SUDAN]
			} satisfies RateSnapshot,
			stale: new Set(['LBP'])
		};
		const parallel = {
			rates: { parallel: { USD: { date: '2026-11-28', buy: 11_900, sell: 12_100 } } }
		};
		const start = (wanted: string[]) => {
			const { fetch, answer } = answers();
			const seen: [LiveRatesResult, boolean][] = [];
			const done = loadLiveRates(fetch, {
				wanted: new Set(wanted),
				fallback,
				shown,
				now,
				onArrival: (...a) => seen.push(a)
			});
			return { answer, seen, done };
		};

		it('shows the main rates while Rate Sudan is awaited, and not Sudan’s official one', async () => {
			const { answer, seen, done } = start(['EUR', 'SDG']);
			await answer(FRANKFURTER_URL, [
				...frankfurterBody,
				{ date: '2026-11-28', base: 'USD', quote: 'SDG', rate: 600 }
			]);
			expect(seen).toHaveLength(1);
			const [soFar, main] = seen[0]!;
			expect(main).toBe(true);
			expect(soFar.snapshot.date).toBe('2026-11-29');
			expect(soFar.snapshot.rates.EUR?.perUsd).toBe(0.9);
			expect(soFar.snapshot.rates.SDG).toEqual(shown.snapshot.rates.SDG);
			expect(soFar.snapshot.sources.map((s) => s.id)).toContain(RATE_SUDAN.id);
			await answer(RATE_SUDAN_URL, parallel);
			expect((await done).snapshot.rates.SDG?.perUsd).toBe(12_000);
		});

		it('shows Frankfurter’s while the currencies it lacks are awaited', async () => {
			const { answer, seen, done } = start(['EUR', 'LBP']);
			await answer(FRANKFURTER_URL, frankfurterBody);
			expect(seen).toHaveLength(1);
			expect(seen[0]![0].snapshot.rates).toMatchObject({
				EUR: { perUsd: 0.9 },
				LBP: { perUsd: 80_000 }
			});
			expect(seen[0]![0].stale).toEqual(['LBP']);
			await answer(FAWAZAHMED0_URLS[0], fawazBody);
			const r = await done;
			expect(r.snapshot.rates.LBP?.perUsd).toBe(90_400);
			expect(r.stale).toEqual([]);
		});

		it('shows Sudan’s alone, before the others or after they fail, still dated as before', async () => {
			for (const first of [true, false]) {
				const { answer, seen, done } = start(['EUR', 'SDG']);
				const failed = expect(done).rejects.toThrow('All live rate providers failed');
				if (first) await answer(RATE_SUDAN_URL, parallel);
				for (const url of [FRANKFURTER_URL, ...FAWAZAHMED0_URLS])
					await answer(url, new Error('down'));
				await failed;
				if (!first) await answer(RATE_SUDAN_URL, parallel);
				expect(seen).toHaveLength(1);
				const [soFar, main] = seen[0]!;
				expect(main).toBe(false);
				expect(soFar.snapshot.date).toBe(shown.snapshot.date);
				expect(soFar.snapshot.rates).toMatchObject({
					EUR: { perUsd: 0.8 },
					SDG: { perUsd: 12_000 }
				});
			}
		});
	});
});
