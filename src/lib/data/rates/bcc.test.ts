import { describe, expect, it } from 'vitest';
import type { CurrentRate, RateSnapshot } from '#lib/domain/types.js';
import { addMonthly } from '../../../../scripts/rates/monthly.js';
import { bccRate, bccUrl } from './bcc.js';
import { BCC, isFreshMonthly } from './monthly-market.js';

const today = '2026-12-10';
const official: CurrentRate = {
	...{ perUsd: 24, date: today, source: 'frankfurter', tier: 'D' }
};
const row = (fecha: string, tasaEspecial: unknown) => ({
	...{ fecha, tasaOficial: 24, tasaPublica: 120, tasaEspecial }
});
const body = [row('2026-12-08', 909), row('2026-12-10', 911), row('2026-12-11', 915)];

describe('the Cuban peso’s floating rate (R-008)', () => {
	it('takes the newest day not after today at C, with the fixed rate in the note', () => {
		expect(bccRate(body, today, official)).toEqual({
			perUsd: 911,
			date: today,
			source: BCC.id,
			tier: 'C',
			note: 'The Central Bank of Cuba’s floating rate for the public on 2026-12-10 (“Segmento III”). The fixed official rate was 24 on 2026-12-10.'
		});
	});

	for (const [why, b] of [
		['another shape', { tasas: [] }],
		['no rows', []],
		['a missing rate', [row(today, null)]],
		['a rate below the fixed one', [row(today, 9.11)]],
		['a figure over 30 days old', [row('2026-11-09', 880)]]
	] as const)
		it(`refuses ${why}`, () => expect(() => bccRate(b, today, official)).toThrow());

	it('is bundled and credited, and counts for 30 days', async () => {
		const s: RateSnapshot = {
			...{ date: today, generatedAt: '', base: 'USD' as const },
			...{ rates: { CUP: official }, sources: [] }
		};
		await addMonthly(
			(async (url: string | URL | Request) =>
				String(url) === bccUrl('2026-10-31', today)
					? Response.json(body)
					: new Response('', { status: 503 })) as typeof fetch,
			s,
			undefined,
			today
		);
		expect(s.rates.CUP!.perUsd).toBe(911);
		expect(s.sources).toEqual([BCC]);
		expect(isFreshMonthly(s.market!.CUP, '2027-01-10')).toBe(false);
	});
});
