/**
 * The Japanese occupation rupee of Burma, 1942–1945 (R-095): an economy of its own ('MM-OCC'), like
 * occupied Malaya's (malaya-occupation.ts).
 *
 * - Prices: Bank of Japan, Statistics Bureau, Senjichū kin'yū tōkei yōran (1947), Table 57, p. 161,
 *   Rangoon's price index, quarterly from March 1943 to June 1945 and for August 1945. The table
 *   prints 100 for every city in December 1941 and states no base: December 1941 = 100 is read from
 *   that row. Public domain, at the National Diet Library (frame 85), read from the page image;
 *   Rangoon's column is clear. Huff (2020, Figure 3.3) charts the same Bank's later figures.
 * - Months between printed ones are filled log-linearly (derived), from December 1941 to March 1943
 *   too, where the table has nothing; each year's figure is the mean of its months.
 * - Rate: 1942 only, at par with the Burmese rupee, which circulated beside the notes at par in the
 *   occupation's first year (Huff, p. 88), at its par of one shilling and sixpence.
 * - By month, only the printed ones are shown (R-193); the filled ones count in the year's average.
 */
import { monthNumber } from '../../../src/lib/domain/period.js';
import type { Tier, Year } from '../../../src/lib/domain/types.js';
import type { MonthlyPrices } from '../monthly.js';
import { book, citeText, read, wiki } from '../cite.js';

export const MM_OCC = 'MM-OCC';

/** Rangoon's price index, December 1941 = 100, as printed: [year, month, value]. */
const RANGOON: [year: number, month: number, value: number][] = [
	[1941, 12, 100],
	[1943, 3, 705],
	[1943, 6, 900],
	[1943, 9, 1253],
	[1943, 12, 1718],
	[1944, 3, 2629],
	[1944, 6, 3635],
	[1944, 9, 5765],
	[1944, 12, 8707], // printed 8.707
	[1945, 3, 12700],
	[1945, 6, 30629],
	[1945, 8, 185648]
];

/** Burmese rupees to the pound: one shilling and sixpence. */
const RUPEE_PAR = 40 / 3;

const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;

/** Every month from December 1941 to August 1945, log-linear between printed months. */
const filled = (): Map<number, number> => {
	const out = new Map<number, number>();
	const pts = RANGOON.map(([y, m, v]) => [monthNumber(y, m), v] as const);
	for (let i = 0; i + 1 < pts.length; i++) {
		const [a, va] = pts[i]!;
		const [b, vb] = pts[i + 1]!;
		for (let n = a; n <= b; n++) out.set(n, va * (vb / va) ** ((n - a) / (b - a)));
	}
	return out;
};

const TABLE_57 = read(
	"Bank of Japan, Statistics Bureau, Senjichū kin'yū tōkei yōran: Shōwa 12-nen kara Shōwa 20-nen (8-gatsu) made (Tokyo, 1947), Table 57, p. 161",
	'https://dl.ndl.go.jp/pid/1454605/1/85',
	['東南アジア諸地域通貨發行高及物價指數', 'ビルマ (ラングーン)', '日本銀行外事局調']
);
const AT_PAR = book(
	'huff-2020',
	88,
	'colonial currencies were allowed to circulate at par alongside Japanese military scrip'
);
const BURMESE_PAR = wiki(
	'Burmese rupee',
	'with the pre-war value of the Burmese rupee (1s 6d sterling) restored'
);

const PRICE_NOTE = `Rangoon's price index, December 1941 = 100, in the money in use: the occupation notes. Printed quarterly from March 1943; the months between are filled log-linearly, from December 1941 for 1942, when nothing is printed. ${citeText(TABLE_57)}`;

/** The occupation's prices by year, the mean of its months, printed and filled (derived). */
export const MM_OCC_PRICES: { year: Year; value: number; tier: Tier; note: string }[] = (() => {
	const months = filled();
	return [1942, 1943, 1944, 1945].map((year) => {
		const vs = [...months].filter(([n]) => Math.floor(n / 12) === year).map(([, v]) => v);
		return {
			year,
			value: mean(vs),
			tier: (year === 1942 || year === 1945 ? 'D' : 'C') as Tier,
			note: `${PRICE_NOTE} ${
				year === 1942
					? 'No month of 1942 is printed: the year is filled between December 1941 and March 1943.'
					: year === 1945
						? 'January to August, the table’s last month; prices rose sixfold from June to August.'
						: 'The mean of its twelve months, four of them printed.'
			}`
		};
	});
})();

/** Occupation rupees per pound in 1942: at par with the Burmese rupee (derived). */
export const MM_OCC_FX = [
	{
		id: 'X-MMJ',
		to: 'GBP',
		year: 1942,
		ratio: RUPEE_PAR,
		source: 'huff-2020' as const,
		tier: 'C' as Tier,
		note: `At par with the Burmese rupee, which circulated beside the occupation notes at par in the occupation's first year, and the rupee's par of one shilling and sixpence. ${citeText(AT_PAR)} ${citeText(BURMESE_PAR)}`
	}
];

export const MM_OCC_CITES = [TABLE_57, AT_PAR, BURMESE_PAR].map((cite, i) => ({
	label: `Burmese occupation ${i}`,
	cite
}));

/** The printed months. The filled ones are marked so that they aren't shown. */
export const MM_OCC_MONTHLY_PRICES: MonthlyPrices = (() => {
	// From 1943: nothing of 1942 is printed, so it has no months to show.
	const values = new Map([...filled()].filter(([n]) => n >= monthNumber(1943, 1)));
	const printed = new Set(RANGOON.map(([y, m]) => monthNumber(y, m)));
	return {
		source: 'boj-1947',
		values,
		tier: (y) => (y === 1945 ? 'D' : 'C'),
		note: () =>
			'Rangoon’s price index, in the occupation notes. The table prints one month in three.',
		wrong: new Set([...values.keys()].filter((n) => !printed.has(n)))
	};
})();
