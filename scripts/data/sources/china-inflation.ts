/**
 * China's prices 1937–1949, in fabi throughout (R-078). Transcribed from the page images: China Handbook
 * 1950, tables 1–2, pp. 442–443 and 447; and the Shanghai Institute of Economics' compilation of 1958
 * (上海解放前后物价资料汇编), pp. 173–174.
 */
import { monthNumber } from '../../../src/lib/domain/period.js';
import type { MonthlyPrices, Months } from '../monthly.js';

/** The national retail index, January–June 1937 = 100: averages of the year; 1947's of its twelve months. */
export const CN_RETAIL: Record<number, number> = {
	1937: 103,
	1938: 130,
	1939: 213,
	1940: 503,
	1941: 1294,
	1942: 4027,
	1943: 14041,
	1944: 48781,
	1945: 190723,
	1946: 425487,
	1947: 3786835.42
};
export const CN_RETAIL_NOTE =
	'Retail prices in the cities the Nationalist government could survey, not the occupied ones, from its statistical office (China Handbook 1950, p. 443).';

/** January–June 1937 = 1: the retail index to June 1948, then Shanghai's wholesale prices, joined there. */
const MONTHS: Months = new Map(
	[
		8463.33, 12192.2, 13220.1, 14712.6, 20977, 26388, 33255, 36721, 42528, 61335, 78644, 105984,
		143222, 193290, 311550, 408220, 564380, 1.0816e6, 3.00522e6, 5.66403e6, 7.20321e6, 1.07941e7,
		8.38634e7, 1.1977e8, 4.65908e8, 3.59182e9, 1.54361e10, 4.27684e11, 3.64841e13
	].map((x, i) => [monthNumber(1947, 1) + i, x])
);

export const CN_MONTHLY_PRICES: MonthlyPrices = {
	source: 'china-handbook-1950',
	values: MONTHS,
	tier: () => 'D',
	note: (y) =>
		y === 1947
			? CN_RETAIL_NOTE
			: 'To June 1948, retail prices in many cities (China Handbook 1950, p. 447). From July 1948, wholesale prices in Shanghai on three days a month, from the compilation of Shanghai prices its Institute of Economics published in 1958, pp. 173–174.'
};
