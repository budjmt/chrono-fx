import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { RATE_SUDAN } from '../../src/lib/data/rates/providers.js';
import type { CurrentRate, History, RateSnapshot } from '../../src/lib/domain/types.js';
import { isMarketRate } from './market-basis.js';
import { MARKET_YEARS } from './sources/market-years.js';

const read = <T>(p: string) => JSON.parse(readFileSync(`static/data/${p}`, 'utf8')) as T;
const history = read<History>('core/history.json');
const latest = read<RateSnapshot>('rates/latest.json');

/** A currency's yearly rate, with its source, tier and note. */
function yearly(id: string, year?: number) {
	const s = history.fx[id];
	if (!s) return undefined;
	const last = s.values.findLastIndex((v) => v !== null);
	const y = year ?? s.start + last;
	const [, , source, tier, note] = s.segments.find((g) => g[0] <= y && y <= g[1])!;
	return {
		year: y,
		value: s.values[y - s.start]!,
		source: history.sources[source]!.id,
		tier,
		note: note === undefined ? undefined : history.notes![note]
	};
}
/** Says that the rate isn't the market's, or isn't the official one. */
const SAYS_BASIS = /official|market/i;

/** Currencies whose last year and current rate are on different bases, with neither saying so. */
function unexplained(rates: Record<string, CurrentRate>, market: Record<string, CurrentRate> = {}) {
	return Object.entries(rates).flatMap(([id, now]) => {
		const then = yearly(id);
		// The newest year with yearly rates, or the one before: the market's figures for a year come out
		// later than the official ones.
		if (!then || then.year < yearly('EUR')!.year - 1) return [];
		const marketNow = now.source === RATE_SUDAN.id || market[id]?.source === now.source;
		const marketThen = isMarketRate(id, then.year, then.source);
		if (marketNow === marketThen) return [];
		// A market rate now needs the past year to say it was official, and the other way round.
		return SAYS_BASIS.test((marketNow ? then.note : now.note) ?? '') ? [] : [id];
	});
}

describe('the last year and today are on one basis (R-008)', () => {
	it('every current market rate follows a yearly market rate', () => {
		const ids = Object.keys(latest.market ?? {});
		expect(ids).toEqual(
			expect.arrayContaining([
				'CUP',
				'ERN',
				'ETB',
				'KPW',
				'LYD',
				'MMK',
				'MWK',
				'SDG',
				'SOS',
				'SSP',
				'TMT',
				'VES',
				'YER'
			])
		);
		for (const id of ids) {
			const then = yearly(id)!;
			expect(isMarketRate(id, then.year, then.source), `${id} ${then.year}`).toBe(true);
		}
	});

	it('no currency changes basis without a note', () => {
		expect(unexplained(latest.rates, latest.market)).toEqual([]);
	});

	it('and the check fails where one does', () => {
		// The euro has an official last year without a note.
		const rate: CurrentRate = { ...latest.rates.EUR!, source: 'x' };
		expect(unexplained({ EUR: rate }, { EUR: rate })).toEqual(['EUR']);
		// Yemen's last year is the market's.
		const plain: CurrentRate = { perUsd: 236, date: latest.date, source: 'frankfurter', tier: 'A' };
		expect(unexplained({ YER: plain })).toEqual(['YER']);
		expect(unexplained({ YER: { ...plain, note: 'This is the official rate.' } })).toEqual([]);
	});

	it('takes the World Bank’s factor as a market rate only where it follows one', () => {
		for (const [id, year] of [
			...[['YER', 2025] as const, ['SOS', 2025] as const, ['IRR', 2020] as const],
			...[['LBP', 2022] as const, ['MMK', 2010] as const, ['SDG', 2015] as const]
		])
			expect(isMarketRate(id, year, 'wb-dec-fx'), `${id} ${year}`).toBe(true);
		for (const id of ['MWK', 'SSP', 'SDG', 'MMK', 'ETB', 'IRR', 'TZS'])
			expect(isMarketRate(id, 2025, 'wb-dec-fx'), id).toBe(false);
		// Burma's 2,100 was the official rate; the market's average takes its place, with the 2,100 in its note.
		expect(yearly('MMK', 2025)).toMatchObject({ value: 4302, tier: 'C' });
		expect(yearly('MMK', 2025)!.note).toMatch(/The official rate was 2,100\.$/);
	});
});

describe('the market’s yearly averages', () => {
	it('are in the data at C, or D when prices doubled, with the official figure in the note', () => {
		for (const { id, year, value, source } of MARKET_YEARS) {
			const y = yearly(id, year)!;
			expect(Math.abs(y.value / value - 1), `${id} ${year}`).toBeLessThan(1e-5);
			expect(y.source).toBe(source);
			expect(['C', 'D']).toContain(y.tier);
			expect(y.note).toMatch(/^What a dollar cost .*(official|own operations)/);
		}
	});

	it('pins the figures, and starts where market and official rates were close', () => {
		const of = (id: string, from: number, to = 2025) =>
			Array.from({ length: to + 1 - from }, (_, i) => yearly(id, from + i)!.value);
		const close = (got: number[], want: number[]) =>
			want.forEach((w, i) => expect(Math.abs(got[i]! / w - 1)).toBeLessThan(1e-3));
		close(of('MWK', 2019), [745.541, 833.5, 918.9, 1264.8, 1744.25, 2966.67, 4058.33]);
		// Somalia: 1998 without August's slip of 22,200; the UN's 2008 was 14,406, the same as its 2007.
		close(of('SOS', 1994).slice(0, 5), [4337.9, 6360.3, 7473.9, 7972.3, 7970.7]);
		close(of('SOS', 2007).slice(0, 3), [18202, 30599.9, 31585.4]);
		close(of('SOS', 2024), [26981.1, 27341.8]);
		close(of('SSP', 2012), [2.95, 4.2, 4.6, 12.1, 54.7, 156, 244, 294, 396, 484.993]);
		close(of('SSP', 2022), [534.511, 930.331, 3182.87, 5769.14]);
		close(of('LYD', 2013), [1.27169, 1.72, 3.1, 4.43, 7.91, 6.2092, 4.2758, 5.5875, 5.0955]);
		close(of('LYD', 2022), [4.81318, 5.3575, 6.84, 7.3833]);
		close(
			of('ETB', 2016),
			[21.7315, 28.6545, 34, 38.7, 45.2917, 56.4391, 76.875, 103.375, 118.889, 152]
		);
		close(of('BIF', 2014), [1546.69, 1826.965, 2337.353, 2712.61, 2638.125, 2958.194, 3037.5]);
		close(of('BIF', 2021), [3399.167, 3366.667, 4292.5, 6410, 7160]);
		close(of('MMK', 2020), [1381.62, 1615.37, 2448, 3130, 4351, 4302]);
		close(of('TMT', 2016), [3.5, 6.6, 16.5, 18, 21, 31.25, 19, 19.5, 19.5, 19.5]);
		close(of('ERN', 2024), [15.075, 21.1]);
		// 2020 is the companies' rate, with its own note.
		close(of('CUP', 2020), [1, 56, 121, 212, 325, 375]);
		close(of('X-KPL', 2002, 2009), [150, 778.5, 1333, 2470, 2825, 3300, 3200, 3824]);
		close(of('KPW', 2010), [1260, 3210, 5320, 8320, 7990]);
		close(of('KPW', 2015), [8370, 8190, 8070, 8130, 8120, 7980, 5850, 7310, 8325, 13709, 28355]);
		close(of('SDG', 2022), [546.759, 723.333, 1947.5, 2940.25]);
		close([of('CUP', 2026, 2026)[0]!, of('KPW', 2026, 2026)[0]!], [604.117, 60560.4]);
	});
});
