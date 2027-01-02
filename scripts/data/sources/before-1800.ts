/**
 * Currencies from before 1800 that the catalogue lacked. Six of R-137 (2026-12-20), whose fineness was
 * found later, are near the end: see docs/research/investigations/R-137-older-fineness/REPORT.md.
 *
 * Four of R-138 (2026-12-20) come last: docs/research/investigations/R-138-pre-1800-second/REPORT.md.
 *
 * Eight currencies from before 1800 that the catalogue lacked (R-130, 2026-12-19): the Yuan
 * dynasty's paper money, the Reichsthaler, the Lübeck mark, the lion dollar, the Prague groschen,
 * the Teutonic Order's Prussian mark, the Almoravid dinar and the Vijayanagara pagoda. Each is
 * valued by the fine metal it held, or fetched. The reasons for every figure and gap are in
 * docs/research/investigations/R-130-before-1800-currencies/REPORT.md.
 */
import type { Currency, Region, Year } from '../../../src/lib/domain/types.js';
import { book, doc, read, wiki, type Citation } from '../cite.js';
import type { Standard } from './ancient.js';

/** The Cologne mark of fine silver. */
const MARK = 233.856;

// ── Yuan paper money ──

const PENG = (page: number, quote: string | string[]) => book('peng-1994', page, quote);
const VON_GLAHN = (page: number, quote: string | string[]) => book('von-glahn-1996', page, quote);

/** "one ounce was 37.3 grams" under the Yuan. */
const LIANG = 37.3;
const YUAN_LIANG = PENG(517, 'one ounce was 37.3 grams');
const YUAN_STEPS = PENG(523, [
	'If, prior to zhiyuan 16 [1279], 1 ounce of silver was priced at 2 strings of Zhongtong Certificates, then thereafter it was priced at 5 strings. Beginning in zhiyuan 24, it was priced at 10 strings.'
]);
const YUAN_LATER = PENG(523, [
	'the official price would have been 25 strings. The following year',
	'also changed to 20 strings per ounce. In tianli 3, it was 30 strings.'
]);
const YUAN = 'peng-1994-yuan';

/**
 * A guan of Zhongtong notes by the silver it was priced at, in guan to the liang. Peng's figures
 * for 1303 rest on a rule ("1 string every three years"), and are left out.
 */
export const YUAN_PAPER_STANDARDS: Standard[] = [
	{
		years: [1260, 1278],
		grams: LIANG / 2,
		tier: 'C',
		how: 'Two guan of Zhongtong notes to the liang of silver, the price at their first issue: 37.3 g / 2 = 18.65 g. The government paid out silver for them at first.',
		cites: [
			VON_GLAHN(61, [
				'Two guan of paper money was deemed equivalent to one liang of silver, while fifteen guan of notes was equivalent to one liang of gold.',
				'there was little fluctuation in the value of notes'
			]),
			YUAN_STEPS,
			YUAN_LIANG
		],
		source: YUAN
	},
	{
		years: [1279, 1286],
		grams: LIANG / 5,
		tier: 'D',
		how: 'Five guan to the liang of silver, after the issues that paid for the conquest of the south: 7.46 g. One scholar’s reading of the prices.',
		cites: [YUAN_STEPS],
		source: YUAN
	},
	{
		years: [1287, 1302],
		grams: LIANG / 10,
		tier: 'C',
		how: 'Ten guan to the liang of silver: 3.73 g. The new Zhiyuan note of 1287 was worth five of the old, and two guan of it a liang of silver.',
		cites: [
			VON_GLAHN(63, [
				'the Yuan finally was forced to devalue the Zhongtong chao by 80 percent.',
				'which was pegged at the original value of the Zhongtong chao (two guan = one liang silver)'
			]),
			YUAN_STEPS
		],
		source: YUAN
	},
	{
		years: [1309, 1311],
		grams: LIANG / 25,
		tier: 'D',
		how: 'Twenty-five guan to the liang of silver, the official price of the Zhida notes, soon given up: 1.49 g.',
		cites: [VON_GLAHN(66, 'silver and twenty-five guan of Zhongtong chao'), YUAN_LATER],
		source: YUAN
	},
	{
		years: [1312, 1312],
		grams: LIANG / 20,
		tier: 'D',
		how: 'Twenty guan to the liang of silver, once the Zhida notes were abolished: 1.87 g.',
		cites: [YUAN_LATER],
		source: YUAN
	},
	{
		years: [1330, 1330],
		grams: LIANG / 30,
		tier: 'D',
		how: 'Thirty guan to the liang of silver: 1.24 g.',
		cites: [YUAN_LATER],
		source: YUAN
	},
	{
		years: [1346, 1346],
		grams: LIANG / 30,
		tier: 'D',
		how: 'Silver had risen fifteenfold from its first price of 2 guan, so 30 guan to the liang (derived): 1.24 g. Nothing after 1346: the last notes, of 1350, were widely refused.',
		cites: [
			PENG(
				523,
				'Over some 80 years, the price of gold rose twenty fold, and silver rose fifteen fold.'
			)
		],
		source: YUAN
	}
];

// ── The Reichsthaler ──

const SHAW = (page: number, quote: string | string[]) => book('shaw-1895', page, quote);
const SHAW_COINS = 'shaw-1895-coins';
/** Shaw's tables are turned on their page and have no usable text: read by eye from the page image. */
const shawTable = (page: string, quote: string | string[]) =>
	read(
		`Shaw, W. A. (1895). The history of currency, 1252 to 1894. Wilsons & Milne, ${page}`,
		'https://archive.org/details/cu31924032520243',
		quote
	);

/** 14 loth 4 grän of 16 loth, eight to the mark: exactly nine to the mark of fine silver. */
const REICHSTHALER_1566 = ((MARK / 8) * (14 + 4 / 18)) / 16;
/** 9 thalers 2 groschen to the mark of fine silver. */
const REICHSTHALER_1622 = MARK / (9 + 2 / 24);
export const REICHSTHALER_STANDARDS: Standard[] = [
	{
		years: [1566, 1621],
		grams: REICHSTHALER_1566,
		tier: 'B',
		how: 'The imperial diet at Augsburg: eight to the Cologne mark at 14 loth 4 grän of 16 loth, so 233.856 / 8 × 14.222 / 16 = 25.98 g of fine silver (derived). This is the coin, the Reichsthaler specie; the thaler of account in small money was worth less.',
		cites: [
			SHAW(
				367,
				'again authorised the issue of the thaler (8 to the mark, 14 loth 4 grs. fine, so that the fine mark = 10 florins 12 kreutzers)'
			)
		],
		source: SHAW_COINS
	},
	{
		years: [1622, 1750],
		grams: REICHSTHALER_1622,
		tier: 'C',
		how: 'From 1622, 9 thalers 2 groschen to the mark of fine silver. At 24 groschen to the thaler (the app’s reading of “grs.”), 25.75 g (derived). The coin only: the thaler of account in small money was worth less.',
		cites: [SHAW(386, 'Altered in 1622, so that 9 thalers 2 grs.')],
		source: SHAW_COINS
	}
];

// ── The Lübeck mark ──

/** LSE's data sheets on late medieval money: spreadsheets, read by hand. */
const lse = (coin: string, file: string) =>
	read(
		`Boerner, L., & Volckart, O. Late medieval financial markets: ${coin} (data sheet). London School of Economics`,
		`https://www.lse.ac.uk/Economic-History/Assets/Documents/Late-Medieval/${file}`,
		'calculated on the basis of the silver content of the largest silver coin actually minted'
	);
const LSE = 'lse-late-medieval';
const LSE_LUBECK = lse('The Mark of Luebeck', 'markofluebeck.xls');
const LSE_PRUSSIA = lse('The Mark of Prussia', 'markofprussia.xls');

const SHAW_LUBECK = SHAW(384, 'The mark of fine silver coined into');
/** Marks, schillings and pfennigs struck from the mark of fine silver (Shaw, p. 384). */
const lubeckEarly = (year: Year, m: number, s: number, d: number): Standard => {
	const grams = MARK / (m + s / 16 + d / 192);
	return {
		years: [year, year],
		grams,
		tier: 'D',
		how: `${m} marks ${s} schillings ${d} pfennigs struck from the mark of fine silver, taken as 233.856 g: ${grams.toFixed(1)} g (derived). Lübeck took the Cologne mark as its weight only in 1433, so the weight is uncertain.`,
		cites: [SHAW_LUBECK],
		source: SHAW_COINS
	};
};
const quoted =
	(cite: ReturnType<typeof read>, what: string) =>
	([year, grams]: [Year, number]): Standard => ({
		years: [year, year],
		grams,
		tier: 'C',
		how: `${what}: ${grams} g of silver to the mark in ${year}.`,
		cites: [cite],
		source: LSE
	});
/** The thaler at Hamburg in schillings, each year the mean of the months quoted (Shaw, p. 104). */
const HAMBURG_THALER = SHAW(104, 'At Hamburg the thaler, which had gradually risen');
const thalerAt = ([from, to, schillings, quotes]: [Year, Year, number, string]): Standard => {
	const thaler = from < 1622 ? REICHSTHALER_1566 : REICHSTHALER_1622;
	const grams = (thaler * 16) / schillings;
	return {
		years: [from, to],
		grams,
		tier: 'D',
		how: `The thaler passed at Hamburg at ${quotes}. At the Reichsthaler’s ${thaler.toFixed(2)} g of fine silver, ${grams.toFixed(2)} g to the mark of 16 schillings (derived). Hamburg’s mark is taken for Lübeck’s: the two kept one standard.`,
		cites: [HAMBURG_THALER],
		source: SHAW_COINS
	};
};
/** 34 marks to the mark of fine silver: the "Lübeck standard". */
const LUBECK_34 = SHAW(385, [
	'the State adopted in 1725 the so-called Lübeck standard (1 mark fine = 34 marks), as the Hamburger courant.',
	'This standard had existed in Holstein from 1693.'
]);

/**
 * LSE's figures for 1543 and 1551 are left out: they follow a mark coin that the thaler's rate and
 * gold's both show above the mark's value. 1609–1622 and 1667–1724 are Hamburg's, whose mark was the same.
 */
export const LUBECK_MARK_STANDARDS: Standard[] = [
	lubeckEarly(1226, 2, 2, 0),
	lubeckEarly(1255, 2, 9, 5),
	lubeckEarly(1293, 2, 9, 8),
	lubeckEarly(1305, 2, 15, 5),
	lubeckEarly(1325, 3, 0, 9),
	...(
		[
			[1350, 64.563],
			[1379, 53.821],
			[1384, 53.216],
			[1392, 49.239],
			[1398, 47.262],
			[1403, 45.681],
			[1406, 42.959],
			[1410, 42.1],
			[1411, 40.481],
			[1423, 33.413],
			[1424, 31.324],
			[1432, 25.423],
			[1433, 24.62],
			[1439, 23.866],
			[1441, 24.112],
			[1461, 20.048],
			[1467, 22.523],
			[1469, 20.338],
			[1496, 21.246],
			[1501, 19.067],
			[1506, 18.272],
			[1512, 16.305],
			[1515, 17.663]
		] as [Year, number][]
	).map(quoted(LSE_LUBECK, 'The silver in Lübeck’s largest coin of the year')),
	{
		years: [1539, 1562],
		grams: (REICHSTHALER_1566 * 16) / 31,
		tier: 'D',
		how: 'The thaler passed at 31 schillings (0.5161 thaler to the mark). At the Reichsthaler’s 25.98 g, 13.41 g to the mark (derived). The mark coins of the time held more silver than that, so their own weight is not used.',
		cites: [LSE_LUBECK],
		source: LSE
	},
	...(
		[
			[1609, 1609, 36, '36 schillings in October 1609, after 33 earlier in the year'],
			[1610, 1613, 37, '37 schillings in 1610–13'],
			[1614, 1614, 37.5, '37½ schillings in December 1614'],
			[1615, 1615, 38.75, '38¾ schillings in August 1615'],
			[1616, 1616, 40.5, '40 and 41 schillings in 1616, 40½ on average'],
			[1617, 1617, 41.25, '40½ to 42 schillings in 1617, 41¼ on average'],
			[1618, 1618, 129.5 / 3, '42½ to 44 schillings in 1618, 43.17 on average'],
			[1619, 1619, 47.25, '46½ and 48 schillings in 1619, 47¼ on average'],
			[1620, 1620, 52, '52 schillings in August 1620'],
			[1621, 1621, 161.5 / 3, '53 to 54½ schillings in 1621, 53.83 on average'],
			[1622, 1622, 48, '48 schillings (3 marks) in May 1622']
		] as [Year, Year, number, string][]
	).map(thalerAt),
	{
		years: [1667, 1689],
		grams: MARK / 31.5,
		tier: 'D',
		how: 'Hamburg joined the Zinna standard in 1667: 31 marks 8 schillings to the mark of fine silver, 7.42 g (derived). Hamburg’s mark is taken for Lübeck’s.',
		cites: [SHAW(385, 'marks 8 schillingen, Hamburger courant')],
		source: SHAW_COINS
	},
	{
		years: [1690, 1724],
		grams: MARK / 32.25,
		low: MARK / 34.5,
		high: MARK / 30,
		tier: 'D',
		how: 'Hamburg’s standard wandered between 30 marks and 34 marks 8 schillings to the mark of fine silver, 7.80 to 6.78 g. The middle, 32¼ marks, gives 7.25 g (derived). Hamburg’s mark is taken for Lübeck’s.',
		cites: [SHAW(385, 'from 30 marks to 34 marks 8 schillingen per mark fine of silver')],
		source: SHAW_COINS
	},
	{
		years: [1725, 1875],
		grams: MARK / 34,
		tier: 'C',
		how: 'Thirty-four marks courant to the mark of fine silver: 6.88 g (derived). By 1850 Prussian thalers at 2½ marks were the coin in use, about 35 marks to the mark of silver.',
		cites: [LUBECK_34],
		source: SHAW_COINS
	}
];

// ── The lion dollar ──

const jaarboek = (year: number, vol: number, page: number, file: string, quote: string[]) =>
	read(
		`Jaarboek voor Munt- en Penningkunde, ${vol} (${year}), p. ${page}`,
		`https://jaarboekvoormuntenpenningkunde.nl/jaarboek/${file}.pdf`,
		quote
	);
export const LION_DOLLAR_STANDARDS: Standard[] = [
	{
		years: [1575, 1605],
		grams: 27.68 * 0.75,
		tier: 'C',
		how: '27.68 g at 0.750 fine: 20.76 g of silver (derived).',
		cites: [
			jaarboek(1962, 49, 42, '1962/1962c', ['Leeuwendaalders gehalte 0.750 gewicht 27,68 g']),
			jaarboek(2002, 89, 55, '2002/2002c', [
				'The leeuwendaalder was minted for the first time in the province of Holland in 1575.',
				'Mint regulations set the Standard weight of the leeuwendaalder at 27,68 g'
			])
		],
		source: 'jmp-leeuwendaalder'
	},
	{
		years: [1606, 1713],
		grams: (428 * 246.0839) / 5120,
		tier: 'B',
		how: 'The Dutch mint ordinances of 1606 to 1638: 428.0 azen of fine silver, at 5,120 azen to the Dutch mark of 246.0839 g, 20.57 g (derived).',
		cites: [shawTable('pp. 356–357', ['Leeuwendaalder', '428.0'])],
		source: SHAW_COINS
	}
];

// ── The Prague groschen ──

const GROSCHEN_CHART = read(
	'Wikimedia Commons, “Prague groschen silver content.png”, a chart after Z. Żabiński (1981), Systemy pieniężne na ziemiach polskich, p. 43',
	'https://commons.wikimedia.org/wiki/File:Prague_groschen_silver_content.png',
	'Prague groschen silver content'
);
const POSVAR = (page: number, quote: string | string[]) => book('posvar-1981', page, quote);
const GROSCHEN_1469 = POSVAR(35, ['cca 2.7g a jakosti 620/1000 se rovnal', '(cca 1.77g)']);
const charted = ([from, to, grams]: [Year, Year, number]): Standard => ({
	years: [from, to],
	grams,
	tier: 'D',
	how: `${grams} g of fine silver, read off a chart to about 0.03 g; the handbook behind it was not seen. Weights of surviving coins agree to within 8%.`,
	cites: [GROSCHEN_CHART],
	source: 'zabinski-groschen'
});
/**
 * Read off a chart to about 0.03 g, with Pošvář's figures from the mint laws beside it. The museum at
 * Prague's weights for the first coins and for Wenceslas IV's, and Shaw's for 1296, agree to 1–8%.
 * Nothing for 1427–1468, when few or no groschen were struck, or from 1527.
 */
export const PRAGUE_GROSCHEN_STANDARDS: Standard[] = [
	...(
		[
			[1300, 1305, 3.66],
			[1311, 1327, 3.39],
			[1328, 1340, 3.23],
			[1341, 1345, 3.08],
			[1346, 1360, 2.95],
			[1361, 1377, 3.29],
			[1380, 1383, 2.13]
		] as [Year, Year, number][]
	).map(charted),
	{
		years: [1384, 1407],
		grams: 1.76,
		tier: 'C',
		how: '1.76 g of fine silver, read off a chart to about 0.03 g. Pošvář gives about 1.77 g for the groschen of Wenceslas IV.',
		cites: [GROSCHEN_CHART, GROSCHEN_1469],
		source: 'zabinski-groschen'
	},
	charted([1408, 1419, 1.6]),
	{
		years: [1424, 1426],
		grams: 1.6 * 0.94,
		tier: 'D',
		how: 'In the Hussite wars the citizens of Prague ran the mint at Kutná Hora and struck coin about 6% worse than before: 0.94 of 1.60 g, 1.50 g (derived). From 1427 others ran it, and the coin was poor. Nothing is sourced until the ordinance of 1469.',
		cites: [POSVAR(32, 'asi o 6 procent')],
		source: 'posvar-1981'
	},
	{
		years: [1469, 1470],
		grams: 1.67,
		tier: 'C',
		how: 'King George’s ordinance of 5 June 1469: a new groschen of about 2.7 g at 620/1000, about 1.67 g of fine silver.',
		cites: [GROSCHEN_1469],
		source: 'posvar-1981'
	},
	charted([1471, 1482, 1.68]),
	{
		years: [1483, 1484],
		grams: (1.26 * 8) / 7,
		tier: 'D',
		how: 'The mint’s registers have the groschen at 8 loth of 16 in 1483 and 7 loth in 1485. Eight sevenths of the 1.26 g from 1485 is 1.44 g (derived), if the weight stayed the same.',
		cites: [POSVAR(36, '500/1000')],
		source: 'posvar-1981'
	},
	charted([1485, 1526, 1.26])
];

// ── The Prussian mark ──

export const PRUSSIAN_MARK_STANDARDS: Standard[] = (
	[
		[1374, 86.074],
		[1380, 74.232],
		[1382, 78.191],
		[1398, 69.541],
		[1404, 76.353],
		[1408, 69.986],
		[1409, 66.387],
		[1411, 38.941],
		[1414, 18.146],
		[1416, 55.144],
		[1442, 48.931],
		[1450, 30.971],
		[1454, 21.295],
		[1467, 19.866],
		[1477, 16.171],
		[1489, 19.795],
		[1502, 19.003],
		[1513, 14.506],
		[1515, 14.053],
		[1519, 13.882],
		[1520, 9.066],
		[1528, 15.444]
	] as [Year, number][]
).map(
	quoted(
		LSE_PRUSSIA,
		'The silver in Prussia’s largest coin of the year. From 1416 a good and a light mark ran side by side, two light to one good in 1418; by Foltz’s weights for the schilling, the figures follow the good mark in 1416 and the light one from 1450 (derived)'
	)
);

// ── The Almoravid dinar ──

const ALMORAVID = doc('scirep-almoravid-2024', [
	'mass of the coin is 4.078 ± 0.020 g',
	'(90.4 ± 2.5% w/w, mean and standard deviation)'
]);
const MORABITINO = book(
	'locatelli-2025',
	33,
	'The Almoravid dinars, or morabitinos, were made of 22'
);
export const ALMORAVID_STANDARDS: Standard[] = [
	{
		years: [1058, 1147],
		grams: 4.078 * 0.904,
		low: 4.078 * 0.879,
		high: 4.078 * 0.929,
		tier: 'C',
		how: 'The mean of 58 coins weighed, 4.078 g, at the mean of 57 analysed, 90.4% gold: 3.69 g (derived). The coins span part of the period; earlier analyses found 92 to 94%. Locatelli gives 22 carats and a theoretical 4.10 g, 3.76 g of gold, with surviving coins lighter. One standard is assumed throughout.',
		cites: [ALMORAVID, MORABITINO],
		source: 'scirep-almoravid-2024'
	}
];

// ── The Vijayanagara pagoda ──

const GRAIN = 0.06479891;
export const VIJAYANAGARA_STANDARDS: Standard[] = [
	{
		years: [1510, 1565],
		grams: 52.8 * 0.84375 * GRAIN,
		tier: 'C',
		how: 'Goa’s gold S. Thomé, struck to equal the pagoda: 52.8 grains troy at 20¼ carats, 2.89 g of gold (derived). Kept to 1510–1565, from the Portuguese at Goa to the empire’s defeat at Talikota, after which its vassals struck pagodas of varying fineness.',
		cites: [
			book('codrington-1924', 92, [
				'it was to represent this that the S. Thomé was struck',
				'Its weight was that of the pagoda'
			]),
			book('codrington-1924', 93, ['84·375 touch', '52·8 grains'])
		],
		source: 'codrington-1924-pagoda'
	}
];

// ── R-137: staters, shekel, dinar, bezant and tremissis ──

const HILL = book('hill-1899', 13, [
	'The staters of Aegina average ·960 fine',
	'those of Corinth ·961 to ·936.'
]);
const HILL_STATERS = 'hill-1899-staters';

/** Head has no staters from 456 BCE, when Athens took the island, and no coins at all from 431 to 404. */
export const AEGINA_STANDARDS: Standard[] = [
	{
		years: [-579, -430],
		grams: 194 * GRAIN * 0.96,
		tier: 'C',
		how: '194 grains troy (12.57 g) at 0.960 fine, an average of analyses published in 1899: 12.07 g of silver (derived).',
		cites: [doc('head-1911-aegina', 'Stater, 194 grs. Drachm, 97 grs.'), HILL],
		source: HILL_STATERS
	},
	{
		// R-207. No staters were struck while Athens held the island, so 430–405 BCE stays empty.
		years: [-403, -319],
		grams: 194 * GRAIN * 0.96,
		low: 12.09 * 0.96,
		high: 194 * GRAIN * 0.96,
		tier: 'D',
		how: 'The staters struck after the Aeginetans came home in 404 BCE, at the same full weight and fineness as the old ones: 12.07 g of silver (derived). The fineness is an average without dates, and no analysis of these later coins was found. Two of 375–350 BCE weigh 12.09 and 12.24 g, and the lighter gives the low end.',
		cites: [
			doc('head-1911-aegina', [
				'Stater, 194 grs. Drachm, 97 grs.',
				'they seem to have begun again to strike money'
			]),
			read(
				'Milbank, S. R. (1925). The Coinage of Aegina. Numismatic Notes and Monographs 24. New York: American Numismatic Society, pp. 49 and 64',
				'https://archive.org/details/gri_33125008855955',
				'by 320 B.C. or a little later, the Aeginetans ceased from coining silver.'
			),
			HILL
		],
		source: HILL_STATERS
	}
];

/** Hill gives a range without dates, so its middle stands for the whole period. */
export const CORINTH_STANDARDS: Standard[] = [
	{
		years: [-569, -242],
		grams: (130 * GRAIN * (0.961 + 0.936)) / 2,
		low: 130 * GRAIN * 0.936,
		high: 130 * GRAIN * 0.961,
		tier: 'C',
		how: '130 grains troy (8.42 g) at 0.936 to 0.961 fine, the middle taken for the whole period: 7.99 g of silver (derived).',
		cites: [
			doc('head-1911-corinth', [
				'Thus the Corinthian stater of about 130 grs. would pass as a didrachm side by side with the tetradrachms of Athens'
			]),
			HILL
		],
		source: HILL_STATERS
	}
];

/**
 * The mean of eight dated coins, drilled and measured: 95.5–96.9% silver. An undated ninth (98.8%) is left
 * out. Ajdler's "about 92 %" is set aside. The low figure takes the five weighed coins' mean, 13.60 g.
 */
const TYRE_FINENESS = 0.96;
export const TYRE_STANDARDS: Standard[] = [
	{
		years: [-125, 66],
		grams: 14.17 * TYRE_FINENESS,
		low: 13.6 * TYRE_FINENESS,
		high: 14.17 * 0.969,
		tier: 'C',
		how: '14.17 g on average, at 96.0% silver, the mean of eight coins of 12 BCE – 52 CE, drilled and measured: 13.60 g of silver (derived). The earlier coins were not measured; they are said to be of the same standard.',
		cites: [
			read(
				'Ponting, M., & Butcher, K. (2015). Analysis of Roman Silver coins, Augustus to the reform of Trajan (27 BC – AD 100) [Data set], Provincial sheet, coins A35–A39 and KB22–KB24. Archaeology Data Service',
				'https://doi.org/10.5284/1035238',
				'95.9751781110442'
			),
			book('ajdler-metrology-4', 8, [
				'They had an average weight of 14.17 gr.',
				'with a constant weight, quality and fineness during a period of 191 years.'
			])
		],
		source: 'ponting-butcher-tyre'
	}
];

const LOCATELLI = (page: number, quote: string | string[]) => book('locatelli-2025', page, quote);
const LOCATELLI_DINARS = 'locatelli-2025-dinars';

/** The single dinar or masmudina; the dobla of about 4.6 g is two. */
export const ALMOHAD_STANDARDS: Standard[] = [
	{
		years: [1147, 1269],
		grams: 2.3 * 0.99,
		tier: 'C',
		how: '2.30 g at 99%: 2.277 g of gold (derived). This is the dinar of account and small coin; the large coin, the dobla, was two.',
		cites: [
			LOCATELLI(
				33,
				'weighed only 2.30 g and were made of nearly pure gold (99 per cent), although not quite 24 carats.'
			)
		],
		source: LOCATELLI_DINARS
	}
];

export const CRUSADER_BEZANT_STANDARDS: Standard[] = [
	{
		years: [1190, 1270],
		grams: 3.44 * 0.678,
		tier: 'C',
		how: '3.44 g at 16.27 carats (67.8%): 2.33 g of gold (derived). The bezants of the 12th century were better, but no figure for them is sourced.',
		cites: [
			LOCATELLI(34, 'called Saracen bezants of c. 3.44 g and 16.27 carats (67.8 per cent)'),
			LOCATELLI(
				43,
				'with the same fineness of 16.27 carats (67.8 per cent) up to c. 1270, but that was already the consequence of a twelfth-century decline.'
			)
		],
		source: LOCATELLI_DINARS
	}
];

/** The weight in theory, kept through all the changes of fineness. */
const TREMISSIS_G = 1.516;
const TREMISSIS_WEIGHT = doc('tomasini-1964', [
	'were of 18 carat gold, and that until the reign of Egica (ca. 698) the tremissis was struck with the theoretical weight of 1.516 gms.'
]);
const YOON = (page: number, quote: string | string[]) => book('yoon-2026', page, quote);
const tremissis = (
	years: [Year, Year],
	fineness: [number, number],
	tier: Standard['tier'],
	how: string,
	cites: Standard['cites']
): Standard => {
	const grams = (TREMISSIS_G * (fineness[0] + fineness[1])) / 2;
	return {
		years,
		grams,
		...(fineness[0] < fineness[1]
			? { low: TREMISSIS_G * fineness[0], high: TREMISSIS_G * fineness[1] }
			: {}),
		tier,
		how: `${how} At 1.516 g in theory, ${grams.toFixed(2)} g of gold (derived); single coins vary.`,
		cites: [...cites, TREMISSIS_WEIGHT],
		source: 'yoon-2026-tremissis'
	};
};
/** Between these the gold fell, or was restored, at an unknown pace: the years between are estimates. */
export const TREMISSIS_STANDARDS: Standard[] = [
	tremissis(
		[584, 609],
		[0.75, 0.75],
		'C',
		'Leovigild’s standard of 18 carats, 75% gold, kept for a generation.',
		[
			YOON(
				46,
				'The coinage remained stable for a generation, until the time of Gundemar (r. 610–612)'
			)
		]
	),
	tremissis(
		[636, 641],
		[0.5, 0.5],
		'D',
		'About 50% gold by the 640s, at the low point under Chintila and Tulga.',
		[
			YOON(47, 'Fineness declined to around 50% by the 640s'),
			YOON(
				48,
				'during the reigns of Chintila (r. 636–639), Tulga (r. 639–642), and Egica (r. 687–702)'
			)
		]
	),
	tremissis(
		[649, 672],
		[0.7, 0.75],
		'C',
		'Restored by Chindaswinth to 70–75% gold, and steady under Recceswinth.',
		[
			YOON(47, [
				'when it was restored to around 70% to 75%. After stability under Recceswinth (r. 649–672)'
			])
		]
	),
	tremissis(
		[687, 701],
		[0.3, 0.3],
		'D',
		'About 30% gold on average under Egica, the lowest point.',
		[book('kurt-2019', 189, 'to an average of around 30%')]
	),
	tremissis(
		[710, 710],
		[0.7, 0.7],
		'D',
		'Toledo’s mint was back at about 70% gold at some point in Wittiza’s reign (702–710), placed at its end; other mints are not given.',
		[
			YOON(47, [
				'At some point during the sole reign of Wittiza (r. 702–710), the mint of Toleto (present-day Toledo, in central Spain) returned to a fineness around 70%.'
			])
		]
	)
];

// ── The catalogue ──

// ── R-138: real de vellón, grosz, Piedmontese lira and Roman Egypt's drachma ──

/**
 * The Spanish real of 34 maravedís, outside the years of Hamilton's series (allen-unger.ts): the silver
 * real at first, and from 1737 a twentieth of the dollar. The file's own figure for 1814–1864, 1.19 g,
 * is 3% below the dollar's twentieth.
 */
export const VELLON_STANDARDS: Standard[] = [
	{
		years: [1497, 1500],
		grams: 3.195,
		tier: 'C',
		how: 'The silver real of 1497, worth 34 maravedís: 3.195 g of fine silver. The coin and the unit of account were still one.',
		cites: [wiki('Spanish real', 'fine silver of 3.195 grams) subdivided into 34 maravedíes')],
		source: 'kelly-vellon'
	},
	{
		years: [1801, 1813],
		grams: 24.443 / 20,
		tier: 'C',
		how: 'A twentieth of the Spanish dollar of 24.443 g of silver: 1.222 g (derived).',
		cites: [
			book('kelly-cambist-1821', 316, [
				'twentieth part of the Hard Dollar (Peso Duro)',
				'17 Ochavos, or 34 Maravedis Vellon.'
			])
		],
		source: 'kelly-vellon'
	}
];

const PELC = read(
	'Pelc, J. (1935). Ceny w Krakowie w latach 1369–1600. Lwów (Global Price and Income History Group data file, transcribed by D. Jacks and P. Lindert, sheet “Currencies”)',
	'https://gpih.ucdavis.edu/Datafilelist.htm',
	'Currency ratios in Krakow, 1369-1600'
);
/** Grams of silver in a grosz of account, by run of years, to the złoty's start in 1497. */
const PELC_GROSZ: [Year, Year, number][] = [
	[1369, 1370, 1.479],
	[1371, 1384, 1.7],
	[1385, 1388, 1.625],
	[1389, 1396, 1.433],
	[1397, 1405, 1.386],
	[1406, 1410, 1.385],
	[1411, 1430, 1.136],
	[1431, 1455, 0.943],
	[1456, 1467, 0.991],
	[1468, 1478, 1.032],
	[1479, 1492, 0.834],
	[1493, 1496, 0.754]
];
/** Lighter than the grosz coin of 1367, of which few were struck: the small coin counted as groszy. */
export const KRAKOW_GROSZ_STANDARDS: Standard[] = PELC_GROSZ.map(([from, to, grams]) => ({
	years: [from, to],
	grams,
	tier: 'C',
	how: `The grosz as counted in Kraków held ${grams} g of silver${from === to ? '' : ' in these years'}. The coin of 1367 held more, but few were struck, and the money in use was lighter.`,
	cites: [PELC],
	source: 'gpih-pelc'
}));

const PIEDMONT = (years: [Year, Year], tier: Standard['tier'], more: string): Standard => ({
	years,
	grams: 5.31121,
	tier,
	how: `A sixth of the silver scudo, by the edict of 15 February 1755: 5.311 g of silver. Kelly’s 492 grains to the scudo make 5.314 g (derived).${more}`,
	cites: [
		doc('liganda-itsa', "5'311.21mg AG fine"),
		book('kelly-cambist-1821', 340, 'It therefore contains 492 troy Grains of fine silver')
	],
	source: 'liganda-piedmont'
});
export const PIEDMONTESE_LIRA_STANDARDS: Standard[] = [
	PIEDMONT([1755, 1793], 'B', ''),
	PIEDMONT(
		[1794, 1815],
		'C',
		' The full-weight coin’s silver: base coins of up to 20 soldi were added in the 1790s, and how far they fell below it was not found.'
	)
];

/**
 * Roman Egypt's drachma, a quarter of a denarius: by the rate at which Alexandria's tetradrachm passed,
 * as the user decided (2026-12-20), not by the silver in it. Egypt's wheat and wages are put into
 * silver by the same rate.
 */
export const EGYPT_TETRADRACHM_CITES = [
	book('howgego-2010', 3, 'base silver tetradrachms, equivalent in value to one denarius each'),
	book(
		'butcher-ponting-2005',
		111,
		"present a good case for the Alexandrian tetradrachm's equivalence with the denarius."
	)
];

// ── R-139: the Song huizi and the Ming baochao ──

// ── R-139: the Song huizi and the Ming baochao ──

/** The short string: a guan of huizi was 770 coins, a thousand cash as Song prices were written. */
export const HUIZI_STRING = [
	VON_GLAHN(53, 'Officially valued at the short-string rate of 770 cash'),
	PENG(371, 'since the Song used 770 cash')
];

/**
 * A guan of the huizi then current, in coins at market, by year (R-139). The app's Song cash is
 * written cash, 77 coins to the 100, so a guan is 1,000 × coins / 770 of it.
 */
export const HUIZI_POINTS: {
	years: [Year, Year];
	coins: number;
	low?: number;
	high?: number;
	tier: Standard['tier'];
	how: string;
	cites: Citation[];
}[] = [
	{
		years: [1166, 1172],
		coins: 770,
		tier: 'D',
		how: 'At its face value of a short string, 770 coins: the notes, refused at first, recovered after the government bought them back with coin in 1166 and 1167, and “circulated at very close to their face value” to 1190.',
		cites: [
			VON_GLAHN(51, [
				'failed to circulate at their face value',
				'In 1166 and again in 1167, the government disbursed',
				'circulated at very close to their face value'
			])
		]
	},
	{
		years: [1173, 1173],
		coins: 600,
		tier: 'D',
		how: '600 coins at full count, in 1173.',
		cites: [
			PENG(
				411,
				'In qiandao 9, a 1-string Account Note was only worth 600 cash full of copper coins.'
			)
		]
	},
	{
		years: [1185, 1186],
		coins: 750,
		tier: 'D',
		how: '750 coins at Lin’an (Hangzhou) in 1185; von Glahn has 750 in 1186.',
		cites: [
			PENG(411, ['By chunxi 12, a 1 string Lin’an Account Note was', 'only worth 750 cash.']),
			VON_GLAHN(53, 'the market rate of huizi declined from 750 cash in 1186 to 620 cash in 1195')
		]
	},
	{
		years: [1195, 1195],
		coins: 620,
		tier: 'D',
		how: '620 coins in 1195, though the court ordered 770.',
		cites: [
			PENG(
				411,
				'A 1-string note fell to 620 cash. Though the authorities wanted to maintain the price of 1 string at 770, they were not very successful.'
			),
			VON_GLAHN(53, 'the market rate of huizi declined from 750 cash in 1186 to 620 cash in 1195')
		]
	},
	{
		years: [1210, 1210],
		coins: 350,
		low: 300,
		high: 400,
		tier: 'D',
		how: '300 to 400 coins in 1210, 350 in the middle (derived); von Glahn has 300.',
		cites: [
			PENG(411, 'In jiading 3 (1210), a 1-string Account Note was only worth 300-400 cash.'),
			VON_GLAHN(53, 'and then to 300 cash by 1210.')
		]
	},
	{
		years: [1233, 1233],
		coins: 500,
		tier: 'E',
		how: '500 coins “in some localities”, the year before new notes were issued.',
		cites: [PENG(423, 'a 1 string old Account Note was still worth 500 cash in some localities.')]
	},
	{
		years: [1234, 1234],
		coins: 429,
		tier: 'E',
		how: 'The new notes of 1234 at 429 coins (1.3 old notes of 330 each, Peng’s arithmetic). In the 1230s notes also traded as low as 50: von Glahn does not say which term.',
		cites: [
			PENG(423, [
				'a string of the old was only worth 330 cash',
				'which means that a 1 string new Account Note was only worth 429 cash.'
			]),
			VON_GLAHN(53, 'At their nadir in the 1230s, huizi traded at a mere 50 cash.')
		]
	},
	{
		years: [1264, 1264],
		coins: 257,
		tier: 'E',
		how: 'The 18th term, five of the 17th since 1240, at a third of the new guanzi of 1264, which Peng counts at its face of 770 coins: 257 coins. A reckoning, not a market price.',
		cites: [
			PENG(
				423,
				'5 strings of the 17th term of Account Notes would be the equivalent of 1 string of the 18th term'
			),
			PENG(424, '1 string of this was equated with 3 strings worth of 18th term Account Notes.'),
			PENG(
				425,
				'Communicating Medium was equal to 770 cash, an 18th term Account Note was equal to 257 cash and a 17th term Account Note was worth 51 cash.'
			)
		]
	}
];

/** 1276: fifty of the last Song notes (guanzi) to a guan of Zhongtong notes, three 18th-term huizi to a guanzi. */
export const HUIZI_END_CITES = [
	PENG(424, '1 string of this was equated with 3 strings worth of 18th term Account Notes.'),
	PENG(425, [
		'When the Mongols occupied the south in 1276, they used their zhongtong era notes to redeem the old vouchers.',
		'The exchange price then was 1 string of zhongtong notes for 50 strings of the old vouchers.',
		'they must have been Jia Sidao’s ready cash Communicating Medium.'
	])
];

/** Peng's price table of the Ming notes, read from the page image: its text layer jumbles the columns. */
const PENG_MING_TABLE = (row: string) =>
	read(
		'Peng Xinwei (1994). A Monetary History of China (E. H. Kaplan, Trans.). Center for East Asian Studies, Western Washington University, p. 578, “Great Ming Treasure Certificate Price Table”, read from the page image',
		'https://mabel.wwu.edu/do/ce6ce747-4d23-49a1-9107-247e9cb0d703',
		row
	);
const MING_OUNCE = PENG(597, 'An ounce was 37.3 grams');
const PENG_CASH = PENG(577, 'a price of 1,000 cash per ounce of silver in my calculations');
const PENG_BRACKETS = PENG(
	577,
	'The figures for silver and coins in the following table which are in parentheses are all extrapolations.'
);
const BAOCHAO = 'peng-1994-baochao';

const baochao = (
	years: [Year, Year],
	ounces: number,
	tier: Standard['tier'],
	how: string,
	cites: Citation[],
	range?: [number, number]
): Standard => ({
	years,
	grams: LIANG * ounces,
	...(range ? { low: LIANG * range[0], high: LIANG * range[1] } : {}),
	tier,
	how: `${how} At 37.3 g to the ounce, ${+(LIANG * ounces).toPrecision(4)} g of silver a string (derived).`,
	cites: [...cites, MING_OUNCE],
	source: BAOCHAO
});

/**
 * A string (guan) of Ming notes by the silver it fetched, in Peng's table: the market price where he
 * has one, else the official rate at which the state paid and took them (R-139).
 */
export const BAOCHAO_STANDARDS: Standard[] = [
	baochao([1375, 1385], 1, 'C', 'At issue a string was a thousand cash or an ounce of silver.', [
		PENG(537, [
			'The Ming Dynasty’s paper money was first issued by Emperor Taizu in hongwu 8 (1375).',
			'Each string was equated with 1,000 copper cash or 1 ounce of silver.'
		]),
		PENG_MING_TABLE('hongwu 9 (1376) 1,000 1.0 1,000 1.0 Ming His.')
	]),
	baochao(
		[1386, 1391],
		0.2,
		'C',
		'The official price, a fifth of an ounce, in 1386 and 1391. In 1390 the market in Jiangnan paid 250 cash, a quarter of the face.',
		[
			PENG_MING_TABLE('19 (1386) (200) 0.20 InvLitRemCont'),
			PENG_MING_TABLE('24 (1391) 0.20 MingVerRec'),
			VON_GLAHN(
				72,
				'In 1390, officials reported that in the markets of Jiangnan the one-guan note had an exchange value of only 250 cash, a mere one-fourth of its nominal value.'
			)
		]
	),
	baochao(
		[1392, 1394],
		0.16,
		'C',
		'160 cash at market in 1392 and 1394, in the south: 0.16 oz at Peng’s 1,000 cash to the ounce (derived).',
		[
			PENG_MING_TABLE('25 (1392) 160 Ming His'),
			PENG(574, 'a 1-string Treasure Certificate was only worth 160 copper cash.'),
			VON_GLAHN(72, [
				'By 1394, the market value of the',
				'had fallen to 160 bronze coins in Jiangnan.'
			]),
			PENG_CASH
		]
	),
	baochao(
		[1395, 1396],
		0.1,
		'D',
		'A tenth of an ounce, Peng’s figure from a tax commutation of 1395.',
		[PENG_MING_TABLE('28 (1395) (100) (0.10) MingHisDraft'), PENG_BRACKETS]
	),
	baochao(
		[1397, 1406],
		0.07153,
		'C',
		'The official price of 1397. Silver had risen tenfold against the notes since 1378.',
		[
			PENG_MING_TABLE('30 (1397) (71) 0.07153 MingCollStat'),
			VON_GLAHN(
				72,
				'Between 1378 and 1397, the value of silver, measured against paper currency, had risen ten-fold'
			)
		]
	),
	baochao([1407, 1412], 0.0125, 'C', 'The official price of 1407, eighty strings to the ounce.', [
		PENG_MING_TABLE('yongle 5 (1407) (12) 0.0125 InLitRemCont')
	]),
	baochao(
		[1413, 1424],
		0.012,
		'D',
		'The market price in the Yongle reign, undated within it. The official price of 1413, 0.0476 oz, is left out: it is four times the market’s.',
		[PENG_MING_TABLE('during 0.012 Book of Ming')]
	),
	baochao(
		[1425, 1428],
		0.0025,
		'C',
		'The official price of 1426. At the Yongle emperor’s death in 1425 the notes passed at less than 2% of their face.',
		[
			PENG_MING_TABLE('xuande 1 (1426) 0.0025 MingVer Rec'),
			VON_GLAHN(
				74,
				"At the time of Yongle's death in 1425 the baochao circulated at less than 2 percent of their face value."
			)
		]
	),
	baochao(
		[1429, 1435],
		0.01,
		'C',
		'The official price of 1429 and 1432, a hundred strings to the ounce.',
		[
			PENG_MING_TABLE('xuande 4 (1429) (10) 0.01 MingCollStat'),
			PENG(576, 'An ounce of silver was then worth 100 strings in Certificates.')
		]
	),
	baochao(
		[1436, 1447],
		0.0009,
		'C',
		'The market price of 1436, about 1,100 strings to the ounce; a minister said that year that an ounce was “worth more than a thousand guan”.',
		[
			PENG_MING_TABLE('zhengtong 1 (1436) 0.0009 InvLitRemCon; MingVerRec'),
			VON_GLAHN(76, 'yet today one liang of silver is worth more than a thousand guan.')
		]
	),
	baochao(
		[1448, 1455],
		0.002,
		'D',
		'The official price of 1452, 500 strings to the ounce. In 1448 the market paid 1 to 10 cash a string, 0.001 to 0.01 oz at 1,000 cash to the ounce (derived): the range.',
		[
			PENG_MING_TABLE('jingtai 3 (1452) (2) 0.002 InvLitRemCon'),
			PENG(576, '500 strings of Certificates yielded 1 ounce of silver.'),
			PENG(
				576,
				'In zhengtong 13, the price of Treasure Certificates in copper cash, for both new and old certificates, ranged from 1 or 2 to 10 cash per string of Certificates.'
			),
			PENG_CASH
		],
		[0.001, 0.01]
	),
	baochao(
		[1456, 1464],
		0.00142,
		'D',
		'The official price of 1456, about 700 strings to the ounce.',
		[PENG_MING_TABLE('7 (1456) 0.00142 InvLitRemCon')]
	),
	baochao(
		[1465, 1469],
		0.005,
		'D',
		'The official price of 1465 and 1467, 4 cash a string, which Peng puts at 0.005 oz.',
		[PENG_MING_TABLE('chenghua 1 (1465) 4 (0.005)'), PENG_BRACKETS]
	),
	baochao(
		[1470, 1476],
		0.0025,
		'D',
		'The official price of 1470, 2 cash a string, which Peng puts at 0.0025 oz.',
		[PENG_MING_TABLE('6 (1470) 2 (0.0025) MingCollStat'), PENG_BRACKETS]
	),
	baochao([1477, 1486], 0.00045, 'D', 'The market price of 1477: a thousand strings for 0.45 oz.', [
		PENG_MING_TABLE('13 (1477) (4) 0.005 0.00045 InvLitRemCon')
	]),
	baochao(
		[1487, 1505],
		0.001333,
		'D',
		'The market price in the Hongzhi reign, undated within it. In 1488 a string was worth one copper cash, at seven cash to the hundredth of an ounce. In 1487 a scholar’s plan to price notes at 100 strings to the ounce “would have cried up paper notes to ten times their current market value”.',
		[
			PENG_MING_TABLE('during 0.001333 BookofMing'),
			PENG(577, [
				'Seven copper coins were then worth 0.01 ounce of silver.',
				'Therefore a 1-string Certificate was equal to 1 copper cash.'
			]),
			VON_GLAHN(81, 'one tael silver equals 1,000 cash in coin equals 100 guan of paper money.'),
			VON_GLAHN(
				82,
				'still would have cried up paper notes to ten times their current market value.'
			)
		]
	)
];

// ── R-139: the Bremen thaler, the Genevan florin and the Burmese kyat ──

// ── R-139: the Bremen thaler and the Genevan florin ──

/** The Coinage Act of 4 December 1871, § 1: 139½ ten-mark pieces to the pound (500 g) of fine gold. */
const TEN_MARKS = 500 / 139.5;
const COINAGE_ACT_1871 = doc('de-reichsgoldmuenzen-1871', [
	'von welcher aus Einem Pfunde feinen Goldes 139½ Stück ausgebracht werden',
	'3 1/93 Thaler Gold bremer Rechnung'
]);

/**
 * Bremen's thaler of account was a fifth of a gold pistole (louis d'or, Friedrich d'or) from about 1750.
 * Its silver coins floated against it. Kelly gives its gold; Shaw's pistole agrees within 0.2%.
 */
export const BREMEN_THALER_STANDARDS: Standard[] = [
	{
		years: [1750, 1862],
		grams: 18.5 * GRAIN,
		tier: 'B',
		how: `A fifth of the gold pistole: 18½ English grains of fine gold, ${(18.5 * GRAIN).toFixed(3)} g (derived). Shaw’s pistole, 35⅙ to the Cologne mark at 21⅔ carats, makes 1.201 g a thaler (derived), within 0.2%.`,
		cites: [
			book('kelly-cambist-1821', 49, [
				'The Bremen Rixdollar in gold, is equivalent to 25 German Asen, or 18½ English Grains of fine gold',
				'Bills of exchange are commonly paid in Brunswick Carl d’ors, reckoned at 5 Rixdollars'
			]),
			book('shaw-1895', 388, [
				'mostly 35⅙ to the mark, 21⅔ carats fine',
				"In Bremen this was the legal currency, the louis d'or being taken at 5 thalers at 72 groot, each groot at 5 schwaren"
			])
		],
		source: 'kelly-bremen'
	},
	{
		years: [1863, 1872],
		grams: TEN_MARKS / (3 + 1 / 93),
		tier: 'A',
		how: `The imperial Coinage Act of 1871 rated the ten-mark piece, ${TEN_MARKS.toFixed(4)} g of fine gold, at 3 1/93 thalers gold: ${(TEN_MARKS / (3 + 1 / 93)).toFixed(4)} g a thaler (derived). Bremen had rated the 10 g krone at 8.4 thalers from 1863, the same 1.1905 g.`,
		cites: [
			COINAGE_ACT_1871,
			wiki(
				'Bremen thaler',
				'In 1863 Bremen valued the German gold krone, containing 10 grams of fine gold, at 8.4 Thalers'
			)
		],
		source: 'reichsgoldmuenzen-1871'
	}
];

/** The Paris mark, 4,608 grains of 244.752 g (Liganda's base weight for Geneva). */
const PARIS_GRAIN = 244.752 / 4608;

/**
 * The Genevan florin of 12 sols. Two figures 3% apart: the écu actually used, in Kelly (1821), and the
 * law of 1816 that restored "the pre-Napoleonic standard", in Liganda. French money in 1798–1815.
 */
export const GENEVAN_FLORIN_STANDARDS: Standard[] = [
	{
		years: [1750, 1798],
		grams: (346.5 * GRAIN) / 10.5,
		tier: 'C',
		how: `The écu, or patagon, of 3 livres or 10½ florins held 346½ English grains of fine silver: ${((346.5 * GRAIN) / 10.5).toFixed(3)} g to the florin (derived). The Genevan franc of 1839, 4.5 g for 2.1 florins, makes 2.143 g (derived). When the standard began is not known.`,
		cites: [
			book('kelly-cambist-1821', 152, [
				'The Ecu or Patagon, which is sometimes used in accounts, is a real coin worth 3 Livres, or 10½ Florins.'
			]),
			book('kelly-cambist-1821', 153, 'and the Ecu, 346½ English Grains of fine silver.')
		],
		source: 'kelly-geneva'
	},
	{
		years: [1816, 1838],
		grams: (137 * PARIS_GRAIN) / 3.5,
		tier: 'B',
		how: `The law of 21 March 1816 restored the florin, the livre of 3½ florins holding 137 Paris grains of fine silver: ${((137 * PARIS_GRAIN) / 3.5).toFixed(3)} g to the florin (derived). Its rating of the French 5 francs at 10⅚ florins makes 2.077 g (derived).`,
		cites: [
			doc('liganda-chge', [
				'Law on the restoration of the Genevan currency; effective 22.03.1816',
				"Florin: 2'079.06mg",
				'Genevan Livre of 3½ Florins at 137 Parisian grains of fine silver',
				'5 French Francs = 10⅚ Genevan Florins'
			])
		],
		source: 'liganda-geneva'
	}
];

/**
 * The Burmese kyat (R-139): a weight of silver, 16.56 g, paid in “flowered silver” of 85 parts pure to 15 of
 * copper, until Mindon’s coins of 1857 made it the rupee’s equal.
 */
const YULE_KYAT = doc('yule-ava-1858', [
	'1 viss = 100 tikals in weight, or 3.6516lbs. avoirdupois',
	'is the standard currency in which accounts are kept',
	'Burney states the composition of yowet-ni at fifteen per cent copper to eighty-five of bau',
	'It contains three or four per cent of alloy, but not more',
	'The tikal averages in value somewhat more than one rupee and a quarter'
]);
const CRAWFURD_KYAT = doc('crawfurd-ava-1829', [
	'The Burmese have no coin of any one of these metals.',
	'Silver may be considered as the standard',
	'from three to six ticals of flowered silver, each worth about 2s. 9d. sterling'
]);
/** The Company rupee of 165 grains of fine silver (as ACT_XVII_1835 in ancient.ts). */
const ACT_XVII_1835 = book('thurston-1890', 66, [
	'from the 1st day of September 1835',
	'shall be 180 grains troy',
	'or 165 grains of pure silver'
]);
/** A kyat of flowered silver: 3.6516 lb ÷ 100 × 453.592 g × 0.85 × 0.96 (bau of 4% alloy). */
const FLOWERED_KYAT = 3.6516 * 4.5359237 * 0.85 * 0.96;
export const KYAT_STANDARDS: Standard[] = [
	{
		years: [1752, 1794],
		grams: FLOWERED_KYAT,
		tier: 'D',
		how: 'The kyat of flowered silver as Yule describes it in 1855, carried back: no account of the standard this early was read.',
		cites: [YULE_KYAT],
		source: 'yule-crawfurd-kyat'
	},
	{
		years: [1795, 1856],
		grams: FLOWERED_KYAT,
		low: 13.36,
		high: 13.66,
		tier: 'C',
		how: 'A kyat weighed a hundredth of the viss of 3.6516 lb, 16.56 g. Accounts were kept in flowered silver, 85 parts of bau (3 to 4% alloy) to 15 of copper: 13.52–13.66 g of silver (derived). Yule’s “somewhat more than one rupee and a quarter” is 13.36 g at the Company’s rupee of 165 grains (derived). Lower grades circulated in the provinces.',
		cites: [YULE_KYAT, CRAWFURD_KYAT, ACT_XVII_1835],
		source: 'yule-crawfurd-kyat'
	},
	{
		years: [1857, 1885],
		grams: 165 * 0.06479891,
		tier: 'C',
		how: 'From Mindon’s coinage of 1857 the kyat was a coin equal to the Indian rupee: 165 grains of fine silver, 10.69 g (derived).',
		cites: [
			wiki(
				'Konbaung dynasty',
				"In 1857, the crown inaugurated a full-fledged system of cash taxes and salaries, assisted by the country's first standardised silver coinage."
			),
			wiki(
				'Myanmar kyat',
				'The silver kyat was equivalent to the Indian rupee, which replaced the kyat after Burma was conquered by the British.'
			),
			ACT_XVII_1835
		],
		source: 'yule-crawfurd-kyat'
	}
];

// ── R-139: the Swedish mark, the Portuguese libra, the tram, the Trebizond asper and the Bengal tanka ──

// ── R-139: the Swedish mark and the Portuguese libra ──

/** Edvinsson, Franzén and Söderberg's Table A3.1: one row a year, 1277–1541; read by hand, not checked at build. */
const EDVINSSON_A31 = read(
	'Edvinsson, R., Franzén, B., & Söderberg, J. (2010). “Swedish payment systems 995–1534”, in Edvinsson, Jacobson and Waldenström (eds.), Exchange rates, prices, and wages, 1277–2008 (Historical Monetary and Financial Statistics for Sweden I, Sveriges Riksbank), ch. 3, Table A3.1, pp. 106–113',
	'https://www.riksbank.se/globalassets/media/forskning/monetar-statistik/volym1/3.pdf',
	'Exchange rate of mark silver/lödig in mark penningar/örtug 1277–1541.'
);
const SWEDISH_MARK_METHOD = [
	book('edvinsson-2010-ch3', 76, [
		'the assumption in the present study is that the silver mark was of 15/16 fineness up to 1350 and then linearly decreased to 14.5/16 fineness in 1479 and to 14/16 fineness in 1524.',
		'The graph is based on around 800 quotations stating the value of the mark penningar relative to the silver mark.'
	])
];
const A31_ITALIC = book(
	'edvinsson-2010-ch3',
	113,
	'Values in italics are intrapolations or guesstimates.'
);
const A31_CROSS = book(
	'edvinsson-2010-ch3',
	113,
	'Cross rates based on foreign exchange rates or prices.'
);
/**
 * The table's last column, "Fine silver content of mark in grams, based on exchange rate", in runs of
 * equal value: [from, to, grams, true where it is printed in italics or marked * as a cross rate].
 * 1354, 1363 and 1524 also print a lower figure for debased coins; the main figure is used.
 */
const SWEDISH_MARK_GRAMS: [Year, Year, number, boolean?][] = [
	[1277, 1283, 52.2, true],
	[1284, 1302, 50.6, true],
	[1303, 1303, 47.6],
	[1304, 1304, 39.5],
	[1305, 1305, 40.2],
	[1306, 1306, 40.9],
	[1307, 1307, 41.6],
	[1308, 1308, 42.4],
	[1309, 1309, 43.1],
	[1310, 1310, 43.9],
	[1311, 1311, 44.4],
	[1312, 1318, 39.5],
	[1319, 1319, 40.5],
	[1320, 1320, 41.6],
	[1321, 1321, 39.5],
	[1322, 1322, 43.9, true],
	[1323, 1323, 49.4],
	[1324, 1324, 46.0, true],
	[1325, 1325, 43.1, true],
	[1326, 1326, 40.6, true],
	[1327, 1327, 38.3],
	[1328, 1328, 39.4],
	[1329, 1329, 40.5],
	[1330, 1330, 41.5],
	[1331, 1331, 42.6],
	[1332, 1332, 43.7],
	[1333, 1333, 41.8],
	[1334, 1334, 42.8],
	[1335, 1335, 43.9],
	[1336, 1336, 41.6],
	[1337, 1337, 39.5],
	[1338, 1338, 40.3],
	[1339, 1339, 41.1],
	[1340, 1340, 39.5],
	[1341, 1341, 38.7],
	[1342, 1342, 38.0],
	[1343, 1343, 37.3],
	[1344, 1344, 36.6],
	[1345, 1345, 35.9],
	[1346, 1348, 39.5],
	[1349, 1349, 40.5],
	[1350, 1350, 41.6],
	[1351, 1351, 36.9],
	[1352, 1352, 20.7, true],
	[1353, 1353, 14.4, true],
	[1354, 1354, 39.3],
	[1355, 1355, 36.2],
	[1356, 1356, 36.1],
	[1357, 1357, 39.1],
	[1358, 1358, 36.0],
	[1359, 1359, 32.5],
	[1360, 1360, 34.1],
	[1361, 1361, 16.2, true],
	[1362, 1362, 16.2],
	[1363, 1363, 35.8],
	[1364, 1364, 32.3],
	[1365, 1365, 32.2],
	[1366, 1366, 27.6],
	[1367, 1367, 35.0],
	[1368, 1368, 39.5],
	[1369, 1369, 33.6],
	[1370, 1370, 36.0],
	[1371, 1371, 33.7],
	[1372, 1372, 31.9],
	[1373, 1373, 31.8],
	[1374, 1374, 36.3],
	[1375, 1375, 31.7],
	[1376, 1376, 34.0],
	[1377, 1377, 32.5],
	[1378, 1378, 34.5],
	[1379, 1379, 31.5],
	[1380, 1380, 33.6],
	[1381, 1381, 31.7],
	[1382, 1382, 31.2],
	[1383, 1383, 31.1],
	[1384, 1384, 32.4],
	[1385, 1385, 31.1],
	[1386, 1386, 31.2],
	[1387, 1387, 32.5],
	[1388, 1388, 30.3],
	[1389, 1389, 29.2],
	[1390, 1390, 30.4],
	[1391, 1391, 29.0],
	[1392, 1392, 29.7],
	[1393, 1393, 30.9],
	[1394, 1394, 30.0],
	[1395, 1395, 30.8],
	[1396, 1396, 30.7],
	[1397, 1397, 30.1],
	[1398, 1398, 29.4],
	[1399, 1399, 30.0],
	[1400, 1400, 30.1],
	[1401, 1401, 29.9],
	[1402, 1402, 29.3],
	[1403, 1404, 29.7],
	[1405, 1405, 28.9],
	[1406, 1406, 30.3],
	[1407, 1407, 29.4],
	[1408, 1408, 28.1],
	[1409, 1409, 26.8],
	[1410, 1410, 27.4],
	[1411, 1411, 27.3],
	[1412, 1412, 25.7],
	[1413, 1413, 25.3],
	[1414, 1414, 23.9],
	[1415, 1416, 22.4],
	[1417, 1417, 24.0],
	[1418, 1418, 22.3],
	[1419, 1419, 24.6],
	[1420, 1420, 25.4],
	[1421, 1421, 23.2],
	[1422, 1422, 21.3],
	[1423, 1425, 22.2],
	[1426, 1426, 21.6],
	[1427, 1427, 22.2],
	[1428, 1429, 20.9],
	[1430, 1431, 21.6],
	[1432, 1432, 21.0],
	[1433, 1433, 21.4],
	[1434, 1436, 21.0],
	[1437, 1437, 21.2],
	[1438, 1438, 21.0],
	[1439, 1440, 21.4],
	[1441, 1441, 19.8],
	[1442, 1442, 20.6],
	[1443, 1443, 21.0],
	[1444, 1444, 20.8],
	[1445, 1445, 20.4],
	[1446, 1446, 20.2],
	[1447, 1449, 20.6],
	[1450, 1450, 20.2],
	[1451, 1451, 21.0],
	[1452, 1452, 19.9],
	[1453, 1453, 21.0],
	[1454, 1454, 20.6],
	[1455, 1455, 21.0],
	[1456, 1456, 20.7],
	[1457, 1457, 20.4],
	[1458, 1458, 19.9],
	[1459, 1460, 21.1],
	[1461, 1461, 19.6],
	[1462, 1462, 19.7],
	[1463, 1463, 19.1],
	[1464, 1464, 19.9],
	[1465, 1465, 19.4],
	[1466, 1466, 19.9],
	[1467, 1467, 20.5],
	[1468, 1469, 18.9],
	[1470, 1470, 18.3],
	[1471, 1471, 19.7],
	[1472, 1472, 18.6],
	[1473, 1473, 19.2],
	[1474, 1474, 18.9],
	[1475, 1476, 17.9],
	[1477, 1478, 18.9],
	[1479, 1479, 18.5],
	[1480, 1480, 20.0],
	[1481, 1481, 16.7],
	[1482, 1482, 18.4],
	[1483, 1483, 18.2],
	[1484, 1484, 18.0],
	[1485, 1485, 19.6],
	[1486, 1486, 18.0],
	[1487, 1487, 16.3],
	[1488, 1488, 16.9],
	[1489, 1489, 17.4],
	[1490, 1490, 18.0],
	[1491, 1491, 18.2],
	[1492, 1492, 18.5],
	[1493, 1493, 16.4],
	[1494, 1494, 17.1],
	[1495, 1495, 17.6],
	[1496, 1497, 18.0],
	[1498, 1498, 17.6],
	[1499, 1499, 17.2],
	[1500, 1500, 15.0],
	[1501, 1501, 14.7],
	[1502, 1502, 14.4],
	[1503, 1503, 14.2],
	[1504, 1504, 13.9],
	[1505, 1505, 14.4],
	[1506, 1512, 13.9],
	[1513, 1513, 12.5],
	[1514, 1515, 11.3],
	[1516, 1516, 15.1],
	[1517, 1517, 12.9],
	[1518, 1519, 11.3],
	[1520, 1520, 12.1],
	[1521, 1521, 8.2],
	[1522, 1522, 5.0, true],
	[1523, 1523, 3.6],
	[1524, 1524, 9.4],
	[1525, 1525, 11.3],
	[1526, 1526, 10.4, true],
	[1527, 1527, 9.7, true],
	[1528, 1533, 9.0]
];
/**
 * The mark penningar in silver bullion at the rate the charters record (R-139). From the 1360s its coins
 * held less silver than this: they passed above their metal (ch. 3, p. 82).
 */
export const SWEDISH_MARK_STANDARDS: Standard[] = SWEDISH_MARK_GRAMS.map(
	([from, to, grams, rough]) => ({
		years: [from, to],
		grams,
		tier: rough ? 'D' : 'C',
		how: `One mark of 192 penningar was worth ${grams} g of fine silver${from === to ? '' : ' in these years'}, at the rate of the silver mark in charters${rough ? ': the table prints this figure in italics (an interpolation or guess) or as a cross rate' : ''}.`,
		cites: [EDVINSSON_A31, ...SWEDISH_MARK_METHOD, ...(rough ? [A31_ITALIC, A31_CROSS] : [])],
		source: 'edvinsson-2010-a31'
	})
);

const HENRIQUES_DINHEIRO = [
	book('henriques-2008', 53, 'Afonso III 2 0.066 32%'),
	book(
		'henriques-2008',
		55,
		'whose silver content was fortified (0.066 g) in relation to the previous currency (0.05 g)'
	),
	book(
		'henriques-2008',
		56,
		"the 'European' system of reckoning in l. s. and d. (the equivalent of pounds, shillings and pence)."
	)
];
const HENRIQUES_N39 = book(
	'henriques-2008',
	161,
	'The metallic contents are 4,106 g Ag per l. in 1382 and 0,085 g Ag per l. in 1401. In 1367 the value was 11,08 g Ag per l.'
);
const HENRIQUES_FIG5 = (quote: string) => book('henriques-2008', 72, ['Final adjustment', quote]);
const HENRIQUES_REAIS = (row: string) =>
	book('henriques-2008', 186, [
		'a type of silver bullion was minted in a fast succession of emissions with gradually decreasing quantities of precious metal',
		row
	]);
const libra = (
	years: [Year, Year],
	grams: number,
	tier: Standard['tier'],
	how: string,
	cites: Standard['cites'],
	range?: [number, number]
): Standard => ({
	years,
	grams,
	...(range ? { low: range[0], high: range[1] } : {}),
	tier,
	how,
	cites,
	source: 'henriques-portuguese-libra'
});
/**
 * The libra by the silver in its coins (R-139): Afonso III's dinheiro novo, then Fernando I's and João I's
 * coins at their face in libras. Each cycle of João I's reais is given at its first and last emission;
 * the years between are joined (reach), as Henriques describes a steady fall.
 */
export const PORTUGUESE_LIBRA_STANDARDS: Standard[] = [
	libra(
		[1248, 1366],
		0.066 * 240,
		'D',
		'Afonso III’s dinheiro novo held 0.066 g of silver: 15.84 g to the libra of 240 (derived). Dinis and his successors kept its standard. Henriques also gives 11.08 g for 1367, and Fernando I’s dinheiro novo of 0.056 g, at 1⅓ dinheiros, made 10.08 g: the coin had worn or lightened by then.',
		HENRIQUES_DINHEIRO
	),
	libra([1367, 1368], 11.08, 'C', 'Henriques’s figure for the libra in 1367: 11.08 g of silver.', [
		HENRIQUES_N39
	]),
	libra(
		[1369, 1370],
		0.88,
		'D',
		'Fernando I’s first war coinage, from July 1369: the barbuda at 20 soldos and the grave at 15 held 0.054 and 0.034 g a soldo, 1.08 and 0.68 g to the libra (×20, derived); the middle is 0.88 g.',
		[HENRIQUES_FIG5('gAg per s. · 0.054 0.034')],
		[0.68, 1.08]
	),
	libra(
		[1371, 1372],
		1.27,
		'D',
		'After the peace of 1371 the barbuda went for 14 soldos, the grave for 7 and the new coroado for 5: 1.54, 1.44 and 1.0 g to the libra (0.077, 0.072 and 0.05 g a soldo ×20, derived); the middle is 1.27 g.',
		[HENRIQUES_FIG5('gAg per s. · 0.077 0.072 0.05')],
		[1.0, 1.54]
	),
	libra(
		[1373, 1381],
		8.9,
		'C',
		'On 13 July 1372 the three coins were cried down to 2.33, 1.16 and 0.58 soldos: 9.24, 8.74 and 8.56 g to the libra (0.462, 0.437 and 0.428 g a soldo ×20, derived), near the old standard. The middle is 8.90 g.',
		[HENRIQUES_FIG5('gAg per s. 0.462 0.437 0.428')],
		[8.56, 9.24]
	),
	libra([1382, 1383], 4.106, 'C', 'Henriques’s figure for the libra in 1382: 4.106 g of silver.', [
		HENRIQUES_N39
	]),
	libra(
		[1384, 1384],
		2.39 / 0.5,
		'C',
		'The real de dez soldos, half a libra, first struck in 1384 with 2.39 g of silver: 4.78 g to the libra (derived).',
		[HENRIQUES_REAIS('De dez soldos 1384 0.5 2.39 0.081')]
	),
	libra(
		[1397, 1397],
		0.081 / 0.5,
		'C',
		'The last real de dez soldos, of 1397, held 0.081 g: 0.162 g to the libra (derived).',
		[HENRIQUES_REAIS('De dez soldos 1384 0.5 2.39 0.081')]
	),
	libra(
		[1398, 1398],
		0.318 / 3.5,
		'C',
		'The real of three and a half libras, of 1398, held 0.318 g: 0.0909 g to the libra (derived).',
		[HENRIQUES_REAIS('De três libras e meia 1398 3.5 0.318 0.198')]
	),
	libra([1401, 1401], 0.085, 'C', 'Henriques’s figure for the libra in 1401: 0.085 g of silver.', [
		HENRIQUES_N39
	]),
	libra(
		[1406, 1406],
		0.198 / 3.5,
		'C',
		'The last real of three and a half libras, of 1406, held 0.198 g: 0.0566 g to the libra (derived).',
		[HENRIQUES_REAIS('De três libras e meia 1398 3.5 0.318 0.198')]
	),
	libra(
		[1407, 1414],
		0.159 / 1.75,
		'C',
		'The meio real cruzado, of 1¾ libras, held 0.159 g: 0.0909 g to the libra (derived).',
		[HENRIQUES_REAIS('Meio real cruzado 1407 1.75 0.159 0.159')]
	),
	libra(
		[1415, 1415],
		0.796 / 35,
		'C',
		'The real branco, of ten reais or 35 libras, first struck in 1415 with 0.796 g of silver: 0.0227 g to the libra (derived).',
		[HENRIQUES_REAIS('Branco or de dez reais 1415 35 0.796 0.254')]
	),
	libra(
		[1434, 1434],
		0.254 / 35,
		'C',
		'The last real branco before Duarte I’s reform held 0.254 g: 0.00726 g to the libra (derived). His leal of 1436, 350 libras with 2.63 g, gives 0.00751 g (derived), 3.5% more.',
		[
			HENRIQUES_REAIS('Branco or de dez reais 1415 35 0.796 0.254'),
			book('henriques-2008', 186, 'Leal 1436 350 2.63 2.63')
		]
	)
];

// ── R-139: Cilician Armenia's tram ──

const ANJ_1994 = (quote: string | string[]) => doc('anj-1994', quote);
const ANJ_1978 = (quote: string | string[]) => doc('anj-1978', quote);
const PEGOLOTTI = (quote: string | string[]) => doc('pegolotti-evans-1936', quote);
/** The silver pound of Constantinople and Pera, by which Pegolotti's weights are turned into grams. */
const PERA_POUND = 316.75;
const PERA_POUND_CITE = book(
	'grierson-doc5-1999',
	43,
	'a silver pound at Constantinople averaging 316.75 g'
);
/** Pegolotti's Armenian mark: 52 Tabriz saggi, the saggio being a 73rd of Pera's pound (derived). */
const ARMENIAN_MARK = (52 * PERA_POUND) / 73;

/**
 * The tram of Cilician Armenia: at first a dirham of fine silver, then debased from about 1272 and replaced by the
 * takvorin. Coin weights and analyses (Armenian Numismatic Journal) to 1300; Pegolotti's mint standard after.
 */
export const TRAM_STANDARDS: Standard[] = [
	{
		years: [1198, 1271],
		grams: 2.9 * 0.94,
		low: 2.7 * 0.91,
		high: 3.1 * 0.95,
		tier: 'C',
		how: 'A tram of about 2.9 g at about 94% silver: 2.73 g (derived). The coins weigh 2.7–3.1 g at 91–95% silver, so 2.46–2.95 g. X-ray analyses put Levon I’s and Hetoum I’s silver at 93.5–94.5%.',
		cites: [
			ANJ_1994(
				'The standard silver denomination was the tram, which weighed approximately 2.7 to 3.1 grams, measured 20-23 millimeters in diameter, and contained between 91 and 95 percent silver.'
			),
			ANJ_1978(['between 93.5 and 94.5%', 'which was maintained until 1272'])
		],
		source: 'cilicia-tram'
	},
	{
		years: [1272, 1285],
		grams: 0.75 * 2.9 * 0.94,
		tier: 'D',
		how: 'Levon II’s “new trams” held about three-quarters of the old tram’s silver: 2.04 g (derived, 0.75 × 2.73).',
		cites: [
			ANJ_1978(
				'The intrinsic value of the reformed coins was thus about three-quarters of the old trams.'
			)
		],
		source: 'cilicia-tram'
	},
	{
		years: [1286, 1300],
		grams: 2.5 * 0.55,
		low: 2.5 * 0.5,
		high: 2.5 * 0.6,
		tier: 'D',
		how: 'A further debasement to about 2.5 g at 50–60% silver: 1.38 g (derived, 2.5 × 0.55). The fineness is by specific gravity, which reads debased coins low.',
		cites: [
			ANJ_1978(
				'A further reduction, accompanied by a change of type, took the weight to about 2.5 gm. and the alloy to only 50-60%, as measured by the specific gravity method.'
			)
		],
		source: 'cilicia-tram'
	},
	{
		years: [1301, 1350],
		grams: (ARMENIAN_MARK / 91) * (8 / 12),
		low: 2.42 * 0.5,
		high: (ARMENIAN_MARK / 91) * (8 / 12),
		tier: 'C',
		how: 'The Armenian mint struck 91 takvorins to the mark, at 8 ounces of fine silver in 12. The mark was 52 Tabriz saggi, and 73 saggi made a pound of Pera of 316.75 g: 225.6 g (derived). That gives 2.48 g a coin and 1.65 g of silver. Hoards give 2.41–2.43 g a coin. Specific gravity reads 50–56% silver, which would make 1.21 g.',
		cites: [
			PEGOLOTTI([
				'Batte la detta zecca una moneta d’argento che si chiama taccolini, che sono di lega d’once 8 d’argento fine per libbra, e vannone per marchio come escono della zecca 91 de’ detti taccolini a conto.',
				'Marchi 1 d’ariento al peso di Laiazo fae in Torisi saggi 52.',
				'Libbra 1 d’ariento al peso di Pera fae in Torisi saggi 73.'
			]),
			PERA_POUND_CITE,
			ANJ_1994([
				'The Levon III takvorins showed an average weight of 2.43 grams.',
				'The mean of Oshin takvorins was 2.41 grams',
				'Bedoukian charted the silver content of Levon III takvorins and gives a range of 50 to 56 percent silver content.'
			])
		],
		source: 'cilicia-tram'
	},
	{
		years: [1365, 1375],
		grams: 2.21 * 0.4,
		tier: 'E',
		how: 'Under Gosdantin IV the takvorin held less than 40% silver. Its weight isn’t given; Levon IV’s takvorin of 2.21 g is taken: under 0.88 g (derived). An upper bound.',
		cites: [
			ANJ_1994([
				'During the reign of King Gosdantin IV the silver content of takvorins was reduced to less than 40 percent.',
				'The single takvorin of Levon IV (2.21 grams)'
			])
		],
		source: 'cilicia-tram'
	}
];

// ── R-139: Trebizond's asper ──

const DOC5_139 = (page: number, quote: string | string[]) =>
	book('grierson-doc5-1999', page, quote);
/** Pegolotti's silver for sommi and Mongol coin: 11 ounces 17 denari fine in 12 ounces (derived). */
const TANA_FINE = (11 + 17 / 24) / 12;
/**
 * The gold:silver ratio at Tabriz about 1330 (derived): a gold mithqal of one saggio (316.75 / 73 g) at 23⅛ carats passed for
 * 28–29 aspers, an asper being a sixth of the bisante of 11 soldi 6 denari a grossi of Venice (26 to the grosso of 2.18 g at 965/1000).
 */
const TABRIZ_ASPER = ((138 / 26) * 2.18 * 0.965) / 6;
const TABRIZ_RATIO = (28.5 * TABRIZ_ASPER) / (((316.75 / 73) * 23.125) / 24);
/** The app's hyperpyron of 1304–1352 (ancient.ts): 3.6 g at 47% gold. */
const HYPERPYRON_1304 = 3.6 * 0.47;
/** The app's stavraton of 1425–1448, half a hyperpyron of account (ancient.ts): 7.09 g at 90.4% silver. */
const STAVRATON_1425 = 7.09 * 0.904;

export const TREBIZOND_ASPER_STANDARDS: Standard[] = [
	{
		years: [1238, 1297],
		grams: (1.6 * 200 * TANA_FINE) / 112,
		low: (1.6 * 200 * TANA_FINE) / 120,
		high: 45.8 * GRAIN,
		tier: 'C',
		how: 'At Caffa in 1288–90, 10 aspers of Trebizond went for 16 of the Golden Horde, which were valued at 112 to a sommo of about 200 g of silver: 2.79 g (derived, 1.6 × 200 × 0.976 / 112), or 2.60 g at the 120 to the sommo they were struck at. The coins weigh up to 45–46 grains (2.97 g), of a fineness not found.',
		cites: [
			DOC5_139(37, [
				'Ten aspri comnenati were normally taken as equivalents of 16 aspri baricati',
				'His coins were valued 112 to the sommo',
				'averaging at almost exactly 200 g'
			]),
			doc(
				'pegolotti-evans-1936',
				'pesa lo sommo saggi 45 della Tana, e sono di lega d’once 11 e denari 17 d’ariento fine per libbra'
			),
			doc('wroth-1911', 'the highest weights attained are from 45 to nearly 46 grains')
		],
		source: 'trebizond-asper'
	},
	{
		years: [1298, 1348],
		grams: (HYPERPYRON_1304 * TABRIZ_RATIO) / 14.5,
		low: (HYPERPYRON_1304 * TABRIZ_RATIO) / 15,
		high: 42.8 * GRAIN,
		tier: 'D',
		how: 'About 1314–15, 14 or 15 aspers to the hyperpyron, whose 1.692 g of gold were worth about 21.5 g of silver at Tabriz’s ratio of 12.7 (derived from Pegolotti): 1.48 g (derived, 21.5 / 14.5). Alexius II’s heaviest coin weighs 42.8 grains (2.77 g); its fineness was falling.',
		cites: [
			doc('wroth-1911', '15 aspers of Trebizond appear to have been equivalent to 1 hyperpre'),
			book('morrisson-cheynet-2002', 816, [
				'Monetary Equivalencies',
				'1 asper comnenatus',
				'1⁄14 hyperpyron'
			]),
			doc('pegolotti-evans-1936', [
				'che vale da 28 a 29 aspri d’ariento torrisini l’uno',
				'di lega di carati 23 1/8 d’oro fine per oncia',
				'denari 6 a grossi di Vinegia, di denari 26 a grossi il viniziano grosso di Vinegia',
				'Libbra 1 d’ariento al peso di Pera fae in Torisi saggi 73.'
			]),
			DOC5_139(34, 'a coin of almost pure silver (965/1,000) weighing 2.18 g'),
			DOC5_139(43, 'a silver pound at Constantinople averaging 316.75 g')
		],
		source: 'trebizond-asper'
	},
	{
		years: [1430, 1461],
		grams: (2 * STAVRATON_1425) / (110 / 3),
		low: (2 * STAVRATON_1425) / 40,
		high: (2 * STAVRATON_1425) / (100 / 3),
		tier: 'D',
		how: 'In the 1430s, 33⅓ to 40 aspers of Trebizond to the hyperpyron of account, which was two stavrata of 6.41 g of silver: 0.35 g (derived, 12.82 / 36.7). The coin, about 1.3 g, was seriously debased. The stavraton’s silver of 1425–1448 is kept to 1461.',
		cites: [
			DOC5_139(38, [
				'Trapezuntine aspers had fallen in weight to 1.3 g and were seriously debased',
				'they were reckoned between 30 and 40 to the hyperpyron'
			]),
			DOC5_139(
				11,
				'Instead a coin known as a stavraton was struck having the value of a half hyperpyron'
			)
		],
		source: 'trebizond-asper'
	}
];

// ── R-139: the Bengal Sultanate's tanka ──

const THOMAS_1866 = (quote: string | string[]) => doc('thomas-1866', quote);
const WRIGHT_1907 = (quote: string | string[]) => doc('wright-1907', quote);
/** Bengal's tanka: 166 troy grains (Thomas; Wright). */
const BENGAL_TANKA = 166 * GRAIN;

export const BENGAL_TANKA_STANDARDS: Standard[] = [
	{
		years: [1338, 1389],
		grams: BENGAL_TANKA * 0.989,
		low: BENGAL_TANKA * 0.982,
		high: BENGAL_TANKA * 0.993,
		tier: 'C',
		how: 'A tanka of 166 grains, the weight of most of the best-kept coins of a large hoard, at 989 parts in 1,000 of silver: 10.64 g (derived). Assays of the sultans to Sikandar Shah give 982–993.',
		cites: [
			THOMAS_1866([
				'166 grains is the precise weight of the majority',
				'the 990 and 996 of silver to the test total of 1,000 grains, sinks, in the earliest examples of the Bengal mintages, to 989',
				'Shams -ud- din Firtiz 989',
				'(1st type) 989 ; (2nd) 982; (3rd) 988.'
			]),
			WRIGHT_1907(
				'The local standard weight was 166 grains Troy: many of the earlier coins were of full weight, but have been bored out or reduced subsequently to the lesser weight at which the later Sultans issued their debased coinage.'
			)
		],
		source: 'bengal-tanka'
	},
	{
		years: [1390, 1410],
		grams: BENGAL_TANKA * 0.979,
		low: BENGAL_TANKA * 0.962,
		high: BENGAL_TANKA * 0.989,
		tier: 'C',
		how: 'Under Aʿzam Shah the five types assay 962–989 parts in 1,000, a mean of 979: 10.53 g in a tanka of 166 grains (derived).',
		cites: [
			THOMAS_1866([
				'(Ist type) 981 ; (2nd) 989 ; (3rd) 962 ; (4th) 977 ;',
				'arrived at the most unblushing effort of debasement, in the reduction of silver to 962 grains'
			])
		],
		source: 'bengal-tanka'
	},
	{
		years: [1411, 1576],
		grams: BENGAL_TANKA * 0.984,
		tier: 'D',
		how: 'No assay of the later sultans was found. The weight of 166 grains is kept, at the mean of the earlier assays, 984 in 1,000: 10.58 g (derived). Wright says the later sultans’ coinage was debased, by how much isn’t given.',
		cites: [
			WRIGHT_1907(
				'The local standard weight was 166 grains Troy: many of the earlier coins were of full weight, but have been bored out or reduced subsequently to the lesser weight at which the later Sultans issued their debased coinage.'
			),
			THOMAS_1866('166 grains is the precise weight of the majority')
		],
		source: 'bengal-tanka'
	}
];

const coin = (
	id: string,
	name: string,
	aliases: string[],
	region: Region,
	[validFrom, validTo]: [Year, Year],
	metal: 'XAG' | 'XAU',
	wiki?: string,
	issuers: string[] = []
): Currency => ({
	id,
	name,
	aliases,
	minorUnits: 2,
	issuers,
	region,
	validFrom,
	validTo,
	kind: 'national',
	metal,
	...(wiki ? { wiki } : {})
});

export const BEFORE_1800: Currency[] = [
	// The unit is the guan of Zhongtong notes, which prices went on being counted in after newer
	// notes came out. From the first issue to the dynasty's end in China.
	coin(
		'X-CNZ',
		'Yuan paper money (guan)',
		[
			'guan',
			'貫',
			'Zhongtong chao',
			'中統鈔',
			'Zhiyuan chao',
			'至元鈔',
			'jiaochao',
			'交鈔',
			'Yuan dynasty',
			'Mongol Empire',
			'Kublai Khan',
			'Marco Polo'
		],
		'asia',
		[1260, 1368],
		'XAG',
		'Jiaochao',
		['CN']
	),
	// The coin of the imperial ordinances ("Reichsthaler specie"), from the edict of 1566 to the
	// Conventionsthaler and Prussia's lighter thaler, both of 1750.
	{
		...coin(
			'X-DEI',
			'Reichsthaler',
			[
				'Reichstaler',
				'rixdollar',
				'rix-dollar',
				'specie thaler',
				'Speciesthaler',
				'Reichsthaler specie',
				'thaler',
				'taler',
				'Holy Roman Empire',
				'Germany',
				'Austria'
			],
			'europe',
			[1566, 1750],
			'XAG',
			'Reichsthaler'
		),
		economy: 'DE'
	},
	// From Shaw's first standard to the imperial mark.
	{
		...coin(
			'X-DEL',
			'Lübeck mark',
			[
				'mark lübisch',
				'Lübische Mark',
				'lübsche Mark',
				'Luebeck',
				'Lübeck',
				'Wendish mark',
				'mark courant',
				'Hanseatic League',
				'Hansa',
				'Wismar',
				'Lüneburg',
				'Germany'
			],
			'europe',
			[1226, 1875],
			'XAG'
		),
		economy: 'DE'
	},
	coin(
		'X-NLL',
		'Lion dollar (leeuwendaalder)',
		[
			'leeuwendaalder',
			'lion daalder',
			'lion dollar',
			'Löwentaler',
			'dog dollar',
			'esedi gurush',
			'esedi kuruş',
			'Dutch Republic',
			'Levant',
			'Netherlands'
		],
		'europe',
		[1575, 1713],
		'XAG',
		'Thaler'
	),
	coin(
		'X-CZG',
		'Prague groschen',
		[
			'pražský groš',
			'grosz praski',
			'Prager Groschen',
			'Bohemian groschen',
			'groschen',
			'groš',
			'Bohemia',
			'Kingdom of Bohemia',
			'Kutná Hora'
		],
		'europe',
		[1300, 1547],
		'XAG',
		'Prague groschen'
	),
	// From the first year of the source's table (data-starts.ts) to the mint laws of 1528, which put
	// Prussia's coins on Poland's standard; the mark went on being counted, as 20 groschen.
	coin(
		'X-PLT',
		'Prussian mark (Teutonic Order)',
		[
			'Prussian mark',
			'Mark preußisch',
			'Teutonic Order',
			'Deutscher Orden',
			'Teutonic Knights',
			'Prussia',
			'Danzig',
			'Thorn'
		],
		'europe',
		[1374, 1528],
		'XAG'
	),
	// Dinars struck at Sijilmasa within two years of its capture, to the fall of Marrakesh in 1147. Spanish mints
	// joined only after the conquests of the 1090s (Album 2011, p. 79; R-207).
	coin(
		'X-XAM',
		'Almoravid dinar',
		[
			'dinar',
			'murabiti dinar',
			'marabotin',
			'morabitino',
			'maravedí',
			'Almoravids',
			'al-Andalus',
			'Morocco',
			'Sijilmasa'
		],
		'africa',
		[1058, 1147],
		'XAU',
		'Almoravid dinar'
	),
	coin(
		'X-INY',
		'Vijayanagara pagoda (varaha)',
		['varaha', 'hun', 'honnu', 'gadyana', 'pardao', 'pagoda', 'Vijayanagar', 'Karnata', 'Hampi'],
		'asia',
		[1336, 1646],
		'XAU',
		'Vijayanagara coinage'
	),
	// R-137. From the first staters, about 580 or 570 BCE (Kroll and Waggoner 1984, p. 339), to the last,
	// about 320 BCE (Milbank 1925, p. 49; Head, p. 397, has "350, or later"). None from 431 to 404 (R-207).
	coin(
		'X-XGA',
		'Aegina stater',
		[
			'stater',
			'turtle',
			'Aeginetan',
			'Aeginetan stater',
			'Aeginetic',
			'Aigina',
			'drachm',
			'obol',
			'ancient Greece'
		],
		'europe',
		[-579, -319],
		'XAG',
		'Coinage of Aegina'
	),
	// From about 570–560 BCE, Kraay's "most probable time" (Kroll and Waggoner 1984, p. 335), to Head's
	// last silver, before Aratus took the city in 243 BCE.
	coin(
		'X-XGK',
		'Corinthian stater',
		[
			'stater',
			'pegasus',
			'Pegasi',
			'colt',
			'polos',
			'Corinth',
			'Korinthos',
			'drachm',
			'ancient Greece'
		],
		'europe',
		[-569, -242],
		'XAG',
		'Stater'
	),
	// Dated by the city's era, year 1 (126/5 BCE) to 191 (65/66 CE).
	coin(
		'X-XTY',
		'Tyrian shekel',
		[
			'shekel',
			'sheqel',
			'Tyre',
			'Tyrian tetradrachm',
			'tetradrachm',
			'half-shekel',
			'Temple tax',
			'Phoenicia',
			'Jerusalem',
			'Judaea'
		],
		'asia',
		[-125, 66],
		'XAG',
		'Tyrian shekel'
	),
	// From the taking of Marrakesh, 1147, to the dynasty's end there, 1269 (Locatelli, pp. 33 and 42).
	coin(
		'X-XAK',
		'Almohad dinar',
		[
			'dinar',
			'masmudina',
			'massamutino',
			'mazmudina',
			'obole',
			'dobla',
			'Almohads',
			'al-Andalus',
			'Morocco'
		],
		'africa',
		[1147, 1269],
		'XAU',
		'Almohad dinar'
	),
	// The years its weight and fineness are sourced for; the kingdom struck bezants earlier too (data-starts.ts).
	coin(
		'X-XCB',
		'Crusader bezant',
		[
			'bezant',
			'Saracen bezant',
			'besantius saracenatus',
			'dinar suri',
			'Crusaders',
			'Kingdom of Jerusalem',
			'Acre',
			'County of Tripoli',
			'Outremer'
		],
		'asia',
		[1190, 1270],
		'XAU',
		'Bezant'
	),
	// The royal coinage with Leovigild's facing busts, of about 584, to the conquest of 711. The kingdom
	// struck tremisses in the emperors' names before, of no settled fineness.
	coin(
		'X-XVT',
		'Visigothic tremissis',
		[
			'tremissis',
			'tremis',
			'triens',
			'Visigoths',
			'Visigothic Kingdom',
			'Toledo',
			'Hispania',
			'Leovigild',
			'Spain',
			'Portugal'
		],
		'europe',
		[584, 711],
		'XAU',
		'Visigothic coinage'
	),
	// R-138. From the ordinance of 1497; replaced by the silver escudo of 10 reales in 1864.
	{
		...coin(
			'X-ESR',
			'Spanish real (de vellón)',
			[
				'real',
				'reales',
				'real de vellón',
				'real de vellon',
				'vellón',
				'maravedí',
				'maravedis',
				'Castile',
				'Spain',
				'Spanish Empire'
			],
			'europe',
			[1497, 1864],
			'XAG',
			'Spanish real',
			['ES']
		),
		economy: 'ES'
	},
	// From the first year of Pelc's table, two after the coin's, to the złoty of 30 grosz (data-starts.ts).
	coin(
		'X-PLK',
		'Kraków grosz',
		[
			'grosz',
			'groszy',
			'grosz krakowski',
			'półgrosz',
			'half-grosz',
			'kwartnik',
			'Cracow',
			'Krakow',
			'Kingdom of Poland',
			'Poland'
		],
		'europe',
		[1369, 1496],
		'XAG',
		'Kraków grosz'
	),
	// From the edict of 1755 to the new lira of 1816. Savoy counted in lire before (data-starts.ts).
	coin(
		'X-ITD',
		'Piedmontese lira',
		[
			'lira',
			'lire',
			'lira di Piemonte',
			'lira vecchia',
			'scudo',
			'Piedmont',
			'Savoy',
			'Turin',
			'Kingdom of Sardinia',
			'Italy'
		],
		'europe',
		[1755, 1815],
		'XAG',
		'Piedmontese scudo'
	),
	// From Tiberius's first tetradrachms, of his 7th year, to Diocletian's closing of Egypt's own coinage.
	coin(
		'X-EGR',
		'Roman Egyptian drachma',
		[
			'drachma',
			'drachm',
			'tetradrachm',
			'Alexandrian tetradrachm',
			'obol',
			'Alexandria',
			'Roman Egypt',
			'Aegyptus',
			'Egypt'
		],
		'africa',
		[20, 296],
		'XAG'
	),
	// R-139. From the first issue of 1160 to the Mongol conquest of the south in 1276, when the last
	// Song notes were redeemed at fifty to one guan of Zhongtong notes.
	coin(
		'X-CNH',
		'Song huizi (paper money)',
		[
			'huizi',
			'會子',
			'会子',
			'hui-tzu',
			'Account Notes',
			'guanzi',
			'關子',
			'Southern Song',
			'Song dynasty',
			'Lin’an',
			'Hangzhou'
		],
		'asia',
		[1160, 1276],
		'XAG',
		'Huizi (currency)',
		['CN']
	),
	// R-139. From the first issue of 1375 to the end of the Hongzhi reign (1505), after which the notes
	// "no longer had any significance in the monetary economy" (Peng, p. 577), though salaries were
	// still paid in them into the 17th century.
	coin(
		'X-CNP',
		'Ming baochao (paper money)',
		[
			'baochao',
			'寶鈔',
			'宝钞',
			'Da Ming baochao',
			'大明寶鈔',
			'Da Ming tongxing baochao',
			'大明通行寶鈔',
			'Great Ming Treasure Note',
			'Great Ming Treasure Certificate',
			'chao',
			'鈔',
			'guan',
			'貫',
			'Ming dynasty',
			'Hongwu'
		],
		'asia',
		[1375, 1505],
		'XAG',
		'Great Ming Treasure Note',
		['CN']
	),
	// R-139. From about 1750, when the louis d'or became Bremen's money, to 1 July 1872, when the
	// Taler Gold stopped being legal tender (de.wikipedia "Taler Gold").
	{
		...coin(
			'X-DEB',
			'Bremen thaler (Thaler Gold)',
			[
				'Thaler Gold',
				'Taler Gold',
				'Bremer Taler',
				'Bremen thaler',
				'thaler gold bremer Rechnung',
				'Louis d’or thaler',
				'Rixdollar',
				'grote',
				'groten',
				'schwaren',
				'Bremen',
				'Germany'
			],
			'europe',
			[1750, 1872],
			'XAU',
			'Bremen thaler'
		),
		economy: 'DE'
	},
	// R-139. From the first figure for its silver (Kelly's, of the 18th-century standard) to the Genevan
	// franc of 1 January 1839. French from 1798 to 1815, when the florin had no value (data-starts.ts).
	coin(
		'X-CHG',
		'Genevan florin',
		[
			'florin',
			'florins',
			'florin de Genève',
			'florin genevois',
			'sol',
			'sols',
			'denier',
			'livre courante',
			'patagon',
			'Geneva',
			'Genève',
			'Republic of Geneva',
			'Switzerland'
		],
		'europe',
		[1750, 1838],
		'XAG'
	),
	// R-139. The Konbaung kingdom's kyat of silver, weighed and assayed, from the dynasty's start (data-starts.ts);
	// from Mindon's coinage of 1857 a coin equal to the rupee, until the British conquest of 1885.
	coin(
		'X-MMS',
		'Burmese kyat (silver)',
		[
			'kyat',
			'ကျပ်',
			'tical',
			'tikal',
			'flowered silver',
			'yowet-ni',
			'pe',
			'Konbaung',
			'Ava',
			'Amarapura',
			'Mandalay',
			'Burma',
			'Myanmar'
		],
		'asia',
		[1752, 1885],
		'XAG',
		'Myanmar kyat',
		['MM']
	),
	// R-139. From the first year of Edvinsson's table to the daler of account of 4 marks (X-SED, 1534).
	coin(
		'X-SEM',
		'Swedish mark (mark penningar)',
		[
			'mark',
			'mark penningar',
			'mark örtug',
			'marca denariorum',
			'öre',
			'örtug',
			'penning',
			'penningar',
			'Sweden',
			'Finland'
		],
		'europe',
		[1277, 1533],
		'XAG'
	),
	// R-139. From Afonso III, who brought in reckoning in libras, soldos and dinheiros, to the real of
	// account of c. 1435 (X-PTR).
	coin(
		'X-PTL',
		'Portuguese libra',
		[
			'libra',
			'libras',
			'soldo',
			'soldos',
			'dinheiro',
			'dinheiros',
			'dinheiros novos',
			'Portugal',
			'Kingdom of Portugal'
		],
		'europe',
		[1248, 1434],
		'XAG',
		'Portuguese dinheiro'
	),
	// R-139. From Levon I's coronation, when the royal mint began striking silver, to the fall of Sis in 1375.
	coin(
		'X-AMT',
		'Cilician Armenian tram',
		[
			'tram',
			'trams',
			'dram',
			'takvorin',
			'tagvorin',
			'taccolino',
			'taccolini',
			'դրամ',
			'թագւորին',
			'Levon',
			'Hetoum',
			'Sis',
			'Ayas',
			'Laiazzo',
			'Cilicia',
			'Cilician Armenia',
			'Armenian Kingdom of Cilicia'
		],
		'asia',
		[1198, 1375],
		'XAG',
		'Armenian Kingdom of Cilicia'
	),
	// R-139. From Manuel I's first silver (Grierson: not John I, as Wroth had it) to the Ottoman conquest of 1461.
	coin(
		'X-XTA',
		'Trebizond asper',
		[
			'asper',
			'aspers',
			'aspron',
			'aspra',
			'aspra komnenata',
			'asper comnenatus',
			'aspri comnenati',
			'ἄσπρον',
			'Komnenian asper',
			'Trapezuntine asper',
			'Trebizond',
			'Trabzon',
			'Grand Komnenos',
			'Empire of Trebizond'
		],
		'asia',
		[1238, 1461],
		'XAG',
		'Empire of Trebizond'
	),
	// R-139. From Fakhruddin Mubarak Shah's independence (1338) to Akbar's conquest (1576). Bengal's governors struck
	// Delhi's tanka before, which X-INT covers.
	coin(
		'X-BDT',
		'Bengal Sultanate tanka',
		[
			'tanka',
			'taka',
			'tangka',
			't’ang-ka',
			'silver taka',
			'Bengal tanka',
			'Ilyas Shahi',
			'Husain Shahi',
			'Gaur',
			'Lakhnauti',
			'Sonargaon',
			'Pandua',
			'Bengal Sultanate'
		],
		'asia',
		[1338, 1576],
		'XAG',
		'Bengal Sultanate'
	)
];
