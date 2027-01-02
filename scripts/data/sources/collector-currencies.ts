/**
 * Currencies that collectors' catalogues list and the app lacked (R-171, 2026-12-28): Yemen's silver
 * riyal, the Algerian budju, the Mahdist dollar, China's customs gold unit and Northeast yuan, Okinawa's
 * B yen, the livre of the Isles of France and Bourbon, the Azerbaijani rouble and Armenia’s two, the Tuvan
 * akşa, the West Irian and Riau rupiahs and North Vietnam's first đồng. Years without a figure are left
 * empty; nothing is joined across them. The evidence, with what was left out and why, is in
 * docs/research/investigations/R-171-collector-sites/ (HANDOFF.md, notes/ and data/).
 */
import type { Currency, Tier, Year } from '../../../src/lib/domain/types.js';
import { book, citeText, doc, read, type Citation } from '../cite.js';
import type { AncientAnchor, AncientSeries } from './ancient.js';
import { TROY_OUNCE } from './bullion.js';

const CITES: { label: string; cite: Citation }[] = [];
interface Point {
	years: [Year, Year];
	/** Units of the currency per unit of the hub. */
	value: number;
	low?: number;
	high?: number;
	tier: Tier;
	source: string;
	how: string;
	cites: Citation[];
	hub?: string;
}
const points = (id: string, list: Point[]): AncientAnchor[] =>
	list.map(({ years: [from, to], how, cites, ...p }) => {
		for (const cite of cites) CITES.push({ label: `COLLECTOR ${id} ${from}–${to}`, cite });
		return {
			...p,
			year: (from + to) / 2,
			span: (to - from) / 2,
			note: `${how} ${cites.map(citeText).join(' ')}`
		};
	});
const ia = (item: string) => `https://archive.org/details/${item}`;
const perOunce = (grams: number) => TROY_OUNCE / grams;

// ── Yemen's silver riyal ──────────────────────────────────────────────────────
export const YEMEN_RIYAL_SILVER = doc(
	'schuler-asia-2005',
	'1 Yemeni imadi = 23.389g silver = 1 Maria Theresa thaler (which was also legal tender)'
);
export const YEMEN_BUQSHA = read(
	'Naval Intelligence Division (1946). Western Arabia and the Red Sea, p. 528',
	ia('in.ernet.dli.2015.106363'),
	[
		'The basis of the currency is the riyal or Maria-Theresa dollar.',
		'consists of the buqsha, 40 of which equal one riyal.'
	]
);
const YEMEN_RIYAL: Point[] = [
	{
		years: [1924, 1964],
		value: perOunce(23.389),
		tier: 'C',
		source: 'schuler-asia',
		how: 'By its silver, 23.389 g, the same as the Maria Theresa thaler, which passed beside it. Few riyals were struck, and most payments were in thalers. One coin of 1344 AH weighs 28.06 g (Khalili Collections, no. 5811). What it bought followed the price of silver.',
		cites: [YEMEN_RIYAL_SILVER, YEMEN_BUQSHA]
	}
];

// ── The Algerian budju ────────────────────────────────────────────────────────
export const BUDJU_PAMUK = book('pamuk-2000', 183, [
	'One budju equaled three silver',
	'one budju exchanged for 1.85 French francs'
]);
export const BUDJU_WITHDRAWN = read(
	'Gouverneur général de l’Algérie, circular no. 3 of 19 May 1849, Bulletin officiel des actes du gouvernement, no. 320, pp. 203–204',
	'https://gallica.bnf.fr/',
	[
		'Les anciennes monnaies algériennes seront retirées de la circulation',
		'd’après les bases du tarif du 7 mai 1830'
	]
);
const MARCEL = read(
	'Marcel, J.-J. (1837). Vocabulaire français-arabe des dialectes vulgaires africains. Paris: Hingray, p. 454',
	ia('vocabulairefrana00marc'),
	'Piastre-Boudjou (valant à Alger 1 fr. 86 cent.)'
);
const BUDJU: Point[] = [
	{
		years: [1822, 1829],
		value: 1 / 1.85,
		tier: 'B',
		source: 'pamuk-2000',
		how: 'About 1.85 French francs in the 1820s, for a coin of nearly 10 g at 85% silver. Its silver, about 8.5 g, was worth 1.89 francs (derived). The American consul counted 60 mazuna to the Spanish dollar, which would make the budju of 24 worth about 2.16 francs; his figure may be older than the lighter coin.',
		cites: [
			BUDJU_PAMUK,
			read(
				'Shaler, W. (1826). Sketches of Algiers. Boston: Cummings, Hilliard, p. 246',
				ia('sketchesofalgier00shal'),
				'sixty of which are equal to a Spanish dollar'
			)
		]
	},
	{
		years: [1830, 1851],
		value: 1 / 1.8,
		low: 1 / 1.86,
		high: 1 / 1.8,
		tier: 'C',
		source: 'quintessences-budju',
		how: '1.80 French francs in private dealings. The French tariff of 7 May 1830 had it at 1.86, and that stood until the coins were withdrawn; the governor-general wrote in 1849 that they passed for markedly less than the tariff. The 1.80 comes from a web page that doesn’t name its source.',
		cites: [
			read(
				'Quintessences, “Les monnaies de la Régence d’Alger, 1ère partie”, 25 December 2016',
				'https://web.archive.org/web/20181001143619/http://quintessences.unblog.fr/2016/12/25/les-monnaies-de-la-regence-dalger-1ere-partie/',
				'dans les transactions particulières il n’est compté qu’à 1 franc 80 centimes'
			),
			MARCEL,
			BUDJU_WITHDRAWN
		]
	}
];

// ── The Mahdist dollar ────────────────────────────────────────────────────────
export const slatin = (page: number, quote: string | string[]) =>
	read(
		`Slatin, R. C. (1896). Fire and Sword in the Sudan. London: Arnold, p. ${page}`,
		ia('fireswordinsuda00slat'),
		quote
	);
const MAHDI_COIN = read(
	'Wingate, F. R. (1891). Mahdiism and the Egyptian Sudan. London: Macmillan, p. 595',
	ia('mahdiismandegyp00winggoog'),
	['The first of these pieces weighs 23 g. 55', 'The second weighs 23 g. 40']
);
export const FIVE_TO_THALER = slatin(542, 'One Maria Theresa dollar = five Omla Gedida dollars.');
const OHRWALDER = read(
	'Wingate, F. R. (1892). Ten Years’ Captivity in the Mahdi’s Camp, 1882–1892, from the manuscripts of Father Joseph Ohrwalder. London: Sampson Low, p. 212',
	ia('tenyearscaptivi00winggoog'),
	'consequently the value of the old dollar has now gone up to 25 piastres'
);
const OMLA_GEDIDA = read(
	'The Making African Connections Digital Archive, “Three Sudanese 20-piastre coins” (Royal Engineers Museum, GGC212)',
	'https://makingafricanconnections.org/s/archive/item/2968',
	'struck in AH 1311 (15 July 1893—5 July 1894) and 1312 (5 July 1894—24 June 1895)'
);
/** Grams of silver in the Mahdi's first dollar, the Khalifa's first, and what the latter's passed for by 1891. */
const MAHDI_SILVER = ((23.55 + 23.4) / 2) * (7 / 8);
const KHALIFA_SILVER = ((23.55 + 23.4) / 2) * (6 / 8);
const MAKBUL_1891 = (20 / 25) * 20 * 1.2027 * 0.83;
/** A fifth of a Maria Theresa thaler of 23.39 g. */
const OMLA_SILVER = 23.39 / 5;
const MAHDIST: Point[] = [
	{
		years: [1885, 1885],
		value: perOunce(((23.55 + 23.4) / 2) * (7 / 8)),
		tier: 'C',
		source: 'slatin-1896',
		how: 'The Mahdi’s first dollar by its silver: two coins of 23.55 and 23.40 g, seven parts in eight silver, or 20.5 g (derived).',
		cites: [
			MAHDI_COIN,
			slatin(
				541,
				'the first dollar coined by the Mahdi was made up of seven parts silver and one part copper'
			)
		]
	},
	{
		years: [1886, 1886],
		value: perOunce(MAHDI_SILVER),
		tier: 'D',
		source: 'slatin-1896',
		how: 'An estimate: the Mahdi’s dollar by its silver, as in 1885. The Khalifa’s own first dollar came after.',
		cites: [MAHDI_COIN]
	},
	{
		years: [1887, 1887],
		value: perOunce(KHALIFA_SILVER),
		tier: 'D',
		source: 'slatin-1896',
		how: 'The Khalifa’s first dollar by its silver: six parts in eight, or 17.6 g if it weighed what the Mahdi’s had (derived; the weight and the year are inferences). It was meant to pass at the Ottoman mejidiye’s value. By Slatin’s account merchants refused it, and the Khalifa seized their goods until they accepted it.',
		cites: [slatin(407, 'should consist of six drachms of silver and two of copper')]
	},
	{
		years: [1888, 1890],
		value: perOunce(Math.sqrt(KHALIFA_SILVER * MAKBUL_1891)),
		tier: 'D',
		source: 'slatin-1896',
		how: 'An estimate: midway between the silver in the dollar of 1887, 17.6 g, and the 16 g that it passed for by 1891 (derived). By Slatin’s account the coins lost silver over time.',
		cites: [
			slatin(
				541,
				'the first dollar coined by the Mahdi was made up of seven parts silver and one part copper'
			),
			OHRWALDER
		]
	},
	{
		years: [1891, 1891],
		value: perOunce(MAKBUL_1891),
		tier: 'D',
		source: 'slatin-1896',
		how: 'By Father Ohrwalder, a prisoner at Omdurman until November 1891: the old Ottoman dollar of 20 piastres passed for 25 in the Khalifa’s money. So his dollar was worth four fifths of one, or 16 g of silver (derived).',
		cites: [OHRWALDER, book('pamuk-2000', 208, 'weighed 1.2027 grams with a')]
	},
	{
		years: [1892, 1892],
		value: perOunce(Math.sqrt(MAKBUL_1891 * OMLA_SILVER)),
		tier: 'E',
		source: 'slatin-1896',
		how: 'An estimate that could be twice too high or too low: midway between 1891’s rate and that of the new money of 1893 (derived).',
		cites: [OHRWALDER, FIVE_TO_THALER]
	},
	{
		years: [1893, 1894],
		value: 5,
		hub: 'X-ATT',
		tier: 'D',
		source: 'slatin-1896',
		how: 'The rate of about 1895 for the newest dollars, the “new money”, whose coins are dated from 1893–94. Older dollars had more silver.',
		cites: [FIVE_TO_THALER, OMLA_GEDIDA]
	},
	{
		years: [1895, 1895],
		value: 5,
		hub: 'X-ATT',
		tier: 'B',
		source: 'slatin-1896',
		how: 'The rate in trade at Omdurman about 1895: five of the newest dollars, two parts silver to five of copper, for one Maria Theresa thaler. Plain copper dollars passed at fifty or sixty to a silver one in the end, by a prisoner’s account that gives no date.',
		cites: [FIVE_TO_THALER]
	},
	{
		years: [1896, 1898],
		value: 5,
		hub: 'X-ATT',
		tier: 'D',
		source: 'slatin-1896',
		how: 'No figure for these years: the rate of about 1895 is carried on to the end of the Mahdist state. The coin was falling, so it was probably worth less.',
		cites: [FIVE_TO_THALER]
	}
];

// ── China's customs gold unit ─────────────────────────────────────────────────
export const cyb1935 = (page: number, quote: string | string[]) =>
	read(`The China Year Book 1935. Shanghai, p. ${page}`, ia('china-year-book-1935'), quote);
export const cyb1939 = (page: number, quote: string | string[]) =>
	read(`The China Year Book 1939. Shanghai, p. ${page}`, ia('china-year-book-1939'), quote);
export const ch1950 = (page: number | string, quote: string | string[]) =>
	read(
		`China Handbook 1950. New York: Rockport Press, p. ${page}`,
		ia('chinahandbook19500chin'),
		quote
	);
export const CGU_DEFINED = cyb1935(
	166,
	'This unit will be equal to 60.1866 centigrammes of pure gold and will, therefore be equivalent to gold dollar 0.40'
);
const BECKER = (quote: string) =>
	read(
		'Becker (1938). A Critical Study of China’s Monetary Problems. Thesis, University of Cincinnati, table 4, p. 156',
		'https://scholar.uc.edu/downloads/4b29b599p?locale=es',
		quote
	);
const CGU_TRADE = (quote: string[]) =>
	read(
		'China Handbook 1937–1943. New York: Macmillan, p. 537, value of imports and exports',
		ia('chinahandbook19300chin'),
		quote
	);
const OFFICIAL_CGU =
	'The customs’ own rate, for paying duty in yuan. On the open market the yuan was worth far less than the unit’s gold.';
export const CGU_TWENTY = ch1950(
	'470–471',
	'Its rate of exchange with the fapi was pegged at one to 20'
);
const CUSTOMS_GOLD: Point[] = [
	{
		years: [1930, 1930],
		value: 1 / 0.4,
		hub: 'USD',
		tier: 'A',
		source: 'china-year-book-1935',
		how: 'By law: 0.601866 g of gold, or 40 US cents. It was a unit for paying import duty, not money in general use.',
		cites: [CGU_DEFINED]
	},
	...(
		[
			[1931, 0.405, '1931 $.405'],
			[1932, 0.388, '1932 .388'],
			[1933, 0.504, '1933 .504'],
			[1934, 0.658, '1934 .658']
		] as const
	).map(([y, usd, quote]): Point => ({
		years: [y, y],
		value: 1 / usd,
		hub: 'USD',
		tier: 'B',
		source: 'becker-1938',
		how: `The customs’ average for ${y}, ${usd} US dollars to the unit, taken from its December returns of trade.${y === 1933 || y === 1934 ? ' The dollar left gold in 1933, so the unit bought more of them.' : ''}`,
		cites: [BECKER(quote)]
	})),
	...(
		[
			[1935, 0.67645],
			[1936, 0.67149],
			[1937, 0.66555]
		] as const
	).map(([y, usd]): Point => ({
		years: [y, y],
		value: 1 / usd,
		hub: 'USD',
		tier: 'B',
		source: 'china-year-book-1939',
		how: `The customs’ average for ${y}: ${usd} US dollars to the unit.`,
		cites: [
			cyb1939(30, [
				'The following were the actual equivalents of the Customs Gold Unit, based on the average exchange value',
				String(usd)
			])
		]
	})),
	{
		years: [1938, 1938],
		value: 1 / 2.3,
		hub: 'X-CNU',
		tier: 'C',
		source: 'china-year-book-1939',
		how: `2.30 yuan to the unit. ${OFFICIAL_CGU}`,
		cites: [cyb1939(612, 'the average official rate of Gold Unit 1=$2.30')]
	},
	...(
		[
			[1939, 542_595, 1_343_018],
			[1940, 755_214, 2_044_365],
			[1941, 799_319, 2_163_756]
		] as const
	).map(([y, units, yuan]): Point => ({
		years: [y, y],
		value: units / yuan,
		hub: 'X-CNU',
		tier: 'C',
		source: 'china-handbook-1943',
		how: `${(yuan / units).toFixed(3)} yuan to the unit: the year’s imports in yuan over the same imports in gold units${y === 1941 ? ', January to October' : ''} (derived). ${OFFICIAL_CGU}`,
		cites: [CGU_TRADE([units.toLocaleString('en-US'), yuan.toLocaleString('en-US')])]
	})),
	{
		years: [1942, 1948],
		value: 1 / 20,
		hub: 'X-CNU',
		tier: 'B',
		source: 'china-handbook-1950',
		how: 'Fixed at 20 yuan from 1 April 1942, when its notes were put into general use beside the yuan. It lost value with the yuan from then on, whatever its gold content on paper.',
		cites: [CGU_TWENTY]
	}
];

// ── The Northeast yuan ────────────────────────────────────────────────────────
export const cigManchuria = (page: number, quote: string | string[]) =>
	read(
		`US Central Intelligence Group, Currency in Use in Manchuria, distributed 30 January 1947, p. ${page}`,
		ia('CIA-RDP82-00457R000300220006-2'),
		quote
	);
const NORTHEAST: Point[] = [
	{
		years: [1946, 1946],
		value: 415,
		low: 365,
		high: 450,
		hub: 'USD',
		tier: 'D',
		source: 'cig-manchuria-1947',
		how: 'Changchun, three days in October and November 1946: 450, 430 and 365 to the US dollar, a mean of 415 (derived). It stands for the year. In the same months one Northeast yuan bought 10 to 12 ordinary yuan on the black market, and 13 at the official rate.',
		cites: [
			cigManchuria(2, 'The exchange rate between NEC and U.S. dollars in Changchun was as follows'),
			cigManchuria(3, [
				'at the rate of 1 NEC to 13 CNC.',
				'blackmarket prices put the NEC at the ratio of 1:10 or 1:12 with CNC.'
			])
		]
	},
	{
		years: [1947, 1947],
		value: 1 / 11.5,
		hub: 'X-CNU',
		tier: 'C',
		source: 'frus-1948-mukden',
		how: '11.5 ordinary yuan to one Northeast yuan, “the level prevailing during the past two years” as the US consul at Mukden wrote in May 1948. The black market there gave 1,000 to the US dollar in March 1947 and 3,300 in June.',
		cites: [
			read(
				'Papers Relating to the Foreign Relations of the United States, 1948, vol. VII, document 204, p. 263',
				'https://history.state.gov/historicaldocuments/frus1948v07/d204',
				'the rate of exchange remain at the level prevailing during the past two years (CNC 11.5 equals about NE 1)'
			),
			read(
				'Papers Relating to the Foreign Relations of the United States, 1947, vol. VII, document 178, p. 211',
				'https://history.state.gov/historicaldocuments/frus1947v07/d178',
				'Black market value US dollar at Mukden now TP dollars 3,300 against TP dollars 1,000 March 1.'
			)
		]
	},
	{
		years: [1948, 1948],
		value: 1 / 11.5,
		hub: 'X-CNU',
		tier: 'B',
		source: 'tw-archives-gold-yuan',
		how: 'The official rate until 22 August 1948, 11.5 ordinary yuan to one Northeast yuan. The gold yuan’s law then valued it at 10.',
		cites: [
			read(
				'Ministry of Finance (Republic of China) to the Central Bank, 31 August 1948, National Archives Administration (Taiwan), 0037/000308/1',
				'https://www.archives.gov.tw/tw/arctw/69-2018.html',
				'每東北流通券折合法幣十一元五角'
			)
		]
	}
];

// ── Okinawa's B yen ───────────────────────────────────────────────────────────
const okinawa = (title: string, record: string, page: number, quote: string | string[]) =>
	read(
		`${title} (Okinawa Prefectural Archives)`,
		`https://www3.archives.pref.okinawa.jp/RDA/data01/${record}/index.html?page=${page}`,
		quote
	);
export const B_YEN_SOLE = okinawa(
	'US Military Government in the Ryukyu Islands, Special Proclamation no. 30, 21 July 1948',
	'RDAP000032',
	333,
	'Type "B" Military Yen is hereby established as the sole legal tender in the Ryukyus.'
);
const B_YEN_1946 = okinawa(
	'US Naval Military Government, Special Proclamation no. 7, article 1, effective 15 April 1946',
	'RDAP000032',
	23,
	'at the rate of one for one.'
);
const B_YEN_120 = okinawa(
	'US Military Government in the Ryukyu Islands, Ordinance no. 6, 12 April 1950, article I',
	'RDAP000027',
	110,
	'the Military Conversion Rate of 50 Type "B" yen equal one U. S. dollar is changed to 120 Type "B" yen equal one U. S. dollar.'
);
/** At 120 yen to the dollar, half a cent is 0.60 yen: 100 sen to the yen (derived). */
export const B_YEN_SEN = okinawa(
	'High Commissioner of the Ryukyu Islands, Ordinance no. 14, 15 September 1958, section 2',
	'RDAP000030',
	151,
	'less than 60 Sen or less than one-half Cent'
);
export const B_YEN_END = okinawa(
	'High Commissioner of the Ryukyu Islands, Ordinance no. 14, 15 September 1958, sections 1 and 2',
	'RDAP000030',
	151,
	[
		'From and after 0001, 16 September 1958, the U. S. Dollar',
		'shall be reduced to U. S. Dollars at the rate of 120 Type "B" Yen to One Dollar.'
	]
);
export const RYUKYU_MISSION = (quote: string | string[]) =>
	read(
		'Supreme Commander for the Allied Powers, Economic and Scientific Section, Economic Mission to the Ryukyus, December 1949, p. 34 (Michigan State University Archives)',
		'https://onthebanks.msu.edu/recordFiles/162-565-7221/UA17-348_Box5384_folder23.pdf',
		quote
	);
const FISCH = (page: number, quote: string | string[]) =>
	read(
		`Fisch, A. G. (1988). Military Government in the Ryukyu Islands, 1945–1950. Washington: US Army Center of Military History, p. ${page}`,
		ia('militarygovernme00arno'),
		quote
	);
const B_YEN: Point[] = [
	{
		years: [1945, 1945],
		value: 10,
		tier: 'D',
		source: 'fisch-1988',
		how: '10 to the US dollar, a provisional rate that the invading army set for its own pay and accounts. Nobody else could exchange at it.',
		cites: [
			FISCH(242, [
				'The provisional rate of exchange will be ten Supplemental Military Yen Series B to one U.S dollar.',
				'exclusively for pay of military and naval personnel and for accounting purposes'
			])
		]
	},
	{
		years: [1946, 1946],
		value: 1,
		hub: 'JPY',
		tier: 'C',
		source: 'ryukyu-ordinances',
		how: 'At par with the Japanese yen, for which it was exchanged one for one. In August 1946 the black market gave 120 to 130 Japanese yen for 100.',
		cites: [B_YEN_1946]
	},
	{
		years: [1947, 1948],
		value: 50,
		tier: 'C',
		source: 'ryukyu-mission-1949',
		how: '50 to the US dollar, the military conversion rate from March 1947. It was meant for soldiers’ money and later used to pay local workers. No market rate was found for these two years; by law it was still at par with the Japanese yen, which fell further.',
		cites: [
			RYUKYU_MISSION([
				'A ¥50 per $1 military conversion rate was established for Japan, Korea, and the Ryukyus by the Far East Command in March 1947.',
				'the Ryukyuan rate has not been disturbed'
			])
		]
	},
	{
		years: [1949, 1949],
		value: 140,
		low: 50,
		high: 250,
		tier: 'C',
		source: 'ryukyu-mission-1949',
		how: 'About 140 to the US dollar on the black market for the forces’ dollar notes, in late 1949. The official rate was still 50. Imports sold at prices that made the dollar about 250, and exports about 200.',
		cites: [
			RYUKYU_MISSION(
				"There existed a sizeable black market for MPC's which was paying around ¥140 for each $1 military certificate."
			)
		]
	},
	{
		years: [1950, 1950],
		value: 120,
		tier: 'B',
		source: 'ryukyu-ordinances',
		how: '120 to the US dollar from 12 April 1950, and so three Japanese yen. The legal rate had been 50 until the day before, but the market was already near the new one.',
		cites: [B_YEN_120]
	},
	{
		years: [1951, 1958],
		value: 120,
		tier: 'A',
		source: 'ryukyu-ordinances',
		how: 'Fixed by law at 120 to the US dollar, and exchanged for dollars at that rate in September 1958.',
		cites: [B_YEN_120, B_YEN_END]
	}
];

// ── The livre of the Isles of France and Bourbon ──────────────────────────────
export const laporte = (page: number | string, quote: string | string[]) =>
	read(
		`Laporte, L. (1908). Le problème monétaire dans nos vieilles colonies. Paris, p. ${page}`,
		ia('leproblememoneta00lapo'),
		quote
	);
export const unienville = (page: number | string, quote: string | string[]) =>
	read(
		`d’Unienville, C. M. A. (1838). Statistique de l’île Maurice et ses dépendances, vol. 1. Paris, p. ${page}`,
		ia('bub_gb_IJE9AAAAMAAJ'),
		quote
	);
const prentout = (page: number | string, quote: string | string[]) =>
	read(
		`Prentout, H. (1901). L’Île de France sous Decaen, 1803–1810. Paris: Hachette, p. ${page}`,
		ia('liledefrancesous00pren'),
		quote
	);
export const COLONIAL_LIVRE = book('chalmers-1893', 361, 'reckoned 10 to the dollar');
const LIVRE_PAPER = laporte(
	'117, note 1',
	'valait en 1760 7 livres 10 sous ; en 1761, 12 livres 10 sous ; en 1762, 15 livres ; en 1763, 20 livres ; en 1764, 22 livres 19 sous ; en 1765, 15 livres ; en 1766, 15 livres'
);
const REVOLUTION = 'In the colony’s paper, against a par of 10 livres in coin. Coin went on at 10.';
const MASCARENE: Point[] = [
	{
		years: [1723, 1723],
		value: 3,
		tier: 'C',
		source: 'liganda-reunion',
		how: 'The Spanish dollar rated at 3 livres by the French East India Company in 1723.',
		cites: [doc('liganda-re', '3 Mascarenes Livres')]
	},
	{
		years: [1729, 1759],
		value: 3.6,
		tier: 'B',
		source: 'laporte-1908',
		how: 'Fixed at 3 livres 12 sols to the Spanish dollar in 1729.',
		cites: [
			laporte(114, 'en 1729, un arrêt qui en réglait le cours à 3 livres 12 sols.'),
			unienville(357, 'que pour 3 livres 12 sous')
		]
	},
	...(
		[
			[1760, 7.5],
			[1761, 12.5],
			[1762, 15],
			[1763, 20],
			[1764, 22.95],
			[1765, 15],
			[1766, 15]
		] as const
	).map(([y, v]): Point => ({
		years: [y, y],
		value: v,
		tier: 'B',
		source: 'laporte-1908',
		how: `${v} livres to the Spanish dollar in the Company’s paper, by the table drawn up under the king’s letters of 1768 to scale down old debts. The Company’s rate was still 3 livres 12 sols.`,
		cites: [LIVRE_PAPER]
	})),
	{
		years: [1767, 1771],
		value: 5.3,
		tier: 'B',
		source: 'unienville-1838',
		how: '5 livres 6 sols of the king’s money to the Spanish dollar, by order of 1767, until 5 November 1771. The king’s treasury took 3 livres 12 sols of the Company’s money for the same sum.',
		cites: [
			unienville(
				357,
				'En 1767, la piastre fut, par ordre du roi, fixée à la valeur de 5 livres 6 sols; elle conserva cette valeur jusqu’au 5 novembre 1771'
			),
			laporte(
				'122, note',
				'pour 3 livres 12 sols, monnaie de Compagnie, il leur est délivré 5 livres 6 sols monnaie de carte'
			)
		]
	},
	{
		years: [1772, 1776],
		value: 6,
		tier: 'B',
		source: 'unienville-1838',
		how: '6 livres to the Spanish dollar from 5 November 1771.',
		cites: [unienville(357, 'époque à laquelle elle fut portée à six livres')]
	},
	{
		years: [1777, 1777],
		value: 7.5,
		tier: 'C',
		source: 'chalmers-1893',
		how: '7½ livres to the Spanish dollar at the start of 1777. It rose to 10 over the next seven years, and sometimes to 12.',
		cites: [book('chalmers-1893', 361, 'the Spanish dollar was rated at')]
	},
	{
		years: [1781, 1791],
		value: 10,
		tier: 'B',
		source: 'unienville-1838',
		how: '10 livres to the Spanish dollar by 1781, when a royal edict ended the paper of the time, and from then on in coin.',
		cites: [
			unienville('357–358', 'elle se trouvait fixée au taux de 10 livres'),
			laporte('134, note', 'à raison de 10 livres pour 1 piastre')
		]
	},
	{
		years: [1793, 1793],
		value: 25.5,
		tier: 'B',
		source: 'laporte-1908',
		how: `25 livres 10 sols of paper to the Spanish dollar, by a letter of 24 September 1793. ${REVOLUTION}`,
		cites: [
			laporte(
				'138, note',
				'Le cours actuel de la piastre est de 25 livres 10 papier-monnaie pour 1 piastre effective'
			)
		]
	},
	{
		years: [1794, 1794],
		value: 10 / (1 - 0.67),
		tier: 'C',
		source: 'laporte-1908',
		how: `The paper had lost 67% of its value in 1794, or 30 livres to the Spanish dollar (derived). ${REVOLUTION}`,
		cites: [laporte(137, 'En 1794, elle resta presque stationnaire à 67 0/0.')]
	},
	{
		years: [1795, 1795],
		value: 10 / (1 - 0.88),
		tier: 'C',
		source: 'laporte-1908',
		how: `The paper had lost 88% of its value by September 1795, or 83 livres to the Spanish dollar (derived). ${REVOLUTION}`,
		cites: [laporte(137, 'En septembre 1795 la perte était de 88 0/0.')]
	},
	{
		years: [1796, 1796],
		value: 1000,
		tier: 'D',
		source: 'laporte-1908',
		how: `The paper had lost 99% of its value in 1796, or about 1,000 livres to the Spanish dollar (derived), and was worth nothing by October. ${REVOLUTION}`,
		cites: [
			laporte(138, 'L’année suivante c’était 99 0/0'),
			prentout('209–210', 'en 1800, la piastre valait 10 000 livres en papier')
		]
	},
	{
		years: [1797, 1803],
		value: 10,
		tier: 'D',
		source: 'prentout-1901',
		how: 'In coin: 10 livres to the Spanish dollar, the rate at which debts were settled after the paper. What paper was left was worth almost nothing, 10,000 livres to the dollar in 1800, and most trade was in coffee, warehouse receipts and coin.',
		cites: [
			prentout(210, 'acquittées en piastres effectives à dix livres l’une, argent de la colonie'),
			prentout('209–210', 'en 1800, la piastre valait 10 000 livres en papier')
		]
	},
	{
		years: [1804, 1821],
		value: 10,
		tier: 'B',
		source: 'prentout-1901',
		how: '10 livres to the Spanish dollar in coin: the rate at which debts were settled after the paper, and the “colonial livre” of Mauritius under British rule. On Bourbon the dollar passed at 11 livres in 1824.',
		cites: [
			prentout(210, 'acquittées en piastres effectives à dix livres l’une, argent de la colonie'),
			COLONIAL_LIVRE,
			book('kelly-cambist-1821', 110, 'Dollars of 10 Livres or 200 Sols')
		]
	}
];

// ── The Tuvan akşa ────────────────────────────────────────────────────────────
export const tuva = (page: number, quote: string | string[]) =>
	read(
		`Харунова М. М.-Б., Харунов Р. Ш. (2019). Новые исследования Тувы, № 3, p. ${page}`,
		'https://nit.tuva.asia/nit/en/article/download/876/1269',
		quote
	);
export const TUVA_PAR = tuva(215, [
	'были пущены в оборот одновременно в середине 1935 г.',
	'в соотношении 1:1 по отношению к советскому рублю'
]);
/** The reform's date, from the Tuvan state archive (fond 102). */
export const TUVA_REFORM = read(
	'Михайлов Н. О денежном обращении в Тувинской Народной Республике. Советский коллекционер, вып. 11, pp. 131–134 (web transcription)',
	'https://bonistika.net/library/article/show/609/ru',
	[
		'1 января 1936 г. в республике была проведена денежная реформа.',
		'Обмен производился по курсу: 1 штемпелеванный рубль равен 1 акша.'
	]
);
export const TUVA_END = tuva(
	218,
	'в первой половине 1945 г. заменена на советские рубли по курсу 1 акша на 3 руб. 50 коп.'
);
const ROUBLE_ONLY =
	'It converts to the Soviet rouble only: the rouble’s own rate to the dollar was nominal in these years, so the app gives none.';
const TUVA: Point[] = [
	{
		years: [1936, 1936],
		value: 1,
		tier: 'B',
		source: 'kharunova-2019',
		how: `One Soviet rouble: the reform of 1 January 1936 exchanged stamped Soviet notes for akşa at par. Another account has the notes in use from mid-1935. ${ROUBLE_ONLY}`,
		cites: [TUVA_REFORM, TUVA_PAR]
	},
	{
		years: [1937, 1943],
		value: 1,
		low: 1 / 1.33,
		high: 1,
		tier: 'D',
		source: 'kharunova-2019',
		how: `Held at the rate of 1936, one Soviet rouble, as no dated change was found. Two web pages give 1.33 roubles, without a year. ${ROUBLE_ONLY}`,
		cites: [
			TUVA_PAR,
			read(
				'hisdoc.ru, article 16154',
				'https://hisdoc.ru/articles/16154/',
				'1 акша = 1 руб. 33 коп.'
			)
		]
	},
	{
		years: [1944, 1944],
		value: 1 / 3.5,
		tier: 'B',
		source: 'kharunova-2019',
		how: `3.5 Soviet roubles, the rate set by a decree of 18 November 1944, after Tuva became part of the Soviet Union in October. The exchange began on 1 January 1945. ${ROUBLE_ONLY}`,
		cites: [TUVA_END]
	}
];

// ── The Riau rupiah ───────────────────────────────────────────────────────────
export const gelora = (page: number, quote: string | string[]) =>
	read(
		`Penetapan Presiden no. 9/1963 and Keputusan Bersama BPNI/18-28-5, in Departemen Penerangan (1964), Gelora konfrontasi mengganjang “Malaysia”. Jakarta, p. ${page}`,
		ia('GelorakonfrontasimengganjangMalaysia'),
		quote
	);
export const RIAU_DOLLAR = gelora(
	227,
	'dengan nilai perbandingan U.S. $. 1,— adalah sama dengan KR. Rp. 3,06'
);
export const RIAU_PAR = gelora(
	233,
	'dapat ditukarkan seharga nominalnja dengan alat pembajaran jang sah'
);
const RIAU: Point[] = [
	{
		years: [1963, 1963],
		value: 3.06,
		tier: 'A',
		source: 'gelora-1964',
		how: '3.06 to the US dollar by presidential decree, from 15 October 1963: the Malayan dollar’s rate, which it replaced at par.',
		cites: [RIAU_DOLLAR]
	},
	{
		years: [1964, 1964],
		value: 3.06,
		tier: 'B',
		source: 'gelora-1964',
		how: '3.06 to the US dollar under the decree of 1963, still in force until the currency ended on 30 June 1964.',
		cites: [RIAU_DOLLAR]
	}
];

// ── The Azerbaijani and Armenian roubles ──────────────────────────────────────
/** 10 gold roubles, 7.7423 g of fine gold, in dollars of 1.50463 g. */
const GOLD_TEN = 7.7423 / 1.50463;
const zarya = (no: number, page: number, date: string, quote: string | string[]) =>
	read(
		`Заря Востока (Tiflis), no. ${no}, ${date}, p. ${page} (National Parliamentary Library of Georgia)`,
		'https://dspace.nplg.gov.ge/handle/1234/465196',
		quote
	);
const baku = (no: number, date: string, quote: string | string[]) =>
	read(
		`Азербайджанъ (Baku), no. ${no}, ${date} 1920, p. 4 (National Parliamentary Library of Georgia)`,
		'https://dspace.nplg.gov.ge/handle/1234/618680',
		quote
	);
const commerce1920 = (page: string, quote: string | string[]) =>
	read(
		`US Department of Commerce, Supplement to Commerce Reports, no. 16b, 10 November 1920, p. ${page}`,
		ia('supplementt16192010unit'),
		quote
	);
const nearEast = (issue: string, item: string, quote: string | string[]) =>
	read(`Near East Relief (Constantinople), ${issue}`, ia(item), quote);
const yurovsky1926 = (quote: string | string[]) =>
	read(
		'Yurovsky, L. N. (ed.) (1926). Наше денежное обращение. Moscow, “Местные денежные эмиссии 1914—1924 гг.”, pp. 257–279',
		'https://bonistika.com/',
		quote
	);
export const CAUCASUS_1923 = yurovsky1926(
	'1 рубль закдензнаками=1 рублю грузбонами= 100 рублям азбонами= 150 рублям армсовзнаками.'
);
export const ARMENIA_1922 = yurovsky1926(
	'обмен армчеков на армсовзнаки по выкупному курсу в 1 рубль армсовзнаками за 15 рублей армчеками'
);
const AZERBAIJAN: Point[] = [
	{
		years: [1919, 1919],
		value: 400 / 0.95,
		hub: 'GBP',
		tier: 'D',
		source: 'commerce-reports-1920',
		how: 'About 421 to the pound (derived): 5% below the Transcaucasian rouble, which stood at 350 to 450 to the pound in August.',
		cites: [
			commerce1920(
				'4',
				'current only in that country; stand at 5 per cent discount under Transcaucasian rubles'
			),
			doc(
				'hansard-1919-08-18',
				'the rouble rate in the bazaar was between 350 and 450 roubles to the pound sterling'
			)
		]
	},
	{
		years: [1920, 1920],
		value: 965,
		low: 905,
		high: 1025,
		hub: 'GBP',
		tier: 'E',
		source: 'azerbaijan-baku-1920',
		how: '905 to 1,025 to the pound on the Baku exchange between 17 January and 9 February; 965 is the middle (derived). By the year’s end the rouble was worth far less, but no later rate was found.',
		cites: [
			baku(14, '22 January', ['БЮЛЛЕТЕНЬ БАКИНСКОЙ БИРЖИ', '905', '995']),
			baku(19, 'February', '1025')
		]
	},
	{
		years: [1921, 1921],
		value: 1e6 / 1.3,
		low: 160000,
		high: 1e6 / 1.3,
		hub: 'GBP',
		tier: 'D',
		source: 'fo-416-1921',
		how: 'About 769,000 to the pound (derived), at Enzeli in Persia in the last week of November. In May it was about 160,000 at Tiflis, where all Caucasian notes passed equally. The rate is the year’s end, not its average.',
		cites: [
			read(
				'UK National Archives, FO 416/70, no. 79, Intelligence Summary no. 30, p. 51',
				ia('affairs-of-persia'),
				'1 million Azerbaijan roubles equals 65 krans, equals 1l. 6s.'
			)
		]
	},
	{
		years: [1922, 1922],
		value: 4.7e6,
		low: 2e6,
		high: 235e6 / GOLD_TEN,
		tier: 'D',
		source: 'zarya-vostoka-1922',
		how: '4,700,000 to the dollar on the Baku exchange on 4 July. It was about 2,000,000 in April, 10,000,000 on 30 September, and some 46,000,000 by 23 December, from the price of gold roubles (derived).',
		cites: [
			zarya(20, 3, 'July 1922', 'Доллары—4.700.000 руб., фунт ст.—23.000.000 р.'),
			zarya(93, 4, 'October 1922', 'Доллар—10.000.000 р., ф. стерл.—48.600.000 р.'),
			zarya(163, 3, 'December 1922', 'Золотая 10 р.—235.000.000.'),
			read(
				'Speer, R. E., & Carter, R. (1922). Report on India and Persia. New York, p. 361',
				ia('reportonindiaper00pres'),
				'2,700,000 Azerbaijan roubles, worth fifty cents a million'
			)
		]
	}
];
const ARMENIA: Point[] = [
	{
		years: [1919, 1919],
		value: 900 / GOLD_TEN,
		tier: 'D',
		source: 'cba-history',
		how: 'About 175 to the dollar in the summer (derived): 10 gold roubles, worth $5.15, cost 900 roubles in the government’s cheques.',
		cites: [
			read(
				'Central Bank of Armenia, “Armenian notes and coins”',
				'https://www.cba.am/en/SitePages/acharmeniannotescoins.aspx',
				'was estimated to amount to 900 rubles in checks'
			)
		]
	},
	{
		years: [1920, 1920],
		value: 2000,
		low: 560,
		high: 28000,
		tier: 'E',
		source: 'commerce-reports-1920',
		how: 'About 2,000 to the gold dollar, the rate usually quoted. A dollar cost 560 in March and 1,000 in May. In November a pound cost 100,000, which is about 28,000 to the dollar (derived).',
		cites: [
			commerce1920('8', 'normally quoted at a rate of about 2,000 rubles to the gold dollar'),
			read(
				'Hovannisian, R. G. (1996). The Republic of Armenia, vol. 3. Berkeley: University of California Press, p. 10',
				'https://dspace.nplg.gov.ge/bitstream/1234/228261/1/The_Republic_Of_Armenia_Volume_III.pdf',
				'An American dollar, worth 560 rubles in March, sold for 1,000 rubles in May'
			),
			read(
				'Tchilinghirian, S. D., & Ashford, P. T. (1953). The Postage Stamps of Armenia, part 1, p. 14',
				ia('tchilinghirian-ashford-the-postage-stamps-of-armenia-part-1'),
				'by November 1920, one Pound Sterling was worth 100,000 Armenian Roubles'
			)
		]
	},
	{
		years: [1921, 1921],
		value: Math.sqrt((125000 / 0.7) * 3e6),
		low: 125000 / 0.7,
		high: 3e6,
		tier: 'E',
		source: 'near-east-relief-1921',
		how: 'About 730,000 to the dollar, midway in proportion between about 179,000 at Alexandropol (now Gyumri) in April and 3,000,000 at Erivan in December (derived).',
		cites: [
			nearEast('vol. III, no. 23, 11 June 1921, p. 2', 'ldpd_12070546_003', [
				'Armenian roubles 125,000 equal one paper Turkish lira',
				'1 Turkish paper lira equal to about 70 cents'
			]),
			nearEast(
				'vol. IV, no. 4, 28 January 1922, p. 4',
				'ldpd_12070546_004',
				'one gets three million roubles for a dollar'
			)
		]
	}
];
const ARMENIA_SOVIET: Point[] = [
	{
		years: [1922, 1922],
		value: 13.9e6,
		low: 11e6,
		high: 190e6 / GOLD_TEN,
		tier: 'C',
		source: 'zarya-vostoka-1922',
		how: '13,800,000 to 14,000,000 to the dollar on the Erivan exchange on 8 July; 13,900,000 is the middle (derived). It was 11,000,000 on 19 September. By 27 December it was about 37,000,000, from the market price of gold roubles (derived).',
		cites: [
			zarya(23, 4, 'July 1922', 'Доллар пок. 13.800, прод. 14.000.'),
			zarya(79, 4, 'September 1922', 'Доллар—11.000.'),
			zarya(163, 3, 'December 1922', 'Зол. 10 руб.—190.')
		]
	}
];

// ── The West Irian rupiah ─────────────────────────────────────────────────────
const garnaut = (quote: string | string[]) =>
	read(
		'Garnaut, R., & Manning, C. (1974). Irian Jaya: The Transformation of a Melanesian Economy. Canberra: Australian National University Press, p. 33',
		'https://openresearch-repository.anu.edu.au/handle/1885/115044',
		quote
	);
export const biPapua = (page: number, quote: string | string[]) =>
	read(
		`Bank Indonesia Institute (2025). Membangun Pilar Kedaulatan Ekonomi di Indonesia Timur, p. ${page}`,
		'https://www.bi.go.id/id/bi-institute/publikasi/Documents/Buku-Papua.pdf',
		quote
	);
export const IRIAN_1970 = read(
	'Keputusan Presiden (Indonesia) no. 31/1970, 17 April 1970, p. 1',
	ia('peraturan-indonesia-keputusan-presiden-keppres-1970'),
	['sama dengan IB Rp. 20', 'IB Rp. 1,- (satu rupiah Irian Barat) sama dengan Rp.18,90']
);
export const IRIAN_1971 = read(
	'Keputusan Presiden (Indonesia) no. 8/1971, article 2, p. 2',
	ia('peraturan-indonesia-keputusan-presiden-keppres-1971'),
	'ditetapkan IBRp. 1.- (satu rupiah Irian Barat) sama dengan Rp.18,90'
);
const BY_JAKARTA =
	'Dollars were bought through Jakarta: ten national rupiah to one of West Irian’s, at their own rate to the dollar. The official rate was 10.';
const IRIAN: Point[] = [
	{
		years: [1963, 1964],
		value: 3.62,
		tier: 'B',
		source: 'garnaut-manning-1974',
		how: '3.62 to the US dollar from 1 May 1963, the rate of the Dutch New Guinea guilder it replaced.',
		cites: [
			read(
				'US Department of Commerce, International Commerce, 23 September 1963, p. 27',
				ia('sim_international-commerce_1963-09-23_69_38'),
				'fixed at Irian Barat (West Irian) rupiah 3.62, the same rate as previously existed for the Netherlands New Guinea guilder'
			),
			garnaut('3.62')
		]
	},
	{
		years: [1965, 1965],
		value: 3.62,
		tier: 'C',
		source: 'garnaut-manning-1974',
		how: '3.62 to the US dollar, the official rate until 12 December. What the black market paid isn’t known.',
		cites: [garnaut('3.62')]
	},
	{
		years: [1966, 1966],
		value: 3.5 * 3.62,
		low: 3.62,
		high: 3.5 * 3.62,
		tier: 'D',
		source: 'garnaut-manning-1974',
		how: 'The black market’s peak of 1966–67, 3.5 times the official rate of 3.62: 12.7 (derived). The book’s own table has the official rate at 10 from December 1965, but Schuler has 3.62 until April 1967. Going through Jakarta in 1967 cost about 12 as well.',
		cites: [
			garnaut(
				'The black market for foreign exchange rose to 350 per cent of the official rate in 1966-7.'
			),
			doc('schuler-asia-2005', 'Indonesian rupiah = US$0.2762')
		]
	},
	{
		years: [1967, 1967],
		value: 149.583 / 10,
		low: 10,
		high: 149.583 / 10,
		tier: 'D',
		source: 'garnaut-manning-1974',
		how: `${BY_JAKARTA} That gives 15 (derived). It holds from 3 April.`,
		cites: [biPapua(297, 'US$ 1 = IBRp10 dan IBRp1 = Rp 10')]
	},
	{
		years: [1968, 1968],
		value: 296.292 / 10,
		tier: 'D',
		source: 'garnaut-manning-1974',
		how: `${BY_JAKARTA} That gives 29.6 (derived).`,
		cites: [biPapua(297, 'US$ 1 = IBRp10 dan IBRp1 = Rp 10')]
	},
	{
		years: [1969, 1969],
		value: 32.6,
		tier: 'C',
		source: 'bi-papua-2025',
		how: '32.60 to the US dollar for imports, paid through Jakarta at 326 national rupiah. The official rate was 10.',
		cites: [biPapua(297, 'pembukaan impor di Papua harus dibayar dengan IBRp32,60 per US$ 1')]
	},
	{
		years: [1970, 1970],
		value: (106 * 32.6 + 259 * 20) / 365,
		tier: 'C',
		source: 'keppres-irian-1970',
		how: '32.60 to the US dollar until 16 April, then 20 by presidential decree: the average by days (derived).',
		cites: [IRIAN_1970]
	}
	// From 1971 by the fixed 18.90 rupiah of the link to `IDR` (lineage.ts).
];

// ── The first North Vietnamese đồng ───────────────────────────────────────────
export const nguyenHuy = (page: number, quote: string | string[]) =>
	read(
		`Nguyễn Anh Huy (2021). Về mặt trận tiền tệ ở Việt Nam. Tạp chí Nghiên cứu và Phát triển, 1 (164), p. ${page}`,
		'https://vjol.info.vn/index.php/ncpt-hue/article/download/55332/45876/',
		quote
	);
export const DONG_PAR = nguyenHuy(16, 'lưu hành song song với tiền giấy NHĐD cũ với tỷ giá 1:1');
export const DONG_TEN = nguyenHuy(
	39,
	'nay ấn định một đồng Việt Nam do Ngân hàng Quốc gia Việt Nam phát hành có giá trị bằng mười đồng do Bộ Tài chính phát hành'
);
const cia = (title: string, date: string, number: string, page: number, quote: string | string[]) =>
	read(
		`US Central Intelligence Agency, “${title}”, ${date}, p. ${page}`,
		ia(`cia-readingroom-document-cia-rdp82-${number}`),
		quote
	);
const HCM_ZONES = (quote: string[]) =>
	cia(
		'Currency Situation in Democratic Republic of Vietnam Controlled Zone',
		'21 December 1951',
		'00457r009800080010-9',
		2,
		quote
	);
const UNEVALUATED = 'From a US intelligence report, which calls its information unevaluated.';
const DONG: Point[] = [
	{
		years: [1946, 1946],
		value: 1,
		tier: 'B',
		source: 'nguyen-anh-huy-2021',
		how: 'At par with the Indochinese piastre, beside which it passed.',
		cites: [DONG_PAR]
	},
	{
		years: [1947, 1947],
		value: 1,
		low: 1 / 1.2,
		high: 1,
		tier: 'C',
		source: 'cia-vietnam',
		how: `At par with the Indochinese piastre in Tonkin in the spring. On the border’s black market in February it fetched 1.20 piastres. ${UNEVALUATED}`,
		cites: [
			read(
				'US Central Intelligence Group, “Viet Minh-Controlled Areas; Economic Information”, July 1947, pp. 3 and 6',
				ia('cia-readingroom-document-cia-rdp82-00457r000700690011-1'),
				[
					'They are interchangeable at par and no distinction is made by the population between the two types of money.',
					'at 1 for 1.20 piastres'
				]
			)
		]
	},
	{
		years: [1948, 1948],
		value: 1.75,
		low: 1.2,
		high: 4,
		tier: 'D',
		source: 'tertrais-2002',
		how: '1.50 to 2 to the Indochinese piastre in the Red River delta, the middle taken (derived); 1.20 at Vinh, 3 to 3.50 in Cochinchina and 4 at Huế. The book gives no date; other figures place it about 1948.',
		cites: [
			read(
				'Tertrais, H. (2002). La piastre et le fusil. Paris: Institut de la gestion publique et du développement économique, chapter I, paragraph 57',
				'https://books.openedition.org/igpde/3322',
				[
					'échangé à 120 contre 100 piastres BIC à Vinh',
					'entre 150 et 200 dans plusieurs régions du delta tonkinois'
				]
			)
		]
	},
	{
		years: [1949, 1949],
		value: 6,
		tier: 'D',
		source: 'cia-vietnam',
		how: `6 to the Indochinese piastre around Huế, in a report of January 1950 whose own date is blacked out. The đồng was worth less there than in the north. ${UNEVALUATED}`,
		cites: [
			cia(
				'Conditions in Ho Chi Minh-Controlled Area of Central Annam',
				'30 January 1950',
				'00457r004200320004-0',
				1,
				'at the rate of six Ho piastres for one of the Bank of Indochina.'
			)
		]
	},
	{
		years: [1950, 1950],
		value: 30,
		tier: 'D',
		source: 'cia-vietnam',
		how: `30 to the Indochinese piastre at Thái Nguyên in December. It fell through the year, so the average was less. ${UNEVALUATED}`,
		cites: [
			cia(
				'Economic Conditions in Viet Minh-Controlled Areas of Tonkin',
				'22 December 1950',
				'00457r006500420010-0',
				1,
				'the Indochinese piaster equals 30 Ho Chi Minh piasters.'
			)
		]
	},
	{
		years: [1951, 1951],
		value: 275,
		low: 250,
		high: 300,
		tier: 'D',
		source: 'cia-vietnam',
		how: `300 to the Indochinese piastre in the Việt Bắc and 250 farther south in December, the middle taken (derived). It was still falling, so the year’s average was less. The new đồng of May passed beside it. ${UNEVALUATED}`,
		cites: [
			HCM_ZONES([
				'one Indochinese piaster is worth 300 HCM piasters of the old type and 25 HCM piasters of the new National Bank type.',
				'one Indochinese piaster is worth 250 HCM piasters of the old type and 20 of the new type.'
			])
		]
	}
];
/** The National Bank's đồng, before the app's first rate of 1958. */
const DONG_1951: Point[] = [
	{
		years: [1951, 1951],
		value: 22.5,
		low: 20,
		high: 25,
		tier: 'C',
		source: 'cia-vietnam',
		how: `25 to the Indochinese piastre in the Việt Bắc and 20 farther south in December, the middle taken (derived). ${UNEVALUATED}`,
		cites: [HCM_ZONES(['25 HCM piasters of the new National Bank type.', '20 of the new type.'])]
	},
	{
		years: [1952, 1952],
		value: 66.9,
		low: 58.8,
		high: 80,
		tier: 'D',
		source: 'cia-vietnam',
		how: `588 and 750 old đồng to the Indochinese piastre at Bắc Giang in February and March: 58.8 and 75 of the new one, the middle taken (derived). That the report counts in old đồng is an inference. 80 is reported for October. ${UNEVALUATED}`,
		cites: [
			cia(
				'Monetary Situation in Democratic Republic of Vietnam',
				'26 April 1952',
				'00457r011500370006-2',
				2,
				[
					'was worth 58,800 Ho Chi Minh piasters in February 1952',
					'worth 75,000 Ho Chi Minh piasters in March 1952'
				]
			)
		]
	},
	{
		years: [1953, 1953],
		value: Math.sqrt(66.9 * 30),
		low: 30,
		high: 80,
		tier: 'D',
		source: 'cia-vietnam',
		how: `An estimate, 44.8 to the Indochinese piastre: the middle (geometric mean) of 66.9 in 1952 and 30 in 1954. ${UNEVALUATED}`,
		cites: [
			cia(
				'Monetary Situation in Democratic Republic of Vietnam',
				'26 April 1952',
				'00457r011500370006-2',
				2,
				'worth 75,000 Ho Chi Minh piasters in March 1952'
			)
		]
	},
	{
		years: [1954, 1954],
		value: 30,
		tier: 'B',
		source: 'tertrais-2002',
		how: '30 to the Indochinese piastre, the official rate set on 14 October, after the government returned to Hanoi.',
		cites: [
			read(
				'Tertrais, H. (2002). La piastre et le fusil. Paris: Institut de la gestion publique et du développement économique, chapter VI, paragraph 131',
				'https://books.openedition.org/igpde/3329',
				'30 dông « Ho Chi Minh » pour une piastre de la Banque de l’Indochine'
			)
		]
	}
];

// ── The catalogue ─────────────────────────────────────────────────────────────
const entry = (
	c: Pick<Currency, 'id' | 'name' | 'aliases' | 'region' | 'metal'> & {
		years: [number, number];
		wiki?: string;
	}
): Currency => {
	const { years, ...rest } = c;
	return {
		...rest,
		minorUnits: 2,
		issuers: [],
		validFrom: years[0],
		validTo: years[1],
		kind: 'national'
	};
};

export const COLLECTOR_CURRENCIES: Currency[] = [
	entry({
		id: 'X-YEM',
		name: 'Yemeni silver riyal',
		aliases: [
			'imadi',
			'imadi riyal',
			'ahmadi riyal',
			'Yemen dollar',
			'Mutawakkilite Kingdom of Yemen',
			'North Yemen',
			'buqsha',
			'Sanaa'
		],
		region: 'asia',
		years: [1924, 1964],
		metal: 'XAG'
	}),
	entry({
		id: 'X-DZB',
		name: 'Algerian budju',
		aliases: [
			'boudjou',
			'budjo',
			'rial boudjou',
			'piastre-boudjou',
			'pataque-gourde',
			'mazuna',
			'Regency of Algiers',
			'Algiers',
			'Algeria'
		],
		region: 'africa',
		// The lighter coin of 1237 AH; heavier budjus are older.
		years: [1822, 1851],
		metal: 'XAG',
		wiki: 'Algerian budju'
	}),
	entry({
		id: 'X-SDM',
		name: 'Mahdist dollar',
		aliases: [
			'Mahdist riyal',
			'Omla Gedida',
			'umla jadida',
			'Makbul dollar',
			'Khalifa’s dollar',
			'Omdurman dollar',
			'Mahdist State',
			'Sudan',
			'Omdurman'
		],
		region: 'africa',
		years: [1885, 1898],
		metal: 'XAG'
	}),
	entry({
		id: 'X-CNC',
		name: 'Chinese customs gold unit',
		aliases: ['CGU', 'C.G.U.', 'gold unit', '關金', '关金', '海關金單位', '關金券', 'China'],
		region: 'asia',
		years: [1930, 1948],
		wiki: 'Chinese customs gold unit'
	}),
	entry({
		id: 'X-CNE',
		name: 'Chinese Northeast yuan',
		aliases: [
			'Northeast Circulation Notes',
			'Northeastern Provinces yuan',
			'東北九省流通券',
			'东北九省流通券',
			'東北流通券',
			'Manchuria',
			'Changchun',
			'Mukden',
			'Shenyang'
		],
		region: 'asia',
		years: [1945, 1948]
	}),
	entry({
		id: 'X-JPB',
		name: 'Okinawan B yen',
		aliases: [
			'B-yen',
			'Type B military yen',
			'Ryukyuan yen',
			'B円',
			'B型軍票',
			'琉球円',
			'Okinawa',
			'Ryukyu Islands'
		],
		region: 'asia',
		years: [1945, 1958],
		wiki: 'B yen'
	}),
	entry({
		id: 'X-MUL',
		name: 'Livre of the Isles of France and Bourbon',
		aliases: [
			'colonial livre',
			'livre coloniale',
			'Isle de France livre',
			'Bourbon livre',
			'Mascarene livre',
			'Mauritius',
			'Réunion',
			'Isle Bonaparte'
		],
		region: 'africa',
		years: [1723, 1839]
	}),
	entry({
		id: 'X-XTU',
		name: 'Tuvan akşa',
		aliases: [
			'aksha',
			'акша',
			'Tuvan rouble',
			'Tuvan People’s Republic',
			'Tannu Tuva',
			'Tuva',
			'Kyzyl'
		],
		region: 'asia',
		years: [1936, 1944],
		wiki: 'Tuvan akşa'
	}),
	entry({
		id: 'X-AZR',
		name: 'Azerbaijani rouble (1918–1923)',
		aliases: [
			'Azerbaijani ruble',
			'manat',
			'Baku bonds',
			'Baku',
			'Azbon',
			'Azerbaijan Democratic Republic',
			'Azerbaijan SSR'
		],
		region: 'asia',
		years: [1918, 1923],
		wiki: 'Azerbaijani ruble'
	}),
	entry({
		id: 'X-AMR',
		name: 'Armenian rouble (1919–1922)',
		aliases: [
			'Armenian ruble',
			'ռուբլի',
			'Armenian cheques',
			'armchek',
			'Erivan',
			'Yerevan',
			'Republic of Armenia'
		],
		region: 'asia',
		years: [1919, 1922],
		wiki: 'Armenian ruble'
	}),
	entry({
		id: 'X-AMS',
		name: 'Armenian Soviet rouble (1922–1923)',
		aliases: ['Armenian ruble', 'ռուբլի', 'armsovznak', 'Armenian SSR', 'Erivan', 'Yerevan'],
		region: 'asia',
		years: [1922, 1923],
		wiki: 'Armenian ruble'
	}),
	entry({
		id: 'X-VNT',
		name: 'North Vietnamese đồng (1946–1951)',
		aliases: [
			'Democratic Republic of Vietnam',
			'North Vietnam',
			'Việt Minh',
			'Ho Chi Minh piastre',
			'dong',
			'tín phiếu',
			'hào',
			'xu',
			'Vietnam',
			'Hanoi'
		],
		region: 'asia',
		years: [1946, 1951],
		wiki: 'North Vietnamese đồng'
	}),
	entry({
		id: 'X-IDB',
		name: 'West Irian rupiah',
		aliases: [
			'Irian Barat rupiah',
			'rupiah Irian Barat',
			'IBRp',
			'West Irian',
			'West New Guinea',
			'Netherlands New Guinea',
			'Dutch New Guinea',
			'Western New Guinea',
			'West Papua',
			'Papua',
			'Jayapura'
		],
		region: 'oceania',
		years: [1963, 1973],
		wiki: 'West Irian rupiah'
	}),
	entry({
		id: 'X-IDK',
		name: 'Riau rupiah',
		aliases: [
			'rupiah Kepulauan Riau',
			'KRRp',
			'Riau Islands',
			'Riau Archipelago',
			'Tanjung Pinang'
		],
		region: 'asia',
		years: [1963, 1964],
		wiki: 'Riau rupiah'
	})
];

export const COLLECTOR_SERIES: AncientSeries[] = [
	{ id: 'X-AZR', hub: 'USD', reach: 0, anchors: points('X-AZR', AZERBAIJAN) },
	{ id: 'X-AMR', hub: 'USD', reach: 0, anchors: points('X-AMR', ARMENIA) },
	{ id: 'X-AMS', hub: 'USD', reach: 0, anchors: points('X-AMS', ARMENIA_SOVIET) },
	{ id: 'X-IDB', hub: 'USD', reach: 0, anchors: points('X-IDB', IRIAN) },
	{ id: 'X-VNT', hub: 'X-ICP', reach: 0, anchors: points('X-VNT', DONG) },
	{ id: 'X-VNO', hub: 'X-ICP', reach: 0, anchors: points('X-VNO', DONG_1951) },
	{ id: 'X-YEM', hub: 'XAG', reach: 0, anchors: points('X-YEM', YEMEN_RIYAL) },
	{ id: 'X-DZB', hub: 'X-FRR', reach: 0, anchors: points('X-DZB', BUDJU) },
	{ id: 'X-SDM', hub: 'XAG', reach: 0, anchors: points('X-SDM', MAHDIST) },
	{ id: 'X-CNC', hub: 'USD', reach: 0, anchors: points('X-CNC', CUSTOMS_GOLD) },
	{ id: 'X-CNE', hub: 'USD', reach: 0, anchors: points('X-CNE', NORTHEAST) },
	{ id: 'X-JPB', hub: 'USD', reach: 0, anchors: points('X-JPB', B_YEN) },
	{ id: 'X-MUL', hub: 'X-XSD', reach: 0, anchors: points('X-MUL', MASCARENE) },
	{ id: 'X-XTU', hub: 'X-SUB', reach: 0, anchors: points('X-XTU', TUVA) },
	{ id: 'X-IDK', hub: 'USD', reach: 0, anchors: points('X-IDK', RIAU) }
];
export const COLLECTOR_CITES = CITES;
