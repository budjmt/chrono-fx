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

/** A volume of the printed state papers, which abstract what the commodores reported each year. */
const PAPERS = (volume: string, id: string, page: string, quote: string | string[]): Citation =>
	read(
		`Calendar of State Papers, Colonial Series: America and West Indies, ${volume}, ${page}`,
		`https://archive.org/details/${id}`,
		quote
	);
const SIM = 'sim_great-britain-public-record-america-and-the-west-indies_';
export const COD_1701 = PAPERS(
	'1701',
	'calendarofstate_1701grea',
	'p. 530',
	'The price of fish from 17 to 14 rials per quintal by bill, in truck 20 rials.'
);
export const COD_1702 = PAPERS('1702', 'calendarofstatep1702grea', 'pp. 723–724', [
	'to pay their contracted debts at Bill price, which did not exceed 16 ryalls',
	'upon it as a hardship to put of their fish at less than 24 ryalls for payment of such debts'
]);
const RIAL = PAPERS(
	'August 1717 – December 1718',
	`${SIM}august-1717-december-1718`,
	'p. 414',
	'sold in ye country at 14 to 16 rials, or from 7s. to 8s. pr. quintal'
);

/** The commodores' prices, in rials of sixpence: the lowest and the highest, or one. */
const RETURNS: { year: Year; low: number; high: number; usual?: number; cites: Citation[] }[] = [
	{
		year: 1700,
		low: 22,
		high: 22,
		cites: [
			PAPERS(
				'1700',
				'calendarofstatep1700grea',
				'p. 520',
				'sold at (estimate) 22 royals per quintal'
			),
			RIAL
		]
	},
	{ year: 1701, low: 14, high: 17, cites: [COD_1701] },
	{
		year: 1708,
		low: 28,
		high: 28,
		cites: [
			PAPERS(
				'June 1708 – 1709',
				`${SIM}june-1708-1709`,
				'p. 167',
				'The value of fish 14s. per quintal'
			)
		]
	},
	{
		year: 1709,
		low: 22,
		high: 28,
		usual: 24,
		cites: [
			PAPERS(
				'June 1708 – 1709',
				`${SIM}june-1708-1709`,
				'p. 527',
				'The prices of fish was 24 royalls per quintal, some have been sold for 22, and at the last of the year for 28.'
			)
		]
	},
	{
		year: 1712,
		low: 30,
		high: 36,
		cites: [
			PAPERS(
				'July 1712 – July 1714',
				'calendarofstatep1714grea',
				'p. 78',
				'The price of fish this year is from 30 to 36 ryalls per quintall'
			)
		]
	},
	{
		year: 1713,
		low: 34,
		high: 34,
		cites: [
			PAPERS(
				'July 1712 – July 1714',
				'calendarofstatep1714grea',
				'p. 244',
				'Fish proved dear being sold at 17s. per quintal.'
			)
		]
	},
	{
		year: 1714,
		low: 30,
		high: 40,
		cites: [
			PAPERS(
				'August 1714 – December 1715',
				'calendarofstate_17141715grea',
				'p. 27',
				'this year it was very dear, it sould from 30 to 40 ryalls per quintall'
			)
		]
	},
	{
		year: 1715,
		low: 31,
		high: 39,
		cites: [
			PAPERS(
				'August 1714 – December 1715',
				'calendarofstate_17141715grea',
				'pp. 293–294',
				'The first price broke at 39 ryals, and fell before I left to 31'
			)
		]
	},
	{
		year: 1717,
		low: 28,
		high: 30,
		cites: [
			PAPERS(
				'August 1717 – December 1718',
				`${SIM}august-1717-december-1718`,
				'p. 317',
				'fish is commonly broke at 28 or 30 ryals pr. quintal'
			)
		]
	},
	{
		year: 1719,
		low: 26,
		high: 26,
		cites: [
			PAPERS(
				'January 1719 – February 1720',
				'calendarofstatep1720grea',
				'p. 236',
				'Price of the fish 26 ryals pr. quintal'
			)
		]
	},
	{
		year: 1720,
		low: 28,
		high: 28,
		cites: [
			PAPERS(
				'March 1720 – December 1721',
				'calendarofstatep1721grea',
				'p. 178',
				'price, 28 ryals pr. quintal of fish'
			)
		]
	},
	{
		year: 1727,
		low: 27,
		high: 30,
		cites: [
			PAPERS('1726–1727', `${SIM}1726-1727`, 'p. 381', 'prices, fish 30 to 27 ryals per quintal')
		]
	},
	{
		year: 1729,
		low: 25,
		high: 28,
		cites: [
			PAPERS(
				'1728–1729',
				'calendarofstatep1729grea',
				'pp. 509–510',
				'from 28 to 25 ryals per quintal'
			)
		]
	}
];

/**
 * Lydon's table 7-1, "Price, Nfd.", in shillings. Its 13.0 for every year priced from 1701 to 1719 is left out: the
 * commodores' own figures differ from it in seven years of eight. So is 1768, his average of other years. For 1720, 1727
 * and 1729 the commodores' are used.
 */
const LYDON: [Year, number][] = [
	[1722, 14],
	[1723, 14],
	[1724, 13.87],
	[1725, 14.35],
	[1726, 14.11],
	[1730, 12.69],
	[1731, 12.625],
	[1734, 11],
	[1736, 10.25],
	[1748, 12.69],
	[1749, 12.625],
	[1750, 12],
	[1751, 13.25],
	[1764, 11.25],
	[1765, 11.25],
	[1766, 11.25],
	[1767, 11],
	[1769, 12.5],
	[1770, 12],
	[1771, 12.75],
	[1772, 12.5],
	[1773, 11],
	[1774, 11.5],
	[1775, 12]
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

const ANDREWS_1851 = (page: number, leaf: number, quote: string | string[]): Citation =>
	read(
		`Andrews, I. D. (1851). Report on the Trade and Commerce of the British North American Colonies (31st Congress, 2nd session, Senate Ex. Doc. no. 23), p. ${page}`,
		`https://archive.org/details/cihm_64050/page/n${leaf}`,
		quote
	);
const ANDREWS_1853 = (quote: string | string[]): Citation =>
	read(
		'Andrews, I. D. (1853). Report on the Trade and Commerce of the British North American Colonies (32nd Congress, 1st session, Senate Ex. Doc. no. 112), p. 582',
		'https://archive.org/details/cu31924006088193/page/n605',
		quote
	);
const MURRAY_1839 = (quote: string): Citation =>
	read(
		'Murray, H. (1839). An Historical and Descriptive Account of British America, vol. 2. Edinburgh: Oliver and Boyd, p. 311',
		'https://archive.org/details/10281079bsb/page/n318',
		quote
	);

/** What the colony's returns say was exported: quintals of dried cod, and their value in pounds sterling. */
const EXPORTED: { year: Year; quintals: number; pounds: number; cite: Citation }[] = [
	{
		year: 1840,
		quintals: 915_795,
		pounds: 576_245,
		cite: ANDREWS_1851(480, 497, [
			'Articles exported in the year 1840, with their estimated value in sterling.',
			'915,795',
			'576,245'
		])
	},
	{
		year: 1845,
		quintals: 1_000_233,
		pounds: 596_990,
		cite: ANDREWS_1851(489, 506, [
			'Articles exported in 1845, with their estimated value in sterling.',
			'1,000,233',
			'596,990'
		])
	},
	{
		year: 1848,
		quintals: 920_366,
		pounds: 491_924,
		cite: ANDREWS_1851(474, 491, ['Sterling value.', '920,366', '£491,924'])
	},
	{
		year: 1849,
		quintals: 1_175_167,
		pounds: 588_728,
		cite: ANDREWS_1851(474, 491, ['Sterling value.', '1,175,167', '£588,728'])
	}
];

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
	...RETURNS.map(({ year, low, high, usual, cites }): Point => ({
		years: [year, year],
		value: quintals((usual ?? (low + high) / 2) / 2),
		...(low === high ? {} : { low: quintals(high / 2), high: quintals(low / 2) }),
		tier: year === 1700 ? 'D' : 'C',
		source: 'cspc-cod',
		how: `A quintal of cod was ${low === high ? said(low / 2) : `${said(low / 2)} to ${said(high / 2)}`} at Newfoundland in ${year}, as the navy’s commodore there reported${year === 1700 ? ', by his estimate' : ''}.${low === high ? '' : usual ? ` Most was ${said(usual / 2)}.` : ` This is the middle, ${said((low + high) / 4)} (derived).`}${year === 1708 || year === 1713 ? '' : ' He counts in rials, of sixpence each.'}${year === 1701 ? ' That is the price in bills of exchange. In truck, goods for fish, it was 10s.' : ''}`,
		cites
	})),
	...LYDON.map(([year, s], i): Point => ({
		years: [year, year],
		value: quintals(s),
		...(year === 1765 ? { low: quintals(17), high: quintals(10) } : {}),
		tier: 'C',
		source: 'lydon-2008',
		how: `A quintal of cod was ${s} shillings at Newfoundland in ${year}, in a historian’s table from the yearly returns of the fishery.${year === 1765 ? ' Governor Palliser valued that year’s catch at 10 to 17 shillings, in a local history’s copy.' : ''}`,
		cites: [
			...(i
				? []
				: [
						read(
							'Lydon, J. G. (2008). Fish and Flour for Gold, 1600–1800: Southern Europe in the Colonial Balance of Payments (Library Company of Philadelphia), table 7-1, pp. 102–103',
							'https://www.librarycompany.org/Economics/PDF%20Files/lydon_web.pdf',
							['Newfoundland Fishery Statistics, 1700-1775', 'Prices are in shillings per quintal.']
						)
					]),
			...(year === 1765
				? [
						read(
							'NL GenWeb, “Early Newfoundland Voyages”',
							'https://nlgenweb.dreamhosters.com/pwr_earlynlvessels.htm',
							'cured 136,840 quintals of cod, valued at from 10 shillings to 17 shillings per quintal'
						)
					]
				: [])
		]
	})),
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
	one(
		1834,
		13,
		'D',
		'murray-1839',
		'A quintal of cod rose to about 13 shillings in 1834, in a geographer’s summary of the official tables. His 10 shillings at most for 1831–33 agrees with the governor’s returns.',
		[MURRAY_1839('In 1834 it rose to about 13s.')]
	),
	one(
		1835,
		10,
		'D',
		'murray-1839',
		'A quintal of cod fell back to 10 shillings in 1835, in a geographer’s summary of the official tables.',
		[MURRAY_1839('but in 1835 again fell to 10s.')]
	),
	one(
		1836,
		(517_457 * 20) / 860_354,
		'D',
		'martin-1839',
		'Newfoundland’s 860,354 quintals of dried cod in 1836 were worth £517,457 in its official return: 12 shillings each (derived). The pounds are taken as sterling (inference), since the return doesn’t say.',
		[
			read(
				'Martin, R. M. (1839). Statistics of the Colonies of the British Empire. London: W. H. Allen, p. 271',
				'https://archive.org/details/statisticscolon00martgoog/page/n292',
				'Dried cod fish, 860,354 quintals, value 517,457l.'
			)
		]
	),
	...EXPORTED.map(({ year, quintals: count, pounds, cite }): Point => ({
		years: [year, year],
		value: count / pounds,
		tier: 'C',
		source: 'andrews-1851',
		how: `Newfoundland’s exports of dried cod in ${year} were ${count.toLocaleString('en-GB')} quintals, worth £${pounds.toLocaleString('en-GB')} sterling in the official return: ${said((pounds * 20) / count)} each (derived).`,
		cites: [cite]
	})),
	{
		years: [1850, 1850],
		value: 1_089_182 / (2_558_251 / 4.8),
		tier: 'C',
		source: 'andrews-1851',
		how: `Newfoundland’s exports of dried cod in 1850 were 1,089,182 quintals, worth $2,558,251: ${said((2_558_251 / 4.8 / 1_089_182) * 20)} sterling each (derived). The pound is $4.80, the rate at which the same table turns 1849’s sterling into dollars. The colony’s own average is 10 shillings.`,
		cites: [
			ANDREWS_1853(['1,089,182', '$2,558,251']),
			RYAN_TABLES('p. 269, table 36', 'Average price of Dried Cod exported from Newfoundland')
		]
	},
	...SHILLINGS.slice(1).map((s, i): Point => ({
		years: [1851 + i, 1851 + i],
		value: quintals(s),
		low: quintals(s),
		high: quintals(s / 1.2),
		tier: 'D',
		source: 'ryan-1971',
		how: `Dried cod left Newfoundland at ${s} shillings a quintal on average in ${1851 + i}. They are taken as sterling (inference). The table doesn’t say, but its figure for 1850 agrees with the sterling value of that year’s exports. In the island’s own money they would be a sixth less.`,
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
