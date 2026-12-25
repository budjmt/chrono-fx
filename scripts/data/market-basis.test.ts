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
		if (!then || then.year < Number(latest.date.slice(0, 4)) - 1) return [];
		const marketNow = now.source === RATE_SUDAN.id || market[id]?.source === now.source;
		const marketThen = isMarketRate(id, then.year, then.source);
		if (marketNow === marketThen) return [];
		// A market rate now needs the past year to say it was official, and the other way round.
		return SAYS_BASIS.test((marketNow ? then.note : now.note) ?? '') ? [] : [id];
	});
}

describe('the last year and today are on one basis (R-008)', () => {
	it('every current market rate follows a yearly market rate', () => {
		// Cuba's floating rate began on 18 December 2025; its years to 2025 say they are official.
		const ids = Object.keys(latest.market ?? {}).filter((id) => id !== 'CUP');
		expect(ids).toEqual(expect.arrayContaining(['LYD', 'MWK', 'SDG', 'SOS', 'SSP', 'VES', 'YER']));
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
		// Burma's 2,100 was the official rate, and now says so.
		expect(yearly('MMK', 2025)).toMatchObject({ value: 2100, tier: 'C' });
		expect(yearly('MMK', 2025)!.note).toMatch(/Official rate under exchange controls/);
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
		const of = (id: string, from: number) =>
			Array.from({ length: 2026 - from }, (_, i) => yearly(id, from + i)!.value);
		const close = (got: number[], want: number[]) =>
			want.forEach((w, i) => expect(Math.abs(got[i]! / w - 1)).toBeLessThan(1e-3));
		close(of('MWK', 2019), [745.541, 833.5, 918.9, 1264.8, 1744.25, 2966.67, 4058.33]);
		close(of('SSP', 2022), [534.511, 930.331, 3182.87, 5769.14]);
		close(of('LYD', 2022), [4.81318, 5.3575, 6.84, 7.3833]);
		close(of('SDG', 2022), [546.759, 723.333, 1947.5, 2940.25]);
	});
});
