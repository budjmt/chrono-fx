/**
 * Kraków's retail prices by month under the German occupation (R-193): Hanke, Krus and Gawlik (2020),
 * "Hyperinflation in the General Government", World Economics 21(2), figure 2, p. 123, after a price
 * study of 1947 (their "Smoliwski").
 *
 * The figure charts each month's change. The line was fitted between its points on the image, where 1% is 4.9
 * pixels. Four months are printed in the text and used as printed: January 1940 (71.4), May and June 1941 (39.6
 * and 40.3), and August 1944 (54.4). Checks: December on December, 1944 comes to 92% and 1945 to 10%, against the
 * printed 93.4 and 11.2. Kraków's cost of living (Łazowska, table on the index of July 1939 = 100) was 4,060 in January
 * 1943 and 9,060 in October 1944; this has about 3,800 and 7,100.
 */
import type { Tier, Year } from '../../../src/lib/domain/types.js';
import { monthNumber } from '../../../src/lib/domain/period.js';
import { book, type Citation } from '../cite.js';

/** Each month's change, in percent, from February 1939. */
const CHANGES = [
	...[-0.8, 1.9, 3.5, -0.4, 3.9, -3.2, -6.9, 23, 21.7, 21.3, 33.3],
	...[71.4, 44.3, -3.7, -2.8, 24.9, -4.4, -15.5, -8.2, -3.9, 1.2, 6.3, 11.5],
	...[20.6, -3.4, -3.7, 10.1, 39.6, 40.3, 6.1, -12.6, 0.9, 6.1, 7.7, 7.7],
	...[13, 9.1, 16.8, 8.3, 4.2, -5.4, -1.4, 3.7, 0, 4.5, 3.7, 25],
	...[15, 10.7, 3, 0, -4.8, -4.3, 5.3, -2.1, -7.5, 6.6, 9.9, 4.3],
	...[-3.3, -4.6, 1.7, 4.2, -1.6, 0.1, 8.7, 54.4, -7.8, 3.5, 7.2, 16.2]
];

const index = new Map<number, number>([[monthNumber(1939, 1), 1]]);
CHANGES.reduce((level, change, i) => {
	const next = level * (1 + change / 100);
	index.set(monthNumber(1939, 2) + i, next);
	return next;
}, 1);

const average = (year: Year, months: number) =>
	Array.from({ length: months }, (_, i) => index.get(monthNumber(year, i + 1))!).reduce(
		(a, b) => a + b,
		0
	) / months;

const YEARS = [1940, 1941, 1942, 1943, 1944] as const;

/** January 1940 to December 1944. */
export const KRAKOW_MONTHS = new Map([...index].filter(([m]) => m >= monthNumber(YEARS[0], 1)));

/** Each year's average as a multiple of January to August 1939, before the war (derived). */
export const KRAKOW_TIMES: Record<Year, number> = Object.fromEntries(
	YEARS.map((y) => [y, average(y, 12) / average(1939, 8)])
);

export const KRAKOW_NOTE =
	'Retail prices of food and household goods in Kraków, read off a chart of each month’s change.';

type Points = Map<number, { value: number; source: string; tier: Tier; note?: string }>;

/** Poland under the occupation, before the join across the war (CPI_JOINS). */
export function polandOccupied(base: Points): void {
	const y1939 = base.get(1939)!.value;
	for (const y of YEARS) {
		const times = KRAKOW_TIMES[y]!;
		base.set(y, {
			value: y1939 * times,
			source: 'hanke-gg-2020',
			tier: 'D',
			note: `${KRAKOW_NOTE} The year’s average is ${times.toFixed(1)} times the months before the war.${
				y === 1942
					? ' An estimate for a worker’s family in Warsaw that spring is far lower: 7 times.'
					: ''
			}`
		});
	}
}

export const KRAKOW_CITES: { label: string; cite: Citation }[] = [
	{
		label: 'Months, PL 1940–44',
		cite: book('hanke-gg-2020', 123, 'Figure 2: Krakow monthly inflation rates')
	},
	{ label: 'PL, January 1940', cite: book('hanke-gg-2020', 131, ['General Government', '71.4%']) },
	{ label: 'PL, August 1944', cite: book('hanke-gg-2020', 132, '54.4%') }
];
