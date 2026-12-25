/**
 * Bread in London, 1545–1914, in pence a four-pound loaf, for “In bread” with pounds (R-149): Allen's
 * compiled series (GPIH file, sheet Prices, column BF, rows 297–666), whose key names Mitchell and
 * Deane (1971). The file states no licence; the yearly prices are cited as facts. Its predicted loaf
 * prices before 1545 are not used. Rated D before 1700.
 */
import type { QuantityPrices } from '../../../src/lib/domain/types.js';
import { read, type Citation } from '../cite.js';

// prettier-ignore
const PENCE = [
	1.8, 1, 1, 1.3, 2.2, 2.3, 2.4, 1.8, 2, 2.3, 3.2, 2.7, 1.3, 1.6, 2.4,
	2.7, 2.2, 3.8, 2, 2.1, 2.6, 2, 1.9, 2.2, 1.9, 2, 2.4, 2.8, 3.8, 2.6,
	2.4, 2.9, 2.6, 2.2, 2.2, 2.4, 2.4, 2.4, 2.3, 2.3, 3.5, 4.8, 2.2, 2.2, 2.9,
	2.9, 2.2, 2.6, 2.9, 4.7, 5, 6.5, 5.6, 3.7, 4.3, 4, 3.3, 3.4, 3.6, 3.9,
	3.4, 3.9, 5.4, 5.1, 4, 4.2, 5.3, 4.8, 5.3, 4.5, 4.8, 5.2, 5.3, 4, 3.5,
	3.9, 5.3, 5.8, 5.4, 6, 5.3, 4.2, 3.6, 4.5, 6, 7, 5.5, 6.1, 5.8, 5.8,
	6.1, 5.4, 6.2, 5, 4.6, 5.8, 5.1, 5.3, 5.1, 4.8, 5.3, 6.8, 9, 8.6, 9,
	7.4, 6.4, 4.8, 3.9, 3.9, 5.6, 5.7, 7.5, 7.3, 7.4, 7.5, 9.7, 6.1, 6, 5.7,
	5, 4.2, 4.6, 5.9, 5.4, 5.4, 5.4, 5.6, 7.6, 7.4, 5.4, 5.1, 6.9, 7.5, 5.9,
	6.2, 5.6, 5.8, 5.6, 6.6, 4.8, 5.2, 4.5, 4.4, 5.3, 5, 6.4, 7.8, 8.5, 5.6,
	7.1, 7.1, 8, 7.3, 5.7, 4.8, 4.3, 4.4, 5.7, 4.7, 4.1, 4.1, 4.7, 7, 8.7,
	6.2, 5.9, 5.4, 6.3, 4.9, 5.5, 5.4, 4.7, 4.1, 4.6, 4.8, 4.5, 4.7, 4.8, 5.4,
	6, 5.1, 6.5, 6.2, 4.6, 4.5, 4, 4.1, 4.7, 5.1, 5.2, 5.3, 4.8, 5, 6.2,
	6.4, 4.7, 4.1, 3.9, 4, 4.9, 4.9, 4.8, 5, 4.9, 4.9, 5.4, 5.6, 5, 4.5,
	5, 7.2, 6.1, 5.2, 4.7, 4.7, 4.1, 4.9, 5.1, 5.8, 6.7, 6, 7.3, 7.1, 5.7,
	5.8, 6.5, 7.3, 7.3, 7, 6.9, 5.8, 6.6, 6.5, 5.5, 5.7, 7, 7, 7, 6.9,
	6.1, 5.5, 5.7, 6.4, 7, 7, 6.3, 5.9, 6.8, 7, 9.6, 9.7, 7.6, 7.7, 9.6,
	15.3, 15.5, 9.5, 8.7, 9.7, 13.1, 11.7, 10.8, 11.6, 13.7, 14.7, 14, 17, 15.7, 11.4,
	10.4, 16.8, 13.3, 11.6, 11.5, 10.1, 9.5, 9.5, 10.3, 10.5, 10.5, 9.5, 9.5, 9.5, 10.5,
	10.5, 10, 10, 8.5, 8, 7, 8, 8.5, 10, 10, 10, 9, 9.5, 7.5, 8.5,
	7.5, 8.5, 11.5, 7.5, 7, 6.75, 6.75, 6.75, 8.33, 10.5, 10.75, 10.75, 9, 7.5, 7.5,
	8.75, 9, 8.5, 7.5, 7, 7.5, 8.75, 10.25, 9.25, 7.75, 8, 9, 9.75, 8, 7.25,
	6.83, 7.15, 8.13, 7.5, 7.13, 6.98, 7.04, 7.38, 7, 6.78, 6.23, 6.25, 5.63, 5.69, 6.02,
	6, 6.21, 6.23, 5.75, 5.48, 5.08, 5.09, 5.5, 6.02, 5.09, 5.23, 5, 5.28, 5.59, 5.5,
	5.5, 5.5, 5.4, 5.8, 6.1, 5.9, 5.5, 5.8, 5.8, 5.8
];

export const LONDON_BREAD: QuantityPrices = {
	measure: 'bread',
	currency: 'GBP',
	place: 'London',
	product: 'bread',
	unit: 'four-pound loaf',
	start: 1545,
	values: PENCE.map((d) => d / 240),
	roughTo: 1699,
	source: 'gpih-allen-london',
	basis:
		'The yearly price of a four-pound loaf, compiled by Robert Allen from Mitchell and Deane, given there in pence. The file doesn’t name the kind of bread or say whether each year has a quotation of its own.',
	digits: 4
};

export const LONDON_BREAD_CITES: Citation[] = [
	read(
		'Allen, R. C., Prices and Wages in London & Southern England, 1259–1914 (GPIH file), sheet Prices, column BF',
		'https://gpih.ucdavis.edu/files/Allen_London_South_Eng_1259-1914.xlsx',
		['Pence/4 lbs', 'London', 'Bread']
	),
	read(
		'Allen, R. C., Prices and Wages in London & Southern England, 1259–1914 (GPIH file), sheet Conversions, Sources & Comments, source [6]',
		'https://gpih.ucdavis.edu/files/Allen_London_South_Eng_1259-1914.xlsx',
		'Mitchell, B.R. and P.Deane (1971), Abstract of British Historical Statistics (Cambridge, 1971).'
	)
];
