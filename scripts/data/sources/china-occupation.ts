/**
 * Prices in Japanese-occupied China, August 1941 – August 1945 (R-095): the economies of the Federal
 * Reserve Bank of China's yuan in the north ('CN-NC', Beijing) and the Central Reserve Bank's in the
 * centre ('CN-CC', Shanghai), like the occupied Philippines' and Malaya's. From T. H. Wong, "The
 * ‘internal financing mechanism’ and (hyper)inflation in the wartime Japanese Empire", Financial
 * History Review 32(1) (2025), Table 6, pp. 69–70 (open access, CC BY 4.0): monthly wholesale prices,
 * 1936 = 100, from the Bank of Japan's wartime statistics (1947). Read from the page images; every
 * month-on-month change agrees with the table's own inflation column.
 *
 * Official prices, not black-market ones (Wong, p. 44): C. Beijing has no figure for December 1944
 * or January 1945. Shanghai's has none for December 1944, and its 1945 figures (1,239 in January,
 * against 94,170 in November 1944) are on another base the table doesn't give: left out.
 * The yuans have rates only to 1941 (curation.ts; the yen has none from December 1941 to 1949), so
 * these prices carry a later yuan back to 1941.
 */
import { monthNumber } from '../../../src/lib/domain/period.js';
import type { Tier, Year } from '../../../src/lib/domain/types.js';
import { book, citeText } from '../cite.js';
import type { MonthlyPrices, Months } from '../monthly.js';

export const CN_NC = 'CN-NC';
export const CN_CC = 'CN-CC';

type Table = Record<number, (number | null)[]>;
const late1941 = (xs: number[]) => [null, null, null, null, null, null, null, ...xs];

/** Beijing's wholesale prices, 1936 = 100, January to December (null: not given). */
const BEIJING: Table = {
	1941: late1941([454, 457, 470, 498, 518]),
	1942: [533, 550, 565, 590, 631, 645, 660, 604, 618, 661, 718, 817],
	1943: [885, 995, 1220, 1289, 1339, 1184, 1166, 1196, 1227, 1248, 1289, 1382],
	1944: [1492, 1584, 1504, 1706, 1976, 2156, 2406, 2551, 2799, 3359, 4622, null],
	1945: [null, 16789, 32718, 44198, 47355, 66368, 108470, 89472]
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
const OFFICIAL_ONLY = book(
	'wong-2025',
	44,
	'only reflected the movement of official prices, not black market prices'
);

const note = (city: string) =>
	`${city}’s wholesale prices, 1936 = 100, in the occupation’s yuan, from the Bank of Japan’s wartime statistics as Wong (2025) gives them. Official prices, not black-market ones. ${citeText(TABLE_6)} ${citeText(OFFICIAL_ONLY)}`;

const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;

const yearly = (table: Table, city: string) =>
	Object.entries(table).map(([y, ms]) => {
		const known = ms.filter((v): v is number => v !== null);
		const year = Number(y);
		const partial = year === 1941 || year === 1945;
		return {
			year: year as Year,
			value: mean(known),
			tier: (partial ? 'D' : 'C') as Tier,
			note: `${note(city)} The mean of ${known.length === 12 ? 'its twelve months' : `${known.length} months`}${
				year === 1941
					? ', August to December: the table starts in August 1941'
					: year === 1945
						? ', February to August'
						: known.length < 12
							? '; none is given for December'
							: ''
			}.`
		};
	});

export const CN_NC_PRICES = yearly(BEIJING, 'Beijing');
export const CN_CC_PRICES = yearly(SHANGHAI, 'Shanghai');

const months = (table: Table): Months =>
	new Map(
		Object.entries(table).flatMap(([y, ms]) =>
			ms.flatMap((v, i): [number, number][] =>
				v === null ? [] : [[monthNumber(Number(y), i + 1), v]]
			)
		)
	);

const monthly = (table: Table, city: string): MonthlyPrices => ({
	source: 'wong-2025',
	measures: 'wholesale',
	values: months(table),
	tier: () => 'C',
	note: () => note(city)
});

export const CN_NC_MONTHLY_PRICES = monthly(BEIJING, 'Beijing');
export const CN_CC_MONTHLY_PRICES = monthly(SHANGHAI, 'Shanghai');

export const CN_OCC_CITES = [TABLE_6, OFFICIAL_ONLY].map((cite, i) => ({
	label: `Occupied China prices ${i}`,
	cite
}));
