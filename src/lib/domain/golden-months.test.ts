/** Golden tests for months of high inflation, against the real built datasets (docs/m6-spec.md §8). */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { convert } from './convert.js';
import { dayPointAt, monthPointAt } from './history.js';
import { Lineage } from './lineage.js';
import { monthAt, monthNumber, parsePeriod, periodOf, periodText } from './period.js';
import type { Catalog, ConversionMethod, History, Monthly, RateSnapshot } from './types.js';

const read = <T>(p: string) =>
	JSON.parse(readFileSync(resolve('static/data/core', p), 'utf8')) as T;
const history = read<History>('history.json');
const monthly = read<Monthly>('monthly.json');
const byId = new Map(read<Catalog>('catalog.json').currencies.map((c) => [c.id, c]));
const lineage = new Lineage(history.lineage, (id) => byId.get(id));
const snapshot: RateSnapshot = {
	date: '2026-11-29',
	generatedAt: '',
	base: 'USD',
	rates: {},
	sources: []
};

const run = (amount: number, from: string, to: string, method: ConversionMethod = 'itc') => {
	const side = (s: string) => {
		const [currency, when] = s.split('@') as [string, string];
		return { currency, pin: parsePeriod(when)! };
	};
	return convert(
		{ amount, from: side(from), to: side(to), method },
		{ snapshot, history, lineage, monthly }
	);
};
const amount = (r: ReturnType<typeof run>) => {
	if (!r.ok) throw new Error(`conversion failed: ${JSON.stringify(r)}`);
	return r.amount;
};
const near = (actual: number, expected: number, tolerance: number) =>
	expect(Math.abs(actual / expected - 1), `${actual} for ${expected}`).toBeLessThan(tolerance);

/** Prices in `to` per unit in `from`, both months of one currency. */
const rise = (id: string, from: string, to: string) =>
	amount(run(1, `${id}@${from}`, `${id}@${to}`));

describe('golden: months', () => {
	it('the occupation dollar of Malaya (Kratoska, Tables 6.5 and 11.8, R-095)', () => {
		// Singapore's cost of living: 912.8 in January 1944, 5,094 in January 1945.
		near(rise('X-MYJ', '1944-01', '1945-01'), 5094 / 912.8, 1e-6);
		// The scale: 455 for 100 Malayan dollars in January 1944; 60 to 7 pounds, $4.03 to the pound.
		near(amount(run(1, 'USD@1944-01', 'X-MYJ@1944-01')), (4.55 * 60) / 7 / 4.03, 1e-5);
	});

	it('follows Chile’s corrected prices by month, 1972–1977 (R-192)', () => {
		// Díaz and Wagner, table 4.1: the months either side of October 1973, when prices were freed.
		near(rise('CLE', '1973-09', '1973-12'), 0.0294112865 / 0.01416064, 1e-3);
		expect(monthPointAt(monthly.cpi.CL, monthAt(monthNumber(1977, 12)))!.tier).toBe('B');
	});

	it('gives months to periods that had only years (R-193)', () => {
		const cpi = (e: string, m: string) => monthPointAt(monthly.cpi[e], parsePeriod(m)!)!;
		const fx = (id: string, m: string) => monthPointAt(monthly.fx[id], parsePeriod(m)!)!;
		// Printed indices: Vienna 241 and 332, Saigon 1,292 and 1,874, Iran 444 and 778, Asunción 412 and 951,
		// Istanbul 405 and 1,465, Freetown 7,955 and 14,705, Rangoon 705 and 185,648.
		for (const [e, a, b, rise, tier] of [
			['AT', '1947-06', '1947-07', 332 / 241, 'B'],
			['VN', '1946-03', '1946-12', 1874 / 1292, 'C'],
			['IR', '1943-01', '1943-12', 778 / 444, 'B'],
			['PY', '1952-01', '1952-12', 951 / 412, 'B'],
			['PL', '1982-01', '1982-02', 1.363, 'A'],
			['TR', '1917-01', '1917-12', 1465 / 405, 'C'],
			['SL', '1989-01', '1989-12', 14705 / 7955, 'B'],
			['KH', '1990-03', '1993-03', 6003.8 / 293.2, 'C'],
			['ID-OCC', '1944-03', '1945-08', 3197 / 304, 'D'],
			['MM-OCC', '1943-03', '1945-08', 185648 / 705, 'D'],
			// December against the December before, as the World Bank prints it: 1,466.0% and 2,438.4%.
			['KG', '1992-12', '1993-12', 14.66, 'C'],
			['TM', '1994-12', '1995-12', 13.615, 'C'],
			['BA', '1993-12', '1994-12', 2.817, 'D']
		] as const) {
			near(cpi(e, b).value / cpi(e, a).value, rise, 1e-3);
			expect(cpi(e, b).tier, e).toBe(tier);
		}
		// Only the months Burma's table prints.
		expect(monthPointAt(monthly.cpi['MM-OCC'], parsePeriod('1943-04')!)).toBeUndefined();
		// The parallel market's dollar, in the money of the month either side of a reform.
		near(fx('ATS', '1947-11').value, 125, 1e-6);
		near(fx('X-NIR', '1988-01').value, 50000, 1e-6);
		near(fx('NIC', '1988-02').value, 55, 1e-6);
		near(fx('UGS', '1987-04').value, 18000, 1e-6);
		near(fx('UGX', '1987-05').value, 150, 1e-6);
		// Left out as slips: Nicaragua in July 1988, Iraq from September 1993.
		for (const [id, m] of [
			['NIC', '1988-07'],
			['IQD', '1993-09'],
			['IQD', '1994-02']
		] as const)
			expect(monthPointAt(monthly.fx[id], parsePeriod(m)!)).toBeUndefined();
		// Colombia's paper peso: 190 a fifth of a pound in October 1902, 5 over 4.8665 of it to the dollar.
		near(fx('X-COB', '1902-10').value, (190 * 5) / 4.8665, 1e-4);
		// North Korea's dollar, read off the chart its yearly rate comes from.
		near(fx('KPW', '2011-12').value, 4850, 1e-6);
		// Rates from a database alone, where no monthly prices exist; C where a parallel market asked more.
		near(fx('LBP', '1987-11').value, 498.2, 1e-3);
		expect(fx('MZM', '1987-12').tier).toBe('C');
	});

	it('corrects Kyrgyz prices of 1992 and 1993 from their months (R-193)', () => {
		// The World Bank prints 1,311.5% for 1993 and 378.1% for 1994; the months average to 13.09 and 3.781.
		const at = (y: number) => history.cpi.KG!.values[y - history.cpi.KG!.start]!;
		near(at(1993) / at(1992), 13.0875, 1e-4);
		near(at(1994) / at(1993), 3.781, 1e-3);
	});

	it('values the wartime drachma by the gold sovereign in Athens (R-174)', () => {
		// 21,500, 353,000 and 2.583 trillion drachmas to a sovereign, 7.32 g of gold at $35 an ounce.
		const sovereign = (7.322381 / 31.1034768) * 35;
		for (const [month, drachmas] of [
			['1941-05', 4930],
			['1941-12', 21_130],
			['1942-01', 21_500],
			['1942-10', 352_870],
			['1944-10', 2_583_111_000_000]
		] as const) {
			const r = run(1, `USD@${month}`, `X-GRR@${month}`);
			near(amount(r), drachmas / sovereign, 1e-4);
			expect(r).toMatchObject({ tier: 'D' });
		}
	});

	it('the occupation yuans of Beijing and Shanghai (Wong 2025, Table 6, R-095)', () => {
		near(rise('X-CNF', '1942-01', '1944-01'), 1492 / 533, 1e-6);
		near(rise('X-CNN', '1941-08', '1944-11'), 94_170 / 1008, 1e-6);
	});

	it('the Japanese military peso of the Philippines (Ballantyne scale; Bulletin of 1945, R-095)', () => {
		// Manila's cost of living, 1941 = 100: 1,608.6 in January 1944, 87,318.6 in January 1945.
		near(rise('X-PHJ', '1944-01', '1945-01'), 87_318.6 / 1_608.6, 1e-6);
		// Military pesos per Philippine peso: 4 in January 1944, 120 in January 1945; two pesos a dollar.
		near(amount(run(1, 'USD@1944-01', 'X-PHJ@1944-01')), 8, 1e-6);
		near(amount(run(1, 'USD@1945-01', 'X-PHJ@1945-01')), 240, 1e-6);
	});

	it('Germany 1923 (Statistisches Reichsamt 1925)', () => {
		// 109,996 marks per dollar in June, 4.2 trillion in December.
		near(amount(run(1_000_000, 'X-DEP@1923-06', 'USD@1923', 'cti')), 1e6 / 109_996, 1e-5);
		near(amount(run(4.2e12, 'X-DEP@1923-12', 'USD@1923', 'cti')), 1, 1e-5);
		// Cost of living, 1913/14 = 1: 7,650 in June and 3,657 million in October.
		near(rise('X-DEP', '1923-06', '1923-10'), 3657e6 / 7650, 1e-4);
		// The months and the years are on one scale, across the change of currency.
		near(amount(run(1e12, 'X-DEP@1923-12', 'X-DER@1924')), 130.8e12 / 1247e9 / 100, 0.001);
		expect(run(1, 'X-DEP@1923-04', 'X-DEP@1923-05')).toMatchObject({ tier: 'B' });
		expect(run(1, 'X-DEP@1923-09', 'X-DEP@1923-10')).toMatchObject({ tier: 'D' });
	});

	it('follows the Continental’s prices and its fall against coin by month (R-093)', () => {
		near(rise('X-USC', '1779-01', '1779-12'), 7989.1 / 1221.9, 1e-4);
		near(rise('X-USC', '1780-12', '1781-04'), 19888.3 / 14800, 2e-3);
		near(amount(run(1, 'X-XSD@1779-01', 'X-USC@1779-01', 'cti')), 8, 1e-4);
		near(amount(run(1, 'X-XSD@1781-05', 'X-USC@1781-05', 'cti')), 225, 1e-4);
		// Through the Spanish dollar, a month's money reaches another currency of its year.
		expect(run(100, 'X-USC@1779-11', 'GBP@1779-11', 'cti').ok).toBe(true);
	});

	it('the Confederacy 1861–65 (Lerner 1955; Schwab 1901; Mitchell 1908; R-092, 2026-12-16)', () => {
		// January 1864: 21 Confederate dollars for a gold dollar (Schwab), gold at 155.5 in
		// greenbacks (Mitchell): 13.5 to the dollar.
		near(amount(run(21 / 1.555, 'X-XCD@1864-01', 'USD@1864-01', 'cti')), 1, 1e-4);
		// 1861, before the greenback: the dollar was gold.
		near(amount(run(1.2, 'X-XCD@1861-12', 'USD@1861-12', 'cti')), 1, 1e-4);
		// Lerner's index: 762 in January 1863, 1,178 in April.
		near(rise('X-XCD', '1863-01', '1863-04'), 1178 / 762, 1e-4);
		// February to April 1865 from Historical Statistics of the United States, series Eh128.
		near(rise('X-XCD', '1865-01', '1865-04'), 9211 / 5824, 1e-4);
		expect(run(1, 'X-XCD@1863-01', 'X-XCD@1863-04')).toMatchObject({ ok: true });
	});

	it('Soviet Russia 1918–24 (Arnold 1937; R-098, 2026-12-16)', () => {
		// The Labour index, 1913 = 1, on the first of the month; each month's mean is log-linear
		// between two of them: about (b − a) / ln(b / a), summed by day.
		const mean = (a: number, b: number) => (b - a) / Math.log(b / a);
		near(rise('X-RUE', '1918-01', '1918-02'), mean(26.9, 33) / mean(20.8, 26.9), 1e-3);
		// 1923: 21,242,000 on 1 January, 39,260,000 on 1 April, 54,741,000 on 1 May.
		near(rise('X-SUC', '1923-01', '1923-04'), mean(39.26, 54.741) / mean(21.242, 27.7), 0.005);
		// July 1923: the dollar's official price on 1 July and 1 August, 163 and 243 million paper
		// roubles; in the rouble of 1923 (a million old) the same figures.
		near(amount(run(mean(163, 243), 'X-SUC@1923-07', 'USD@1923', 'cti')), 1, 0.02);
		// 1922's early months come from points in gold: D.
		expect(run(1, 'X-SUA@1922-04', 'USD@1922', 'cti')).toMatchObject({ tier: 'D' });
	});

	it('Primorye 1920 by month: printed in roubles to the yen, not the dollar (Pogrebetsky 1924, pp. 90, 128)', () => {
		const at = (id: string, when: string) => run(1, `JPY@${when}`, `${id}@${when}`, 'cti');
		for (const [when, perYen] of [
			['1920-06', 19.12],
			['1920-08', 84.22],
			['1920-11', 1938],
			['1920-12', 1760]
		] as const)
			near(amount(at('X-RUP', when)), perYen, 1e-3);
	});

	it('the Łódź ghetto mark, March to May 1942 (Dobroszycki, pp. 140, 161, 173; Trunk, pp. 123, 143; Rosenfeld, p. 56)', () => {
		const at = (when: string) => run(1, `X-DER@${when}`, `X-PLE@${when}`, 'cti');
		// May is the mean of 8, 10, 7, 4 and 3.
		for (const [when, marks] of [
			['1942-03', 3],
			['1942-04', 4],
			['1942-05', 6.4]
		] as const) {
			near(amount(at(when)), marks, 1e-3);
			expect(at(when), when).toMatchObject({ tier: 'D' });
		}
	});

	it('Chita and the Far Eastern Republic 1920–21, rates without prices (Pogrebetsky 1924; R-096, 2026-12-25)', () => {
		const at = (id: string, when: string) => run(1, `USD@${when}`, `${id}@${when}`, 'cti');
		// Roubles to the gold rouble, taken to the dollar by their gold.
		const gold = 1.504632 / 0.774234;
		for (const [id, when, perGoldRouble, tier] of [
			['X-RUC', '1920-04', 375, 'D'],
			['X-RUC', '1920-05', 1650, 'D'],
			['X-RUC', '1920-06', 6200, 'D'],
			['X-RUC', '1920-07', 22_083.3, 'D'],
			['X-RUC', '1920-08', 39_444.4, 'D'],
			['X-RUF', '1920-10', 1408.57, 'E'],
			['X-RUF', '1921-01', 16_442.3, 'D'],
			['X-RUF', '1921-04', 41_621.6, 'D'],
			['X-RUF', '1921-06', 116_667, 'D'],
			['X-RUF', '1921-08', 100_000, 'E']
		] as const) {
			near(amount(at(id, when)), perGoldRouble * gold, 1e-4);
			expect(at(id, when), `${id} ${when}`).toMatchObject({ tier });
		}
		// The year is the mean of its months.
		near(amount(at('X-RUC', '1920')), 13_950.6 * gold, 1e-3);
		near(amount(at('X-RUF', '1921')), 59_925.3 * gold, 1e-3);
		// No prices, so an amount doesn't carry to another year.
		expect(run(1, 'X-RUF@1920', 'X-RUF@1921').ok).toBe(false);
	});

	it('Austria and Hungary 1919–20, months through Zurich (R-014, 2026-12-24)', () => {
		const at = (id: string, when: string) => run(1, `USD@${when}`, `${id}@${when}`, 'cti');
		for (const [id, when, perDollar] of [
			['X-AHK', '1919-01', 485 / 29.68],
			['X-ATK', '1919-03', 489.75 / 22.26],
			['X-ATK', '1919-09', 558.5 / 8.56],
			['X-ATK', '1919-12', 538.3125 / 3.1],
			['X-ATK', '1920-01', 556.4375 / 2.23],
			['X-HUK', '1919-12', 538.3125 / 3.2]
		] as const) {
			near(amount(at(id, when)), perDollar, 1e-4);
			expect(at(id, when), `${id} ${when}`).toMatchObject({ tier: 'C' });
		}
		// The year is the mean of its months.
		near(amount(at('X-ATK', '1919')), 57.2, 1e-3);
	});

	it('Estonia 1919–20, exchange rates only (R-014, 2026-12-25)', () => {
		const at = (when: string) => run(1, `USD@${when}`, `X-EEM@${when}`, 'cti');
		for (const [when, perDollar] of [
			['1919-01', 60 / 4.7658],
			['1919-06', 120 / 4.6211],
			['1919-12', 370 / 3.8123],
			// Printed 400–450.
			['1920-01', 425 / 3.67793],
			['1920-12', 1350 / 3.49235]
		] as const) {
			near(amount(at(when)), perDollar, 1e-4);
			expect(at(when), when).toMatchObject({ tier: 'D' });
		}
		// The year is the mean of its months.
		near(amount(at('1919')), 43.263, 1e-3);
	});

	it('Estonia 1921–24, by month in Tallinn (R-014, 2026-12-25)', () => {
		const at = (when: string) => run(1, `USD@${when}`, `X-EEM@${when}`, 'cti');
		for (const [when, perDollar, tier] of [
			['1921-03', 83.8 * 3.5192, 'C'],
			['1921-10', 110.8 * 3.5192, 'C'],
			['1922-06', 329, 'B'],
			['1923-12', 370, 'B'],
			['1924-08', 429, 'B']
		] as const) {
			near(amount(at(when)), perDollar, 1e-3);
			expect(at(when), when).toMatchObject({ tier });
		}
	});

	it('Haiti 1868–69, by month, from letters printed in the Netherlands and New York (R-136, 2026-12-25)', () => {
		// Gourdes to the Spanish dollar: the pound is 16 of them for each doubloon's worth of gold.
		const perPound = 16 / ((27 * 0.875) / 7.32238);
		const at = (when: string) => run(1, `GBP@${when}`, `X-HTA@${when}`, 'cti');
		for (const [when, perDollar, tier] of [
			['1868-01', Math.sqrt(37.5 * 30), 'D'], // no reading
			['1868-02', 30, 'C'],
			['1868-03', 32, 'C'],
			['1868-06', Math.sqrt(43.5 * 55), 'D'], // no reading
			['1868-07', 55, 'D'],
			['1868-08', 60, 'D'],
			['1868-12', 385 / 3, 'C'],
			['1869-03', 285, 'C'],
			['1869-04', 262.5, 'D'],
			['1869-07', 1000, 'D'],
			['1869-10', 1925, 'C'],
			['1869-12', 4000, 'C']
		] as const) {
			near(amount(at(when)), perDollar * perPound, 1e-4);
			expect(at(when), when).toMatchObject({ tier });
		}
	});

	it('Somaliland 1996–97, by month (FSNAU and FEWS NET; R-165, 2026-12-25)', () => {
		const at = (when: string) => run(1, `USD@${when}`, `X-SOH@${when}`, 'cti');
		for (const [when, perDollar] of [
			['1996-01', 501],
			['1996-10', 4000],
			['1997-03', 2100],
			['1997-12', 3567]
		] as const)
			near(amount(at(when)), perDollar, 1e-3);
	});

	it('Austria 1921–24 (Hubmann, Jobst and Maier; Federal Reserve Bulletin; R-029, 2026-12-10)', () => {
		// Retail prices, July 1914 = 1: 6,458 in August 1922, 12,308 in September.
		const p = run(100, 'X-ATK@1922-08', 'X-ATK@1922-09');
		near(amount(p), 100 * (12308 / 6458), 1e-5);
		expect(p).toMatchObject({ tier: 'D' });
		// The New York rate, 0.0017 and 0.0014 US cents a crown; the rounded months are B.
		near(amount(run(100, 'USD@1922-08', 'X-ATK@1922-08', 'cti')), 100 * (100 / 0.0017), 1e-5);
		const r = run(100, 'USD@1924-06', 'X-ATK@1924-06', 'cti');
		near(amount(r), 100 * (100 / 0.0014), 1e-5);
		expect(r).toMatchObject({ tier: 'B' });
		// December 1921, 0.0387 cents: the Bulletins of the time agree, so it is no longer D, but prices
		// rose by three quarters that month.
		const december = run(100, 'USD@1921-12', 'X-ATK@1921-12', 'cti');
		near(amount(december), 100 * (100 / 0.0387), 1e-5);
		expect(december).toMatchObject({ tier: 'C' });
		// January 1921, halfway between 0.200 and 0.340.
		const january = run(100, 'USD@1921-01', 'X-ATK@1921-01', 'cti');
		near(amount(january), 100 * (100 / 0.27), 1e-5);
		expect(january).toMatchObject({ tier: 'C' });
		// The change of unit to the schilling applies once; whole years are unchanged.
		near(amount(run(100, 'X-ATK@1922-08', 'X-ATC@1925')), 0.0232934, 1e-4);
		near(amount(run(100, 'X-ATK@1922', 'X-ATC@1925')), 0.0298935, 1e-4);
		expect(monthly.cpi.AT).toBeDefined();
	});

	it('Hungary 1921–24 (Gál’s index in Botos 2015; Federal Reserve Bulletin, January 1928, p. 57; R-029)', () => {
		// 0.0381 US cents a korona in February 1923, 0.0011 in June 1924.
		near(amount(run(1, 'USD@1923-02', 'X-HUK@1923-02', 'cti')), 100 / 0.0381, 1e-5);
		near(amount(run(1, 'USD@1924-06', 'X-HUK@1924-06', 'cti')), 100 / 0.0011, 1e-5);
		// Prices, the middle of each month: 98,175 in June 1923, 292,585 in August.
		near(rise('X-HUK', '1923-06', '1923-08'), 292585.2 / 98175.1, 1e-4);
		expect(run(1, 'X-HUK@1922-02', 'X-HUK@1922-03')).toMatchObject({ tier: 'C' });
	});

	it('Poland 1921–24 (League of Nations 1926, table VIII, p. 198; the same Bulletin, pp. 58–59; R-029)', () => {
		// Wholesale prices, January 1914 = 100: 1,881,410 in June 1923, 142,300,700 in December.
		near(rise('X-PLM', '1923-06', '1923-12'), 142_300_700 / 1_881_410, 1e-4);
		// Across the reform, from 109.0 in złoty in April 1924 to 104.0 in May.
		near(amount(run(1_800_000, 'X-PLM@1924-04', 'X-PLL@1924-05')), 104 / 109, 0.001);
		// January 1924: 0.0116 cents per thousand marks. June: 19.2928 cents a złoty.
		near(amount(run(1, 'USD@1924-01', 'X-PLM@1924-01', 'cti')), 1e5 / 0.0116, 1e-5);
		near(amount(run(1, 'USD@1924-06', 'X-PLL@1924-06', 'cti')), 100 / 19.2928, 1e-5);
		// 1921 has rates without prices.
		near(amount(run(1, 'USD@1921-07', 'X-PLM@1921-07', 'cti')), 100 / 0.0516, 1e-5);
	});

	it('Greece 1941–46 (Bank of Greece, SEEMHN 2014, table GR 7_M; R-029)', () => {
		near(rise('X-GRR', '1942-01', '1942-10'), 15192 / 1608, 1e-4);
		// December 1941, misprinted as the year's average: worked out from it.
		near(rise('X-GRR', '1941-11', '1941-12'), 1490.67 / 401, 1e-4);
		// From old drachmas to new, 50 billion to one: 198.63 billion in October 1944, 827.7 in January 1945.
		near(amount(run(50e9, 'X-GRR@1944-10', 'X-GRC@1945-01')), (827.7 * 50e9) / 198.63e9, 0.02);
		near(amount(run(1, 'USD@1941-01', 'X-GRR@1941-01', 'cti')), 152.5, 1e-6);
		expect(monthly.cpi.GR!.values[monthNumber(1944, 12) - monthNumber(1941, 1)]).toBeNull();
	});

	it('Shanghai’s dollar 1947–49 (Shanghai Institute of Economics 1958, p. 117; R-029)', () => {
		near(amount(run(1, 'USD@1947-01', 'X-CNU@1947-01', 'cti')), 6755, 1e-6);
		near(amount(run(1, 'USD@1948-09', 'X-CNG@1948-09', 'cti')), 4.5, 1e-6);
		near(amount(run(1, 'USD@1949-05', 'X-CNG@1949-05', 'cti')), 23_280_000, 1e-6);
	});

	it('Yugoslavia 1987–89 (Rocha 1991, figure 8; R-027), on the scale of the years', () => {
		near(rise('YUD', '1989-08', '1989-09') - 1, 0.521, 0.01);
		expect(run(1, 'YUD@1988-01', 'YUD@1988-02')).toMatchObject({ tier: 'C' });
		// December 1989 to January 1990: 41.5% in the official index.
		near(amount(run(10_000, 'YUD@1989-12', 'YUN@1990-01')), 1.415, 0.02);
	});

	it('Hungary, April to June 1945, at D (Danyi 2022; R-027)', () => {
		const p = run(100, 'X-HUP@1945-04', 'X-HUP@1945-07');
		near(amount(p), 100 * (79.8 / 58.35), 1e-4);
		expect(p).toMatchObject({ tier: 'D' });
	});

	it('Brazil’s fixed rates of 1986 and 1989, without the World Bank’s 19%', () => {
		// The Cruzado Plan's 13.80 to the dollar, and the new cruzado's one to one.
		near(amount(run(1, 'USD@1986-04', 'BRC@1986-04')), 13.805, 1e-3);
		near(amount(run(1, 'USD@1989-03', 'BRN@1989-03')), 1, 0.005);
	});

	it('Guinea-Bissau’s escudo to February 1976, and Brazil’s January 1989 (R-006)', () => {
		// The peso began on 28 February 1976, not 1975: ten months of 1975 had no rate.
		for (const id of ['GWE', 'GWP']) {
			const r = run(1000, `${id}@1975-06`, 'USD@1975-06', 'cti');
			near(amount(r), 39.1494, 1e-5);
			expect(r).toMatchObject({ tier: 'A' });
		}
		// The cruzado novo's link stays on 15 January: from the 16th the month would use the year's rate.
		const b = run(1000, 'BRC@1989-01', 'USD@1989-01', 'cti');
		near(amount(b), 1.10186, 1e-4);
		expect(b).toMatchObject({ tier: 'C' });
	});

	it('Hungary 1946 (Botos 2016, after Varga)', () => {
		// The worst month on record: 4.19 × 10¹⁶ per cent (Hanke and Krus).
		near(rise('X-HUP', '1946-06', '1946-07') - 1, 4.19e14, 0.001);
		// 4.6 × 10³⁰ pengő a dollar at the end of July is 11.5 forints, against the official 11.74.
		near(amount(run(4e29, 'X-HUP@1946-07', 'USD@1946', 'cti')), 1 / 11.5, 0.001);
	});

	it('Yugoslavia (Bukvić and Ilić 1996; the black market’s mark, Nielsen 2004)', () => {
		// 313 million per cent in January.
		near(amount(run(1e9, 'X-YUO@1993-12', 'X-YUG@1994-01')) - 1, 3_135_636.58 - 1, 1e-4);
		const perMark = (id: string, m: string) => amount(run(1, `DEM@${m}`, `${id}@${m}`));
		// The official rate in 1990; in June 1992 six times the official 200.
		near(perMark('YUN', '1990-06'), 7, 0.05);
		near(perMark('YUN', '1992-06'), 1150, 0.1);
		// Ten to one in July, and the same market either side.
		expect(perMark('YUN', '1992-06') / 10 / perMark('YUR', '1992-07')).toBeGreaterThan(0.5);
		expect(perMark('YUN', '1992-06') / 10 / perMark('YUR', '1992-07')).toBeLessThan(1);
	});

	it('Venezuela’s parallel market by month (xjp.cl, R-025)', () => {
		near(amount(run(1, 'USD@2016-06', 'VEF@2016-06', 'cti')), 1037.29, 1e-4);
		near(amount(run(1, 'USD@2023-06', 'VES@2023-06', 'cti')), 28.6185, 1e-4);
	});

	it('Venezuela’s months of 2015–2017 at the basket’s level, with no leap at a year’s end (R-192)', () => {
		// The basket's own months: 42,846.91 in May 2015 and 365,101.19 in June 2016.
		// Only the years' averages are the basket's: its months are met within 1.3 times, and 1.6 in 2017.
		near(rise('VEF', '2015-05', '2016-06'), 365101.19 / 42846.91, 0.3);
		near(rise('VEF', '2015-08', '2015-12'), 139273.68 / 78611.65, 0.1);
		// Within a tenth of the official rise: one ratio for each year would double 2017's January.
		for (const [a, b, official] of [
			['2015-12', '2016-01', 1.09],
			['2016-12', '2017-01', 1.18],
			['2017-12', '2018-01', 1.66]
		] as const)
			near(rise('VEF', a, b), official, 0.1);
	});

	it('Zimbabwe’s parallel market, read off the IMF’s chart (Country Report 05/359, p. 25; R-025)', () => {
		const r = run(1, 'USD@2003-08', 'ZWD@2003-08', 'cti');
		near(amount(r), 5300, 1e-6);
		expect(r).toMatchObject({ tier: 'D' });
	});

	it('Zimbabwe 2008 (Hanke and Kwok 2009)', () => {
		near(rise('X-ZWN', '2008-06', '2008-07') - 1, 26.0024, 1e-4);
		near(rise('X-ZWN', '2007-07', '2008-07') - 1, 2_311_508.8887, 0.03);
		// 10¹⁰ second dollars to a third one.
		near(amount(run(1e10, 'X-ZWN@2008-07', 'ZWR@2008-08')), 4.685e9 / 1e8, 0.01);
	});

	it('keeps Zimbabwe’s 2022 months in its own dollars (R-115)', () => {
		const zw = monthly.cpi.ZW!;
		const at = (m: string) => {
			const n = (t: string) => Number(t.slice(0, 4)) * 12 + Number(t.slice(5));
			return zw.values[n(m) - n(zw.start)];
		};
		// ZIMSTAT, January 2023: 4,189.97 in January 2022, 13,672.91 in December, and 7.0% in February.
		expect(at('2022-12')! / at('2022-01')!).toBeCloseTo(13672.91 / 4189.97, 3);
		expect(at('2022-02')! / at('2022-01')!).toBeCloseTo(1.07, 3); // was 1.031
		expect(at('2022-01')! / at('2021-12')!).toBeCloseTo(1.053, 2);
		// The index that mixes in US-dollar prices is left out.
		expect(at('2023-02') ?? null).toBeNull();
	});

	it('peaks elsewhere match published ones', () => {
		near(rise('ARA', '1989-06', '1989-07') - 1, 1.966, 0.01);
		near(rise('PEI', '1990-07', '1990-08') - 1, 3.97, 0.01);
		near(rise('BOP', '1985-01', '1985-02') - 1, 1.828, 0.01);
	});

	it('crosses a changeover inside a year (Brazil, 1 July 1994: 2,750 to 1)', () => {
		const prices = amount(run(2750, 'BRR@1994-06', 'BRL@1994-07'));
		// The old unit's month holds no real, and the new one's no cruzeiro real.
		expect(prices).toBeGreaterThan(1);
		expect(prices).toBeLessThan(1.6);
		expect(run(1, 'BRL@1994-07', 'BRL@1994-12')).toMatchObject({ ok: true });
	});

	it('corrects misprinted months, and the years averaged from them', () => {
		// Macedonia's year had four months in a unit a hundred times smaller; Angola's a slipped point.
		const at = (id: string, y: number) => history.fx[id]!.values[y - history.fx[id]!.start]!;
		near(at('MKD', 1993), 23.57, 0.03);
		near(amount(run(1, 'USD@1993', 'MKD@1993-06')), 24, 0.05);
		expect(at('AON', 1994)).toBeLessThan(55_000);
	});
});

describe('golden: days', () => {
	it('the dollar in Berlin (Statistisches Reichsamt 1925, pp. 9–10)', () => {
		const perDollar = (d: string) => amount(run(1, 'USD@1923', `X-DEP@${d}`, 'itc'));
		const same = (d: string) => 1 / amount(run(1, `X-DEP@${d}`, 'USD@1923', 'cti'));
		near(same('1923-11-15'), 2.52e12, 1e-5);
		near(same('1923-11-20'), 4.2e12, 1e-5);
		expect(perDollar('1923-11-20')).toBeGreaterThan(perDollar('1923-11-01'));
		// A better rating than the month's.
		expect(run(1, 'X-DEP@1923-11-15', 'USD@1923', 'cti')).toMatchObject({ tier: 'C' });
	});

	it('each month’s days average to its published average', () => {
		for (const m of ['1922-07', '1922-12', '1923-01', '1923-06', '1923-10', '1923-11']) {
			const s = monthly.days!['X-DEP']!;
			const start = Date.parse(s.start);
			const days = s.values.filter(
				(v, i) => v && new Date(start + i * 864e5).toISOString().startsWith(m)
			) as number[];
			const p = parsePeriod(m)!;
			const fx = monthly.fx['X-DEP']!;
			const at = periodOf(fx.start);
			const month = fx.values[monthNumber(p.year, p.month!) - monthNumber(at.year, at.month!)]!;
			near(days.reduce((a, b) => a + b) / days.length, month, 0.01);
		}
	});

	it('the dollar in Budapest (Danyi 2022)', () => {
		near(amount(run(1306, 'X-HUP@1945-07-31', 'USD@1945', 'cti')), 1, 0.03);
		expect(run(1, 'X-HUP@1946-07-31', 'USD@1946', 'cti')).toMatchObject({ tier: 'D' });
	});

	it('the tax pengő by month and day (Danyi 2022, R-141)', () => {
		// 5.2 million to the dollar on 1 July 1946, as quoted.
		near(amount(run(5.2e6, 'X-HUT@1946-07-01', 'USD@1946', 'cti')), 1, 1e-4);
		near(amount(run(477_500, 'X-HUT@1946-01', 'USD@1946', 'cti')), 1, 1e-4);
		// The official index: at par on 1 January, 7.5 thousand million pengő on 1 July.
		near(amount(run(1, 'X-HUT@1946-01-01', 'X-HUP@1946-01-01', 'cti')), 1, 0.001);
		near(amount(run(1, 'X-HUT@1946-07-01', 'X-HUP@1946-07-01', 'cti')), 7.5e9, 0.001);
		// A dollar bought about 11.7 forints from August, at 200 million tax pengő each.
		near(amount(run(2.3e9, 'X-HUT@1946-07-31', 'USD@1946', 'cti')) * 11.74, 2.3e9 / 2e8, 0.03);
	});

	it('the dollar on Belgrade’s streets, July to November 1993 (Borba, R-168)', () => {
		const day = (id: string, d: string) => dayPointAt(monthly.days![id], parsePeriod(d)!);
		// Bought at 1.9 and sold at 2.5 million dinars; in September, printed in millions: 2,950 and 3,400.
		expect(day('YUR', '1993-07-01')).toMatchObject({ value: 2.2e6, tier: 'C' });
		expect(day('YUR', '1993-09-30')).toMatchObject({ value: 3.175e9, tier: 'C' });
		// The next day in the new dinar, a million times larger: 3,700 and 4,300.
		expect(day('X-YUO', '1993-10-01')).toMatchObject({ value: 4000, tier: 'C' });
		// Printed in dinars on the 14th and in thousands from the 15th.
		expect(day('X-YUO', '1993-11-14')).toMatchObject({ value: 1.75e6, tier: 'C' });
		expect(day('X-YUO', '1993-11-15')).toMatchObject({ value: 2.075e6, tier: 'C' });
		expect(day('X-YUO', '1993-11-30')).toMatchObject({ value: 75e6, tier: 'C' });
		// No date in print, a date left over from an earlier table, and prices out of line with the mark's.
		for (const d of ['1993-07-04', '1993-07-07']) expect(day('YUR', d)!.tier).toBe('D');
		for (const d of ['1993-10-27', '1993-11-09']) expect(day('X-YUO', d)!.tier).toBe('D');
		// No table: a Saturday, a repeated one, and a long weekend.
		for (const d of ['1993-07-03', '1993-08-08']) expect(day('YUR', d)).toBeUndefined();
		for (const d of ['1993-11-27', '1993-11-29']) expect(day('X-YUO', d)).toBeUndefined();
		near(amount(run(2.2e6, 'YUR@1993-07-01', 'USD@1993', 'cti')), 1, 1e-4);
	});

	it('the graph’s months agree with the newspaper’s days (R-168)', () => {
		// A month's average, with the days between two tables rising evenly (in proportion).
		const at = (n: number) => new Date(n * 864e5).toISOString().slice(0, 10);
		const quoted = ['YUR', 'X-YUO'].flatMap((id) => {
			const s = monthly.days![id]!;
			const start = Date.parse(s.start) / 864e5;
			const unit = id === 'YUR' ? 1 : 1e6;
			return s.values.flatMap((v, i) => (v === null ? [] : [[start + i, v * unit] as const]));
		});
		const average = (id: string, m: string) => {
			const from = Date.parse(`${m}-01`) / 864e5;
			const days: number[] = [];
			for (let n = from; at(n).startsWith(m); n++) {
				const a = quoted.findLast(([d]) => d <= n)!;
				const b = quoted.find(([d]) => d >= n)!;
				const t = a[0] === b[0] ? 0 : (n - a[0]) / (b[0] - a[0]);
				days.push(a[1] * (b[1] / a[1]) ** t);
			}
			return days.reduce((x, y) => x + y) / days.length / (id === 'YUR' ? 1 : 1e6);
		};
		const graph = (id: string, m: string) => monthPointAt(monthly.fx[id], parsePeriod(m)!)!.value;
		for (const [id, m, off] of [
			['YUR', '1993-07', 1.1],
			['YUR', '1993-08', 0.993],
			['YUR', '1993-09', 1.016],
			['X-YUO', '1993-10', 1.126],
			['X-YUO', '1993-11', 1.163]
		] as const)
			near(graph(id, m) / average(id, m), off, 0.002);
	});

	it('the dollar on Belgrade’s streets (Borba, December 1993 and January 1994, R-027)', () => {
		const day = (id: string, d: string) => dayPointAt(monthly.days![id], parsePeriod(d)!);
		// Bought at 80 and sold at 100 million dinars; then 6.4 and 8.5 million million.
		expect(day('X-YUO', '1993-12-01')).toMatchObject({ value: 90e6, tier: 'C' });
		expect(day('X-YUO', '1993-12-30')).toMatchObject({ value: 7.45e12, tier: 'C' });
		// In dinars of 1 January 1994: 8 and 12 thousand; 21 and 25 million.
		expect(day('X-YUG', '1994-01-03')).toMatchObject({ value: 10e3, tier: 'C' });
		expect(day('X-YUG', '1994-01-21')).toMatchObject({ value: 23e6, tier: 'C' });
		// The paper gives other prices for this day elsewhere.
		expect(day('X-YUG', '1994-01-17')).toMatchObject({ value: 6.65e6, tier: 'D' });
		// No table: a Saturday, New Year and the Orthodox Christmas.
		for (const d of ['1993-12-04', '1993-12-08', '1993-12-31'])
			expect(day('X-YUO', d)).toBeUndefined();
		for (const d of ['1994-01-01', '1994-01-07', '1994-01-15', '1994-01-23'])
			expect(day('X-YUG', d)).toBeUndefined();
		const count = (id: string) => monthly.days![id]!.values.filter((v) => v !== null).length;
		expect(['YUR', 'X-YUO', 'X-YUG'].map(count)).toEqual([76, 75, 15]);

		// Each dinar's days use its own dollar.
		near(amount(run(90e6, 'X-YUO@1993-12-01', 'USD@1993', 'cti')), 1, 1e-4);
		near(amount(run(23e6, 'X-YUG@1994-01-21', 'USD@1994', 'cti')), 1, 1e-4);
		// Prices follow the dollar within a month: 23 million over 10,000.
		near(rise('X-YUG', '1994-01-03', '1994-01-21'), 2300, 1e-4);
	});

	it('has no value of its own for a day without a quotation, such as Sunday 14 July 1946 (R-141)', () => {
		const days = monthly.days!['X-HUT'];
		expect(dayPointAt(days, parsePeriod('1946-07-13')!)).toBeDefined();
		expect(dayPointAt(days, parsePeriod('1946-07-14')!)).toBeUndefined();
	});

	it('prices of a day are the month’s, moved with the dollar', () => {
		const up = amount(run(1, 'X-DEP@1923-11-01', 'X-DEP@1923-11-15'));
		near(up, 2.52e12 / 1.3e11, 0.001);
		// So within a day the two methods agree, and the steps say which day.
		const d = run(1, 'X-DEP@1923-11-15', 'X-DER@1924');
		expect(d.ok && d.steps.find((s) => s.operation === 'inflate')).toMatchObject({
			fromMonth: 11,
			fromDay: 15,
			tier: 'D'
		});
	});

	it('a currency without daily rates stands in with its month or year', () => {
		const r = run(1, 'X-DEP@1923-11-15', 'GBP@1923-11-15');
		const fx = r.ok && r.steps.find((s) => s.operation === 'fx');
		expect(fx).toMatchObject({ period: { year: 1923, month: 11, day: 15 }, yearly: ['GBP'] });
	});
});

describe('properties: months', () => {
	const samples = Object.entries(monthly.fx).flatMap(([id, s]) => {
		const start = periodOf(s.start);
		const first = monthNumber(start.year, start.month!);
		const ms = s.values.flatMap((v, i) =>
			v !== null && lineage.inUse(id, monthAt(first + i)) ? [periodText(monthAt(first + i))] : []
		);
		return ms.length < 3 ? [] : [[id, ms[0]!, ms[ms.length >> 1]!, ms.at(-1)!] as const];
	});

	it.each(samples)(
		'%s: there and back is 1, and a stop on the way changes nothing',
		(id, a, b, c) => {
			const step = run(1, `${id}@${a}`, `${id}@${c}`);
			if (!step.ok) return; // no monthly prices for the whole span
			near(amount(run(step.amount, `${id}@${c}`, `${id}@${a}`)), 1, 1e-9);
			const half = run(1, `${id}@${a}`, `${id}@${b}`);
			if (half.ok) near(amount(run(half.amount, `${id}@${b}`, `${id}@${c}`)), step.amount, 1e-9);
		}
	);

	it('rates every month at the currency’s own unit', () => {
		// Within a month neither method moves prices, so the two agree.
		for (const [id, , b] of samples) {
			const [x, y] = (['itc', 'cti'] as const).map((m) => run(1, `${id}@${b}`, `USD@${b}`, m));
			if (x!.ok && y!.ok) near(x!.amount, y!.amount, 1e-9);
		}
	});
});

describe('Georgia’s coupon by the month (R-174)', () => {
	const at = (year: number, month: number) =>
		monthPointAt(monthly.fx.GEK, monthAt(monthNumber(year, month)));
	it('has the street’s rate to July 1993, then the National Bank’s', () => {
		for (const [year, month, rate, tier] of [
			[1993, 4, 943.7, 'D'],
			[1993, 5, 1787.5, 'D'],
			[1993, 6, 5012.6, 'D'],
			[1993, 7, 5898.5, 'D'],
			[1993, 8, 6845.48, 'C'],
			[1993, 12, 71_085.9, 'C'],
			[1994, 4, 659_267, 'C'],
			[1994, 10, 2_195_484, 'C'],
			[1995, 1, 1_290_161, 'C'],
			[1995, 9, 1_300_000, 'C']
		] as const) {
			near(at(year, month)!.value, rate, 1e-4);
			expect(at(year, month)!.tier).toBe(tier);
		}
	});
	it('has months that average to the yearly rates', () => {
		const mean = (year: number, from: number) => {
			const months = Array.from({ length: 13 - from }, (_, i) => at(year, from + i)!.value);
			return months.reduce((a, b) => a + b, 0) / months.length;
		};
		near(mean(1993, 4), 17_469.7, 1e-4);
		near(mean(1994, 1), 1_073_327, 1e-4);
	});
});

describe('Ghana’s black market by the month (R-174)', () => {
	it('has the workbook’s months, which average to the yearly rates', () => {
		for (const [year, january, december] of [
			[1977, 6.67, 7.69],
			[1981, 25, 50],
			[1982, 50, 120]
		] as const) {
			const months = Array.from({ length: 12 }, (_, i) =>
				monthPointAt(monthly.fx.GHC, monthAt(monthNumber(year, i + 1)))!
			);
			expect(months[0]!.value).toBe(january);
			expect(months[11]!.value).toBe(december);
			expect(months.every((m) => m.tier === 'D')).toBe(true);
			const { values, start } = history.fx.GHC!;
			near(months.reduce((a, m) => a + m.value, 0) / 12, values[year - start]!, 1e-4);
		}
	});

	it('passes to the legal rates in May 1983', () => {
		const months = Array.from({ length: 12 }, (_, i) =>
			monthPointAt(monthly.fx.GHC, monthAt(monthNumber(1983, i + 1)))!
		);
		expect(months.slice(0, 4).map((m) => m.value)).toEqual([85, 75, 70, 60]);
		for (const m of months.slice(4, 9)) near(m.value, 24.692, 1e-6);
		near(months[9]!.value, 28.459, 1e-4);
		expect(months[11]!.value).toBe(30);
		const { values, start } = history.fx.GHC!;
		near(months.reduce((a, m) => a + m.value, 0) / 12, values[1983 - start]!, 1e-4);
	});
});

describe('Bolivia’s free market by the month (R-174)', () => {
	it('has the central bank’s months of 1953–56', () => {
		const month = (y: number, m: number) =>
			monthPointAt(monthly.fx.BOL, monthAt(monthNumber(y, m)))!;
		expect(month(1953, 1)).toMatchObject({ value: 400, tier: 'C' });
		expect(month(1956, 11)).toMatchObject({ value: 12100, tier: 'C' });
		expect(month(1956, 12)).toMatchObject({ value: 7760, tier: 'C' });
	});
});

describe('Bolivia’s and Suriname’s free and black markets by the month (R-174)', () => {
	const month = (id: string, y: number, m: number) =>
		monthPointAt(monthly.fx[id], monthAt(monthNumber(y, m)))!;
	it('follows the market while the official rate was closed to most', () => {
		expect(month('BOP', 1982, 3)).toMatchObject({ value: 43.15, tier: 'C' });
		expect(month('BOP', 1982, 4)).toMatchObject({ value: 81, tier: 'D' });
		expect(month('BOP', 1985, 8)).toMatchObject({ value: 1_500_000, tier: 'D' });
		near(month('BOP', 1985, 9).value, 1_044_700, 1e-4);
	});
	it('has no hundredfold official rate in Suriname in early 1994', () => {
		expect(month('SRG', 1993, 5).value).toBeCloseTo(1.785, 4);
		expect(month('SRG', 1993, 6)).toMatchObject({ value: 50, tier: 'D' });
		expect(month('SRG', 1994, 1).value).toBeCloseTo(90, 4); // was 178.5
		expect(month('SRG', 1994, 7).value).toBeCloseTo(185.6, 3);
	});
});

describe('Syria’s market and Vienna’s exchange by the month (R-193)', () => {
	const month = (id: string, y: number, m: number) =>
		monthPointAt(monthly.fx[id], monthAt(monthNumber(y, m)))!;
	const yearMean = (id: string, y: number) =>
		Array.from({ length: 12 }, (_, i) => month(id, y, i + 1).value).reduce((a, b) => a + b, 0) / 12;

	it('Syria 2020–24: the market’s dollar, and years that are the months’ averages', () => {
		// World Bank Real Time Prices, the median of the markets with a reading.
		expect(month('X-SYL', 2020, 1)).toMatchObject({ value: 1025, tier: 'C' });
		near(month('X-SYL', 2024, 12).value, 14083.3, 1e-3);
		const { values, start } = history.fx['X-SYL']!;
		for (const y of [2020, 2021, 2022, 2023, 2024])
			near(yearMean('X-SYL', y), values[y - start]!, 1e-4);
		// 2019 has the market's average too, and no months: 436.5 was the official rate.
		near(values[2019 - start]!, 607.7, 1e-4);
		// The Syrian Center for Policy Research's yearly averages, from its own survey.
		for (const [y, v] of [
			[2020, 1935],
			[2021, 3393],
			[2022, 4392],
			[2023, 10565]
		] as const)
			near(values[y - start]!, v, 0.02);
	});

	it('Vienna 1811: gulden for an ounce of silver, from the exchange on Augsburg (Beer 1877, p. 395)', () => {
		expect(monthly.fx['X-AHG']!.hub).toBe('XAG');
		// 285 paper gulden for 100 of convention coin, 11.6928 g of silver each.
		near(month('X-AHG', 1811, 7).value, (2.85 * 31.1034768) / 11.6928, 1e-5);
		expect(month('X-AHG', 1811, 7).tier).toBe('C');
		// The year's average against Pribram's.
		const year = history.fx['X-AHG']!.anchors!.find((a) => a.year === 1811)!;
		near(yearMean('X-AHG', 1811), year.value, 0.002);
		near(
			amount(run(100, 'X-AHG@1811-07', 'XAG@1811-07', 'cti')),
			11.6928 / 31.1034768 / 0.0285,
			1e-4
		);
	});
});

describe('Kraków under the occupation by the month (R-193)', () => {
	it('has the two hyperinflations the paper names, and years that are the months’ averages', () => {
		// Hanke, Krus and Gawlik 2020, p. 122: 71.4% in January 1940, 54.4% in August 1944.
		near(rise('X-PLG', '1944-07', '1944-08'), 1.544, 1e-3);
		near(rise('X-PLG', '1941-04', '1941-06'), 1.396 * 1.403, 1e-3);
		// December on December, printed 93.4% (p. 126).
		near(rise('X-PLG', '1943-12', '1944-12'), 1.934, 0.02);
		const { values, start } = history.cpi.PL!;
		for (const y of [1940, 1941, 1942, 1943, 1944]) {
			const months = Array.from({ length: 12 }, (_, i) =>
				monthPointAt(monthly.cpi.PL, monthAt(monthNumber(y, i + 1)))!
			);
			expect(months.every((m) => m.tier === 'D')).toBe(true);
			near(months.reduce((a, m) => a + m.value, 0) / 12, values[y - start]!, 1e-4);
		}
	});
});

describe('Four more periods by the month (R-193)', () => {
	const fx = (id: string, m: string) => monthPointAt(monthly.fx[id], parsePeriod(m)!);
	const average = (id: string, months: string[]) =>
		months.reduce((a, m) => a + fx(id, m)!.value, 0) / months.length;
	const yearly = (id: string, y: number) => history.fx[id]!.values[y - history.fx[id]!.start]!;
	const of = (y: number, from: number, to: number) =>
		Array.from({ length: to - from + 1 }, (_, i) => `${y}-${String(from + i).padStart(2, '0')}`);

	it('Norway 1812–13: Norges Bank’s index, in one unit through the change of money in 1813', () => {
		const { values, start } = history.cpi.NO!;
		const at = (y: number) => values[y - start]!;
		// Klovland 2013, table A3: 13.93, 22.61, 62.78 and 126.62. Clio Infra had a fall to a third in 1813.
		near(at(1812) / at(1811), 22.61 / 13.93, 1e-3);
		near(at(1813) / at(1812), 62.78 / 22.61, 1e-3);
		near(at(1816) / at(1813), 126.62 / 62.78, 1e-3);
		// Before 1777 and from 1830 the bank and Clio Infra agree: 0.0228110 and 1.4498 (2015 = 100).
		near(at(1830) / at(1777), 144.98 / 2.2811, 1e-3);
		const month = (m: string) => monthPointAt(monthly.cpi.NO, parsePeriod(m)!)!;
		near(month('1812-12').value / month('1812-01').value, 35.8 / 16.1, 1e-4);
		near(month('1813-09').value / month('1812-12').value, 96.4 / 35.8, 2e-3);
		expect(month('1812-06').tier).toBe('C');
	});

	it('Romania 1945–47: the National Bank’s dollar, whose months average to the yearly rate', () => {
		near(fx('X-ROE', '1947-07')!.value, 450_187.6, 1e-5);
		near(average('X-ROE', of(1946, 1, 12)), yearly('X-ROE', 1946), 1e-4);
		expect(fx('X-ROE', '1946-05')!.tier).toBe('D');
		expect(fx('X-ROE', '1945-04')).toBeUndefined();
	});

	it('Finland 1918: marks to the dollar by way of Stockholm, blank in the civil war', () => {
		near(fx('X-FIR', '1918-10')!.value, 339 / 35.58, 1e-4);
		for (const m of of(1918, 2, 4)) expect(fx('X-FIR', m)).toBeUndefined();
		near(average('X-FIR', ['1918-01', ...of(1918, 5, 12)]), yearly('X-FIR', 1918), 0.03);
	});

	it('Cuba 2021: the informal dollar, 40 pesos in January and 67 late in October', () => {
		near(fx('CUP', '2021-02')!.value, 47.6, 1e-4);
		expect(fx('CUP', '2021-07')).toMatchObject({ tier: 'C' });
		expect(fx('CUP', '2021-11')).toBeUndefined();
		near(average('CUP', of(2021, 1, 10)), yearly('CUP', 2021), 0.02);
	});
});

describe('Thailand 1944 by the month (R-193)', () => {
	it('Bangkok’s cost of living for three months, on the yearly index’s own base of 1938', () => {
		const at = (m: string) => monthPointAt(monthly.cpi.TH, parsePeriod(m)!);
		const year = history.cpi.TH!;
		const y1938 = year.values[1938 - year.start]!;
		near(at('1944-01')!.value / y1938, 3.0112, 1e-4);
		near(at('1944-03')!.value / y1938, 4.0907, 1e-4);
		expect(at('1944-02')!.tier).toBe('C');
		expect(at('1944-04')).toBeUndefined();
	});
});

describe('Italy 1944 by the month (R-193)', () => {
	it('food in Rome and Milan, read off the Bank of Italy’s chart, within the year’s own average', () => {
		const at = (m: string) => monthPointAt(monthly.cpi.IT, parsePeriod(m)!);
		near(at('1944-05')!.value / at('1944-01')!.value, (3755 + 970) / (1210 + 690), 1e-3);
		near(at('1944-12')!.value / at('1944-01')!.value, (3095 + 1595) / (1210 + 690), 1e-3);
		expect(at('1944-06')!.tier).toBe('D');
		expect(at('1943-12')).toBeUndefined();
		const months = Array.from(
			{ length: 12 },
			(_, i) => at(`1944-${String(i + 1).padStart(2, '0')}`)!.value
		);
		const year = history.cpi.IT!;
		near(months.reduce((a, b) => a + b, 0) / 12, year.values[1944 - year.start]!, 1e-4);
	});
});

describe('Taiwan 1945–50 and Korea 1946–47 by the month (R-193)', () => {
	const fx = (id: string, m: string) => monthPointAt(monthly.fx[id], parsePeriod(m)!);
	const price = (e: string, m: string) => monthPointAt(monthly.cpi[e], parsePeriod(m)!);
	const ratio = (e: string, a: string, b: string) => price(e, b)!.value / price(e, a)!.value;

	it('Taipei’s wholesale prices, through the peace of 1945 and the reform of 1949', () => {
		near(ratio('TW', '1945-07', '1945-08'), 1171.7 / 242, 1e-3);
		near(ratio('TW', '1948-01', '1949-06'), 14_036_938.2 / 101_097.8, 1e-3);
		near(ratio('TW', '1949-05', '1949-07'), 15_062_619.8 / 9_096_439.1, 1e-3);
		expect(price('TW', '1945-08')!.tier).toBe('D');
	});

	it('the dollar in Taipei: the market’s in old money, the Bank of Taiwan’s in new', () => {
		near(fx('X-TWL', '1946-06')!.value, 103, 1e-6);
		near(fx('X-TWL', '1949-05')!.value, 233_000, 1e-6);
		for (const m of ['1947-03', '1947-04', '1947-05']) expect(fx('X-TWL', m)).toBeUndefined();
		near(fx('TWD', '1949-06')!.value, 5, 1e-6);
		near(fx('TWD', '1950-02')!.value, 7.5, 1e-6);
	});

	it('Seoul’s open market, whose two years agree with the yearly index within 4%', () => {
		near(ratio('KR', '1946-01', '1946-12'), 880 / 271, 1e-3);
		expect(price('KR', '1945-12')).toBeUndefined();
		const { values, start } = history.cpi.KR!;
		near(values[1947 - start]! / values[1946 - start]!, 16_901 / 6744, 0.04);
	});
});
