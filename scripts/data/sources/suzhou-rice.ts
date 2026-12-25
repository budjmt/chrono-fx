/**
 * Second-grade rice in Suzhou, 1696–1856, in taels of silver a shi, for “In rice” with Qing taels
 * (R-051): Wang Yeh-chien's Table 1.1 (Rawski and Li, eds., 1992, pp. 40–47), Suzhou city to 1740
 * and the prefecture from 1741. The 12 years he marks as extrapolated have no price here. His series
 * before 1696 is Shanghai's, in local units he couldn't settle, and isn't used. The grade, the units
 * and the check of every value are in m0-data-sources.md ("Suzhou's rice").
 */
import type { QuantityPrices } from '../../../src/lib/domain/types.js';
import { book, doc, type Citation } from '../cite.js';

// prettier-ignore
const TAELS = [
	0.7, null, 0.9, null, null, 0.8, null, null, null, null, 1.4, 1.3,
	1.6, 1.2, 0.9, 0.8, 0.7, 0.9, 0.9, 1.2, 1, 1, 0.8, 0.7,
	0.8, 0.9, 1, 1, 1.2, 1.2, 0.9, 1.3, 1.2, null, null, 1.2,
	null, 1.4, 1.2, 1, 1, 1.1, 1.3, 1.4, 1.2, 1.34, 1.53, 1.6,
	1.55, 1.42, 1.37, 1.61, 2.04, 1.69, 1.64, 1.93, 2.31, 1.73, 1.64, 1.89,
	2.73, 1.7, 1.75, 1.95, 2.18, 1.82, 1.91, 1.82, 1.74, 1.93, 1.92, 1.67,
	1.73, 1.97, 2, 1.62, 1.55, 1.36, 1.63, 2.05, 2.09, 1.87, 1.75, 2.33,
	1.87, 1.68, 1.98, 2.05, 1.77, 2.09, 2.63, 2.19, 1.62, 1.49, 1.42, 1.46,
	1.37, 1.36, 1.44, 1.37, 1.23, 1.18, 1.16, 1.2, 1.26, 1.57, 2, 2.48,
	2.69, 2.79, 2.92, 2.35, 2.98, 2.95, 2.63, 2.41, 2.64, 2.61, 2.9, 3.09,
	2.78, 2.27, 2.37, 2.11, 2.33, 2.48, null, 2.5, null, 2.5, 2.28, 2.17,
	2.18, 2.22, 2.28, 2.51, 2.6, 2.77, 2.96, 2.37, 2.25, 2.17, 2.08, 2.24,
	2.51, 2.57, 2.55, 2.26, 2.38, 2.24, 1.91, 1.95, 1.98, 2.2, 2.39, 2.18,
	1.32, 1.35, 1.38, 1.46, 1.48
];

export const SUZHOU_RICE: QuantityPrices = {
	measure: 'rice',
	currency: 'X-CNL',
	place: 'Suzhou',
	product: 'second-grade rice',
	unit: 'shi (103.5 litres)',
	start: 1696,
	values: TAELS,
	source: 'wang-1992',
	basis:
		'The year’s price of second-grade rice in the city, and from 1741 in the prefecture, from officials’ reports, in the government’s own tael and shi. Medium rice in a database of the same reports averages 0.5% more for 1736–53 and 6% more for 1778–95; the top grade cost about 10% more. Wang doubts the reports of about 1788–1800, which seem too low.',
	digits: 2
};

export const SUZHOU_RICE_CITES: Citation[] = [
	doc('wang-1992', [
		'taels of silver per shi',
		'a series for Suzhou City (the capital city of Suzhou Prefecture) covering 1696–1740, a Suzhou Prefecture series for 1741–1910',
		'official standard (kuping) is equivalent to 37.3 grams',
		'is a unit of capacity amounting to 1.035 hectoliters',
		'Price data from official reports are for second-grade rice. An asterisk marks years with missing data, filled in by extrapolation.',
		'I suspect that something went wrong with the price reports from Suzhou Prefecture for those years'
	]),
	doc('luo-yang-2020', ['R2表示中米', 'AV表示最高价与最低价的平均值', '苏州 1.55 0.19 0.13']),
	book('price-of-rice', 145, 'The price data in Suzhou is for second-grade rice'),
	book('price-of-rice', 152, 'Price Index of Rice (upper-grade)')
];
