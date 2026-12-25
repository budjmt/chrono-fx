import { describe, expect, it, vi } from 'vitest';
import type { CurrentRate, RateSnapshot } from '#lib/domain/types.js';
import { addMonthly } from '../../../../scripts/rates/monthly.js';
import { loadLiveRates } from './live.js';
import { isFreshMonthly, latestMonthly, WFP } from './monthly-market.js';
import { FRANKFURTER_URL, RATE_SUDAN, RATE_SUDAN_URL } from './providers.js';
import { splitCsvLine, WFP_COUNTRIES, wfpLookupUrl, wfpRate } from './wfp.js';

const HEAD =
	'date,admin1,admin2,market,market_id,latitude,longitude,category,commodity,commodity_id,unit,priceflag,pricetype,currency,price,usdprice';
const row = (date: string, admin1: string, market: string, cur: string, price: string | number) =>
	`${date},${admin1},"Al Mualla, x",${market},1,1,1,non-food,Exchange rate (unofficial),473,USD/LCU,actual,Retail,${cur},${price},1`;
const csv = (...rows: string[]) => [HEAD, ...rows].join('\n') + '\n';

const today = '2026-12-24';
const country = (c: string) => WFP_COUNTRIES.find((x) => x.currency === c)!;
const official = (perUsd: number): CurrentRate => ({
	perUsd,
	date: '2026-12-23',
	source: 'frankfurter',
	tier: 'D'
});

const yemen = csv(
	row('2024-05-15', 'Amanat Al Asimah', "Sana'a City", 'YER', 530.12),
	row('2026-09-15', 'Aden', 'Aden City', 'YER', 1560.33),
	row('2026-10-15', 'Aden', 'Aden City', 'YER', 1562.75),
	row('2026-10-15', 'Marib', 'Marib', 'YER', 1553)
);

describe('the World Food Programme’s market rates (R-008)', () => {
	it('reads quoted fields', () => {
		expect(splitCsvLine('a,"b, ""c""",,d')).toEqual(['a', 'b, "c"', '', 'd']);
	});

	it('takes Aden’s newest figure for Yemen, at C, with its month in the note', () => {
		const r = wfpRate(yemen, country('YER'), today, official(236.47));
		expect(r).toMatchObject({ perUsd: 1562.75, date: '2026-10-15', source: WFP.id, tier: 'C' });
		expect(r.note).toBe(
			'What a dollar cost on the market in Aden in October 2026, from the World Food Programme’s monthly survey. In Sana’a, where older notes are used, it cost 530 when last recorded, in May 2024. The official rate was 236 on 2026-12-23.'
		);
	});

	it('takes the median of South Sudan’s markets', () => {
		const r = wfpRate(
			csv(
				row('2026-11-15', 'Lakes', 'a', 'SSP', 6200),
				row('2026-11-15', 'Lakes', 'b', 'SSP', 7900),
				row('2026-11-15', 'Lakes', 'c', 'SSP', 7750)
			),
			country('SSP'),
			today,
			official(6053)
		);
		expect(r.perUsd).toBe(7750);
		expect(r.note).toContain('the median of 3 markets');
	});

	it('counts 100 days from the figure’s own date', () => {
		const rows = [{ date: '2026-10-15', perUsd: 1500 }];
		expect(latestMonthly(rows, '2027-01-23', 236).perUsd).toBe(1500);
		expect(() => latestMonthly(rows, '2027-01-24', 236)).toThrow('last figure is of 2026-10-15');
		const rate = { ...official(1500), source: WFP.id, date: '2026-10-15' };
		expect(isFreshMonthly(rate, '2027-01-23')).toBe(true);
		expect(isFreshMonthly(rate, '2027-01-24')).toBe(false);
		expect(isFreshMonthly(rate, '2026-10-14')).toBe(false);
	});

	it('skips a figure dated after today', () => {
		const rows = [
			{ date: '2026-11-15', perUsd: 1500 },
			{ date: '2027-01-15', perUsd: 1600 }
		];
		expect(latestMonthly(rows, today, 236)).toMatchObject({ date: '2026-11-15', perUsd: 1500 });
	});

	for (const [why, body] of [
		['a file of another kind', '<html>Sign in</html>'],
		['no rows', csv()],
		['a line cut short', csv('2026-11-15,Aden,"x",Aden City,1,Exchange rate (unofficial)')],
		['another currency', csv(row('2026-11-15', 'Aden', 'Aden City', 'USD', 1562))],
		['an empty price', csv(row('2026-11-15', 'Aden', 'Aden City', 'YER', ''))],
		['a negative price', csv(row('2026-11-15', 'Aden', 'Aden City', 'YER', -5))],
		['a price of a dollar in dollars', csv(row('2026-11-15', 'Aden', 'Aden City', 'YER', 1))],
		['a price far over the official', csv(row('2026-11-15', 'Aden', 'Aden City', 'YER', 156_275))],
		[
			'a jump from the month before',
			csv(
				row('2026-10-15', 'Aden', 'Aden City', 'YER', 1500),
				row('2026-11-15', 'Aden', 'Aden City', 'YER', 4000)
			)
		]
	] as const)
		it(`refuses ${why}`, () => {
			expect(() => wfpRate(body, country('YER'), today, official(236.47))).toThrow();
		});

	const snapshot = (): RateSnapshot => ({
		date: today,
		generatedAt: `${today}T00:00:00Z`,
		base: 'USD',
		rates: {
			YER: official(236.47),
			SDG: { ...official(12_000), source: RATE_SUDAN.id, tier: 'C' }
		},
		sources: []
	});
	const FILE = 'https://data.humdata.org/dataset/x/wfp.csv';
	const hdx = (slug: string, body: string, license = 'cc-by-igo') =>
		vi.fn(async (url: string | URL | Request) => {
			if (String(url) === wfpLookupUrl(slug))
				return Response.json({
					result: { license_id: license, resources: [{ name: 'Yemen - Food Prices', url: FILE }] }
				});
			if (String(url) === FILE) return new Response(body);
			return new Response('', { status: 503 });
		}) as unknown as typeof fetch;

	it('bundles what it got and leaves the rest official', async () => {
		const s = snapshot();
		const problems = await addMonthly(hdx('yemen', yemen), s, undefined, today);
		expect(s.rates.YER!.perUsd).toBe(1562.75);
		expect(s.rates.SDG!.source).toBe(RATE_SUDAN.id);
		expect(s.sources).toEqual([WFP]);
		expect(problems.map((p) => p.slice(0, 3))).toEqual(['MWK', 'SSP', 'SDG', 'LYD']);
	});

	it('changes nothing when every download fails, or the licence has changed', async () => {
		for (const f of [hdx('none', ''), hdx('yemen', yemen, 'other')]) {
			const s = snapshot();
			expect(await addMonthly(f, s, undefined, today)).toHaveLength(5);
			expect(s).toEqual(snapshot());
		}
	});

	it('keeps the last snapshot’s figure while recent when the download fails', async () => {
		const market = { YER: { ...official(1550), source: WFP.id, date: '2026-09-15' } };
		const s = snapshot();
		await addMonthly(hdx('none', ''), s, { ...snapshot(), market }, '2026-12-24');
		expect(s.rates.YER!.perUsd).toBe(1550);
		const late = snapshot();
		await addMonthly(hdx('none', ''), late, { ...snapshot(), market }, '2026-12-25');
		expect(late.rates.YER!.perUsd).toBe(236.47);
	});
});

describe('monthly market rates in the browser', () => {
	const wfp = (perUsd: number, date: string): CurrentRate => ({
		...{ perUsd, date, source: WFP.id, tier: 'C', note: 'n' }
	});
	const fallback: RateSnapshot = {
		date: '2026-12-10',
		generatedAt: '2026-12-10T00:00:00Z',
		base: 'USD',
		rates: { YER: wfp(1562.75, '2026-10-15') },
		market: { YER: wfp(1562.75, '2026-10-15'), SDG: wfp(11_300, '2026-11-15') },
		sources: [WFP]
	};
	const wanted = new Set(['USD', 'YER', 'SDG', 'SSP', 'LYD']);
	const live = (now: string, sudan?: unknown) =>
		loadLiveRates(
			vi.fn(async (url: string | URL | Request) => {
				const q = (quote: string, rate: number) => ({ date: now, base: 'USD', quote, rate });
				if (String(url) === FRANKFURTER_URL)
					return Response.json([q('YER', 236), q('SDG', 600), q('SSP', 6053), q('LYD', 6.48)]);
				if (String(url) === RATE_SUDAN_URL && sudan) return Response.json(sudan);
				throw new Error('down');
			}) as unknown as typeof fetch,
			{ wanted, fallback, now: Temporal.Instant.from(`${now}T12:00:00Z`) }
		);

	it('puts a recent one before the live official rate, not marked stale', async () => {
		const r = await live('2026-12-24');
		expect(r.snapshot.rates.YER).toEqual(fallback.market!.YER);
		expect(r.snapshot.rates.SDG).toEqual(fallback.market!.SDG);
		expect(r.stale).toEqual([]);
		expect(r.snapshot.sources.filter((s) => s.id === WFP.id)).toHaveLength(1);
	});

	it('goes back to the official rate at D after 100 days', async () => {
		const r = await live('2027-01-24');
		expect(r.snapshot.rates.YER).toMatchObject({ perUsd: 236, tier: 'D' });
		expect(r.snapshot.rates.SDG!.source).toBe(WFP.id); // of November
		const later = await live('2027-03-01');
		expect(later.snapshot.rates.SDG).toMatchObject({ perUsd: 600, tier: 'D' });
		expect(later.snapshot.sources.map((s) => s.id)).not.toContain(WFP.id);
	});

	it('keeps Rate Sudan’s rate first', async () => {
		const r = await live('2026-12-24', {
			rates: { parallel: { USD: { date: '2026-12-23', buy: 11_900, sell: 12_100 } } }
		});
		expect(r.snapshot.rates.SDG).toMatchObject({ perUsd: 12_000, source: RATE_SUDAN.id });
	});

	it('rates the official rates of South Sudan D and Libya B, with their notes, when the survey has none', async () => {
		const r = await live('2026-12-24');
		expect(r.snapshot.rates.SSP).toMatchObject({ perUsd: 6053, tier: 'D' });
		expect(r.snapshot.rates.SSP!.note).toContain('about a quarter more');
		expect(r.snapshot.rates.LYD).toMatchObject({ perUsd: 6.48, tier: 'B' });
		expect(r.snapshot.rates.LYD!.note).toContain('9.89 dinars');
	});
});
