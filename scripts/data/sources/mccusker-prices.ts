/**
 * United States prices before 1774: McCusker's composite commodity price index, 1860 = 100,
 * Table A-2, column 6 (pp. 323–325), read from the page images of a copy in the user's cache. From
 * 1774 it is the Brady–David–Solar index, which Clio Infra's series matches; before, Philadelphia's
 * wholesale prices in silver: Bezanson's index of 1720–1774, and for 1700–1719 McCusker's own of five
 * commodities (Table A-1), spliced in 1720.
 */
import type { Tier } from '../../../src/lib/domain/types.js';
import { book, citeText } from '../cite.js';

// prettier-ignore
const COMPOSITE = [
	130, 141, 136, 118, 108, 104, 111, 119, 126, 116, // 1700
	100, 105, 119, 128, 128, 88, 72, 76, 88, 92, // 1710
	76, 71, 75, 76, 80, 95, 92, 86, 81, 80, // 1720
	80, 71, 67, 66, 67, 68, 65, 66, 71, 63, // 1730
	66, 91, 81, 71, 66, 64, 65, 71, 82, 84, // 1740
	84, 85, 87, 84, 81, 79, 77, 81, 87, 99, // 1750
	96, 90, 95, 95, 88, 89, 98, 95, 90, 93, // 1760
	100, 96, 109, 101, 97 // 1770–1774
];
export const MCCUSKER_FROM = 1700;
/** The year the index joins Clio Infra's, which is the same index from here on. */
export const MCCUSKER_JOIN = 1774;
export const mccuskerAt = (year: number): number | undefined => COMPOSITE[year - MCCUSKER_FROM];

const TABLE_A2 = book('mccusker-1992', 323, ['CONSUMER PRICE INDEXES', 'Composite']);
const SPLICE = book(
	'mccusker-1992',
	319,
	'An annual series of specie price relatives for the years 1720-74 was constructed'
);
export const MCCUSKER_CITES = [TABLE_A2, SPLICE].map((cite, i) => ({
	label: `McCusker US prices ${i}`,
	cite
}));

export const mccuskerTier = (year: number): Tier => (year < 1720 ? 'D' : 'C');
export const mccuskerNote = (year: number): string =>
	`McCusker’s composite index of prices in the United States, scaled to Clio Infra at ${MCCUSKER_JOIN}, where the two are the same index. Before then it is wholesale prices at Philadelphia, in silver: ${year < 1720 ? 'five commodities, from Bezanson’s papers (McCusker’s Table A-1)' : 'Bezanson’s index, converted from Pennsylvania currency at its rate on London'}. ${citeText(TABLE_A2)}`;
