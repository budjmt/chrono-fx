/**
 * Named amounts of a currency that prices were also given in: coins and units of account whose
 * worth in it was fixed by law or floated with the market (Currency.multiples, format/multiples.ts).
 * A value is given only for the years a source supports; a year without one doesn't read the name.
 * Each value's tier is what its source supports: A for a legal rate in a primary or official text,
 * B for a legal rate a secondary source gives, C for a market price or a date a source leaves
 * loose, D for a single observation.
 */
import type { CurrencyId, MultipleValue, Tier, Year } from '../../src/lib/domain/types.js';
import { book, doc, wiki, type Citation } from './cite.js';
import { GUINEA } from './sources/bullion.js';

export interface CuratedMultiple {
	name: string;
	plural: string;
	also?: string[];
	values: { from?: Year; to?: Year; value: number; tier: Tier; basis: string; cite: Citation }[];
}

const S = 1 / 20;
const D = 1 / 240;
/** A louis or écu's worth in livres, sols and deniers (20 sols of 12 deniers to the livre). */
const lsd = (l: number, s = 0, d = 0) => l + s / 20 + d / 240;

/** The louis d'or's legal value in livres, after Antonetti (2001): French Wikipedia's table. */
const LOUIS_TABLE = (row: string) => doc('frwiki-louis', ['Cours légal (en livres tournois)', row]);
/**
 * The louis of 1726 by its gold: 30 to the marc (8.16 g) at 22 carats, as the 1783 ordinance still
 * had it, checked with the value derived from the livre's gold (LOUIS_1726).
 */
export const LOUIS_1726_COIN = doc('frwiki-louis', [
	'1726 30 8,16 23',
	'30 Louis doivent, en vertu de l’ordonnance, être taillés d’un marc d’or du titre de 22 carats'
]);

const GUINEA_DECIMAL = wiki(
	'Guinea (coin)',
	'the guinea continued in use as a unit of account worth 21 shillings (£1.05 in decimalised currency).'
);

/** The guinea: issued for 20 shillings in 1663, it floated with gold until fixed at 21 in 1717. */
const guinea: CuratedMultiple = {
	name: 'guinea',
	plural: 'guineas',
	also: ['gn', 'gns', 'gs'],
	values: [
		{
			from: 1663,
			to: 1666,
			value: 20 * S,
			tier: 'C',
			basis: 'issued as a twenty-shilling piece',
			cite: book(
				'ruding-1840-2',
				10,
				'The twenty-shilling pieces which were coined at that time obtained the name of guineas'
			)
		},
		// One diarist's price in the panic of the Dutch raid on the Medway.
		{
			from: 1667,
			to: 1667,
			value: 24.5 * S,
			tier: 'D',
			basis: 'market price, 24 to 25 shillings (Pepys, 13 June)',
			cite: wiki(
				'Guinea (coin)',
				'Indeed, in his diary entries for 13 June 1667, Samuel Pepys records that the price was 24 to 25 shillings.'
			)
		},
		{
			from: 1680,
			to: 1693,
			value: 22 * S,
			tier: 'C',
			basis: 'market price in silver',
			cite: wiki('Guinea (coin)', 'by the 1680s, the coin was worth 22 silver shillings.')
		},
		{
			from: 1694,
			to: 1695,
			value: 30 * S,
			tier: 'C',
			basis: 'market price in clipped silver',
			cite: book(
				'ruding-1840-2',
				38,
				'Guineas, which were equal in value to twenty-one shillings and sixpence in silver, rose to thirty shillings'
			)
		},
		// Capped at 26s from 25 March 1696 and at 22s from 10 April.
		{
			from: 1696,
			to: 1698,
			value: 22 * S,
			tier: 'B',
			basis: 'the most it could legally pass for, by statute from 10 April 1696',
			cite: book('ruding-1840-2', 47, [
				'after the 10th of April 1696',
				'at any higher or greater rate or value than two-and-twenty shillings'
			])
		},
		// The Commons' resolution of December 1698 that no one need take it at 22s.
		{
			from: 1699,
			to: 1717,
			value: 21 * S + 6 * D,
			tier: 'B',
			basis: 'the rate the revenue took it at',
			cite: book(
				'shaw-1895',
				226,
				'The price then fell to 21s. 6d., at which rate they were received by the officers of the revenue.'
			)
		},
		// The proclamation of 22 December 1717: 21s from 1718, and £1.05 once the pound was decimal.
		{
			from: 1718,
			to: 1970,
			value: 21 * S,
			tier: 'A',
			basis: 'fixed by royal proclamation in December 1717',
			cite: GUINEA
		},
		{
			from: 1971,
			value: 1.05,
			tier: 'A',
			basis: 'a unit of account of 21 shillings',
			cite: GUINEA_DECIMAL
		}
	]
};

const AUSTRALIA = wiki(
	'Guinea (coin)',
	'The guinea was used in a similar way in Australia until that country converted to decimal currency in 1966, after which it became worth $2.10.'
);

const MINA_TALENT = wiki(
	'Talent (measurement)',
	'The talent was divided into 60 minas, each subdivided into 60 shekels'
);
const ATTIC = wiki('Attic talent', 'An Attic talent is equivalent to 60 minae, 6,000 drachmae');

/** One value, from one source, for the whole of the currency's life. */
const always = (value: number, tier: Tier, basis: string, cite: Citation) => [
	{ value, tier, basis, cite }
];

/**
 * Spain's gold in dollars of 8 reales: the escudo of 16 reales de plata from 1642 (the reales of
 * old silver, 8 to the dollar), and from 1737 of 16 reales de plata fuerte, 40 de vellón, at 20 de
 * vellón to the dollar. Before 1642 the escudo was reckoned in maravedís (R-075).
 */
const ESCUDO_1642 = wiki('Spanish escudo', 'the escudo became worth 16 reales de plata in 1642');
const ESCUDO_1737 = wiki(
	'Spanish escudo',
	'then 16 reales de plata fuerte or 40 reales de vellón from 1737.'
);
const DOUBLOON = wiki(
	'Doubloon',
	'was a two-escudo gold coin worth approximately four Spanish dollars or 32 reales'
);
const DOUBLOON_DISCOUNT = wiki('Doubloon', [
	'doubloons occasionally traded at a discount to this amount, at 30–32 reales.',
	'In Spain, doubloons were current for $4 (four duros, or 80 reales de vellón) up to the middle of the 19th century.'
]);
const DOUBLOON_NAMES = wiki(
	'Doubloon',
	'This was disambiguated in references by calling the $4 the common doubloon or simply doubloon, the $8 the doubloon of four (escudos), and the $16 the doubloon of eight.'
);
/** `escudos` escudos, by the two standards; the coin's name, in words, as its basis. */
const escudos = (n: number, coin: string, cites: [Citation, Citation]) => [
	{
		from: 1642,
		to: 1736,
		value: 2 * n,
		tier: 'C' as const,
		basis: `${coin}, at 16 reales de plata to the escudo; often a little less in silver`,
		cite: cites[0]
	},
	{
		from: 1737,
		value: 2 * n,
		tier: 'B' as const,
		basis: `${coin}, at 40 reales de vellón to the escudo`,
		cite: cites[1]
	}
];

export const MULTIPLES: Partial<Record<CurrencyId, CuratedMultiple[]>> = {
	GBP: [
		guinea,
		{
			name: 'mark',
			plural: 'marks',
			values: always(
				2 / 3,
				'B',
				'a unit of account of 13s 4d',
				wiki(
					'Mark (currency)',
					'after the Norman Conquest of 1066, it was worth 160 pence (13 shillings and 4 pence), two-thirds of a pound sterling.'
				)
			)
		}
	],
	'X-AUP': [
		{
			name: 'guinea',
			plural: 'guineas',
			also: guinea.also,
			values: always(21 * S, 'B', 'a unit of account of 21 shillings', AUSTRALIA)
		}
	],
	AUD: [
		{
			name: 'guinea',
			plural: 'guineas',
			also: guinea.also,
			values: always(2.1, 'B', 'a unit of account, 21 old shillings', AUSTRALIA)
		}
	],
	// The livre tournois: what its gold and silver coins were cried at, edict by edict. Shaw gives
	// the issue values of each recoinage; the years between edicts take the last one.
	'X-XLT': [
		{
			name: 'louis d’or',
			plural: 'louis d’or',
			also: ['louis', "louis d'or", 'louis dor'],
			values: [
				{
					from: 1640,
					to: 1685,
					value: 10,
					tier: 'B',
					basis: 'its legal value',
					cite: book(
						'shaw-1895',
						167,
						'In 1686, however, the louis d’or itself was raised from 10 livres to 11 livres 10 sols.'
					)
				},
				{
					from: 1686,
					to: 1686,
					value: lsd(11, 10),
					tier: 'B',
					basis: 'its legal value',
					cite: book(
						'shaw-1895',
						167,
						'In 1686, however, the louis d’or itself was raised from 10 livres to 11 livres 10 sols.'
					)
				},
				// Raised slightly in 1689, then reissued at 12 l. 10 s. late that year.
				{
					from: 1687,
					to: 1689,
					value: lsd(11, 5),
					tier: 'C',
					basis: 'its legal value, raised a little in 1689',
					cite: book('shaw-1895', 167, 'in the following year it was lowered to 11 livres 5 sols')
				},
				{
					from: 1690,
					to: 1692,
					value: lsd(12, 10),
					tier: 'B',
					basis: 'its value at the recoinage of 1689',
					cite: book('shaw-1895', 168, 'the louis d’or was issued at 12 livres 10 sols')
				},
				{
					from: 1693,
					to: 1702,
					value: 13,
					tier: 'B',
					basis: 'its value at the recoinage of 1693',
					cite: book(
						'shaw-1895',
						168,
						'The new species of 1693 were issued at 13 livres and 3 livres 8 sols, respectively.'
					)
				},
				{
					from: 1709,
					to: 1709,
					value: 20,
					tier: 'C',
					basis: 'its value by the edict of May 1709 (French Wikipedia’s table: 19)',
					cite: book(
						'shaw-1895',
						168,
						'In that same year, however, their issue value was raised to 20 livres and 5 livres.'
					)
				},
				// John Law's years: the table's points, each held to the next (the user's choice,
				// 2026-12-11), though the louis was cried at other values within these years.
				{
					from: 1716,
					to: 1717,
					value: 29,
					tier: 'D',
					basis: 'its value in 1716 under Law’s system; it changed often within these years',
					cite: LOUIS_TABLE('1716 40 6,12 29')
				},
				{
					from: 1718,
					to: 1722,
					value: 52,
					tier: 'D',
					basis:
						'its value in 1718; in 1720 alone the livre’s gold went from 0.249 g to 0.124 g, so the louis was cried at many values',
					cite: LOUIS_TABLE('1718 25 9,79 52')
				},
				{
					from: 1723,
					to: 1725,
					value: 26,
					tier: 'D',
					basis: 'its value at the reformation of 1723 (French Wikipedia’s mirliton article: 27)',
					cite: LOUIS_TABLE('1723 37 ½ 6,53 26')
				},
				// English Wikipedia and Shaw give 20 livres to 1740, French Wikipedia's table 23; the livre's
				// gold makes the 1726 coin 24, as the écu's 6 livres does (the user's choice, 2026-12-11).
				{
					from: 1726,
					to: 1739,
					value: 24,
					tier: 'C',
					basis:
						'derived: the 1726 louis, 8.16 g of 22-carat gold, at the livre’s 0.312 g of gold (8.16 × 22/24 ÷ 0.312 = 23.97)',
					cite: doc('frwiki-livre', [
						'Période de stabilité : 1 lt = 0,312 g d’or pur.',
						'1726-1785'
					])
				},
				{
					from: 1740,
					value: 24,
					tier: 'B',
					basis: 'its value from 1740',
					cite: wiki(
						"Louis d'or",
						'This promise was kept until 1740 when the louis d’or was revalued to 24 ₶.'
					)
				}
			]
		},
		{
			name: 'écu',
			plural: 'écus',
			also: ['ecu', 'ecus', "louis d'argent"],
			values: [
				{
					from: 1641,
					to: 1688,
					value: 3,
					tier: 'B',
					basis: 'its legal value',
					cite: wiki(
						'Écu',
						'valued at three livres tournois – the same value in which the écu d’or was stabilized in 1577.'
					)
				},
				// Shaw's p. 168 reads "3 livres b sols" in the scan: 3 l. 6 s., as French Wikipedia has it.
				{
					from: 1689,
					to: 1692,
					value: lsd(3, 6),
					tier: 'B',
					basis: 'its value from 1689',
					cite: doc(
						'frwiki-ecu',
						'En 1689, le cours de l’écu blanc, la pièce en argent pesant 27,45 g, monta à 3 livres et 6 sols.'
					)
				},
				{
					from: 1693,
					to: 1702,
					value: lsd(3, 8),
					tier: 'B',
					basis: 'its value at the recoinage of 1693',
					cite: book(
						'shaw-1895',
						168,
						'The new species of 1693 were issued at 13 livres and 3 livres 8 sols, respectively.'
					)
				},
				{
					from: 1703,
					to: 1708,
					value: 4,
					tier: 'B',
					basis: 'its value at the recoinage of 1703',
					cite: book('shaw-1895', 168, 'and the louis d’argent at 4 livres.')
				},
				{
					from: 1709,
					to: 1709,
					value: 5,
					tier: 'C',
					basis: 'its value by the edict of May 1709',
					cite: book(
						'shaw-1895',
						168,
						'In that same year, however, their issue value was raised to 20 livres and 5 livres.'
					)
				},
				{
					from: 1726,
					value: 6,
					tier: 'B',
					basis: 'its value from 1726',
					cite: wiki(
						'French livre',
						'The écu and louis d’or fluctuated in value, with the écu varying between three and six livres tournois until 1726 when it was fixed at 6₶.'
					)
				}
			]
		}
	],
	// "Doubloon" meant the two-escudo coin in Spain, the 8-dollar one in English and the 16-dollar one
	// in America: each has its own name here, and the note says which was read.
	'X-XSD': [
		{
			name: 'escudo',
			plural: 'escudos',
			values: escudos(1, 'one gold escudo', [ESCUDO_1642, ESCUDO_1737])
		},
		{
			name: 'doubloon',
			plural: 'doubloons',
			also: ['doblon', 'doblones', 'pistole', 'pistoles'],
			values: escudos(2, 'the two-escudo coin', [DOUBLOON, DOUBLOON_DISCOUNT])
		},
		{
			name: 'doubloon of four',
			plural: 'doubloons of four',
			also: ['double pistole', 'double pistoles'],
			values: escudos(4, 'the four-escudo coin', [DOUBLOON_NAMES, ESCUDO_1737])
		},
		{
			name: 'doubloon of eight',
			plural: 'doubloons of eight',
			also: ['onza', 'onzas', 'quadruple pistole', 'quadruple pistoles'],
			values: escudos(8, 'the eight-escudo coin', [DOUBLOON_NAMES, ESCUDO_1737])
		}
	],
	// The pound Scots' merk, mostly a unit of account, and the bawbee of 6d Scots (R-040).
	'X-GBS': [
		{
			name: 'merk',
			plural: 'merks',
			also: ['mark', 'marks', 'merk Scots'],
			values: always(
				2 / 3,
				'B',
				'13s 4d Scots, two-thirds of a pound',
				wiki(
					'Pound Scots',
					'Silver coins were issued denominated in merk, worth 13s. 4d. Scots (2⁄3 pound Scots).'
				)
			)
		},
		{
			name: 'bawbee',
			plural: 'bawbees',
			values: [
				{
					from: 1537,
					value: 6 * D,
					tier: 'B',
					basis: 'a billon coin of 6d Scots',
					cite: wiki('Pound Scots', 'Bawbee – Billon, six pence from 1537')
				}
			]
		}
	],
	// The guinea in Irish money: 22s 9d from 1737, 13 to 12 of its 21s sterling (R-072).
	'X-IEO': [
		{
			name: 'guinea',
			plural: 'guineas',
			also: guinea.also,
			values: [
				{
					from: 1737,
					value: 22 * S + 9 * D,
					tier: 'B',
					basis: 'fixed at 22s 9d Irish, as 21s sterling at 13 to 12',
					cite: wiki(
						'Irish pound',
						'In 1737, the gold guinea coin was fixed at 21s. English or 22/9 Irish (i.e. 252 pence and 273 pence respectively).'
					)
				}
			]
		}
	],
	'X-XRD': [
		{
			name: 'sestertius',
			plural: 'sestertii',
			also: ['sesterce', 'sesterces', 'hs'],
			values: always(
				0.25,
				'B',
				'a quarter of a denarius',
				wiki('Sestertius', [
					'the sestertius was accordingly revalued to four asses, still equal to one quarter of a denarius.',
					'sale of a Gallic slave girl called Fortunata for 600 denarii, equal to 2,400 sestertii'
				])
			)
		}
	],
	// 60 minae of 100 drachmae (derived: 6,000 / 60) to the talent.
	'X-XAR': [
		{
			name: 'mina',
			plural: 'minae',
			also: ['minas'],
			values: always(100, 'B', '100 drachmae', ATTIC)
		},
		{ name: 'talent', plural: 'talents', values: always(6000, 'B', '6,000 drachmae', ATTIC) }
	],
	'X-XBS': [
		{
			name: 'mina',
			plural: 'minas',
			also: ['minae'],
			values: always(60, 'B', '60 shekels', MINA_TALENT)
		},
		{ name: 'talent', plural: 'talents', values: always(3600, 'B', '3,600 shekels', MINA_TALENT) }
	],
	// A string of coins: "generally" 1,000, though strings of fewer passed for it.
	'X-JPC': [
		{
			name: 'kan',
			plural: 'kan',
			values: always(
				1000,
				'C',
				'a string of 1,000 mon',
				wiki(
					'Japanese mon (currency)',
					'1 kan literally denotes a stringful of mons, and generally contained 1000 mon.'
				)
			)
		}
	]
};

/** As the catalog carries them: the citation's text and link. */
export const multiplesOf = (id: CurrencyId) =>
	MULTIPLES[id]?.map(({ values, ...m }) => ({
		...m,
		values: values.map(({ cite, ...v }): MultipleValue => ({
			...v,
			citation: cite.citation,
			url: cite.url
		}))
	}));
