/**
 * Prices in Continental currency, 1775–1780 (R-093): an economy of its own ('US-CON'), like the
 * Confederacy's (schwab.ts). It converts Continental money within its own life; its prices aren't
 * joined to the United States' later ones.
 *
 * - Source: _Historical Statistics of the United States, Colonial Times to 1970_ (1975), series
 *   Z 557, p. 1196: an index of wholesale prices, 1850–59 = 100. For the war years it rests on
 *   Philadelphia's prices alone (p. 1166). A US government work, public domain; read from the page images.
 * - It is Bezanson's index of fifteen commodities at wholesale in Philadelphia, weighted (_Prices and
 *   Inflation during the American Revolution_, 1951, Appendix Table 3, p. 344, 1771–73 = 100), on another
 *   base: the means of the table's months are 1.131 to 1.133 times Z 557 in each of the six years (derived).
 *   So Bezanson's months are this index's own, and Bezanson says which money it is in (p. 10).
 * - 1781 (5,085.8) is left out: the bills stopped passing in May, so its mean mixes two moneys. The
 *   months of January to April are still in Continental money.
 */
import type { Tier, Year } from '../../../src/lib/domain/types.js';
import { book, citeText, read } from '../cite.js';
import type { MonthlyPrices } from '../monthly.js';
import { run } from './older-inflations.js';

const CITATION =
	'US Bureau of the Census (1975). Historical Statistics of the United States, Colonial Times to 1970, Bicentennial Edition, Part 2. Washington';
const HSUS_URL =
	'https://www.census.gov/library/publications/1975/compendia/hist_stats_colonial-1970.html';
const SERIES = read(
	`${CITATION}, series Z 557, p. 1196`,
	HSUS_URL,
	'10,544.1' // 1780
);
const PHILADELPHIA = read(
	`${CITATION}, p. 1166`,
	HSUS_URL,
	'the estimates were based on Philadelphia prices only.'
);

export const STATE_PAPER = book(
	'bezanson-1951',
	10,
	'From 1775 to April 1781, which includes the years of concern about inflation, state paper, although largely supplanted by continental notes, remained in use'
);
const TABLE = book('bezanson-1951', 344, ['1776 89.3', '7989.1', '19888.3']);

/** Bezanson's weighted average, 1771–73 = 100, January 1775 to April 1781. */
export const BEZANSON_MONTHS = run(1775, 1, [
	...[92.6, 93.4, 89.8, 90.4, 84, 86.1, 89.2, 89.6, 88.7, 86.8, 83.8, 85.2],
	...[89.3, 90.1, 95.6, 101.8, 105.9, 127.3, 122.2, 126.1, 131, 142.6, 151.2, 183],
	...[219.4, 256.9, 251.8, 291.1, 314.4, 360.3, 401.4, 456.2, 480.5, 466.8, 486.4, 492.8],
	...[541.1, 633.7, 601.9, 597, 604.3, 584.2, 683.1, 628, 661.1, 704.6, 812.6, 1076.5],
	...[
		1221.9, 1630.8, 1859.4, 2303.1, 2653.5, 2683.7, 2570.2, 2838.1, 3530.6, 4482.7, 6608.5, 7989.1
	],
	...[
		7542, 8897.7, 11623, 13129.7, 12581.4, 11864.8, 12477.2, 12540, 12309.8, 11804.7, 13819.2, 14800
	],
	...[14803, 16313, 17035.6, 19888.3]
]);

/** Z 557, 1850–59 = 100. */
const Z557: [year: Year, value: number][] = [
	[1775, 78.0],
	[1776, 108.0],
	[1777, 329.6],
	[1778, 598.1],
	[1779, 2969.1],
	[1780, 10544.1]
];

const NOTE = `Wholesale prices in the paper money in use, 1850–59 = 100 (Historical Statistics, series Z 557), not what households paid. The war years rest on Philadelphia’s prices alone, of fifteen commodities; they are in the paper money in use, Continental notes for the most part (Bezanson, p. 10). 1781 is left out: the bills stopped passing in May. ${citeText(SERIES)} ${citeText(PHILADELPHIA)} ${citeText(STATE_PAPER)}`;

const MONTH_NOTE = `Wholesale prices of fifteen commodities in Philadelphia, weighted, in the paper money in use, not what households paid. ${citeText(TABLE)}`;

export const US_CON_PRICES: { year: Year; value: number; tier: Tier; note: string }[] = Z557.map(
	([year, value]) => ({ year, value, tier: 'C', note: NOTE })
);

export const US_CON_MONTHLY_PRICES: MonthlyPrices = {
	source: 'bezanson-1951',
	values: BEZANSON_MONTHS,
	tier: () => 'C',
	measures: 'wholesale',
	note: () => MONTH_NOTE
};

export const US_CON_CITES = [SERIES, PHILADELPHIA, STATE_PAPER, TABLE].map((cite, i) => ({
	label: `Continental prices ${i}`,
	cite
}));
