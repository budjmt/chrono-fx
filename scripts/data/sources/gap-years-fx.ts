/**
 * Years that no exchange-rate database covers, 1914–45, from the printed tables and studies of the time
 * (R-014; docs/research/m0-data-sources.md, 2026-12-24). Read on the page images. All per US dollar.
 */
import { book, citeText, type Citation } from '../cite.js';
import type { CurrencyId, Tier } from '../../../src/lib/domain/types.js';

const mean = (xs: readonly number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
type Range = readonly [low: number, high: number];
/** Units per dollar from each month's lowest and highest US cents a unit: the mean of the months' midpoints. */
const fromRanges = (months: readonly Range[]) =>
	mean(months.map(([low, high]) => 100 / ((low + high) / 2)));

/**
 * Cable transfers in New York, US dollars per 100 kronen, lowest and highest each month: Federal Reserve
 * Bulletin, August 1919, p. 811 (July, the first month quoted after the war); November 1919, p. 1103
 * (August–October); January 1920, p. 111 (November, December); April 1920, p. 437; July 1920, p. 763;
 * October 1920 (its last text page, with July–September); January 1921, p. 130 (October–December).
 */
const PRAGUE_1919: Range[] = [
	[5.5, 5.75],
	[3.65, 5.5],
	[2.85, 4],
	[2.35, 3.85],
	[1.5, 2.4],
	[1.7, 2.1]
];
const PRAGUE_1920: Range[] = [
	[1.1, 1.75],
	[0.9, 1.05],
	[1.05, 1.5],
	[1.35, 1.71],
	[1.58, 2.81],
	[2.17, 2.5],
	[2.01, 2.38],
	[1.6, 2.02],
	[1.17, 1.9],
	[1.13, 1.36],
	[1, 1.33],
	[1.13, 1.25]
];
const VIENNA_1919: Range[] = [
	[3, 3.5],
	[2.125, 3],
	[1.2, 2.625],
	[0.85, 1.65],
	[0.68, 1],
	[0.5, 0.73]
];
const VIENNA_1920: Range[] = [
	[0.3, 0.65],
	[0.3, 0.4],
	[0.38, 0.55],
	[0.42, 0.55],
	[0.46, 0.76],
	[0.67, 0.8],
	[0.6, 0.72],
	[0.43, 0.61],
	[0.4, 0.47],
	[0.32, 0.45],
	[0.29, 0.36],
	[0.22, 0.32]
];
const MIDPOINTS =
	'halfway between the lowest and highest New York rates for cable transfers, as no average was published.';
const HALF_1919 = `The average of July to December, the first months New York quoted it: each month is ${MIDPOINTS}`;
const ALL_1920 = `The average of the twelve months: each is ${MIDPOINTS}`;

/**
 * Riga and Kaunas on New York, by month: League of Nations, Memorandum on Currency and Central Banks
 * 1913–1925, vol. 1, table I, p. 116. Latvian roubles to October 1922, then lats; litas from November 1923.
 */
const ROUBLES_1922 = [241.79, 234.42, 258.14, 258.76, 258.55, 258.25, 260, 259.75, 244.75, 260];
const LATS_1922 = [5.18, 5.16];
const LATS_1923 = [5.11, 5.14, 5.13, 5.14, 5.15, 5.15, 5.15, 5.15, 5.15, 5.14, 5.16, 5.17];
const LITAS_1923 = [10.05, 10.04];
const LITAS_1924 = [
	10.05, 10.06, 10.04, 10.03, 10.05, 10.1, 10.12, 10.11, 10.1, 10.09, 10.07, 10.12
];
const LON = 'League of Nations’ table of monthly rates on New York (p. 116)';

/**
 * E. Riofrío's index of the dollar's price in Ecuador, 1913 = 100 (p. 120; p. 107 has the same, with 104 for
 * 1919). He gives the price itself for two years, 2.08 sucres in 1914 and 2.41 in 1918 (p. 101), which put
 * 1913 at 2.039 and 2.042: the mean is used. New York's 4.27 for 1922 is 7% above his 195.
 */
const ECUADOR: Record<number, number> = {
	1914: 102,
	1915: 106,
	1916: 113,
	1917: 121,
	1918: 118,
	1919: 103.8,
	1920: 120
};
const SUCRES_1913 = mean([2.08 / 1.02, 2.41 / 1.18]);
const RIOFRIO = book('riofrio-1927', 101, 'en 1918 se cotizó a $ 2,41');

/**
 * Bolivianos to the pound, measured on a chart (gráfico 2.1, p. 82) that prints no figures. It is a drawing, not a
 * scan, so the bars' heights are exact: 111.73 points for 18. Checks: 15.16 for 1922, where the text has 15.24, and
 * within 1% of the rates the app has for 1911–13.
 */
const BAR_POINTS: Record<number, number> = {
	1914: 88.225,
	1915: 93.327,
	1916: 82.414,
	1917: 82.414,
	1918: 70.212,
	1919: 77.257
};
const BOLIVIANOS_PER_POINT = 18 / 111.73;
const BOLIVIA = book('bcb-historia-monetaria-t2', 82, 'Con base en datos de Pacheco (2005)');

export interface GapYearRate {
	id: CurrencyId;
	year: number;
	/** Units per US dollar. */
	value: number;
	source: string;
	tier: Tier;
	note: string;
}

const FED = 'Federal Reserve, Banking and Monetary Statistics [1914–1941] (1943), table 173';
const NORGES = 'Norges Bank’s average for the year.';

export const GAP_YEARS_FX: GapYearRate[] = [
	{
		id: 'X-CSO',
		year: 1919,
		value: fromRanges(PRAGUE_1919),
		source: 'frb-1919-21',
		tier: 'C',
		note: `${HALF_1919} The koruna fell to a third of its value in those months.`
	},
	{
		id: 'X-CSO',
		year: 1920,
		value: fromRanges(PRAGUE_1920),
		source: 'frb-1919-21',
		tier: 'C',
		note: ALL_1920
	},
	{
		id: 'X-ATK',
		year: 1919,
		value: fromRanges(VIENNA_1919),
		source: 'frb-1919-21',
		tier: 'D',
		note: HALF_1919
	},
	{
		// In place of Clio Infra's 516 (FX_EXCLUDE).
		id: 'X-ATK',
		year: 1920,
		value: fromRanges(VIENNA_1920),
		source: 'frb-1919-21',
		tier: 'D',
		note: ALL_1920
	},
	{
		id: 'X-ATK',
		year: 1925,
		value: 1e4 / 0.140612,
		source: 'fed-bms-1914-1941',
		tier: 'C',
		note: `${FED}, p. 663: the schilling’s 14.0612 US cents, at 10,000 kronen to the schilling (derived). Until 12 March New York quoted the krone itself, at 0.0014 cents.`
	},
	{
		id: 'X-ATC',
		year: 1925,
		value: 100 / 14.0612,
		source: 'fed-bms-1914-1941',
		tier: 'B',
		note: `${FED}, p. 663: 14.0612 US cents, the average from 13 March, when New York began to quote the schilling.`
	},
	{
		id: 'X-CSO',
		year: 1939,
		value: 100 / 3.4252,
		source: 'fed-bms-1914-1941',
		tier: 'B',
		note: `${FED}, p. 666: 3.4252 US cents, the average to 14 March, the day before Germany occupied Prague.`
	},
	{
		id: 'X-YUA',
		year: 1941,
		value: 100 / 2.2397,
		source: 'fed-bms-1914-1941',
		tier: 'C',
		note: `${FED}, p. 682: 2.2397 US cents, from quotations through 28 January only. Germany invaded in April.`
	},
	{
		id: 'X-LVU',
		year: 1922,
		value: mean(ROUBLES_1922),
		source: 'lon-memorandum-1926',
		tier: 'B',
		note: `The average of January to October, from the ${LON}. The lats followed, at 50 roubles.`
	},
	{
		id: 'X-LVT',
		year: 1922,
		value: mean(LATS_1922),
		source: 'lon-memorandum-1926',
		tier: 'B',
		note: `The average of November and December, the lats’s first months, from the ${LON}.`
	},
	{
		id: 'X-LVT',
		year: 1923,
		value: mean(LATS_1923),
		source: 'lon-memorandum-1926',
		tier: 'B',
		note: `The average of the twelve months, from the ${LON}.`
	},
	{
		id: 'X-LTS',
		year: 1923,
		value: mean(LITAS_1923),
		source: 'lon-memorandum-1926',
		tier: 'C',
		note: `The average of November and December, the only months in the ${LON}.`
	},
	{
		id: 'X-LTS',
		year: 1924,
		value: mean(LITAS_1924),
		source: 'lon-memorandum-1926',
		tier: 'B',
		note: `The average of the twelve months, from the ${LON}.`
	},
	{
		id: 'NOK',
		year: 1914,
		value: 3.8,
		source: 'norges-bank-fx',
		tier: 'B',
		note: `${NORGES} Oslo quoted the dollar only from September 1914.`
	},
	{
		id: 'NOK',
		year: 1945,
		value: 4.76,
		source: 'norges-bank-fx',
		tier: 'B',
		note: `${NORGES} It joins the 4.40 kept through the occupation to the 4.96 set after the liberation in May.`
	},
	{
		id: 'ITL',
		year: 1944,
		value: 100,
		source: 'lon-fx-1942-44',
		tier: 'C',
		note: 'The Allies’ military rate, 100 lire to the dollar, set in July 1943 (p. 201). It held where they governed, in the south and centre.'
	},
	{
		id: 'X-GRC',
		year: 1944,
		value: 150,
		source: 'lon-fx-1942-44',
		tier: 'C',
		note: 'The official rate from November 1944, when this drachma began: 150 to the dollar, 600 to the pound (p. 201).'
	},
	...Object.entries(ECUADOR).map(([y, index]) => ({
		id: 'ECS',
		year: Number(y),
		value: (index / 100) * SUCRES_1913,
		source: 'riofrio-1927',
		tier: 'C' as Tier,
		note: `Derived from a yearly index of the dollar’s price, ${index} (1913 = 100), at the 2.04 sucres that the author’s prices for 1914 and 1918 imply. ${citeText(RIOFRIO)}`
	}))
];

/** Bolivia's rates to the pound, applied to the pound's dollar rate. */
export const GAP_YEARS_CROSS = Object.entries(BAR_POINTS).map(([y, points]) => ({
	id: 'BOL',
	to: 'GBP',
	year: Number(y),
	ratio: points * BOLIVIANOS_PER_POINT,
	source: 'bcb-historia-monetaria',
	tier: 'C' as Tier,
	note: `Measured on a chart that prints no figures: ${(points * BOLIVIANOS_PER_POINT).toFixed(1)} bolivianos to the pound, and the pound’s rate to the dollar. ${citeText(BOLIVIA)}`
}));

export const GAP_YEARS_FX_CITES: { label: string; cite: Citation }[] = [
	{ label: 'ECS 1914–20, the dollar’s price', cite: RIOFRIO },
	{ label: 'BOL 1914–19, the chart’s source', cite: BOLIVIA }
];
