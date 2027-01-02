/**
 * The Japanese occupation guilder of the Netherlands Indies, 1942–1945 (R-095): an economy of its
 * own ('ID-OCC'), like occupied Burma's (burma-occupation.ts).
 *
 * - Prices: Bank of Japan, Senjichū kin'yū tōkei yōran (1947), Table 57, p. 161, Batavia's price
 *   index, quarterly from March 1942 to September 1944, then March, June and August 1945; December
 *   1941 = 100. Read from an enlarged page image; some digits are doubtful. September and December 1942
 *   are taken as 130 and 134, not 180 and 184: a fall from 184 to a clear 150 in March 1943 would be a
 *   drop nothing else shows (inference). Every combination of the other readings moves a year's mean
 *   by 1% (1942), 3% (1943), 5% (1944) or 14% (1945): D.
 *   Transcription: docs/research/investigations/R-095-occupation-currencies/data/boj-1947-table57.csv.
 * - Months between printed ones are filled log-linearly (derived), December 1944 among them, which the
 *   table leaves out; each year's figure is the mean of its months, 1945's of January to August.
 * - Huff (2020, Table 3.5) deflates Java's money by 7.0, 15.6 and 32.0 for 1943, 1944 and 1945, where
 *   these means give 1.8, 7.7 and 21.9. His last two fit December 1944 and August 1945; 7.0 fits
 *   nothing in the table. Unexplained.
 * - Rate: 1942 only, at par with the guilder, which circulated beside the notes at par in the
 *   occupation's first year (Huff, p. 88). The guilder's last rate here is 1941's, carried a year: D.
 * - By month, only the printed ones are shown (R-193), as for Burma.
 */
import { monthNumber } from '../../../src/lib/domain/period.js';
import type { Tier, Year } from '../../../src/lib/domain/types.js';
import type { MonthlyPrices } from '../monthly.js';
import { book, citeText, read } from '../cite.js';

export const ID_OCC = 'ID-OCC';

/** Batavia's price index, December 1941 = 100, as read: [year, month, value]. */
const BATAVIA: [year: number, month: number, value: number][] = [
	[1941, 12, 100],
	[1942, 3, 102], // or 108
	[1942, 6, 140],
	[1942, 9, 130], // or 180
	[1942, 12, 134], // or 184
	[1943, 3, 150],
	[1943, 6, 166], // or 168
	[1943, 9, 199], // or 190
	[1943, 12, 237], // or 227
	[1944, 3, 304],
	[1944, 6, 482], // or 462, 492
	[1944, 9, 1279], // or 1,379
	[1945, 3, 1752],
	[1945, 6, 2421], // or 3,421
	[1945, 8, 3197]
];

/** Indies guilders to the US dollar in 1941, the last year with a rate: 7.60 to the pound (BIS, as X-NIG's). */
const GUILDERS_1941 = 1.885;

const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;

/** Every month from December 1941 to August 1945, log-linear between printed months. */
const filled = (): Map<number, number> => {
	const out = new Map<number, number>();
	const pts = BATAVIA.map(([y, m, v]) => [monthNumber(y, m), v] as const);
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
	['東南アジア諸地域通貨發行高及物價指數', 'ジャワ (バタビヤ)', '日本銀行外事局調']
);
const AT_PAR = book(
	'huff-2020',
	88,
	'colonial currencies were allowed to circulate at par alongside Japanese military scrip'
);

/** The occupation's prices by year, the mean of its months, printed and filled (derived). */
export const ID_OCC_PRICES: { year: Year; value: number; tier: Tier; note: string }[] = (() => {
	const months = filled();
	const about: Record<number, string> = {
		1942: 'Four of its months are printed.',
		1943: 'Four of its months are printed. Huff (2020) deflates by 7.0 for this year, where this gives 1.8 times December 1941; unexplained.',
		1944: 'Three of its months are printed; December is not. Huff’s deflator, 15.6, fits the end of the year rather than its mean, 7.7.',
		1945: 'January to August, the table’s last month. Huff’s deflator, 32.0, fits August rather than the mean, 21.9.'
	};
	return [1942, 1943, 1944, 1945].map((year) => ({
		year,
		value: mean([...months].filter(([n]) => Math.floor(n / 12) === year).map(([, v]) => v)),
		tier: 'D',
		note: `Batavia’s price index, December 1941 = 100, in the money in use: the occupation notes. The months between printed ones are filled log-linearly. Some printed digits are hard to read, which can move a year’s mean by 1 to 14%. ${about[year]} ${citeText(TABLE_57)}`
	}));
})();

/** Occupation guilders per US dollar in 1942: at par with the guilder of 1941 (derived). */
export const ID_OCC_FX = [
	{
		id: 'X-IDJ',
		to: 'USD' as const,
		year: 1942,
		ratio: GUILDERS_1941,
		source: 'huff-2020' as const,
		tier: 'D' as Tier,
		note: `At par with the Netherlands Indies guilder, which circulated beside the occupation notes at par in the occupation’s first year. The guilder had no market rate in 1942: its rate of 1941, ${GUILDERS_1941} to the US dollar, is carried a year. ${citeText(AT_PAR)}`
	}
];

export const ID_OCC_CITES = [TABLE_57, AT_PAR].map((cite, i) => ({
	label: `Netherlands Indies occupation ${i}`,
	cite
}));

/** The printed months. The filled ones are marked so that they aren't shown. */
export const ID_OCC_MONTHLY_PRICES: MonthlyPrices = (() => {
	const values = filled();
	const printed = new Set(BATAVIA.map(([y, m]) => monthNumber(y, m)));
	return {
		source: 'boj-1947',
		values,
		tier: () => 'D',
		note: () =>
			'Batavia’s price index, in the occupation notes. The table prints about one month in three, and some of its digits are hard to read.',
		wrong: new Set([...values.keys()].filter((n) => !printed.has(n)))
	};
})();
