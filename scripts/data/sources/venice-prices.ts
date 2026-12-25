/**
 * Venice's prices, 1391–1789 (R-153): what a year's basket cost a household there, from the supplement of Buscemi and
 * Ridolfi, "The Decline of a Fully Matured Economy" (European Review of Economic History 30(3), 2026; Data.xlsx, sheet
 * "CPI", column "CPI Venice Baseline scenario"). Bread, legumes, meat, oil, wine, cloth, candles, lamp oil and firewood,
 * with fixed weights (table 4) and 5% for rent, for three adults' worth of eating.
 *
 * The sheet is in grams of silver. The authors turned prices in lire into silver with their own table (sheet "silver
 * content lira veneziana"), so dividing by that table gives lire back (derived), and an error in it cancels out. Checked: a
 * craftsman's daily wage in the same workbook, put back in lire, is 3.13 in 1606 to 1609, across the change of 1608.
 *
 * The baseline, not the other four baskets: the authors call it their "baseline specification" and keep its goods fixed.
 * The maize, household and historical baskets change what is bought over time, and the rent one is the baseline and 4.8%.
 *
 * What is estimated: bread everywhere, from wheat; wheat before 1550, where there is none, from Florence's; gaps in wine,
 * legumes, cloth and firewood from wheat, and in oil and candles from meat. The workbook doesn't mark the years.
 * Figure C4 shows, by decade, how much of the cost has prices of its own: nearly all from 1500 (85% in 1600–1619), about
 * 55–80% before, and about 5% in the 1430s and 1440s, which are left out here.
 *
 * Checked against wheat in Allen and Unger's database (yearly changes, same year): Udine 0.81 and Bassano 0.58 in
 * 1651–1789, Bassano 0.61 in 1550–1650, Modena 0.84 in 1527–49, Florence 0.47 in 1391–1549; lower a year either side.
 * The peaks are 1484, 1528, 1591–92, 1629 and 1649.
 *
 * The Terraferma's column isn't used: the lira was one money, and prices there were 11% lower on the whole and moved
 * with Venice's (0.94).
 */
import type { Tier, Year } from '../../../src/lib/domain/types.js';
import { book, citeText, doc, read, type Citation } from '../cite.js';

/** Venice, in lire; and the same basket in gold ducats. */
export const VENICE = 'IT-VE';
export const VENICE_DUCATS = 'IT-VED';
export const VENICE_FROM: Year = 1391;
/** From this year the authors have wheat of Venice's own. */
const VENICE_C_FROM: Year = 1550;
/** Almost nothing in these years has a price of its own. */
const NO_PRICES: [Year, Year] = [1430, 1449];

/** Grams of silver a year, 1391–1789. */
const GRAMS: number[] = [
	1269.5, 1191.3, 1159.4, 1092.6, 1041.7, 997.5, 1295.6, 1109.1, 1278.1, 1064.1, 1252.9, 1198.5,
	1246.9, 1192.6, 1189.6, 1068.9, 1304.4, 1330.7, 1149.2, 1116.3, 1136.6, 1087, 1330.5, 1011.2,
	1045.6, 1125.1, 1406, 1097.8, 1387.9, 1179.1, 1474.5, 1017.4, 1038.3, 983.8, 1129.1, 1025.5, 1009,
	977.5, 968.5, 996.9, 1088.3, 1127, 1030.1, 1023.6, 1039.7, 1094.3, 1036, 1038, 1100.1, 1124.7,
	1144.1, 1159.6, 992.4, 1021, 996.9, 995.4, 1024, 1037.6, 1026.3, 978, 1015.9, 997.8, 990.9,
	1279.3, 1084.2, 1083, 1081.8, 934.2, 978.1, 993.7, 1020.6, 945.2, 965.8, 1093, 1182.9, 1143.9,
	949.7, 982.9, 917.1, 909.3, 921.4, 877, 1040.9, 1054, 1022.4, 923.1, 1007.1, 1020, 874.7, 1060.8,
	799.8, 852.3, 1118.4, 2061.6, 1219.4, 1016.5, 958.1, 910.2, 1003.6, 972.4, 886.8, 842.5, 904,
	1026.7, 960.9, 1072, 1168.1, 951.6, 992.1, 1026.5, 982.2, 1005.3, 974.9, 1191.1, 1075.1, 881.5,
	987.3, 932.4, 978, 939.4, 1102, 1008.9, 1004.1, 906.9, 1102.2, 1208.5, 953.1, 857.3, 882.9, 784.3,
	807.7, 897.5, 965.4, 951, 951, 1150.3, 1445.6, 1535.3, 1278.3, 1069.6, 1148.6, 964.2, 1096.5,
	1257.9, 907.8, 883, 818, 924.7, 1460.7, 1275.5, 981.4, 951.8, 1080.3, 1108.1, 1064.3, 942.4,
	904.6, 1107, 1122.5, 1330.2, 1296.2, 1101, 1113.8, 1201.2, 1282.4, 1415.4, 1519.8, 1536.1, 1933.2,
	1697.8, 1424.8, 1677.6, 1445.3, 1588.2, 1727.9, 1476.7, 1257.1, 1426.8, 1958, 2022.8, 1888.2,
	1587.8, 1735.7, 1607, 1427.8, 1371.9, 1345.9, 1436.2, 1579, 1600.4, 1607.3, 1573.1, 1464.2,
	1428.2, 1527.8, 1772.6, 1836.1, 1680.1, 1692, 2149.8, 2714.6, 2662.3, 2014.3, 1964.1, 2102.7,
	2469.4, 2499.4, 2028, 1982.9, 2050.3, 2076, 1989.5, 1681.8, 1539.9, 1684.2, 1746.3, 1981.6,
	2051.5, 1886.2, 1605.6, 1514, 1815.6, 1831.4, 1770.9, 1797.5, 1775.6, 1832.5, 1861.8, 1848.2,
	1886.9, 1760.2, 1780.2, 1658, 1650.7, 1649.7, 1650.4, 1644.8, 2197.8, 2905.2, 2403.5, 2016.4,
	1785.5, 1774.1, 1415.1, 1535.2, 1598.5, 1500.9, 1411.2, 1273.1, 1237.2, 1473.1, 1547.9, 1538,
	1471.5, 1348.7, 1459.2, 1617, 1891.6, 2152.1, 2075, 1622.1, 1410.4, 1456.3, 1410.7, 1443.2,
	1567.9, 1487.8, 1400.5, 1259.5, 1391.4, 1416.8, 1332.1, 1458.2, 1494.8, 1421.2, 1260, 1347.6,
	1297.3, 1231.8, 1228.9, 1385.2, 1349.5, 1265.8, 1343.3, 1501.8, 1333.8, 1409.7, 1416.8, 1357.7,
	1346.9, 1281.3, 1181.1, 1164.1, 1309, 1435.8, 1366.6, 1238.4, 1110.3, 1160.9, 1305.9, 1322.4,
	1341.7, 1528, 1473.6, 1516.3, 1702.2, 1537.1, 1480.2, 1467.6, 1381.6, 1366.7, 1209.5, 1222.3,
	1210, 1271.5, 1274, 1267.8, 1368.1, 1584.1, 1386.6, 1236.5, 1330, 1382.8, 1449.6, 1539.1, 1484.9,
	1480.4, 1376.2, 1319, 1275.3, 1203.5, 1202.3, 1130.3, 1221.8, 1241.8, 1151.9, 1056.1, 1143.2,
	1262.1, 1204.2, 1169, 1213.5, 1289.5, 1204.5, 1321.5, 1371.7, 1218.6, 1201.8, 1308.2, 1407.8,
	1325.3, 1261.6, 1334.7, 1314.5, 1296, 1242.7, 1373.4, 1338.4, 1397.6, 1516.5, 1609.2, 1365.1,
	1210.7, 1175.2, 1299.6, 1251.2, 1372.9, 1527.4, 1489.6, 1323.5, 1223.3, 1186.7, 1444.7, 1547.1,
	1448.3, 1724, 1633.8, 1465.6, 1366.7, 1432.7, 1521.9, 1702.8, 1789, 1879.7, 1567.8, 1449.9,
	1556.2, 1576.8, 1566.9, 1474.6, 1572.9, 1685.8, 1631.3, 1680.2, 1537.8, 1670.8, 1734.4, 1783,
	1725.1
];

/**
 * Grams of silver in a lira, from each year to the next change: the workbook's sheet, which the article takes from Lane
 * and Mueller, Mueller, and Federico, Schulze and Volckart. Its 460 for 1790 is a slip and isn't used.
 */
export const LIRA_GRAMS: [Year, number][] = [
	[1391, 8.92],
	[1399, 8.64],
	[1407, 8.34],
	[1417, 7.706],
	[1421, 7.583],
	[1429, 7.29],
	[1443, 6.646],
	[1472, 6.18],
	[1517, 5.781],
	[1525, 5.151],
	[1562, 5.03],
	[1572, 4.292],
	[1608, 4.591],
	[1621, 3.591],
	[1635, 3.242],
	[1666, 3.1295],
	[1704, 2.723],
	[1733, 2.416]
];
const liraGrams = (y: Year) => LIRA_GRAMS.findLast(([from]) => from <= y)![1];

const URL = 'https://doi.org/10.1093/ereh/heag002';
export const VENICE_BASKET = book('buscemi-ridolfi-2026', 454, [
	'This is our baseline specification because it',
	'clearly indicates the purchasing power of urban and rural wages'
]);
export const VENICE_LIRA = book(
	'buscemi-ridolfi-2026',
	450,
	'The silver content of the liras are taken from Lane and Mueller'
);
const SUPPLEMENT = read(
	'Buscemi, T. and Ridolfi, L. (2026), supplement: Data.xlsx, sheets “CPI”, “silver content lira veneziana” and “Notes”; Online Appendix, C6',
	URL,
	[
		'CPI are expressend in grams of silver per year and stand for the total annual costs of the household.',
		'we extrapolate wheat prices in Venice and the Terraferma using wheat prices from Florence prior to 1550'
	]
);
const papadopoli = (quote: string) => doc('papadopoli-1893', quote);
const lazari = (quote: string | string[]) => doc('lazari-1851', quote);

/**
 * Lire to the gold ducat (zecchino), only where a source gives it for a run of years. Lazari's single years (14 lire in
 * 1623–24, 17 in 1688, 20 lire 5 soldi in 1706) are too far apart to compare with any other, so they only check the lira's
 * silver (VENLIRA_YEARLY, ancient.ts).
 */
const DUCAT: [from: Year, to: Year, lire: number, how: string, cite: Citation][] = [
	[
		1391,
		1398,
		3.975,
		'3 lire 19 soldi 6 piccoli',
		papadopoli('Il ducato valeva Lire 3 soldi 19 piccoli 6.')
	],
	[1399, 1407, 4.65, '93 soldi', papadopoli('Il ducato valeva 93 soldi.')],
	[1408, 1416, 4.8, '96 soldi', papadopoli('ed a oro Lire 48, cioè il ducato 96 soldi.')],
	[1417, 1428, 5, '100 soldi', papadopoli("Il ducato d'oro valeva soldi 100.")],
	[1429, 1443, 5.2, '104 soldi', papadopoli("Il ducato d'oro è ragguagliato a 104 soldi.")],
	[1444, 1471, 5.7, '114 soldi', papadopoli("Il ducato d'oro era salito a 114 soldi.")],
	[1472, 1472, 6.2, '124 soldi', papadopoli("Il ducato d'oro è ragguagliato a 124 soldi.")],
	[
		1473,
		1512,
		6.35,
		'6 lire 7 soldi, the middle of 6 lire 4 soldi to 6 lire 10 soldi',
		lazari('zecchino oscillò fra il valore di lire 6 e soldi 4 e quello di lire 6 e soldi 10')
	],
	[
		1716,
		1789,
		22,
		'22 lire',
		lazari('si tenne fermo per quasi un secolo al valore di lire 22 o soldi 440')
	]
];

/** Lazari's single years, and the coins he gives in lire: what checks the lira's silver. */
const SILVER_CHECKS = lazari([
	'Computandosi allora lo zecchino lire 14',
	"correva a' giorni del Contarini a lire 7 e soldi 5",
	'allora nella capitale lo zecchino andava a lire 17',
	"era valutato nelle tariffe lire 20 e soldi 5, e il ducato d'argento del peso di k. 110 a peggio 200 valeva lire 7 e soldi 4"
]);

export const VENICE_CITES = [
	{ label: 'The Venetian lira’s silver, 1623–1706 (check)', cite: SILVER_CHECKS },
	{ label: 'Venice prices 1391–1789 (basket)', cite: VENICE_BASKET },
	{ label: 'Venice prices 1391–1789 (lira’s silver)', cite: VENICE_LIRA },
	{ label: 'Venice prices 1391–1789 (supplement)', cite: SUPPLEMENT },
	...DUCAT.map(([from, , , , cite]) => ({ label: `Venice, the ducat in lire from ${from}`, cite }))
];

const note = (y: Year) =>
	`What a year of bread, legumes, meat, oil, wine, cloth, candles, firewood and rent cost a household in Venice (Buscemi and Ridolfi’s baseline basket). Published in silver, and put back in lire by the authors’ own silver content of the lira (derived). Bread is worked out from wheat.${
		y < VENICE_C_FROM
			? ' Before 1550, wheat without a price in Venice follows Florence’s, so single years are rough.'
			: ' Gaps in other goods follow wheat or meat.'
	} ${citeText(SUPPLEMENT)}`;

interface Price {
	year: Year;
	value: number;
	tier: Tier;
	note: string;
}

/** The basket in lire. */
export const VENICE_PRICES: Price[] = GRAMS.map((grams, i): Price => {
	const year = VENICE_FROM + i;
	return {
		year,
		value: grams / liraGrams(year),
		tier: year < VENICE_C_FROM ? 'D' : 'C',
		note: note(year)
	};
}).filter(({ year }) => year < NO_PRICES[0] || year > NO_PRICES[1]);

/** The same in gold ducats, for the years the ducat's value in lire is known. */
export const VENICE_DUCAT_PRICES: Price[] = VENICE_PRICES.flatMap((p) => {
	const rate = DUCAT.find(([from, to]) => from <= p.year && p.year <= to);
	if (!rate) return [];
	const [, , lire, how, cite] = rate;
	return [
		{
			...p,
			value: p.value / lire,
			note: `${p.note} In gold ducats at ${how} each (derived). ${citeText(cite)}`
		}
	];
});
