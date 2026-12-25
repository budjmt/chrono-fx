import { describe, expect, it } from 'vitest';
import type { CurrentRate, RateSnapshot } from '#lib/domain/types.js';
import { addMonthly } from '../../../../scripts/rates/monthly.js';
import { FEWS, isFreshMonthly, RTFX } from './monthly-market.js';
import { RTFX_LOOKUP_URL, rtfxRate } from './rtfx.js';

const today = '2026-12-25';
const official: CurrentRate = {
	...{ perUsd: 570.96, date: '2026-12-23', source: 'frankfurter', tier: 'D' }
};
const HEAD = 'ISO3,mkt_name,DATES,currency,exchange_rate_unofficial,soap';
const row = (date: string, rate: string, market = 'Market Average', currency = 'SOS') =>
	`SOM,${market},${date},${currency},${rate},`;
const file = (...rows: string[]) => [HEAD, ...rows, ''].join('\n');
const csv = file(
	row('2026-07-01', '35574.1'),
	row('2026-08-01', '35784.26'),
	row('2026-08-01', '99', 'Baidoa')
);

describe('the Somali shilling’s market rate (R-008)', () => {
	it('takes the newest national month at D, with the month in the note', () => {
		expect(rtfxRate(csv, today, official)).toEqual({
			perUsd: 35_784.26,
			date: '2026-08-01',
			source: RTFX.id,
			tier: 'D',
			note: 'The World Bank’s estimate of what a dollar cost on Somalia’s markets in August 2026, from surveys and a model. The official rate was 571 on 2026-12-23.'
		});
	});

	for (const [why, body] of [
		['another shape', 'a,b\n1,2'],
		['no rows', file()],
		['another currency', file(row('2026-08-01', '35784', 'Market Average', 'USD'))],
		['the official rate', file(row('2026-08-01', '312'))],
		['a value in cents', file(row('2026-08-01', '3578426'))],
		['a line cut short', file('SOM,Market Average,2026-08-01')],
		['an old value', file(row('2026-06-01', '35487'))]
	] as const)
		it(`refuses ${why}`, () => expect(() => rtfxRate(body, today, official)).toThrow());

	it('counts for 180 days, as the file lags', () => {
		const r = rtfxRate(csv, today, official);
		expect(isFreshMonthly(r, '2027-01-28')).toBe(true);
		expect(isFreshMonthly(r, '2027-01-29')).toBe(false);
	});

	it('is bundled and credited, or falls back to the official rate', async () => {
		const snapshot = (): RateSnapshot => ({
			...{ date: today, generatedAt: '', base: 'USD' as const },
			...{ rates: { SOS: official }, sources: [] }
		});
		const FILE = 'https://data.humdata.org/file.csv';
		const listing = (license_id: string) => ({
			result: {
				license_id,
				resources: [{ name: 'Real Time Currency Prices for Somalia', url: FILE }]
			}
		});
		const site = (license: string) =>
			(async (url: string | URL | Request) =>
				String(url) === RTFX_LOOKUP_URL
					? Response.json(listing(license))
					: String(url) === FILE
						? new Response(csv)
						: new Response('', { status: 503 })) as unknown as typeof fetch;
		const s = snapshot();
		await addMonthly(site('cc-by'), s, undefined, today);
		expect(s.rates.SOS!.perUsd).toBe(35_784.26);
		expect(s.sources).toEqual([RTFX]);
		// The survey's last figure is kept before the estimate is used.
		const kept: CurrentRate = { perUsd: 31_250, date: '2026-10-31', source: FEWS.id, tier: 'C' };
		const survey = snapshot();
		await addMonthly(site('cc-by'), survey, { ...snapshot(), market: { SOS: kept } }, today);
		expect(survey.rates.SOS).toEqual(kept);
		const closed = snapshot();
		await addMonthly(site('other'), closed, undefined, today);
		expect(closed).toEqual(snapshot());
	});
});
