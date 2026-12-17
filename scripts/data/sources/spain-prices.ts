/**
 * Spain's consumer prices, 1830–1953 (R-103), from Maluquer de Motes, La inflación en España. Un
 * índice de precios de consumo, 1830-2012 (Banco de España, Estudios de Historia Económica 64,
 * 2013): his new index, 1830–1935, from Cuadro A1.4 (pp. 98–99, base 1913, to two decimals), and
 * 1935–1954 from Cuadro A1.7 (p. 104, one base, whole numbers), which from 1936 follows the INE's
 * urban index. Read from a copy of the Bank's PDF in the user's cache. The Bank allows
 * reproduction "para fines docentes o sin ánimo de lucro, siempre que se cite la fuente" (p. 2);
 * the user accepted those terms (2026-12-17).
 *
 * Clio Infra's Spanish rates, used before, are nearly flat over 1870–1913 where this index and the
 * Macrohistory database's both rise, and rise less to 1950 (R-102, R-103).
 */
import type { Tier, Year } from '../../../src/lib/domain/types.js';
import { book, citeText } from '../cite.js';

/** Cuadro A1.4, base 1913 = 100, 1830–1935. */
const A14: number[] = [
	66.67, 66.89, 71.48, 64.64, 64.42, 73.58, 75.15, 78.17, 79.42, 78.23, 75.2, 73.38, 71.75, 72.32,
	73.6, 73.68, 69.1, 80.57, 69.26, 64.29, 68.43, 67.95, 66.55, 71.05, 75.9, 76.29, 81.31, 83.34,
	74.68, 75.17, 80.87, 80.93, 80.51, 86.07, 85.24, 82.07, 81.69, 80.9, 87.05, 83.61, 85.55, 85.76,
	88.31, 95.19, 94.04, 92.01, 90.76, 91.63, 91.2, 91.84, 93.15, 93.26, 95.99, 94.39, 95.51, 94.69,
	94.37, 96.36, 96.28, 90.46, 89.52, 93.33, 97.89, 93.78, 92.91, 91.29, 89.97, 94.01, 96.66, 95.34,
	96.03, 98.19, 99.95, 100.94, 101.25, 101.46, 99.51, 99.63, 99.04, 96.14, 95.61, 98.54, 97.67, 100,
	101.06, 106.1, 113.39, 131.58, 156.08, 175.3, 189.88, 177.36, 170.45, 169.93, 173.22, 173.45,
	166.63, 165.77, 162.84, 174.45, 170.36, 175.63, 173.85, 169.94, 175.43, 175.43
];
/** Cuadro A1.7, 1935–1954 (1913 = 237). */
const A17: number[] = [
	416, 418, 457, 525, 642, 744, 967, 1034, 1028, 1074, 1149, 1507, 1773, 1893, 1995, 2212, 2420,
	2372, 2410, 2440
];

const TABLE_A14 = book('maluquer-2013', 98, 'BASES 1830, 1913 Y JULIO DE 1936');
const TABLE_A17 = book('maluquer-2013', 104, [
	'ÍNDICE DE PRECIOS DE CONSUMO, 1830-2012',
	'El tramo 1830-1936 corresponde al nuevo IPC'
]);

/**
 * The index by year, 1830–1954, on Cuadro A1.4's base: A1.7's years from 1936 joined to A1.4 at
 * 1935 (derived). The caller joins it to the economy's 1954.
 */
export const ES_PRICES: { year: Year; index: number; tier: Tier; note: string }[] = [
	...A14.map((index, i) => ({
		year: 1830 + i,
		index,
		tier: 'B' as Tier,
		note: `Maluquer de Motes's consumer price index for Spain, Cuadro A1.4 (R-103). ${citeText(TABLE_A14)}`
	})),
	...A17.slice(1).map((v, i) => ({
		year: 1936 + i,
		index: (v * A14[A14.length - 1]!) / A17[0]!,
		tier: 'B' as Tier,
		note: `Maluquer de Motes's consumer price index for Spain, Cuadro A1.7, which from 1936 follows the INE's urban index; joined to Cuadro A1.4 at 1935 (R-103). ${citeText(TABLE_A17)}`
	}))
];

export const ES_PRICE_CITES = [TABLE_A14, TABLE_A17].map((cite, i) => ({
	label: `Spanish prices ${i}`,
	cite
}));
