/**
 * Haiti's paper gourde from 1866 to 1869, the civil war included, by month (R-136, 2026-12-25): what a silver or gold dollar
 * cost at Port-au-Prince in the government's paper. Put together from dated market letters that Dutch
 * papers reprinted in their trade columns, the Nieuwe Rotterdamsche Courant, the Opregte Haarlemsche
 * Courant, the Rotterdamsche Courant and the Algemeen Handelsblad (Delpher), and from the New York Herald's (Library of Congress). Each
 * reading, with its date, wording and link: investigations/R-136-silver-pesos/data/haiti-1867-69.csv.
 */
import { monthNumber } from '../../../src/lib/domain/period.js';
import type { Tier } from '../../../src/lib/domain/types.js';
import type { CuratedRates } from './older-inflations.js';

/** Spanish dollars to the pound sterling, by the gold in the doubloon of 16 dollars (27 g at 875; the sovereign 7.32238 g). */
export const DOLLARS_PER_POUND = 16 / ((27 * 0.875) / 7.32238);

interface Reading {
	year: number;
	month: number;
	/** Gourdes to the dollar, one for each letter; a range counts as its middle. */
	gourdes: number[];
	tier: Tier;
	note: string;
}
/** Most letters of 1866 and January 1867 quote bills on Europe in gourdes to the doubloon of 16 dollars. */
const doubloon = (gourdes: number): number => gourdes / 16;

/**
 * The unit is in the letter of 23 December 1866: "Cours op Parijs Ps. 400 ⅌ Doubl, Dollars, Ps. 23¼ à 24".
 * On 25 September gold was at 18 and doubloons at 292 (16.2 dollars to one). Bills on Paris cost 1 or 2%
 * more than on London, so the figure is not a price for pounds or francs. London's is used where both are given.
 */
const READINGS: Reading[] = [
	...(
		[
			[2, [266, 264]],
			[3, [272.5, 280]],
			[4, [284, 277]],
			[5, [283, 300]],
			[6, [356]],
			[7, [344]],
			[8, [350, 330, 318]],
			[9, [296, 292]],
			[10, [296.8]],
			[11, [330]],
			[12, [342, 400]]
		] as [number, number[]][]
	).map(([month, quotes]): Reading => ({
		year: 1866,
		month,
		gourdes: quotes.map(doubloon),
		tier: 'C',
		note: ''
	})),
	{ year: 1867, month: 1, gourdes: [400, 408].map(doubloon), tier: 'C', note: '' },
	{ year: 1867, month: 3, gourdes: [30], tier: 'C', note: '' },
	{ year: 1867, month: 9, gourdes: [34], tier: 'C', note: '' },
	{ year: 1867, month: 10, gourdes: [31], tier: 'C', note: '' },
	{ year: 1867, month: 12, gourdes: [37.5], tier: 'C', note: '' },
	{
		year: 1868,
		month: 2,
		gourdes: [29, 31],
		tier: 'C',
		note: '29 asked on the 1st, with a fall expected, and 31 (nominal) on the 24th.'
	},
	{ year: 1868, month: 3, gourdes: [32], tier: 'C', note: '32 on the 19th.' },
	{
		year: 1868,
		month: 4,
		gourdes: [38, 35, 36.5, 34],
		tier: 'C',
		note: '38 on the 8th (33½ in bills), 35 on the 15th and 36½ on the 24th; the New York Herald had 34.'
	},
	{
		year: 1868,
		month: 5,
		gourdes: [37, 50],
		tier: 'C',
		note: '37 early in the month and 50 by the 18th, when gold cost 53 to 55 at Cap-Haïtien.'
	},
	{
		year: 1868,
		month: 7,
		gourdes: [55],
		tier: 'D',
		note: '55 on the 18th at Cap-Haïtien; Port-au-Prince was under siege and no rate from there was found.'
	},
	{
		year: 1868,
		month: 8,
		gourdes: [60],
		tier: 'D',
		note: '60 (nominal) on the 17th at Cap-Haïtien; no rate from Port-au-Prince was found.'
	},
	{
		year: 1868,
		month: 10,
		gourdes: [85, 100, 105],
		tier: 'C',
		note: '85 or a little more on the 9th, 100 on the 27th and 105 by the end.'
	},
	{
		year: 1868,
		month: 11,
		gourdes: [110, 125],
		tier: 'C',
		note: '110 early in the month and 125 on the 20th.'
	},
	{
		year: 1868,
		month: 12,
		gourdes: [130, 125, 130],
		tier: 'C',
		note: '130 on the 5th, 120 to 130 on the 12th and 130 on the 22nd.'
	},
	{
		year: 1869,
		month: 1,
		gourdes: [135, 137.5],
		tier: 'C',
		note: '135 on the 5th and 135 to 140 on the 16th.'
	},
	{
		year: 1869,
		month: 2,
		gourdes: [137.5, 145],
		tier: 'C',
		note: '135 to 140 on the 7th and 145 on the 27th.'
	},
	{
		year: 1869,
		month: 3,
		gourdes: [270, 300],
		tier: 'C',
		note: '270 on the 18th and 300 on the 23rd.'
	},
	{
		year: 1869,
		month: 4,
		gourdes: [280, 245],
		tier: 'D',
		note: '270 to 290 on the 8th and 240 to 250 on the 23rd. For a few days at the start of the month it was said to be 600, 1,200 and even 1,500, which is not in the average.'
	},
	{ year: 1869, month: 5, gourdes: [242.5], tier: 'C', note: '240 to 245 on the 14th.' },
	{
		year: 1869,
		month: 6,
		gourdes: [300, 330, 350],
		tier: 'C',
		note: '300 on the 3rd, 330 on the 8th and 350 later in the month.'
	},
	{ year: 1869, month: 7, gourdes: [1000], tier: 'D', note: '1,000 on the 17th.' },
	{
		year: 1869,
		month: 8,
		gourdes: [925, 950, 1000, 950, 975],
		tier: 'C',
		note: '900 to 950 on the 6th, 950 on the 10th, 950 to 1,000 later in the month.'
	},
	{
		year: 1869,
		month: 9,
		gourdes: [1050, 1100, 1600, 1100, 1450],
		tier: 'D',
		note: '1,000 to 1,100 on the 14th and 1,100 on the 18th. In the last week letters have 1,100, 1,400 to 1,500 and 1,400 to 1,800.'
	},
	{
		year: 1869,
		month: 10,
		gourdes: [2000, 1850],
		tier: 'C',
		note: '2,000 on the 6th and 1,800 to 1,900 on the 25th.'
	},
	{
		year: 1869,
		month: 11,
		gourdes: [2500, 3750],
		tier: 'D',
		note: '2,500 on the 10th and 3,500 to 4,000 on the 19th.'
	},
	{
		year: 1869,
		month: 12,
		gourdes: [4000],
		tier: 'C',
		note: '4,000 in news that reached Havana on the 23rd.'
	}
];
const mean = (xs: readonly number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
const at = (r: Reading) => monthNumber(r.year, r.month);

const BASIS =
	'Paper gourdes to the dollar at Port-au-Prince, from merchants’ letters: a dollar in coin where they price one, or in bills on Europe, which could be a tenth cheaper. Put in US paper dollars at the year’s average (derived).';
const GAP =
	'No reading was found for this month: it is set in proportion between the months on either side (derived).';

interface Month {
	year: number;
	month: number;
	/** Gourdes to the silver or gold dollar. */
	gourdes: number;
	tier: Tier;
	note: string;
}
/** Every month from February 1866 to December 1869. */
const MONTHS: Month[] = READINGS.flatMap((r, i) => {
	const own: Month = { ...r, gourdes: mean(r.gourdes), note: `${r.note} ${BASIS}` };
	const next = READINGS[i + 1];
	if (!next) return [own];
	const [from, to, steps] = [own.gourdes, mean(next.gourdes), at(next) - at(r)];
	return [
		own,
		...Array.from({ length: steps - 1 }, (_, k): Month => {
			const index = r.month - 1 + k + 1;
			return {
				year: r.year + Math.floor(index / 12),
				month: (index % 12) + 1,
				gourdes: from * (to / from) ** ((k + 1) / steps),
				tier: 'D',
				note: `${GAP} ${BASIS}`
			};
		})
	];
});

/** The year's average: the mean of its months (1866's from February). */
export const haitiWarYear = (year: number): number =>
	mean(MONTHS.filter((m) => m.year === year).map((m) => m.gourdes));

/** 1868 and 1869 by month, in gourdes to the pound. */
export const HT_WAR_RATES: CuratedRates[] = MONTHS.filter((m) => m.year >= 1868).map((m) => ({
	currency: 'X-HTA',
	source: 'haiti-letters-1868',
	hub: 'GBP',
	values: new Map([[monthNumber(m.year, m.month), m.gourdes * DOLLARS_PER_POUND]]),
	tier: m.tier,
	note: m.note
}));
