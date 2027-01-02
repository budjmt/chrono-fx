/**
 * Months for periods of high inflation that had only years (R-193): monthly prices from the United
 * Nations' and the League of Nations' bulletins, World Bank reports and an Ottoman index, and the parallel
 * market's dollar from Reinhart and Rogoff's workbook. Every table was read on its page image, and each year's months
 * compared with the yearly figure printed beside them or used here.
 *
 * What was searched without result is in docs/research/investigations/R-193-missing-months/REPORT.md.
 */
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { monthNumber } from '../../../src/lib/domain/period.js';
import type { CurrencyId, Year } from '../../../src/lib/domain/types.js';
import { book, type Citation, doc } from '../cite.js';
import type { Months } from '../monthly.js';
import { TROY_OUNCE } from './bullion.js';
import { MM_OCC, MM_OCC_MONTHLY_PRICES } from './burma-occupation.js';
import type { Hyperinflation } from './hyperinflations.js';
import { ID_OCC, ID_OCC_MONTHLY_PRICES } from './java-occupation.js';
import { KRAKOW_CITES, KRAKOW_MONTHS, KRAKOW_NOTE } from './krakow-prices.js';
import { BANK_OF_TAIWAN_MONTHS, TAIPEI_MARKET_MONTHS } from './midcentury-fx.js';
import { NORWAY_CITES, NORWAY_MONTHS } from './norway-prices.js';
import { type CuratedRates, run } from './older-inflations.js';
import { CO_PAPER } from './second-pass-prices.js';
import { TAIPEI_MONTHS } from './taiwan-prices.js';
import { MD_SN, TRANSNISTRIA_MONTHLY_PRICES, TRANSNISTRIA_MONTHLY_RATES } from './transnistria.js';
import { GOLD_DOLLARS_PER_POUND } from './us-mint.js';

/** Silver in a gulden of convention coin, in grams. */
const CONVENTION_GULDEN = 11.6928;

/** An index from each month's figure as a percentage of the month before; the month before the first is 100. */
const chain = (year: Year, steps: readonly number[]): Months => {
	let v = 100;
	return run(
		year,
		1,
		steps.map((s) => (v *= s / 100))
	);
};
const yearMeans = (values: Months, years: readonly Year[]): Record<Year, number> =>
	Object.fromEntries(
		years.map((y) => [
			y,
			Array.from({ length: 12 }, (_, i) => values.get(monthNumber(y, 1) + i)!).reduce(
				(a, b) => a + b,
				0
			) / 12
		])
	);

// ── Reinhart and Rogoff's parallel market ─────────────────────────────────────

const ROWS: Record<string, Record<string, [(number | null)[], (number | null)[]]>> = JSON.parse(
	readFileSync(resolve(dirname(fileURLToPath(import.meta.url)), 'reinhart-months.json'), 'utf8')
).rows;

/** The parallel rate from month `from` to month `to` ([year, month]), in units of `times` the workbook's. */
function parallel(
	currency: CurrencyId,
	area: string,
	from: [Year, number],
	to: [Year, number],
	note: string,
	times = 1,
	without: readonly [Year, number][] = []
): CuratedRates {
	const [a, b] = [monthNumber(...from), monthNumber(...to)];
	const left = new Set(without.map(([y, m]) => monthNumber(y, m)));
	const values: Months = new Map();
	for (let n = a; n <= b; n++) {
		const v = ROWS[area]![Math.floor(n / 12)]?.[1][n % 12];
		if (v != null && !left.has(n)) values.set(n, v * times);
	}
	return {
		currency,
		source: 'reinhart-parallel',
		values,
		tier: 'C',
		market: true,
		note: `The dollar’s price on the parallel market. ${note}`
	};
}

const IRAQ_GAP: [Year, number][] = [
	...[9, 10, 11, 12].map((m): [Year, number] => [1993, m]),
	[1994, 1],
	[1994, 2]
];
const NICARAGUA =
	'The official rate was 30 to over 100 times lower from 1985 to 1987, and about a third lower by 1991.';
const UGANDA = 'The official rate was between a quarter and two thirds of it.';

// ── The former Soviet republics, from the World Bank ──────────────────────────

/**
 * Kyrgyzstan, each month as a percentage of the month before, 1992–1994: World Bank report 14643-KG,
 * table 9-2A, column CPI (State Statistical Agency). Its averages give 1993 at 13.09 times 1992 and 1994 at
 * 3.781 times 1993. The Bank's 1995 handbook prints 1,311.5% for 1993 (table 8-1) and the report 378.1%
 * for 1994 (table 9-2C). The IMF's yearly index has 11.86 and 2.81.
 */
const KG_MONTHS = chain(1992, [
	...[257, 129.4, 115.8, 117.9, 104.3, 105.2, 108.2, 104.8, 126.9, 126.3, 122.8, 122.2],
	...[146.3, 139.9, 124.4, 116.6, 121.4, 117.1, 116.5, 119.6, 132.8, 133.1, 121.9, 115.7],
	...[112.8, 116.9, 107.4, 104.9, 103.5, 103.5, 102.8, 101.7, 100.2, 105, 103.2, 103.6]
]);
/** The averages of its months, for un-yearbooks.ts. */
export const KYRGYZ_CPI = yearMeans(KG_MONTHS, [1992, 1993, 1994]);

/** Statistical Handbook 1996, table 7-1, p. 433–434: each month as a percentage of the month before. */
const TJ_MONTHS = chain(1993, [
	...[119, 124.4, 134.6, 163.9, 133.7, 117.3, 131.8, 143, 136.4, 125.1, 163.2, 276.9],
	...[76.8, 95.6, 95.8, 103.1, 105.1, 102.7, 104, 105.9, 103.4, 106.6, 101.6, 104.7],
	...[113.3, 110.9, 117.9, 120.9, 127.9, 108.2, 106.7, 178.1, 162.9, 156.9, 123.1, 167.5],
	...[110.8, 119.6, 116, 102.8, 100.5]
]);

/**
 * The same table, pp. 465–466. Its 1993 is left out: from its months 1994 is 26.6 times 1993, and by the
 * IMF's yearly index 18.5. 1995 is 11.05 times 1994 by both.
 */
const TM_MONTHS = chain(1994, [
	...[125.5, 118.8, 135, 132.2, 115, 115, 120, 138.9, 125.6, 125.8, 115.5, 133.4],
	...[146.8, 121.1, 118.2, 111.7, 106.7, 99.6, 105.8, 123.5, 130.5, 132.9, 154.7, 155.7],
	...[162.5, 125, 119.1, 114.8, 108.5, 105.4, 103.6]
]);

/**
 * Uzbekistan: 1992 from the 1994 handbook, table 8-1, p. 712 (goods and services), and 1993–1995 from the
 * 1996 one, table 7-1, p. 533 and the next page. 1993 is 6.34 times 1992 by these months and by the yearly index.
 */
const UZ_MONTHS = chain(1992, [
	...[218.4, 157, 109.5, 127.1, 108.8, 100, 105.8, 105.5, 103.7, 118.2, 124.3, 114],
	...[127.9, 117.4, 107.3, 112.5, 109.3, 131.8, 114.5, 116, 108.1, 129.2, 144.5, 140.7],
	...[125.1, 123.5, 128.7, 143.8, 126.8, 134.4, 112.7, 107.5, 119, 120, 129.3, 111.7],
	...[115, 111.9, 107.3, 113.7, 105.9, 95.8, 96.7, 100.7, 105.3, 109, 104.3, 107.1]
]);

const FSU_1996 =
	'The national statistics, as the World Bank printed them: each month’s rise, chained.';

// ── The entries ───────────────────────────────────────────────────────────────

// ── Thailand in 1944 ──────────────────────────────────────────────────────────

/**
 * Cost of living in Bangkok, January to March 1944, 1938 = 100: the Ministry of Commerce's index, sent to the
 * foreign minister, Direk Jayanama, to use against Japan's demands for credit. From Direk's memoir by way of Batson
 * (1974), p. 96. The memoir's online text has 327.47 for February.
 *
 * It is the yearly index's own scale: it has 132 and 176.99 for 1941 and 1942, where that has 131 and 177. So the
 * months are set against 1938, and the other nine aren't known.
 */
const THAI_MONTHS = run(
	1944,
	1,
	[301.12, 327.46, 409.07].map((x) => x / 100)
);

// ── Italy in 1944 ─────────────────────────────────────────────────────────────

/**
 * Food prices in Rome and Milan, January to December 1944, 1938 = 100: Banca d'Italia, report for 1945, chart
 * on p. 123. No table of them is printed. Read at the centre of each month's bar on the image, where a pixel
 * is about 6 points, so to about 10 points; April in Rome, on the steepest stretch, to about 50.
 *
 * The bank calculated both alike, and says Italy's food stood a little over 30 times 1938 at the end of 1945
 * (p. 124): the same chart's average of the two cities for December 1945 is about 3,170.
 */
const ITALY_FOOD = {
	rome: [1210, 1450, 1785, 2650, 3755, 3210, 3060, 2875, 2975, 2960, 3010, 3095],
	milan: [690, 710, 805, 865, 970, 985, 970, 985, 1140, 1290, 1430, 1595]
};
/** The plain average of the two cities, which the front divided from June, when the Allies took Rome (derived). */
const ITALY_MONTHS = run(
	1944,
	1,
	ITALY_FOOD.rome.map((x, i) => (x + ITALY_FOOD.milan[i]!) / 2)
);

export const MISSING_MONTHS: Hyperinflation[] = [
	{
		// UN Monthly Bulletin, February 1948, table 64, p. 151. The months average to the 316 printed for the year.
		economy: 'AT',
		years: [1947, 1947],
		prices: {
			source: 'un-mbs-1948',
			values: run(1946, 4, [
				...[144, 144, 145, 155, 157, 160, 172, 181, 183],
				...[185, 197, 212, 215, 240, 241, 332, 383, 436, 446, 452, 455]
			]),
			tier: () => 'B',
			note: () =>
				'The cost of living in Vienna. Goods sold on the black market cost far more than it shows.'
		},
		rates: [
			parallel('ATS', 'AT', [1947, 1], [1947, 12], 'The official rate was 10 schillings all year.')
		]
	},
	{
		// UN Monthly Bulletin, September 1948, table 59, p. 150 (July 1946 on) and February 1948, p. 155 (March to
		// June 1946). January and February 1946 aren't printed. 1947's months average to its printed 2,508.
		economy: 'VN',
		years: [1946, 1946],
		prices: {
			source: 'un-mbs-1948',
			values: run(1946, 3, [
				...[1292, 1266, 1253, 1382, 1537, 1667, 1705, 1848, 1848, 1874],
				...[2108, 2298, 2359, 2410, 2402, 2378, 2522, 2552, 2706, 2784, 2769, 2802]
			]),
			tier: () => 'C',
			note: () => 'The cost of living in Saigon.'
		}
	},
	{
		// League of Nations Monthly Bulletin, February 1944, table 7. The months average to the 656 printed for the year.
		economy: 'IR',
		years: [1943, 1943],
		prices: {
			source: 'lon-mbs-1944',
			values: run(1942, 12, [392, 444, 513, 563, 683, 658, 632, 663, 709, 718, 745, 772, 778]),
			tier: () => 'B',
			note: () => 'The central bank’s cost-of-living index.'
		}
	},
	{
		// UN Monthly Bulletin, December 1953, table 53, p. 139. The months average to the 687 printed for the year.
		economy: 'PY',
		years: [1952, 1952],
		prices: {
			source: 'un-mbs-1953',
			values: run(1951, 10, [
				...[355, 361, 362],
				...[412, 435, 514, 604, 604, 632, 683, 817, 849, 846, 902, 951],
				...[1011, 1058, 1163, 1174, 1207, 1234, 1216, 1178]
			]),
			tier: () => 'B',
			note: () => 'The cost of living in Asunción.'
		},
		rates: [
			parallel(
				'PYG',
				'PY',
				[1952, 1],
				[1952, 12],
				'The official rate averaged 9.75 guaraníes, and there were several others.'
			)
		]
	},
	{
		// Terzi's table I, after Çavdar (1971), pp. 117–118: the Public Debt Administration's index, 1914 = 100.
		economy: 'TR',
		years: [1917, 1918],
		prices: {
			source: 'terzi-2023',
			values: run(1917, 1, [
				...[405, 475, 565, 580, 605, 670, 790, 800, 975, 1255, 1480, 1465],
				...[1645, 1640, 1700, 1860, 1730, 1850, 1905, 1920, 1860, 1485, 1675, 2205]
			]),
			tier: () => 'C',
			note: () =>
				'Consumer prices in Istanbul, from the Ottoman Public Debt Administration’s index.'
		}
	},
	{
		// Meisel (1994), appendix 1, p. 183, Bogotá. He heads the column pesos per pound sterling, but it is per
		// gold peso of five to the pound: for every year from 1886 to 1905 five times its average, over 4.8665, is within
		// 0.6% of Mejía and Parra's pesos per dollar (derived).
		economy: CO_PAPER,
		years: [1901, 1903],
		rates: [
			{
				currency: 'X-COB',
				source: 'meisel-1994',
				values: run(
					1901,
					1,
					[
						...[12.23, 13.4, 15.37, 18.5, 22.59, 21.72, 25, 26, 29, 49, 49, 47],
						...[42, 40, 42, 45, 42.5, 43.5, 47, 70, 110, 190, 110, 92],
						...[88, 80, 101, 104, 96, 99, 95, 93, 96, 106, 107, 101]
					].map((x) => (5 * x) / GOLD_DOLLARS_PER_POUND)
				),
				tier: 'C',
				market: true,
				note: 'The rate in Bogotá. The source calls it pesos per pound; its yearly averages match another source’s dollar rate if it counts a fifth of a pound, and it is converted that way here.'
			}
		]
	},
	{
		economy: MM_OCC,
		years: [1943, 1945],
		prices: MM_OCC_MONTHLY_PRICES
	},
	{
		economy: ID_OCC,
		years: [1944, 1945],
		prices: ID_OCC_MONTHLY_PRICES
	},
	{
		economy: MD_SN,
		years: [1999, 2000],
		prices: TRANSNISTRIA_MONTHLY_PRICES,
		rates: TRANSNISTRIA_MONTHLY_RATES
	},
	{
		// World Bank (1999), table 6, p. 109: March, June, September and December only. The yearly index is the average of
		// these four (un-yearbooks.ts), so an index of 1 is 1990's 458.825.
		economy: 'KH',
		years: [1990, 1993],
		prices: {
			source: 'wb-khm-1999',
			values: new Map(
				[
					...[293.2, 378.7, 558.9, 604.5],
					...[925, 1137.4, 1767.8, 1135.6],
					...[1360.6, 1971.1, 3224.3, 3143],
					...[6003.8, 5651.2, 4832.4, 4117]
				].map((v, i) => [monthNumber(1990, 3) + 3 * i, v / 458.825])
			),
			base: 1990,
			tier: () => 'C',
			note: () =>
				'The National Bank of Cambodia’s index, printed for the last month of each quarter only.'
		}
	},
	{
		// World Bank report 11371-SL (1993), table 9.2, Freetown, all items. The months average to the years printed
		// beside them (11,005, 23,215 and 47,047). No months were found for 1987 and 1988.
		economy: 'SL',
		years: [1987, 1991],
		prices: {
			source: 'wb-sle-1993',
			values: run(1989, 1, [
				...[7955, 8625, 8992, 9864, 10498, 10136, 10863, 11408, 11994, 12579, 14445, 14705],
				...[17240, 18873, 19419, 19929, 20755, 21627, 23802, 25397, 26891, 27157, 28335, 29158],
				...[34972, 37593, 37268, 37865, 38729, 42394, 46582, 51444, 53956, 58859, 62106, 62800]
			]),
			tier: () => 'B',
			note: () => 'Consumer prices in Freetown.'
		}
	},
	{
		// World Bank report 8249-VN (1990), table 2.4, p. 19: rises over the month before, on the free market. The general
		// index has no months before July 1987, and moves 21% apart from the yearly one; this moves 8% apart.
		economy: 'VN',
		years: [1986, 1988],
		prices: {
			source: 'wb-vnm-1990',
			values: new Map([
				[monthNumber(1986, 12), 100],
				...chain(
					1987,
					[
						...[11.8, 11.2, 11.4, 12.7, 13.2, 13.4, 13.5, 9, 7.9, 7, 6.1, 6.5],
						...[13.1, 21.2, 17.6, 24.2, 26.4, 15.1, 9.5, 10.3, 7.9, 6.3, 7.8, 3.4]
					].map((r) => 100 + r)
				)
			]),
			tier: () => 'C',
			note: () =>
				'Prices on the free market, from the General Statistics Office’s monthly rises. The state’s own prices moved at other times.'
		}
	},
	{
		economy: 'KG',
		years: [1992, 1994],
		prices: {
			source: 'wb-kgz-1995',
			values: KG_MONTHS,
			tier: () => 'C',
			note: () =>
				'The State Statistical Agency’s consumer prices, as the World Bank printed them: each month’s rise, chained.'
		}
	},
	{
		economy: 'TJ',
		years: [1993, 1996],
		prices: {
			source: 'wb-fsu-1996-prices',
			values: TJ_MONTHS,
			tier: () => 'C',
			note: () => FSU_1996
		}
	},
	{
		// The rates are the handbook's to July 1996 and the IMF's after it. The IMF's before that are the official ones:
		// 10 manats from April to October 1994, and 1,000 in March 1996 between 1,800 and 2,333.
		economy: 'TM',
		years: [1993, 1996],
		prices: {
			source: 'wb-fsu-1996-prices',
			values: TM_MONTHS,
			tier: () => 'C',
			note: () => FSU_1996
		},
		rates: [
			{
				currency: 'TMM',
				source: 'wb-fsu-1996-prices',
				values: run(1994, 1, [
					...[2, 2, 5.9, 33.5, 57, 57, 57, 66, 75, 75, 75, 220],
					...[220, 205, 195, 195, 195, 195, 195, 195, 347.5, 500, 975, 1971.7],
					...[2562.3, 2315.9, 2604.2, 3113.3, 3423.1, 3867.8, 4110]
				]),
				tier: 'C',
				market: true,
				note: 'The World Bank’s figure for the month, which it doesn’t describe. The official rate was far lower until 1996: 10 manats from April to October 1994.'
			},
			{
				currency: 'TMM',
				source: 'imf-fx',
				values: run(1996, 8, [4017, 4064, 4056, 4048, 4055]),
				tier: 'B'
			}
		]
	},
	{
		economy: 'UZ',
		years: [1992, 1995],
		prices: {
			source: 'wb-fsu-1996-prices',
			values: UZ_MONTHS,
			tier: () => 'C',
			note: () => FSU_1996,
			own: new Map(
				Array.from({ length: 12 }, (_, i) => [monthNumber(1992, 1) + i, { source: 'wb-fsu-1994' }])
			)
		}
	},
	{
		// Table 15, p. 86, the Federation's column, read on the page image. Republika Srpska, which used the Yugoslav
		// dinar, has its own.
		economy: 'BA',
		years: [1993, 1994],
		prices: {
			source: 'imf-cr-96-104',
			values: run(1993, 12, [
				35.5,
				...[48, 56.9, 61.3, 59.8, 68.1, 89.4, 109.9, 135.2, 112.2, 107.3, 90.5, 100]
			]),
			tier: () => 'D',
			note: () =>
				'Retail prices under siege and shortage, in the area the government held (the Federation from 1994). The IMF prints no month before December 1993.'
		}
	},
	{
		// Each month over the one before. Against the same months of 1981 they put 1982 at 2.002 times that year; the
		// yearly figure is 2.008. The rate is the official one, from the BIS.
		economy: 'PL',
		years: [1982, 1982],
		prices: {
			source: 'gus-cpi-months',
			values: chain(1982, [
				...[106.6, 136.3, 105.8, 103.1, 102.7, 100.9],
				...[103.9, 99.4, 100.3, 101.4, 100.9, 100.8]
			]),
			tier: () => 'A',
			note: () =>
				'The statistics office’s consumer prices: each month’s change, chained. Most prices were set by the state, and shortages hid part of the rise.'
		}
	},
	{
		economy: 'TH',
		years: [1944, 1944],
		prices: {
			source: 'batson-1974',
			values: THAI_MONTHS,
			tier: () => 'C',
			base: 1938,
			note: () =>
				'The Ministry of Commerce’s cost of living in Bangkok. It was prepared to argue against Japan’s demands for credit, and only these three months of 1944 are known.'
		}
	},
	{
		economy: 'IT',
		years: [1944, 1944],
		prices: {
			source: 'bancaditalia-1945',
			values: ITALY_MONTHS,
			tier: () => 'D',
			note: () =>
				'Food prices only, the average of Rome and Milan, read off a chart. The war drove them apart: food cost almost four times as much in Rome as in Milan in May, as the front drew near, and twice as much in December.'
		}
	},
	{
		economy: 'PL',
		years: [1940, 1944],
		prices: {
			source: 'hanke-gg-2020',
			values: KRAKOW_MONTHS,
			tier: () => 'D',
			note: () => KRAKOW_NOTE
		}
	},
	{
		// The yearly index is the bank's own average of these months.
		economy: 'NO',
		years: [1812, 1813],
		prices: {
			source: 'norges-bank-cpi',
			values: NORWAY_MONTHS,
			tier: () => 'C',
			measures: 'wholesale',
			note: () =>
				'Wholesale prices, mostly the Bergen brokers’ quotations, evened out for the season. The old rigsdaler was changed for a new one in 1813, six to one; the index counts them as the same money.'
		}
	},
	{
		// The yearly index is these months' average, and so are the yearly rates (R-174).
		economy: 'TW',
		years: [1945, 1950],
		prices: {
			source: 'wu-1992',
			values: TAIPEI_MONTHS,
			tier: () => 'C',
			measures: 'wholesale',
			note: () =>
				'Wholesale prices in Taipei. They were mostly official prices until August 1945, when the index rose almost fivefold in a month. It runs on through the change of money in June 1949, 40,000 to one.'
		},
		rates: [
			{
				currency: 'X-TWL',
				source: 'lin-2013',
				values: TAIPEI_MARKET_MONTHS,
				tier: 'C',
				market: true,
				note: 'What a dollar sold for on the market in Taipei. None is printed for March, April and May 1947.'
			},
			{
				currency: 'TWD',
				source: 'lin-2013',
				values: BANK_OF_TAIWAN_MONTHS,
				tier: 'C',
				note: 'The Bank of Taiwan’s selling rate at the end of the month. A dollar cost more on the market.'
			}
		]
	},
	{
		// Table 1, p. 26, read on the page image; August 1945 = 100. 1947 averages 2.51 times 1946, against 2.59 in the yearly
		// index. Table 9's wholesale index rises 3.1 times. 1945 has no months but the base.
		economy: 'KR',
		years: [1945, 1947],
		prices: {
			source: 'skig-1947',
			values: run(1946, 1, [
				...[271, 328, 508, 527, 462, 519, 559, 620, 647, 689, 734, 880],
				...[1185, 1405, 1392, 1266, 1212, 1214, 1315, 1395, 1444, 1476, 1681, 1916]
			]),
			tier: () => 'C',
			note: () =>
				'Open-market prices of 26 everyday goods in Seoul, gathered by the Bank of Chosun. Each counts the same, so it isn’t weighted by what families spent.'
		}
	},
	// Exchange rates only, for a period whose prices are known by year.
	{
		// What people paid in Cuba, off a chart of each day's rate to 25 October. The dollar's line was measured on the image,
		// where a peso is 12.4 pixels; where the card dollar's line covers it, that one was used, to the middle of June. The
		// chart's key hides 15 August to 18 September: a straight line from 60 to 64. Check: the text has the gap over
		// the official 24 at 166% in January and 279% in October, which are 40 and 67 pesos.
		economy: 'CU',
		years: [2021, 2021],
		rates: [
			{
				currency: 'CUP',
				source: 'miranda-2021',
				values: run(2021, 1, [43.6, 47.6, 48.4, 50.9, 58.3, 61.8, 60, 60.6, 63.5, 65.7]),
				tier: 'C',
				market: true,
				note: 'What a dollar cost in cash on Cuba’s informal market, read off a chart of elTOQUE’s daily figures, which ends on 25 October. The official rate was 24.'
			}
		]
	},
	{
		// Bohlin 2010, tables A7.10a (kronor for 100 marks, p. 391) and A7.2 (kronor to the dollar, p. 373). February to April,
		// the months of the civil war, are blank. The nine average 7.97 marks, against 8.10 for the year.
		economy: 'FI',
		years: [1918, 1918],
		rates: [
			{
				currency: 'X-FIR',
				source: 'bohlin-2010-ch7',
				values: new Map(
					(
						[
							[1, 45.87, 3.02],
							[5, 46.96, 2.96],
							[6, 41.77, 2.91],
							[7, 34.86, 2.82],
							[8, 35.26, 2.83],
							[9, 34.22, 3.02],
							[10, 35.58, 3.39],
							[11, 41.98, 3.55],
							[12, 38.79, 3.48]
						] as const
					).map(([m, marks, dollar]) => [monthNumber(1918, m), (100 * dollar) / marks])
				),
				tier: 'C',
				note: 'By way of Sweden: what 100 marks and a dollar each cost in kronor. There was no quotation from February to April, during the civil war.'
			}
		]
	},
	{
		// SEEMHN's workbook Data_6_ROMANIA.xlsx, sheet "RO data tables M", table RO 3_M, column AJ (RO3G_M): the National
		// Bank's rate with the premium. It starts in May 1945. Each year's months average to its yearly rate.
		economy: 'RO',
		years: [1945, 1947],
		rates: [
			{
				currency: 'X-ROE',
				source: 'seemhn',
				values: run(1945, 5, [
					...[3643.6, 3643.6, 3643.6, 3643.6, 3643.6, 3643.6, 3643.6, 3643.6],
					...[3643.6, 10555.6, 10555.6, 14357.2, 15739.6, 15739.6],
					...[15739.6, 15739.6, 15739.6, 17105.2774, 30427.6, 30427.6],
					...[30427.6, 30427.6, 72923.0839, 150187.6, 150187.6, 290187.6, 450187.6]
				]),
				tier: 'D',
				note: 'The National Bank’s rate with its premium, which it raised in steps behind prices. People paid more for a dollar.'
			}
		]
	},
	{
		// Each month is the median of the 24 to 55 markets with a reading; the file's own "Market Average" rows have gaps.
		// The years average 1,907, 3,351, 4,375, 10,486 and 14,695. The Syrian Center for Policy Research has 1,935, 3,393,
		// 4,392 and 10,565 for 2020–23.
		economy: 'SY',
		years: [2020, 2024],
		rates: [
			{
				currency: 'X-SYL',
				source: 'wb-rtfx-syr',
				values: run(2020, 1, [
					...[1025, 1033.8, 1078.2, 1255.6, 1584.5, 2517],
					...[2234, 2166.7, 2213, 2332.2, 2645.3, 2803],
					...[2901.6, 3305, 4029, 3248.3, 3109.2, 3156.2],
					...[3204.4, 3321.1, 3460, 3463.6, 3481, 3530.7],
					...[3582, 3644.8, 3855.5, 3875.7, 3930.7, 3979.2],
					...[4027.7, 4342.7, 4561.2, 5055.2, 5444.4, 6205.5],
					...[6900, 7045.3, 7422, 7460, 8728.6, 8868.2],
					...[10799.8, 13283.2, 13674.6, 13528.9, 13971.2, 14148.7],
					...[14773.6, 14942.9, 14017.9, 14445.8, 14971, 14875],
					...[14898.9, 14778.8, 14750, 14853.3, 14946.7, 14083.3]
				]),
				tier: 'C',
				market: true,
				note: 'What a dollar cost on Syria’s markets: the middle figure of the 24 to 55 markets surveyed that month. The official rate was 436.5 until June 2020, then 1,256 to the end of 2021 and 2,512.5 in 2022.'
			}
		]
	},
	{
		// Beer 1877, p. 395: Vienna gulden for 100 of Augsburg's, which were convention coin (11.6928 g of silver a
		// gulden). January to March are printed in the new money too: a fifth of the Bankozettel's 882¼, 835 5/16 and
		// 819 1/16 on p. 397. The twelve average the printed 219, or 5.826 an ounce, against Pribram's 5.818 for the year.
		economy: 'AT',
		years: [1811, 1811],
		rates: [
			{
				currency: 'X-AHG',
				quotedIn: 'XAG',
				source: 'beer-1877',
				values: run(
					1811,
					1,
					[178, 168, 169, 181, 213, 264, 285, 260, 249, 230, 214, 217].map(
						(per100) => ((per100 / 100) * TROY_OUNCE) / CONVENTION_GULDEN
					)
				),
				tier: 'C',
				market: true,
				note: 'The exchange on Augsburg, in Vienna’s paper gulden for 100 in silver coin. All in the new notes (Wiener Währung), though until 15 March the old ones were still in use, at five for one.'
			}
		]
	},
	{
		// The markers of figure 3-4 (1), p. 107: won for a kilogram of rice over dollars for one, measured on the image
		// (52 won and 0.008 dollars to a pixel) and rounded to 50. They average 3,188, against the year's 3,210.
		economy: 'KP',
		years: [2011, 2011],
		rates: [
			{
				currency: 'KPW',
				source: 'kdi-2024-06',
				values: run(2011, 1, [
					...[3250, 3050, 2950, 2900, 2950, 2900],
					...[2750, 2750, 2900, 3100, 3900, 4850]
				]),
				tier: 'D',
				market: true,
				note: 'What a dollar cost on the markets of Pyongyang, Sinuiju and Hyesan, read off a chart by the Korea Development Institute from the price of rice in won and in dollars. The official rate was 96.'
			}
		]
	},
	{
		// 1991 is 6.7 dinars here and 10 in the yearly figure; 1992 and 1995 agree within a tenth.
		economy: 'IQ',
		years: [1991, 1995],
		rates: [
			parallel(
				'IQD',
				'IQ',
				[1991, 1],
				[1995, 12],
				'The official rate stayed at 0.31 dinars. September 1993 to February 1994 are left out: the source’s figures jump tenfold, then fall back to a hundredth.',
				1,
				IRAQ_GAP
			)
		]
	},
	{
		economy: 'LA',
		years: [1985, 1985],
		rates: [parallel('LAK', 'LA', [1985, 1], [1985, 12], 'The official rate was 55 kip.')]
	},
	{
		// The reforms of 15 February 1988 (1,000 to 1) and 30 April 1991 (5,000,000 to 1). July 1988's
		// 4,500 stands between 200 and 755: a slip, left out.
		economy: 'NI',
		years: [1985, 1991],
		rates: [
			parallel('X-NIR', 'NI', [1985, 1], [1988, 1], NICARAGUA, 5e9),
			parallel('NIC', 'NI', [1988, 2], [1991, 4], NICARAGUA, 5e6, [[1988, 7]]),
			parallel('NIO', 'NI', [1991, 5], [1991, 12], NICARAGUA)
		]
	},
	{
		economy: 'UG',
		years: [1981, 1981],
		rates: [parallel('UGS', 'UG', [1981, 1], [1981, 12], UGANDA, 100)]
	},
	{
		// The reform of 15 May 1987 (100 to 1): May is in the new shilling.
		economy: 'UG',
		years: [1985, 1988],
		rates: [
			parallel('UGS', 'UG', [1985, 1], [1987, 4], UGANDA, 100),
			parallel('UGX', 'UG', [1987, 5], [1988, 12], UGANDA)
		]
	}
];

export const MISSING_MONTHS_CITES: { label: string; cite: Citation }[] = [
	{
		label: 'Months, TH 1944',
		cite: book('batson-1974', 96, ['301.12', '327.46', '409.07'])
	},
	{
		label: 'Months, TH 1944, whose index it is',
		cite: book(
			'batson-1974',
			96,
			'showed that taking 1938 as the base year(= 100) the cost of living index'
		)
	},
	{
		label: 'Months, IT 1944, the chart of Rome and Milan',
		cite: book('bancaditalia-1945', 123, 'Un indice calcolato con criteri omogenei per le')
	},
	{
		label: 'Months, IT 1944, food in all Italy at the end of 1945',
		cite: book('bancaditalia-1945', 124, '30 volte il livello del 1938')
	},
	{
		label: 'Months, KR 1946–47',
		cite: book('skig-27', 26, ['Composite Index Numbers of Retail Prices for', 'August 1945 = 100'])
	},
	{
		label: 'Months, KR 1946–47, the goods and the averaging',
		cite: book(
			'skig-27',
			25,
			'open market prices on 26 major items used from day to day by Korean fam'
		)
	},
	{
		label: 'Months, AT 1947',
		cite: book('un-mbs-1948-02', 151, 'Cost of living in Vienna; base: April 1938 = 100')
	},
	{
		label: 'Months, VN 1946, March to June',
		cite: book('un-mbs-1948-02', 155, 'Cost of living in Saigon')
	},
	{
		label: 'Months, VN 1946–47',
		cite: book('un-mbs-1948-09', 150, ['2,108', '2,298', '2,508'])
	},
	{
		label: 'Months, IR 1943',
		cite: book('lon-mbs-1944-02', 16, 'Index Numbers of the Cost of Living')
	},
	{ label: 'Months, PY 1952', cite: book('un-mbs-1953-12', 139, ['Paraguay', '951']) },
	{
		label: 'Months, TR 1917–18',
		cite: book('terzi-2023', 297, ['bu indekste 1914=100', 'Ocak 405 1645', 'Aralık 1465 2205'])
	},
	{
		label: 'Months, CO-PAP 1901–03',
		cite: book('meisel-1994', 183, ['12,23', '190,00', '101,00'])
	},
	{ label: 'Months, SL 1989–91', cite: book('wb-sle-1993', 144, ['28335', '29,158']) },
	{
		label: 'Months, VN 1987–88',
		cite: book('wb-vnm-1990', 19, 'percentage change over the previous month')
	},
	{
		label: 'Months, KG 1992–94',
		cite: book('wb-kgz-1995', 122, ['257.0', '129.4', '146.3', '112.8'])
	},
	{
		label: 'Months, KH 1990–93',
		cite: book('wb-khm-1999', 109, ['3224.3', '6003.8', '1767.8'])
	},
	{
		label: 'CPI KG 1993 (a check)',
		cite: book('wb-fsu-handbook-1995', 301, '1311.5')
	},
	{ label: 'Months, TJ 1993–96', cite: book('wb-fsu-handbook-1996', 433, ['6,831.3', '276.9']) },
	{ label: 'Months, TM 1994–96', cite: book('wb-fsu-handbook-1996', 465, ['1,427.9', '33.5']) },
	{
		label: 'Months, UZ 1993–95 (printed p. 533; the scan runs two pages ahead there)',
		cite: book('wb-fsu-handbook-1996', 535, ['1,217.0', '984.9'])
	},
	{
		label: 'Months, PL 1982',
		cite: doc('gus-cpi-months', [
			'1982 106,6 136,3 105,8 103,1 102,7 100,9 103,9 99,4 100,3 101,4 100,9 100,8',
			'1982 153,2 206,4 210,7'
		])
	},
	{
		label: 'Months, AT 1811',
		cite: doc('beer-1877', ['Wechselcours auf Augsburg', '178 225 140', '169 255 139', '285 216'])
	},
	{ label: 'Months, SY 2020–24', cite: doc('wb-rtfx-syr', 'exchange_rate_unofficial') },
	...KRAKOW_CITES,
	...NORWAY_CITES,
	{
		label: 'Months, CU 2021 (and its chart)',
		cite: doc('miranda-2021', [
			'Evolution of the exchange rate of the Cuban peso (CUP) in the informal market',
			'has increased from 166% in early January 2021 to 279% in October of that year'
		])
	},
	{
		label: 'Months, FI 1918, kronor for 100 marks',
		cite: book('edvinsson-2010-vol1', 391, ['Monthly exchange rates on Finland', '46.96', '34.22'])
	},
	{
		label: 'Months, FI 1918, kronor to the dollar',
		cite: book('edvinsson-2010-vol1', 373, 'Monthly exchange rates on USA. SEK per USD')
	},
	{
		label: 'Months, RO 1945–47: the series in the workbook',
		cite: book('seemhn-romania-2014', 252, ['US dollar', 'Dec. 1935–Aug. 1947'])
	},
	{ label: 'Months, BA 1993–94', cite: book('imf-bosnia-1996', 86, ['35.5', '135.2', '181.9']) },
	{
		label: 'Months, KP 2011',
		cite: book('kdi-2024-06', 107, '북한 시장 및 중국 시장 쌀 가격 추이')
	},
	{ label: 'Months, UZ 1992', cite: book('wb-fsu-handbook-1994', 712, ['218.4', '157.0', '124.3']) }
];
