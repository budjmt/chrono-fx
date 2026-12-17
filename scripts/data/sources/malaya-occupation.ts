/**
 * The Japanese government-issued dollar of occupied Malaya and Singapore, 1942–1945 (R-095): an
 * economy of its own ('MY-OCC'), like the occupied Philippines' (philippines-occupation.ts). All from
 * Kratoska, The Japanese Occupation of Malaya (University of Hawaiʻi Press, 1997), an archive.org
 * loan read from the page images for the user (twice; every figure legible):
 *
 * - Prices: Table 6.5, pp. 202–203, Singapore's weighted cost of living, December 1941 = 100, from
 *   "Sliding Scale of Values of the Japanese Dollar Throughout the Period of Occupation" (Registrar of
 *   Malayan Statistics, 1947; CO852/726/3). July and November only in 1942, then every month to May
 *   1945.
 * - Rates: Table 11.8, p. 332, the value of Malayan $100 in occupation currency under the Debtor and
 *   Creditor (Occupation Period) legislation (Federation of Malaya, end of 1948; Singapore, early
 *   1949): the second revised scale, which the text calls "the result" of the select committees'
 *   reconsideration; the book doesn't say outright that it was enacted. Printed for some months only
 *   ("the complete scale established equivalencies on a monthly basis"): the year's mean is taken
 *   over months filled log-linearly between them (derived). Through the Malayan dollar's par of two
 *   shillings and fourpence, 60 to 7 pounds.
 */
import { monthNumber } from '../../../src/lib/domain/period.js';
import type { Tier, Year } from '../../../src/lib/domain/types.js';
import { citeText, read, wiki } from '../cite.js';
import type { MonthlyPrices, Months } from '../monthly.js';
import type { CuratedRates } from './hyperinflations.js';

export const MY_OCC = 'MY-OCC';

const BOOK =
	'Kratoska, P. H. (1997). The Japanese Occupation of Malaya: A Social and Economic History. Honolulu: University of Hawaiʻi Press';
const URL = 'https://archive.org/details/japaneseoccupati0000krat';

/** Singapore's weighted cost of living, December 1941 = 100, by month (null: not given). */
const SINGAPORE: Record<number, (number | null)[]> = {
	1942: [null, null, null, null, null, null, 195.1, null, null, null, 259.6, null],
	1943: [319.3, 328.0, 321.6, 329.2, 346.1, 420.1, 466.1, 527.2, 556.5, 603.7, 660.3, 762.1],
	1944: [912.8, 1211, 1490, 1929, 2047, 2121, 2343, 2813, 3171, 3410, 3867, 4310],
	1945: [5094, 5864, 7341, 8600, 10980]
};

/** Table 11.8's second revised scale: occupation dollars for 100 Malayan dollars, as printed. */
const SCALE: [year: number, month: number, value: number][] = [
	[1942, 2, 100],
	[1942, 4, 100],
	[1942, 5, 100],
	[1942, 12, 100],
	[1943, 1, 105],
	[1943, 6, 224],
	[1943, 7, 254],
	[1944, 1, 455],
	[1944, 7, 1010],
	[1945, 1, 2000],
	[1945, 8, 10300] // 1 August; 95,000 on 12 August, "no value" from the 13th
];

/** Malayan dollars to the pound: two shillings and fourpence. */
const PAR = 60 / 7;
/** US dollars to the pound, 1940–1949. */
const STERLING = 4.03;

const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;

/** The scale for every month February 1942 – August 1945, log-linear between printed months. */
const filled = (): Map<number, number> => {
	const out = new Map<number, number>();
	const pts = SCALE.map(([y, m, v]) => [monthNumber(y, m), v] as const);
	for (let i = 0; i + 1 < pts.length; i++) {
		const [a, va] = pts[i]!;
		const [b, vb] = pts[i + 1]!;
		for (let n = a; n <= b; n++) out.set(n, va * (vb / va) ** ((n - a) / (b - a)));
	}
	return out;
};

const TABLE_6_5 = read(`${BOOK}, Table 6.5, pp. 202–203`, URL, [
	'SINGAPORE COST OF LIVING INDICES, 1942–5',
	'(Dec. 1941 = 100)'
]);
const TABLE_11_8 = read(`${BOOK}, Table 11.8, p. 332`, URL, [
	'SLIDING SCALES ESTABLISHING THE VALUE OF MALAYAN $100 IN OCCUPATION CURRENCY',
	'The complete scale established equivalencies on a monthly basis, and on a daily basis for 1-12 August.'
]);
const AT_PAR = read(
	`${BOOK}, p. 209`,
	URL,
	'These notes were declared legal tender on 23 February 1942 and valued at par with the Straits dollar'
);
const STERLING_PEG = wiki(
	'Pound sterling',
	'In 1940, an agreement with the US pegged sterling to the US dollar at a rate of £1 = US$4.03.'
);
const MALAYAN_PAR = wiki(
	'Malayan dollar',
	'with 1 dollar = two shillings four pence sterling (60 dollars = 7 pounds)'
);

const PRICE_NOTE = `Singapore's weighted cost of living, December 1941 = 100, in the money in use: the occupation dollar. From the Registrar of Malayan Statistics' "Sliding Scale of Values of the Japanese Dollar" (1947), as Kratoska gives it. ${citeText(TABLE_6_5)}`;
const RATE_NOTE = `The value of 100 Malayan dollars in occupation dollars under the Debtor and Creditor (Occupation Period) legislation of 1948–1949, its second revised scale (the book doesn't say outright that this one was enacted); times the Malayan dollar's par of 60 to 7 pounds. The notes were issued at par with the Straits dollar in February 1942. ${citeText(TABLE_11_8)} ${citeText(MALAYAN_PAR)}`;

/** The occupation's prices by year, the mean of its months (derived). */
export const MY_OCC_PRICES: { year: Year; value: number; tier: Tier; note: string }[] =
	Object.entries(SINGAPORE).map(([y, ms]) => {
		const known = ms.filter((v): v is number => v !== null);
		const year = Number(y);
		return {
			year,
			value: mean(known),
			tier: (year === 1942 ? 'D' : known.length === 12 ? 'B' : 'C') as Tier,
			note: `${PRICE_NOTE} ${
				year === 1942
					? 'July and November only.'
					: known.length === 12
						? 'The mean of its twelve months.'
						: 'January to May only, the table’s last months.'
			}`
		};
	});

/** Occupation dollars per pound by year, the mean of the scale's months (derived). */
export const MY_OCC_FX = (() => {
	const months = filled();
	return [1942, 1943, 1944, 1945].map((year) => {
		const vs = [...months].filter(([n]) => Math.floor(n / 12) === year).map(([, v]) => v);
		return {
			id: 'X-MYJ',
			to: 'GBP',
			year,
			ratio: (mean(vs) / 100) * PAR,
			source: 'kratoska-1997' as const,
			tier: (year === 1942 ? 'C' : 'D') as Tier,
			note: `${RATE_NOTE} ${
				year === 1942
					? 'At par from February to December.'
					: `The scale is printed for ${year === 1945 ? 'January and 1 August' : 'some months'} only; the year's mean is taken over the months between, filled log-linearly.`
			}`
		};
	});
})();

/** The month's index; Months is keyed by monthNumber. */
const months = (table: Record<number, (number | null)[]>): Months =>
	new Map(
		Object.entries(table).flatMap(([y, ms]) =>
			ms.flatMap((v, i): [number, number][] =>
				v === null ? [] : [[monthNumber(Number(y), i + 1), v]]
			)
		)
	);

export const MY_OCC_MONTHLY_PRICES: MonthlyPrices = {
	source: 'kratoska-1997',
	values: months(SINGAPORE),
	tier: () => 'B',
	note: () => PRICE_NOTE
};

/**
 * Occupation dollars per US dollar by month, through sterling's $4.03: the printed months (C) and
 * those filled between them (D).
 */
const perDollar = (v: number) => ((v / 100) * PAR) / STERLING;
const PRINTED = new Set(SCALE.map(([y, m]) => monthNumber(y, m)));
export const MY_OCC_MONTHLY_RATES: CuratedRates[] = [
	{
		currency: 'X-MYJ',
		source: 'kratoska-1997',
		values: new Map(SCALE.map(([y, m, v]) => [monthNumber(y, m), perDollar(v)])),
		tier: 'C',
		note: `${RATE_NOTE} ${citeText(STERLING_PEG)}`
	},
	{
		currency: 'X-MYJ',
		source: 'kratoska-1997',
		values: new Map(
			[...filled()].filter(([n]) => !PRINTED.has(n)).map(([n, v]) => [n, perDollar(v)])
		),
		tier: 'D',
		note: `${RATE_NOTE} ${citeText(STERLING_PEG)} Not printed for this month: filled log-linearly between the months either side.`
	}
];

export const MY_OCC_CITES = [TABLE_6_5, TABLE_11_8, AT_PAR, MALAYAN_PAR, STERLING_PEG].map(
	(cite, i) => ({
		label: `Malayan occupation ${i}`,
		cite
	})
);
