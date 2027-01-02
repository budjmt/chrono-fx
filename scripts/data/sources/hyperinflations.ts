/**
 * Monthly prices and exchange rates of hyperinflations no database covers, hand-transcribed and
 * checked against the page images (docs/m6-spec.md §3.1).
 */
import { monthNumber } from '../../../src/lib/domain/period.js';
import type { CurrencyId, EconomyId, Year } from '../../../src/lib/domain/types.js';
import { citeText, read } from '../cite.js';
import type { MonthlyPrices, Months } from '../monthly.js';
import { RUPIAH_BE_1967, RUPIAH_BE_NOTE, WB_RUPIAH_1967 } from './rupiah-1967.js';
import { US_CON_MONTHLY_PRICES } from './continental-prices.js';
import { CONTINENTAL_MONTHLY_RATES } from './phillips.js';
import { CSA_MONTHLY_PRICES, CSA_MONTHLY_RATES } from './schwab.js';
import { PH_OCC_MONTHLY_PRICES, PH_OCC_MONTHLY_RATES } from './philippines-occupation.js';
import { MY_OCC_MONTHLY_PRICES, MY_OCC_MONTHLY_RATES } from './malaya-occupation.js';
import {
	CN_CC_MONTHLY_PRICES,
	CN_MC_MONTHLY_PRICES,
	CN_NC_MONTHLY_PRICES
} from './china-occupation.js';
import { CN_MONTHLY_PRICES } from './china-inflation.js';
import {
	AT_RATES,
	CN_RATES,
	type CuratedRates,
	GR_PRICES,
	GR_RATES,
	HU_1920S_PRICES,
	HU_1920S_RATES,
	PL_1920S_PRICES,
	PL_RATES,
	run
} from './older-inflations.js';
import { MISSING_MONTHS } from './missing-months.js';
import { AT_1919_RATES, EE_1919_RATES, HU_1919_RATES } from './gap-years-fx.js';
import {
	BOLIVIA_PESO,
	BOLIVIANO_MONTHS,
	CEDI_1983,
	COUPON_AUGUST,
	COUPON_AUGUST_NOTE,
	COUPON_OFFICIAL_MONTHS,
	COUPON_OFFICIAL_NOTE,
	COUPON_STREET_MONTHS,
	COUPON_STREET_NOTE,
	SURINAME_MONTHS
} from './gap-years-r174.js';
import { RU_MONTHLY_PRICES, RU_MONTHLY_RATES } from './soviet.js';
import { PRIMORYE_MONTHLY } from './civil-war-roubles.js';
import { CHITA_MONTHLY, FER_MONTHLY } from './far-east-roubles.js';
import { HT_WAR_RATES } from './haiti-war.js';
import { LODZ_GHETTO, LODZ_MONTHLY } from './ghetto-money.js';
import { SO_SL, SOMALILAND_MONTHS } from './somaliland.js';
import { CHILE_CPI_MONTHS } from './corrected-prices.js';
import { VE_MONTHLY_RATES } from './venezuela-parallel.js';

export type { CuratedRates };

export interface Hyperinflation {
	economy: EconomyId;
	/** Covered as one period whatever the yearly figures show (which may be missing). */
	years: [from: Year, to: Year];
	/** None where a database has the months. */
	prices?: MonthlyPrices;
	rates?: CuratedRates[];
}

const MONTH_END =
	'A figure for the last day of the month: at this pace it can be many times the month’s average.';

/** The mark's rate in Berlin: marks per dollar, averages of the month. */
const BERLIN_MONTHS = run(1920, 1, [
	...[64.8, 99.11, 83.89, 59.64, 46.48, 39.13, 39.48, 47.74, 57.98, 68.17, 77.24, 73.0],
	...[64.91, 61.31, 62.45, 63.53, 62.3, 69.36, 76.67, 84.31, 104.91, 150.2, 262.96, 191.93],
	...[191.81, 207.82, 284.19, 291.0, 290.11, 317.44, 493.22, 1134.56],
	...[1465.87, 3180.96, 7183.1, 7589.27],
	...[17972, 27918, 21190, 24457, 47670, 109996, 353412, 4620455],
	...[98860e3, 25260e6, 2193600e6, 4200000e6]
]);

/** The national cost-of-living index, 1913/14 = 1, from its first month. */
const REICH_COST_OF_LIVING = run(1920, 2, [
	...[8.47, 9.56, 10.42, 11.02, 10.83, 10.65, 10.23, 10.15, 10.71, 11.18, 11.58],
	...[11.79, 11.47, 11.38, 11.27, 11.2, 11.67, 12.5, 13.33, 13.74, 15.04, 17.75, 19.28],
	...[20.41, 24.49, 28.97, 34.36, 38.03, 41.47, 53.92, 77.65, 133.19, 220.66, 446.1, 685.06],
	...[1120.27, 2643, 2854, 2954, 3816, 7650, 37651, 586045, 15.0e6, 3657e6, 657e9, 1247e9]
]);

/**
 * Yugoslavia: monthly retail prices (previous month = 100), Bukvić and Ilić (1996), reprinted in
 * Panić (2023), tables 5 and 7, pp. 33–37. The yearly averages rise 95.4-fold in 1992 and
 * 1.145 × 10¹²-fold in 1993, as in Bogetić, Dragutinović and Petrović (2022).
 */
const YU_RISES = [
	...[141.5, 113.6, 105.2, 102.8, 100.2, 99.7, 102.2, 101.9, 107.1, 108.1, 103.0, 102.7],
	...[105.6, 109.2, 103.2, 104.9, 111.4, 110.3, 105.8, 108.0, 114.4, 119.0, 118.9, 118.2],
	...[129.1, 150.7, 141.9, 177.5, 180.8, 202.3, 162.0, 142.4, 164.4, 149.8, 133.3, 146.6],
	...[200.6, 311.8, 325.8, 214.1, 305.2, 466.7, 531.6, 1980.6, 743.2, 1995.6, 20290.1, 178982.0],
	...[313563658.0, 2243.3, 93.3, 99.6, 99.7, 98.6, 98.7, 99.5, 100.2, 101.4, 107.0, 102.5]
];
let level = 1;
/** December 1989 = 1, in the dinar of 1990 throughout. */
export const YU_PRICES = run(
	1990,
	1,
	YU_RISES.map((x) => (level *= x / 100))
);

/**
 * Yugoslavia 1987–89 (R-027): monthly rises in retail prices, %, read off a printed chart to about one
 * point (Rocha 1991, World Bank WPS 752, figure 8, p. 24). The yearly averages rise 2.908 and 13.575
 * times, against 2.950 and 13.520 in the yearly index.
 */
const YU_CHART_RISES = [
	...[6, 7, 8, 4.6, 6.2, 7.4, 5.1, 13.5, 9, 13.3, 15.1, 6.2],
	...[2.9, 5.4, 6.2, 7.2, 3.5, 19.9, 8.4, 14, 15, 20.3, 14.8, 13.3],
	...[13.5, 19.9, 16.7, 24.9, 23.1, 29.2, 34.3, 27.9, 52.1, 52.4, 40.6, 60]
];
/** December 1989 = 1, like YU_PRICES. */
const YU_CHART = (() => {
	let v = 1;
	const levels = YU_CHART_RISES.map((x) => (v *= 1 + x / 100));
	return run(
		1987,
		1,
		levels.map((x) => x / v)
	);
})();

/**
 * Dinars per Deutsche Mark on Belgrade's black market at the end of each month, in the dinar of
 * July 1992 (10 of 1990) throughout, from December 1990. No table of them has been published.
 * These were read from the curves in Nielsen (2004), figure 1, which plots Petrović and
 * Mladenović's data as vector graphics: the monthly changes to October 1993 (panel f), then the
 * level (panel e). The price curve beside them, read the same way, gives the known rises to
 * within about 3%. The level starts at 9.06 dinars of 1990, where the official rate was 9, and
 * ends at 16.8 million of the last dinar, where the new one replaced 12 million at a mark each.
 */
export const YU_MARK_ENDS = [
	0.906,
	...[1.04, 1.09, 1.22, 1.39, 1.66, 1.83, 2.09, 2.4, 3.33, 4.06, 4.57, 8.63],
	...[11.2, 14.2, 34.1, 56, 83.5, 153, 219, 286, 301, 419, 1020, 1840],
	...[4410, 14400, 24600, 71800, 410000, 1.38e6, 2.35e7, 2.55e8, 2.24e9, 8.16e10, 4.92e13, 3.91e18],
	1.68e22
];
/**
 * A month's average, between the rates at its start and end, rising evenly (in proportion).
 * January 1994 is to the 23rd.
 */
export const YU_MARK = run(
	1991,
	1,
	YU_MARK_ENDS.slice(1).map((b, i) => {
		const a = YU_MARK_ENDS[i]!;
		return (b - a) / Math.log(b / a);
	})
);
/**
 * What the Belgrade daily Politika gave for a mark on the black market, in the dinar of the day
 * (Torkildsen's appendix A; 1 July 1992 is still in the old dinar). They check the graph: 21 of
 * the 23 are within 13% of it, half within 4%. They are single days, and stop before the worst
 * months, so the graph's months are kept.
 */
export const POLITIKA_MARK: [day: string, dinars: number][] = [
	['1991-10-01', 22.1],
	['1991-11-01', 39],
	['1991-11-29', 45],
	['1992-01-03', 85],
	['1992-02-01', 110],
	['1992-02-10', 115],
	['1992-03-01', 142],
	['1992-04-01', 335],
	['1992-04-29', 550],
	['1992-06-01', 830],
	['1992-06-19', 1170],
	['1992-06-25', 1300],
	['1992-07-01', 1500],
	['1992-07-30', 230],
	['1992-09-01', 300],
	['1992-10-01', 295],
	['1992-10-30', 410],
	['1992-11-28', 820],
	['1993-01-16', 2800],
	['1993-03-09', 19000],
	['1993-04-01', 28000],
	['1993-05-04', 90000],
	['1993-06-01', 400000]
];
export const POLITIKA_CITE = read(
	'Politika (Belgrade), in Torkildsen, M. Second expert report, Prosecutor v. Slobodan Milošević (IT-02-54), International Criminal Tribunal for the former Yugoslavia, appendix A (Serbian version)',
	'https://www.icty.org/x/cases/slobodan_milosevic/prosexp/bcs/mil-rep-tor2-02111b.htm',
	'Za kurs crne berze isključivi izvor je'
);
/** The month's last quote, as a sentence for its note. */
const politikaNote = (m: number): string => {
	const last = POLITIKA_MARK.findLast(
		([d]) => monthNumber(Number(d.slice(0, 4)), Number(d.slice(5, 7))) === m
	);
	if (!last) return '';
	const day = new Date(last[0]).toLocaleDateString('en-GB', {
		day: 'numeric',
		month: 'long',
		year: 'numeric',
		timeZone: 'UTC'
	});
	return ` The Belgrade newspaper Politika gave ${last[1].toLocaleString('en-GB')} dinars to the mark on ${day}. ${citeText(POLITIKA_CITE)}`;
};
/** The National Bank's official rate, averaged by days, in the dinar of the month. */
const YU_OFFICIAL = run(1991, 1, [
	...[9, 9, 9, 10.3333, 13, 13, 13, 13, 13, 13, 13, 13],
	...[23.0645, 82.2138, 84.7419, 150.167, 200, 200],
	...[133.819, 137.423, 137.931, 135.74, 287.857, 473.982],
	...[464.329, 457.377, 454.838, 22576.6, 46860.1, 440812, 3363280, 41245400, 162857000],
	...[912.767, 3410100, 120917e6],
	2355900
]);
/** Deutsche Marks per US dollar, monthly averages (BIS). */
const MARK_DOLLAR = run(1991, 1, [
	...[1.50956, 1.48031, 1.60479, 1.70429, 1.71689, 1.7849],
	...[1.78875, 1.74502, 1.69779, 1.69046, 1.62353, 1.56695],
	...[1.57641, 1.6194, 1.661, 1.64827, 1.62072, 1.57415],
	...[1.49031, 1.45163, 1.44704, 1.48291, 1.58733, 1.58138],
	...[1.61569, 1.64285, 1.64664, 1.59559, 1.60633, 1.6519],
	...[1.71376, 1.69548, 1.62156, 1.63842, 1.70051, 1.71056],
	1.74273
]);

/** The same for 1990, when the official rate was 7 dinars all year. */
const MARK_1990 = [
	...[1.692, 1.67558, 1.70486, 1.68807, 1.66277, 1.6839],
	...[1.63949, 1.57126, 1.56949, 1.52446, 1.48641, 1.49428]
];

/** The four dinars: first and last month, and how many dinars of 1990 each was worth. */
const YU_DINARS: [CurrencyId, from: number, to: number, unit: number][] = [
	['YUN', monthNumber(1991, 1), monthNumber(1992, 6), 1],
	['YUR', monthNumber(1992, 7), monthNumber(1993, 9), 10],
	['X-YUO', monthNumber(1993, 10), monthNumber(1993, 12), 1e7],
	['X-YUG', monthNumber(1994, 1), monthNumber(1994, 1), 1e16]
];

const yuUnit = (m: number) => YU_DINARS.find(([, a, b]) => a <= m && m <= b)![3];
/** In the dinar of the month. */
const yuRate = (m: number) => (YU_MARK.get(m)! * 10 * MARK_DOLLAR.get(m)!) / yuUnit(m);

/** The year's black-market rate: the mean of its months, in the last dinar of the year. */
export function yugoslavYear(year: Year): number {
	const last = yuUnit(monthNumber(year, 12));
	const months = Array.from({ length: 12 }, (_, i) => monthNumber(year, 1) + i);
	return months.reduce((sum, m) => sum + (yuRate(m) * yuUnit(m)) / last, 0) / 12;
}

export const YU_RATE_NOTE =
	'The black market’s Deutsche Mark in Belgrade, read from a published graph, at the mark’s average dollar rate.';

const yugoslavRates = (): CuratedRates[] =>
	YU_DINARS.flatMap(([currency, from, to]) =>
		Array.from({ length: to - from + 1 }, (_, i) => {
			const m = from + i;
			const official = (YU_OFFICIAL.get(m)! * yuUnit(m)) / 10;
			const times = YU_MARK.get(m)! / official;
			return {
				currency,
				source: 'nielsen-2004',
				values: new Map([[m, yuRate(m)]]),
				// The level's curve is read to about a tenth; the changes' to a few per cent.
				tier: m > monthNumber(1993, 10) ? ('D' as const) : ('C' as const),
				note: `${YU_RATE_NOTE} ${
					times < 1.05
						? 'The official rate was about the same.'
						: `A mark cost ${times < 10 ? times.toFixed(1) : times.toFixed(0)} times as much as at the official rate.`
				}${politikaNote(m)}`
			};
		})
	);

const ZW_PRICES: Months = (() => {
	const monthly = [50.54, 100.7, 55.4, 86.2, 31.6, 11.8, 38.7, 135.62, 131.42, 240.06];
	const in2008 = [120.83, 125.86, 281.29, 212.54, 433.4, 839.3, 2600.24];
	const out = run(2007, 2, [1]);
	let v = 1;
	for (const [i, x] of [...monthly, ...in2008].entries())
		out.set(monthNumber(2007, 3) + i, (v *= 1 + x / 100));
	out.set(monthNumber(2007, 1), out.get(monthNumber(2008, 1))! / (1 + 100580.16 / 100));
	const yearly = [9.69e9, 4.71e11, 3.84e18, 8.97e22];
	for (const [i, x] of yearly.entries())
		out.set(monthNumber(2008, 8) + i, out.get(monthNumber(2007, 8) + i)! * (1 + x / 100));
	return out;
})();

/**
 * Zimbabwe's parallel rate, first dollars per US dollar, 2001–2004: read off the coordinates of a chart
 * drawn as vectors, to about 50 dollars (IMF Country Report 05/359, p. 25, "Parallel Exchange Rate (Z$/US$,
 * left scale)"). The chart names no source (R-025).
 */
const ZW_CHART = [
	...[100, 100, 110, 120, 130, 120, 170, 320, 220, 280, 310, 340],
	...[350, 320, 290, 300, 430, 450, 700, 700, 830, 1110, 1580, 1620],
	...[1670, 1580, 1420, 1450, 1950, 2440, 3510, 5300, 5680, 5970, 5950, 4880],
	...[4190, 4620, 4880, 5110, 5760, 6360, 6870, 7350, 7370, 7870, 8730, 8570]
];
const ZW_CHART_TO = 2004;

/**
 * Wikipedia, "Zimbabwean dollar (1980–2009)", "Exchange rate history": one US dollar on the
 * parallel market, by month from January 2005, in first dollars until July 2006. Several dates in a
 * month are averaged, as are ranges; null where the article has none. A chart of the Reserve Bank's in
 * IMF Country Report 09/139 (figure 1, p. 8) supports the size of 2006–08.
 */
const ZW_PRESS: (number | null)[] = [
	...[6400, null, 14000, null, 20000, null, 35000, 45000, 75000, 90000, 90000, 96000],
	...[118750, 182500, 212500, 225000, 305000, 357500, 500000],
	...[625, 1100, 1500, 2050, 3000].map((x) => 1000 * x)
];
const ZW_FROM = monthNumber(2005, 1);
/** With the months between filled in at a steady pace. */
const ZW_EARLY: Months = new Map(
	ZW_PRESS.map((v, i): [number, number] => {
		if (v !== null) return [ZW_FROM + i, v];
		let [a, b] = [i, i];
		while (ZW_PRESS[a] === null) a--;
		while (ZW_PRESS[b] === null) b++;
		const [x, y] = [ZW_PRESS[a]!, ZW_PRESS[b]!];
		return [ZW_FROM + i, x * (y / x) ** ((i - a) / (b - a))];
	})
);

/**
 * The same article for 2007–08, in second dollars until July 2008 and third dollars from August.
 * October 2008 is the 28th and November the 8th. Prices in dollars at these rates stay within a
 * factor of about 10 of January 2007's until August 2008; at the official rates they run to
 * hundreds of times it.
 */
const ZW_MARKET: [CurrencyId, Year, number, number[]][] = [
	['ZWD', 2005, 1, [...ZW_EARLY.values()].slice(0, 19)],
	[
		'X-ZWN',
		2006,
		8,
		[
			...[...ZW_EARLY.values()].slice(19).map((x) => x / 1000),
			...[4800, 7500, 26000, 35000, 50000, 400000, 300000, 200000, 600000, 1e6, 1.5e6, 4e6],
			...[6e6, 16e6, 70e6, 100e6, 777.5e6, 40928e6, 758530e6]
		]
	],
	['ZWR', 2008, 8, [1780, 590000, 251e9, 669e9]]
];

export const ZW_YEAR_NOTE =
	'The parallel market’s rate, averaged over the year’s months as collected from press reports (months without one are filled in between their neighbours). The official rate was kept far below it.';

const ZW_CHART_NOTE =
	'The parallel market’s rate, read off a chart in an IMF report of 2005, to about 50 dollars';
const ZW_NOMINAL = 'The official rate was kept far below it.';

/** The parallel market's yearly averages for 2001–07, in each dollar in use that year. */
export function zwParallelYears(): {
	id: CurrencyId;
	year: Year;
	value: number;
	source: string;
	note: string;
}[] {
	const year = (y: Year) => {
		const second = ZW_MARKET[1]![3].slice(5, 17);
		const xs = Array.from({ length: 12 }, (_, i) =>
			y === 2007
				? 1000 * second[i]!
				: y <= ZW_CHART_TO
					? ZW_CHART[12 * (y - 2001) + i]!
					: ZW_EARLY.get(monthNumber(y, 1) + i)!
		);
		return xs.reduce((a, b) => a + b, 0) / 12;
	};
	const cited = (y: Year) =>
		y <= ZW_CHART_TO
			? {
					source: 'imf-cr-05-359',
					note: `${ZW_CHART_NOTE}, and averaged over the year’s months. ${ZW_NOMINAL}`
				}
			: { source: 'zw-parallel', note: ZW_YEAR_NOTE };
	return [
		...[2001, 2002, 2003, 2004, 2005, 2006].map((y) => ({
			id: 'ZWD',
			year: y,
			value: year(y),
			...cited(y)
		})),
		...[2006, 2007].map((y) => ({ id: 'X-ZWN', year: y, value: year(y) / 1000, ...cited(y) }))
	];
}

/**
 * Austria (R-029): the retail price index in crowns, July 1914 = 1, on the weights of 1926 ("KHPI 26",
 * from the Statistisches Handbuch of 1950), January 1921 to December 1924 (Hubmann, Jobst and Maier,
 * replication workbook, sheet "Monatswerte ab 1914", D89:D136).
 */
const AT_PRICES = run(1921, 1, [
	...[80.57, 86.98, 97.68, 97.33, 104, 104, 109, 108, 132, 207, 327, 575],
	...[723, 853, 863, 950, 1189, 2038, 2890, 6458, 12308, 11283, 10593, 10238],
	...[10324, 10484, 11085, 11900, 12482, 12572, 11906, 11462, 11838, 12041, 12175, 12284],
	...[12820, 13038, 13100, 13075, 13332, 13587, 13531, 14351, 14373, 14531, 14823, 14906]
]);

/**
 * Hungary, April to June 1945 (R-027): Danyi's cost of living with rent, 26 August 1939 = 1, at month
 * ends (58.35, 58.41, 58.45; artortenet.hu and Statisztikai Szemle 2022/12, pp. 1132–1134), on the scale
 * of Varga's index at July, where Danyi's has 79.8 and Varga's 105. The two keep a ratio of 0.74 to 0.76
 * from July to October.
 */
const HU_SPRING_1945 = [58.35, 58.41, 58.45].map((x) => (x * 105) / 79.8);

const ZW_SHARES =
	'Official rates to July 2008; after that, estimates from the prices of shares traded in both Harare and London (November’s is for the 14th).';
/** McIndoe-Calder, IIIS Discussion Paper 293 (2009), table 2, p. 19: an egg 35, then 70,000 third dollars. */
const ZW_CASH =
	'It follows the rate for bank transfers. Prices in cash rose far less: a boiled egg cost 2,000 times as much on 21 October as on 1 August, while the dollar’s parallel price rose 3.3 million times.';

/** Ghana's black market by the month, in Reinhart and Rogoff's workbook; the yearly rates average them (R-174). */
const CEDI_MONTHS: Months = new Map([
	...run(1977, 1, [6.67, 7.14, 10, 11.11, 12.5, 12.5, 9.09, 10, 8.33, 7.69, 7.69, 7.69]),
	...run(1981, 1, [25, 25, 25, 25, 33.33, 16.67, 20, 20, 25, 25, 25, 50]),
	...run(1982, 1, [50, 45, 40, 42, 44, 47, 47, 46, 59, 80, 120, 120]),
	...run(1983, 1, CEDI_1983.black)
]);

export const HYPERINFLATIONS: Hyperinflation[] = [
	// R-193.
	...MISSING_MONTHS,
	{
		// Bolivia's legal free market; the yearly rates average these months (R-174).
		economy: 'BO',
		years: [1953, 1956],
		rates: [
			{
				currency: 'BOL',
				source: 'martner-1962',
				values: new Map(
					Object.entries(BOLIVIANO_MONTHS).flatMap(([y, months]) => [...run(Number(y), 1, months)])
				),
				tier: 'C',
				market: true,
				note: 'The legal free market’s rate. The official one was 60, then 190 from 14 May 1953 until December 1956.'
			}
		]
	},
	{
		// The peso's free and black market; the yearly rates average these months (R-174).
		economy: 'BO',
		years: [1982, 1985],
		rates: [
			{
				currency: 'BOP',
				source: 'reinhart-parallel',
				values: run(1982, 1, BOLIVIA_PESO.official1982),
				tier: 'C',
				note: 'The official rate. Dealing outside it was forbidden from 5 February to 22 March.'
			},
			{
				currency: 'BOP',
				source: 'reinhart-parallel',
				values: run(1982, 4, BOLIVIA_PESO.market),
				tier: 'D',
				market: true,
				note: 'The market’s rate, legal until 7 November 1982 and a black market after that. Few could buy dollars at the official one, 44 in April 1982 and about 75,000 in July 1985.'
			},
			{
				currency: 'BOP',
				source: 'reinhart-parallel',
				values: run(1985, 9, BOLIVIA_PESO.official1985),
				tier: 'C',
				market: true,
				note: 'The official rate, which followed the market after the reform of 29 August 1985.'
			}
		]
	},
	{
		// Suriname's free market, between the old official rate and the single one (R-174).
		economy: 'SR',
		years: [1993, 1994],
		rates: [
			{
				currency: 'SRG',
				source: 'reinhart-parallel',
				values: run(1993, 1, SURINAME_MONTHS.official1993),
				tier: 'C',
				note: 'The official rate. On the black market a dollar cost about 16.'
			},
			{
				currency: 'SRG',
				source: 'reinhart-parallel',
				values: run(1993, 6, SURINAME_MONTHS.free),
				tier: 'D',
				market: true,
				note: 'The free market’s rate, legal from 1 June 1993. The official one stayed at 1.785 for the state’s debts.'
			},
			{
				currency: 'SRG',
				source: 'reinhart-parallel',
				values: run(1994, 7, SURINAME_MONTHS.unified1994),
				tier: 'C',
				market: true,
				note: 'The single rate that replaced all others on 11 July 1994.'
			}
		]
	},
	{
		// Georgia's coupon; no database has its months (R-174).
		economy: 'GE',
		years: [1993, 1995],
		rates: [
			{
				currency: 'GEK',
				source: 'imf-wp-1999-65',
				values: run(1993, 4, COUPON_STREET_MONTHS),
				tier: 'D',
				market: true,
				note: COUPON_STREET_NOTE
			},
			{
				currency: 'GEK',
				source: 'nbg-coupon-days',
				values: run(1993, 8, [COUPON_AUGUST]),
				tier: 'C',
				note: COUPON_AUGUST_NOTE
			},
			{
				currency: 'GEK',
				source: 'wb-fsu-1996',
				values: run(1993, 9, COUPON_OFFICIAL_MONTHS),
				tier: 'C',
				note: COUPON_OFFICIAL_NOTE
			}
		]
	},
	{
		// Two spells of high inflation, whose prices the databases have.
		economy: 'GH',
		years: [1977, 1977],
		rates: [
			{
				currency: 'GHC',
				source: 'reinhart-parallel',
				values: CEDI_MONTHS,
				tier: 'D',
				market: true,
				note: 'The black market’s rate. The official one was 1.15 in 1977, and 2.75 from 1981 to 21 April 1983.'
			},
			{
				currency: 'GHC',
				source: 'imf-areaer-1984',
				values: run(1983, 5, CEDI_1983.legal),
				tier: 'C',
				market: true,
				note: 'The legal rate for every payment. Until 10 October it was one of two, 23.375 or 29.975, here at the average of 24.692 that the IMF gives; then 30. The black market asked 55 to 97.'
			}
		]
	},
	{
		// The BIS's months hold July's 137 from January (R-172).
		economy: 'ID',
		years: [1967, 1967],
		rates: [
			{
				currency: 'IDR',
				source: 'wb-as143a',
				values: run(1967, 1, RUPIAH_BE_1967),
				tier: 'C',
				note: `${RUPIAH_BE_NOTE} ${citeText(WB_RUPIAH_1967)}`
			}
		]
	},
	{
		// Statistisches Reichsamt (1925): IV.1, p. 33, and II.1 a), p. 6. The months average to the
		// yearly figures it prints (1,885.78 marks per dollar in 1922; 534,914 million in 1923).
		economy: 'DE',
		years: [1920, 1923],
		prices: { source: 'reichsamt-1925', values: REICH_COST_OF_LIVING, tier: () => 'B' },
		rates: [{ currency: 'X-DEP', source: 'reichsamt-1925', values: BERLIN_MONTHS, tier: 'B' }]
	},
	{
		// Lerner (1955) in Burdekin and Weidenmier (2002); Schwab (1901) and Mitchell (1908) (R-092).
		economy: 'US-CSA',
		years: [1861, 1865],
		prices: CSA_MONTHLY_PRICES,
		rates: CSA_MONTHLY_RATES
	},
	{
		// Bezanson (1951), Appendix Table 3; Pennsylvania's scale in Phillips (1866) (R-093).
		economy: 'US-CON',
		years: [1775, 1781],
		prices: US_CON_MONTHLY_PRICES,
		rates: CONTINENTAL_MONTHLY_RATES
	},
	{
		// Bulletin of Philippine Statistics (1945), Table A; the Ballantyne scale (R-095).
		economy: 'PH-OCC',
		years: [1942, 1945],
		prices: PH_OCC_MONTHLY_PRICES,
		rates: PH_OCC_MONTHLY_RATES
	},
	{
		// Kratoska (1997), Tables 6.5 and 11.8 (R-095).
		economy: 'MY-OCC',
		years: [1942, 1945],
		prices: MY_OCC_MONTHLY_PRICES,
		rates: MY_OCC_MONTHLY_RATES
	},
	{
		// R-078. 1948 and 1949 have months but no yearly figure, which would mostly show their last weeks.
		economy: 'CN',
		years: [1947, 1949],
		prices: CN_MONTHLY_PRICES,
		rates: CN_RATES
	},
	{
		// The Bank of Japan's Table 56 (1947) and Wong (2025), Table 6: Beijing's and Shanghai's
		// wholesale prices (R-095). No rates: the yen, to which the yuans were tied, has none after 1941.
		economy: 'CN-NC',
		years: [1939, 1944],
		prices: CN_NC_MONTHLY_PRICES
	},
	{
		// The Bank of Japan's Table 56 (1947): Hsinking's prices (R-095).
		economy: 'CN-MC',
		years: [1937, 1944],
		prices: CN_MC_MONTHLY_PRICES
	},
	{
		economy: 'CN-CC',
		years: [1941, 1944],
		prices: CN_CC_MONTHLY_PRICES
	},
	{
		// Arnold (1937), Tables 15, 19, 26 and 27 (R-098). Rates by month from 1922 only.
		economy: 'RU',
		years: [1918, 1924],
		prices: RU_MONTHLY_PRICES,
		rates: RU_MONTHLY_RATES
	},
	// Rates by month and no price index at all (R-096): Pogrebetsky (1924).
	{ economy: 'RU-PR', years: [1920, 1920], rates: [PRIMORYE_MONTHLY] },
	{ economy: 'RU-ZB', years: [1920, 1920], rates: [CHITA_MONTHLY] },
	{ economy: 'RU-DV', years: [1920, 1921], rates: FER_MONTHLY },
	// March to May 1942 only, and no price index (R-191).
	{ economy: LODZ_GHETTO, years: [1942, 1942], rates: LODZ_MONTHLY },
	{
		economy: 'YU',
		years: [1987, 1994],
		prices: {
			source: 'panic-2023',
			values: new Map([...YU_CHART, ...YU_PRICES]),
			tier: () => 'C',
			own: new Map(
				[...YU_CHART.keys()].map((m) => [
					m,
					{
						source: 'rocha-1991',
						note: 'Monthly rises in retail prices, read from a published graph to about one point.'
					}
				])
			),
			note: (y) =>
				y === 1991
					? 'The federation was breaking up during 1991; the source doesn’t say which republics the index covers.'
					: y > 1991
						? 'Serbia and Montenegro. Official prices: many goods were only to be had on the black market.'
						: undefined
		},
		rates: [
			{
				currency: 'YUN',
				source: 'nby-lists',
				values: run(
					1990,
					1,
					MARK_1990.map((x) => 7 * x)
				),
				tier: 'B',
				note: 'The official rate, fixed at 7 dinars per Deutsche Mark all year.'
			},
			...yugoslavRates()
		]
	},
	{
		// Hanke and Kwok (2009), table 1, p. 355: the Reserve Bank's monthly rates from March 2007 to
		// July 2008, and from August 2008 the authors' estimates from share prices. For those the
		// yearly column is used, on the same month of 2007: their monthly one doesn't chain to it.
		// January 2007 is from January 2008's yearly rate. The index is February 2007 = 1.
		economy: 'ZW',
		years: [2007, 2008],
		prices: {
			source: 'hanke-kwok-2009',
			values: ZW_PRICES,
			tier: (y) => (y === 2007 ? 'C' : 'D'),
			note: (y) => (y === 2007 ? undefined : ZW_SHARES),
			own: new Map(
				[10, 11].map((m) => [monthNumber(2008, m as 10), { note: `${ZW_SHARES} ${ZW_CASH}` }])
			)
		},
		rates: [
			{
				currency: 'ZWD',
				source: 'imf-cr-05-359',
				values: run(2001, 1, ZW_CHART),
				tier: 'D' as const,
				note: `${ZW_CHART_NOTE}. ${ZW_NOMINAL}`
			},
			...ZW_MARKET.map(([currency, year, month, values]) => ({
				currency,
				source: 'zw-parallel',
				values: run(year, month, values),
				tier: 'D' as const,
				note:
					currency === 'ZWD'
						? 'The parallel market’s rate, as collected from press reports, rounded; months without one are filled in between their neighbours. The official rate was kept far below it.'
						: 'The parallel market’s rate, as collected from press reports, rounded: cash and bank transfers could differ several-fold. The official rate was often less than a hundredth of it. From June 2008, the rate implied by the prices of shares traded in both Harare and London.'
			}))
		]
	},
	{
		// R-029. The months are scaled to the central bank's yearly index (oenb-cpi, the same authors),
		// which they match within 0.03%. 1924 is included so months can be pinned up to the schilling,
		// not because prices still rose fast.
		economy: 'AT',
		years: [1921, 1924],
		prices: {
			source: 'hjm-vpi-2020',
			values: AT_PRICES,
			tier: () => 'C',
			note: () => 'The statistical office’s retail price index, on the household spending of 1926.'
		},
		rates: [...AT_1919_RATES, ...AT_RATES]
	},
	{
		// R-192. The same corrected index as the years'.
		economy: 'CL',
		years: [1972, 1977],
		prices: {
			source: 'diaz-wagner-cpi',
			values: CHILE_CPI_MONTHS,
			tier: () => 'B',
			note: () =>
				'Corrected for goods sold above the official prices, and for later changes of weights.'
		}
	},
	{
		// R-025. Prices are the databases'.
		economy: 'VE',
		years: [2015, 2025],
		rates: VE_MONTHLY_RATES
	},
	{
		// R-029. The episode of 1945–46 is below.
		economy: 'HU',
		years: [1921, 1924],
		prices: HU_1920S_PRICES,
		rates: [...HU_1919_RATES, ...HU_1920S_RATES]
	},
	{
		// R-014. Exchange rates only: no prices were found.
		economy: 'EE',
		years: [1919, 1924],
		rates: EE_1919_RATES
	},
	{
		// R-136. Exchange rates only: no prices were found.
		economy: 'HT',
		years: [1868, 1869],
		rates: HT_WAR_RATES
	},
	{
		// R-165. Exchange rates only: no prices were found.
		economy: SO_SL,
		years: [1996, 1997],
		rates: SOMALILAND_MONTHS
	},
	{
		// R-029. No prices before 1922: 1921 has rates only.
		economy: 'PL',
		years: [1921, 1924],
		prices: PL_1920S_PRICES,
		rates: PL_RATES
	},
	{
		// R-029. 1944 has months but no yearly figure: December is missing.
		economy: 'GR',
		years: [1941, 1946],
		prices: GR_PRICES,
		rates: GR_RATES
	},
	{
		// Botos (2016), table 5, p. 178: István Varga's price index (26 August 1939 = 1) and the
		// black-market dollar, both for the last day of the month. They keep in step: prices in
		// dollars stay between a fiftieth and a fifth of 1939's. The National Bank's cost of living
		// (table 6) is close until May 1946, but its June figure is 60 times Varga's and its July one
		// is from before the last week, when the pengő lost nearly all its value. June 1946 is the
		// figure for its second half, July for its fourth week.
		economy: 'HU',
		years: [1945, 1946],
		prices: {
			source: 'botos-2016',
			values: run(1945, 4, [
				...HU_SPRING_1945,
				...[105, 171, 379, 2431, 12979, 41478],
				...[72330, 435887, 1872913, 35790361, 11267e6, 954e12, 399623e24]
			]),
			tier: () => 'C',
			base: 1939,
			own: new Map(
				HU_SPRING_1945.map((_, i) => [
					monthNumber(1945, 4) + i,
					{
						source: 'danyi-2022',
						tier: 'D' as const,
						note: 'From another index, Danyi’s cost of living with rent, put on the scale of Varga’s at July 1945. Its author warns that most sources show almost no inflation from March to July 1945, while the pengő lost much of its value against gold and the dollar. The figure is for the last day of the month.'
					}
				])
			),
			note: () =>
				`Varga’s index of 72 farm and industrial prices, against 26 August 1939. ${MONTH_END}`
		},
		rates: [
			{
				currency: 'X-HUP',
				source: 'danyi-2022',
				values: run(1945, 3, [222.5, 250, 529.6, 635]),
				tier: 'C',
				note: `The dollar’s price among private dealers. ${MONTH_END}`
			},
			{
				currency: 'X-HUP',
				source: 'botos-2016',
				values: run(1945, 7, [
					...[1320, 1510, 5400, 23500, 108000, 290000],
					...[795000, 2850000, 17750000, 232e6, 59000e6, 42000e12, 4600000e24]
				]),
				tier: 'C',
				note: `The black-market dollar; the official rate was about half of it. ${MONTH_END}`
			},
			{
				// R-141: each month's last day in daily.ts.
				currency: 'X-HUT',
				source: 'danyi-2022',
				values: run(1946, 1, [477500, 285500, 419600, 401800, 522000, 4667000, 2.3e9]),
				tier: 'C',
				note: `The dollar’s price among private dealers, in tax pengő. ${MONTH_END}`
			}
		]
	}
];
