/**
 * Named amounts of a currency that prices were also given in: coins and units of account whose
 * worth in it was fixed by law or floated with the market (Currency.multiples, format/multiples.ts).
 * A value is given only for the years a source supports; a year without one doesn't read the name.
 * Each value's tier is what its source supports: A for a legal rate in a primary or official text,
 * B for a legal rate a secondary source gives, C for a market price or a date a source leaves
 * loose, D for a single observation.
 */
import type { CurrencyId, MultipleValue, Tier, Year } from '../../src/lib/domain/types.js';
import { book, doc, read, wiki, type Citation } from './cite.js';
import { HARIGAMI, HSUS } from './sources/crop-units.js';
import { GUINEA } from './sources/bullion.js';
import { GUYER_PALLAVER } from './sources/africa-money.js';
import { ANU_SIGLOS } from './sources/ancient.js';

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
/** Wailly's table of the gold coins' legal values, decree by decree (1857, pp. 82–90). */
const WAILLY_LOUIS = (page: number, coin: string) => book('wailly-1857', page, coin);
/** Wailly's tables of the silver coins, by the same rule (R-073). */
const WAILLY_ECU = WAILLY_LOUIS;
/**
 * The louis of 1726 by its gold: 30 to the marc (8.16 g) at 22 carats, as the 1783 ordinance still
 * had it, checked with the value derived from the livre's gold (LOUIS_1726).
 */
export const LOUIS_1726_COIN = doc('frwiki-louis', [
	'1726 30 8,16 23',
	'30 Louis doivent, en vertu de l’ordonnance, être taillés d’un marc d’or du titre de 22 carats'
]);

const VENICE_DUCAT = wiki('Venetian lira', [
	'By 1472 the lira di grossi gave way to the ducat accounting unit, equal to 1⁄10 the lira di grossi or 24 grossi, and fixed at 6.2 lire or 124 soldi piccoli.'
]);
const VENICE_SCUDO = wiki(
	'Venetian lira',
	'The scudo d’argento of 30.1 g fine silver was introduced in 1578 for 7 lire, rising to 12.4 lire by 1739.'
);
const VENICE_COINS =
	'A huge variety of coins were minted under their post-1750 currency system when the lira piccola contained 2.4 grams fine silver';
const BRAZIL_ESCUDO = wiki('Portuguese real', [
	'The old Brazilian real was initially valued at par with the Portuguese real, but from 1740 it was valued lower by a factor of 10⁄11, increasing the value of the gold escudo from 1$600 to 1$760.',
	'After the Napoleonic Wars the Brazilian unit was devalued further, with the escudo rising to 2$500 in 1834 and 4$000 in 1846.'
]);

const GUINEA_DECIMAL = wiki(
	'Guinea (coin)',
	'the guinea continued in use as a unit of account worth 21 shillings (£1.05 in decimalised currency).'
);

const HORSEFIELD_PREMIUM = book('horsefield-1960', 76, [
	'by 1694 it was 22s.',
	'In the 25 years from 1663 to 1688 the premium had',
	'The conventional price around 1690 (21s. 6d.)'
]);
const HORSEFIELD_TABLE_C = read(
	'Horsefield, J. K. (1960). British monetary experiments, 1650–1710, appendix 1, table C, “Prices of Bullion and Guineas”, p. 254 (from Houghton, A Collection for Improvement of Husbandry and Trade), read from the page image',
	'https://archive.org/details/britishmonetarye0000john',
	'TABLE C Prices of Bullion and Guineas; Premium on Amsterdam Exchange'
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
		// 1668–88: the premium over 20s rose evenly to Horsefield's 7½% (21s 6d) in 1688 (derived).
		...Array.from({ length: 21 }, (_, i) => {
			const year = 1668 + i;
			const shillings = 20 * (1 + (0.075 * (year - 1663)) / 25);
			return {
				from: year,
				to: year,
				value: shillings * S,
				tier: 'D' as const,
				basis: `its conventional price, about ${shillings.toFixed(2)} shillings: the premium over 20s rising evenly from 1663 to 21s 6d in 1688 (derived)`,
				cite: HORSEFIELD_PREMIUM
			};
		}),
		{
			from: 1689,
			to: 1693,
			value: 21 * S + 6 * D,
			tier: 'C',
			basis: 'its conventional price in silver around 1690',
			cite: book('horsefield-1960', 76, 'The conventional price around 1690 (21s. 6d.)')
		},
		// The means of London's monthly prices (Houghton), Horsefield's Table C (derived).
		{
			from: 1694,
			to: 1694,
			value: 22.0326 * S,
			tier: 'B',
			basis: 'the mean of the London price each month: 22s, from 21s 10¾d to 22s 4d (derived)',
			cite: HORSEFIELD_TABLE_C
		},
		{
			from: 1695,
			to: 1695,
			value: 27.5444 * S,
			tier: 'C',
			basis:
				'the mean of the London price each month, in clipped silver: 22s 9d in January, 29s 5d to 29s 9d from June (derived); Ruding gives 30s at the peak',
			cite: HORSEFIELD_TABLE_C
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

/** Tobacco's hundredweight was 100 pounds, not 112. */
const TOBACCO_CWT = HSUS(1166, 'except for tobacco where it equals 100');

/**
 * An old Japanese coin in mon of account (R-038): from the order of June 1868, by the 12 iron mon of a
 * copper coin; from 1872 by the tariff of 28 January 1872 (19 December of the lunar 1871). Before 1868
 * the values changed too often to list. The iron coins are left out: a sixteenth of a rin from 1872.
 */
const meijiCoin = (name: string, also: string[], before: number, after: number, rin: string) => ({
	name,
	plural: `${name}s`,
	also,
	values: [
		{
			from: 1868,
			to: 1871,
			value: before,
			tier: 'B' as const,
			basis: 'its official value in mon of account, by the order of June 1868',
			cite: book('fujimoto-2022', 72, [
				'宝一文銅銭（通用鉄銭12文）8 枚＝寛永通宝真鍮四文銭（同24文）4 枚＝文久永寶銅四文銭（同',
				'すなわち、百文＝96文である'
			])
		},
		{
			from: 1872,
			value: after,
			tier: 'B' as const,
			basis: 'its official value in mon of account, by the tariff of January 1872',
			cite: doc('coin-walk-senka', ['明治４年１２月に明治政府が銭貨の品位を改定した', rin])
		}
	]
});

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
/**
 * The escudo before 1642, in maravedís, from Shaw's table of Spain's gold coins (pp. 334–335, after
 * the Breve Reseña, p. 93; read from the page images, as the scan's text layer is unreadable):
 * 350 from 1537 ("10 reals 10 maravedís"), raised to 400 on 23 November 1586 and to 440 in 1609.
 * In dollars at 34 maravedís to the real of silver, 272 to the dollar of 8 reales (derived, R-075).
 */
const SHAW_ESCUDO = read(
	'Shaw, W. A. (1895). The history of currency, 1252 to 1894, Appendix III, “Table of the gold coins of Spain from the reformation of the coinage in 1476”, pp. 334–335 (read from the page images)',
	'https://archive.org/details/cu31924032520243',
	[
		'1537— New coining of escudos … 10 10',
		'Nov. 23, 1586— The escudo increased to 400 maravedis',
		'1609— The escudo increased to 440 maravedis'
	]
);
const MARAVEDIS_PER_DOLLAR = 8 * 34;
const ESCUDO_MARAVEDIS: [from: number, to: number, maravedis: number][] = [
	[1537, 1585, 350],
	[1586, 1608, 400],
	[1609, 1641, 440]
];
/** `escudos` escudos, by the two standards; the coin's name, in words, as its basis. */
const escudos = (n: number, coin: string, cites: [Citation, Citation]) => [
	...ESCUDO_MARAVEDIS.map(([from, to, maravedis]) => ({
		from,
		to,
		value: (n * maravedis) / MARAVEDIS_PER_DOLLAR,
		tier: 'C' as const,
		basis: `${coin}, at ${maravedis} maravedís to the escudo and 272 (8 reales of 34) to the dollar`,
		cite: SHAW_ESCUDO
	})),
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

const MIL_REIS: CuratedMultiple = {
	name: 'mil-réis',
	plural: 'mil-réis',
	also: ['milreis', 'mil reis', 'milréis'],
	values: always(
		1000,
		'B',
		'a thousand réis, the usual unit for large sums',
		wiki(
			'Portuguese real',
			'large sums were usually expressed in milréis (or  mil-réis) of 1,000 réis, a term that has been in use since at least the 1760s.'
		)
	)
};
const CONTO: CuratedMultiple = {
	name: 'conto',
	plural: 'contos',
	also: ['conto de réis', 'contos de réis', 'conto de reis'],
	values: always(
		1_000_000,
		'B',
		'a million réis',
		wiki(
			'Portuguese real',
			'One million réis (or one thousand mil-réis, written 1.000$000) was known as a conto de réis.'
		)
	)
};
const PRINSEP_SICCA = book('prinsep-1834', 42, [
	'19th sun sicca rupee',
	'By Reg. XIV. 1818',
	'By Reg. VII. 1833'
]);
const PRUSSIA_PROPER = wiki(
	'Prussian thaler',
	'In Prussia proper, it was subdivided into 3 Polish Gulden = FL = Zloty , each of 30 Groschen (each Groschen = 18 Pfennige) or 90 Schilling.'
);
/** New South Wales currency per pound sterling, the years the 1813 coins were rated in sterling (R-129, curation.ts). */
const NSW_PREMIUMS = [
	[1813, 1.4375],
	[1814, 1.25],
	[1815, 1.4375]
] as const;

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
	// Prussia proper's reckoning before 1821, beside Brandenburg's 24 groschen (the thaler's
	// sub-units): 3 Polish gulden of 30 groschen, or 90 schilling (R-074).
	'X-DET': [
		{
			name: 'Polish gulden',
			plural: 'Polish gulden',
			also: ['polnische gulden', 'polnischer gulden', 'floren', 'złoty', 'zloty'],
			values: [
				{
					to: 1820,
					value: 1 / 3,
					tier: 'B',
					basis: 'a third of a thaler in Prussia proper, to 1820',
					cite: PRUSSIA_PROPER
				}
			]
		},
		{
			name: 'schilling',
			plural: 'schilling',
			also: ['schillinge'],
			values: [
				{
					to: 1820,
					value: 1 / 90,
					tier: 'B',
					basis: 'a ninetieth of a thaler in Prussia proper, to 1820',
					cite: PRUSSIA_PROPER
				}
			]
		}
	],
	// Bengal's sicca rupee beside the Bombay and Madras rupees the Mughal rupee follows from 1800
	// (R-042): 175.923 grains of silver from the 19th-sun sicca to 1832, 176 from 1833 (Prinsep,
	// Table IX), against 164.74 (Bombay) and 165.62 (Bombay and Madras) in ancient.ts.
	'X-INM': [
		{
			name: 'sicca rupee',
			plural: 'sicca rupees',
			also: ['sicca', 'siccas', 'sikka rupee', 'Bengal sicca rupee', 'Murshidabad rupee'],
			values: [
				{
					from: 1800,
					to: 1811,
					value: 175.923 / 164.74,
					tier: 'C',
					basis: '175.923 grains of silver against Bombay’s 164.74 (derived)',
					cite: PRINSEP_SICCA
				},
				{
					from: 1812,
					to: 1832,
					value: 175.923 / 165.62,
					tier: 'C',
					basis: '175.923 grains of silver against the Bombay and Madras rupees’ 165.62 (derived)',
					cite: PRINSEP_SICCA
				},
				{
					from: 1833,
					to: 1835,
					value: 176 / 165.62,
					tier: 'C',
					basis:
						'176 grains of silver by Regulation VII of 1833, against the Bombay and Madras rupees’ 165.62 (derived)',
					cite: PRINSEP_SICCA
				}
			]
		}
	],
	'X-UGC': [
		{
			name: 'kiasa',
			plural: 'kiasa',
			also: ['string of cowries', 'string'],
			values: [
				{
					from: 1800,
					to: 1905,
					value: 100,
					tier: 'B',
					basis: 'a string of one hundred cowries',
					cite: GUYER_PALLAVER(
						8,
						'cowries were bored and put on strings of one hundred shells called kiasa'
					)
				}
			]
		}
	],
	// The kese ("purse"), a unit of account for large sums in the financial registers: 50,000 akçe
	// for the kese-i Rumi from the seventeenth century (Pamuk), so C. Its value in kuruş after 1688
	// has no source here (R-075).
	'X-USW': [
		{
			name: 'black bead',
			plural: 'black beads',
			also: ['black wampum', 'purple bead', 'purple wampum', 'suckauhock'],
			values: [
				{
					from: 1637,
					to: 1710,
					value: 2,
					tier: 'C',
					basis: 'eight white or four black to the stuiver: a black bead was two white',
					cite: doc(
						'enwiki-wampum',
						'at the rate of eight white or four black wampum equalling one stuiver'
					)
				}
			]
		}
	],
	'X-AOM': [
		{
			name: 'macuta',
			plural: 'macutas',
			values: [
				{
					from: 1750,
					to: 1914,
					value: 50,
					tier: 'B',
					basis: 'coins denominated in macutas, worth 50 réis',
					cite: wiki(
						'Angolan real',
						'No subdivisions existed, but some coins were issued denominated in macutas, worth 50 réis.'
					)
				}
			]
		}
	],
	'X-CRM': [
		{
			name: 'tercio',
			plural: 'tercios',
			also: ['zurrón', 'zurrones', 'zurron'],
			values: always(
				25,
				'B',
				'a bag of 20,000 beans, usually 25 pesos of cacao (100 beans to the real)',
				read(
					'Archivos Nacionales, Índice de los protocolos de Cartago, vol. 2 (San José, 1909 on), p. 164',
					'https://archive.org/details/indicedelosproto02cost/page/n167',
					'cacao de Matina de 1ª suerte de 20 millares el zurrón y al precio de 25 pesos'
				)
			)
		}
	],
	'X-MXC': [
		{
			name: 'zontle',
			plural: 'zontles',
			also: ['tzontli', 'zontli'],
			values: [
				{
					from: 1521,
					to: 1821,
					value: 400,
					tier: 'C',
					basis: 'four hundred beans (twenty times twenty), counted in the Aztec base of twenty',
					cite: book(
						'seeger-1978',
						172,
						'Four hundred cacaos (20 times 20) made up a zontle, and 20 zontles or 8000 beans, was a xiquipilli.'
					)
				}
			]
		},
		{
			name: 'xiquipilli',
			plural: 'xiquipillis',
			also: ['xiquipil', 'xiquipiles'],
			values: [
				{
					from: 1521,
					to: 1821,
					value: 8000,
					tier: 'C',
					basis: 'twenty zontles, 8,000 beans (Riva Palacio gives 24,000, the carga’s count)',
					cite: book(
						'seeger-1978',
						172,
						'Four hundred cacaos (20 times 20) made up a zontle, and 20 zontles or 8000 beans, was a xiquipilli.'
					)
				}
			]
		},
		{
			name: 'carga',
			plural: 'cargas',
			also: ['load', 'loads', 'carga of cacao'],
			values: [
				{
					from: 1521,
					to: 1821,
					value: 24_000,
					tier: 'C',
					basis: 'a load of 24,000 beans, three xiquipillis',
					cite: book('seeger-1978', 171, '30 to 38 pesos to the carga of 24,000 cacaos')
				}
			]
		}
	],
	'X-OTA': [
		{
			name: 'kese',
			plural: 'kese',
			also: ['purse', 'purses', 'kese-i Rumi', 'kise', 'kesé'],
			values: [
				{
					from: 1601,
					to: 1687,
					value: 50_000,
					tier: 'C',
					basis: 'the kese-i Rumi of 50,000 akçe, from the seventeenth century',
					cite: book('pamuk-2000', 97, 'with the kese-i Rumi equalling 50,000 ak')
				}
			]
		}
	],
	// R-075: Pamuk (2000) gives the purse only in akçe and paras. Tournefort (1701) says a purse is "500
	// Crowns, as in all the other parts of Turkey"; that his crown is the kuruş is an inference, so D
	// until Porter's "five hundred dollars" of 1768, "dollar" being the English name of the kuruş (Kelly).
	'X-OTK': [
		{
			name: 'kese',
			plural: 'kese',
			also: ['purse', 'purses', 'kise', 'chise', 'kesé'],
			values: [
				{
					from: 1688,
					to: 1767,
					value: 500,
					tier: 'D',
					basis:
						'a purse of 500 “crowns” in 1701, taken to be the kuruş; Egypt’s purse was another, of 25,000 paras',
					cite: read(
						'Tournefort, J. P. de (1718). A Voyage into the Levant, vol. II. London, p. 196',
						'https://archive.org/details/b30413047_0004/page/n245',
						'Each Purse is 500 Crowns, as in all the other parts of Turkey'
					)
				},
				{
					from: 1768,
					to: 1843,
					value: 500,
					tier: 'C',
					basis: 'a purse of 500 kuruş; Egypt’s purse was another, of 25,000 paras',
					cite: read(
						'Kelly, P. (1821). The Universal Cambist, vol. I. London, p. 92',
						'https://archive.org/details/b22012060_0001/page/n117',
						'a Chise or Purse is 500 Piastres'
					)
				}
			]
		}
	],
	'X-OTL': [
		{
			name: 'kese',
			plural: 'kese',
			also: ['purse', 'purses', 'kise', 'kesé'],
			values: [
				{
					from: 1844,
					to: 1890,
					value: 5,
					tier: 'C',
					basis: 'a purse of 500 kuruş, at 100 to the lira (derived)',
					cite: read(
						'Redhouse, J. W. (1890). A Turkish and English Lexicon. Constantinople, p. 164',
						'https://archive.org/details/redhouse-a-turkish-and-english-lexicon-1890-part-2/page/n176',
						'(A purse of money) Five Hundred piastres'
					)
				}
			]
		}
	],
	// R-030: the gold peso, at the rate the province's exchange office held from 1867 to May 1876.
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
					to: 1699,
					value: 13,
					tier: 'B',
					basis: 'its value at the recoinage of 1693 (Wailly’s table has 14 from 1 October 1693)',
					cite: book(
						'shaw-1895',
						168,
						'The new species of 1693 were issued at 13 livres and 3 livres 8 sols, respectively.'
					)
				},
				// 1700–1739: Wailly's table of the decrees (pp. 82–90), the value in force on 1 July for the
				// newest louis then current (the user's choice, 2026-12-13). Tier C where it changed within the
				// year, D for 1720. The cite pins the page by a coin's name; the figures were read from the page
				// images (docs/research/investigations/R-073-louis-ecu/data/).
				{
					from: 1700,
					to: 1700,
					value: 13,
					tier: 'B',
					basis: 'its value from 1 June 1700 (13 l. 15 s. in January)',
					cite: WAILLY_LOUIS(82, 'Louis de 1701 et de 1693.')
				},
				{
					from: 1701,
					to: 1701,
					value: 12,
					tier: 'C',
					basis:
						'its value from 1 July 1701; 12 l. 15 s. in January, and the new louis of October 1701 at 14',
					cite: WAILLY_LOUIS(82, 'Louis de 1701 et de 1693.')
				},
				{
					from: 1702,
					to: 1702,
					value: 14,
					tier: 'B',
					basis:
						'the louis of 1701 at its issue in October 1701 (13 l. 15 s. from 1 September 1702)',
					cite: WAILLY_LOUIS(82, 'Louis de 1701 et de 1693.')
				},
				{
					from: 1703,
					to: 1703,
					value: lsd(13, 10),
					tier: 'B',
					basis: 'its value from 1 January 1703 (13 l. 5 s. from August, 13 from October)',
					cite: WAILLY_LOUIS(82, 'Louis de 1701 et de 1693.')
				},
				{
					from: 1704,
					to: 1704,
					value: 15,
					tier: 'B',
					basis: 'the new louis of May 1704 (the old louis of 1701 and 1693 at 12 l. 10 s. to 13)',
					cite: WAILLY_LOUIS(82, 'Louis de 1701 et de 1693.')
				},
				{
					from: 1705,
					to: 1705,
					value: lsd(14, 10),
					tier: 'B',
					basis:
						'its value from 1 July 1705 (14 l. 15 s. from February, 14 l. 5 s. from September)',
					cite: WAILLY_LOUIS(84, 'Louis de 1704. 1701, 1693')
				},
				{
					from: 1706,
					to: 1706,
					value: lsd(13, 10),
					tier: 'B',
					basis: 'its value from 1 July 1706 (14 in January, 13 l. 15 s. from March)',
					cite: WAILLY_LOUIS(84, 'Louis de 1704. 1701, 1693')
				},
				{
					from: 1707,
					to: 1707,
					value: lsd(13, 5),
					tier: 'B',
					basis: 'its value from 1 January 1707',
					cite: WAILLY_LOUIS(84, 'Louis de 1704. 1701, 1693')
				},
				{
					from: 1708,
					to: 1708,
					value: 13,
					tier: 'B',
					basis: 'its value from 1 March 1708',
					cite: WAILLY_LOUIS(84, 'Louis de 1704. 1701, 1693')
				},
				{
					from: 1709,
					to: 1713,
					value: 20,
					tier: 'B',
					basis: 'the louis aux huit L at its issue in May 1709 (19 l. 10 s. from 1 December 1713)',
					cite: WAILLY_LOUIS(84, 'Louis aux huit L.')
				},
				{
					from: 1714,
					to: 1714,
					value: 18,
					tier: 'C',
					basis:
						'its value from 1 June 1714; lowered step by step from 19 l. 10 s. in February to 16 in December',
					cite: WAILLY_LOUIS(84, 'Louis aux huit L.')
				},
				{
					from: 1715,
					to: 1715,
					value: lsd(14, 10),
					tier: 'C',
					basis:
						'its value from 1 June 1715; lowered from 15 l. 10 s. in February to 14 in September, and a new louis at 20 in December',
					cite: WAILLY_LOUIS(84, 'Louis aux huit L.')
				},
				{
					from: 1716,
					to: 1716,
					value: 20,
					tier: 'B',
					basis:
						'the louis aux deux bâtons royaux, issued in December 1715 (the louis de Noailles at 30 from November 1716)',
					cite: WAILLY_LOUIS(84, 'Louis aux huit L.')
				},
				{
					from: 1717,
					to: 1717,
					value: 30,
					tier: 'B',
					basis: 'the louis de Noailles, issued in November 1716',
					cite: WAILLY_LOUIS(84, 'Louis aux huit L.')
				},
				{
					from: 1718,
					to: 1718,
					value: 36,
					tier: 'B',
					basis: 'the louis à la croix de Malte, issued in May 1718',
					cite: WAILLY_LOUIS(86, 'Louis à la croix de Malte')
				},
				{
					from: 1719,
					to: 1719,
					value: 35,
					tier: 'C',
					basis: 'its value from 7 May 1719; 36 at the start of the year, 32 from 8 December',
					cite: WAILLY_LOUIS(86, 'Louis à la croix de Malte')
				},
				{
					from: 1720,
					to: 1720,
					value: 45,
					tier: 'D',
					basis:
						'its value from 1 July 1720; under Law’s system it was cried at between 31 and 72 livres within the year',
					cite: WAILLY_LOUIS(86, 'Louis à la croix de Malte')
				},
				{
					from: 1721,
					to: 1722,
					value: 45,
					tier: 'B',
					basis: 'the louis aux deux L, from 1 December 1720',
					cite: WAILLY_LOUIS(88, "Louis d'or aux deux L")
				},
				{
					from: 1723,
					to: 1723,
					value: 45,
					tier: 'C',
					basis:
						'the louis aux deux L until July 1723 (44 from 21 July); the new louis mirliton at 27 from August',
					cite: WAILLY_LOUIS(88, "Louis d'or aux deux L")
				},
				{
					from: 1724,
					to: 1724,
					value: 20,
					tier: 'C',
					basis: 'the louis mirliton from 27 March 1724; 24 from February, 16 from 22 September',
					cite: WAILLY_LOUIS(88, 'Louis dits Mirlitons')
				},
				{
					from: 1725,
					to: 1725,
					value: 16,
					tier: 'B',
					basis: 'the louis mirliton from 22 September 1724',
					cite: WAILLY_LOUIS(88, 'Louis dits Mirlitons')
				},
				{
					from: 1726,
					to: 1739,
					value: 24,
					tier: 'B',
					basis:
						'the louis aux deux écussons from 26 May 1726 (20 at its issue in January); still 24 in 1741, 1774 and 1785',
					cite: WAILLY_LOUIS(90, 'Louis aux deux écussons')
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
		// Undated in its source; the years when three écus made 9 livres and the louis d'or, a coin of
		// its weight, stood at 10 (R-075).
		{
			name: 'pistole',
			plural: 'pistoles',
			values: [
				{
					from: 1641,
					to: 1685,
					value: 10,
					tier: 'D',
					basis:
						'“approximately ten livres or three écus”, its source says, without years: taken for the years the écu was 3 livres and the louis d’or 10',
					cite: wiki(
						'Pistole',
						'One pistole was worth approximately ten livres or three écus, but higher figures are also seen.'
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
				// 1700–1725: Wailly's tables of the decrees (pp. 176–184), the value in force on 1 July for the
				// newest écu then current, as for the louis d'or (R-073). Tier C where it changed within the
				// year, D for 1720. The cite pins the page by a coin's name; the figures were read from the
				// page images (docs/research/investigations/R-073-louis-ecu/data/).
				{
					from: 1693,
					to: 1699,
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
					from: 1700,
					to: 1700,
					value: lsd(3, 8),
					tier: 'C',
					basis:
						'the écu of 1693 from 1 June 1700 (3 l. 11 s. in January, 3 l. 10 s. in February, 3 l. 9 s. in April)',
					cite: WAILLY_ECU(176, 'Écus de 1693')
				},
				{
					from: 1701,
					to: 1701,
					value: lsd(3, 5),
					tier: 'C',
					basis:
						'the écu of 1693 from 1 July 1701 (3 l. 6 s. from April); the new écu of 1701 was issued at 3 l. 16 s. in October',
					cite: WAILLY_ECU(176, 'Écus de 1693')
				},
				{
					from: 1702,
					to: 1702,
					value: lsd(3, 16),
					tier: 'C',
					basis: 'the écu of 1701 (3 l. 14 s. from 1 September)',
					cite: WAILLY_ECU(176, 'Écus de 1701')
				},
				{
					from: 1703,
					to: 1703,
					value: lsd(3, 12),
					tier: 'C',
					basis:
						'the écu of 1701 from 1 January 1703 (3 l. 11 s. from August, 3 l. 10 s. from October)',
					cite: WAILLY_ECU(176, 'Écus de 1701')
				},
				{
					from: 1704,
					to: 1704,
					value: 4,
					tier: 'C',
					basis: 'the new écu of May 1704 (the écu of 1701 was 3 l. 9 s., then 3 l. 8 s.)',
					cite: WAILLY_ECU(178, 'Pièces de Strasbourg')
				},
				{
					from: 1705,
					to: 1705,
					value: lsd(3, 18),
					tier: 'C',
					basis:
						'the écu of 1704 from 1 July 1705 (3 l. 19 s. from February, 3 l. 17 s. from September)',
					cite: WAILLY_ECU(178, 'Pièces de Strasbourg')
				},
				{
					from: 1706,
					to: 1706,
					value: lsd(3, 12),
					tier: 'C',
					basis: 'the écu of 1704 from 1 July 1706 (3 l. 16 s. in January, 3 l. 14 s. from March)',
					cite: WAILLY_ECU(178, 'Pièces de Strasbourg')
				},
				{
					from: 1707,
					to: 1707,
					value: lsd(3, 11),
					tier: 'B',
					basis: 'the écu of 1704 from 1 January 1707',
					cite: WAILLY_ECU(178, 'Pièces de Strasbourg')
				},
				{
					from: 1708,
					to: 1708,
					value: lsd(3, 10),
					tier: 'C',
					basis: 'the écu of 1704 from 1 April 1708 (3 l. 11 s. before)',
					cite: WAILLY_ECU(178, 'Pièces de Strasbourg')
				},
				{
					from: 1709,
					to: 1709,
					value: 5,
					tier: 'C',
					basis:
						'the écu aux trois couronnes from May 1709 (4 l. 16 s. at its issue in April; the écu of 1704 was 3 l. 8 s., then 3 l. 7 s.)',
					cite: WAILLY_ECU(178, 'Pièces de Strasbourg')
				},
				{
					from: 1710,
					to: 1712,
					value: 5,
					tier: 'B',
					basis: 'the écu of 1709, unchanged from May 1709 to December 1713',
					cite: WAILLY_ECU(178, 'Pièces de Strasbourg')
				},
				{
					from: 1713,
					to: 1713,
					value: 5,
					tier: 'C',
					basis: 'the écu of 1709 (4 l. 17 s. 6 d. from 1 December)',
					cite: WAILLY_ECU(178, 'Pièces de Strasbourg')
				},
				{
					from: 1714,
					to: 1714,
					value: lsd(4, 10),
					tier: 'C',
					basis:
						'the écu of 1709 from 1 June 1714 (4 l. 15 s. in February, 4 l. 12 s. 6 d. in April, 4 l. 5 s. in September, 4 l. 2 s. 6 d. in October, 4 l. in December)',
					cite: WAILLY_ECU(178, 'Pièces de Strasbourg')
				},
				{
					from: 1715,
					to: 1715,
					value: lsd(3, 12, 6),
					tier: 'C',
					basis:
						'the écu of 1709 from 1 June 1715 (3 l. 17 s. 6 d. in February, 3 l. 15 s. in April, 3 l. 10 s. in September); the new écu of December was issued at 5 livres',
					cite: WAILLY_ECU(180, 'Écus de 1718')
				},
				{
					from: 1716,
					to: 1717,
					value: 5,
					tier: 'B',
					basis: 'the écu of 1715, at its issue value of December 1715 until February 1718',
					cite: WAILLY_ECU(180, 'Écus de 1718')
				},
				{
					from: 1718,
					to: 1718,
					value: 6,
					tier: 'C',
					basis:
						'the petit écu de Navarre, ten to the marc, from May 1718 (the écus of 1715 and 1709 were 4 l. 10 s. from February, then 6 livres too)',
					cite: WAILLY_ECU(180, 'Écus de 1718')
				},
				{
					from: 1719,
					to: 1719,
					value: 6,
					tier: 'C',
					basis: 'the écu of 1718 (5 l. 16 s. from 28 September, 5 l. 12 s. from 8 December)',
					cite: WAILLY_ECU(180, 'Écus de 1718')
				},
				{
					from: 1720,
					to: 1720,
					value: lsd(7, 10),
					tier: 'D',
					basis:
						'the écu of 1718 from 1 July 1720; in 1720 it was cried at 5 l. 8 s. to 12 livres, changing twelve times',
					cite: WAILLY_ECU(182, 'Écus de 1704')
				},
				{
					from: 1721,
					to: 1722,
					value: lsd(7, 10),
					tier: 'B',
					basis: 'the écu of 1720, at 7 l. 10 s. from December 1720 to August 1723',
					cite: WAILLY_ECU(184, 'Écus (nouvelle fabrication)')
				},
				{
					from: 1723,
					to: 1723,
					value: lsd(7, 10),
					tier: 'C',
					basis: 'the écu of 1720 (6 l. 18 s. from August)',
					cite: WAILLY_ECU(184, 'Écus (nouvelle fabrication)')
				},
				{
					from: 1724,
					to: 1724,
					value: 5,
					tier: 'C',
					basis:
						'the écu of 1720 from 27 March 1724 (6 l. 3 s. from February, 4 livres from 22 September, when the new écu of 1724 was issued at 4 livres)',
					cite: WAILLY_ECU(184, 'Écus (nouvelle fabrication)')
				},
				{
					from: 1725,
					to: 1725,
					value: 4,
					tier: 'C',
					basis: 'the écu of 1724 (3 l. 10 s. from December)',
					cite: WAILLY_ECU(184, 'Écus (nouvelle fabrication)')
				},
				{
					from: 1726,
					value: 6,
					tier: 'B',
					basis:
						'the new écu from 26 May 1726 (5 livres at its issue in January); fixed at 6 livres from then on',
					cite: WAILLY_ECU(184, 'Écus (nouvelle fabrication)')
				}
			]
		}
	],
	// "Doubloon" meant the two-escudo coin in Spain, the 8-dollar one in English and the 16-dollar one
	// in America: each has its own name here, and the note says which was read.
	// R-129. Until 1822 the two coins were rated in sterling, so their worth in currency moved with the premium.
	'X-AUC': [
		{
			name: 'holey dollar',
			plural: 'holey dollars',
			also: ['ring dollar', 'ring dollars'],
			values: [
				...NSW_PREMIUMS.map(([year, rate]) => ({
					from: year,
					to: year,
					value: 0.25 * rate,
					tier: 'C' as const,
					basis: 'five shillings sterling, at the year’s premium on sterling',
					cite: book('chalmers-1893', 245, 'for the sum of Five Shillings lawful money')
				})),
				{
					from: 1823,
					to: 1829,
					value: 3 / 16,
					tier: 'B',
					basis: 'three-quarters of the Spanish dollar of five shillings',
					cite: book('chalmers-1893', 247, 'for three-fourths of the Spanish')
				}
			]
		},
		{
			name: 'dump',
			plural: 'dumps',
			values: [
				...NSW_PREMIUMS.map(([year, rate]) => ({
					from: year,
					to: year,
					value: 0.0625 * rate,
					tier: 'C' as const,
					basis: 'fifteen pence sterling, at the year’s premium on sterling',
					cite: book(
						'chalmers-1893',
						245,
						'shall be current within the territory for the sum of fifteen pence'
					)
				})),
				{
					from: 1823,
					to: 1829,
					value: 1 / 16,
					tier: 'B',
					basis: 'a quarter of the Spanish dollar of five shillings',
					cite: book('chalmers-1893', 247, 'for one-fourth part only of the Spanish')
				}
			]
		}
	],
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
	// Venice: the ducat of account of 124 soldi from 1472, and the silver and gold coins passing in
	// lire piccole (R-075).
	'X-XVL': [
		{
			name: 'ducat of account',
			plural: 'ducats of account',
			also: ['ducato', 'ducati', 'ducat', 'ducats', 'ducato corrente'],
			values: [
				{
					from: 1472,
					to: 1797,
					value: 6.2,
					tier: 'B',
					basis: 'a unit of account of 6 lire 4 soldi (124 soldi)',
					cite: VENICE_DUCAT
				}
			]
		},
		{
			name: 'lira di grossi',
			plural: 'lire di grossi',
			values: [
				{
					from: 1472,
					to: 1797,
					value: 62,
					tier: 'C',
					basis: 'derived: ten ducats of account of 6.2 lire',
					cite: VENICE_DUCAT
				}
			]
		},
		{
			name: 'scudo',
			plural: 'scudi',
			also: ['scudo d’argento', "scudo d'argento", 'scudo della croce'],
			values: [
				{
					from: 1578,
					to: 1578,
					value: 7,
					tier: 'B',
					basis: 'its value when introduced in 1578',
					cite: VENICE_SCUDO
				},
				{
					from: 1739,
					to: 1797,
					value: 12.4,
					tier: 'B',
					basis: 'its value by 1739, and in the coinage after 1750',
					cite: VENICE_SCUDO
				}
			]
		},
		...(
			[
				[
					'zecchino',
					'zecchini',
					['sequin', 'sequins'],
					22,
					'Gold Zecchino (or sequin, ducat; also in multiples): 22 lire'
				],
				[
					'ducatello',
					'ducatelli',
					['ducato effettivo'],
					8,
					'Silver Ducatello or Ducato Effettivo: 8 lire'
				],
				['ducatone', 'ducatoni', ['giustiniano'], 11, 'Silver Ducatone or Giustiniano: 11 lire'],
				['doppio', 'doppi', [], 38, 'Gold Doppio (also called doubloon or pistole): 38 lire.']
			] as const
		).map(([name, plural, also, value, quote]) => ({
			name,
			plural,
			also: [...also],
			values: [
				{
					from: 1750,
					to: 1797,
					value,
					tier: 'B' as const,
					basis: 'its value in the coinage after 1750',
					cite: wiki('Venetian lira', [VENICE_COINS, quote])
				}
			]
		}))
	],
	// Réis: the mil-réis and the conto, and the gold escudo's value in réis (R-075).
	// Mexico kept Spain's coinage, the peso of 8 reales, until 1863 (R-075).
	MXP: [
		{
			name: 'escudo',
			plural: 'escudos',
			values: [
				{
					from: 1822,
					to: 1862,
					value: 2,
					tier: 'C',
					basis:
						'the gold escudo at 15 or 16 reales, 2 pesos of 8 reales at 16; the gold peso was its half',
					cite: wiki('Mexican peso', [
						'15 or 16 silver reales were worth a gold escudo',
						'post-independence Mexico retained the peso of eight reales until 1863',
						'the gold peso or half escudo'
					])
				}
			]
		}
	],
	'X-PTR': [
		MIL_REIS,
		CONTO,
		{
			name: 'gold escudo',
			plural: 'gold escudos',
			values: [
				{
					from: 1722,
					to: 1836,
					value: 1600,
					tier: 'B',
					basis: 'the gold escudo of 1722 at 1$600',
					cite: wiki('Portuguese escudo', 'Gold escudos worth 1.6 milréis')
				},
				{
					from: 1837,
					to: 1853,
					value: 2000,
					tier: 'B',
					basis: 'raised to 2$000 by the reform of 1837',
					cite: wiki(
						'Portuguese real',
						'The monetary reform of 1837 recognized the lower value of the milréis by increasing the value of the gold escudo from 1$600 to 2$000.'
					)
				}
			]
		},
		{
			// Struck at 4$000, current at a fifth more (R-075).
			name: 'moidore',
			plural: 'moidores',
			also: ['moeda', 'moedas', 'moeda de ouro', 'lisbonine', 'lisbonines'],
			values: [
				{
					from: 1688,
					to: 1800,
					value: 4800,
					tier: 'B',
					basis: 'the moidore of 4$000 face value, current at 4$800',
					cite: wiki(
						'Moidore',
						'While the coin shows a face value of 4,000 réis, its real value was 20% higher or 4,800 réis from 1688 to 1800.'
					)
				}
			]
		}
	],
	'X-BRS': [
		MIL_REIS,
		CONTO,
		{
			name: 'gold escudo',
			plural: 'gold escudos',
			values: [
				{
					from: 1808,
					to: 1833,
					value: 1760,
					tier: 'B',
					basis: 'the Brazilian real at 10/11 of Portugal’s from 1740, the escudo at 1$760',
					cite: BRAZIL_ESCUDO
				},
				{
					from: 1834,
					to: 1845,
					value: 2500,
					tier: 'B',
					basis: 'raised to 2$500 in 1834',
					cite: BRAZIL_ESCUDO
				},
				{
					from: 1846,
					to: 1846,
					value: 4000,
					tier: 'B',
					basis: 'raised to 4$000 in 1846',
					cite: BRAZIL_ESCUDO
				},
				{
					// R-075: a quarter of the peça's 13.145 g of fine gold over the mil réis's 0.822 g
					// (derived): 4$000 until the Republic. The escudo wasn't struck after 1848–54.
					from: 1847,
					to: 1888,
					value: 4000,
					tier: 'C',
					basis:
						'by the gold standard of 1846, the peça at 16$000 and the mil réis at 822.076 mg of gold (derived)',
					cite: wiki('Brazilian real (old)', [
						'In 1846, a gold standard was established with the mil réis set at 822.076 mg gold',
						'with the peça becoming 8,000 Portuguese réis in 1837 versus 16,000 Brazilian réis in 1846'
					])
				}
			]
		}
	],
	// R-050: the Merovingian tremissis (triens), a third of the solidus. The coins themselves
	// weighed a little less than a third (Blet-Lemarquand et al., Table 1).
	'X-XMS': [
		{
			name: 'tremissis',
			plural: 'tremisses',
			also: ['triens', 'trientes', 'tiers de sou'],
			values: always(
				1 / 3,
				'B',
				'a third of a solidus',
				wiki('Tremissis', [
					'Its name, meaning "a third of a unit", formed by analogy with semissis (half of a unit), indicated its value relative to the solidus.',
					'In French historiography the term tiers (third) or tiers de sou (third of a solidus) is often used.'
				])
			)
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
	// Twenty sigloi, or ten staters, to the gold stater (R-182).
	'X-XLS': [
		{
			name: 'siglos',
			plural: 'sigloi',
			also: ['half-stater', 'half-staters', 'half stater', 'half staters'],
			values: always(0.5, 'B', 'half a silver stater', ANU_SIGLOS)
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
	'X-XBL': [
		{
			name: 'gur',
			plural: 'gur',
			values: [
				{
					from: -2099,
					to: -2003,
					value: 3,
					tier: 'C',
					basis: 'Ur III’s gur of 300 sila, taken as about a litre each',
					cite: doc('cripps-2017', '1 gur (300 sila3)')
				}
			]
		}
	],
	// A string of 1,000 cash, though a string usually held about 980 (R-043).
	'X-CNW': [
		{
			name: 'string',
			plural: 'strings',
			also: ['chuàn', 'chuan', '串', 'diào', 'diao', '吊'],
			values: always(
				1000,
				'C',
				'a string of 1,000 cash',
				wiki(
					'Cash (Chinese coin)',
					'1000 coins strung together were referred to as a chuàn (串) or diào (吊)'
				)
			)
		}
	],
	// The cumal of early Irish law, "⅓ cumal" to the milch cow (R-089).
	'X-IEB': [
		{
			name: 'cumal',
			plural: 'cumals',
			also: ['cumhal'],
			values: always(
				3,
				'C',
				'three milch cows, the law texts’ usual value; others give 4 to 10',
				read(
					'Kelly, F. (1997). Early Irish Farming. Dublin Institute for Advanced Studies, p. 587',
					'https://archive.org/details/earlyirishfarmin0000kell',
					'1 ungae or ounce (of silver) = 24 scruples = 2 séts = ⅓ cumal'
				)
			)
		}
	],
	// The Gold Coast's weights of gold dust, in ackies (R-097), from Chalmers (1893), p. 212.
	'X-GHA': [
		{
			name: 'ounce',
			plural: 'ounces',
			values: always(16, 'B', 'sixteen ackies', book('chalmers-1893', 212, 'into sixteen "ackies"'))
		},
		{
			name: 'benda',
			plural: 'bendas',
			values: always(
				32,
				'C',
				'two ounces',
				book('chalmers-1893', 212, 'Other weights were the " benda " (two ounces)')
			)
		},
		{
			name: 'periquin',
			plural: 'periquins',
			values: always(
				40,
				'C',
				'two and a half ounces, or £9',
				book('chalmers-1893', 212, 'the * periquin " (two and a-half ounces, or 9 /.)')
			)
		}
	],
	// Bengal's counting units for cowries, from Elliot's glossary (R-089).
	'X-INW': [
		{
			name: 'gunda',
			plural: 'gundas',
			also: ['ganda'],
			values: always(4, 'B', 'four cowries', doc('prinsep-1858-2', 'four Cowrees make one Gunda'))
		},
		{
			name: 'pun',
			plural: 'puns',
			also: ['pan', 'pone'],
			values: always(
				80,
				'B',
				'twenty gundas of four cowries',
				doc('prinsep-1858-2', 'so do twenty Gundas make one Pun')
			)
		},
		{
			name: 'kahan',
			plural: 'kahans',
			also: ['cahun', 'cawne'],
			values: always(
				1280,
				'B',
				'sixteen puns of 80 cowries',
				doc('prinsep-1858-2', 'and sixteen Puns make one')
			)
		}
	],
	// Peng: a string of 80 cowries in Yunnan (R-024).
	'X-CNB': [
		{
			name: 'string',
			plural: 'strings',
			also: ['suo'],
			values: always(
				80,
				'C',
				'a string of 80 cowries',
				book('peng-1994', 556, 'Some say that 80 cowry made up one string.')
			)
		}
	],
	'X-VAT': [
		{
			name: 'hundredweight',
			plural: 'hundredweight',
			also: ['cwt'],
			values: always(100, 'B', '100 pounds, for tobacco', TOBACCO_CWT)
		}
	],
	'X-MDT': [
		{
			name: 'hundredweight',
			plural: 'hundredweight',
			also: ['cwt'],
			values: always(100, 'B', '100 pounds, for tobacco', TOBACCO_CWT)
		}
	],
	'X-JPS': [
		{
			name: 'bale',
			plural: 'bales',
			also: ['hyō', '俵'],
			values: always(0.35, 'C', '35 koku to 100 bales', HARIGAMI)
		}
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
		},
		meijiCoin('copper 1-mon coin', ['寛永通宝銅一文銭'], 12, 10, '１厘'),
		meijiCoin('brass 4-mon coin', ['寛永通宝真鍮四文銭'], 24, 20, '２厘'),
		meijiCoin('Bunkyū 4-mon coin', ['文久永宝'], 16, 15, '２枚で３厘'),
		meijiCoin('Tenpō 100-mon coin', ['天保通宝', 'tenpō tsūhō', 'tenpo tsuho'], 96, 80, '８厘')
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
