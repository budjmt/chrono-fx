/**
 * New Castile's prices, 1501–1800 (R-152), in place of Clio Infra's Spanish rates: Reher and Ballesteros,
 * "Precios y salarios en Castilla la Nueva" (Revista de Historia Económica 11(1), 1993), Appendix 1, table 1,
 * pp. 131–134. It is a basket of Hamilton's prices for New Castile. Its weights (p. 105): grain 48%, meat and
 * fish 23.5%, wine 14%, oil, charcoal and candles 7.5%, linen and twine 4%, cheese 3%. The authors
 * interpolated the few gaps (p. 103, note).
 *
 * Read from the page images; every year agrees with the wages and real wages printed beside it (wages ÷ prices).
 *
 * The table is in silver: the authors divided the index of prices in vellón by the premium on silver (p. 106).
 * The app's money is the real de vellón, so the prices are put back in vellón here (derived): divided by the
 * maravedí's grams of silver in the same years (Allen–Unger). The premium was fixed in 1737, so 1738's
 * grams serve to 1800. Checked on the authors' chart of the index in vellón (p. 107), measured
 * on the page image (its axis label 150 stands where 100 must be): the peaks of 1549, 1599, 1606, 1650, 1664,
 * 1678, 1710 and 1753 and the low of 1720 stand to 1798 as they do here, within 7%.
 *
 * Clio Infra has this same table's rates from 1801. Before 1650 its yearly changes follow Hamilton's goods for
 * Valencia (correlation 0.86 in 1502–50, against 0.22 for New Castile), a kingdom with its own money, and it takes
 * seven blank years as 0%.
 */
import type { Tier, Year } from '../../../src/lib/domain/types.js';
import { book, citeText } from '../cite.js';

export const CASTILE_FROM: Year = 1501;
export const CASTILE_TO: Year = 1800;
/** The premium on silver was fixed during 1737: this is the first whole year of it. */
const PREMIUM_FIXED: Year = 1738;
/** Before this year the prices held for New Castile (Allen–Unger) are of wheat alone. */
export const CASTILE_C_FROM: Year = 1551;

/** Prices in silver, 1790–99 = 100, 1501–1800. */
const IN_SILVER: number[] = [
	16.7, 18.4, 17.9, 17.8, 20.5, 27.5, 27.5, 23.0, 16.0, 17.8, 19.5, 16.3, 20.0, 20.2, 22.9, 19.0,
	18.1, 19.8, 20.4, 18.2, 22.9, 27.7, 23.0, 23.2, 24.4, 26.0, 23.4, 22.6, 25.3, 20.6, 30.8, 22.6,
	23.8, 31.6, 24.9, 27.4, 23.0, 27.2, 27.8, 29.7, 26.0, 34.6, 30.7, 30.8, 27.6, 36.1, 38.5, 38.2,
	57.8, 39.1, 32.9, 33.9, 32.8, 32.5, 33.5, 36.5, 42.4, 47.7, 47.5, 47.7, 52.2, 51.9, 44.3, 47.2,
	47.1, 49.7, 55.8, 54.1, 48.2, 53.6, 56.1, 44.5, 51.9, 50.9, 54.8, 62.4, 56.6, 60.5, 62.5, 63.6,
	59.6, 64.1, 72.6, 68.1, 67.9, 60.3, 66.5, 65.5, 74.1, 77.6, 66.6, 66.5, 67.0, 80.5, 58.3, 67.2,
	65.5, 79.0, 100.0, 82.9, 71.3, 68.6, 68.7, 74.4, 88.2, 108.2, 108.1, 92.7, 83.9, 70.5, 69.9, 81.6,
	78.8, 94.2, 93.8, 101.5, 104.5, 94.0, 85.4, 78.3, 81.0, 80.9, 94.2, 89.9, 79.1, 68.6, 77.0, 84.1,
	98.8, 96.7, 107.1, 92.9, 83.6, 79.4, 77.5, 81.4, 85.3, 86.7, 78.7, 64.7, 73.6, 66.1, 85.1, 89.6,
	90.1, 98.0, 97.6, 95.3, 93.8, 109.4, 94.1, 97.4, 94.1, 94.6, 92.2, 95.8, 77.9, 80.7, 87.2, 95.9,
	85.1, 76.3, 84.9, 106.8, 109.1, 92.2, 78.9, 89.6, 67.3, 60.6, 62.3, 63.2, 59.0, 60.8, 62.7, 63.5,
	72.7, 78.6, 70.1, 111.6, 76.6, 75.8, 100.9, 105.0, 89.5, 78.2, 68.4, 59.5, 57.2, 58.0, 62.6, 68.3,
	56.6, 64.0, 66.9, 65.2, 56.2, 72.7, 77.5, 65.8, 60.0, 62.2, 59.1, 54.6, 54.0, 72.5, 65.3, 61.3,
	62.9, 73.5, 63.2, 49.8, 55.3, 49.9, 55.6, 49.8, 43.9, 47.3, 43.3, 37.5, 39.1, 46.4, 50.8, 51.5,
	43.9, 47.4, 45.5, 46.4, 45.2, 48.7, 43.3, 42.6, 44.0, 53.4, 53.5, 49.1, 58.8, 61.1, 52.6, 61.5,
	56.7, 53.2, 47.5, 50.6, 46.2, 44.4, 48.2, 51.6, 53.4, 60.5, 65.5, 59.5, 77.1, 65.8, 64.2, 47.8,
	51.4, 56.1, 51.1, 58.5, 55.9, 59.7, 67.5, 84.2, 79.6, 79.1, 81.3, 75.7, 80.9, 71.1, 66.2, 75.6,
	75.5, 67.9, 67.9, 68.2, 68.0, 67.4, 79.2, 93.4, 80.5, 73.8, 66.7, 77.0, 89.8, 88.2, 91.4, 89.9,
	96.7, 95.9, 77.1, 84.3, 99.6, 100.1, 85.9, 96.7, 122.0, 127.5, 110.8, 117.7
];

const TABLE = book(
	'reher-ballesteros-1993',
	131,
	'salarios y salarios reales, 1501-1991 (Base= 1790-1799)'
);
const SILVER = book(
	'reher-ballesteros-1993',
	106,
	'nos ha aconsejado reducir el índice general de precios para los siglos'
);
export const CASTILE_CITES = [TABLE, SILVER].map((cite, i) => ({
	label: `Castilian prices ${i}`,
	cite
}));

const HOW = `Prices in New Castile, from Hamilton’s records: grain, meat, fish, cheese, wine, oil, fuel and cloth, as an index weighted by what households spent (Reher and Ballesteros). The authors give it in silver; it is put back in vellón here by the maravedí’s silver. ${citeText(TABLE)}`;

/** The index in vellón, on the source's 1800 (117.7), from the maravedí's grams of silver by year. */
export function castilePrices(
	maravedi: Map<Year, number>
): { year: Year; index: number; tier: Tier; note: string }[] {
	const silver = (y: Year) => {
		const g = maravedi.get(Math.min(y, PREMIUM_FIXED));
		if (!g) throw new Error(`Castile's prices: no silver for the maravedí in ${y}`);
		return g;
	};
	return IN_SILVER.map((v, i) => {
		const year = CASTILE_FROM + i;
		const rough = year < CASTILE_C_FROM;
		return {
			year,
			index: (v * silver(CASTILE_TO)) / silver(year),
			tier: rough ? 'D' : 'C',
			note: rough ? `${HOW} Few goods have prices this early, so this is rough.` : HOW
		};
	});
}
