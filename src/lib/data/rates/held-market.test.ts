import { describe, expect, it } from 'vitest';
import type { CurrentRate, RateSnapshot } from '#lib/domain/types.js';
import { addMonthly } from '../../../../scripts/rates/monthly.js';
import { HELD_MARKET, heldRate } from './held-market.js';
import { OFFICIAL_ONLY, officialNote } from './merge.js';
import { isFreshMonthly } from './monthly-market.js';

const today = '2026-12-25';
const official = (perUsd: number): CurrentRate => ({
	...{ perUsd, date: '2026-12-24', source: 'frankfurter', tier: 'B' }
});
const down = (async () => new Response('', { status: 503 })) as unknown as typeof fetch;
const snapshot = (rates: Record<string, CurrentRate>): RateSnapshot => ({
	...{ date: today, generatedAt: '', base: 'USD', rates, sources: [] }
});

describe('market rates held by hand (R-008)', () => {
	it('pins each figure, its date and its tier', () => {
		expect(
			Object.fromEntries(
				Object.entries(HELD_MARKET).map(([id, h]) => [id, [h.perUsd, h.date, h.tier]])
			)
		).toEqual({
			ETB: [194, '2026-11-30', 'C'],
			MMK: [5100, '2026-11-23', 'C'],
			TMT: [18, '2026-11-26', 'C'],
			ERN: [21.1, '2025-09-30', 'D']
		});
	});

	it('names the market, its month and the official rate in the note', () => {
		for (const [id, h] of Object.entries(HELD_MARKET)) {
			const { note } = heldRate(id, today, official(161.5));
			expect(note, id).toMatch(/^(About w|W)hat a dollar cost on the .*market in .* 202[56]/);
			expect(note, id).toMatch(/The official rate was 162 on 2026-12-24\.$/);
			expect(h.source.license, id).toBeTruthy();
			// Once the figure is old, the official rate says that it is one.
			expect(officialNote(id, OFFICIAL_ONLY[id]!), id).toMatch(/^This is the official rate/);
		}
	});

	it('is bundled and credited, and counts for 100 days', async () => {
		const s = snapshot({ ETB: official(161.5) });
		await addMonthly(down, s, undefined, today);
		expect(s.rates.ETB).toMatchObject({ perUsd: 194, date: '2026-11-30', tier: 'C' });
		expect(s.market!.ETB).toEqual(s.rates.ETB);
		expect(s.sources).toEqual([HELD_MARKET.ETB!.source]);
		expect(isFreshMonthly(s.market!.ETB, '2027-03-10')).toBe(true);
		expect(isFreshMonthly(s.market!.ETB, '2027-03-11')).toBe(false);
	});

	it('keeps an undated estimate for its own longer time (Eritrea)', async () => {
		const s = snapshot({ ERN: official(15.075) });
		await addMonthly(down, s, undefined, today);
		expect(s.rates.ERN).toMatchObject({ perUsd: 21.1, date: '2025-09-30', tier: 'D' });
		expect(HELD_MARKET.ERN!.perUsd).toBeCloseTo(15.075 * 1.4, 1);
		expect(isFreshMonthly(s.market!.ERN, '2027-09-30')).toBe(true);
		expect(isFreshMonthly(s.market!.ERN, '2027-10-01')).toBe(false);
	});

	it('gives way to the official rate once it is old, and says so', async () => {
		const s = snapshot({ ETB: official(161.5) });
		const problems = await addMonthly(down, s, undefined, '2027-03-11');
		expect(s.rates.ETB!.perUsd).toBe(161.5);
		expect(s.market).toBeUndefined();
		expect(problems).toContainEqual(
			'ETB: the figure held by hand is of 2026-11-30; look for a newer one'
		);
	});

	it('adds nothing where the official rate is missing', async () => {
		const s = snapshot({});
		await addMonthly(down, s, undefined, today);
		expect(s.market).toBeUndefined();
	});
});
