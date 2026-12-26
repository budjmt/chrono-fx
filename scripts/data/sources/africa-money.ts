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
export const GUINEE: Point[] = [
	{
		years: [1842, 1842],
		...francs(15),
		tier: 'D',
		source: 'pasquier-1987',
		how: '15 francs a piece in Senegal. Pasquier warns that the prices he has for the cloth are scattered and not all of one kind.',
		cites: [
			PASQUIER(2, 930, [
				'de 15 F. à 12 F. 12',
				'on ne dispose que de sources hétérogènes et discontinues'
			])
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
		...francs(9, [9, 15]),
		tier: 'E',
		source: 'pasquier-1987',
		how: '9 francs a piece, the customs’ valuation. Pasquier thinks such valuations too low, and would put the cloth at 14 to 15 francs.',
		cites: [
			PASQUIER(5, 2034, [
				'elle baisse régulièrement ensuite pour atteindre 9 F en 1855',
				'devrait se situer entre 14 et 15 F'
			])
		]
	},
	{
		years: [1863, 1863],
		...francs(1065 / 60, [1065 / 60, 27.75]),
		tier: 'D',
		source: 'mage-1868',
		how: 'Eugène Mage bought 60 pieces for his journey for 1,065 francs: 17.75 each (derived). His account prints the price as 27.75, which would come to 1,665.',
		cites: [doc('mage-1868', 'Achat de soixante pièces de guinée')]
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
		...francs(0.66 * PIECE, [0.66 * PIECE, 1.3 * PIECE]),
		tier: 'D',
		source: 'masaki-2025',
		how: 'The army’s tariff in 1887–88: 0.66 francs a metre between Bakel and Diamou, or 9.90 for a piece of about 15 metres (derived). At Bamako it was 1.30 a metre, or 19.50.',
		cites: [
			MASAKI(68, [
				'was reduced to 0.66 francs for the areas between Bakel and Diamou',
				'increased to 1.3 francs in Bamako'
			]),
			METRES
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
		how: 'What a piece of European make counted for in taxes in Matam and Podor districts: 7.50 francs, by an order of 24 February 1895. The market price often differed.',
		cites: [MASAKI(77, ['Conversion Rates of Guinée Cloth Used as a Means of Tax Payment', '7.50'])]
	}
];
