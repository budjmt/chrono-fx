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
import { book, citeText, doc, read, wiki, type Citation } from '../cite.js';
import type { AncientAnchor, AncientSeries } from './ancient.js';
import { LUBECK_MARK_STANDARDS } from './before-1800.js';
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
			ALBUM(281, 'First standard (1 toman = 1925 nokhod, as in previous reign), used 1105-1123'),
			NOKHOD_CITE
		]
	),
	tuman(
		[1711, 1716],
		1800,
		'C',
		'Sultan Husayn struck 1,800 nokhod to the tūmān from 1123 to 1129.',
		[ALBUM(281, 'Second standard (1 toman = 1800 nokhod), used 1123-1129'), NOKHOD_CITE]
	),
	tuman([1717, 1717], 1400, 'C', 'Sultan Husayn struck 1,400 nokhod to the tūmān from 1129.', [
		ALBUM(282, 'Third standard (1 toman = 1400 nokhod), used 1129-1135'),
		NOKHOD_CITE
	]),
	tuman(
		[1719, 1737],
		1400,
		'C',
		'The tūmān was 1,400 nokhod until 1150 of the Muslim calendar. Isfahan struck 1,200 in the siege of 1722, and so did its Afghan rulers until 1729.',
		[
			ALBUM(282, 'Third standard (1 toman = 1400 nokhod), used 1129-1135'),
			ALBUM(283, 'until once again lowered to the 1200-nokhod by Nadir Shah in 1150'),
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
			ALBUM(291, '1200-nokhod standard used generally throughout Iran from 1150 to 1181'),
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
		years: [878, 991],
		grams: 1.2 * 240,
		tier: 'E',
		source: 'crusafont-2013',
		how: 'The penny had fallen to 1.2 g of silver by the end of the Franks’ direct rule, and kept that weight through the 10th century: 288 g to the lliura of 240 (derived). None of Barcelona’s own pennies is known from these years.',
		cites: [
			book('crusafont-2013', 14, [
				'at the end of the period of direct Carolingian intervention they fell to 1.2g',
				'This system was maintained during the tenth century'
			])
		]
	},
	{
		id: 'X-ESB',
		years: [992, 999],
		grams: 1.2 * 240,
		low: 0.35 * 240,
		high: 1.2 * 240,
		tier: 'E',
		source: 'crusafont-2013',
		how: 'Count Ramon Borrell’s first penny, of good silver, weighed about 1.2 g: 288 g to the lliura of 240 (derived). At some date between 992 and 1000 a new penny of 0.35 g at most replaced it, which makes 84 g.',
		cites: [
			book(
				'crusafont-2013',
				14,
				'Towards the end of the tenth century the denier suffered a sharp reduction in weight'
			),
			read(
				'Balaguer, A. M. La moneda del comtat de Barcelona. In Catalunya romànica (Enciclopèdia Catalana)',
				'https://www.enciclopedia.cat/catalunya-romanica/la-moneda-del-comtat-de-barcelona',
				[
					'L’aspecte és de bona plata i el pes voreja els 1, 2 g',
					'es pot suposar un pes volgut màxim de 0, 35 g'
				]
			)
		]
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
/** The Spanish dollar, 25.56 g of silver. */
const PATACA = 25.56;
/** What gold was worth in silver about 1524 in this app, by weight. */
const GOLD_IN_SILVER_1524 = 11.25;
/**
 * A bar of salt round Gondar: about 1524 in grams of gold, by Alvares's 119.5 to the drachm at Corcora and Almeida's ratio of
 * 90 at the first markets to 27.5 in Dembiya; then in silver by Almeida, Poncet and Bruce's time (8 to the thaler).
 */
const SALT_1524 = DRACHM_OF_300_REAIS / ((119.5 * 27.5) / 90);
const SALT_1630 = PATACA / 27.5;
const SALT_1700 = (3 * LIVRE_1700) / 10;
const SALT_1770 = 23.39 / 8;
const ALMEIDA = paged('almeida-1954-44', 'p. 44', [
	'In the first they give 80 or 100 for a drime',
	'in Dambeâ 25, 30'
]);
/**
 * Silver between two known values, in steps of under 3%, for series whose points the app doesn't join so far apart. The salt
 * bar's joins only 10 years, so that years after 1800 between quite different rates stay empty.
 */
function slide(
	id: string,
	source: string,
	[from, to]: [Year, Year],
	[start, end]: [number, number],
	between: string,
	hub = 'XAG'
): Found[] {
	const steps = Math.ceil(Math.abs(Math.log(end / start)) / 0.03);
	const edge = (i: number) => from + Math.round((i * (to + 1 - from)) / steps);
	return Array.from({ length: steps }, (_, i): Found => ({
		id,
		years: [edge(i), edge(i + 1) - 1],
		grams: start * (end / start) ** ((i + 0.5) / steps),
		hub,
		tier: 'E',
		source,
		how: `No figure is known for these years. The value is read between those of ${between}.`,
		cites: []
	}));
}
const LEYTEN = (page: number, quote: string | string[]) => book('leyten-2004', page, quote);
const HAFSID_WEIGHTS = doc('ons-is-22', [
	'approximate weights 4.7',
	'No gold coins issued by him are known'
]);
const TRAVELLERS: Found[] = [
	{
		id: 'X-ETS',
		years: [1520, 1527],
		grams: SALT_1524,
		low: DRACHM_OF_300_REAIS / ((130 * 30) / 80),
		high: DRACHM_OF_300_REAIS / 6.5,
		hub: 'XAU',
		tier: 'E',
		source: 'alvares-1881',
		how: 'An estimate for the land round Gondar, which Alvares gives no rate for. At Corcora, a day from the salt, about 120 bars were worth a drachm of gold, of 300 reais. In the 1620s the bar was worth 3.3 times as much round Gondar as at the first markets (Almeida: 25 to 30 to the drachm, against 80 to 100), so about 37 bars to the drachm are taken here: 0.07 g of gold (derived). At the emperor’s court, far to the south, six or seven bars were worth a drachm. That is the high end.',
		cites: [
			paged('alvares-1881', 'p. 99', [
				'a hundred and thirty stones are worth a drachm',
				'is worth three hundred reals, according to our account',
				'it already is worth five or six stones less',
				'six or seven stones are worth a drachm'
			]),
			ALMEIDA
		]
	},
	...slide(
		'X-ETS',
		'almeida-1954',
		[1528, 1623],
		[SALT_1524 * GOLD_IN_SILVER_1524, SALT_1630],
		'about 1524 and about 1630, for the land round Gondar'
	),
	{
		id: 'X-ETS',
		years: [1624, 1633],
		grams: SALT_1630,
		low: PATACA / 30,
		high: PATACA / 25,
		hub: 'XAG',
		tier: 'C',
		source: 'almeida-1954',
		how: 'In Dembiya, where Gondar was founded soon after, 25 to 30 bars of salt were worth a drachm of gold or a pataca, the Spanish dollar: at 27.5, 0.93 g of silver a bar (derived). Near the salt it was 80 to 100 to the pataca, and in the far south-west 6 to 10. Almeida was in Ethiopia from 1624 to 1633.',
		cites: [ALMEIDA, wiki('Dembiya', 'on the north-east Gondar, the metropolis')]
	},
	...slide(
		'X-ETS',
		'almeida-1954',
		[1634, 1698],
		[SALT_1630, SALT_1700],
		'about 1630 and 1700, for the land round Gondar'
	),
	{
		id: 'X-ETS',
		years: [1699, 1700],
		grams: SALT_1700,
		hub: 'XAG',
		tier: 'C',
		source: 'poncet-1709',
		how: 'At Gondar ten bars of salt were worth three French livres: 2.1 g of silver a bar, at the livre’s 7.1 g (derived).',
		cites: [
			paged('poncet-1709', 'pp. 55–56', ['which they call Amouli', 'worth three French Livres'])
		]
	},
	...slide(
		'X-ETS',
		'almeida-1954',
		[1701, 1768],
		[SALT_1700, SALT_1770],
		'1700 and 1770, for the land round Gondar'
	),
	{
		id: 'X-INY',
		years: [1336, 1509],
		grams: (52.4 * 0.0648 * 20.25) / 24,
		low: (52.4 * 0.0648 * 20.25) / 24,
		high: 52.4 * 0.0648,
		tier: 'D',
		source: 'ganesh-2009',
		how: 'The varaha weighed 52.4 grains from the founding of the kingdom. A coin of Bukka I (1356–77), 51 or 52 grains, bears it out. Its fineness isn’t recorded, so that of 1510–65 is taken, 20¼ carats: 2.87 g of gold (derived). Abd-er-Razzak in 1443 says only that the gold was mixed with alloy, so pure gold is the high end.',
		cites: [
			paged('ganesh-2009', 'pp. 24–26', [
				'the weight of the varaha had become established at 52.4 grains (3.4 gm)'
			]),
			paged('elliot-1886', 'p. 95', 'weighing fifty-one or fifty-two grains'),
			paged('major-1857', 'p. 26', 'made of gold mixed with alloy')
		]
	},
	{
		id: 'X-INY',
		years: [1616, 1646],
		value: 3 / 5,
		low: 3 / 5,
		high: 3 / 4,
		hub: 'X-XSD',
		tier: 'C',
		source: 'moreland-1923',
		how: 'The old pagoda, Vijayanagara’s own coin, still passed on the coast, above its gold. English merchants took it at 8s 4d, with the Spanish dollar at 5s: a dollar and two thirds (derived). About 1632 a hundred were worth 125 new pagodas, which held as much gold. The new pagoda’s 6s 8d, 0.75 to the dollar, is the low end of its worth.',
		cites: [
			paged('moreland-1923', 'pp. 332–333', [
				'in this order the rial was taken as 5s.',
				'the old pagodas were the surviving coins of',
				'8s. 4d. when the new pagoda was 6s. 8d.'
			])
		]
	},
	{
		id: 'X-IDS',
		years: [1416, 1474],
		grams: (0.6 * 19) / 24,
		low: 0.6 * 0.7,
		high: 0.615 * 0.8,
		hub: 'XAU',
		tier: 'C',
		source: 'leyten-2004',
		how: 'Pasai’s coins weighed about 0.6 g, at 19 carats until 1475: 0.475 g of gold (derived). Ma Huan, who came with the Chinese fleets, makes the gold seven tenths fine, the low end.',
		cites: [
			LEYTEN(5, 'leaving an average weight for this period of ca. 0.6 grams'),
			LEYTEN(12, '80% gold (8 mutu or 19 carat)'),
			doc('ma-huan-1451', '以七成淡金鑄造')
		]
	},
	{
		id: 'X-IDS',
		years: [1475, 1511],
		grams: (0.6 * 15) / 24,
		low: 0.58 * 0.6,
		high: 0.39526,
		hub: 'XAU',
		tier: 'C',
		source: 'leyten-2004',
		how: 'After 1475 Pasai’s coins of about 0.6 g were cut to 15 carats: 0.375 g of gold (derived). Pires’s rate of 1512–15 makes it 0.395 g, the high end.',
		cites: [
			LEYTEN(5, 'leaving an average weight for this period of ca. 0.6 grams'),
			LEYTEN(12, 'after 1475, are debased to 60 % (15 carat)')
		]
	},
	{
		id: 'X-IDM',
		years: [1530, 1598],
		grams: (0.6 * 17) / 24,
		low: 0.595 * 0.7,
		high: (0.6 * 17) / 24,
		hub: 'XAU',
		tier: 'C',
		source: 'leyten-2004',
		how: 'Aceh’s coins of 1537–79 weighed 0.595 to 0.6 g, at 17 carats, which was kept from the first sultans to the last: 0.425 g of gold (derived).',
		cites: [
			LEYTEN(12, 'the coins of Acheh 70 % (7 mutu, or 17 carat)'),
			LEYTEN(197, '(1537-1571) 0.600')
		]
	},
	{
		id: 'X-XHF',
		years: [1489, 1526],
		grams: 4.7,
		tier: 'D',
		source: 'hafsid-dinar',
		how: 'The dinars of Muhammad V (1494–1526), by the series’ usual weight of 4.7 g, counted as pure gold (inference).',
		cites: [ALBUM(83, '899-932 / 1494-1526'), HAFSID_WEIGHTS]
	},
	{
		id: 'X-XHF',
		years: [1527, 1574],
		grams: 4.7,
		tier: 'E',
		source: 'hafsid-dinar',
		how: 'The dinar of Muhammad V (to 1526), carried on. The gold given to the rulers after him is doubtful, and none is known of Ahmad III (1542–69), who struck silver. Older dinars are taken to have passed by weight.',
		cites: [
			ALBUM(84, 'allegedly struck gold coins, but their attributions remain insecure'),
			HAFSID_WEIGHTS
		]
	}
];

/** Vienna's pound of 240 pfennigs: two to the fine mark of 280.006 g, then two and a quarter. */
const VIENNA_1302 = 280.006 / 2;
const VIENNA_1328 = (280.006 * 240) / (72 * 7.5);
const VIENNA_1203 = 245.453;
const LUSCHIN = (page: string, quote: string | string[]) => paged('luschin-1876', page, quote);
const VIENNA: Found[] = [
	{
		id: 'X-ATP',
		years: [1194, 1203],
		grams: VIENNA_1203,
		low: 216.58,
		high: VIENNA_1203,
		tier: 'D',
		source: 'luschin-1876',
		how: 'In autumn 1203 a bishop’s steward changed silver into Passau pfennigs, and those into Vienna’s. A pound of Vienna’s came to 245.45 g of silver, with the changer’s gain and if the silver was pure. The Passau pound’s 216.58 g is the low end. Carried back to 1194.',
		cites: [LUSCHIN('pp. 305–306', 'dem Wechselgewinne auf 245')]
	},
	...slide('X-ATP', 'luschin-1876', [1204, 1301], [VIENNA_1203, VIENNA_1302], '1203 and 1302'),
	{
		id: 'X-ATP',
		years: [1302, 1316],
		grams: VIENNA_1302,
		tier: 'C',
		source: 'luschin-1876',
		how: 'In 1302 a Prague groschen, 64 to the fine Vienna mark, was worth 7½ pfennigs; in 1316 a lighter one, 72 to the mark, 6⅔. Both make 480 pfennigs, two pounds, to the mark of 280.006 g: 140 g of silver a pound (derived).',
		cites: [
			LUSCHIN('p. 292', ['der besten Sorte (zu 64 auf die', '(72 auf die feine Wiener Mark)']),
			LUSCHIN('p. 268', '280.006 Grm')
		]
	},
	...slide('X-ATP', 'luschin-1876', [1317, 1327], [VIENNA_1302, VIENNA_1328], '1316 and 1328'),
	{
		id: 'X-ATP',
		years: [1328, 1328],
		grams: VIENNA_1328,
		tier: 'C',
		source: 'luschin-1876',
		how: 'A Prague groschen, 72 to the fine mark, was worth 7½ old Vienna pfennigs: 540 to the mark of 280.006 g, so 124.4 g of silver a pound (derived).',
		cites: [LUSCHIN('p. 292', 'der leichteren Sorte (zu 72 Stück auf die feine')]
	},
	...slide('X-ATP', 'luschin-1876', [1329, 1353], [VIENNA_1328, 100.8913], '1328 and 1354')
];

/** Hungary's royal pennies by reign: silver in grams by Hóman's weighings and assays (1916). */
const homan = (
	years: [Year, Year],
	grams: number,
	tier: 'C' | 'D',
	how: string,
	page: string,
	quote: string,
	range?: [number, number]
): Found => ({
	id: 'X-HUA',
	years,
	grams,
	...(range ? { low: range[0], high: range[1] } : {}),
	hub: 'XAG',
	tier,
	source: 'homan-1916',
	how,
	cites: [paged('homan-1916', page, quote)]
});
const HUNGARY: Found[] = [
	homan(
		[1020, 1038],
		0.72,
		'C',
		'The penny of Stephen I: 0.8 g at 0.9 fine, 0.72 g of silver (derived), from 158 coins weighed and ten assayed.',
		'p. 187',
		'átlagsúlyát 158 darab pénz alapján'
	),
	homan(
		[1039, 1095],
		0.644,
		'D',
		'The heavy penny of these kings, struck with few breaks: 0.644 g of silver. Béla I (1060–63) and others also struck lighter ones of 0.483 g, the low end.',
		'pp. 212 and 221–222',
		'Ez obolusok kiverési',
		[0.483, 0.644]
	),
	homan(
		[1096, 1116],
		0.3991,
		'C',
		'Coloman’s lighter penny, 920 to the pound of 408 g at 0.9 fine: 0.399 g of silver. A heavier one held 0.471 g.',
		'p. 263',
		'Kálmán (C. N. H. 38., 42',
		[0.3991, 0.4707]
	),
	homan(
		[1117, 1131],
		0.3079,
		'C',
		'The middle one of Stephen II’s pennies: 0.308 g of silver. The others held 0.399 and 0.257 g.',
		'p. 263',
		'II. Béla (59.)',
		[0.2566, 0.3991]
	),
	homan(
		[1132, 1145],
		0.0962,
		'D',
		'The worst of the debasement, under Béla II and early in Géza II’s reign. The pennies held from 0.033 to 0.173 g of silver, and 0.096 g is used. Few can be dated.',
		'pp. 263–267',
		'II. Bélának C. N. H. 83., 56., 69., 88., 90.',
		[0.0327, 0.1728]
	),
	homan(
		[1146, 1175],
		0.144,
		'C',
		'The small penny, two thirds fine and 0.216 g: 0.144 g of silver, struck for about thirty years. The years are read from that (inference).',
		'p. 267',
		'mindig azonos pénzláb alapján vertek pénzt'
	),
	homan(
		[1176, 1196],
		0.162,
		'D',
		'Béla III’s light penny: 0.162 g of silver. His coins held from 0.114 to 0.456 g, and were raised by steps that can’t be dated.',
		'p. 425',
		'400 Béla-f. könnyű bracteáta',
		[0.1143, 0.456]
	),
	homan(
		[1197, 1205],
		0.144,
		'C',
		'Emeric’s penny, and the first of Andrew II: back to 0.144 g of silver, as under Géza II.',
		'p. 264',
		'Imre (113), II. András (116.)'
	),
	homan(
		[1206, 1214],
		0.4167,
		'C',
		'Andrew II’s first heavier penny, after those of Friesach: 420 to the mark of 233.35 g at 0.75 fine, 0.417 g of silver. The best held 0.5 g.',
		'pp. 308–309',
		'Finomság tekintetében az első csoport',
		[0.4167, 0.5]
	),
	homan(
		[1215, 1222],
		0.4605,
		'C',
		'Andrew II’s second group of pennies, about 1215–22: 380 to the mark at 0.75 fine, 0.461 g of silver.',
		'pp. 304 and 308–309',
		'Finomság tekintetében az első csoport'
	),
	homan(
		[1223, 1229],
		0.6731,
		'C',
		'Andrew II’s third group, after 1222: 260 to the mark at 0.75 fine, 0.673 g of silver.',
		'pp. 306 and 308–309',
		'Finomság tekintetében az első csoport'
	),
	homan(
		[1230, 1235],
		0.5833,
		'C',
		'Andrew II’s last group, about 1230–35: 300 to the mark at 0.75 fine, 0.583 g of silver.',
		'pp. 306 and 308–309',
		'(1230—1235 táján)'
	),
	homan(
		[1236, 1270],
		0.4773,
		'C',
		'Béla IV’s usual penny: 440 to the mark at 0.9 fine, 0.477 g of silver. His first ones were heavier, 0.644 g.',
		'pp. 321 and 326',
		'IV. Béla első, nehezebb éremfajai',
		[0.4773, 0.6437]
	),
	homan(
		[1271, 1272],
		0.4242,
		'C',
		'Stephen V’s penny, of the same weight but 0.8 fine: 0.424 g of silver.',
		'pp. 326–327',
		'A pénzek finomsága és értéke V. István idején'
	),
	homan(
		[1273, 1299],
		0.4092,
		'C',
		'The penny of Ladislaus IV and Andrew III: 480 to the mark of Buda, 245.54 g, at 0.8 fine, 0.409 g of silver.',
		'pp. 326–327',
		'az új pénzverési alapsúly, a budai márka'
	),
	homan(
		[1300, 1301],
		0.3452,
		'C',
		'Andrew III’s last penny, lighter and finer: 640 to the mark at 0.9 fine, 0.345 g of silver.',
		'pp. 326–327',
		'korábbi és IV. László pénzeinél finomabb'
	),
	homan(
		[1302, 1307],
		0.3507,
		'C',
		'The penny of Wenceslas and Otto: 560 to the mark at 0.8 fine, 0.351 g of silver.',
		'pp. 326–328',
		'14 pensás pénzláb alapján, ötödrészig'
	),
	homan(
		[1308, 1322],
		145.503 / 400,
		'D',
		'The small penny on Vienna’s model that Hungary struck and used: 400 held 145.5 g of silver, 0.364 g each (derived). It stands for all the pennies of these years.',
		'p. 404',
		'400 bécsi denáros márka színsúlya'
	),
	homan(
		[1323, 1325],
		170.5 / 200,
		'C',
		'Charles I’s new penny by his order of 1323: 200 held 170.5 g of silver, 0.853 g each (derived).',
		'p. 425',
		'1323. évi rendelete szerint 1 budai'
	)
];

const PONIATOWSKI = (quote: string) => doc('plwiki-poniatowski-coins', quote);
const LAST_ZLOTY: Found[] = [
	{
		id: 'X-PLO',
		years: [1772, 1786],
		grams: COLOGNE_MARK / 80,
		tier: 'C',
		source: 'kruse-1808',
		how: 'The king’s coinage of 1766: 80 złoty to the Cologne mark of fine silver, 2.923 g each (derived, the mark at 233.856 g). It held until March 1787.',
		cites: [
			paged('kruse-1808', 'p. 442, “Polen”', '80 fl. Polni'),
			PONIATOWSKI('zamiast dotychczasowych 80')
		]
	},
	{
		id: 'X-PLO',
		years: [1787, 1793],
		grams: COLOGNE_MARK / 83.5,
		tier: 'C',
		source: 'wiki-poniatowski-coins',
		how: 'From 15 March 1787, 83½ złoty to the Cologne mark of fine silver: 2.801 g each (derived).',
		cites: [PONIATOWSKI('ustanawiający bicie 83½ złotego polskiego z grzywny kolońskiej')]
	},
	{
		id: 'X-PLO',
		years: [1794, 1795],
		grams: COLOGNE_MARK / 84.5,
		tier: 'C',
		source: 'wiki-poniatowski-coins',
		how: 'By the ordinance of 13 June 1794, in Kościuszko’s rising, 84½ złoty to the Cologne mark of fine silver: 2.768 g each (derived). The paper money of 1794 is not counted.',
		cites: [PONIATOWSKI('stopę menniczą 84½ złotego polskiego z grzywny kolońskiej')]
	},
	{
		id: 'X-PLO',
		years: [1796, 1799],
		grams: COLOGNE_MARK / 84,
		tier: 'C',
		source: 'kruse-1808',
		how: 'Warsaw under Prussia: 84 złoty, or 14 thalers, to the Cologne mark of fine silver, 2.784 g each (derived). The book is of 1808, and the rate is taken to hold from 1796.',
		cites: [paged('kruse-1808', 'p. 552, “Warschau”', '84 Gulden')]
	}
];

const CHEN = (page: number, quote: string) => book('chen-silver-2026', page, quote);
/** Cash to the tael in Lin's yearly series, read off a chart to the nearest ten (R-174). */
const LIN_1798 = (year: Year, cash: number, more = '', most = cash): Found => ({
	id: 'X-CNW',
	years: [year, year],
	grams: 37.301 / cash,
	...(most > cash ? { low: 37.301 / most, high: 37.301 / cash } : {}),
	tier: 'D',
	source: 'chen-silver-2026',
	how: `About ${cash.toLocaleString('en-GB')} cash to the tael of silver in ${year}, read off a chart of Lin’s yearly series, which before 1801 puts together local prices.${more} At 37.301 g of silver to the tael, ${((37.301 / cash) * 1000).toFixed(1)} mg of silver a cash (derived).`,
	cites: [
		CHEN(59, 'neous historical documents reporting local market prices'),
		CHEN(15, 'This figure plots the annual silver price in China')
	]
});
const CASH_1798: Found[] = [
	LIN_1798(1798, 1080),
	LIN_1798(1799, 1040, ' A quotation from Jiangsu has 1,450.', 1450)
];

/**
 * Four books read in the user's loans on archive.org (2027-01-02): their passages aren't checked
 * again when the data is built. Pankhurst's had no rate the app lacked.
 */
const SHELL_MONEY = (page: string, quote: string | string[]) =>
	read(
		`Hogendorn, J. and Johnson, M. (1986). The Shell Money of the Slave Trade. Cambridge: Cambridge University Press, ${page}`,
		'https://archive.org/details/shellmoneyofslav0000hoge',
		quote
	);
/** Grams of gold in a shell: Ibn Battuta's 1,150 to a mithqal, Leo's 400 to a ducat, then by the ounce. */
const BATTUTA_SHELL = 4.25 / 1150;
const LEO_SHELL = 28.3 / (6 + 2 / 3) / 400;
const perOunce = (shells: number) => TROY_OUNCE / shells;
const LEO_DOUBTED = SHELL_MONEY(
	'p. 130',
	'It is unfortunate that Leo’s valuation is either ambiguous or an anomaly'
);
/** Grams of silver in a shell: 1,280 to a purāṇa of 32 rattis, and Wang Dayuan's of 1349. */
const PURANA_SHELL = 3.3 / 1280;
const WANG_SHELL = 0.000923;
/** Bengal's sicca rupee in grams of silver: 175.923 grains (Prinsep). */
const SICCA = 175.923 * 0.06479891;
const dacca = (
	year: Year,
	shells: number,
	tier: Tier,
	how: string,
	cites: Citation[],
	most = shells
): Found => ({
	id: 'X-INW',
	years: [year, year],
	grams: SICCA / shells,
	low: SICCA / most,
	high: SICCA / shells,
	tier,
	source: 'sylhet-records',
	how: `${how}: ${shells.toLocaleString('en-GB')} shells, at 1,280 to the kahan, or ${((SICCA / shells) * 1000).toFixed(2)} mg of silver each, the rupee’s silver by Prinsep (derived).`,
	cites
});
const SYLHET = (page: number, quote: string) => paged('sylhet-records', `p. ${page}`, quote);
const DACCA: Found[] = [
	dacca(
		1783,
		6240,
		'C',
		'The East India Company’s collector would sell for no less at Dacca in June 1783 than 4 kahans 14 pan to the sicca rupee. He called cowries’ price “unusual low” and said his own buying kept it up, and a merchant offered a rupee for 5 kahans 12 pan',
		[SYLHET(155, 'notwithstanding the unusual low price of cowries')],
		7360
	),
	dacca(
		1784,
		5956,
		'C',
		'In the East India Company’s revenue accounts of July to December 1784, 50,000 kahans sent to Dacca for 10,745 sicca rupees, so 4.65 kahans to the rupee',
		[SYLHET(215, '10,745 7 9 2')]
	),
	dacca(
		1785,
		5880,
		'C',
		'In Dacca’s bazaar in November 1785, 4 kahans and 9 to 10 pan to the sicca rupee, the middle taken. This was a “nominal” price for small quantities, and large loads found no buyers',
		[SYLHET(216, '4 cawns and 9 to 10 pun per sicca rupee')]
	)
];
const MALDIVE_NORMAL = SHELL_MONEY('p. 130', 'the normal exchange rate was 3,000 to the mithqal');
const nigerBend = (years: [Year, Year], how: string): Found => ({
	id: 'X-MLC',
	years,
	grams: perOunce(20_000),
	low: perOunce(20_000),
	high: perOunce(16_000),
	hub: 'XAU',
	tier: 'D',
	source: 'hogendorn-1986',
	how,
	cites: [MALDIVE_NORMAL]
});
const COWRIES: Found[] = [
	...DACCA,
	nigerBend(
		[1751, 1779],
		'The normal rate at Timbuktu and Jenne until about 1830: 3,000 shells to the mithqal, or 20,000 to the ounce of gold.'
	),
	nigerBend(
		[1781, 1799],
		'The normal rate at Timbuktu and Jenne until about 1830: 3,000 shells to the mithqal, or 20,000 to the ounce of gold. In the 1780s and 1790s Timbuktu also used a cheaper shell, which passed at a far lower rate until it was withdrawn in 1795. Cowries then rose for a time to 1,500 to the mithqal.'
	),
	{
		id: 'X-MLC',
		years: [1403, 1509],
		grams: BATTUTA_SHELL,
		low: perOunce(20_000),
		high: LEO_SHELL,
		hub: 'XAU',
		tier: 'E',
		source: 'hogendorn-1986',
		how: 'Ibn Battuta’s rate of the 1350s, 1,150 shells to a mithqal of gold, carried on. Hogendorn and Johnson think it may have held into the early 16th century. Leo Africanus gives shells three times as dear, and later ones were worth under half.',
		cites: [LEO_DOUBTED]
	},
	{
		id: 'X-MLC',
		years: [1510, 1526],
		grams: BATTUTA_SHELL,
		low: BATTUTA_SHELL,
		high: LEO_SHELL,
		hub: 'XAU',
		tier: 'E',
		source: 'leo-africanus-1896',
		how: 'Leo Africanus, at Timbuktu about 1510, has 400 shells to a ducat, 0.0106 g of gold each (derived). Hogendorn and Johnson doubt it: it may be a famine’s rate, or his ducat a silver coin, which would agree with Ibn Battuta’s 1,150 to the gold mithqal. That older rate is used here, and Leo’s is the high end.',
		cites: [
			paged('leo-africanus-1896-3', 'p. 825', [
				'fower hundred of which shels are worth a ducate',
				'sixe peeces of their golden coine with two third parts weigh an ounce'
			]),
			LEO_DOUBTED
		]
	},
	...slide(
		'X-MLC',
		'hogendorn-1986',
		[1527, 1590],
		[BATTUTA_SHELL, perOunce(20_000)],
		'the early 16th century and the 1590s: shells lost over half their value, and nobody knows when',
		'XAU'
	),
	{
		id: 'X-MLC',
		years: [1591, 1699],
		grams: perOunce(20_000),
		low: perOunce(20_000),
		high: perOunce(16_000),
		hub: 'XAU',
		tier: 'D',
		source: 'hogendorn-1986',
		how: 'The normal rate at Timbuktu and Jenne after Morocco invaded the Songhay Empire in 1591, 3,000 shells to the mithqal, or 20,000 to the ounce of gold (16,000 if the thousands were of 800). A bar of salt agrees in 1595: 20,000 shells, or about an ounce of gold. Famines made shells dearer for a time.',
		cites: [
			SHELL_MONEY('p. 130', 'the normal exchange rate was 3,000 to the mithqal'),
			SHELL_MONEY('p. 133, Table 9.3', 'Cowries per bar of Taodeni salt, 1595–1902')
		]
	},
	{
		id: 'X-NGC',
		years: [1515, 1550],
		grams: perOunce(8000),
		low: perOunce(16_000),
		high: perOunce(8000),
		hub: 'XAU',
		tier: 'E',
		source: 'hogendorn-1986',
		how: 'Hogendorn and Johnson’s guess for about 1520, printed with a question mark: 8,000 shells to an ounce of gold. They read it from a later name for a string of 40, which was also a gold weight. The Portuguese brought shells from about 1515, and used them to buy enslaved people. No source of the time sets the shells against gold.',
		cites: [
			SHELL_MONEY('pp. 132 (Table 9.2) and 134–135', 'Cowries to one ounce of gold'),
			SHELL_MONEY('p. 106', 'Cowries were being imported and used by the Portuguese to buy slaves')
		]
	},
	...slide(
		'X-NGC',
		'hogendorn-1986',
		[1551, 1599],
		[perOunce(8000), perOunce(15_680)],
		'about 1520 and the 17th century. In these years the Portuguese brought in shells, in part to buy enslaved people',
		'XAU'
	),
	{
		id: 'X-NGC',
		years: [1600, 1699],
		grams: perOunce(15_680),
		low: perOunce(16_000),
		high: perOunce(8000),
		hub: 'XAU',
		tier: 'E',
		source: 'hogendorn-1986',
		how: 'The rate of 1700–1750, about 15,680 shells to an ounce of gold, carried back. The “hen”, a count of shells named after a hen’s price, had doubled from 40 to about 80 by the early 17th century, as this rate had from the older guess.',
		cites: [
			SHELL_MONEY('p. 145, with Table 9.5', 'Prices of hens and gold ‘Taku’ expressed in cowries')
		]
	},
	{
		id: 'X-INW',
		years: [850, 1205],
		grams: PURANA_SHELL,
		low: WANG_SHELL,
		high: PURANA_SHELL,
		hub: 'XAG',
		tier: 'E',
		source: 'colebrooke-1817',
		how: 'The reckoning of the time, 1,280 shells to the silver purāṇa, or dramma: Bhāskara’s textbook of 1150 has it, and a gift near Puri, in Odisha, in 1140 is counted by it. The purāṇa is taken as the old coin of 32 rattis, 3.3 g, so 2.6 mg of silver a shell (derived). Little silver was coined in Bengal then, and market rates are not known. By 1349 a shell was worth a third as much.',
		cites: [
			paged('colebrooke-1817', 'p. 1, § 2', [
				'Twice ten cowry shells',
				'of which must be here considered as a dramma'
			]),
			read(
				'Sircar, D. C., “Alagum Inscription of Anantavarman”, Epigraphia Indica 29, pp. 45–46',
				'https://jainqq.org/pagetext/Epigraphia_Indica_Vol_29/032583/97',
				'equivalent to 134,400 cowrie-shells'
			),
			wiki('Coinage of India', '1 Karshapana = 32 Rattis/ 3.3 grams of pure silver')
		]
	},
	...slide(
		'X-INW',
		'colebrooke-1817',
		[1206, 1298],
		[PURANA_SHELL, WANG_SHELL],
		'the 12th century and 1349'
	)
];
const HERLIHY = read(
	'Herlihy, D. (1958). Pisa in the Early Renaissance. New Haven: Yale University Press, p. 63',
	'https://archive.org/details/pisainearlyrenai0000herl',
	'to one-third the value it had maintained virtually up to 1250'
);
/** Herlihy's article on Pisa's coinage, pp. 149, 151 and 152 read on the page images (R-207). */
const HERLIHY_1954 = (pages: string, quotes: string[]) =>
	read(
		`Herlihy, D. (1954). “Pisan Coinage and the Monetary Development of Tuscany, 1150–1250”. American Numismatic Society Museum Notes 6, ${pages}`,
		'https://archive.org/details/ANSMusNotes1954Vols6to8',
		quotes
	);
const OLD_MONEY = HERLIHY_1954('pp. 149 and 152', [
	'sixty pounds, of good money, which is more than thirty years old, or twice as much of the present money.',
	'was equal to its model in silver content'
]);
const PISA_FINENESS = read(
	'Ghione, F. “I denari pisani fino alla prima metà del ‘200”. Progetto Fibonacci, a table after Baldassarri, M. (2010). Zecca e monete del Comune di Pisa, p. 91',
	'https://www.progettofibonacci.it/skede/cap_3/denari.html',
	['1164 41,6%', '1179 20,8%']
);
const LOANS: Found[] = [
	{
		id: 'X-INC',
		years: [843, 939],
		grams: 3.27,
		low: 2.8,
		high: 3.74,
		hub: 'XAG',
		tier: 'E',
		source: 'deyell-1990',
		how: 'The silver of the next coins, 3.27 g about 940–1010, taken for the two types before them, which Deyell dates to 760–850 and 850–940. They look like good silver but have no assay. Worn examples weigh 3.63 and 3.74 g, the most a coin could hold.',
		cites: [
			read(
				'Deyell, J. S. (1990). Living Without Silver. Delhi: Oxford University Press, pp. 116, 118 and 121 (Table 3)',
				'https://archive.org/details/livingwithoutsil0000deye',
				'coins 154–9 generally appear bright silver when cleaned'
			)
		]
	},
	{
		id: 'X-ITP',
		years: [1151, 1164],
		grams: 70,
		hub: 'XAG',
		tier: 'E',
		source: 'herlihy-1954',
		how: 'Twice the later lira of 35 g of silver (derived). A deed of Lucca in 1195 counts money “more than thirty years old” at twice the present money, and Pisa’s penny was equal to Lucca’s. A modern table agrees: the Pisan penny was 41.6% silver in 1164 and 20.8% in 1179.',
		cites: [OLD_MONEY, PISA_FINENESS]
	},
	{
		id: 'X-ITP',
		years: [1165, 1178],
		grams: 49.5,
		low: 35,
		high: 70,
		hub: 'XAG',
		tier: 'E',
		source: 'herlihy-1954',
		how: 'The silver in the penny fell by half between 1164 and 1179, and the steps are not known. The middle of 70 g and 35 g to the lira is taken (derived).',
		cites: [OLD_MONEY, PISA_FINENESS]
	},
	{
		id: 'X-ITP',
		years: [1179, 1201],
		grams: 35,
		hub: 'XAG',
		tier: 'E',
		source: 'herlihy-1954',
		how: 'The lira of the 13th century, 35 g of silver, carried back to 1179. Pennies of 0.7 g, 20.8% silver in that year, make the same (derived: 240 × 0.7 × 0.208). By 1192 they held a little less.',
		cites: [HERLIHY, PISA_FINENESS]
	},
	{
		id: 'X-ITP',
		years: [1202, 1251],
		grams: 35,
		hub: 'XAG',
		tier: 'D',
		source: 'herlihy-1958',
		how: 'The Pisan penny kept its value “virtually up to 1250”, so Malanima’s 35 g of silver to the lira from 1252 is taken for these years.',
		cites: [HERLIHY]
	}
];

const OTHERS: Found[] = [
	...COWRIES,
	...LOANS,
	...LAST_ZLOTY,
	...CASH_1798,
	...VIENNA,
	...HUNGARY,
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
		// R-207: the nine years of independence. The low end is the kuruş's share, the high one a full-weight akçe.
		...akce(
			[1775, 1783],
			5.6 / 120,
			'E',
			'A 120th of the khans’ own kuruş, whose silver is estimated at 5.6 g: 0.047 g an akçe (derived). That the kuruş was 120 akçes here, as at Istanbul, is an inference. Şahin Giray also struck a rare akçe of 0.18–0.20 g, which would be the most it held.',
			228,
			'AR akçe (about 0.18-0.20g)'
		),
		low: 5.6 / 120,
		high: 0.19,
		cites: [
			book('album-2011', 228, 'AR akçe (about 0.18-0.20g)'),
			book('pamuk-2000', 186, 'Its silver content has been estimated at 5.6 grams'),
			book('pamuk-2000', 185, 'annexed by Russia nine years')
		]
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
		years: [1134, 1149],
		grams: 1.15 / 3,
		low: 1.04 * 0.3,
		high: 1.2 / 3,
		tier: 'D',
		source: 'zamanillo-1988',
		how: 'García Ramírez’s pennies weighed 1.10 to 1.20 g, and Navarre’s were a third silver: 0.38 g each (derived). Five that survive average 1.04 g.',
		cites: [
			book('zamanillo-1988', 242, 'el dinero pasó a pesar 1,20 ó 1,10 gramos'),
			book(
				'crusafont-2013',
				15,
				'the coinage stabilised at 4 deniers fineness (33 per cent silver)'
			),
			book('moneda-navarra-2001', 335, 'Emisión tipo V (19 m m , 1.19 g.)')
		]
	},
	{
		id: 'X-ESN',
		years: [1150, 1193],
		grams: 1.1 / 3,
		low: 0.89 * 0.3,
		high: 1.15 / 3,
		tier: 'D',
		source: 'zamanillo-1988',
		how: 'Sancho VI’s pennies were to be a third silver. Their weight is taken as 1.1 g, between his father’s 1.10 to 1.20 g and his son’s 1.05 g (inference): 0.37 g each (derived). Seven that survive average 0.89 g.',
		cites: [
			book('carrasco-2011', 142, 'de una ley teórica de un tercio de plata'),
			book('zamanillo-1988', 242, 'Sancho VII fabricó los dineros con 1,05 gramos')
		]
	},
	{
		id: 'X-ESN',
		years: [1194, 1233],
		grams: 1.05 / 3,
		low: (80.32 / 240) * (9 / 15),
		high: 1.05 / 3,
		tier: 'E',
		source: 'zamanillo-1988',
		how: 'Sancho VII’s pennies, the sanchetes, weighed 1.05 g and were to be a third silver: 0.35 g each (derived). By 1244 they passed at little more than half of the new ones, 0.20 g, though tests find much the same silver in both.',
		cites: [
			book('zamanillo-1988', 242, 'Sancho VII fabricó los dineros con 1,05 gramos'),
			book('carrasco-2011', 142, 'de una ley teórica de un tercio de plata'),
			book('ibanez-navarra-2', 176, '15 sanchetes viejos = 8 sanchetes nuevos = 9 torneses')
		]
	},
	{
		id: 'X-ESN',
		years: [1234, 1243],
		grams: (80.32 / 240) * (9 / 15),
		low: (80.32 / 240) * (9 / 15),
		high: 1.05 / 3,
		tier: 'E',
		source: 'ibanez-navarra-2',
		how: 'Fifteen old sanchetes were nine deniers tournois in 1244: 0.20 g of silver (derived, at the tournois of 1258), carried back to 1234, when Theobald I began new ones.',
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
	{
		id: 'X-ESN',
		years: [1264, 1264],
		grams: (244.7529 / 216) * (3.75 / 12) * (23 / 24),
		tier: 'C',
		source: 'carrasco-2011',
		how: 'The sanchete’s standard in Theobald II’s accounts: 3 deniers 18 grains fine in the king’s silver, 216 to the mark of Troyes. That is 0.34 g of silver (derived).',
		cites: [
			book('carrasco-2011', 142, '216 piezas el marco de Troyes'),
			book('carrasco-2011', 81, 'de plata real o le roy (0,299)')
		]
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

// ── Serbia's dinar after 1345, by Radić's weights and assays ──────────────────
const RADIC = (page: number, quote: string | string[]) => book('radic-2016', page, quote);
const serbian = (
	years: [Year, Year],
	[weight, fineness]: [number, number],
	tier: Tier,
	how: string,
	cites: Citation[],
	range: { low?: number; high?: number } = {}
): Found => ({
	id: 'X-RSM',
	years,
	grams: weight * fineness,
	...range,
	tier,
	source: 'radic-2016',
	how: `${how} ${(weight * fineness).toFixed(2)} g of silver (derived).`,
	cites
});
const DESPOT_ASSAYS = RADIC(95, 'Средња вредност 92,6 3,78');
const SERBIA: Found[] = [
	serbian(
		[1346, 1355],
		[1.385, 0.9175],
		'D',
		'Emperor Dušan’s dinars: 1.40 g at 93.4% for his coronation and 1.37 g at 90.1% on horseback. Their mean is taken.',
		[
			RADIC(83, [
				'Проценат сребра крунидбеног динара је износио 93,4%, а врсте цар на коњу 90,1%',
				'Крунидбени динар је тежио 1,40 грама'
			])
		],
		{ low: 1.37 * 0.901, high: 1.4 * 0.934 }
	),
	serbian(
		[1371, 1388],
		[0.75, 0.93],
		'E',
		'Prince Lazar’s dinars weighed from 1 g to 0.50 g. The middle is taken, at the 93% silver of his son’s coins (inference).',
		[RADIC(89, 'кнеза Лазара од 1 до 0,50 грама')],
		{ low: 0.5 * 0.93, high: 0.93 }
	),
	serbian(
		[1389, 1401],
		[0.463, 0.9375],
		'D',
		'Prince Stefan Lazarević’s dinars: 0.38 to 0.53 g by type, 0.46 g on average, and 93.6% to 93.9% silver in analyses.',
		[RADIC(89, 'средњих тежина између 0,53 до 0,38 грама'), RADIC(93, 'Средња вредност 93,9 3,17')],
		{ low: 0.38 * 0.9375, high: 0.53 * 0.9375 }
	),
	serbian(
		[1402, 1406],
		[0.384, 0.928],
		'E',
		'Stefan’s first dinars as despot: 0.30 to 0.43 g, 92.8% silver. Between 1402 and 1407 he brought in a dinar about three times as heavy, the high end.',
		[
			RADIC(90, [
				'Оне су се кретале у распону од 0,43 до 0,30 грама',
				'Уведен између 1402. и 1407. године'
			]),
			RADIC(94, 'Средња вредност 92,8 4,08')
		],
		{ low: 0.3 * 0.928, high: 1.04 * 0.928 }
	),
	serbian(
		[1407, 1426],
		[1.04, 0.918],
		'D',
		'Despot Stefan’s reformed dinar: 0.80 to 1.30 g by type, 1.04 g on average, and 90.8% to 92.8% silver in analyses.',
		[
			RADIC(90, 'а кретала се између 1,23 и 0,80 грама'),
			RADIC(94, ['Средња вредност 92,8 4,08', 'Средња вредност 90,79 5,39'])
		],
		{ low: 0.8 * 0.918, high: 1.3 * 0.918 }
	),
	serbian(
		[1427, 1434],
		[0.8, 0.926],
		'D',
		'Đurađ Branković’s dinars before his reform: 0.62 to 1.03 g by type, 0.80 g on average, and 92.6% silver in analyses. Those struck at Srebrenica in 1431 were two-thirds silver, the low end.',
		[
			RADIC(91, 'Тежине динара овог периода бележе вредности од 1,03 до 0,62 грама'),
			RADIC(87, 'Они ковани у Сребреници 1431. године финоће 0.666'),
			DESPOT_ASSAYS
		],
		{ low: 0.8 * 0.666, high: 1.03 * 0.926 }
	),
	serbian(
		[1435, 1455],
		[0.93, 0.926],
		'D',
		'The dinar of Đurađ’s reform of about 1435: 0.69 to 1.18 g by type, 0.93 g on average, and 92.6% silver in analyses.',
		[
			RADIC(
				91,
				'реформисани динари су повећали своју вредност која се кретала у распону од 1,10 до 0,69 грама'
			),
			DESPOT_ASSAYS
		],
		{ low: 0.69 * 0.926, high: 1.18 * 0.926 }
	),
	serbian(
		[1456, 1459],
		[0.96, 0.666],
		'E',
		'Lazar Branković’s dinars weighed 0.96 g, with much less silver than before. Two-thirds is assumed, as at Srebrenica in 1431.',
		[
			RADIC(91, 'издања деспота Лазара Бранковића (Каталог, тип 1 (0,96)'),
			RADIC(205, 'са знатно смањеним процентом сребра')
		],
		{ low: 0.96 * 0.666, high: 0.96 * 0.926 }
	)
];

// ── Germany's pfennigs by Cologne's, and Norway's penny, before 1300 ──────────
/** Cologne's pfennig of 1.4 g, 92% fine, by Spufford. */
const COLOGNE_PFENNIG = 1.4 * 0.92;
const HUFFMAN = (page: number, quote: string | string[]) => book('huffman-1995', page, quote);
const COLOGNE_WEIGHT = HUFFMAN(35, 'weighing 1.4 grams each, of silver 92% fine');
/** Kluge on the Empire's pfennigs, read on the page images; the OCR lacks umlauts. */
const KLUGE = (page: number, quote: string | string[]) =>
	read(
		`Kluge, B. (2006). Das Münzwesen des Mittelalters im Römisch-Deutschen Reich. Heiliges Römisches Reich Deutscher Nation 962 bis 1806, Essays, Dresden, p. ${page}`,
		'https://www.klugenumismatik.de/pdfs/2_Numismatik_des_Mittelalters/160-Heiliges_Roemisches_Reich.pdf',
		quote
	);
const COLOGNE_YARDSTICK = KLUGE(
	378,
	'der seinen Standard weitgehend hielt, ist dabei der bestimmende Maßstab gewesen, an dem sich die anderen Pfennigwährungen orientierten'
);
const BRANDENBURG = book('kluge-2008', 223, 'von 0,80 bis 0,90 Gramm im 12. Jahrhundert auf');
const VIENNA_PFENNIG = LUSCHIN('pp. 305–306', 'dem Wechselgewinne auf 245');
/** Vienna's pound in 1225, between its values of 1203 and 1302. */
const VIENNA_1225 = VIENNA_1203 * (VIENNA_1302 / VIENNA_1203) ** (22 / 99);
/** A pfennig of Lübeck, 192 to the mark, by the mark's standard of the year. */
const lubeckPfennig = (year: Year) => {
	const s = LUBECK_MARK_STANDARDS.find(({ years: [from] }) => from === year)!;
	return { grams: s.grams / 192, source: s.source, cites: s.cites };
};
const HALVED = book('diepenbach-1940', 133, 'im Werte auf die Hälfte abgesunkenen einheimischen');
const LEXICON = (quote: string) =>
	read(
		'Love, J., Larsson, I., Djärv, U., Peel, C. and Simensen, E. (2020). A Lexicon of Medieval Nordic Law. Cambridge: Open Book Publishers, Appendix D1',
		'https://books.openbookpublishers.com/10.11647/obp.0188/appendixD1.xhtml',
		quote
	);
const counted = (
	years: [Year, Year],
	marks: number,
	tier: Tier,
	more: string,
	quote: string,
	low?: number
): Found => ({
	id: 'X-NOP',
	years,
	grams: SILVER_MARK / (marks * 240),
	...(low ? { low, high: SILVER_MARK / (marks * 240) } : {}),
	tier,
	source: 'nordic-law-lexicon-2020',
	how: `${marks} counted marks to a weighed mark of silver in this century: ${(SILVER_MARK / (marks * 240)).toFixed(2)} g a penny (derived, with 240 pennies to the mark and a mark of silver of 210.5 g).${more}`,
	cites: [LEXICON(quote)]
});
const BEFORE_1300: Found[] = [
	{
		id: 'X-DEO',
		years: [1101, 1129],
		grams: COLOGNE_PFENNIG,
		low: 0.5,
		high: COLOGNE_PFENNIG,
		tier: 'E',
		source: 'huffman-1995',
		how: 'Cologne’s pfennig, 1.4 g at 92%, 1.29 g of silver (derived), in the last years when German pfennigs served trade over long distances. Others weighed down to about 0.5 g.',
		cites: [
			COLOGNE_WEIGHT,
			HUFFMAN(34, 'the Cologne pfennig retained its weight and fineness'),
			KLUGE(373, 'die Zeit des Fernhandelsdenars 900 bis 1120/1130')
		]
	},
	{
		id: 'X-DEO',
		years: [1130, 1200],
		grams: VIENNA_1203 / 240,
		low: 0.8,
		high: COLOGNE_PFENNIG,
		tier: 'E',
		source: 'luschin-1876',
		how: 'The middle of three pfennigs: Vienna’s of 1203, 1.02 g of silver (derived). Cologne’s held 1.29 g, and Brandenburg’s weighed 0.80 to 0.90 g. Each region had its own.',
		cites: [VIENNA_PFENNIG, COLOGNE_YARDSTICK, COLOGNE_WEIGHT, BRANDENBURG]
	},
	{
		id: 'X-DEO',
		years: [1201, 1249],
		grams: VIENNA_1225 / 240,
		low: 0.5,
		high: COLOGNE_PFENNIG,
		tier: 'E',
		source: 'luschin-1876',
		how: 'Vienna’s pfennig, about 0.90 g of silver, read between its values of 1203 and 1302 (derived). Cologne’s held 1.29 g, and others weighed down to about 0.5 g.',
		cites: [VIENNA_PFENNIG, COLOGNE_YARDSTICK, COLOGNE_WEIGHT]
	},
	{
		id: 'X-DEO',
		years: [1250, 1299],
		grams: 0.66,
		low: lubeckPfennig(1293).grams,
		high: COLOGNE_PFENNIG,
		tier: 'E',
		source: 'luschin-1876',
		how: 'The middle of four pfennigs, about 0.66 g of silver (derived): Cologne’s held 1.29 g, Vienna’s about 0.68 g, Frankfurt’s about 0.64 g and Lübeck’s about 0.48 g.',
		cites: [VIENNA_PFENNIG, COLOGNE_WEIGHT, HALVED, ...lubeckPfennig(1293).cites]
	},
	...(
		[
			[[1300, 1314], 1305, 0.216, VIENNA_1302 / 240],
			[[1315, 1337], 1325, 0.216, VIENNA_1328 / 240],
			[[1338, 1364], 1350, 0.171, 100.8913 / 240],
			[[1365, 1385], 1379, 0.165, 94.838 / 240],
			[[1386, 1400], 1392, 0.141, 0.34]
		] as [[Year, Year], Year, number, number][]
	).map(([years, at, low, high]): Found => {
		const { grams, source, cites } = lubeckPfennig(at);
		return {
			id: 'X-DEO',
			years,
			grams,
			low,
			high,
			tier: 'E',
			source,
			how: `The middle of three pfennigs: Lübeck’s, ${grams.toFixed(2)} g of silver by its mark of 192 in ${at} (derived). Frankfurt’s held less, the low end, and Vienna’s more, the high end. Brandenburg’s weighed 0.30 to 0.40 g soon after 1400.`,
			cites: [...cites, BRANDENBURG]
		};
	}),
	{
		id: 'X-DEF',
		years: [1160, 1249],
		grams: COLOGNE_PFENNIG,
		low: COLOGNE_PFENNIG / 2,
		high: COLOGNE_PFENNIG,
		tier: 'E',
		source: 'huffman-1995',
		how: 'Frankfurt’s royal mint struck pfennigs after Cologne’s. They are taken to hold as much silver, 1.4 g at 92%: 1.29 g (derived). No Frankfurt coin’s weight is known here.',
		cites: [COLOGNE_YARDSTICK, COLOGNE_WEIGHT, HALVED]
	},
	{
		id: 'X-DEF',
		years: [1250, 1299],
		grams: COLOGNE_PFENNIG / 2,
		low: 0.216,
		high: COLOGNE_PFENNIG,
		tier: 'E',
		source: 'diepenbach-1940',
		how: 'In the later 13th century Frankfurt’s pfennig had sunk to half its value, while Cologne’s kept its own: half of 1.29 g, 0.64 g of silver (derived). The low end is the pfennig of 1349.',
		cites: [HALVED, COLOGNE_WEIGHT]
	},
	{
		id: 'X-NOP',
		years: [1093, 1116],
		grams: 0.44,
		low: 0.396,
		high: 0.44,
		tier: 'D',
		source: 'uio-magnus-penny',
		how: 'Magnus Bareleg (1093–1103) halved the penny to about 0.44 g and made it of nearly pure silver, counted as pure (inference). The low end is 90% silver.',
		cites: [
			read(
				'University Museum of Cultural Heritage, Oslo, “Magnus Berføtt’s coinage”',
				'https://www.dokpro.uio.no/umk_eng/myntherr/mb_hist.html',
				'The weight of the penny was reduced by one half (to ca. 0.44 g)'
			)
		]
	},
	counted(
		[1117, 1200],
		2,
		'E',
		' King Sverre’s thin pennies of about 1200 weighed as little as 0.06 g, the low end.',
		'In the twelfth century, 1 weighed mark was equivalent to 2 counted merkr.',
		0.06
	),
	counted(
		[1201, 1274],
		3,
		'D',
		'',
		'In the thirteenth century Norway the ratio between the weighed mark and the current mark was 1:3'
	)
];

// ── China: cash between Han and Tang, and bolts of silk ───────────────────────
const PENG = (page: number, quote: string | string[]) => book('peng-1994-early', page, quote);
const HANSEN_RONG = (page: number, quote: string | string[]) =>
	book('hansen-rong-2013', page, quote);
/** Peng's weight for the ounce of the Western Jin, in grams. */
const JIN_OUNCE = 16;
const JIN_OUNCE_CITE = PENG(203, 'During Western Jin an ounce was 16 grams');
const GOLD_BY_OUNCE = PENG(202, 'The price of one ounce ranged from 6,250 cash');
/** The silver in a Sasanian drachm of 632–651 in this app, in grams. */
const LATE_DRACHM = 3.652;
const SILVER_COIN = HANSEN_RONG(
	293,
	'in 692 the exchange rate was one silver coin to 32 copper coins'
);
const silk = (
	years: [Year, Year],
	cash: number,
	tier: Tier,
	how: string,
	cites: Citation[],
	range?: [number, number],
	source = 'peng-1994'
): Found => ({
	id: 'X-XSK',
	years,
	value: 1 / cash,
	...(range ? { low: 1 / range[1], high: 1 / range[0] } : {}),
	tier,
	source,
	how: `${cash.toLocaleString('en-GB')} cash a bolt. ${how}`,
	cites
});
const CHINA: Found[] = [
	{
		id: 'X-CNW',
		years: [59, 189],
		grams: 245 / 6250,
		low: 245 / 10_000,
		high: 245 / 6250,
		hub: 'XAU',
		tier: 'E',
		source: 'peng-1994',
		how: 'A problem in the Nine Chapters, an arithmetic of Han times whose year isn’t known, makes a catty of gold 6,250 cash: 0.0392 g of gold a cash, with a catty of 245 g (derived). It is taken to hold for the Eastern Han. The low end is the earlier 10,000 a catty.',
		cites: [
			read(
				'The Nine Chapters on the Mathematical Art, chapter 6, problem 15 (in Chinese)',
				'https://zh.wikisource.org/wiki/九章算術',
				['金一斤值錢幾何', '六千二百五十']
			),
			PENG(148, 'the price of gold was 6,250 wen per catty')
		]
	},
	{
		id: 'X-CNW',
		years: [265, 316],
		grams: JIN_OUNCE / 6250,
		low: JIN_OUNCE / 10_000,
		high: JIN_OUNCE / 6250,
		hub: 'XAU',
		tier: 'E',
		source: 'peng-1994',
		how: 'Sunzi’s arithmetic makes a catty of gold 100,000 cash, so 6,250 an ounce. Peng thinks the price is the Western Jin’s: 0.00256 g of gold a cash, with an ounce of 16 g (derived). The low end is 10,000 an ounce. Coins of very different weights passed.',
		cites: [
			read(
				'Sunzi Suanjing, part 3 (in Chinese)',
				'https://zh.wikisource.org/wiki/孫子算經',
				'今有黃金一觔直錢一十萬'
			),
			GOLD_BY_OUNCE,
			JIN_OUNCE_CITE
		]
	},
	{
		id: 'X-CNW',
		years: [317, 343],
		grams: (32 * JIN_OUNCE) / 300_000,
		low: JIN_OUNCE / 10_000,
		high: JIN_OUNCE / 6250,
		hub: 'XAU',
		tier: 'D',
		source: 'peng-1994',
		how: 'Ge Hong, writing early in the 4th century, has two catties of gold of his day fetch a little over 300,000 cash: about 9,400 an ounce, or 0.0017 g of gold a cash, with an ounce of 16 g (derived).',
		cites: [
			read(
				'Ge Hong, Baopuzi, chapter 4 (in Chinese)',
				'https://zh.wikisource.org/wiki/抱朴子/卷04',
				'古秤金一斤於今為二斤，率不過直三十許萬'
			),
			PENG(203, 'it exchanges for only a little over 300,000 cash'),
			JIN_OUNCE_CITE
		]
	},
	{
		id: 'X-CNW',
		years: [420, 589],
		grams: JIN_OUNCE / 6250,
		low: JIN_OUNCE / 10_000,
		high: JIN_OUNCE / 6250,
		hub: 'XAU',
		tier: 'E',
		source: 'peng-1994',
		how: 'Xiahou Yang’s arithmetic makes a catty of gold 100 strings of cash, so 6,250 an ounce. Peng puts the book in the Northern and Southern Dynasties or a little before: 0.00256 g of gold a cash, with an ounce of 16 g (derived). Gold was cheaper in the north, and coins of very different weights passed.',
		cites: [
			PENG(202, 'there is one catty of gold, which is worth 100 strings of cash'),
			GOLD_BY_OUNCE,
			JIN_OUNCE_CITE
		]
	},
	{
		id: 'X-CNW',
		years: [590, 648],
		grams: 596.8 / 100_000,
		low: JIN_OUNCE / 6250,
		high: 596.8 / 100_000,
		hub: 'XAU',
		tier: 'E',
		source: 'peng-1994',
		how: 'No price is known for these years. A catty of gold is 100,000 cash both in the arithmetics before them and in the Tang’s figure from 713. With the Tang’s catty of 596.8 g that is 0.00597 g of gold a cash (derived). The low end keeps the lighter ounce from before.',
		cites: [PENG(202, 'there is one catty of gold, which is worth 100 strings of cash')]
	},
	{
		id: 'X-CNW',
		years: [692, 703],
		grams: LATE_DRACHM / 32,
		tier: 'D',
		source: 'hansen-rong-2013',
		how: 'At Turfan a tax receipt of 692 counts a silver coin as 32 cash, and loans of 703 were of 320 cash, or ten such coins. The coins were Persian drachms, taken to hold 3.65 g of silver, as those of 632–651 do in this app: 0.114 g a cash (derived).',
		cites: [
			SILVER_COIN,
			read(
				'Schindel, N. (2014). Sylloge Nummorum Sasanidarum: The Schaaf collection. Vienna: Austrian Academy of Sciences, p. 16',
				'https://www.ciando.com/img/books/extract/3700178794_lp.pdf',
				'This weight remains canonical until the end of Arab-Sasanian coinage.'
			),
			read(
				'Hansen, V. (2005). The Impact of the Silk Road Trade on a Local Community: the Turfan Oasis, 500–800. Les Sogdiens en Chine, pp. 303–304',
				'https://history.yale.edu/sites/default/files/files/hansen-silk-road-trade.pdf',
				'in 703 two different people borrow 320 bronze coins each, the equivalent of ten silver coins'
			)
		]
	},
	silk(
		[317, 318],
		3000,
		'E',
		'In 484 a prince of the Southern Qi wrote that silk had been worth ten times as much when the Jin moved south, and that a bolt then fetched 300 (derived).',
		[
			read(
				'Book of Southern Qi, chapter 26 (in Chinese)',
				'https://zh.wikisource.org/wiki/南齊書/卷26',
				['匹裁三百', '昔晉氏初遷，江左草創，絹布所直，十倍於今']
			)
		]
	),
	silk(
		[319, 333],
		4000,
		'E',
		'The market’s price for middling silk in the north under Shi Le, when coins were refused. He had set 1,200, and the lower grade fetched 2,000.',
		[PENG(213, 'The market price for middling grade heavy was as much as 4,000')],
		[1200, 4000]
	),
	silk(
		[421, 422],
		1500,
		'E',
		'Official cloth was 1,000 cash, and three bolts of cloth went for two of silk (derived).',
		[
			PENG(213, 'official plain cloth was 1,000 wen'),
			PENG(212, 'the rate was 3 bolts of plain cloth to 2 bolts of heavy silk')
		],
		[1000, 1500]
	),
	silk(
		[440, 440],
		900,
		'E',
		'The market’s price for cloth was 600 cash, and three bolts of cloth went for two of silk (derived). Officials took cloth at 500.',
		[
			PENG(213, 'In Emperor Wen’s yuanjia 17 (440), the market price was'),
			PENG(212, 'the rate was 3 bolts of plain cloth to 2 bolts of heavy silk')
		],
		[750, 900]
	),
	silk([467, 467], 1000, 'D', 'The price in the north in years of drought.', [
		PENG(213, 'drought brought the price to 1,000 cash'),
		read(
			'Book of Wei, chapter 110 (in Chinese)',
			'https://zh.wikisource.org/wiki/魏書/卷110',
			'歲頻大旱，絹匹千錢'
		)
	]),
	silk([484, 484], 300, 'D', 'The price in the south, by a prince of the Southern Qi.', [
		PENG(213, 'a bolt has been cut to 300')
	]),
	silk([495, 495], 200, 'D', 'The rate at which the Northern Wei paid salaries in coin.', [
		PENG(213, 'with each bolt discounted to 200 cash')
	]),
	silk(
		[529, 529],
		300,
		'D',
		'The market’s price. The Northern Wei sold silk at 200, to make its new coins pass.',
		[
			PENG(213, 'Private purchases were at 300'),
			read(
				'Book of Wei, chapter 110 (in Chinese)',
				'https://zh.wikisource.org/wiki/魏書/卷110',
				'絹匹止錢二百，而私市者猶三百'
			)
		],
		[200, 300]
	),
	silk(
		[692, 692],
		320,
		'D',
		'At Turfan a bolt of degummed silk was worth ten silver coins, of 32 cash each.',
		[
			SILVER_COIN,
			HANSEN_RONG(293, 'one bolt of silk was worth 10 silver coins, or 320 bronze coins')
		],
		undefined,
		'hansen-rong-2013'
	),
	silk(
		[960, 976],
		950,
		'D',
		'900 or 1,000 at the beginning of the Song.',
		[PENG(396, 'a bolt was probably 900 or 1,000 cash')],
		[900, 1000]
	),
	silk(
		[977, 978],
		1300,
		'D',
		'The rate asked for in Jiangxi for the better kind, in place of 1,000.',
		[PENG(396, 'raised it from 1,000 per bolt to 1,300')],
		[1000, 1300]
	),
	silk(
		[998, 1003],
		1000,
		'D',
		'The rate at which taxes were turned into coin. In Sichuan and Shaanxi it was 300.',
		[PENG(396, ['a bolt was commuted to 1,000 cash', 'was only discounted into 300 cash'])]
	),
	silk([1016, 1016], 800, 'D', 'The price in Shandong.', [
		PENG(396, '1 bolt was worth 800 in Shandong')
	]),
	silk(
		[1046, 1046],
		1050,
		'D',
		'900 to 1,200, before the rise that year in Sichuan to over 3,000.',
		[PENG(396, 'rose from 900-1,200 to over 3,000')],
		[900, 1200]
	),
	silk([1056, 1063], 1300, 'D', 'The price at Yizhou, in Sichuan.', [
		PENG(396, 'a bolt cost 1,300 in Yizhou')
	]),
	silk(
		[1068, 1070],
		1000,
		'D',
		'The rate at which taxes were turned into coin, later raised to 1,500.',
		[PENG(396, 'a bolt was commuted to 1,000, and this was later increased to 1,500')],
		[1000, 1500]
	),
	silk(
		[1077, 1078],
		1450,
		'D',
		'1,400 to 1,500, the market’s price in Sichuan.',
		[PENG(396, 'the Sichuan market price of a bolt was 1,400-1,500 cash')],
		[1400, 1500]
	),
	silk([1079, 1079], 1300, 'D', 'The price at Chengdu.', [PENG(396, 'it was 1,300 in Chengdu')]),
	silk(
		[1086, 1093],
		1750,
		'D',
		'1,700 to 1,800 at Chengdu. In 1089 a bolt was a string of 1,000 in the lower Yangtze, the low end.',
		[PENG(396, 'a bolt was 1,700-1,800 in Chengdu'), PENG(397, '1 bolt was 1 string')],
		[1000, 1800]
	),
	silk(
		[1101, 1101],
		1450,
		'D',
		'1,400 to 1,500 in full strings, in Anhui.',
		[PENG(400, 'a bolt of heavy silk cost 1 string 400-500 cash full')],
		[1400, 1500]
	),
	silk([1127, 1130], 2000, 'D', 'The price as the Song lost the north.', [
		PENG(429, 'to 2,000 during jianyan')
	]),
	...(
		[
			[1131, 1140, 2.35],
			[1141, 1149, 3.2]
		] as [Year, Year, number][]
	).map(([from, to, ounces]) =>
		silk(
			[from, to],
			Math.round(ounces * 2300),
			'D',
			`Peng’s average for the decade is ${ounces} ounces of silver, of 2,300 cash each (derived).`,
			[PENG(429, `${from}-${from + 9} ${ounces.toFixed(2)} 2,300`)]
		)
	)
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
	...SERBIA,
	...BEFORE_1300,
	...CHINA,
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
	['X-CNW', 692, 649],
	['X-CNW', 734, 704],
	['X-CNZ', 1346, 1350],
	['X-CZG', 1500, 1547],
	['X-DEA', 1386, 1372],
	['X-DEF', 1349, 1300],
	['X-DEO', 1000, 1100],
	['X-DEO', 1000, 962],
	['X-DKC', 1714, 1713],
	['X-DKM', 1325, 1385],
	['X-ESV', 1351, 1347],
	['X-ETS', 1769, 1799],
	['X-IDC', 1648, 1615],
	['X-IDC', 1648, 1669],
	['X-IDG', 1620, 1602],
	['X-IDS', 1513, 1520],
	['X-IEO', 1543, 1551],
	['X-ING', 460, 517],
	['X-INW', 1349, 1299],
	['X-INW', 1349, 1398],
	['X-INW', 1513, 1463],
	['X-INW', 1513, 1565],
	['X-INW', 1670, 1619],
	['X-INY', 1540, 1615],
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
	['X-MYC', 1511, 1456],
	['X-NOP', 1066, 1092],
	['X-OTK', 1692, 1688],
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
	['X-XSK', 529, 579],
	['X-XSK', 692, 642],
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
	'X-XSK': 90,
	'X-XTA': 85,
	'X-CNQ': 65,
	'X-KHM': 75,
	'X-KRJ': 75,
	'X-XTB': 10
};

/** Points these replace: the tūmān of 1552, whose gold coin "worth about 200 dinars" would make gold 5 times silver, and the ʿabbāsī's weights of 1695–1767, undated or carried, for which Album has dated standards. */
const REPLACED: Record<string, Year[]> = {
	// One quotation from Jiangsu, now in the note.
	'X-CNW': [1799],
	'X-HUA': [1105.5],
	'X-IRT': [1552, 1706, 1720.5, 1746.5, 1759]
};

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

/** How far off a carried value may be, in grams a unit, and why. */
const CARRIED_RANGE: Record<string, { low: number; high: number; why: string }> = {
	'X-XYP': {
		low: 0.355,
		high: 37.3 / 50,
		why: 'This is a long way to carry a rate: the 50 pul that made a tenge, officially a tael, are taken as the high end, 0.75 g.'
	}
};

function carried(id: string, at: Year, to: Year, anchors: AncientAnchor[]): AncientAnchor {
	const a = anchors.find((x) => first(x) <= at && at <= last(x));
	if (!a) throw new Error(`gaps-before-1800: ${id} has no point in ${at}`);
	const on = to > at;
	const [from, until] = on ? [last(a) + 1, to] : [to, first(a) - 1];
	if (from > until) throw new Error(`gaps-before-1800: ${id} ${at} → ${to} carries nothing`);
	const range = CARRIED_RANGE[id];
	return {
		...a,
		...(range ? { low: TROY_OUNCE / range.high, high: TROY_OUNCE / range.low } : {}),
		year: (from + until) / 2,
		span: (until - from) / 2,
		tier: 'E',
		note: `No figure is known for these years. This is the one for ${yearName(on ? last(a) : first(a))}, carried ${on ? 'on' : 'back'}. ${range ? `${range.why} ` : ''}${a.note}`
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
