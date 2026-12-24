/**
 * Prices in Continental currency, 1775–1780 (R-093): an economy of its own ('US-CON'), like the
 * Confederacy's (schwab.ts). It converts Continental money within its own life; its prices aren't
 * joined to the United States' later ones.
 *
 * - Source: _Historical Statistics of the United States, Colonial Times to 1970_ (1975), series
 *   Z 557, p. 1196: an index of wholesale prices, 1850–59 = 100. For the war years it rests on
 *   Philadelphia's prices alone (p. 1166). A US government work, public domain; read from the page images.
 * - That it is in paper money is read from its level: 1780 stands at 135 times 1775, when coin was
 *   63 Continental dollars to one (phillips.ts). An inference, so C.
 * - 1781 (5,085.8) is left out: the bills stopped passing in May, so its mean mixes two moneys.
 * - No months: the index is yearly. Bezanson's _Prices and Inflation during the American Revolution_
 *   (1951) has them, on loan only.
 */
import type { Tier, Year } from '../../../src/lib/domain/types.js';
import { citeText, read } from '../cite.js';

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

/** Z 557, 1850–59 = 100. */
const Z557: [year: Year, value: number][] = [
	[1775, 78.0],
	[1776, 108.0],
	[1777, 329.6],
	[1778, 598.1],
	[1779, 2969.1],
	[1780, 10544.1]
];

const NOTE = `Wholesale prices in the paper money in use, 1850–59 = 100 (Historical Statistics, series Z 557), not what households paid. The war years rest on Philadelphia’s prices alone. That they are in Continental money is read from their level, which rose with the bills’ fall against coin. 1781 is left out: the bills stopped passing in May. ${citeText(SERIES)} ${citeText(PHILADELPHIA)}`;

export const US_CON_PRICES: { year: Year; value: number; tier: Tier; note: string }[] = Z557.map(
	([year, value]) => ({ year, value, tier: 'C', note: NOTE })
);

export const US_CON_CITES = [SERIES, PHILADELPHIA].map((cite, i) => ({
	label: `Continental prices ${i}`,
	cite
}));
