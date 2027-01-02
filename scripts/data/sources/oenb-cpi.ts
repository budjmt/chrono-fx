/**
 * Austria's consumer prices from 1800, as the Oesterreichische Nationalbank chained them: Hubmann,
 * Jobst and Maier, "A new long-run consumer price index for Austria (1800–2018)", Monetary Policy &
 * the Economy Q3/20, table 6. The table is in three sections that overlap in 1914 and 1925; each
 * year was checked against the printed inflation rates (table 7). Prices in old schillings are
 * chained to those in Reichsmark at March 1938, and the new schilling took over the Reichsmark's, so
 * a schilling of 1938 counts as two thirds of one of 1945 (lineage.ts).
 *
 * The table leaves changes of unit out, as not inflation, and says they must be applied besides. The gulden
 * (X-AHG) is one currency here, in the money in use: paper gulden to 1810, Wiener Währung to 1857 and
 * Austrian currency from 1858, as its rates are. So its two changes of unit are counted in the
 * index (2027-01-01, R-192): without them a gulden of 1811–1857 came out 2.4 times too high, and one of 1800–1810
 * 11.9 times.
 */
import { book, citeText } from '../cite.js';

/** Crowns to 100 of each gulden: the paper's footnote 27. Its table 8 has the same steps, 5, 2.5 and 1.05. */
const CROWNS = { paper: 16.8, wienerWaehrung: 84, austrian: 200 };
export const AUSTRIA_UNIT_CITES = [
	book('hubmann-jobst-maier-2020', 73, [
		'100 paper florins (Bancozettel) = 16.80 crowns',
		'100 florins (Vienna standard) = 84 crowns',
		'100 florins (Austrian standard) = 200 crowns'
	]),
	book(
		'hubmann-jobst-maier-2020',
		63,
		'the index presented here does not lend itself for directly converting historical prices into current prices'
	)
];
/**
 * Prices in paper money rose 2.4 times in 1811 (table 7: 143.4%), but five paper gulden became one that year, so the index
 * here steps down and the rule for high inflation would miss it.
 */
export const AUSTRIA_HIGH_YEAR = 1811;
const unitOf = (year: number) =>
	year < 1811 ? CROWNS.paper : year < 1858 ? CROWNS.wienerWaehrung : CROWNS.austrian;

/** The note for a year in an older gulden. */
export const austriaUnitNote = (year: number) =>
	year < 1858
		? `In the gulden in use, ${year < 1811 ? 'the paper gulden to 1810, 11.9' : 'of Wiener Währung, 1811–1857, 2.38'} to the gulden of 1858: the published index leaves the changes of unit out. ${AUSTRIA_UNIT_CITES.map(citeText).join(' ')}`
		: undefined;

const run = (from: number, values: number[], scale: number) =>
	values.map((v, i) => [from + i, v * scale] as const);

/** 1914 = 100. */
const TO_1914 = [
	5.7, 5.7, 6, 6.6, 8.6, 9.1, 11.3, 12.8, 17.8, 22.5, 34.4, 83.7, 72.8, 52.3, 70.6, 99.3, 100.5,
	95.3, 72.7, 59.4, 60, 59, 59.8, 52.6, 49.1, 51, 49.5, 53.2, 54.7, 52, 54.1, 54.6, 54.5, 54.9,
	56.6, 58.8, 56.6, 52.6, 54.2, 55.5, 54.8, 53.1, 53.5, 52.6, 53.6, 59.7, 62.8, 66.8, 62.3, 63.5,
	65.6, 68.3, 75, 79.6, 86.2, 83.1, 78.1, 80.2, 82.8, 84.6, 80.9, 89.5, 94.9, 92.4, 92.6, 85.2,
	84.8, 84.4, 82.7, 84.3, 87, 89.7, 96.2, 98.3, 97.1, 94.1, 92.7, 93, 89.4, 89.3, 89.8, 88, 87.3,
	87, 86, 82.8, 80, 82, 80.8, 82.1, 82.2, 82.6, 78.6, 79.1, 78.6, 80.5, 77.2, 77.8, 78.4, 80, 80.4,
	78, 78.6, 79.9, 81.4, 85.6, 86.8, 90.3, 90.8, 91.8, 95.4, 99.5, 100.8, 101.2, 100
];
/** 1914 = 1. */
const TO_1925 = [1, 1.7, 3.4, 6.8, 11.2, 27.9, 55.5, 169, 5032.2, 11712.8, 13788.9, 15043];
/** 1925 = 100. */
const FROM_1925 = [
	100, 98.8, 101.5, 103.4, 106.7, 107.3, 102.3, 103.8, 101.6, 101.2, 101, 100.9, 100.9, 99.7, 99,
	101, 102.5, 104, 104.3, 105.2, 112.2, 143, 287, 468.8, 602.4, 692.1, 881.4, 1001.6, 993.7, 1019.4,
	1045.3, 1075.7, 1117.9, 1130.6, 1146.3, 1165.7
];

/** 1800–1960, on 1914 = 100, each year in the money then in use (the crown after the gulden is in lineage.ts). */
export const AUSTRIA_CPI: Record<number, number> = Object.fromEntries([
	...run(1800, TO_1914, 1).map(([y, v]) => [y, (v * CROWNS.austrian) / unitOf(y)] as const),
	...run(1915, TO_1925.slice(1), 100),
	...run(1926, FROM_1925.slice(1), TO_1925.at(-1)!)
]);
