import { describe, expect, it } from 'vitest';
import type { CurrentRate, RateSnapshot } from '#lib/domain/types.js';
import { addMonthly } from '../../../../scripts/rates/monthly.js';
import { isFreshMonthly, XJP } from './monthly-market.js';
import { XJP_URL, xjpRate } from './xjp.js';

const today = '2026-12-10';
const official: CurrentRate = {
	...{ perUsd: 935.08, date: today, source: 'frankfurter', tier: 'C' }
};
const HEADER = '<DATE>,<OPEN>,<HIGH>,<LOW>,<CLOSE>,<VOL>';
const row = (date: string, close: string) => `${date},1.0,1.0,1.0,${close},0`;
const file = (...rows: string[]) => [HEADER, ...rows, ''].join('\r\n');
const body = file(
	row('12/09/2026', '1103072300.0000'),
	row('12/10/2026', '1101358700.0000'),
	row('12/11/2026', '1095750500.0000')
);

describe('the bolívar’s parallel rate (R-008)', () => {
	it('takes the newest day not after today at C, a million old bolívares to one', () => {
		expect(xjpRate(body, today, official)).toEqual({
			perUsd: 1101.3587,
			date: today,
			source: XJP.id,
			tier: 'C',
			note: 'What a dollar cost on Venezuela’s parallel market on 2026-12-10, from the prices DolarToday and EnParaleloVzla published (xjp.cl). The official rate was 935 on 2026-12-10.'
		});
	});

	for (const [why, csv] of [
		['another layout', `date,rate\n2026-12-10,1101`],
		['no rows', file()],
		['a missing close', file(row('12/10/2026', ''))],
		['a file in new bolívares', file(row('12/10/2026', '1101.36'))],
		['a figure over 30 days old', file(row('11/09/2026', '1050000000.0000'))]
	] as const)
		it(`refuses ${why}`, () => expect(() => xjpRate(csv, today, official)).toThrow());

	it('is bundled and credited, and counts for 30 days', async () => {
		const s: RateSnapshot = {
			...{ date: today, generatedAt: '', base: 'USD' as const },
			...{ rates: { VES: official }, sources: [] }
		};
		await addMonthly(
			(async (url: string | URL | Request) =>
				String(url) === XJP_URL
					? new Response(body)
					: new Response('', { status: 503 })) as typeof fetch,
			s,
			undefined,
			today
		);
		expect(s.rates.VES!.perUsd).toBe(1101.3587);
		expect(s.sources).toEqual([XJP]);
		expect(isFreshMonthly(s.market!.VES, '2027-01-09')).toBe(true);
		expect(isFreshMonthly(s.market!.VES, '2027-01-10')).toBe(false);
	});
});
