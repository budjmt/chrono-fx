/**
 * Market prices in North Korea, 2006–2025 (R-021): the Bank of Korea's index of what goods and services cost
 * on the markets, chained from the yearly changes printed in its Issue Note 2026-32 (Lim 2026, figure 1, p. 3).
 *
 * - The note prints no change for 2010, the year after the reform of 30 November 2009 (100 old won to one new),
 *   so there are two runs, 2006 = 100 in the old won and 2010 = 100 in the new, with a break between.
 * - Market prices, not the state's: rations and state shops charged far less. The bank builds it from reports
 *   from inside the country, so C.
 * - Rice alone is in north-korea-rice.ts. It rose more than the index in 2025 (2.4 times, against 1.6).
 */
import type { Tier, Year } from '../../../src/lib/domain/types.js';
import { book, citeText } from '../cite.js';

/** The year in which the second run starts. */
export const KP_BREAK: Year = 2010;

/** Changes on the year before, %, from the labels of figure 1. */
const OLD_WON = [55.9, 55.6, 26.5]; // 2007–2009
const NEW_WON = [
	...[200.7, 92.2, 37.7, 9.2, -4.6, 1.9, -0.1, 7.5, -5.3], // 2011–2019
	...[16.0, 12.7, 5.9, -14.8, -0.5, 63.1] // 2020–2025
];

const CHANGES = book('bok-2026-32', 3, ['55.9 55.6', '200.7', '-14.8', '63.1']);
const INDEX = book('bok-2026-32', 3, '지출목적별 시장물가지수가 포함되어 있다');

const NOTE = `Prices on North Korea’s markets, from the Bank of Korea’s index, chained from its yearly changes (derived). Not the state’s prices, which were far lower. The bank works from reports from inside the country. ${citeText(CHANGES)}`;

const chain = (from: Year, changes: readonly number[]) => {
	let level = 100;
	return [
		{ year: from, value: level },
		...changes.map((c, i) => ({ year: from + 1 + i, value: (level *= 1 + c / 100) }))
	];
};

export const KP_PRICES: { year: Year; value: number; tier: Tier; note: string }[] = [
	...chain(2006, OLD_WON).map((p) => ({
		...p,
		tier: 'C' as Tier,
		note: `${NOTE} In the won used until 30 November 2009; not joined to later prices, as no change is printed for 2010.`
	})),
	...chain(KP_BREAK, NEW_WON).map((p) => ({ ...p, tier: 'C' as Tier, note: NOTE }))
];

export const KP_PRICE_CITES = [CHANGES, INDEX].map((cite, i) => ({
	label: `KP prices ${i}`,
	cite
}));
