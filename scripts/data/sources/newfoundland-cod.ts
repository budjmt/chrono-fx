/**
 * Dried cod by the quintal in Newfoundland, 1681–1901 (R-175): what debts to the merchants were paid in. Its prices
 * are those of the island, in sterling and then in its dollars. It joins the other units in trade-units.ts.
 * The evidence, with what was left out, is in "Newfoundland's cod" in docs/research/m0-data-sources.md.
 */
import type { Currency, Tier, Year } from '../../../src/lib/domain/types.js';
import { read, type Citation } from '../cite.js';
import type { Point } from './trade-units.js';

export const COD_UNIT: Currency = {
	id: 'X-NFC',
	name: 'Dried cod (quintal)',
	aliases: ['cod', 'codfish', 'salt cod', 'saltfish', 'fish', 'truck', 'Newfoundland', 'Canada'],
	minorUnits: 2,
	issuers: [],
	region: 'americas',
	// From the order of 1681 that had planters' debts collected in fish, to the last of the prices. Payment in fish
	// went on into the 20th century.
	validFrom: 1681,
	validTo: 1901,
	kind: 'national'
};

const POPE_URL =
	'https://memorial.scholaris.ca/bitstreams/c66122d2-4903-488a-98d8-cdedfd8df258/download';
const RYAN_URL =
	'https://memorial.scholaris.ca/bitstreams/95c56296-a25d-4825-af33-1d1cc50638a3/download';
export const POPE = (page: number, quote: string | string[]): Citation =>
	read(
		`Pope, P. E. (1992). The South Avalon Planters, 1630 to 1700 (PhD thesis, Memorial University of Newfoundland), p. ${page}`,
		POPE_URL,
		quote
	);
const RYAN_TABLES = (page: string, quote: string | string[]): Citation =>
	read(
		`Ryan, S. (1971). The Newfoundland cod fishery in the nineteenth century (MA thesis, Memorial University of Newfoundland), ${page}`,
		RYAN_URL,
		quote
	);
const RYAN_ARTICLE = (quote: string | string[]): Citation =>
	read(
		'Ryan, S. (1983). Fishery to Colony: A Newfoundland Watershed, 1793–1815. Acadiensis, 12(2)',
		'https://journals.lib.unb.ca/index.php/Acadiensis/article/download/11587/12336/15581',
		quote
	);

/** Quintals to the pound, from shillings to the quintal. */
const quintals = (shillings: number) => 20 / shillings;
const said = (shillings: number) => {
	const pence = Math.round(shillings * 12);
	return `${Math.floor(pence / 12)}s${pence % 12 ? ` ${pence % 12}d` : ''}`;
};

/** Pope's table 1.1: merchantable cod at Newfoundland, in shillings sterling and tenths. */
const SEVENTEENTH: [Year, number][] = [
	[1681, 11.5],
	[1684, 10.9],
	[1691, 12],
	[1693, 10.8],
	[1699, 13.5],
	[1702, 7.8]
];

/** Ryan's table 15, from C.O. 194: the lowest and the highest price of each year, in shillings. */
const RANGES: [Year, number, number][] = [
	[1801, 14.5, 22.5],
	[1803, 12, 15],
	[1804, 10.5, 16.5],
	[1805, 10, 14.5],
	[1807, 8.5, 13.5],
	[1808, 9, 14.5],
	[1809, 9.5, 13.5],
	[1810, 8, 14.5],
	[1811, 11.5, 22],
	[1812, 11, 22.5],
	[1813, 24, 32],
	[1814, 14.5, 24.5],
	[1815, 14, 21],
	[1816, 9, 15],
	[1817, 8, 14],
	[1818, 10, 17],
	[1819, 9, 17],
	[1820, 9, 14],
	[1821, 8, 14],
	[1822, 6, 10.5],
	[1823, 6, 13],
	[1824, 7, 13],
	[1825, 7, 12],
	[1826, 8, 12],
	[1827, 8, 12.5],
	[1828, 7, 12.5],
	[1829, 7.5, 13],
	[1830, 8, 12],
	[1831, 8, 12],
	[1832, 8, 13],
	[1833, 7, 12]
];

/** Ryan's table 36, from the Journals of the colony: the average price of what was exported, 1850–64. */
const SHILLINGS = [10, 10, 10, 12, 13, 12, 12, 14, 15, 16, 19, 13, 15, 19, 19];
/** The same, in Newfoundland dollars, 1865–1901; 1892 is blank. */
const DOLLARS: (number | null)[] = [
	4.23,
	5.09,
	3.62,
	3.45,
	4.0,
	4.01,
	4.09,
	4.08,
	4.06,
	4.13,
	4.54,
	5.32,
	4.53,
	4.44,
	3.51,
	3.33,
	4.36,
	4.84,
	4.06,
	3.94,
	3.2,
	3.15,
	4.11,
	4.38,
	4.39,
	4.12,
	4.25,
	null,
	4.0,
	3.46,
	3.13,
	3.16,
	2.56,
	2.82,
	3.62,
	4.19,
	4.19
];
/** The dollar at 4s 2d sterling, and from 1895 the Canadian dollar's par (curation.ts). */
const toThePound = (year: Year) => (year < 1895 ? 4.8 : 4.8667);

const one = (year: Year, s: number, tier: Tier, source: string, how: string, cites: Citation[]) =>
	({ years: [year, year], value: quintals(s), tier, source, how, cites }) satisfies Point;

export const NEWFOUNDLAND_COD: Point[] = [
	...SEVENTEENTH.map(([year, s], i) =>
		one(
			year,
			s,
			year === 1693 ? 'D' : 'C',
			'pope-1992',
			`A quintal (112 lb) of merchantable cod, the best grade, was ${s.toFixed(1)} shillings sterling at Newfoundland in ${year}, from a document of the time.${year === 1693 ? ' This one is from a merchant’s ledger, taken to be in Massachusetts money and turned into sterling.' : ''}`,
			i ? [] : [POPE(24, ['Prices of Newfoundland merchantable cod', 'SHILLINGS per QUINTAL'])]
		)
	),
	{
		years: [1765, 1765],
		value: quintals(13.5),
		low: quintals(17),
		high: quintals(10),
		tier: 'E',
		source: 'nlgenweb-voyages',
		how: 'Governor Palliser valued the catch of 1765 at 10 to 17 shillings a quintal, here 13s 6d, the middle (derived). It is read from a local history’s copy, not from the governor’s own paper.',
		cites: [
			read(
				'NL GenWeb, “Early Newfoundland Voyages”',
				'https://nlgenweb.dreamhosters.com/pwr_earlynlvessels.htm',
				'cured 136,840 quintals of cod, valued at from 10 shillings to 17 shillings per quintal'
			)
		]
	},
	one(
		1790,
		14,
		'D',
		'ryan-1983',
		'Cod was 14 shillings a quintal in 1790, after a glut. The grade isn’t said.',
		[RYAN_ARTICLE('prices also recovered to 14s. per quintal')]
	),
	one(
		1792,
		15.5,
		'D',
		'ryan-1983',
		'Cod was 15 to 16 shillings a hundredweight at St John’s in the autumn of 1792, here 15s 6d, the middle (derived).',
		[RYAN_ARTICLE("the price in St. John's that autumn was a very healthy 15s. to 16s. per cwt")]
	),
	one(
		1798,
		9,
		'C',
		'ryan-1983',
		'The average price of a planter’s catch in 1798, by the governor’s reckoning: 9 shillings a hundredweight. The best fish made 10 to 11 shillings at St John’s.',
		[
			RYAN_ARTICLE(
				'the average catch for this crew was about 280 cwts at an average price of 9s. per cwt'
			)
		]
	),
	...RANGES.map(([year, low, high], i): Point => ({
		years: [year, year],
		value: quintals((low + high) / 2),
		low: quintals(high),
		high: quintals(low),
		tier: 'C',
		source: 'ryan-1971',
		how: `A quintal of cod was ${said(low)} to ${said(high)} in Newfoundland in ${year}, by its grade, in the governor’s returns. This is the middle, ${said((low + high) / 2)} (derived).${year === 1813 ? ' A later paper by the same author has the best fish at 32 to 42 shillings.' : ''}`,
		cites: i
			? []
			: [
					RYAN_TABLES('p. 234, table 15', [
						'Prices of Newfoundland Dried Cod',
						'14s.6d. to 22s.6d.'
					])
				]
	})),
	...SHILLINGS.map((s, i): Point => ({
		years: [1850 + i, 1850 + i],
		value: quintals(s),
		low: quintals(s),
		high: quintals(s / 1.2),
		tier: 'D',
		source: 'ryan-1971',
		how: `Dried cod left Newfoundland at ${s} shillings a quintal on average in ${1850 + i}. They are taken as sterling (inference). The table doesn’t say, and in the island’s own money they would be a sixth less.`,
		cites: i
			? []
			: [RYAN_TABLES('p. 269, table 36', 'Average price of Dried Cod exported from Newfoundland')]
	})),
	...DOLLARS.flatMap((dollars, i): Point[] => {
		const year = 1865 + i;
		if (dollars === null) return [];
		return [
			{
				years: [year, year],
				value: toThePound(year) / dollars,
				tier: 'C',
				source: 'ryan-1971',
				how: `Dried cod left Newfoundland at $${dollars.toFixed(2)} a quintal on average in ${year}${year >= 1898 ? ', Labrador’s cheaper fish included' : ''}. The pound was ${year < 1895 ? '$4.80' : '$4.8667'} of its dollars (derived).`,
				cites: i ? [] : [RYAN_TABLES('pp. 269–270, table 36', '4.23')]
			}
		];
	})
];
