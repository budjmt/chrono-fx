/**
 * Two moneys of 19th-century Africa without coins of their own (R-166, 2026-12-26): Buganda's cowries and
 * the guinée cloth of the Senegal. Each point is a rate that its source states, or a value over a count of
 * pieces (derived). Years without one have no value. The evidence, with what was left out, is in
 * docs/research/m0-data-sources.md, "Uganda's cowries and guinée cloth".
 */
import type { Currency, Year } from '../../../src/lib/domain/types.js';
import { doc, read } from '../cite.js';
import type { Point } from './trade-units.js';

export const AFRICA_UNITS: Currency[] = [
	{
		id: 'X-UGC',
		name: 'Cowrie (Uganda)',
		// No sign of its own: a shell (Unicode has no cowrie) (Noto Emoji; drawn by the app's font).
		symbol: '🐚',
		symbolSource: 'emoji',
		aliases: ['cowrie', 'cowries', 'cowry', 'shell money', 'kiasa', 'Buganda', 'Kampala', 'Uganda'],
		minorUnits: 0,
		issuers: [],
		region: 'africa',
		// They came in the reign of Semakookiro, about 1800–12 (Pallaver 2015, p. 476). To 1905, the last rate
		// used: cents were made to replace them, though they were “still circulating well into the 1910s” (p. 498).
		validFrom: 1800,
		validTo: 1905,
		kind: 'national',
		wiki: 'Shell money'
	},
	{
		id: 'X-SNG',
		name: 'Guinée cloth (piece)',
		aliases: [
			'guinée',
			'guinea cloth',
			'pièce de guinée',
			'toile bleue',
			'baysa',
			'cloth money',
			'Senegal',
			'Mauritania',
			'Saint-Louis',
			'Podor',
			'Bakel',
			'Kayes'
		],
		minorUnits: 2,
		issuers: [],
		region: 'africa',
		// The standard unit of account by the late 18th century (Guyer and Pallaver 2018, p. 5); barred for
		// taxes in 1907 (Masaki 2025, p. 77).
		validFrom: 1800,
		validTo: 1907,
		kind: 'national'
	}
];

// ── Cowries in Uganda ─────────────────────────────────────────────────────────
export const PALLAVER_2015 = (page: number | string, quote: string | string[]) =>
	read(
		`Pallaver, K. (2015). “The African Native Has No Pocket”: Monetary Practices and Currency Transitions in Early Colonial Uganda. International Journal of African Historical Studies 48 (3), p. ${page}`,
		'https://www.academia.edu/30747439/_The_African_Native_Has_No_Pocket_Monetary_Practices_and_Currency_Transitions_in_Early_Colonial_Uganda',
		quote
	);
export const GUYER_PALLAVER = (page: number, quote: string) =>
	read(
		`Guyer, J. and Pallaver, K. (2018). Money and Currency in African History. Oxford Research Encyclopedia of African History, p. ${page}`,
		'https://cris.unibo.it/retrieve/e1dcb333-04a1-7715-e053-1705fe0a6cc9/pallaver.pdf',
		quote
	);
const TABLE_1 = PALLAVER_2015(
	486,
	'Exchange rates of the cowrie against the rupee for selected years'
);
const table = (from: Year, to: Year, value: number, more = ''): Point => ({
	years: [from, to],
	value,
	tier: 'C',
	source: 'pallaver-2015',
	how: `${value.toLocaleString('en-GB')} cowries to the rupee, by Pallaver’s table (2015) from the archives.${more ? ` ${more}` : ''}`,
	cites: [TABLE_1]
});
export const UGANDA_COWRIES: Point[] = [
	table(1893, 1893, 300),
	table(1894, 1895, 200),
	{
		years: [1896, 1897],
		value: 800,
		tier: 'D',
		source: 'pallaver-2015',
		how: '800 cowries to the rupee when the rupee was brought in, about 1896–97. The text dates it only as “at this time”.',
		cites: [PALLAVER_2015(481, 'the exchange value was eight hundred cowries to the rupee')]
	},
	{
		years: [1900, 1900],
		value: 800,
		tier: 'C',
		source: 'pallaver-2015',
		how: '800 cowries to the rupee, the rate at which the hut tax could be paid in them. It agrees with 12,000 to the pound, at 15 rupees.',
		cites: [
			TABLE_1,
			PALLAVER_2015(483, ['at the rate of eight hundred cowries to the rupee', '1£=12,000 cowries'])
		]
	},
	table(
		1901,
		1901,
		950,
		'They were refused for taxes from 1 April, and their import was barred in July.'
	),
	table(1902, 1902, 1000),
	table(1904, 1904, 1000),
	{
		years: [1905, 1905],
		value: 1000,
		tier: 'C',
		source: 'pallaver-2015',
		how: '1,000 cowries to the rupee in the currency reform of 1905: ten strings of a hundred, so ten shells to the new cent.',
		cites: [
			PALLAVER_2015(497, 'One rupee corresponded to ten kiasa (1,000 cowries)'),
			GUYER_PALLAVER(12, 'One rupee corresponded to a thousand cowries')
		]
	}
];

// ── Guinée cloth ──────────────────────────────────────────────────────────────
/** The thesis in the parts that the publisher has online, by printed page. */
export const PASQUIER = (part: 1 | 2 | 5, page: number, quote: string | string[]) =>
	read(
		`Pasquier, R. (1987). Le Sénégal au milieu du XIXe siècle : la crise économique et sociale. Thesis, Université de Paris-Sorbonne, p. ${page}`,
		`https://www.sfhom.com/sfhom/theserogerpasquierlesenegal${part}.pdf`,
		quote
	);
export const MASAKI = (page: number, quote: string | string[]) =>
	read(
		`Masaki, T. (2025). The French Invasion of the Upper Senegal River and Payment Issues, 1880–1900. African Economic History 53 (1), p. ${page}`,
		'https://aeh.uwpress.org/content/wpaeh/53/1/60.full.pdf',
		quote
	);
/** Pieces to the franc, from the francs for one; a range of francs gives the bounds the other way round. */
const francs = (perPiece: number, range?: [number, number]) => ({
	value: 1 / perPiece,
	...(range ? { low: 1 / range[1], high: 1 / range[0] } : {})
});
const CAILLIE = (page: number, quote: string) =>
	read(
		`Caillié, R. (1830). Journal d’un voyage à Temboctou et à Jenné, vol. 1, p. ${page}`,
		'https://archive.org/details/journaldunvoyage01cail',
		quote
	);
/** The review of the Walo, November 1863, unsigned in the volume. */
const OUALO = (quote: string | string[]) =>
	read(
		'Notice sur le Oualo (Sénégal). Revue maritime et coloniale 9 (November 1863), p. 421',
		'https://archive.org/details/bub_gb_QP4AAAAAYAAJ',
		quote
	);
const BAILLAUD = (page: number, quote: string | string[]) =>
	read(
		`Baillaud, É. (1902). Sur les routes du Soudan, p. ${page}`,
		'https://archive.org/details/surlesroutesduso00bail',
		quote
	);
const NOTICE_1900 = (page: number, quote: string | string[]) =>
	read(
		`Sénégal-Soudan : agriculture, industrie, commerce (1900). Notice for the Exposition universelle, p. ${page}`,
		'https://archive.org/details/sngalsoudanagri00parigoog',
		quote
	);
const METRES = MASAKI(66, 'a piece of guinée was approximately fifteen meters long');
const PIECE = 15;
/** Pasquier's table X (p. 191), from the colonial statistics: pieces brought in, and millions of francs. */
const IMPORTS: [Year, number, number][] = [
	[1843, 106_000, 1.9],
	[1844, 157_000, 2.4],
	[1845, 269_000, 4.1],
	[1846, 234_000, 3.6],
	[1847, 185_000, 2.6]
];
/**
 * Baillaud's table (p. 30) of the cloth brought into the French Sudan: the pieces and the francs of the French,
 * Indian, English, and Belgian and Dutch makes together, and the lowest and highest make. His columns add up to
 * his totals, but for 1896 he has 555,329 francs for the French make. The colony's notice of 1900 (p. 93) has
 * 455,329, which is 7 francs for each of its 65,047 pieces, so that is used.
 */
const SUDAN: [Year, number, number, [number, number]][] = [
	[1896, 307_882, 2_238_883, [1_010_785 / 144_395, 669_512 / 83_689]],
	[1897, 210_325, 1_341_951, [299_411 / 49_934, 697_989 / 107_383]],
	[1898, 264_364, 1_691_907, [938_064 / 159_344, 512_615 / 68_322]]
];
export const GUINEE: Point[] = [
	{
		years: [1824, 1825],
		...francs(Math.sqrt(10 * 32), [10, 32]),
		tier: 'E',
		source: 'caillie-1830',
		how: 'Between 10 francs a piece, the least for a thin, coarse kind, and 32 for good cloth counted by the cubit in a camp of the Brakna (derived: ten cubits for 10 francs, and 32 cubits to the piece). René Caillié was there in 1824–25.',
		cites: [
			CAILLIE(182, 'Cette étoffe se vend au Sénégal de 10 à 15 francs la pièce de quatorze aunes'),
			CAILLIE(87, 'dix coudées de guinée, ce qui représente une valeur de dix francs'),
			OUALO('la pièce contient 32 coudées')
		]
	},
	{
		years: [1842, 1842],
		...francs(15),
		tier: 'D',
		source: 'pasquier-1987',
		how: '15 francs a piece in Senegal, also the price at which the gum company’s statutes of 1842 took the cloth as capital. Pasquier warns that the prices he has for the cloth are scattered and not all of one kind.',
		cites: [
			PASQUIER(2, 930, [
				'de 15 F. à 12 F. 12',
				'on ne dispose que de sources hétérogènes et discontinues'
			]),
			read(
				'Reybaud, L. (1842). Du monopole de la traite des gommes au Sénégal, p. 10',
				'https://archive.org/details/ldpd_6413680_000',
				'soit en guinées, dont le prix est fixé à 15 francs la pièce'
			)
		]
	},
	...IMPORTS.map(([year, pieces, millions]): Point => ({
		years: [year, year],
		...francs((millions * 1e6) / pieces, [
			((millions - 0.05) * 1e6) / pieces,
			((millions + 0.05) * 1e6) / pieces
		]),
		tier: 'D',
		source: 'pasquier-1987',
		how: `${pieces.toLocaleString('en-GB')} pieces brought into Senegal, valued at ${millions} million francs in the colony’s statistics: about ${((millions * 1e6) / pieces).toFixed(1)} francs each (derived; the total is rounded).`,
		cites: [
			PASQUIER(1, 191, [
				'Importation de guinées au Sénégal',
				`${pieces / 1000}.000`,
				String(millions).replace('.', ',')
			])
		]
	})),
	{
		years: [1848, 1848],
		...francs(13),
		tier: 'D',
		source: 'pasquier-1987',
		how: '13 francs a piece, the customs’ valuation. The colony’s statistics come to 13.3 (90,000 pieces for 1.2 million francs, derived).',
		cites: [PASQUIER(5, 2034, 'En 1848, elle a été fixée à 13 F')]
	},
	{
		years: [1849, 1849],
		...francs(12.12, [2e6 / 170_000, 13.5]),
		tier: 'D',
		source: 'pasquier-1987',
		how: '12.12 francs a piece. River traders said that they had bought it at 13.50, to be paid for in gum at the season’s end; the colony’s statistics come to 11.8 (derived).',
		cites: [PASQUIER(2, 930, 'de 15 F. à 12 F. 12'), PASQUIER(2, 916, 'la pièce de guinée 13 F 50')]
	},
	{
		years: [1850, 1850],
		...francs(16.5, [15, 18]),
		tier: 'D',
		source: 'hecquard-1853',
		how: '15 to 18 francs a piece at the French posts on the upper Senegal; the middle is used. In the Gambia it was priced at 35. Hyacinthe Hecquard wrote this of November 1850.',
		cites: [
			read(
				'Hecquard, H. (1853). Voyage sur la côte et dans l’intérieur de l’Afrique occidentale, p. 180',
				'https://archive.org/details/bub_gb_R6YTAAAAYAAJ',
				'où la guinée ne coûte que dix-huit francs et descend même souvent jusqu’à quinze'
			)
		]
	},
	{
		years: [1851, 1852],
		...francs(732_109 / 52_463),
		tier: 'D',
		source: 'pasquier-1987',
		how: '52,463 pieces sent to Bakel, up the river, for the season of 1851–52, valued at 732,109 francs: 13.95 each (derived).',
		cites: [
			PASQUIER(1, 268, [
				'Il en a été expédié 52.463 pièces pour la campagne 1851-1852',
				'Il a alors été expédié à Bakel pour 732.109 F. de guinées'
			])
		]
	},
	{
		years: [1855, 1855],
		...francs(13, [9, 15]),
		tier: 'D',
		source: 'carrere-holle-1855',
		how: '12 to 14 francs a piece by its quality, by Frédéric Carrère and Paul Holle; the middle is used. The customs valued it at 9. Pasquier thinks such valuations too low, and would put the cloth at 14 to 15.',
		cites: [
			read(
				'Carrère, F. and Holle, P. (1855). De la Sénégambie française, p. 74',
				'https://archive.org/details/delasngambie00carr',
				'le prix d’une pièce varie, selon la qualité, entre 12 et 14 francs'
			),
			PASQUIER(5, 2034, [
				'elle baisse régulièrement ensuite pour atteindre 9 F en 1855',
				'devrait se situer entre 14 et 15 F'
			])
		]
	},
	{
		years: [1863, 1863],
		...francs(1065 / 60, [12, 27.75]),
		tier: 'D',
		source: 'mage-1868',
		how: 'Eugène Mage bought 60 pieces for his journey for 1,065 francs: 17.75 each (derived). His account prints the price as 27.75, which would come to 1,665. He elsewhere puts four cubits at 2.25, or 18 for a piece of 32 (derived). A notice of that November has 12 at Saint-Louis and 15 in the Walo.',
		cites: [
			doc('mage-1868', 'Achat de soixante pièces de guinée'),
			OUALO([
				'la pièce contient 32 coudées',
				'Elle vaut, à Saint-Louis, 12 fr.; dans le pays on la vend 15 fr.'
			])
		]
	},
	{
		years: [1864, 1864],
		...francs(22.5),
		tier: 'D',
		source: 'mage-1868',
		how: 'Mage was asked 40 pieces for a horse at Madiga, beyond the upper Senegal, and puts them at more than 900 francs: at least 22.50 each (derived), so far from the coast.',
		cites: [doc('mage-1868', '40 pièces de guinée (plus de 900 francs)')]
	},
	{
		years: [1881, 1881],
		...francs(10, [10, 20.62]),
		tier: 'D',
		source: 'masaki-2025',
		how: 'About 10 francs a piece at Saint-Louis. At Médine, up the river, the army paid 19.52 to 20.62 in 1881.',
		cites: [
			MASAKI(66, [
				'Since guinée was sold in Saint Louis for approximately 10 francs',
				'a piece of guinée was procured for 19.52–20.62 francs'
			])
		]
	},
	{
		years: [1884, 1884],
		...francs(0.8 * PIECE),
		tier: 'D',
		source: 'masaki-2025',
		how: 'The army’s tariff of 1884 for paying in cloth: 0.80 francs a metre, or 12 for a piece of about 15 metres (derived).',
		cites: [MASAKI(67, 'was set at 0.80 francs per meter'), METRES]
	},
	{
		years: [1887, 1888],
		...francs(0.66 * PIECE, [7, 1.3 * PIECE]),
		tier: 'D',
		source: 'masaki-2025',
		how: 'The army’s tariff in 1887–88: 0.66 francs a metre between Bakel and Diamou, or 9.90 for a piece of about 15 metres (derived). At Bamako it was 1.30 a metre, or 19.50. Étienne Péroz, writing of the campaigns of the 1880s, has about 7 in trade at Saint-Louis.',
		cites: [
			MASAKI(68, [
				'was reduced to 0.66 francs for the areas between Bakel and Diamou',
				'increased to 1.3 francs in Bamako'
			]),
			METRES,
			read(
				'Péroz, É. (1896). Au Soudan français, 4th ed., p. 457',
				'https://archive.org/details/ausoudanfranaiss00proz',
				'Une pièce de guinée vaut 7 francs environ dans le commerce, à Saint-Louis'
			)
		]
	},
	{
		years: [1891, 1891],
		...francs(7, [6, 8]),
		tier: 'D',
		source: 'desire-vuillemin-1962',
		how: '6 to 8 francs a piece on the river in 1891, by Geneviève Désiré-Vuillemin from the archives at Saint-Louis; the middle is used.',
		cites: [
			read(
				'Désiré-Vuillemin, G. (1962). Essai sur le gommier et le commerce de la gomme dans les escales du Sénégal, p. 40',
				'https://archive.org/details/IA41555608_0004',
				'une pièce de guinée valant de 6 à 8 frs'
			)
		]
	},
	{
		years: [1893, 1893],
		...francs(7.5, [7, 7.5]),
		tier: 'D',
		source: 'masaki-2025',
		how: 'What a piece of European make counted for in taxes: 7.50 francs in Matam district and 7.00 in Podor, by an order of 27 November 1893. The market price often differed.',
		cites: [MASAKI(77, ['Conversion Rates of Guinée Cloth Used as a Means of Tax Payment', '7.50'])]
	},
	{
		years: [1895, 1895],
		...francs(7.5),
		tier: 'D',
		source: 'masaki-2025',
		how: 'What a piece of European make counted for in taxes in Matam and Podor districts: 7.50 francs, by an order of 24 February 1895. The market price often differed. The 237,352 pieces sent on to the French Sudan that year were valued at 7.14 each (derived).',
		cites: [
			MASAKI(77, ['Conversion Rates of Guinée Cloth Used as a Means of Tax Payment', '7.50']),
			BAILLAUD(30, [
				'90,230p',
				'631,613',
				'59,357',
				'415,502',
				'54,267',
				'379,869',
				'33,498',
				'267,980'
			])
		]
	},
	...SUDAN.map(([year, pieces, total, range]): Point => ({
		years: [year, year],
		...francs(total / pieces, range),
		tier: 'D',
		source: 'baillaud-1902',
		how: `${pieces.toLocaleString('en-GB')} pieces brought into the French Sudan, valued at ${total.toLocaleString('en-GB')} francs: ${(total / pieces).toFixed(2)} each (derived), from ${range[0].toFixed(2)} to ${range[1].toFixed(2)} by where they were made.`,
		cites: [
			BAILLAUD(30, ['IMPORTATIONS', 'Guinée de France', String(year)]),
			...(year === 1896 ? [NOTICE_1900(93, '455,329')] : [])
		]
	})),
	{
		years: [1899, 1900],
		...francs(7.25, [6, 8.5]),
		tier: 'D',
		source: 'senegal-soudan-1900',
		how: 'At Kayes, 6 to 6.50 francs a piece for the Indian make and 7.50 to 8.50 for the Belgian and Dutch; the middle is used. At Nioro it was 7.50 on average early in 1899, and at Banamba about 10.',
		cites: [
			NOTICE_1900(94, ['6 à 6,50 la pièce de 15 mètres', '7,50 à 8,50']),
			BAILLAUD(43, 'A Nioro, la pièce de guinée vaut en moyenne 7 fr. 50')
		]
	}
];
