/**
 * The Netherlands' consumer prices, 1807–1899 (R-185), from Smits, Horlings and van Zanden, Dutch GNP
 * and its Components, 1800–1913 (Groningen, 2000): Table E.1 (pp. 160–162), the price index of private
 * consumer expenditure, 1913 = 100, in whole numbers. It weighs retail prices by what was consumed, with
 * rent and services, and has no figure for 1809–1814. Read from a copy of the free PDF in the user's cache.
 *
 * Clio Infra's Dutch rates, used before, have prices falling to a quarter over 1807–1899, where this
 * index falls to 0.59. They rise 44% in 1863 alone, when this one falls 3%.
 */
import type { Tier, Year } from '../../../src/lib/domain/types.js';
import { book, citeText } from '../cite.js';

/** Table E.1, private, price index, 1913 = 100. */
const BEFORE_1809: Record<Year, number> = { 1807: 133, 1808: 129 };
/** The same, 1815–1900. */
const FROM_1815: number[] = [
	122, 129, 136, 124, 112, 108, 101, 99, 105, 94, 99, 96, 98, 97, 98, 101, 104, 100, 92, 92, 91, 92,
	92, 94, 99, 96, 95, 93, 89, 87, 90, 96, 103, 89, 85, 88, 87, 91, 95, 106, 106, 107, 105, 96, 95,
	97, 102, 110, 107, 111, 109, 114, 102, 102, 101, 97, 107, 119, 122, 122, 108, 106, 110, 105, 100,
	101, 103, 103, 96, 91, 86, 82, 84, 84, 87, 88, 90, 83, 81, 81, 76, 77, 77, 77, 78, 83
];

/** The year the index is joined to the later series. */
export const NL_JOIN = 1900;

const TABLE = book('smits-2000', 160, 'Consumer Expenditure, 1800-1913');
const METHOD = book(
	'smits-2000',
	62,
	'The final step in the estimates is the construction of a comprehensive cost-of-living index'
);

const NOTE = `The price index of what Dutch households spent, from Smits, Horlings and van Zanden (Table E.1), joined to the later series at ${NL_JOIN}. Clio Infra's Dutch rates, used before, have prices falling to a quarter over 1807–1899, where this index falls to 0.59 (R-185). ${citeText(TABLE)}`;

/** Index on 1913 = 100, to be joined to the economy's level in `NL_JOIN`. */
export const NL_PRICES: { year: Year; index: number; tier: Tier; note: string }[] = [
	// C: the years between them and 1815 have no figure.
	...Object.entries(BEFORE_1809).map(([year, index]) => ({
		year: Number(year),
		index,
		tier: 'C' as Tier,
		note: NOTE
	})),
	...FROM_1815.map((index, i) => ({ year: 1815 + i, index, tier: 'B' as Tier, note: NOTE }))
];

/** 1809–1814, which the index leaves out. */
export const NL_BETWEEN_NOTE =
	'The index of Smits, Horlings and van Zanden has no figure for 1809–1814. Clio Infra’s yearly rates are used, with the same small correction each year so that they meet the index at 1808 and 1815 (derived, R-185).';
/** Before 1807. */
export const NL_BEFORE_NOTE =
	'Joined at 1807 to the index of Smits, Horlings and van Zanden, which has prices falling much less over the 19th century than Clio Infra does (R-185).';

export const NL_PRICE_CITES = [
	{ label: 'Dutch prices 1807–1899', cite: TABLE },
	{ label: 'Dutch prices: how the index was made', cite: METHOD }
];
