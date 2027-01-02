/**
 * The Netherlands' consumer prices, 1800–1899 (R-185), from van Riel, Commodity, product and factor
 * prices in the Netherlands, 1800–1913 (Utrecht University, 2021; CC BY 4.0): "consumer price
 * indices.csv", 1913 = 100, the same as appendix table F.9 (pp. 708–709). Of its indices, this is the
 * author's standard one, "adaptive manual worker": retail prices weighed by what working families' budgets
 * show they spent, the weights changing as the budgets do.
 *
 * It takes the place of Clio Infra's Dutch rates, which have prices falling to 0.24 over 1800–1899, where
 * this index falls to 0.56. The index of Smits, Horlings and van Zanden (2000) is not used: van Riel, who
 * collected the prices it is made from, says it used an early selection of wholesale ones (p. 670).
 */
import type { Tier, Year } from '../../../src/lib/domain/types.js';
import { book, citeText } from '../cite.js';

/** "Adaptive manual worker", 1913 = 100, 1800–1900. */
const ADAPTIVE: number[] = [
	137.1, 139.9, 132.4, 131.7, 124.4, 138.8, 134.2, 126.6, 127.7, 125.5, 127, 124.3, 141.6, 131.5,
	119.2, 124.9, 134.1, 149.8, 131.8, 115.3, 103.9, 98.7, 93.4, 92.6, 82.1, 83, 84.6, 91.6, 90.1,
	96.5, 99.8, 102.8, 97.4, 90.8, 87.7, 88.7, 90.3, 89.1, 93.2, 99, 95.7, 95.7, 97.9, 91.8, 86.3,
	97.8, 107.1, 114, 93.5, 88.2, 87.3, 88.4, 92.1, 99.7, 109.3, 115.9, 109, 100.1, 95.2, 92.5, 99.2,
	105.9, 100.5, 93, 91.7, 91.5, 97.8, 100.1, 97.9, 92.1, 94.2, 98.3, 100.2, 101.1, 102.3, 95.2,
	99.9, 102.9, 101.2, 100.3, 98.8, 97, 94.2, 90.5, 86.9, 83.1, 80.4, 80.5, 80.9, 82.2, 86, 89, 83.8,
	78.1, 76.7, 76.5, 75.7, 77.1, 78.1, 76.2, 78.8
];
const FIRST = 1800;

/** The year the index is joined to the later series. */
export const NL_JOIN = 1900;

const TABLE = book(
	'van-riel-2021',
	708,
	'Dutch cost of living indices using different weighting procedures, 1800-1913'
);
const STANDARD = book(
	'van-riel-2021',
	691,
	'traces the standard cost of living series (‘adaptive manual worker’)'
);
const OLDER = book(
	'van-riel-2021',
	670,
	'using a preliminary selection of wholesale price series from the present study'
);

const NOTE = `Van Riel's index of what Dutch working families paid, from shop prices and household budgets ("adaptive manual worker", 1913 = 100), joined to the later series at ${NL_JOIN}. Clio Infra's Dutch rates, used before, have prices falling to 0.24 over 1800–1899, where this index falls to 0.56 (R-185). ${citeText(TABLE)}`;

/** Index on 1913 = 100, to be joined to the economy's level in `NL_JOIN`. */
export const NL_PRICES: { year: Year; index: number; tier: Tier; note: string }[] = ADAPTIVE.map(
	(index, i) => ({ year: FIRST + i, index, tier: 'B', note: NOTE })
);

/**
 * How the years before 1800 are joined to van Riel's (R-185, the user's choice of 2027-01-01). Clio Infra's rates
 * are sound to about 1790 but miss part of the rise of 1795, so joined at 1800 they set every earlier year a fifth too
 * high. The consumer price index in van Zanden and van Leeuwen's national accounts of Holland (2018, "estimatesHolland1510-1807.xlsx",
 * sheet "banking", column B, "is cpi") agrees with both: with Clio's yearly course before, and with van Riel
 * over 1800–1807, within 2.6% a year. That dataset is CC BY-SA 4.0, so only the figures the join needs are taken, as
 * facts: the five years 1795–1799, and its geometric means (derived) over the two spans where it is matched.
 */
export const NL_BRIDGE = {
	source: 'van-zanden-leeuwen-2018',
	/** Matched to Clio Infra's rates over these years. */
	before: { from: 1750, to: 1794, mean: 60.76 },
	/** Matched to van Riel's index over these years. */
	after: { from: 1800, to: 1807, mean: 96.566 },
	years: [
		[1795, 101.244],
		[1796, 91.061],
		[1797, 70.191],
		[1798, 71.324],
		[1799, 85.293]
	] as const,
	tier: 'C' as Tier,
	note: 'The consumer price index in van Zanden and van Leeuwen’s national accounts of Holland (2018), joined over 1800–1807 to van Riel’s, with which it agrees within 2.6% a year. Clio Infra’s rates, used for earlier years, miss part of the rise of 1795 (R-185).'
};

/** Before 1795. */
export const NL_BEFORE_NOTE =
	'Joined to van Riel’s index for 1800 on by way of van Zanden and van Leeuwen’s index for Holland (2018), matched over 1750–1794 and 1800–1807, since Clio Infra’s rates miss part of the rise of 1795 (R-185).';

export const NL_PRICE_CITES = [
	{ label: 'Dutch prices 1800–1899', cite: TABLE },
	{ label: 'Dutch prices: the standard index', cite: STANDARD },
	{ label: 'Dutch prices: the older index', cite: OLDER }
];
