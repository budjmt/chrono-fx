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
import { book, doc, read, wiki } from '../cite.js';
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

/** Head has no staters from 456 BCE, when Athens took the island; those after 404 are not valued. */
export const AEGINA_STANDARDS: Standard[] = [
	{
		years: [-579, -430],
		grams: 194 * GRAIN * 0.96,
		tier: 'C',
		how: '194 grains troy (12.57 g) at 0.960 fine, an average of analyses published in 1899: 12.07 g of silver (derived).',
		cites: [doc('head-1911-aegina', 'Stater, 194 grs. Drachm, 97 grs.'), HILL],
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
	coin(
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
	// From Shaw's first standard to the imperial mark.
	coin(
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
	// Dinars struck at Sijilmasa within two years of its capture, to the fall of Marrakesh in 1147.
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
	// R-137. From the first staters, about 580 or 570 BCE (Kroll and Waggoner 1984, p. 339), to the
	// expulsion of the Aeginetans in 431 BCE (Head, p. 397). Coins after their return in 404 are left out.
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
		[-579, -430],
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
	)
];
