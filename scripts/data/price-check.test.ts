import { describe, expect, it } from 'vitest';
import { checkPriceYears, suspectPriceYears } from './price-check.js';
import { weoLastYear, type MonthObs, type Obs } from './sources/index.js';

const yearly = (area: string, from: number, values: number[]): Obs[] =>
	values.map((value, i) => ({ area, year: from + i, value }));
const outlook = (area: string, from: number, values: number[], fiscal = false) =>
	yearly(area, from, values).map((o) => ({ ...o, fiscal }));
const flat = (area: string, year: number, value: number, months = 12): MonthObs[] =>
	[...Array(months).keys()].map((k) => ({ area, month: year * 12 + k, value }));
const rules = (...args: Parameters<typeof suspectPriceYears>) =>
	suspectPriceYears(...args).map((f) => `${f.area} ${f.year} ${f.rules.join('')}`);

describe('suspectPriceYears', () => {
	it('finds the three faults of R-115 from their own figures', () => {
		// World Bank growth against the IMF outlook's: Sri Lanka, Malawi and Ghana.
		expect(
			rules(
				[
					...yearly('LK', 2023, [308.286, 306.962, 292.339]),
					...yearly('MW', 2017, [340.242, 382.501]),
					...yearly('GH', 2017, [241.062, 259.886])
				],
				[],
				[
					...outlook('LK', 2023, [100, 101.24, 100.734]),
					...outlook('MW', 2017, [100, 109.2]),
					...outlook('GH', 2017, [100, 109.8])
				]
			)
		).toEqual(['GH 2018 f', 'LK 2024 f', 'LK 2025 f', 'MW 2018 f']);
	});

	it('finds part years, years off their months, copied years and changes of base', () => {
		expect(rules(yearly('AA', 2000, [100, 105]), flat('AA', 2001, 105, 9), [])).toEqual([
			'AA 2001 a'
		]);
		const months = [...flat('AA', 2000, 100), ...flat('AA', 2001, 105)];
		expect(rules(yearly('AA', 2000, [100, 110]), months, [])).toEqual(['AA 2001 b']);
		// The outlook agreeing means the months are the odd ones.
		expect(rules(yearly('AA', 2000, [100, 110]), months, outlook('AA', 2000, [50, 55]))).toEqual(
			[]
		);
		expect(rules(yearly('AA', 2000, [100, 103, 108, 100, 103, 108]), [], [])).toEqual([
			'AA 2005 d'
		]);
		expect(
			rules(
				yearly('AA', 2000, [100, 80]),
				[...flat('AA', 2000, 100), ...flat('AA', 2001, 80)],
				outlook('AA', 2000, [100, 103])
			)
		).toEqual(['AA 2001 ce']);
	});

	it('leaves steady prices and fiscal years alone', () => {
		expect(
			rules(yearly('AA', 2015, [100, 102]), flat('AA', 2016, 102), outlook('AA', 2015, [100, 103]))
		).toEqual([]);
		expect(
			rules(yearly('AA', 2015, [100, 102]), [], outlook('AA', 2015, [100, 130], true))
		).toEqual([]);
	});
});

describe('checkPriceYears', () => {
	const flag = (area: string, year: number) => ({ area, year, rules: ['f'], growth: { wb: 1 } });

	it('reports what is neither corrected nor accepted', () => {
		const flags = [flag('LK', 2022), flag('LK', 2024), flag('QQ', 2020)];
		expect(checkPriceYears(flags, () => true).open).toEqual([flags[1], flags[2]]);
		expect(checkPriceYears(flags, () => false).open).toEqual([]);
	});

	it('reports accepted years that no longer flag', () => {
		expect(checkPriceYears([flag('LK', 2022)], () => true).stale).not.toContain('LK 2022–2022');
		expect(checkPriceYears([], () => true).stale).toContain('LK 2022–2022');
	});
});

describe('weoLastYear', () => {
	it('reads calendar years and both kinds of fiscal year, and stops at the last full year', () => {
		expect(weoLastYear('2025', '')).toEqual({ year: 2025, fiscal: false });
		expect(weoLastYear('FY2023/24', 'FY(t-1/t) = CY(t).')).toEqual({ year: 2024, fiscal: true });
		expect(weoLastYear('FY2023/24', 'FY(t/t+1) = CY(t).')).toEqual({ year: 2023, fiscal: true });
		expect(weoLastYear('FY2025/26', 'FY(t-1/t) = CY(t).').year).toBe(2025);
		expect(weoLastYear('FY2025/26', 'such that SY(t/t+1)=CY(t).').year).toBe(2025);
	});
});
