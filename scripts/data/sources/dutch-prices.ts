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

/** Before 1800. */
export const NL_BEFORE_NOTE =
	'Joined at 1800 to van Riel’s index, which has prices falling much less over the 19th century than Clio Infra does (R-185).';

export const NL_PRICE_CITES = [
	{ label: 'Dutch prices 1800–1899', cite: TABLE },
	{ label: 'Dutch prices: the standard index', cite: STANDARD },
	{ label: 'Dutch prices: the older index', cite: OLDER }
];
