/**
 * Taipei's wholesale prices, 1939–1951 (R-174), to carry Taiwan's index back from 1951.
 *
 * - 1940–51: Wu Tsong-min (1992), table 1, p. 34: months, June 1937 = 100, from Wu and Kao (1991), a
 *   weighted arithmetic mean. Read from the PDF's text. The index runs on through the currency reform of
 *   June 1949 (40,000 old dollars to one new), so it needs no change of unit.
 * - 1939: the Bank of Japan's wartime statistics, table 56, p. 159, the same index (120 for the year,
 *   printed). Its later months agree with Wu's to the whole number; January 1943 is 156 against 150.3.
 * - Each year is the mean of its months (derived). To July 1945 prices were controlled, and the index
 *   mostly follows the official ones (Wu, p. 4, note 3).
 */
import type { Tier } from '../../../src/lib/domain/types.js';
import { citeText, read } from '../cite.js';
import { run } from './older-inflations.js';

const MONTHS: Record<number, number[]> = {
	1940: [127.8, 131, 132.7, 136, 136.5, 135.2, 135.2, 134.5, 134.6, 136.1, 139.8, 140.3],
	1941: [139.2, 139.3, 139.6, 139.6, 140.9, 141.9, 140.8, 140.9, 141.1, 140.9, 143.6, 145.1],
	1942: [145.4, 145.2, 147.8, 147.2, 148.4, 150.2, 149.8, 149.7, 149.1, 147, 148.1, 150.1],
	1943: [150.3, 150.1, 151.3, 158.1, 158, 159.2, 158.8, 159.1, 159.4, 158.8, 162.7, 168.2],
	1944: [169, 169.3, 169.3, 175, 178.7, 178.9, 179.5, 180, 180.7, 181.4, 181, 182],
	1945: [188.3, 188.3, 220.5, 228.7, 233.7, 237.4, 242, 1171.7, 2585.8, 2902.1, 3137.5, 3668.9],
	1946: [
		4298.5, 6885.6, 9678.6, 10437.9, 12733.1, 11888.2, 15202.7, 14476.8, 15139.1, 15515.6, 14824.5,
		16763
	],
	1947: [
		17202.6, 25927.9, 30137.8, 32417.8, 35141.7, 38015.2, 40788.5, 45365.9, 52153.4, 69131.8,
		83576.1, 93849.1
	],
	1948: [
		101097.8, 119332.9, 134318.1, 133801.7, 133129.6, 138180.7, 169378, 203090.6, 263480.1,
		552356.5, 1082753.4, 980280.3
	],
	1949: [
		1424461.1, 2234045, 3030666.4, 4440618.5, 9096439.1, 14036938.2, 15062619.8, 16129126.9,
		16676938.3, 20054046.6, 21776301.4, 23425857.5
	],
	1950: [
		28511709.7, 31979059.1, 32849473.8, 33991418.5, 34977021.7, 32853350.7, 33048161.4, 34346023,
		36336468.2, 40337808.2, 40687453.1, 41143939
	],
	1951: [
		46273660.1, 49131001.7, 47753903.7, 48476788.2, 50226012.7, 51479691.8, 52029377.6, 51779561.2,
		52945625, 55873479.3, 57336590.6, 59782694.6
	]
};

/** The same months from 1945 to 1950, the period of high inflation (R-193). */
export const TAIPEI_MONTHS = run(
	1945,
	1,
	[1945, 1946, 1947, 1948, 1949, 1950].flatMap((y) => MONTHS[y]!)
);

const WU = read(
	'Wu, T.-M. (1992). 台灣戰後的惡性物價膨脹. National Taiwan University, table 1, p. 34, and p. 4',
	'https://homepage.ntu.edu.tw/~ntut019/ltes/BigInflation.pdf',
	[
		'貨幣發行與躉售物價指數: 1940.1–1951.12',
		'躉售物價基期為1937年6 月',
		'主要根據公定或經核准之協定價格計算'
	]
);
const BOJ = read(
	"Bank of Japan, Statistics Bureau, Senjichū kin'yū tōkei yōran: Shōwa 12-nen kara Shōwa 20-nen (8-gatsu) made (Tokyo, 1947), Table 56, pp. 159–160",
	'https://dl.ndl.go.jp/pid/1454605/1/84',
	['極東アジア諸地域物價指數', '臺北ハ臺灣銀行調']
);
const CONTROLS = read(
	'Wu, T.-M. (2019). 戰爭, 管制, 與經濟獨立. National Taiwan University, p. 1',
	'https://homepage.ntu.edu.tw/~ntut019/ltes/War-Controls-Taiwan.pdf',
	'總督府實施物價與生產管制'
);
export const TAIPEI_CITES = [WU, BOJ, CONTROLS];

const CONTROLLED =
	'The Japanese colonial government controlled prices until August 1945, and the index mostly follows the official ones: the black market’s were far higher.';
const note = (year: number) =>
	[
		'Taipei’s wholesale prices, not a consumer price index; chained at 1951.',
		year <= 1945 ? CONTROLLED : '',
		year >= 1945 && year <= 1949
			? 'Prices more than doubled in the year, so its average is a poor guide to any one date.'
			: '',
		citeText(year === 1939 ? BOJ : WU)
	]
		.filter(Boolean)
		.join(' ');
const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;

/** June 1937 = 100. 1951 is the year it is chained at. */
export const TAIPEI_PRICES: Record<
	number,
	{ value: number; source: string; tier: Tier; note: string }
> = Object.fromEntries(
	[
		[1939, 120] as const,
		...Object.entries(MONTHS).map(([y, ms]) => [Number(y), mean(ms)] as const)
	].map(([year, value]) => [
		year,
		{
			value,
			source: year === 1939 ? 'boj-1947' : 'wu-1992',
			tier: year >= 1945 && year <= 1949 ? 'D' : 'C',
			note: note(year)
		}
	])
);
