/**
 * Colombia's prices in coin, 1886–1904 (R-007, 2026-12-25), in place of Clio Infra's rates.
 *
 * Clio Infra takes its Colombian rates from Reinhart and Rogoff's workbook, which names Williamson (1999) for the years to
 * 1899 and the Oxford Latin American Economic History Database from 1901.
 * - To 1899 they are Pardo's index in paper pesos, a year early: Clio's 1886–1899 (10.91, −21.48, 28.43, −3.56, −0.88, blank,
 *   6.48, 11.34, 5.46, 14.05, 7.78, −4.21, −1.87, 37.77) are the changes Meisel prints for 1887–1900 (table 3.2, p. 164). So
 *   they are not prices in coin at all, and the rates before them are taken to be a year early too (`CLIO_MOVED`; inferred).
 * - From 1901 to 1904 (+12%, −29%, +27%, −1%) their own source is not stated on the database's archived pages, and nothing
 *   found agrees with them. In paper, prices rose 187 to 400%, 118 to 318% and 103 to 169% in 1901–03, and the paper peso fell
 *   by other amounts.
 *
 * Here prices in coin are Pardo's index times what the silver peso was worth in paper that year, from the app's own rates
 * (derived; Mejía and Parra-Montoya, and the coin's silver for 1900–04). From 1905 the peso is gold.
 *
 * The one other series of the war years is the food ration of the Hacienda Jonás in Antioquia (Palacios 2009, table 10.3,
 * pp. 348–349, by eye): 0.14, 0.23, 1.15, 2.62, 5.33, 7.45 and 7.15 paper pesos in 1899–1905. In coin at the same rates
 * (derived) it falls by over a third in 1900, and doubles in 1901, falls 3% in 1902, and rises 48% and 28% in 1903–04.
 * The two disagree on 1902 because the paper peso went from 42 to 190 to the pound and back to 92 within the year (Meisel, appendix 1).
 */
import type { Tier, Year } from '../../../src/lib/domain/types.js';
import { book, citeText, type Citation } from '../cite.js';
import { COLOMBIA_PAPER, COLOMBIA_SILVER } from '../curation.js';
import { CO_PAPER_PRICES } from './second-pass-prices.js';
import { GOLD_DOLLARS_PER_POUND, SILVER_FX } from './us-mint.js';

/** The coin is gold from this year, and the later prices are joined here. */
export const CO_COIN_TO: Year = 1905;
/** Paper pesos to one gold peso in 1905, the year's average (104.741 / 1.047 to the dollar). */
const PAPER_PER_GOLD = 104.741 / 1.047;

/** The table's row for `year`: paper and silver pesos to the dollar. */
const rates = (year: Year): Citation =>
	book('mejia-parra-2022', 140, `${year} ${COLOMBIA_PAPER[year]} ${COLOMBIA_SILVER[year]}`);
const WAR: Citation = book('meisel-1994', 167, [
	'el año en que los precios subieron más fue 1902, cuando se elevaron en 318%'
]);

/** Silver pesos to the US dollar. */
function silverPeso(year: Year): number {
	const printed = COLOMBIA_SILVER[year];
	if (printed) return Number(printed);
	const p = SILVER_FX.find((s) => s.id === 'COP' && s.year === year);
	if (!p) throw new Error(`Colombia: no silver peso for ${year}`);
	return p.ratio / GOLD_DOLLARS_PER_POUND;
}

/** Prices in coin on Pardo's base (1896 = 100 in paper), 1886–1905. */
export const CO_COIN_PRICES: { year: Year; value: number; tier: Tier; note: string }[] =
	CO_PAPER_PRICES.map(({ year, value }) => {
		const paper =
			year === CO_COIN_TO ? PAPER_PER_GOLD : Number(COLOMBIA_PAPER[year]) / silverPeso(year);
		const war = year >= 1899;
		return {
			year,
			value: value / paper,
			tier: war ? 'D' : 'C',
			note: `Prices in silver coin (derived): Pardo’s index of some goods in paper pesos, ${value}, divided by the ${paper.toFixed(2)} paper pesos that a silver peso was worth.${
				war
					? ' During the Thousand Days’ War the paper peso fell before prices rose, so prices in coin fell by more than half to 1900, then rose fourfold by 1903. What a farm in Antioquia paid for its workers’ food moves less in 1902. Replaces Clio Infra’s figures, whose source for these years isn’t known.'
					: ' Replaces Clio Infra’s figures, which are the same index in paper, a year early.'
			} ${citeText(war ? WAR : rates(year))}`
		};
	});

export const CO_1905_NOTE =
	'From 1905 the peso is a gold coin, worth about 2.3 of the silver pesos before it, so prices in pesos are lower.';

export const CO_COIN_CITES: { label: string; cite: Citation }[] = [
	...Object.keys(COLOMBIA_SILVER).map((y) => ({
		label: `CPI CO ${y} (rates)`,
		cite: rates(Number(y))
	})),
	{ label: 'CPI CO 1899–1904 (the war)', cite: WAR },
	{
		label: 'CPI CO 1899–1905 (a farm’s ration)',
		cite: book('palacios-2009', 348, 'Hacienda Jonás: empleo, salario y tendencias')
	},
	{
		label: 'CPI CO 1886–1899 (Clio Infra’s rates are these)',
		cite: book('meisel-1994', 164, ['10,9', '37,8'])
	}
];
