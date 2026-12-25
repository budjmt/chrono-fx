import { describe, expect, it } from 'vitest';
import type { CurrentRate, RateSnapshot } from '#lib/domain/types.js';
import { addMonthly } from '../../../../scripts/rates/monthly.js';
import { asiaPressRate, asiaPressRows } from './asiapress.js';
import { ASIAPRESS, isFreshMonthly } from './monthly-market.js';

const today = '2026-12-25';
const official: CurrentRate = {
	...{ perUsd: 130.01, date: '2026-12-24', source: 'frankfurter', tier: 'D' }
};
const row = (date: string, usd: string) =>
	`<tr class="row-2 even">\n\t<td class="column-1">${date}</td>\n<td class="column-6">9,300원<br>\n(약192원)</td>\n<td class="column-7">${usd}<br>\n(약1,340원)</td>\n</tr>\n`;
const page = (...rows: string[]) =>
	`<table><thead><tr class="row-1 odd"><th class="column-7">1USD 환율</th></tr></thead><tbody>${rows.join('')}</tbody></table>`;
const body = page(row('2026/12/18', '65,000원'), row('2026/12/4', '66,000원'));

describe('the North Korean won’s market rate (R-008)', () => {
	it('takes the newest report at C, with the official rate in the note', () => {
		expect(asiaPressRate(body, today, official)).toEqual({
			perUsd: 65000,
			date: '2026-12-18',
			source: ASIAPRESS.id,
			tier: 'C',
			note: 'What a dollar cost on markets in North Korea’s northern provinces on 2026-12-18, from AsiaPress’s weekly reports. The official rate was 130 on 2026-12-24.'
		});
	});

	it('skips weeks without a survey, and reads a point for a comma', () => {
		expect(asiaPressRows(page(row('2026/7/17', '58.000원'), row('2026/6/19', '／')))).toEqual([
			{ date: '2026-07-17', perUsd: 58000 }
		]);
	});

	for (const [why, b] of [
		['a page without the column', '<table></table>'],
		['no rows', page()],
		['a figure over 30 days old', page(row('2026/11/20', '69,000원'))],
		['a digit lost', page(row('2026/12/18', '6,500원'), row('2026/12/11', '65,000원'))]
	] as const)
		it(`refuses ${why}`, () => expect(() => asiaPressRate(b, today, official)).toThrow());

	it('is bundled and credited, and counts for 30 days', async () => {
		const s: RateSnapshot = {
			...{ date: today, generatedAt: '', base: 'USD' as const },
			...{ rates: { KPW: official }, sources: [] }
		};
		await addMonthly(
			(async (url: string | URL | Request) =>
				String(url) === ASIAPRESS.url
					? new Response(body)
					: new Response('', { status: 503 })) as typeof fetch,
			s,
			undefined,
			today
		);
		expect(s.rates.KPW!.perUsd).toBe(65000);
		expect(s.sources).toEqual([ASIAPRESS]);
		expect(isFreshMonthly(s.market!.KPW, '2027-01-17')).toBe(true);
		expect(isFreshMonthly(s.market!.KPW, '2027-01-18')).toBe(false);
	});
});
