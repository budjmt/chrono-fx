/**
 * Old money of states that the map had without any (R-166; the user, 2026-12-27): the drachm of the
 * Western Satraps and the Indo-Scythians' tetradrachm; and medieval money: the Timurid tanga, the Chagatai dinar, the Mongols' balish, the Hafsids' and Marinids' gold dinar, the pennies
 * of Norway, Hungary and Germany, and Java's massa. Each is valued by the metal in it, in the years
 * with a weight only. The evidence is in docs/research/m0-data-sources.md, "Medieval money for the map".
 */
import type { Currency, Tier, Year } from '../../../src/lib/domain/types.js';
import { book, citeText, read, wiki, type Citation } from '../cite.js';
import type { AncientAnchor, AncientSeries } from './ancient.js';
import { TROY_OUNCE } from './bullion.js';

export const OLDER_MONEY: Currency[] = [
	{
		id: 'X-XIS',
		name: 'Indo-Scythian tetradrachm',
		aliases: ['tetradrachm', 'drachm', 'Azes', 'Saka', 'Indo-Scythian', 'Gandhara', 'Taxila'],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// Azes I, about 58 BCE, to the debased coins of the kingdom's end, about 20 CE.
		validFrom: -57,
		validTo: 20,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Indo-Scythians'
	},
	{
		id: 'X-XWS',
		name: 'Western Satraps drachm',
		aliases: [
			'drachm',
			'karshapana',
			'kārṣāpaṇa',
			'Kshatrapa',
			'Western Kshatrapas',
			'Saka',
			'Nahapana',
			'Rudradaman',
			'Ujjain',
			'Gujarat',
			'Malwa'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// Nahapana's coins to the Guptas' conquest.
		validFrom: 43,
		validTo: 409,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Western Satraps'
	},
	{
		id: 'X-XTT',
		name: 'Timurid tanga',
		aliases: [
			'tanga',
			'tanka',
			'shahrukhi',
			'Timur',
			'Tamerlane',
			'Shah Rukh',
			'Samarkand',
			'Herat'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// Timur's reform of 1392–94 to the fall of Herat, 1507.
		validFrom: 1392,
		validTo: 1507,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-XSH',
		name: 'Shaybanid and Janid tanga',
		aliases: [
			'tanga',
			'tanka',
			'tenga',
			'Bukhara',
			'Samarkand',
			'Balkh',
			'Tashkent',
			'Uzbek',
			'Abdullah Khan',
			'Ashtarkhanid',
			'Khanate of Bukhara'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// Muhammad Shaybani's reform of 1507 to that of 1785, which began the emirate's tenga (X-UZB).
		validFrom: 1507,
		validTo: 1784,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-NVD',
		name: 'Novgorod denga',
		aliases: ['denga', 'dengi', 'деньга', 'новгородка', 'Novgorod Republic', 'Great Novgorod'],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// The first coins of the republic's own to Moscow's taking of it.
		validFrom: 1420,
		validTo: 1478,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-XGZ',
		name: 'Ganza of Pegu (viss)',
		aliases: [
			'ganza',
			'gansa',
			'ganse',
			'byza',
			'biza',
			'viss',
			'Pegu',
			'Bago',
			'Toungoo',
			'Burma'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// Cesare Federici's visit to Alexander Hamilton's book: seen as the money of Pegu by both.
		validFrom: 1569,
		validTo: 1727,
		kind: 'national'
	},
	{
		id: 'X-XKB',
		name: 'Chagatai dinar',
		aliases: ['dinar', 'dirham', 'kebeki', 'Kebek', 'Chagatai Khanate', 'Bukhara', 'Samarkand'],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// Kebek's second reign to Timur's taking of Transoxania.
		validFrom: 1318,
		validTo: 1370,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-XBA',
		name: 'Mongol balish (of silver)',
		aliases: [
			'balish',
			'yastuq',
			'sukhe',
			'silver ingot',
			'sycee',
			'Mongol Empire',
			'Genghis Khan'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// Chinggis Khan's payments before he took Turkestan to Wassaf's valuation of about 1312.
		validFrom: 1218,
		validTo: 1312,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-XHF',
		name: 'Hafsid and Marinid dinar',
		aliases: [
			'dinar',
			'dobla',
			'Hafsid',
			'Marinid',
			'Tunis',
			'Fez',
			'Tlemcen',
			'Ifriqiya',
			'Maghreb'
		],
		minorUnits: 2,
		issuers: [],
		region: 'africa',
		// The first Hafsid to strike in his own name, to the Ottomans' taking of Tunis.
		validFrom: 1229,
		validTo: 1574,
		kind: 'national',
		metal: 'XAU'
	},
	{
		id: 'X-NOP',
		name: 'Norwegian penny',
		aliases: ['penning', 'penny', 'Harald Hardrada', 'Harald Hardråde', 'Norway', 'Trondheim'],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// Harald Hardrada's coinage to the end of Norway's own, 1387.
		validFrom: 1047,
		validTo: 1387,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-HUA',
		name: 'Hungarian denár (medieval)',
		aliases: ['denar', 'denár', 'denier', 'penny', 'Árpád', 'Stephen I', 'Hungary', 'Esztergom'],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// Stephen I's regular coinage to the gold florin.
		validFrom: 1020,
		validTo: 1325,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-DEO',
		name: 'German pfennig (medieval)',
		aliases: [
			'pfennig',
			'denar',
			'penny',
			'Otto-Adelheid-Pfennig',
			'Sachsenpfennig',
			'Holy Roman Empire',
			'Germany'
		],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// Otto I's empire to about when groschen took the pfennig's place in larger payments.
		validFrom: 962,
		validTo: 1400,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Regional pfennig'
	},
	{
		id: 'X-XMA',
		name: 'Javanese massa (of silver)',
		aliases: [
			'massa',
			'masa',
			'māṣa',
			'sandalwood flower',
			'Java',
			'Srivijaya',
			'Shailendra',
			'Sumatra'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		validFrom: 800,
		validTo: 1299,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Early Nusantara coins'
	}
];

interface Point {
	years: [Year, Year];
	/** Of fine metal in one. */
	grams: number;
	low?: number;
	high?: number;
	tier: Tier;
	source: string;
	how: string;
	cites: Citation[];
}
const CITES: { label: string; cite: Citation }[] = [];
const points = (id: string, list: Point[]): AncientAnchor[] =>
	list.map(({ years: [from, to], grams, low, high, how, cites, ...p }) => {
		for (const cite of cites) CITES.push({ label: `OLDER ${id} ${from}–${to}`, cite });
		return {
			...p,
			alone: true,
			value: TROY_OUNCE / grams,
			...(low && high ? { low: TROY_OUNCE / high, high: TROY_OUNCE / low } : {}),
			year: (from + to) / 2,
			span: (to - from) / 2,
			note: `${how} ${cites.map(citeText).join(' ')}`
		};
	});

// ── The Indo-Scythian tetradrachm ─────────────────────────────────────────────
const AZES: Point[] = [
	{
		years: [-50, -34],
		grams: 9.6,
		tier: 'D',
		source: 'azes-berlin',
		how: 'One tetradrachm of Azes: 9.60 g, counted as pure silver, as its fineness is not given (inference). Others weigh 8.5–9.9 g. Later ones held less silver, by an unknown amount, so later years have no value.',
		cites: [
			read(
				'Münzkabinett, Staatliche Museen zu Berlin, no. 144991 of museum-digital: a tetradrachm of Azes, 51–35 BCE',
				'https://smb.museum-digital.de/pdf/object/144991.pdf?lang=en',
				'Weight: 9.60 g'
			)
		]
	}
];

// ── The Western Satraps' drachm ───────────────────────────────────────────────
export const BUD = (quote: string | string[]) =>
	read(
		'Bud, G., “Evidence for Cultural Influence and Trade in the Coinage of the Western Kshatrapas”',
		'https://escholarship.org/content/qt4hf6h077/qt4hf6h077.pdf',
		quote
	);
const SATRAPS: Point[] = [
	{
		years: [43, 409],
		grams: 2.2 * 0.87,
		low: 2.2 * 0.8,
		high: 2.2 * 0.94,
		tier: 'D',
		source: 'western-satraps',
		how: '2.2 g at 80–94% silver: 1.9 g (derived), the middle of the two.',
		cites: [
			read(
				'National Museum of Finland, “Western Satraps’ ‘drachma’ from India”',
				'https://www.kansallismuseo.fi/en/digitaalinen-kokoelma/tutkijan-valinta/antiikin-rahoja/lantisten-satraappien-drakma-intiasta',
				'The coin is silver, 14 mm in diameter and 2,2 g in weight.'
			),
			BUD('The purity of silver remained reasonably constant')
		]
	}
];

// ── The Timurid tanga ─────────────────────────────────────────────────────────
export const TIMURID = (quote: string | string[]) =>
	read(
		'“Timurid Coinage and Money”, Ancient History Sites, after S. Album, “Coins and Coinage”, Encyclopædia Iranica',
		'https://www.ancient-history-sites.com/timurid/context/economy/coinage/',
		quote
	);
const tanga = (years: [Year, Year], grams: number, how: string, quote: string): Point => ({
	years,
	grams,
	tier: 'D',
	source: 'timurid-coinage',
	how: `${how}: about ${grams} g, counted as pure silver, as its fineness is not given (inference).`,
	cites: [TIMURID(quote)]
});
const TANGA: Point[] = [
	tanga([1392, 1405], 6.2, 'Timur’s own', 'about 6.2 grams'),
	tanga(
		[1406, 1423],
		5.65,
		'After Timur',
		'After his death in 1405, the tanga’s weight fell to about 5.65 grams.'
	),
	tanga(
		[1424, 1489],
		5.15,
		'Shah Rukh’s, of 1424',
		'Shah Rukh established the lighter shahrokhi tanga at roughly 5.15 grams.'
	),
	tanga(
		[1490, 1507],
		4.78,
		'Husayn Bayqara’s, of 1490',
		'Sultan Husayn Bayqara reduced the tanga again in 1490, to about 4.78 grams.'
	)
];

// ── The Shaybanid and Janid tanga ─────────────────────────────────────────────
export const DAVIDOVICH = (page: string, quote: string | string[]) =>
	read(
		`E. A. Davidovich, “Monetary Policy and Currency Circulation under the Shaybanid and the Janid Dynasties”, History of Civilizations of Central Asia, vol. V (UNESCO), p. ${page}`,
		'https://en.unesco.org/silkroad/sites/default/files/knowledge-bank-article/vol_V%20silk%20road_monetary%20systems%20and%20prices.pdf',
		quote
	);
const MISQAL = DAVIDOVICH(
	'443',
	'The standard weight for the base denomination remained at 1 misqāl (4.8 g).'
);
const bukhara = (
	years: [Year, Year],
	[low, grams, high]: [number, number, number],
	how: string,
	...cites: Citation[]
): Point => ({
	years,
	grams,
	...(low < high && { low, high }),
	tier: 'D',
	source: 'davidovich-tanga',
	how,
	cites
});
const BUKHARAN: Point[] = [
	bukhara(
		[1507, 1510],
		[5.15, 5.15, 5.15],
		'Muhammad Shaybani’s after his reform: 5.15 g on average, counted as pure silver, as its fineness is not given (inference).',
		DAVIDOVICH('434', 'around 90 per cent weigh 5.1–5.2 g (average: 5.15 g)')
	),
	bukhara(
		[1511, 1539],
		[4.55, 4.7, 4.8],
		'Kuchkunji’s and his followers’: 4.8 g by the standard, and 4.7 to 4.55 g on average, counted as pure silver (inference).',
		DAVIDOVICH('438', 'the standard weight actually remained unchanged, at 1 misqāl (4.8 g)')
	),
	bukhara(
		[1583, 1598],
		[4.5, 4.5, 4.5],
		'Abdullah Khan II’s: 4.5 g on average, and pure silver at Bukhara.',
		DAVIDOVICH('439', 'minted in 991/1583 is equal to 4.5 g.'),
		DAVIDOVICH('440', 'reached the highest level of purity – 960 carats.')
	),
	bukhara(
		[1605, 1614],
		[4.32, 4.32, 4.32],
		'The first Janids’: 4.8 g by the standard at 90% silver, as deeds of 1608 and 1609 have it: 4.32 g (derived).',
		MISQAL
	),
	bukhara(
		[1615, 1655],
		[2.88, 3.36, 3.84],
		'Imam Quli’s and Nadr Muhammad’s: 4.8 g by the standard at 60–80% silver, as deeds of 1615–42 have it: about 3.36 g (derived).',
		MISQAL,
		DAVIDOVICH('444', 'their silver content was not less than 60 per cent.')
	),
	bukhara(
		[1680, 1698],
		[1.08, 1.14, 1.2],
		'Subhan Quli’s: 4.8 g by the standard at 22.5–25% silver, as deeds of 1680–95 have it: about 1.14 g (derived).',
		MISQAL,
		DAVIDOVICH(
			'444',
			'During the third stage, tangas were minted with 35–22.5 per cent silver content.'
		)
	),
	bukhara(
		[1753, 1758],
		[0.72, 0.95, 1.17],
		'Muhammad Rahim’s: 2.4–3.9 g at about 30% silver: about 0.95 g (derived).',
		DAVIDOVICH('446', 'had around 30 per cent silver content and 70 per cent copper content.')
	)
];

// ── The Novgorod denga ────────────────────────────────────────────────────────
export const NOVGOROD = (quote: string | string[]) =>
	read(
		'N. Khan, chapter of “Денежные системы Древней Руси и Золотой Орды в конце XIII – первой половине XV вв.” (2015)',
		'https://nkhan.ru/glava-iz-monografii-denezhnyie-sistemyi-drevney-rusi-i-zolotoy-ordyi-v-kontse-xiii-pervoy-polovine-xv-vv-vzaimovliyanie-i-protivostoyanie/',
		quote
	);
const DENGA: Point[] = [
	{
		years: [1420, 1478],
		grams: 0.73,
		low: 0.6,
		high: 0.78,
		tier: 'D',
		source: 'khan-novgorod',
		how: 'One denga of the republic: 0.76 g by the standard of the first ones, 96% silver, as almost all that Sotnikova examined were: 0.73 g (derived). The range is from a type that weighs 0.63 g to the 0.81 g given for those after 1446, at the same 96% (inference).',
		cites: [
			NOVGOROD([
				'эти малоформатные монеты имели вес стопы 0,76 г.',
				'Практически все монеты, исследованные Сотниковой, имеют высокую пробу 960°'
			]),
			read(
				'Numista, N# 353827: a denga of the Novgorod Republic, 1420–1447',
				'https://en.numista.com/353827',
				'Weight 0.63 g'
			)
		]
	}
];

// ── The ganza of Pegu ─────────────────────────────────────────────────────────
export const PEGU = (quote: string | string[]) =>
	read(
		'Cesare Federici on Pegu in 1569, “Duties and Currency in Pegu”, SOAS Bulletin of Burma Research 2 (2), p. 140, as quoted at Burmese History',
		'https://slipperybannanapeel.blogspot.com/2006/02/federicis-most-quoted-passage-is-on.html',
		quote
	);
const GANZA: Point[] = [
	{
		// Half of 3.55 g, a Venetian's own ducat
		years: [1569, 1569],
		grams: 1.77,
		tier: 'D',
		source: 'federici-ganza',
		how: 'One viss of ganza, an alloy of copper and lead: about half a Venetian ducat of 3.55 g of gold (derived). It was Federici’s own ducat, by inference: he was a Venetian merchant. It had no gold in it. Ralph Fitch put it at half an English crown or somewhat less in 1586.',
		cites: [PEGU('commonly a Byza of a Ganza is worth (after our account) halfe a Ducket')]
	}
];

// ── The Chagatai dinar ────────────────────────────────────────────────────────
export const KEBEK = (quote: string | string[]) =>
	read(
		'Noble Numismatics, sale 51, lot 4343: a sixth of a dinar of Kebek, Bukhara, AH 724',
		'https://www.noble.com.au/auctions/lot/?id=35595',
		quote
	);
const CHAGATAI: Point[] = [
	{
		years: [1318, 1326],
		grams: 8,
		tier: 'D',
		source: 'noble-kebek',
		how: 'Kebek’s silver dinar, of six dirhams: about 8 g, counted as pure silver, as its fineness is not given (inference). One of 1325 in the Khalili Collections weighs 7.73 g.',
		cites: [
			KEBEK('the dinar Kebeki of about eight grams'),
			read(
				'Khalili Collections, Islamic Coins: a silver dinar of Kebek, Samarqand, 725 AH',
				'https://www.khalilicollections.org/?p=26369',
				'7.73g'
			)
		]
	}
];

// ── The balish ────────────────────────────────────────────────────────────────
export const CATHAY = (quote: string | string[]) =>
	read(
		'Yule, H., ed. (1866). Cathay and the Way Thither, vol. I. London: Hakluyt Society, p. 116',
		'https://dsr.nii.ac.jp/toyobunko/III-2-F-b-2/V-1/page/0390.html.en',
		quote
	);
/** The weight of a gold dinar. */
const MITHQAL = 4.25;
const BALISH: Point[] = [
	{
		years: [1218, 1312],
		grams: 500 * MITHQAL,
		low: 1900,
		high: 500 * MITHQAL,
		tier: 'D',
		source: 'yule-balish',
		how: '500 mithqals of silver, by the Persian historian Juvayni (died 1283), at 4.25 g: 2,125 g (derived). Ingots of the Yuan of 50 liang, which it is taken to be, weigh a little less, about 1.9–2 kg.',
		cites: [CATHAY('was a weight of five hundred mithkals')]
	}
];

// ── The Hafsids' and Marinids' dinar ─────────────────────────────────────────
const MAGHREB: Point[] = [
	{
		years: [1229, 1249],
		grams: 4.78,
		tier: 'D',
		source: 'hafsid-dinar',
		how: 'One double dinar of the Almohads’ standard, of Abu Zakariyya’ Yahya I: 4.78 g, counted as pure gold (inference).',
		cites: [
			read(
				'Wikimedia Commons, “Abu Zakariyya’ Yahya I – Hafsids AV Double Dinar” (Classical Numismatic Group)',
				'https://commons.wikimedia.org/wiki/File:Abu_Zakariyya%27_Yahya_I_-_Hafsids_AV_Double_Dinar_10000506.jpg',
				'AV Double Dinar (28mm, 4.78 g, 12h)'
			)
		]
	},
	{
		years: [1435, 1488],
		grams: 4.75,
		tier: 'D',
		source: 'hafsid-dinar',
		how: 'One dinar of Abu ‘Amr ‘Uthman: 4.75 g, counted as pure gold (inference).',
		cites: [
			read(
				'Münzkabinett, Staatliche Museen zu Berlin, no. 18253089, Hafsiden: Abu ’Amr Uthman',
				'https://smb.museum-digital.de/object/256927',
				'Gewicht: 4.75 g'
			)
		]
	}
];

// ── The Norwegian penny ───────────────────────────────────────────────────────
export const UMK = (quote: string | string[]) =>
	read(
		'University Museum of Cultural Heritage, Oslo, “Year 1055: Harald Hardråde establishes a national monetary system”',
		'https://www.dokpro.uio.no/umk_eng/tidsreise/1055.html',
		quote
	);
const NORWAY: Point[] = [
	{
		years: [1047, 1047],
		grams: 0.9 * 0.9,
		tier: 'D',
		source: 'umk-norway',
		how: '0.90 g at about 90% silver: 0.81 g (derived), as Harald Hardrada’s first pennies were.',
		cites: [UMK('This coin was based on a weight of 0.90 grams')]
	},
	{
		years: [1066, 1066],
		grams: 0.9 * 0.3,
		tier: 'D',
		source: 'umk-norway',
		how: '0.90 g at a little over 30% silver: 0.27 g (derived), as his last were, or a little more.',
		cites: [UMK('to an average of only just above 30%')]
	}
];

// ── The Hungarian denár ───────────────────────────────────────────────────────
export const COINWEEK = (quote: string | string[]) =>
	read(
		'Markowitz, M., “Coins of Medieval Hungary: Part I”, CoinWeek',
		'https://coinweek.com/world-coins/coins-of-medieval-hungary-part-i/',
		quote
	);
const HUNGARY: Point[] = [
	{
		years: [1095, 1116],
		grams: 0.35,
		tier: 'D',
		source: 'coinweek-hungary',
		how: 'Coloman’s small pennies: about 0.35 g, counted as pure silver, as the fineness is not given (inference).',
		cites: [COINWEEK('small flans (10-12 mm, about 0.35 gram)')]
	}
];

// ── The German pfennig ────────────────────────────────────────────────────────
const GERMANY: Point[] = [
	{
		years: [983, 1050],
		grams: 1.375,
		low: 1.25,
		high: 1.5,
		tier: 'D',
		source: 'otto-adelheid',
		how: 'The Otto-Adelheid pfennig of Saxony, one of the commonest: 1.25–1.5 g, counted as pure silver, as the fineness is not given (inference). Other mints had their own.',
		cites: [wiki('Otto Adelheid Pfennig', 'the silver coins weighed around 1.5 to 1.25 g')]
	}
];

// ── The Javanese massa ────────────────────────────────────────────────────────
export const NUMISTA_MASA = (quote: string | string[]) =>
	read('Numista, “1 Masa”, no. 337267, after Wicks (1986)', 'https://en.numista.com/337267', quote);
const JAVA: Point[] = [
	{
		years: [800, 899],
		grams: 2.4,
		tier: 'D',
		source: 'nusantara-massa',
		how: 'The unit of weight, 2.4 g, counted as pure silver (inference). The coins soon held less, so later years have no value.',
		cites: [
			wiki('Early Nusantara coins', 'masa 2.4 grams'),
			read(
				'Fishman, a silver massa with a sandalwood flower (MA-Shops)',
				'https://www.ma-shops.com/fishman/item.php?id=45217',
				'the quality of the silver quickly deteriorated'
			)
		]
	}
];

export const OLDER_SERIES: AncientSeries[] = [
	{ id: 'X-XIS', hub: 'XAG', reach: 0, anchors: points('X-XIS', AZES) },
	{ id: 'X-XWS', hub: 'XAG', reach: 0, anchors: points('X-XWS', SATRAPS) },
	{ id: 'X-XTT', hub: 'XAG', reach: 0, anchors: points('X-XTT', TANGA) },
	{ id: 'X-XSH', hub: 'XAG', reach: 0, anchors: points('X-XSH', BUKHARAN) },
	{ id: 'X-NVD', hub: 'XAG', reach: 0, anchors: points('X-NVD', DENGA) },
	{ id: 'X-XGZ', hub: 'XAU', reach: 0, anchors: points('X-XGZ', GANZA) },
	{ id: 'X-XKB', hub: 'XAG', reach: 0, anchors: points('X-XKB', CHAGATAI) },
	{ id: 'X-XBA', hub: 'XAG', reach: 0, anchors: points('X-XBA', BALISH) },
	{ id: 'X-XHF', hub: 'XAU', reach: 0, anchors: points('X-XHF', MAGHREB) },
	{ id: 'X-NOP', hub: 'XAG', reach: 0, anchors: points('X-NOP', NORWAY) },
	{ id: 'X-HUA', hub: 'XAG', reach: 0, anchors: points('X-HUA', HUNGARY) },
	{ id: 'X-DEO', hub: 'XAG', reach: 0, anchors: points('X-DEO', GERMANY) },
	{ id: 'X-XMA', hub: 'XAG', reach: 0, anchors: points('X-XMA', JAVA) }
];
export const OLDER_CITES = CITES;

/** What the sources say of each, for its details (histories.ts). */
export const OLDER_HISTORIES: [id: string, ...excerpts: Citation[]][] = [
	['X-XWS', BUD('These coins were obviously popular as a means of exchange')],
	[
		'X-XTT',
		TIMURID(
			'In 1392–94, Timur introduced a silver denomination called the tanga across most of his growing realm.'
		),
		book('iranica-dirham', 3, 'introduced a new silver coin called the tanka')
	],
	[
		'X-XSH',
		DAVIDOVICH('443–444', [
			'The standard weight for the base denomination remained at 1 misqāl (4.8 g).',
			'During the third stage, tangas were minted with 35–22.5 per cent silver content.'
		])
	],
	[
		'X-NVD',
		read(
			'Encyclopedia.com (Encyclopedia of Russian History), “Denga”',
			'https://encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/denga',
			'by the 1420s in Tver, Novgorod, and Pskov.'
		)
	],
	[
		'X-XGZ',
		PEGU('It is not the money of the King, but everie man may stampe it that will'),
		read(
			'Alexander Hamilton, 1727, quoted by R. C. Temple in The Indian Antiquary 60',
			'https://jainqq.org/pagetext/Indian_Antiquary_Vol_60/032552/90',
			'plenty of ganse lead, which passeth all over the Pegu Dominions for Money.'
		)
	],
	[
		'X-XKB',
		KEBEK(
			'Kibak Khan became first Chaghatayid to place his name on the coinage. He introduced a new denomination, the dinar Kebeki'
		)
	],
	['X-XBA', CATHAY('the balish, whether of gold or silver, was a weight of five hundred mithkals')],
	[
		'X-XHF',
		read(
			'Qantara, “Hafsid dinar”',
			'https://www.qantara-med.org/public/show_document.php?do_id=632&lang=en',
			'The dimensions and weights of Hafsid dinars exceeded those set by Islamic legislation and those of the coins of their predecessors.'
		),
		read(
			'Bank Al-Maghrib Museum, “The great gold empires”',
			'https://www.bkam.ma/museum/The-history-of-currency/The-great-gold-empires',
			'The Merinids did not strike money until the rule of Abu Bakr Ben Abd Al-Haqq in the 13th Century.'
		)
	],
	[
		'X-NOP',
		UMK([
			'By tracing the development of minting we can see that there was a systematic, planned degrading of the silver content.',
			'coin finds testify to these coins having been used and hoarded throughout the country'
		])
	],
	[
		'X-HUA',
		COINWEEK([
			'small flans (10-12 mm, about 0.35 gram)',
			'the cost of this adventure was so great he was forced to debase the coinage, which fell to about 75% silver.'
		])
	],
	[
		'X-XMA',
		NUMISTA_MASA(
			'Silver coinage used in the Malay archipelago between the ninth to thirteenth centuries.'
		)
	]
];
