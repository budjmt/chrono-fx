/**
 * The coins and banknotes of currencies that have ended (R-133). An ended currency's infobox may list
 * its pieces in `used_coins` and `used_banknotes`, which don't say of which years, or, where currencies
 * share an article, of which of them. So each is decided here: the years its pieces were used, or why
 * the infobox isn't about it. The page heads each list with its years.
 *
 * The years run from the first of the listed pieces (or the currency's start, if later) to the
 * currency's end; not every piece was used all that time. Those not the currency's own are quoted.
 */
import type { CurrencyId, DenominationGroup } from '../../../src/lib/domain/types.js';
import { wiki, type Citation } from '../cite.js';

export interface EndedList {
	/** "1857–1892"; absent: the currency's own years; null: the article doesn't date the pieces. */
	years?: string | null;
	/** In place of the infobox's list, where that can't be read or has another currency's pieces. */
	groups?: DenominationGroup[];
	cite?: Citation;
}
export type EndedPieces =
	/** A list left out is not shown: the infobox has none, or it isn't this currency's. */
	{ coins?: EndedList; banknotes?: EndedList } | { not: string };

/** For the currency's own years. */
const all: EndedList = {};
const undated: EndedList = { years: null };
const from = (years: string, article: string, quote: string | string[]): EndedList => ({
	years,
	cite: wiki(article, quote)
});
const used = (...items: string[]): DenominationGroup[] => [{ use: 'current', items }];
const both = { coins: all, banknotes: all };
const coins = { coins: all };
const banknotes = { banknotes: all };
const today = (code: string) => ({ not: `The infobox lists the pieces of today's ${code}` });

export const ENDED_PIECES: Partial<Record<CurrencyId, EndedPieces>> = {
	// Infoboxes about another currency of the article.
	AOK: today('AOA'),
	AON: today('AOA'),
	AOR: today('AOA'),
	SDP: today('SDG'),
	'X-BCF': today('CDF'),
	'X-EGQ': today('EGP'),
	'X-ETM': today('ETB'),
	'X-GNR': today('GNF'),
	'X-GYB': today('GYD'),
	'X-LSP': today('SYP'),
	'X-MGC': today('KMF'),
	'X-PLB': today('PLN'),
	'X-PLO': today('PLN'),
	'X-RUE': today('RUB'),
	'X-RUM': today('RUB'),
	'X-SAN': today('SAR'),
	'X-THS': today('THB'),
	'X-TTD': today('TTD'),
	'X-UYN': today('UYU'),
	'X-IRT': { not: "The infobox lists today's rial coins and notes counted in tomans" },
	BAN: { not: 'The infobox lists the pieces of the first dinar (BAD)' },
	MTP: { not: 'The infobox lists the last pieces of the lira (MTL)' },
	'X-AOP': { not: 'The infobox lists the pieces of the escudo of 1958 (X-AOE)' },
	'X-CWG': { not: 'The infobox lists the pieces of the Netherlands Antillean guilder (ANG)' },
	'X-GBP-AU': { not: 'The infobox lists the pieces of the Australian pound (X-AUP)' },
	'X-GBP-NZ': { not: 'The infobox lists the pieces of the New Zealand pound (X-NZP)' },
	'X-GBP-ZA': { not: 'The infobox lists the pieces of the South African pound (X-ZAP)' },
	'X-ITB': { not: 'The infobox lists the coins of the lira of 1826 (X-ITU)' },
	'X-LVU': { not: 'The infobox lists the notes of the ruble of 1992 (LVR)' },
	'X-MMJ': { not: 'The infobox lists the pieces of the Burmese rupee (X-MMR)' },
	'X-PEB': { not: 'The infobox lists the pieces of the sol (PES)' },
	'X-PLF': { not: "The infobox lists Germany's pieces (X-DEP), not Danzig's own" },
	'X-UAO': { not: 'The infobox lists the notes of the karbovanets of 1992 (UAK)' },
	'X-VNL': { not: 'The infobox lists the pieces of the South Vietnamese đồng (X-SVP)' },
	'X-YUG': { not: 'The infobox lists the pieces of the new dinar (YUM)' },
	'X-YUO': { not: 'The infobox lists the pieces of the new dinar (YUM)' },
	YUR: { not: 'The infobox lists the pieces of the new dinar (YUM)' },
	ZRZ: { not: 'The infobox lists the notes of the new zaire (ZRN)' },
	// The same lists as in the article on the dinar of Serbia and Montenegro (YUM): Yugoslavia's own
	// coins of 1990 were 10, 20 and 50 para and 1, 2 and 5 dinara.
	'X-YUA': { not: 'The infobox repeats the pieces of the new dinar of 1994 (YUM)' },
	'X-YUF': { not: 'The infobox repeats the pieces of the new dinar of 1994 (YUM)' },
	YUD: { not: 'The infobox repeats the pieces of the new dinar of 1994 (YUM)' },
	YUN: { not: 'The infobox repeats the pieces of the new dinar of 1994 (YUM)' },

	// Lists as the infobox has them, for the currency's own years.
	'X-AOE': both,
	ARA: both,
	ARL: both,
	ARP: both,
	BRC: both,
	BRE: both,
	BRR: both,
	BRZ: both,
	CLE: both,
	CYP: both,
	GNS: both,
	GWP: both,
	HRD: banknotes,
	GEK: banknotes,
	LVR: banknotes,
	MCF: coins,
	MDC: banknotes,
	MGF: both,
	MLF: both,
	PEI: both,
	RHD: both,
	SIT: both,
	SRG: {
		coins: from(
			'1942–2003',
			'Surinamese guilder',
			'Starting that year, coins were minted in the United States for use in Netherlands Guiana'
		),
		banknotes: all
	},
	TPE: both,
	UAK: banknotes,
	YDD: both,
	YUM: both,
	'X-CNM': both,
	'X-DEG': both,
	'X-DEP': both,
	'X-EAS': both,
	'X-FJP': {
		coins: from('1934–1968', 'Fijian pound', 'In 1934, coins were introduced in denominations of'),
		banknotes: all
	},
	'X-GHN': both,
	'X-HKJ': banknotes,
	'X-HRN': both,
	'X-HUK': both,
	'X-INE': both,
	'X-ITH': coins,
	'X-ITR': coins,
	'X-ITS': coins,
	'X-ITU': coins,
	'X-ITV': coins,
	'X-KRY': banknotes,
	'X-MTS': coins,
	'X-MWP': both,
	'X-MYN': both,
	'X-NCC': banknotes,
	'X-NGP': both,
	'X-PHJ': banknotes,
	'X-PLD': both,
	'X-PLM': both,
	'X-RHP': both,
	'X-RNP': both,
	'X-SKD': both,
	'X-SKS': both,
	'X-SRP': both,
	'X-TWL': banknotes,
	'X-TXD': banknotes,
	'X-XMB': both,
	'X-XTF': coins,
	'X-BCD': banknotes,

	// Pieces that came later than the currency, or lists of its last ones only.
	ARM: {
		coins: all,
		banknotes: from(
			'1883–1970',
			'Argentine peso moneda nacional',
			'The first nationally issued banknotes were introduced by the "Banco Nacional" in 1883'
		)
	},
	ECS: {
		coins: from(
			'1995–2000',
			'Ecuadorian sucre',
			'bimetallic coins for 100, 500, and 1000 sucres between 1995 and 1997'
		),
		banknotes: from(
			'1987–2000',
			'Ecuadorian sucre',
			'higher denominations were introduced: 5,000 in 1987, 10,000 in 1988'
		)
	},
	GWE: {
		coins: from(
			'1933–1976',
			'Portuguese Guinean escudo',
			'In 1933, coins were introduced in denominations of 5, 10, 20 and 50 centavos and 1 escudo'
		),
		banknotes: from(
			'1921–1976',
			'Portuguese Guinean escudo',
			'In 1921, larger denominations, from 1 escudo up to 100 escudos, were introduced'
		)
	},
	KRH: {
		coins: from(
			'1959–1962',
			'South Korean hwan',
			'In 1959, coins were introduced in denominations of 10, 50 and 100 hwan'
		),
		banknotes: all
	},
	KRO: {
		// Japan's: South Korea issued none until 1959.
		coins: {
			groups: used('1 sen (Japanese)'),
			cite: wiki(
				'South Korean won (1945–1953)',
				'Japanese 1 sen coins continued to be used for small transactions until February 1953'
			)
		},
		banknotes: all
	},
	MTL: {
		coins: from('1972–2008', 'Maltese lira', 'Decimal coinage was introduced in 1972'),
		banknotes: all
	},
	MZE: {
		coins: from('1935–1980', 'Mozambican escudo', 'Between 1935 and 1936, coins for 10, 20 and 50'),
		banknotes: all
	},
	PES: {
		coins: all,
		banknotes: from(
			'1864–1985',
			'Peruvian sol (1863–1985)',
			'In 1864, Banco La Providencia introduced notes for 5, 20, 40, 80, and 200 soles'
		)
	},
	SDD: {
		coins: from(
			'1994–2007',
			'Sudanese dinar',
			'the 2001-03 coins being generally smaller than the 1994-99 coins'
		),
		banknotes: all
	},
	SKK: {
		coins: from('1993–2009', 'Slovak koruna', 'In 1993, coins were introduced'),
		banknotes: from(
			'1993–2009',
			'Slovak koruna',
			'In 1993, the newly independent Slovakia introduced its own koruna'
		)
	},
	SUR: {
		coins: from('1961–1992', 'Soviet ruble', 'The 1961 redenomination introduced 1 new ruble'),
		banknotes: from('1961–1992', 'Soviet ruble', 'The 1961 redenomination introduced 1 new ruble')
	},
	SVC: {
		coins: all,
		banknotes: from(
			'1934–2001',
			'Salvadoran colón',
			'the first banknote family consisted of six denominations: 1, 2, 5, 10, 25 and 100 colones'
		)
	},
	'X-AFR': {
		banknotes: from(
			'1919–1922',
			'Afghan rupee',
			'Treasury notes were introduced for the first time in denominations of 1, 5, 10, 50 and 100 rupees'
		)
	},
	'X-AHG': {
		coins: from(
			'1857–1892',
			'Austro-Hungarian gulden',
			'When the gulden was decimalized in 1857, new coins were issued'
		),
		banknotes: undated
	},
	// Its notes, in the infobox, were Buenos Aires's paper pesos, a currency of their own (X-ARC).
	'X-ARE': coins,
	'X-AUP': {
		coins: all,
		banknotes: from(
			'1913–1966',
			'Australian pound',
			'until the Treasury began issuing Commonwealth banknotes in 1913'
		)
	},
	'X-BMP': {
		coins: from(
			'1959–1970',
			'Bermudian pound',
			'special silver crowns (five shillings) were issued in 1959 and again in 1964'
		),
		banknotes: from('1914–1970', 'Bermudian pound', 'In 1914, the government introduced £1 notes')
	},
	'X-CZB': {
		coins: from('1940–1945', 'Bohemian and Moravian koruna', 'In 1940, zinc 10, 20 and 50'),
		banknotes: from(
			'1940–1945',
			'Bohemian and Moravian koruna',
			'subsequently issued in Bohemia and Moravia beginning on February 9, 1940'
		)
	},
	'X-ICP': {
		coins: all,
		banknotes: from(
			'1892–1954',
			'French Indochinese piastre',
			"In 1892, the Banque de l'Indochine introduced 1 piastre notes"
		)
	},
	'X-INP': {
		banknotes: from(
			'1882–1959',
			'Portuguese Indian rupia',
			'in 1882 in denominations of 10 and 20 rupias'
		)
	},
	'X-IRQ': {
		coins: all,
		banknotes: from(
			'1890–1932',
			'Iranian toman',
			'In 1890, the Imperial Bank of Persia introduced notes in denominations of 1, 2, 3, 5, 10, 20'
		)
	},
	'X-JMP': {
		coins: all,
		banknotes: from(
			'1920–1969',
			'Jamaican pound',
			'The Commissioners of Currency issued the first notes under these laws on 15 March 1920'
		)
	},
	'X-JPM': {
		coins: { years: null, groups: used('4.6匁', '5匁', '8匁', '9.2匁', '10匁') },
		banknotes: undated
	},
	'X-MEP': {
		coins: all,
		banknotes: from('1912–1918', 'Montenegrin perper', 'Banknotes were issued in 1912')
	},
	'X-MMR': {
		coins: from('1949–1951', 'Burmese rupee', 'In 1949, coins were introduced'),
		banknotes: from(
			'1945–1951',
			'Burmese rupee',
			'In 1945, the Military Administration issued overprinted Indian notes for 1, 5, 10 and 100 rupees'
		)
	},
	'X-NFD': {
		coins: all,
		banknotes: from(
			'1880s–1949',
			'Newfoundland dollar',
			'In the 1880s, both the Commercial Bank and the Union Bank of Newfoundland issued notes denominated solely in dollars'
		)
	},
	'X-NHF': {
		coins: from(
			'1966–1980',
			'New Hebrides franc',
			'In 1966, silver 100 franc coins were introduced'
		),
		banknotes: all
	},
	'X-NSC': {
		// Tokens.
		coins: from(
			'1823–1860',
			'Nova Scotian pound',
			'copper tokens were issued in 1823 and 1856 in denominations of'
		),
		banknotes: from(
			'1812–1860',
			'Nova Scotian pound',
			'In 1812, the provincial government introduced treasury notes'
		)
	},
	'X-NSD': {
		coins: from('1861–1871', 'Nova Scotian dollar', 'Between 1861 and 1864, bronze'),
		banknotes: from(
			'1861–1871',
			'Nova Scotian dollar',
			'Between 1861 and 1866, the Provincial Government introduced Treasury notes for 5 dollars'
		)
	},
	'X-NZP': {
		coins: all,
		banknotes: from(
			'1934–1967',
			'New Zealand pound',
			'Until 1934, private trading banks issued notes'
		)
	},
	'X-OTL': { coins: all, banknotes: undated },
	'X-PEL': {
		coins: all,
		banknotes: from(
			'1914–1931',
			'Peruvian libra',
			'Between 1914 and 1918, Cheques Circulares were issued'
		)
	},
	'X-PGP': {
		coins: from(
			'1929–1966',
			'New Guinean pound',
			'coins issued specifically for New Guinea between 1929 and 1945'
		)
	},
	'X-PYP': {
		coins: from(
			'1925–1943',
			'Paraguayan peso',
			'followed in 1925 by cupro-nickel 50 centavos and 1 and 2 pesos'
		),
		banknotes: from(
			'1894–1943',
			'Paraguayan peso',
			'with a series in denominations of 50 centavos, 1, 5, 10, 20, 50 and 100 pesos'
		)
	},
	'X-STE': {
		coins: from(
			'1929–1977',
			'São Tomé and Príncipe escudo',
			'In 1929, nickel-bronze 10, 20 and 50 centavos coins were introduced'
		),
		banknotes: from(
			'1921–1977',
			'São Tomé and Príncipe escudo',
			'In 1921, larger denominations of 1'
		)
	},
	'X-SVO': {
		coins: from(
			'1889–1918',
			'Salvadoran peso',
			'The first decimal Salvadoran coins were issued in 1889'
		),
		banknotes: all
	},
	'X-TNF': {
		coins: all,
		banknotes: from(
			'1904–1958',
			'Tunisian franc',
			'These were followed by 500 francs in 1904, 20, 50 and 10 francs in 1908 and 1000 franc notes in 1918'
		)
	},
	'X-TZR': {
		coins: all,
		banknotes: from(
			'1905–1920',
			'German East African rupie',
			'In 1905, the Deutsch-Ostafrikanische Bank introduced notes for 5, 10, 50, and 100 Rupien'
		)
	},
	'X-XFL': {
		coins: from(
			'late 18th century–1826',
			'Tuscan lira',
			'In the late 18th century, copper coins circulated in denominations of'
		)
	},
	'X-ZAP': {
		coins: from('1923–1961', 'South African pound', 'issued coins from 1923'),
		banknotes: from(
			'1920–1961',
			'South African pound',
			'In 1920, Treasury gold certificate notes were issued'
		)
	},
	'X-ZMP': both,

	// Lists read by hand: the builder can't read the infobox's, or it has pieces never used.
	ANG: {
		coins: {
			years: '1942–2025',
			groups: used('1 cent', '5 cent', '10 cent', '25 cent', '50 cent', 'ƒ1', 'ƒ2½', 'ƒ5'),
			cite: wiki('Netherlands Antillean guilder', 'a bronze 1-cent coin was introduced in 1942')
		},
		banknotes: all
	},
	BAD: {
		banknotes: {
			groups: used(
				...['10', '20', '25', '50', '100', '500', '1,000', '100,000'].map((n) => `${n} dinara`)
			)
		}
	},
	BOP: {
		coins: from('1965–1986', 'Bolivian peso', 'Reform coinage was introduced in 1965'),
		banknotes: {
			years: '1963–1986',
			groups: [
				{
					use: 'current',
					items: [
						'1 peso boliviano',
						...'5 10 20 50 100 500 1,000 5,000 10,000 50,000 100,000'
							.split(' ')
							.map((n) => `${n} pesos bolivianos`)
					]
				},
				{
					use: 'current',
					note: 'Bank cheques',
					years: '1982–1986',
					items: '5,000 10,000 20,000 50,000 100,000 500,000 1,000,000 5,000,000 10,000,000'
						.split(' ')
						.map((n) => `${n} pesos bolivianos`)
				}
			],
			cite: wiki('Bolivian peso', [
				'1963 emission (authorized July 13, 1962)',
				'1982 emission authorized by'
			])
		}
	},
	BRB: {
		coins: all,
		banknotes: {
			groups: [
				{
					use: 'current',
					note: 'Overstamped notes of the old cruzeiro',
					items: ['1 centavo', '5 centavos', '10 centavos', '50 centavos', 'Cr$1', 'Cr$5', 'Cr$10']
				},
				{
					use: 'current',
					items: '1 5 10 50 100 200 500 1,000 5,000 10,000 50,000 100,000'
						.split(' ')
						.map((n) => `Cr$${n}`)
				}
			]
		}
	},
	// The infobox's 20 centavos is in neither the text nor its table; the NCz$1 was a commemorative.
	BRN: {
		coins: {
			groups: used('1 centavo', '5 centavos', '10 centavos', '50 centavos', 'NCz$1'),
			cite: wiki('Brazilian cruzado novo', [
				'issued in denominations of 1, 5, 10 and 50 centavos',
				'a NCz$1 circulating coin'
			])
		},
		banknotes: all
	},
	DDM: {
		coins: all,
		// Its M200 and M500 were never used.
		banknotes: {
			groups: used('M5', 'M10', 'M20', 'M50', 'M100'),
			cite: wiki('East German mark', 'the never-used East German M200 and M500 banknotes')
		}
	},
	GQE: {
		coins: {
			years: '1980–1986',
			groups: used('1 ekwele', '5 bipkwele', '25 bipkwele', '50 bipkwele'),
			cite: wiki(
				'Equatorial Guinean ekwele',
				'In 1980 and 1981, coins of 1 ekwele, 5, 25 and 50 bipkwele were issued'
			)
		},
		banknotes: from(
			'1979–1986',
			'Equatorial Guinean ekwele',
			'taking over the production of paper money in 1979 and issuing notes in denominations of 100, 500, 1000, and 5000 bipkwele'
		)
	},
	ILR: {
		coins: {
			groups: used(
				...['1 new agora', '5 new agorot', '10 new agorot'],
				...['½', '1', '5', '10', '50', '100'].map((n) => `IS ${n}`)
			)
		},
		banknotes: all
	},
	ILP: {
		coins: from('1960–1980', 'Israeli pound', 'In 1960, coins were issued denominated in agora'),
		banknotes: from(
			'1952–1980',
			'Israeli pound',
			'All coins and banknotes issued in Israel before June 1952 were part of the Palestine pound'
		)
	},
	ZRN: {
		banknotes: {
			groups: used(
				'1 new likuta',
				...['5', '10', '50'].map((n) => `${n} new makuta`),
				...'1 5 10 20 50 100 200 500 1,000 5,000 10,000 20,000 50,000 100,000 500,000 1,000,000'
					.split(' ')
					.map((n) => `NZ${n}`)
			)
		}
	},
	'X-AHK': {
		coins: {
			groups: used(
				...['1', '2', '10', '20'].map((n) => `${n} heller / fillér`),
				...['1', '2', '5', '10', '20', '100'].map((n) => `${n} Krone(n) / korona`)
			)
		},
		banknotes: {
			years: '1900–1918',
			groups: used(
				'1 Krone',
				...'2 10 20 25 50 100 200 1,000 10,000'.split(' ').map((n) => `${n} Kronen`)
			),
			cite: wiki(
				'Austro-Hungarian krone',
				'From 1900 onward, Krone notes were the only legal banknotes of the Empire'
			)
		}
	},
	'X-ATK': {
		coins: {
			years: 'shortly before 1925',
			groups: used('100 Kronen', '200 Kronen', '1,000 Kronen', '20 and 100 Kronen in gold'),
			cite: wiki('Austrian krone', '100, 200 and 1000 Kronen coins were minted right before 1925')
		},
		banknotes: all
	},
	'X-BOS': {
		coins: {
			groups: used(
				...['¼ sol', '½ sol', '1 sol', '2 soles', '4 soles', '8 soles'],
				...['½ scudo', '1 scudo', '2 scudos', '4 scudos', '8 scudos']
			)
		}
	},
	'X-DER': {
		coins: {
			groups: used(
				...['1', '2', '5', '10', '50'].map((n) => `${n} Reichspfennig`),
				...['1', '2', '3', '5'].map((n) => `${n} Reichsmark`)
			)
		},
		banknotes: {
			groups: used(...['5', '10', '20', '50', '100', '1,000'].map((n) => `${n} Reichsmark`))
		}
	},
	'X-GUR': {
		banknotes: {
			groups: used('1 Gulf rupee', '5 Gulf rupees', '10 Gulf rupees', '100 Gulf rupees')
		}
	},
	'X-HIP': {
		coins: {
			years: '1883–1898',
			groups: used('10¢ (umi keneta)', '25¢ (hapaha)', '50¢ (hapalua)', '$1 (akahi dala)'),
			cite: wiki('Hawaiian dollar', 'official silver coinage')
		},
		banknotes: {
			years: '1879–1898',
			groups: used('$10', '$20', '$50', '$100'),
			cite: wiki('Hawaiian dollar', 'In 1879, the Department of Finance issued')
		}
	},
	// Its coins of 1, 5 and 10 sen were never released.
	'X-IDJ': {
		banknotes: {
			groups: used(
				...['1 cent', '5 cents', '10 cents', '½ gulden', '1 gulden', '5 gulden', '10 gulden'],
				...['½ roepiah', '1 roepiah', '5 roepiah', '10 roepiah', '100 roepiah']
			)
		}
	},
	'X-INO': {
		coins: {
			groups: used(
				...['1 pai', '2 pai', '½ anna', '1 anna', '2 annas', '4 annas', '8 annas', '1 rupee']
			)
		},
		banknotes: from(
			'1918–1959',
			'Hyderabadi rupee',
			'The banknotes of Hyderabad were issued from 1918 until 1953'
		)
	},
	// From 1816, the infobox's own dates.
	'X-ITN': { coins: { years: '1816–1860' } },
	'X-MYJ': {
		banknotes: {
			groups: used(
				...['1 cent', '5 cents', '10 cents', '50 cents', '1 dollar'],
				...['5', '10', '100', '1,000'].map((n) => `${n} dollars`)
			)
		}
	},
	// The infobox adds the pieces of Israel's pruta (1949–60).
	'X-PAP': {
		coins: {
			groups: used('1 mil', ...['2', '5', '10', '20', '50', '100'].map((n) => `${n} mils`)),
			cite: wiki(
				'Palestine pound',
				'In 1927, coins were introduced in denominations of 1, 2, 5, 10, 20, 50 and 100 mils'
			)
		},
		banknotes: all
	},
	// Its 50 đồng never reached Vietnam.
	'X-SVP': {
		coins: {
			groups: used(
				...['10', '20', '50'].map((n) => `${n} xu`),
				...['1', '5', '10', '20'].map((n) => `${n} đồng`)
			),
			cite: wiki('South Vietnamese đồng', 'they were never shipped to Vietnam')
		},
		banknotes: all
	},
	// Its cent and half dollar were struck as samples only.
	'X-XCD': banknotes,
	'X-XOP': { banknotes: { groups: used('½/–', '1/–', '10/–', '£1') } },
	'X-XTR': {
		banknotes: {
			groups: [
				{
					use: 'current',
					note: 'First ruble',
					years: '1918',
					items: ['1 ruble', ...['3', '5', '10', '50', '100', '250'].map((n) => `${n} rubles`)]
				},
				{
					use: 'current',
					note: 'Second ruble',
					years: '1923–1924',
					items: ['1,000 to 10,000,000,000 rubles']
				}
			]
		}
	},
	// Four dollars, each a redenomination of the last. The infobox's coins are the bond coins of 2014.
	'X-ZWF': {
		coins: {
			years: '1980–2009',
			groups: used('1¢', '5¢', '10¢', '20¢', '50¢', '$1', '$2', '$5'),
			cite: wiki('Zimbabwean dollar (1980–2009)', [
				'In 1980, coins were introduced in denominations of 1, 5, 10, 20, 50 cents, and 1 dollar',
				'A 2-dollar coin was introduced in 1997'
			])
		},
		banknotes: {
			groups: [
				{
					use: 'current',
					note: 'First dollar',
					years: '1980–2006',
					items: ['$2 to $1,000', '$5,000 to $100,000 (bearer cheques)']
				},
				{
					use: 'current',
					note: 'Second dollar',
					years: '2006–2008',
					items: [
						'1¢ to $500 million (bearer cheques)',
						'$5 billion to $100 billion (agro-cheques)'
					]
				},
				{
					use: 'current',
					note: 'Third dollar',
					years: '2008–2009',
					items: ['$1 to $100 trillion']
				},
				{
					use: 'current',
					note: 'Fourth dollar',
					years: '2009',
					items: ['$1', '$5', '$10', '$20', '$50', '$100', '$500']
				}
			],
			cite: wiki('Zimbabwean dollar (1980–2009)', [
				'in August 2006, the first dollar was redenominated to the second dollar',
				'On 30 July 2008, the dollar was redenominated',
				'On 2 February 2009, the RBZ announced that a further 12 zeros'
			])
		}
	}
};

/** Their citations, for `pnpm data:citations`. */
export const ENDED_PIECES_CITES = Object.entries(ENDED_PIECES).flatMap(([id, p]) =>
	(['coins', 'banknotes'] as const).flatMap((of) => {
		const cite = p && !('not' in p) ? p[of]?.cite : undefined;
		return cite ? [{ label: `ENDED_PIECES ${id} ${of}`, cite }] : [];
	})
);
