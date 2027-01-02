/**
 * Norway's prices, 1777–1830, from its central bank (R-193).
 *
 * The bank's price index (workbook cpi.xlsx, sheets P1_c3_table_14 and _15; 2015 = 100) takes these years from Klovland
 * (2013), "Contributions to a history of prices in Norway: Monthly price indices, 1777–1920", Norges Bank Working
 * Paper 2013/23: his wholesale prices, mostly the Bergen brokers' quotations. It runs on in one unit through both
 * changes of money, six rigsdaler courant to a rigsbankdaler in 1813 and ten of those to a speciedaler in 1817 (pp. 17
 * and 20), which he checked against quotations in both.
 *
 * Clio Infra moves exactly as the bank's index does before 1777 and from 1830 to 1865. Between them it has another
 * estimate, which falls to a third in 1813, where the bank's rises 2.8 times: it seems to change unit there.
 */
import { monthNumber } from '../../../src/lib/domain/period.js';
import type { Year } from '../../../src/lib/domain/types.js';
import { book, type Citation } from '../cite.js';

const FROM = 1777;

/** The bank's yearly index, 1777–1830, times 100 (2015 = 10,000). */
export const NORWAY_PRICES: Record<Year, number> = Object.fromEntries(
	[
		...[2.2811, 2.2179, 2.2099, 2.1185, 2.2981, 2.5288, 2.7087, 2.7534, 2.6194],
		...[2.7146, 2.7497, 2.6347, 2.8362, 2.9779, 2.7111, 2.6345, 2.8871, 2.9912],
		...[3.2806, 3.0042, 2.7708, 2.9054, 3.3711, 4.1911, 4.7921, 4.1068, 4.3328],
		...[4.0791, 4.7149, 5.2396, 5.4678, 7.9546, 12.503, 13.815, 24.325, 39.498],
		...[109.65, 156.45, 142.37, 221.17, 332.93, 224.86, 217.34, 194.64, 180.04],
		...[204.52, 194.37, 156.9, 123.1, 142.96, 159.18, 137.88, 140.07, 144.98]
	].map((v, i) => [FROM + i, v])
);

export const NORWAY_NOTE =
	'Norges Bank’s index, which for these years is wholesale prices, mostly in Bergen. It counts in one unit through the changes of money in 1813 (6 to 1) and 1817 (10 to 1).';

/** Klovland's table A1, p. 155: wholesale prices, seasonally adjusted, June 1913 = 100. */
export const NORWAY_MONTHS = new Map(
	[
		...[10.3, 11.7, 13.1, 13.5, 14.3, 15.2, 15.0, 14.2, 14.5, 15.1, 15.1, 15.1],
		...[16.1, 15.8, 16.4, 18.1, 19.2, 20.6, 21.3, 22.7, 24.1, 29.8, 31.7, 35.8],
		...[37.8, 41.6, 44.8, 45.1, 52.4, 52.2, 65.2, 82.9, 96.4, 73.3, 81.1, 81.0]
	].map((v, i) => [monthNumber(1811, 1) + i, v])
);

export const NORWAY_CITES: { label: string; cite: Citation }[] = [
	{
		label: 'Months, NO 1812–13',
		cite: book('klovland-2013', 155, ['Aggregate price indices monthly', '29.8', '35.8', '96.4'])
	},
	{
		label: 'CPI NO 1812–13 (wholesale, 1913 = 100)',
		cite: book('klovland-2013', 195, ['Aggregate price indices', '22.61', '62.78'])
	},
	{
		label: 'CPI NO, the unit in 1813',
		cite: book(
			'klovland-2013',
			17,
			'In 1813 the conversion ratio between the old and the new currency was set at six rigsdaler courant per rigsbankdaler'
		)
	}
];
