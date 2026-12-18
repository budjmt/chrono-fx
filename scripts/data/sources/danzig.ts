/**
 * The Danzig gulden's first rates and the Free City's prices (R-120, the user's choice, 2026-12-18).
 *
 * - December 1923 and 1924: the League of Nations, _Memorandum on Currency and Central Banks
 *   1913–1925_, p. 116, New York's rate by month in gulden to the dollar. Its text layer is unusable
 *   there, so the figures were read from the page image. 1924 is the mean of its months (derived).
 * - 1925–27: the fixed 25 to the pound (FX_PEGS, ../curation.ts); 1928–39 in lon-fx.ts.
 * - Prices: the cost of living in Danzig (food, fuel and light, clothing, rent and sundries), from the
 *   League's _Statistical Year-Book_ 1934/35, p. 231 (1913–14 = 100; 1925–34) and 1938/39, p. 235
 *   (1929 = 100; 1928–38), both read from the page images. They agree where they overlap (1928: 99.3
 *   and 99.2 of 1929; 1934: 76.1 and 76.2), and are joined at 1934.
 */
import type { Tier } from '../../../src/lib/domain/types.js';
import { book } from '../cite.js';

export const PL_DZ = 'PL-DZ';

/** Gulden per US dollar in New York, January to December 1924. */
const MONTHS_1924 = [5.87, 5.8, 5.81, 5.74, 5.73, 5.78, 5.73, 5.57, 5.59, 5.57, 5.46, 5.35];

export const DANZIG_FX = [
	{
		id: 'X-PLD',
		to: 'USD',
		year: 1923,
		ratio: 5.73,
		source: 'lon-memorandum-1926' as const,
		tier: 'C' as Tier,
		note: 'New York’s rate for December 1923, the first month quoted: 5.73 gulden to the dollar (League of Nations, 1926, p. 116). The gulden began in late October.'
	},
	{
		id: 'X-PLD',
		to: 'USD',
		year: 1924,
		ratio: MONTHS_1924.reduce((a, b) => a + b, 0) / MONTHS_1924.length,
		source: 'lon-memorandum-1926' as const,
		tier: 'B' as Tier,
		note: 'The mean of New York’s twelve monthly rates (derived): 5.87 gulden to the dollar in January 1924, 5.35 in December, as sterling rose (League of Nations, 1926, p. 116).'
	}
];

/** 1913–14 = 100, as printed (1934/35, p. 231). */
const TO_1934: Record<number, number> = {
	...{ 1925: 141, 1926: 134, 1927: 140, 1928: 141, 1929: 142 },
	...{ 1930: 135, 1931: 124, 1932: 113, 1933: 110, 1934: 108 }
};
/** 1929 = 100, as printed (1938/39, p. 235). */
const FROM_1934: Record<number, number> = {
	...{ 1934: 76.2, 1935: 84.6, 1936: 93, 1937: 97.3, 1938: 97.2 }
};

/** One index, 1913–14 = 100: the later run scaled to the earlier at 1934. */
export const DANZIG_CPI: Record<number, number> = {
	...Object.fromEntries(
		Object.entries(FROM_1934).map(([y, v]) => [y, (v * TO_1934[1934]!) / FROM_1934[1934]!])
	),
	...TO_1934
};

export const DANZIG_CITES = [
	book('lon-memorandum-1926', 285, 'form of note fully backed by English pounds')
].map((cite, i) => ({ label: `Danzig gulden ${i}`, cite }));
