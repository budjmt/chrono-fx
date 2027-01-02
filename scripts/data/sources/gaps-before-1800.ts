/**
 * Years before 1800 that had no value (R-200, 2027-01-02; docs/research/m0-data-sources.md). The user's rule: a
 * year is filled at the lower tier when the evidence supports an honest estimate, and is left empty only
 * where practically nobody could convert at the rate.
 *
 * Three kinds: standards and rates from sources (`FOUND`), known values carried a little before or after the
 * year they are known for (`CARRIED`, all E), and gaps between two known values, which the app reads in
 * between (`REACH_TO`). `withGaps` adds them to the series of the other modules.
 */
import type { Tier, Year } from '../../../src/lib/domain/types.js';
import { book, citeText, doc, wiki, type Citation } from '../cite.js';
import type { AncientAnchor, AncientSeries } from './ancient.js';
import { TROY_OUNCE } from './bullion.js';

interface Found {
	id: string;
	years: [Year, Year];
	/** Grams of the metal in one unit; or `value`, units per unit of `hub`. */
	grams?: number;
	value?: number;
	low?: number;
	high?: number;
	hub?: string;
	tier: Tier;
	source: string;
	how: string;
	cites: Citation[];
}

/** A passage of a scanned text, which the check finds anywhere in it, with the pages it is on. */
const paged = (
	id: Parameters<typeof doc>[0],
	pages: string,
	quote: string | string[]
): Citation => {
	const c = doc(id, quote);
	return { ...c, citation: `${c.citation}, ${pages}` };
};

/** A Cologne mark, and Barcelona's by Botet i Sisó, in grams. */
const COLOGNE_MARK = 233.856;
const BARCELONA_MARK = 234.2743;
/** The Franks’ penny of 864–877 in this app (DENIER_STANDARDS in ancient.ts). */
const FRANKISH_LATE = 1.6014;
/** A Tower ounce in grams. */
const TOWER_OUNCE = 29.155;
/** A nokhod, 1/24 of the mithqal: Album's weights divide to it. */
const NOKHOD = 0.192;
/** The mark of silver in which the app reads the Danish mark (missing-currencies.ts). */
const SILVER_MARK = 210.48;

// ── Persia: the tūmān by Album's standards of the silver coinage ──────────────
const ALBUM = (page: number, quote: string | string[]) => book('album-2011', page, quote);
const tuman = (
	years: [Year, Year],
	nokhod: number,
	tier: Tier,
	how: string,
	cites: Citation[],
	range?: [number, number]
): Found => ({
	id: 'X-IRT',
	years,
	grams: nokhod * NOKHOD,
	...(range ? { low: range[0] * NOKHOD, high: range[1] * NOKHOD } : {}),
	hub: 'XAG',
	tier,
	source: 'album-2011',
	how: `${how} At 0.192 g to the nokhod that is ${Math.round(nokhod * NOKHOD)} g (derived, the silver taken as pure).`,
	cites
});
const NOKHOD_CITE = ALBUM(275, 'about 0.192g according to the present canonical mithqal of 4.61g');
const IRAN: Found[] = [
	tuman(
		[1501, 1517],
		9600,
		'C',
		'The first silver coins of the Safavids were struck at 9,600 nokhod to the tūmān.',
		[ALBUM(275, '1 toman = 9600 nokhod), used 907-923'), NOKHOD_CITE]
	),
	tuman(
		[1518, 1530],
		8100,
		'C',
		'The western mints struck 8,100 nokhod to the tūmān. The eastern ones kept to 9,600 or more until 1521.',
		[ALBUM(277, 'First western silver standard (1 toman = 8100 nokhod)'), NOKHOD_CITE],
		[8100, 10440]
	),
	tuman(
		[1531, 1540],
		6400,
		'C',
		'The western mints struck 6,400 nokhod to the tūmān, and the eastern ones 5,700.',
		[
			ALBUM(277, [
				'Second western standard (1 toman = 6400 nokhod)',
				'Second eastern standard (1 toman = 5700 nokhod)'
			]),
			NOKHOD_CITE
		],
		[5700, 6400]
	),
	tuman(
		[1541, 1546],
		5400,
		'C',
		'The western mints struck 5,400 nokhod to the tūmān, and the eastern ones 5,700.',
		[ALBUM(277, 'Third western standard (1 toman = 5400 nokhod)'), NOKHOD_CITE],
		[5400, 5700]
	),
	tuman([1547, 1552], 4800, 'C', 'The western mints struck 4,800 nokhod to the tūmān.', [
		ALBUM(277, 'Fourth western standard (1 toman = 4800 nokhod)'),
		NOKHOD_CITE
	]),
	tuman(
		[1553, 1566],
		3000,
		'C',
		'East and west struck 3,000 nokhod to the tūmān, until 1564 “or somewhat later”.',
		[ALBUM(277, 'Fifth western standard (1 toman = 3000 nokhod)'), NOKHOD_CITE]
	),
	tuman(
		[1567, 1595],
		2400,
		'C',
		'From about 1567 the whole country struck 2,400 nokhod to the tūmān.',
		[ALBUM(277, 'Sixth western standard (1 toman = 2400 nokhod)'), NOKHOD_CITE]
	),
	tuman(
		[1596, 1628],
		2000,
		'C',
		'Shah ʿAbbās I struck 2,000 nokhod to the tūmān to the end of his reign.',
		[ALBUM(279, 'Second standard (1 toman = 2000 nokhod), used 1005-1038'), NOKHOD_CITE]
	),
	tuman(
		[1695, 1710],
		1925,
		'C',
		'Sultan Husayn kept to his father’s 1,925 nokhod to the tūmān from 1105 to 1123 of the Muslim calendar.',
		[
			ALBUM(280, 'First standard (1 toman = 1925 nokhod, as in previous reign), used 1105-1123'),
			NOKHOD_CITE
		]
	),
	tuman(
		[1711, 1716],
		1800,
		'C',
		'Sultan Husayn struck 1,800 nokhod to the tūmān from 1123 to 1129.',
		[ALBUM(280, 'Second standard (1 toman = 1800 nokhod), used 1123-1129'), NOKHOD_CITE]
	),
	tuman([1717, 1717], 1400, 'C', 'Sultan Husayn struck 1,400 nokhod to the tūmān from 1129.', [
		ALBUM(281, 'Third standard (1 toman = 1400 nokhod), used 1129-1135'),
		NOKHOD_CITE
	]),
	tuman(
		[1719, 1737],
		1400,
		'C',
		'The tūmān was 1,400 nokhod until 1150 of the Muslim calendar. Isfahan struck 1,200 in the siege of 1722, and so did its Afghan rulers until 1729.',
		[
			ALBUM(281, 'Third standard (1 toman = 1400 nokhod), used 1129-1135'),
			ALBUM(282, 'until once again lowered to the 1200-nokhod by Nadir Shah in 1150'),
			NOKHOD_CITE
		],
		[1200, 1400]
	),
	tuman(
		[1738, 1767],
		1200,
		'C',
		'Nadir Shah lowered the tūmān to 1,200 nokhod in 1150 of the Muslim calendar, and it stayed there until 1181.',
		[
			ALBUM(290, '1200-nokhod standard used generally throughout Iran from 1150 to 1181'),
			NOKHOD_CITE
		]
	)
];

// ── Poland: the złoty of 30 grosz in the 17th century ─────────────────────────
const MIKOLAJCZYK = (page: number, quote: string | string[]) =>
	book('mikolajczyk-1980', page, quote);
const TALAR = 25.225;
const POLAND: Found[] = [
	{
		id: 'X-PLO',
		years: [1601, 1615],
		grams: 3.77 * 5,
		tier: 'C',
		source: 'mikolajczyk-1980',
		how: 'Five szóstaks of 6 grosz by the mint ordinance of 1604, 3.77 g of silver each: 18.9 g to the złoty of 30 grosz (derived). The single grosz held less.',
		cites: [MIKOLAJCZYK(14, '4,468 0,844 3,770')]
	},
	{
		id: 'X-PLO',
		years: [1616, 1618],
		grams: 3.123 * 5,
		tier: 'C',
		source: 'mikolajczyk-1980',
		how: 'Five szóstaks by the ordinance of 1616, 3.123 g of silver each: 15.6 g to the złoty (derived).',
		cites: [MIKOLAJCZYK(14, '3,844 0,812 3,123')]
	},
	{
		id: 'X-PLO',
		years: [1619, 1622],
		grams: 10,
		low: 9.29,
		high: 10,
		tier: 'C',
		source: 'mikolajczyk-1980',
		how: 'Twenty półtoraks of 1½ grosz by the ordinance of 1619, 0.5 g of silver each: 10 g to the złoty (derived). The ort of 1621, at 16 grosz, gives 9.3 g.',
		cites: [MIKOLAJCZYK(14, ['1,230 0,406 0,500', '7,207 0,687 4,955'])]
	},
	{
		id: 'X-PLO',
		years: [1623, 1626],
		grams: 9.145,
		tier: 'C',
		source: 'mikolajczyk-1980',
		how: 'Five szóstaks by the ordinance of 1623, 1.829 g of silver each: 9.1 g to the złoty (derived).',
		cites: [MIKOLAJCZYK(14, '4,036 0,453 1,829')]
	},
	{
		id: 'X-PLO',
		years: [1627, 1662],
		grams: TALAR / 3,
		tier: 'C',
		source: 'mikolajczyk-1980',
		how: 'The talar of 1627, 25.225 g of silver, passed for 3 złoty: 8.4 g (derived). The coins of copper struck from 1659 passed for less.',
		cites: [MIKOLAJCZYK(14, '28,829 0,875 25,225'), MIKOLAJCZYK(35, 'Kurs rynkowy monet polskich')]
	},
	{
		id: 'X-PLO',
		years: [1663, 1687],
		grams: TALAR / 6,
		low: TALAR / 6,
		high: TALAR / 3.5,
		tier: 'C',
		source: 'mikolajczyk-1980',
		how: 'The talar of 25.225 g passed for 6 złoty in the copper money people mostly held: 4.2 g (derived). In silver money it was 3½ złoty.',
		cites: [MIKOLAJCZYK(35, '3:15/6:00 3:18/7:00')]
	},
	{
		id: 'X-PLO',
		years: [1688, 1697],
		grams: TALAR / 7,
		low: TALAR / 7,
		high: TALAR / 3.6,
		tier: 'C',
		source: 'mikolajczyk-1980',
		how: 'The talar of 25.225 g passed for 7 złoty in copper money: 3.6 g (derived). In silver money it was 3 złoty 18 grosz.',
		cites: [MIKOLAJCZYK(35, '3:15/6:00 3:18/7:00')]
	},
	{
		id: 'X-PLO',
		years: [1698, 1700],
		grams: TALAR / 7.5,
		low: TALAR / 7.5,
		high: TALAR / 4,
		tier: 'C',
		source: 'mikolajczyk-1980',
		how: 'The talar of 25.225 g passed for 7½ złoty in copper money: 3.36 g (derived). In silver money it was 4 złoty.',
		cites: [MIKOLAJCZYK(35, '4:00/7:15 4:00/8:00')]
	}
];

// ── Castile: the maravedí of account, 1252–1311 ───────────────────────────────
const OLMOS = (page: number, quote: string | string[]) => book('francisco-olmos-2003', page, quote);
const maravedi = (
	years: [Year, Year],
	grams: number,
	tier: Tier,
	how: string,
	page: number,
	quote: string | string[]
): Found => ({
	id: 'X-ESM',
	years,
	grams,
	tier,
	source: 'francisco-olmos-2003',
	how,
	cites: [OLMOS(page, quote)]
});
const CASTILE: Found[] = [
	maravedi(
		[1252, 1264],
		23.4,
		'C',
		'Ninety burgaleses, the pennies that made a maravedí, held 23.4 g of silver.',
		290,
		'90 burgaleses contenían 23,4 gramos de plata'
	),
	maravedi(
		[1265, 1277],
		15.3,
		'C',
		'Ninety of the new pennies of 1265 held 15.3 g of silver, a third less than the burgaleses.',
		291,
		'90 dineros alfonsíes sólo contenían 15,3 gramos de plata'
	),
	maravedi(
		[1278, 1281],
		3.3,
		'D',
		'The blanca of 1278 held about 0.22 g of silver, and fifteen made a maravedí of account: 3.3 g (derived).',
		293,
		'Contenía unos 0,22 gramos de plata'
	),
	maravedi(
		[1282, 1285],
		4.68,
		'C',
		'Fifteen of the blancas seisenas of 1282, a maravedí of account, held 4.68 g of silver.',
		294,
		'15 blancas seisenas tenían 4,68 gramos de plata'
	),
	maravedi(
		[1286, 1302],
		4,
		'D',
		'Ten of Sancho IV’s cornados, a maravedí of account, held at most 4 g of silver.',
		294,
		'tendrían como máximo 4 gramos de plata'
	)
];

// ── Genoa, Venice and Milan before their grossi ───────────────────────────────
const DESIMONI = (page: number, quote: string | string[]) => book('desimoni-1887', page, quote);
const genoa = (
	years: [Year, Year],
	soldo: number,
	tier: Tier,
	page: number,
	quote: string
): Found => ({
	id: 'X-ITG',
	years,
	grams: soldo * 20,
	tier,
	source: 'desimoni-1887',
	how: `Genoa’s soldo held ${soldo} g of fine silver, by Desimoni’s reckoning from the documents: ${(soldo * 20).toFixed(1)} g to the lira of 20 (derived).`,
	cites: [DESIMONI(page, quote)]
});
const PAPADOPOLI = (quote: string | string[]): Citation => ({
	...doc('papadopoli-1893', quote),
	citation:
		'Papadopoli Aldobrandini, N. (1893). Le monete di Venezia, vol. 1, the catalogue of coins'
});
const venice = (
	years: [Year, Year],
	title: number,
	weight: number,
	tier: Tier,
	quote: string | string[],
	extra = ''
): Found => ({
	id: 'X-XVL',
	years,
	grams: title * weight * 240,
	tier,
	source: 'papadopoli-1893',
	how: `Venice’s denaro weighed about ${weight} g at ${Math.round(title * 1000)} thousandths: ${(title * weight * 240).toFixed(1)} g of silver to the lira of 240 (derived).${extra}`,
	cites: [PAPADOPOLI(quote)]
});
const ITALY: Found[] = [
	genoa([1139, 1171], 4.396, 'C', 181, 'Così un soldo dovea contenere di fino gr. 4.396'),
	genoa([1172, 1200], 4.176, 'C', 198, '4.176'),
	genoa([1201, 1219], 3.947, 'D', 198, '3.947. ma probabilmente anche meno'),
	genoa([1220, 1240], 3.259, 'D', 198, '3.259'),
	genoa([1241, 1251], 3.162, 'C', 198, 'resta fino 3.162'),
	venice(
		[970, 1023],
		0.26,
		1.139,
		'D',
		['970-1024?', 'titolo 0,260 circa. Peso, grani veneti 22 (grammi 1,139)'],
		' The coin has no name on it, and Papadopoli’s dates for it are uncertain.'
	),
	venice(
		[1024, 1038],
		0.26,
		1.035,
		'C',
		'titolo 0,260 circa. Peso, grani veneti 20 (grammi 1,035)'
	),
	venice(
		[1039, 1055],
		0.25,
		0.931,
		'C',
		'titolo 0,250 circa (1). Peso, grani veneti 18 (grammi 0,931)'
	),
	venice(
		[1056, 1056],
		0.25,
		0.828,
		'D',
		'titolo vario da 0,250 a 0,220 (1). Peso decrescente',
		' It fell to half that weight by 1125.'
	),
	venice(
		[1125, 1125],
		0.22,
		0.414,
		'D',
		'grani veneti 16 ad 8 (grammi 0,828 a 0,414)',
		' It is the lightest of the coins struck from 1056 to 1125.'
	),
	venice(
		[1178, 1192],
		0.27,
		0.362,
		'C',
		'titolo 0,270 circa (7). Peso, grani veneti 7 (grammi 0,362)'
	),
	venice(
		[1193, 1199],
		0.25,
		0.362,
		'C',
		'titolo 0,250 circa (10). Peso, grani veneti 7 (grammi 0,362)'
	),
	{
		id: 'X-ITM',
		years: [774, 863],
		value: 1 / 240,
		hub: 'X-XFD',
		tier: 'D',
		source: 'mulazzani-1888',
		how: 'Two hundred and forty of the Franks’ pennies, which Charlemagne had struck at Milan too.',
		cites: [
			doc('itwikisource-mulazzani-1888', 'Il denaro di Carlo Magno coniato in Italia a Milano')
		]
	},
	{
		id: 'X-ITM',
		years: [864, 887],
		grams: FRANKISH_LATE * 240,
		tier: 'D',
		source: 'mulazzani-1888',
		how: 'Two hundred and forty of the Franks’ pennies of 864–877, 1.6 g of silver each (derived), carried to the end of the Carolingian kings in Italy.',
		cites: [
			doc('itwikisource-mulazzani-1888', 'Il denaro di Carlo Magno coniato in Italia a Milano')
		]
	},
	...(
		[
			[[1027, 1039], 0.72, 'D', 'denari di Corrado II (0,720 grammi)', 'Conrad II’s', 0.72],
			[[1056, 1105], 0.52, 'D', 'Enrico IV (0,520 grammi)', 'Henry IV’s', 0.52],
			[[1162, 1185], 0.5, 'D', 'circa 0,500 grammi per esemplare', 'Frederick I’s imperiali', 0.5]
		] as const
	).map(([years, g, tier, quote, whose]): Found => ({
		id: 'X-ITM',
		years: [...years],
		grams: g * 240,
		tier,
		source: 'gianazza-2013',
		how: `${whose} Milanese pennies held about ${g.toFixed(2)} g of silver, by assays of the 19th century: ${(g * 240).toFixed(0)} g to the lira of 240 (derived).`,
		cites: [book('gianazza-2013', 29, quote)]
	}))
];

// ── Catalonia, Valencia and Majorca ───────────────────────────────────────────
const BOTET = (pages: string, quote: string | string[]) => paged('botet-1908', pages, quote);
const CAMPANER = (pages: string, quote: string | string[]) => paged('campaner-1879', pages, quote);
/** A penny of tern: a quarter of silver of 11½ dineros, 216 to the mark; the croat of 1285 was 12 of them. */
const TERN_LLIURA = (BARCELONA_MARK / 216) * 0.25 * (11.5 / 12) * 240;
const CATALONIA: Found[] = [
	{
		id: 'X-ESB',
		years: [801, 863],
		value: 1 / 240,
		hub: 'X-XFD',
		tier: 'D',
		source: 'botet-1908',
		how: 'Two hundred and forty of the Franks’ pennies: Barcelona was taken by them in 801 and struck their money.',
		cites: [BOTET('p. 4', 'doscentesquarantava part de la lliura')]
	},
	{
		id: 'X-ESB',
		years: [864, 877],
		grams: FRANKISH_LATE * 240,
		tier: 'D',
		source: 'botet-1908',
		how: 'Two hundred and forty of the Franks’ pennies of 864–877, 1.6 g of silver each (derived).',
		cites: [BOTET('p. 4', 'doscentesquarantava part de la lliura')]
	},
	{
		id: 'X-ESB',
		years: [1000, 1000],
		grams: (3.9 * 20) / 6,
		hub: 'XAU',
		tier: 'D',
		source: 'botet-1908',
		how: 'A deed of 1000 puts the gold mancus at six sous. It weighed a little under 4 g, taken as 3.9 g of fine gold: 13 g to the lliura of 20 sous (derived).',
		cites: [BOTET('p. 31', ['mancús en sis sous', 'poc menys de 4 grams'])]
	},
	{
		id: 'X-ESB',
		years: [1054, 1065],
		grams: (3.9 * 20) / 7,
		hub: 'XAU',
		tier: 'D',
		source: 'botet-1908',
		how: 'An ounce of gold, seven mancuses, was fifty sous, and a mancus seven sous: 11.1 g of gold to the lliura (derived, the mancus taken as 3.9 g of fine gold).',
		cites: [
			BOTET('p. 43', [
				'valia cinquanta sous de la moneda de plata corrent',
				'El mancús valia set sous en 1062'
			])
		]
	},
	{
		id: 'X-ESB',
		years: [1128, 1173],
		grams: (3.6865 * 20) / 7,
		hub: 'XAU',
		tier: 'D',
		source: 'botet-1908',
		how: 'The Almoravid dinar was reckoned at seven sous almost throughout: 10.5 g of gold to the lliura (derived, at the app’s 3.69 g of gold to the dinar).',
		cites: [BOTET('p. 57', 'quasi constantment en set sous')]
	},
	{
		id: 'X-ESB',
		years: [1174, 1179],
		grams: (BARCELONA_MARK / 648) * 240,
		tier: 'C',
		source: 'botet-1908',
		how: 'Alfonso I’s first pennies, 54 sous to the mark at 4 dineros in 12, held 0.361 g of silver each: 87 g to the lliura (derived).',
		cites: [BOTET('p. 28', '4 diners; talla, 54 sous')]
	},
	{
		id: 'X-ESB',
		years: [1180, 1207],
		grams: 0.442 * 240,
		tier: 'C',
		source: 'botet-1908',
		how: 'The pennies from 1180, 44 sous to the mark of silver at 4 dineros in 12, held 0.442 g of silver each: 106 g to the lliura (derived).',
		cites: [BOTET('p. 28', 'Lley, 4 diners; talla, 44 sous o 628 diners per marc de plata')]
	},
	{
		id: 'X-ESB',
		years: [1208, 1257],
		grams: 0.222 * 240,
		tier: 'C',
		source: 'botet-1908',
		how: 'The pennies of doblenc, at 2 dineros in 12, held 0.222 g of silver each: 53 g to the lliura (derived). They were ordered at the old coins’ value in 1208 but passed at half of it.',
		cites: [
			BOTET('p. 39', ['dos diners y de talla 88 sous per marc', 'solament 0,222 són de plata'])
		]
	},
	{
		id: 'X-ESB',
		years: [1258, 1412],
		grams: TERN_LLIURA,
		tier: 'C',
		source: 'botet-1908',
		how: 'The pennies of tern, a quarter silver and 216 to the mark, held 0.26 g each: 62.4 g to the lliura (derived). The croat of 1285, 3.118 g of silver at twelve pennies, gives the same.',
		cites: [
			BOTET('pp. 42–43', [
				'a la talla de 72 sous el marc de plata',
				'solament la quarta part es de plata'
			])
		]
	},
	{
		id: 'X-ESB',
		years: [1413, 1444],
		grams: TERN_LLIURA,
		low: TERN_LLIURA * (12 / 18),
		high: TERN_LLIURA,
		tier: 'D',
		source: 'botet-1908',
		how: 'The croat was still twelve pennies by Barcelona’s privilege: 62.4 g to the lliura (derived). At Perpignan it passed for eighteen from 1413, which makes 41.6 g.',
		cites: [BOTET('pp. 250–251', 'croat al fur de 12 diners de tern')]
	},
	{
		id: 'X-ESB',
		years: [1445, 1460],
		grams: TERN_LLIURA * (12 / 18),
		low: TERN_LLIURA * (12 / 18),
		high: TERN_LLIURA * (12 / 15),
		tier: 'C',
		source: 'botet-1908',
		how: 'The croat of 3.118 g of silver passed for eighteen pennies, for a time for fifteen: 41.6 g to the lliura (derived). At the twenty-four of later years it is the 31.2 g of 1491.',
		cites: [
			BOTET('pp. 250–251', [
				'corria a raó de 18 diners',
				'correguessin pel valor de 18 diners la peça'
			])
		]
	},
	{
		id: 'X-ESV',
		years: [1247, 1346],
		grams: TERN_LLIURA,
		tier: 'C',
		source: 'botet-1908',
		how: 'James I’s coin of 1247 was of three dineros in twelve, in silver of eleven and a half, 18 sous to the mark: 0.26 g a penny, 62.4 g to the lliura (derived, at Barcelona’s mark).',
		cites: [
			BOTET('pp. 46–47', ['que fos de tres diners de lley', 'de talla de divuyt sous els diners'])
		]
	},
	{
		id: 'X-ESY',
		years: [1300, 1378],
		grams: ((BARCELONA_MARK / 60) * (11 / 12) * 240) / 16,
		tier: 'C',
		source: 'campaner-1879',
		how: 'The silver real of 1300, sixty to the mark at 11 dineros in 12, was sixteen pennies: 53.7 g to the lliura of 240 (derived, at Barcelona’s mark). In 1304 it passed for twenty-two for a year.',
		cites: [
			CAMPANER('p. 112', [
				'liga ó ley de once dineros',
				'valiendo cada uno de ellos diez y seis dineros'
			])
		]
	},
	{
		id: 'X-ESY',
		years: [1379, 1421],
		grams: (BARCELONA_MARK / 60) * (11 / 12) * 10,
		tier: 'C',
		source: 'campaner-1879',
		how: 'In 1379 the silver real was raised to twenty-four pennies: 35.8 g to the lliura (derived).',
		cites: [CAMPANER('p. 144', 'Pedro IV aumentó el valor del real de plata á 24 dineros')]
	},
	{
		id: 'X-ESY',
		years: [1422, 1499],
		grams: (BARCELONA_MARK / 72) * (10 / 12) * 10,
		tier: 'D',
		source: 'campaner-1879',
		how: 'From 1422 the real was struck seventy-two to the mark at 10 dineros in 12. At the same twenty-four pennies that is 27.1 g to the lliura (derived), close to the 26.9 g of 1500.',
		cites: [CAMPANER('pp. 153–154', 'de 11 dineros á 10 justos')]
	}
];

// ── Prussia in the Seven Years' War ───────────────────────────────────────────
const SCHROTTER = (pages: string, quote: string | string[]) =>
	paged('schrotter-1910', pages, quote);
const thaler = (
	years: [Year, Year],
	foot: number,
	tier: Tier,
	how: string,
	page: string,
	quote: string | string[],
	range?: [number, number]
): Found => ({
	id: 'X-DET',
	years,
	grams: COLOGNE_MARK / foot,
	...(range ? { low: COLOGNE_MARK / range[0], high: COLOGNE_MARK / range[1] } : {}),
	tier,
	source: 'schrotter-1910',
	how: `${how} A mark of 233.856 g at ${foot} thalers is ${(COLOGNE_MARK / foot).toFixed(2)} g (derived).`,
	cites: [SCHROTTER(page, quote)]
});
const PRUSSIA: Found[] = [
	thaler(
		[1757, 1758],
		14,
		'D',
		'The standard was officially still 14 thalers to the mark of silver, though the mints already struck lighter coins, some at 18.',
		'pp. 25–26',
		'Die Prägung von Szoftaten nach 18-Talerfuß',
		[18, 14]
	),
	thaler(
		[1759, 1760],
		19.75,
		'C',
		'From the start of 1759 the coins were 19¾ thalers to the mark, and debts of these years were later paid on that footing. From September 1760 worse coins with Saxony’s stamp took over, many struck by Prussia while it occupied Saxony.',
		'p. 163',
		'Die Zeit von Anfang 1759 bis zum 1. September 1760'
	),
	thaler(
		[1761, 1762],
		30,
		'D',
		'The coins that now filled the country were struck at 30 thalers to the mark, and some at 40.',
		'p. 155',
		'vom 30- und 40-Talerfuß zum 14-Talerfuß',
		[40, 30]
	),
	thaler(
		[1763, 1763],
		19.75,
		'C',
		'From March 1763 the mints struck 19¾ thalers to the mark again, as a step back to 14.',
		'p. 155',
		'die Zeit vom 1. März 1763'
	)
];

// ── Ireland's base money ──────────────────────────────────────────────────────
const IRELAND: Found[] = [
	{
		id: 'X-IEO',
		years: [1467, 1470],
		grams: 3 * TOWER_OUNCE * 0.925,
		hub: 'XAG',
		tier: 'C',
		source: 'simon-1810',
		how: 'An act of 1467 struck ten double groats of eight pence from an ounce of silver, twice the old value: three ounces to the pound, 80.9 g (derived, with a Tower ounce of 29.155 g at 925 thousandths). It was undone in 1470.',
		cites: [
			doc('simon-1810', [
				'to pass in Ireland for eight pence',
				'Ten such pieces to go to the ounce',
				'from three shillings and four pence the ounce, to six shillings and eight pence'
			])
		]
	},
	{
		id: 'X-IEO',
		years: [1552, 1560],
		grams: ((TROY_OUNCE * 12) / 2) * (3 / 12),
		hub: 'XAG',
		tier: 'C',
		source: 'simon-1810',
		how: 'Mary’s and Elizabeth’s first Irish shillings were forty to the pound troy, three ounces fine in twelve: 46.7 g of silver to the pound (derived). Edward VI’s last Irish coin was as base, so it is counted from 1552.',
		cites: [
			{
				...doc('simon-1810', [
					'at the rate of three ounces fine, and nine ounces allay, forty to go to the pound',
					'at the rate of forty shilling* to the lb. troy, and three ounces fine'
				]),
				citation:
					'Lindsay, J. (1839). A View of the Coinage of Ireland, years 1554 and 1558 (bound in the same scan as Simon’s Essay)'
			}
		]
	},
	{
		id: 'X-IEO',
		years: [1601, 1603],
		value: 3,
		low: 1.05,
		high: 4,
		hub: 'GBP',
		tier: 'D',
		source: 'simon-1810',
		how: 'Elizabeth I had base money made for Ireland in 1601 to pay her army in the war there. By law it was nearly at par with sterling, and refusing it was punishable. In 1603 it was cut to a third, which a proclamation called “the verie true value”: 3 Irish pounds to the pound sterling (derived). In 1604 it fell to a quarter.',
		cites: [doc('simon-1810', ['to be called downe', 'which is the verie true value of them'])]
	},
	{
		id: 'X-IEO',
		years: [1604, 1606],
		value: 4 / 3,
		hub: 'GBP',
		tier: 'D',
		source: 'simon-1810',
		how: '1.333 Irish pounds to the pound sterling (derived): the rate of 1607, sixteen pence Irish to the English shilling, carried back to the better coin that replaced the base money.',
		cites: [doc('simon-1810', 'English Shillings should pass in this kingdom for sixteen pence')]
	}
];

// ── The Danish mark and the Norwegian penny ───────────────────────────────────
const EDVINSSON = (page: number, quote: string | string[]) =>
	book('edvinsson-2010-ch3', page, quote);
const danish = (
	years: [Year, Year],
	grams: number,
	tier: Tier,
	how: string,
	page: number,
	quote: string
): Found => ({
	id: 'X-DKM',
	years,
	grams,
	tier,
	source: 'edvinsson-2010-a31',
	how,
	cites: [EDVINSSON(page, quote)]
});
const norwegian = (
	years: [Year, Year],
	marks: number,
	tier: Tier,
	page: number,
	quote: string
): Found => ({
	id: 'X-NOP',
	years,
	grams: SILVER_MARK / (marks * 240),
	tier,
	source: 'edvinsson-2010-a31',
	how: `${marks} Norwegian marks of pennies to a mark of silver: ${(SILVER_MARK / (marks * 240)).toFixed(2)} g a penny (derived, with 240 pennies to the mark and a mark of silver of 210.5 g).`,
	cites: [EDVINSSON(page, quote)]
});
const NORDIC: Found[] = [
	danish(
		[1386, 1386],
		0.625 * 52.5,
		'D',
		'The Danish mark was valued at 0.625 marks of Lübeck, which then held 50–55 g of silver: 32.8 g (derived).',
		92,
		'in 1386 the Danish mark was valued at only 0.625 marks of'
	),
	danish(
		[1406, 1406],
		0.75 * 46,
		'D',
		'The Danish mark was valued at 0.75 marks of Lübeck, which held 46 g of silver from 1401: 34.5 g (derived).',
		92,
		'in 1406 at 0.75 marks of Lübeck'
	),
	danish(
		[1480, 1480],
		SILVER_MARK / 14,
		'D',
		'Fourteen marks in Danish hvide were a mark of silver: 15 g (derived, with a mark of silver of 210.5 g).',
		118,
		'1 mark lödig = 14 mark'
	),
	danish(
		[1493, 1493],
		28.08 / 2,
		'D',
		'Two marks of old Danish hvide were a Rhenish gulden, here 28.08 g of silver as for 1503: 14 g (derived).',
		118,
		'= 1 Rhinish gulden'
	),
	norwegian([1275, 1285], 3, 'D', 117, '1275 3 Norwegian mark'),
	norwegian([1299, 1326], 4.5, 'D', 117, '1299 4.5 (1) Norwegian mark'),
	norwegian([1350, 1359], 4.72, 'D', 117, '4.44-5 (0.8-1) Norwegian mark'),
	norwegian([1360, 1387], 6, 'D', 118, '2nd half of 14th century 6 (1) Norwegian mark')
];

// ── Smaller sets ──────────────────────────────────────────────────────────────
const akce = (
	years: [Year, Year],
	grams: number,
	tier: Tier,
	how: string,
	page: number,
	quote: string
): Found => ({
	id: 'X-UAC',
	years,
	grams,
	hub: 'XAG',
	tier,
	source: 'album-2011',
	how,
	cites: [ALBUM(page, quote)]
});
/** Korea's yang by the government's own accounts: taels of silver against yang of coin. */
const YANG_TAEL = 37.5;
const yang = (
	year: Year,
	perTael: number,
	tier: Tier,
	how: string,
	id: 'mangi-yoram-4' | 'mangi-yoram-5',
	quote: string[]
): Found => ({
	id: 'X-KRJ',
	years: [year, year],
	grams: YANG_TAEL / perTael,
	tier,
	source: 'mangi-yoram-1808',
	how: `${how} ${perTael.toFixed(2)} yang to the tael of silver of 37.5 g: ${(YANG_TAEL / perTael).toFixed(1)} g (derived, the silver taken as pure).`,
	cites: [doc(id, quote)]
});
/** A Chinese embassy's cost in silver and in coin, and the whole in coin: what the silver was counted at. */
const embassy = (year: Year, silver: number, coin: number, all: number, quote: string[]) =>
	yang(
		year,
		(all - coin) / silver,
		'D',
		`Receiving a Chinese embassy cost ${silver.toLocaleString('en')} taels of silver and ${coin.toLocaleString('en')} yang, ${all.toLocaleString('en')} yang in all. The book gives the year only in the sixty-year cycle, read here as ${year} (inference).`,
		'mangi-yoram-5',
		quote
	);
const KOREA: Found[] = [
	yang(
		1752,
		3122.7 / 1561.35,
		'C',
		'The Board of Taxation kept a yearly 1,561.35 taels of silver and set aside 3,122.7 yang of coin in their place.',
		'mangi-yoram-4',
		[
			'以銀子一千五百六十一兩三錢五分代納矣',
			'壬申。因銀子出來之愆期',
			'其代錢三千一百二十二兩七錢磨鍊'
		]
	),
	yang(
		1769,
		2.6,
		'C',
		'The Board of Taxation took 2.6 yang of coin for each tael of silver due.',
		'mangi-yoram-4',
		['己丑。又因倭懇', '本銀每兩代錢二兩六錢式']
	),
	embassy(1776, 6750, 69_875, 88_007, [
		'丙申。銀六千七百五十兩。錢六萬九千八百七十五兩。',
		'都折價錢八萬八千七兩'
	]),
	embassy(1777, 6200, 64_073, 82_567, [
		'丁酉。銀六千二百兩。錢六萬四千七十三兩。',
		'都折價錢八萬二千五百六十七兩'
	]),
	embassy(1784, 7540, 69_684, 98_642, [
		'甲辰。銀七千五百四十兩。錢六萬九千六百八十四兩。',
		'都折價錢九萬八千六百四十二兩'
	])
];

// ── Africa and the Indian Ocean: travellers' rates ───────────────────────────
/** Gold in 300 Portuguese reais of 1517–38 in this app, in grams. */
const DRACHM_OF_300_REAIS = 2.634;
/** Silver in the French livre of 1699 and 1700 in this app, the mean, in grams. */
const LIVRE_1700 = 7.1;
const TRAVELLERS: Found[] = [
	{
		id: 'X-ETS',
		years: [1520, 1527],
		grams: DRACHM_OF_300_REAIS / 6.5,
		low: DRACHM_OF_300_REAIS / 7,
		high: ((DRACHM_OF_300_REAIS / 300) * 400) / 5,
		hub: 'XAU',
		tier: 'D',
		source: 'alvares-1881',
		how: 'At the emperor’s court six or seven bars of salt were worth a drachm of gold, and in winter five. Alvares puts the drachm at 300 reais, and once at a cruzado (400). The middle, 6.5 bars to 300 reais, is 0.41 g of gold (derived). Where the salt was dug, 120 or 130 bars were worth a drachm.',
		cites: [
			paged('alvares-1881', 'p. 99', [
				'a hundred and thirty stones are worth a drachm',
				'is worth three hundred reals, according to our account',
				'six or seven stones are worth a drachm'
			])
		]
	},
	{
		id: 'X-ETS',
		years: [1699, 1700],
		grams: (3 * LIVRE_1700) / 10,
		hub: 'XAG',
		tier: 'C',
		source: 'poncet-1709',
		how: 'At Gondar ten bars of salt were worth three French livres: 2.1 g of silver a bar, at the livre’s 7.1 g (derived).',
		cites: [
			paged('poncet-1709', 'pp. 55–56', ['which they call Amouli', 'worth three French Livres'])
		]
	},
	{
		id: 'X-MLC',
		years: [1510, 1526],
		grams: 28.3 / (6 + 2 / 3) / 400,
		tier: 'D',
		source: 'leo-africanus-1896',
		how: 'At Timbuktu 400 shells were worth a ducat, and six and two thirds of its gold pieces weighed an ounce: 0.0106 g of gold a shell, at an ounce of 28.3 g (derived, the ducat taken as that piece, of fine gold). Leo was there about 1510 and wrote in 1526.',
		cites: [
			paged('leo-africanus-1896-3', 'p. 825', [
				'fower hundred of which shels are worth a ducate',
				'sixe peeces of their golden coine with two third parts weigh an ounce'
			]),
			wiki('Leo Africanus', 'best known for his 1526 book')
		]
	},
	{
		id: 'X-INY',
		years: [1336, 1509],
		grams: 2.887,
		low: 2.887,
		high: 4.25,
		tier: 'E',
		source: 'major-1857',
		how: 'The coin of 1510–65, 2.887 g of gold, carried back to the first kings. Abd-er-Razzak found a coin of this name in 1443, of gold mixed with alloy and about a mithqal in weight, which at 4.25 g is the most it can have held.',
		cites: [
			paged('major-1857', 'p. 26', ['made of gold mixed with alloy', 'varahah weighs about one'])
		]
	},
	{
		id: 'X-IDS',
		years: [1416, 1462],
		grams: 0.39526,
		low: 0.39526,
		high: 0.035 * 37.3 * 0.7,
		hub: 'XAU',
		tier: 'E',
		source: 'ma-huan-1451',
		how: 'The coin of 1511–15, 0.395 g of gold, carried back. Ma Huan, who came with the Chinese fleets, describes the gold coin of these years as seven tenths fine. The weight he gives, 0.035 of a liang, would be 0.91 g of gold (derived), the most it can have held.',
		cites: [doc('ma-huan-1451', ['以七成淡金鑄造', '官秤三分五釐'])]
	}
];

const OTHERS: Found[] = [
	...TRAVELLERS,
	...KOREA,
	akce(
		[1441, 1479],
		0.75,
		'D',
		'The first khans’ akçe weighed about 0.75 g, counted as pure silver (inference).',
		225,
		'AR akçe (about 0.75g)'
	),
	{
		...akce(
			[1596, 1643],
			0.33,
			'D',
			'Ghazi Giray II (1588–1608) brought back good silver and cut the akçe to 0.33 g, counted as pure (inference). The year isn’t given, and 1596 is taken, the start of his second reign. Well-kept coins weigh 0.24–0.25 g, the low end.',
			226,
			'Debased silver was replaced by good silver'
		),
		low: 0.24,
		high: 0.33
	},
	akce(
		[1644, 1665],
		0.28,
		'D',
		'The akçe weighed 0.28 g, counted as pure silver (inference).',
		226,
		'AR akçe (0.28g)'
	),
	akce(
		[1666, 1677],
		1.4 / 5,
		'D',
		'The beşlik of five akçes weighed 1.4 g: 0.28 g an akçe (derived, counted as pure silver).',
		226,
		'AR beşlik (1.40g)'
	),
	akce(
		[1678, 1691],
		1.28 / 5,
		'D',
		'The beşlik of five akçes weighed 1.28 g: 0.256 g an akçe (derived, counted as pure silver).',
		226,
		'AR beşlik (1.28g)'
	),
	akce(
		[1692, 1716],
		1.05 / 5,
		'D',
		'The beşlik of five akçes weighed 1.05 g: 0.21 g an akçe (derived, counted as pure silver).',
		227,
		'AR beşlik (1.05g)'
	),
	akce(
		[1717, 1749],
		0.8 / 5,
		'D',
		'The beşlik of five akçes weighed about 0.8 g: 0.16 g an akçe (derived, counted as pure silver).',
		227,
		'AR beşlik (about 0.80g)'
	),
	{
		...akce(
			[1750, 1774],
			0.8 / 5,
			'E',
			'The beşlik’s 0.8 g is carried on: 0.16 g an akçe (derived). It is the most it can have held, as the silver was debased more and more from about 1750.',
			225,
			'debasement of the alloy from about 1750 onwards'
		),
		low: 0.04,
		high: 0.16
	},
	{
		id: 'X-XKB',
		years: [1327, 1359],
		grams: 7.6,
		low: 7,
		high: 8.2,
		tier: 'D',
		source: 'album-2011',
		how: 'The dinar of six dirhams weighed about 8 g from 1322, and 7 to 8.2 g under Buyan Quli Khan (1348–1359). The middle is used, counted as pure silver (inference).',
		cites: [ALBUM(216, 'AR dinar (7.0-8.2g)')]
	},
	{
		id: 'X-XAH',
		years: [1235, 1258],
		grams: 2.8,
		tier: 'D',
		source: 'album-2011',
		how: 'The last caliphs’ restored silver dirham kept to about 2.8 g, counted as pure silver (inference). Few dirhams were struck in the two centuries before.',
		cites: [ALBUM(49, 'adhere rather strictly to a weight of about 2.8g for the full dirham')]
	},
	{
		id: 'X-XHF',
		years: [1250, 1434],
		grams: 4.76,
		tier: 'E',
		source: 'hafsid-dinar',
		how: 'No coin of these years was weighed. The dinar was 4.78 g before them and 4.75 g after, so 4.76 g is used, counted as pure gold (inference).',
		cites: []
	},
	{
		id: 'X-CHZ',
		years: [1550, 1599],
		grams: 27.5 / 1.8,
		low: 27 / 2,
		high: 28 / 1.8,
		tier: 'E',
		source: 'wiki-zurich-thaler',
		how: 'The Zurich thaler of 27–28 g of silver, from the 16th century, was 72 schillings, and the gulden 40: 15.3 g (derived). The same page also calls it two gulden. Its years are taken as the later 16th century.',
		cites: [
			wiki('Zürich thaler', [
				'The Taler was a large silver coin equivalent to 72 Schilling or 2 Gulden',
				'Taler coins consisted of 27 to 28 grams of silver'
			])
		]
	},
	{
		id: 'X-CHZ',
		years: [1701, 1779],
		grams: COLOGNE_MARK / 22,
		tier: 'D',
		source: 'wiki-zurich-thaler',
		how: 'In the 18th century the gulden was 1/22 of a Cologne mark of silver: 10.63 g (derived).',
		cites: [wiki('Zürich thaler', 'a gulden worth 1⁄22 of a Cologne mark')]
	},
	{
		id: 'X-ESN',
		years: [1194, 1243],
		grams: (80.32 / 240) * (9 / 15),
		tier: 'E',
		source: 'ibanez-navarra-2',
		how: 'Fifteen old sanchetes were nine deniers tournois in 1244: 0.20 g of silver (derived, at the tournois of 1258), carried back to the start of Sancho VII’s reign.',
		cites: [book('ibanez-navarra-2', 176, '15 sanchetes viejos = 8 sanchetes nuevos = 9 torneses')]
	},
	{
		id: 'X-ESN',
		years: [1244, 1244],
		grams: (80.32 / 240) * (9 / 8),
		tier: 'D',
		source: 'ibanez-navarra-2',
		how: 'Eight new sanchetes were nine deniers tournois in 1244: 0.38 g of silver (derived, at the tournois of 1258).',
		cites: [book('ibanez-navarra-2', 176, '15 sanchetes viejos = 8 sanchetes nuevos = 9 torneses')]
	},
	...(
		[
			[
				1678,
				200,
				'D',
				'At first a nyang of silver was set at 200 mun, two yang.',
				'은 1냥당 200문으로 정해졌다'
			],
			[
				1679,
				400,
				'D',
				'Among the people a nyang of silver had risen to 400 mun, four yang.',
				'은 1냥당 400문으로'
			],
			[
				1680,
				800,
				'D',
				'Among the people a nyang of silver had risen to 800 mun, eight yang.',
				'은 1냥당 800문으로'
			]
		] as const
	).map(([year, mun, tier, how, quote]): Found => ({
		id: 'X-KRJ',
		years: [year, year],
		grams: 37.5 / (mun / 100),
		hub: 'XAG',
		tier,
		source: 'sillokwiki-sangpyeong',
		how: `${how} That is ${(37.5 / (mun / 100)).toFixed(2)} g of silver to the yang (derived, the nyang taken as 37.5 g).`,
		cites: [doc('sillokwiki-sangpyeong', quote)]
	})),
	{
		id: 'X-XTB',
		years: [1763, 1792],
		grams: 4.05,
		low: 2.7,
		high: 5.4,
		hub: 'XAG',
		tier: 'E',
		source: 'wiki-tibet-money',
		how: 'Tibet used Nepal’s coins and tangkas like them, of about 5.4 g in mixed silver. Nepal’s new Shah kings wanted one good coin to pass for two of the Malla kings’ old ones, and Tibet’s government refused. The old coins are taken to have held between half of it and all: 4.05 g, the middle.',
		cites: [
			wiki('Historical money of Tibet', [
				'silver coins which weighed about 5.4 grams',
				'one new mohar for two of the old adulterated silver coins',
				'the Tibetan Government did not accept these terms'
			])
		]
	},
	{
		id: 'X-TNC',
		years: [-263, -240],
		grams: 7.2 * 0.3,
		hub: 'XAU',
		tier: 'D',
		source: 'wiki-carthaginian-currency',
		how: 'A triple shekel of 21.6 g at 30% gold, struck in Sicily in the First Punic War: 2.16 g of gold a shekel (derived).',
		cites: [wiki('Carthaginian currency', ['a triple shekel', 'with a gold content of 30%'])]
	},
	{
		id: 'X-CNW',
		years: [860, 907],
		grams: 37.3 / 1000,
		tier: 'D',
		source: 'peng-1994',
		how: 'Silver was about 1,000 cash an ounce through the 9th century: 0.0373 g a cash (derived, with an ounce of 37.3 g). It is held to the end of the Tang. The gold price used for 836–859 reads as twice as much silver, since gold was cheap in China.',
		cites: [
			book(
				'peng-1994',
				282,
				'Over the course of the ninth century, the price of silver was around 1,000 cash per ounce'
			)
		]
	},
	{
		id: 'X-PTI',
		years: [1750, 1792],
		value: 1.25,
		hub: 'X-PTR',
		tier: 'D',
		source: 'acoriano-oriental-2023',
		how: 'A silver coin of 240 réis on the mainland passed for 300 in the islands: 1.25 island réis to the real (derived). The records begin in 1750, but the practice grew stronger from 1794.',
		cites: [
			doc('acoriano-oriental-2023', [
				'uma moeda de prata girava por 240 reis, aqui, a mesma moeda, girava por 300',
				'Os primeiros registos datam de 1750'
			])
		]
	},
	{
		id: 'X-CNW',
		years: [-117, -80],
		grams: 0.0245,
		hub: 'XAU',
		tier: 'D',
		source: 'peng-1994',
		how: 'Ten thousand cash to the catty of gold (245 g), which Peng gives for Emperor Wu’s time: 0.0245 g of gold (derived).',
		cites: [
			{
				// The PDF's pages run one behind the book's in this chapter.
				...book('peng-1994', 111, 'one catty of gold for ten-thousand cash'),
				citation:
					'Peng Xinwei (1994). A Monetary History of China (E. H. Kaplan, Trans.). Center for East Asian Studies, Western Washington University, p. 112'
			}
		]
	}
];

const FOUND: Found[] = [
	...IRAN,
	...POLAND,
	...CASTILE,
	...ITALY,
	...CATALONIA,
	...PRUSSIA,
	...IRELAND,
	...NORDIC,
	...OTHERS
];

// ── Known values carried on or back ───────────────────────────────────────────
/** From the point that holds in year `at`, on to `to` or back to it. */
const CARRIED: [id: string, at: Year, to: Year, alone?: 'alone'][] = [
	// Not joined to 1368 through the Yuan, which used paper.
	['X-CNW', 1225, 1275, 'alone'],
	['X-AFB', -214, -149],
	['X-AFB', -214, -246],
	['X-AGS', 1685, 1716],
	['X-AGS', 1717, 1731],
	['X-AGS', 1746, 1732],
	['X-ATP', 1354, 1305],
	['X-BBS', 1652, 1640],
	['X-BBS', 1685, 1715],
	['X-BRA', 1642, 1669],
	['X-BRA', 1697, 1670],
	['X-BRP', 1653, 1670],
	['X-BRP', 1688, 1671],
	['X-BRP', 1740, 1749],
	['X-CLT', 1790, 1799],
	['X-CNB', 1630, 1648],
	['X-CNH', 1169, 1160],
	['X-CNH', 1264, 1275],
	['X-CNO', -195, -135],
	['X-CNO', -213, -255],
	['X-CNQ', 1147, 1107],
	['X-CNQ', 1210, 1215],
	['X-CNW', 0, 58],
	['X-CNZ', 1346, 1350],
	['X-CZG', 1500, 1547],
	['X-DEA', 1386, 1372],
	['X-DEF', 1349, 1300],
	['X-DEO', 1000, 1100],
	['X-DEO', 1000, 962],
	['X-DKC', 1714, 1713],
	['X-DKM', 1325, 1385],
	['X-ESB', 1000, 950],
	['X-ESB', 870, 927],
	['X-ESV', 1351, 1347],
	['X-ETS', 1520, 1613],
	['X-ETS', 1700, 1614],
	['X-ETS', 1700, 1740],
	['X-ETS', 1769, 1741],
	['X-ETS', 1769, 1799],
	['X-HUA', 1105, 1045],
	['X-HUA', 1105, 1166],
	['X-IDC', 1648, 1615],
	['X-IDC', 1648, 1669],
	['X-IDG', 1620, 1602],
	['X-IDM', 1599, 1530],
	['X-IDS', 1513, 1463],
	['X-IDS', 1513, 1520],
	['X-IEO', 1543, 1551],
	['X-INC', 960, 890],
	['X-ING', 460, 517],
	['X-INW', 1349, 1299],
	['X-INW', 1349, 1398],
	['X-INW', 1513, 1463],
	['X-INW', 1513, 1565],
	['X-INW', 1670, 1619],
	['X-INY', 1540, 1646],
	['X-ITP', 1283, 1202],
	['X-JPK', 721, 712],
	['X-JPK', 722, 728],
	['X-KHM', 1720, 1770],
	['X-KRC', 1200, 1051],
	['X-KRJ', 1784, 1799],
	['X-MAF', 1700, 1664],
	['X-MAI', 1633, 1631],
	['X-MAI', 1685, 1686],
	['X-MAM', 1700, 1672],
	['X-MLC', 1352, 1324],
	['X-MLC', 1352, 1402],
	['X-MLC', 1520, 1460],
	['X-MLC', 1520, 1575],
	['X-MLC', 1725, 1650],
	['X-MYC', 1511, 1456],
	['X-NGC', 1700, 1650],
	['X-NOP', 1066, 1116],
	['X-OTK', 1692, 1688],
	['X-RSM', 1343, 1395],
	['X-THC', 1690, 1688],
	['X-TNC', -250, -190],
	['X-UAC', 1570, 1595],
	['X-USF', 1785, 1788],
	['X-USH', 1791, 1790],
	['X-USK', 1759, 1748],
	['X-USL', 1776, 1764],
	['X-USM', 1823, 1792],
	['X-USW', 1655, 1710],
	['X-VER', 1595, 1589],
	['X-VER', 1595, 1605],
	['X-XAH', 900, 1049],
	['X-XBD', 1571, 1621],
	['X-XCO', 1013, 1031],
	['X-XDF', 1803, 1793],
	['X-XGZ', 1569, 1619],
	['X-XHF', 1450, 1574],
	['X-XIS', -42, -57],
	['X-XIS', -42, 20],
	['X-XKB', 1340, 1370],
	['X-XKS', 1827, 1777],
	['X-XLP', 1258, 1203],
	['X-XLT', 1258, 1203],
	['X-XMK', -405, -462],
	['X-XNB', 15, -58],
	['X-XNB', 55, 105],
	['X-XSB', 1583, 1530],
	['X-XSC', 735, 799],
	['X-XSH', 1755, 1784],
	['X-XSK', 838, 888],
	['X-XVL', 1000, 953],
	['X-XVT', 710, 711],
	['X-XYP', 1728, 1635],
	['X-XYU', 15, -49]
];

// ── Gaps between two known values, read in between ────────────────────────────
const REACH_TO: Record<string, number> = {
	'X-AMT': 20,
	'X-AOZ': 100,
	'X-ATP': 6,
	'X-BRA': 16,
	'X-BRP': 40,
	'X-CHZ': 125,
	'X-CNB': 125,
	'X-CNH': 30,
	'X-CZG': 50,
	'X-DKM': 60,
	'X-ESB': 100,
	'X-ESN': 110,
	'X-IDG': 6,
	'X-IDM': 100,
	'X-INP': 50,
	'X-ITM': 145,
	'X-ITO': 95,
	'X-JPC': 20,
	'X-JPK': 75,
	'X-LKR': 3,
	'X-MAF': 60,
	'X-MAM': 60,
	'X-MUL': 6,
	'X-MXQ': 25,
	'X-NJC': 5,
	'X-NOP': 30,
	'X-PHK': 15,
	'X-PYH': 150,
	'X-RSM': 115,
	'X-UAC': 60,
	'X-USL': 25,
	'X-XCO': 75,
	'X-XCT': 5,
	'X-XGH': 60,
	'X-XGZ': 60,
	'X-XMK': 45,
	'X-XOV': 5,
	'X-XRP': 100,
	'X-XSH': 55,
	'X-XSK': 30,
	'X-XTA': 85,
	'X-CNQ': 65,
	'X-KHM': 75,
	'X-KRJ': 75,
	'X-XTB': 10
};

/** Points these replace: the tūmān of 1552, whose gold coin "worth about 200 dinars" would make gold 5 times silver, and the ʿabbāsī's weights of 1695–1767, undated or carried, for which Album has dated standards. */
const REPLACED: Record<string, Year[]> = { 'X-IRT': [1552, 1706, 1720.5, 1746.5, 1759] };

const foundAnchor = (f: Found): AncientAnchor => {
	const [from, to] = f.years;
	const of = (n: number) => (f.grams === undefined ? n : TROY_OUNCE / n);
	const range =
		f.low !== undefined && f.high !== undefined
			? [of(f.low), of(f.high)].sort((a, b) => a - b)
			: undefined;
	return {
		year: (from + to) / 2,
		span: (to - from) / 2,
		value: of(f.grams ?? f.value!),
		...(range ? { low: range[0]!, high: range[1]! } : {}),
		tier: f.tier,
		source: f.source,
		note: [f.how, ...f.cites.map((c) => citeText(c))].join(' '),
		...(f.hub ? { hub: f.hub } : {})
	};
};

const first = (a: AncientAnchor) => a.year - a.span;
const last = (a: AncientAnchor) => a.year + a.span;
const yearName = (y: Year) => (y <= 0 ? `${1 - y} BCE` : y < 1000 ? `${y} CE` : `${y}`);

function carried(id: string, at: Year, to: Year, anchors: AncientAnchor[]): AncientAnchor {
	const a = anchors.find((x) => first(x) <= at && at <= last(x));
	if (!a) throw new Error(`gaps-before-1800: ${id} has no point in ${at}`);
	const on = to > at;
	const [from, until] = on ? [last(a) + 1, to] : [to, first(a) - 1];
	if (from > until) throw new Error(`gaps-before-1800: ${id} ${at} → ${to} carries nothing`);
	return {
		...a,
		year: (from + until) / 2,
		span: (until - from) / 2,
		tier: 'E',
		note: `No figure is known for these years. This is the one for ${yearName(on ? last(a) : first(a))}, carried ${on ? 'on' : 'back'}. ${a.note}`
	};
}

/** The series of the other modules with these points added. */
export function withGaps(series: AncientSeries[]): AncientSeries[] {
	const seen = new Set(series.map((s) => s.id));
	const ids = new Set([...FOUND.map((f) => f.id), ...CARRIED.map(([id]) => id)]);
	const added = [...ids]
		.filter((id) => !seen.has(id))
		.map((id): AncientSeries => ({ id, hub: 'XAG', reach: 0, anchors: [] }));
	return [...series, ...added].map((s) => {
		// A point in the series' own hub names none, or it wouldn't be joined to its neighbours.
		const found = FOUND.filter((f) => f.id === s.id)
			.map(foundAnchor)
			.map(({ hub, ...a }) => (hub && hub !== s.hub ? { ...a, hub } : a));
		const moves = CARRIED.filter(([id]) => id === s.id);
		const reach = Math.max(s.reach, REACH_TO[s.id] ?? 0);
		const joined = (a: AncientAnchor): AncientAnchor => {
			if (!REACH_TO[s.id] || !a.alone) return a;
			const rest = { ...a };
			delete rest.alone;
			return rest;
		};
		if (!found.length && !moves.length && !REACH_TO[s.id]) return s;
		const known = [
			...s.anchors.filter((a) => !REPLACED[s.id]?.includes(a.year)).map(joined),
			...found
		];
		const anchors = [
			...known,
			...moves.map(([id, at, to, alone]) => ({
				...carried(id, at, to, known),
				...(alone ? { alone: true as const } : {})
			}))
		].sort((a, b) => a.year - b.year);
		const old = new Set(s.anchors.map((a) => a.year));
		const fresh = new Set(anchors.filter((a) => !old.has(a.year)));
		anchors.forEach((a, i) => {
			const next = anchors[i + 1];
			if (next && (fresh.has(a) || fresh.has(next)) && last(a) >= first(next))
				throw new Error(
					`gaps-before-1800: ${s.id} has two points in ${first(next)} (${first(a)}–${last(a)}, ${first(next)}–${last(next)})`
				);
		});
		return { ...s, reach, anchors };
	});
}

export const GAPS_BEFORE_1800_CITES = FOUND.flatMap((f) =>
	f.cites.map((cite) => ({ label: `GAPS ${f.id} ${f.years.join('–')}`, cite }))
);
