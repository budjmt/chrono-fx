/**
 * Prices in Japanese-occupied China, 1939–1944 (R-095): the economies of the Federal Reserve Bank of
 * China's yuan in the north ('CN-NC', Beijing) and the Central Reserve Bank's in the centre
 * ('CN-CC', Shanghai), like the occupied Philippines' and Malaya's. Monthly prices, 1936 = 100:
 *
 * - Beijing, August 1939 – November 1944: the Bank of Japan's wartime statistics, Senjichū kin'yū
 *   tōkei yōran (1947), Table 56, pp. 159–160 (public domain, National Diet Library, frame 84), from
 *   the Federal Reserve Bank's own figures; read from the page image. From August 1941 Wong (2025)
 *   gives the same figures, and his are kept where the scan is unclear (November 1943: 1,289).
 * - Shanghai, August 1941 – November 1944: T. H. Wong, "The ‘internal financing mechanism’ and
 *   (hyper)inflation in the wartime Japanese Empire", Financial History Review 32(1) (2025), Table 6,
 *   pp. 69–70 (open access, CC BY 4.0), from the same Bank's statistics. Read from the page images;
 *   every month-on-month change agrees with the table's own inflation column.
 *
 * - Hsinking (Manchukuo, 'CN-MC'), July 1937 – November 1944: the same Table 56, June 1937 = 100,
 *   from the Manchukuo Central Bank; read from the page image. December 1937 is printed 100, after
 *   114 in November; January 1945 (254) breaks the run and is left out.
 *
 * Official prices, not black-market ones (Wong, p. 44): C. Neither city has a figure for December
 * 1944. From 1945 the Bank's figures are gold prices, not commodity prices (Table 56's notes: from
 * February 1945 Tianjin's gold quotations for Beijing, from January gold bullion for Shanghai): left
 * out.
 * The yuans have rates only to 1941 (curation.ts; the yen has none from December 1941 to 1949), so
 * these prices carry a later yuan back to 1941.
 */
import { monthNumber } from '../../../src/lib/domain/period.js';
import type { Tier, Year } from '../../../src/lib/domain/types.js';
import { book, citeText, read } from '../cite.js';
import type { MonthlyPrices, Months } from '../monthly.js';

export const CN_NC = 'CN-NC';
export const CN_CC = 'CN-CC';
export const CN_MC = 'CN-MC';

type Table = Record<number, (number | null)[]>;
const late1941 = (xs: number[]) => [null, null, null, null, null, null, null, ...xs];

/** Beijing's wholesale prices, 1936 = 100, January to December (null: not given). */
const BEIJING: Table = {
	1939: [null, null, null, null, null, null, null, 233, 260, 261, 254, 261],
	1940: [284, 357, 381, 405, 452, 429, 398, 403, 407, 410, 404, 409],
	1941: [420, 430, 427, 424, 427, 439, 444, 454, 457, 470, 498, 518],
	1942: [533, 550, 565, 590, 631, 645, 660, 604, 618, 661, 718, 817],
	1943: [885, 995, 1220, 1289, 1339, 1184, 1166, 1196, 1227, 1248, 1289, 1382],
	1944: [1492, 1584, 1504, 1706, 1976, 2156, 2406, 2551, 2799, 3359, 4622, null]
};

/** Hsinking's prices, June 1937 = 100, to November 1944. */
const HSINKING: Table = {
	1937: [null, null, null, null, null, null, 101, 100, 100, 102, 114, 100],
	1938: [100, 103, 104, 107, 116, 129, 135, 133, 130, 129, 125, 125],
	1939: [129, 132, 137, 137, 143, 146, 149, 150, 150, 157, 156, 159],
	1940: [162, 168, 175, 180, 185, 191, 217, 194, 194, 190, 193, 198],
	1941: [204, 204, 198, 196, 198, 197, 198, 200, 200, 201, 205, 208],
	1942: [210, 210, 210, 210, 210, 212, 213, 214, 216, 220, 225, 232],
	1943: [233, 233, 235, 240, 237, 238, 239, 241, 242, 243, 254, 254],
	1944: [258, 259, 262, 274, 281, 281, 301, 302, 303, 316, 336, null]
};

/** Shanghai's, the same, to November 1944. */
const SHANGHAI: Table = {
	1941: late1941([1008, 1130, 1254, 1659, 1650]),
	1942: [1682, 1730, 1782, 1978, 2384, 2575, 2895, 2909, 2935, 3043, 3726, 3899],
	1943: [3715, 4172, 4733, 5222, 6265, 6556, 7711, 8587, 8669, 9035, 9529, 11066],
	1944: [12362, 14675, 16820, 17360, 19510, 22923, 25252, 27362, 33491, 45517, 94170, null]
};

const TABLE_6 = book('wong-2025', 69, [
	'Monthly wholesale prices and inflation in Tokyo, Beijing and Shanghai'
]);
const TABLE_56 = read(
	"Bank of Japan, Statistics Bureau, Senjichū kin'yū tōkei yōran: Shōwa 12-nen kara Shōwa 20-nen (8-gatsu) made (Tokyo, 1947), Table 56, pp. 159–160",
	'https://dl.ndl.go.jp/pid/1454605/1/84',
	['極東アジア諸地域物價指數', '北京ハ中國聯合準備銀行調', '昭和二十年二月以降天津金相場ニヨル']
);
const OFFICIAL_ONLY = book(
	'wong-2025',
	44,
	'only reflected the movement of official prices, not black market prices'
);

const GOLD = 'From 1945 the Bank’s figures are gold prices, not commodity prices: left out.';
const note = (city: string) =>
	city === 'Hsinking'
		? `Hsinking’s prices, June 1937 = 100, in the Manchukuo yuan, from the Bank of Japan’s wartime statistics, from the Manchukuo Central Bank’s figures. ${citeText(TABLE_56)}`
		: city === 'Beijing'
			? `Beijing’s wholesale prices, 1936 = 100, in the Federal Reserve Bank’s yuan, from the Bank of Japan’s wartime statistics, from the Federal Reserve Bank’s own figures; from August 1941 Wong (2025) gives the same. Official prices, not black-market ones. ${GOLD} ${citeText(TABLE_56)} ${citeText(TABLE_6)} ${citeText(OFFICIAL_ONLY)}`
			: `Shanghai’s wholesale prices, 1936 = 100, in the occupation’s yuan, from the Bank of Japan’s wartime statistics as Wong (2025) gives them. Official prices, not black-market ones. ${GOLD} ${citeText(TABLE_6)} ${citeText(OFFICIAL_ONLY)}`;

const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
const MONTHS = [
	'January',
	'February',
	'March',
	'April',
	'May',
	'June',
	'July',
	'August',
	'September',
	'October',
	'November',
	'December'
];

const yearly = (table: Table, city: string, source: string) =>
	Object.entries(table).map(([y, ms]) => {
		const known = ms.filter((v): v is number => v !== null);
		const year = Number(y);
		return {
			year: year as Year,
			value: mean(known),
			source,
			tier: (known.length >= 11 ? 'C' : 'D') as Tier,
			note: `${note(city)} The mean of ${known.length === 12 ? 'its twelve months' : `${known.length} months`}${
				known.length === 12
					? ''
					: ms[11] === null
						? '; none is given for December'
						: `, ${MONTHS[ms.findIndex((v) => v !== null)]} to December: the table starts then`
			}.`
		};
	});

export const CN_NC_PRICES = yearly(BEIJING, 'Beijing', 'boj-1947');
export const CN_CC_PRICES = yearly(SHANGHAI, 'Shanghai', 'wong-2025');
export const CN_MC_PRICES = yearly(HSINKING, 'Hsinking', 'boj-1947');

const months = (table: Table): Months =>
	new Map(
		Object.entries(table).flatMap(([y, ms]) =>
			ms.flatMap((v, i): [number, number][] =>
				v === null ? [] : [[monthNumber(Number(y), i + 1), v]]
			)
		)
	);

const monthly = (table: Table, city: string, source: string): MonthlyPrices => ({
	source,
	...(city === 'Hsinking' ? {} : { measures: 'wholesale' as const }),
	values: months(table),
	tier: () => 'C',
	note: () => note(city)
});

export const CN_NC_MONTHLY_PRICES = monthly(BEIJING, 'Beijing', 'boj-1947');
export const CN_CC_MONTHLY_PRICES = monthly(SHANGHAI, 'Shanghai', 'wong-2025');
export const CN_MC_MONTHLY_PRICES = monthly(HSINKING, 'Hsinking', 'boj-1947');

export const CN_OCC_CITES = [TABLE_6, OFFICIAL_ONLY, TABLE_56].map((cite, i) => ({
	label: `Occupied China prices ${i}`,
	cite
}));
