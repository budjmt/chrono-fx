/**
 * Currencies R-139 found without a cited value, valued later (R-140): the Moroccan mithqal, Liberia's
 * and the Transvaal's paper, the Kongo's nzimbu, the Zurich gulden, the Golden Horde's dang, the Ilkhanid
 * dinar, Sichuan's paper money and the medieval Serbian dinar; with the Danish mark before 1541 and
 * the Kabul rupee before 1919. Years without a figure are left empty: only the mithqal's of 1817–1852
 * and the Transvaal's of 1869 are joined. The evidence, with what was left out, is in
 * docs/research/investigations/R-140-missing-currencies/REPORT.md.
 *
 * R-155 and R-024 (2026-12-24) added eight with a rate to a currency the app has: Tripolitania's military
 * lira, the Katangese franc, the Kutch kori, the Travancore rupee, the liras of Parma and Modena, and the
 * krones of Yugoslavia and Fiume. A second batch added the yugolira, Ragusa's perpera and the rupees of
 * Baroda and Kashmir. Their evidence is in those tasks' entries in docs/research/BACKLOG.md.
 *
 * R-136 (2026-12-28) added Costa Rica's cacao peso (docs/research/investigations/R-136-silver-pesos/REPORT.md, §32).
 */
import type { Currency, Tier, Year } from '../../../src/lib/domain/types.js';
import { book, citeText, doc, read, wiki, type Citation } from '../cite.js';
import type { AncientAnchor, AncientSeries } from './ancient.js';
import { TROY_OUNCE } from './bullion.js';

export const MISSING_CURRENCIES: Currency[] = [
	{
		id: 'X-MAM',
		name: 'Moroccan mithqal',
		aliases: [
			'mithqal',
			'mitkal',
			'metical',
			'ducat',
			'okia',
			'uqiya',
			'blanquil',
			'Morocco',
			'Fez'
		],
		minorUnits: 2,
		issuers: [],
		region: 'africa',
		// Moulay Ismail's (1672–1727), as ten dirhams, to the rial of 1882; valued 1800–1852 and 1879.
		validFrom: 1672,
		validTo: 1881,
		kind: 'national'
	},
	{
		id: 'X-MAF',
		name: 'Moroccan falus',
		aliases: ['falus', 'flous', 'floos', 'fulus', 'felous', 'fels', 'fluce', 'Morocco', 'Fez'],
		minorUnits: 0,
		issuers: [],
		region: 'africa',
		// Moulay ar-Rashid's copper fels (Bank Al-Maghrib Museum: 1664) to the bronze struck in 1903 to replace it (Beyda).
		validFrom: 1664,
		validTo: 1902,
		kind: 'national'
	},
	{
		id: 'X-LRL',
		name: 'Liberian dollar (1847–1907)',
		aliases: ['Liberian paper currency', 'Liberia', 'Monrovia'],
		minorUnits: 2,
		issuers: [],
		region: 'africa',
		validFrom: 1847,
		validTo: 1907,
		kind: 'national',
		wiki: 'Liberian dollar'
	},
	{
		id: 'X-ZAT',
		name: 'Transvaal pound (1865–1873)',
		aliases: [
			'South African Republic',
			'Transvaal',
			'paper pound',
			'mandaten',
			'Pretoria',
			'South Africa'
		],
		minorUnits: 2,
		issuers: [],
		region: 'africa',
		// The first notes, of 3 July 1865, were in rixdollars, and from 1866 in pounds.
		validFrom: 1865,
		validTo: 1873,
		kind: 'national'
	},
	{
		id: 'X-AOZ',
		name: 'Nzimbu (Kongo shell money)',
		aliases: [
			'nzimbu',
			"n'zimbu",
			'zimbo',
			'njimbo',
			'shell money',
			'lufuku',
			'cofo',
			'funda',
			'Kongo',
			'Luanda'
		],
		minorUnits: 2,
		issuers: [],
		region: 'africa',
		validFrom: 1540,
		validTo: 1782,
		kind: 'national',
		wiki: 'Shell money'
	},
	{
		id: 'X-CHZ',
		name: 'Zurich gulden',
		aliases: ['gulden', 'Zürich', 'Zürcher Gulden', 'florin', 'Schilling', 'Pfund', 'Switzerland'],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		validFrom: 1425,
		validTo: 1851,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-XGH',
		name: 'Golden Horde dang',
		aliases: [
			'dang',
			'dirham',
			'yarmaq',
			'asper',
			'Golden Horde',
			'Jochid',
			'Juchid',
			'Sarai',
			'Özbek Khan'
		],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		validFrom: 1310,
		validTo: 1410,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-XIK',
		name: 'Ilkhanid dinar',
		aliases: [
			'dinar',
			'dirham',
			'Ilkhanate',
			'Ilkhans',
			'Ghazan',
			'Tabriz',
			'Mongol Iran',
			'Persia'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// Ghazan's reform of AH 696 (1296–97) to the last coins measured here, of AH 747.
		validFrom: 1297,
		validTo: 1346,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-CNQ',
		name: 'Sichuan paper money (jiaozi and qianyin)',
		aliases: [
			'jiaozi',
			'交子',
			'qianyin',
			'錢引',
			'钱引',
			'Exchange Notes',
			'Coin Vouchers',
			'Song dynasty',
			'Chengdu'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// The state's issue, from the office founded in 1023, to the reform of 1256.
		validFrom: 1024,
		validTo: 1256,
		kind: 'national',
		wiki: 'Jiaozi (currency)'
	},
	{
		id: 'X-RSM',
		name: 'Serbian dinar (medieval)',
		aliases: [
			'dinar',
			'grosso',
			'perper',
			'Nemanjić',
			'Stefan Dušan',
			'Serbian Despotate',
			'Brskovo'
		],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// King Dragutin's dinar of 1276 to the end of the Despotate; valued to 1345. The document of
		// December 1214 given as the name's first mention counts in perpers “Schlavinie”, not dinars, and King
		// Radoslav (1227–34) struck coins first, but on Byzantine models: neither gives a dinar with a known weight.
		validFrom: 1276,
		validTo: 1459,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Serbian dinar'
	},
	{
		id: 'X-LYM',
		name: 'Tripolitanian lira (Military Authority)',
		aliases: [
			'Military Authority lira',
			'M.A. lira',
			'MAL',
			'British Military Authority',
			'British Military Administration',
			'Tripolitania',
			'Tripoli',
			'Libya'
		],
		minorUnits: 2,
		issuers: [],
		region: 'africa',
		// Proclamation no. 46 of 16 September 1943 to the Libyan pound of 24 March 1952 (R-155).
		validFrom: 1943,
		validTo: 1952,
		kind: 'national',
		wiki: 'Tripolitanian lira'
	},
	{
		id: 'X-CDK',
		name: 'Katangese franc',
		aliases: [
			'Katanga franc',
			'franc katangais',
			'Katanga',
			'Elisabethville',
			'Lubumbashi',
			'Congo'
		],
		minorUnits: 2,
		issuers: [],
		region: 'africa',
		// The exchange of 15 August 1960 to the Congo’s ordinance of 9 January 1963 (R-024).
		validFrom: 1960,
		validTo: 1963,
		kind: 'national',
		wiki: 'Katangese franc'
	},
	{
		id: 'X-INB',
		name: 'Kutch kori',
		aliases: ['kori', 'koris', 'Cutch', 'Kutch', 'Kachchh', 'Bhuj', 'dokda', 'India'],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// Approximate: the kori with Jahangir's name, 'in or about the year 1617' (Codrington 1895, pp. 69–70).
		// Not the first kori's date: the same Rao's other type is undated and may be older, but none is known
		// before him, and he ruled 1585–1631 (p. 65; R-207). The first rate found is of 1820.
		// India withdrew it from 26 April 1949 (R-174).
		validFrom: 1617,
		validTo: 1949,
		kind: 'national',
		wiki: 'Kutch kori'
	},
	{
		id: 'X-INL',
		name: 'Travancore rupee',
		aliases: [
			'Travancore',
			'Chitra',
			'sircar rupee',
			'fanam',
			'chuckram',
			'chakram',
			'Trivandrum',
			'Kerala',
			'India'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// The first rate found; the coins are older (DATA_STARTS). To 1949, by the article (R-024).
		validFrom: 1906,
		validTo: 1949,
		kind: 'national',
		wiki: 'Travancore rupee'
	},
	{
		id: 'X-ITA',
		name: 'Parman lira',
		aliases: [
			'lira nuova di Parma',
			'Parma',
			'Piacenza',
			'Duchy of Parma',
			'Marie Louise',
			'Italy'
		],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// The second lira, of the restored duchy, to its union with Sardinia (R-024).
		validFrom: 1815,
		validTo: 1859,
		kind: 'national',
		wiki: 'Parman lira'
	},
	{
		id: 'X-ITC',
		name: 'Modenese lira',
		aliases: ['lira nuova di Modena', 'Modena', 'Reggio', 'Duchy of Modena', 'Italy'],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// The restored duchy; Napoleon’s kingdom, which brought the lira in from 1808, has its own (R-024).
		validFrom: 1814,
		validTo: 1859,
		kind: 'national'
	},
	{
		id: 'X-YUK',
		name: 'Yugoslav krone',
		aliases: [
			'kruna',
			'krona',
			'krone',
			'jugoslavenska kruna',
			'Serbs, Croats and Slovenes',
			'Croatia',
			'Slovenia',
			'Bosnia',
			'Yugoslavia'
		],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// The stamped notes of January 1919 to 1 January 1923 (R-024).
		validFrom: 1919,
		validTo: 1922,
		kind: 'national',
		wiki: 'Yugoslav krone'
	},
	{
		id: 'X-ITJ',
		name: 'Fiume krone',
		aliases: [
			'corona fiumana',
			'Città di Fiume',
			'Fiume',
			'Rijeka',
			'Free State of Fiume',
			'krone',
			'Italy',
			'Croatia'
		],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// The stamped notes of April 1919 to Italy’s decree of 24 February 1924 (R-024).
		validFrom: 1919,
		validTo: 1924,
		kind: 'national',
		wiki: 'Fiume krone'
	},
	{
		id: 'X-YUL',
		// "Yugolira", the commoner name, was a disparaging one (Bolzon 2014, p. 119, n. 239).
		name: 'Lira B (Yugoslav zone of Trieste)',
		aliases: [
			'Yugolira',
			'jugolira',
			'lira B',
			'lira triestina',
			'Trieste',
			'Zone B',
			'Istria',
			'Koper',
			'Capodistria',
			'Slovene Littoral',
			'Rijeka',
			'Yugoslavia'
		],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// October 1945 to July 1949, in the zone Yugoslavia held (R-024).
		validFrom: 1945,
		validTo: 1949,
		kind: 'national'
	},
	{
		id: 'X-XRP',
		name: 'Ragusan perpera',
		aliases: [
			'perpera',
			'perper',
			'hyperpyron',
			'dinar',
			'grosso',
			'grosetto',
			'Ragusan ducat',
			'dukat',
			'Ragusa',
			'Republic of Ragusa',
			'Dubrovnik',
			'Croatia'
		],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// The first rate found; the statute of 1272 already has it (DATA_STARTS). To the republic’s end (R-024).
		validFrom: 1331,
		validTo: 1808,
		kind: 'national'
	},
	{
		id: 'X-INS',
		name: 'Baroda rupee',
		aliases: [
			'Babashahi rupee',
			'Babashai',
			'Siyashahi',
			'Gaekwad',
			'Gaikwar',
			'Baroda',
			'Vadodara',
			'Gujarat',
			'India'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// The first rupees, of the regent Manaji Rao (1789–93) in Shah Alam II's name: his last year is taken, by
		// which they were certainly struck (R-207). The first rate found is of about 1844. Legal tender to 13
		// February 1901 (R-024).
		validFrom: 1793,
		validTo: 1901,
		kind: 'national'
	},
	{
		id: 'X-INJ',
		name: 'Kashmir chilki rupee',
		aliases: [
			'chilki',
			'chilkee',
			'Jammu',
			'Kashmir',
			'Jammu and Kashmir',
			'Srinagar',
			'India',
			'Pakistan'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// The year it was called in; the coins are older (DATA_STARTS). To 31 March 1898 (R-024).
		validFrom: 1897,
		validTo: 1898,
		kind: 'national'
	},
	{
		id: 'X-CRM',
		name: 'Costa Rican cacao peso',
		aliases: [
			'peso de cacao',
			'real de cacao',
			'cacao',
			'cocoa',
			'tercio',
			'zurrón',
			'Costa Rica',
			'Cartago',
			'Matina'
		],
		minorUnits: 2,
		issuers: [],
		region: 'americas',
		// Contracts counted in it from the 1660s; the first with a total in silver too is of 1699. All
		// sellers of food had to take it from 8 July 1709. 1817 is the last in the volumes read; the
		// index goes on, and it had mostly given way to silver by then.
		validFrom: 1699,
		validTo: 1817,
		kind: 'national'
	}
];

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
	/** Never joined to its neighbours (SeriesAnchor.alone). */
	alone?: true;
}
const points = (id: string, list: Point[]): AncientAnchor[] =>
	list.map(({ years: [from, to], how, cites, ...p }) => {
		for (const cite of cites) CITES.push({ label: `MISSING ${id} ${from}–${to}`, cite });
		return {
			...p,
			year: (from + to) / 2,
			span: (to - from) / 2,
			note: `${how} ${cites.map(citeText).join(' ')}`
		};
	});
const ia = (item: string) => `https://archive.org/details/${item}`;
const round = (n: number, digits = 4) => +n.toPrecision(digits);
/** Units to a troy ounce of silver, from the grams in one. */
const perOunce = (grams: number) => TROY_OUNCE / grams;

// ── The Moroccan mithqal ──────────────────────────────────────────────────────
/** The Spanish dollar's silver as the app has it from 1772 (SPDOLLAR_STANDARDS). */
const DOLLAR = 24.443;
const mithqal = (
	years: [Year, Year],
	perDollar: number,
	p: Omit<Point, 'years' | 'value'>
): Point => ({
	years,
	value: perOunce(DOLLAR / perDollar),
	...p,
	how: `${p.how} At the app’s 24.443 g of silver to the Spanish dollar, ${round(DOLLAR / perDollar)} g a mithqal (derived).`
});
const NOBACK = (quote: string | string[]) =>
	read(
		'Noback, C. and Noback, F. (1858). Münz-, Maass- und Gewichtsbuch. Leipzig: Brockhaus, pp. 194–195, “Fez”',
		ia('10291470bsb'),
		quote
	);
const NOBACK_RISE = [
	'vor 30 Jahren',
	'13½ Uckien oder 1 7/20 Mitskal, vor 15 Jahren 16 oder 1⅗ Mitskal'
];
const COUNTED_BACK =
	'The book gives no year, only “30 years ago” and “15 years ago”: the year is counted back from the 1852 it goes on to (inference).';
const MATHEWS = (quote: string | string[]) =>
	read(
		'Mathews, F. A., report from Tangier, 9 July 1879, in Papers relating to the Foreign Relations of the United States, 1879, document 401, p. 843',
		'https://history.state.gov/historicaldocuments/frus1879/d401',
		quote
	);
// ── The Moroccan falus ────────────────────────────────────────────────────────
// Counted 24 to the blanquil (mouzouna) up to 1852, as six quartes of four. A book of 1854 calls the quarte
// itself a falus, and so do Rohlfs (1861–62) and all after him but Erckmann: six to the blanquil, each worth four
// of the old. The change is put at 1853. Each rate counts the falus of its own time.
const BEYDA_CHANGE = (page: number, quote: string | string[]) =>
	read(
		`Sidbon Beyda, B. (1921). La question monétaire au Maroc. Paris (thesis), p. ${page} (read on the page image)`,
		'https://archive.org/details/IA41552825_0042',
		quote
	);
const FLOOS_COUNT = '24 to the copper ounce or 6 to a blankil, 4 blankils making a copper ounce';
export const NASIRI = (page: string, quote: string | string[]) =>
	read(
		`Al-Nāṣirī, A. Kitāb al-Istiqṣā, trans. E. Fumey (1907), Archives marocaines X, p. ${page}`,
		ia('32882019289126-archivesmarocai'),
		quote
	);
export const FALUS_MATHEWS = MATHEWS([
	'The coins of the Emperor are the gold bontkee, equal in value to the 10-franc gold piece',
	`the copper floos, ${FLOOS_COUNT}. The value of the French and Spanish silver is not fixed, but subject to variations according to the amount of copper floos in market.`,
	'During last month the accumulation of floos increased the exchange of the silver dollar to 60 ounces'
]);
export const WINDUS = (quote: string | string[], page = 65) =>
	read(
		`Windus, J. (1725). A journey to Mequinez. London, p. ${page}${page === 65 ? ' (read on the page image)' : ''}`,
		ia('b30505562'),
		quote
	);
export const GODARD = (page: string, quote: string | string[]) =>
	read(
		`Godard, L. (1860). Description et histoire du Maroc, vol. 1. Paris, ${page} (read on the page image)`,
		ia('descriptionethis00goda'),
		quote
	);
const ROHLFS = read(
	'Rohlfs, G. (1873). Mein erster Aufenthalt in Marokko. Bremen, pp. 255–256 (Fez, 1861–62)',
	ia('bub_gb_7z5aAAAAcAAJ'),
	[
		'Sechs Flus bilden die imaginäre Münze, Mosona genannt',
		'Vier Mosonat bilden sodann eine Okia, d. h. Unze',
		'silberne 20 Centimes-Stücke schlagen, welche in Marokko im Werthe einer Unze cursiren.'
	]
);
export const LEARED = read(
	'Leared, A. (1876). Morocco and the Moors. London, p. 343 (read on the page image)',
	ia('moroccoandmoors00leargoog'),
	'Accounts are kept in mitcals (ducats). The mitcal is a fictitious value, which is made up of ten okeas (ounces); the ounce is divided into four mozounas; the mozouna into six flous. But commercial payments are generally made in five-franc pieces, computed at 32½ ounces each, as fixed by a decree of the Sultan. The change of the five-franc piece nevertheless ranges at times as high as 36 ounces.'
);
export const ERCKMANN = (page: string, quote: string | string[]) =>
	read(
		`Erckmann, J. (1885). Le Maroc moderne. Paris, p. ${page}`,
		ia('lemarocmoderne00erckuoft'),
		quote
	);
export const FOUCAULD = (quote: string | string[]) =>
	read(
		'Foucauld, C. de (1888). Reconnaissance au Maroc, 1883–1884. Paris, p. 22',
		ia('reconnaissanceaufouc'),
		quote
	);
/** Grams of silver in twenty shillings: 62 to the troy pound, 92.5% fine. */
const STERLING = (373.2417 * 0.925 * 20) / 62;
const CHENIER = read(
	'Chénier, L. de (1787). Recherches historiques sur les Maures, vol. III. Paris, p. 535',
	ia('rechercheshistor03ch'),
	[
		'la blanquille vaut 24 flus, le flus est la seule monnoie de cuivre qui ait cours',
		'La blanquille vaut 3 sols 4 deniers de France'
	]
);
const CHENIER_PIASTRE = read(
	'Chénier, L. de (1787). Recherches historiques sur les Maures, vol. III. Paris, p. 252',
	ia('rechercheshistor03ch'),
	'la piastre d’Espagne, qui, dans la proportion du titre de Paris, vaut environ cinq livres sept sous'
);
const LEMPRIERE = read(
	'Lempriere, W. (1793). A tour from Gibraltar to Tangier, Sallee, Mogodore, Santa Cruz, Tarudant. 2nd edn, London, p. 199 (read on the page image)',
	ia('b28762071'),
	'blanquils, of five farthings, both silver coins; fluces, which are of copper, twenty-four being equal to a blanquil'
);
const CONSUL_1871 = read(
	'Mathews, F. A., report of 21 April 1871, in Commercial relations of the United States with foreign countries (Washington, 1871), supplement, p. 466 (read on the page image)',
	ia('commercialrelat04unkngoog'),
	'The five-franc piece is equivalent to 32½ ounces.'
);
const MITHQAL: Point[] = [
	mithqal([1690, 1710], 0.75, {
		tier: 'D',
		source: 'beyda-1921',
		how: 'Late in the 17th century and early in the 18th, 7½ ounces to the Spanish dollar, or 0.75 mithqals.',
		cites: [BEYDA_CHANGE(14, 'il vaut 7 onces 1/2')]
	}),
	{
		years: [1721, 1721],
		value: perOunce(STERLING / 3),
		tier: 'D',
		source: 'windus-1725',
		how: 'In 1721, the “ordinary ducat” of ten ounces at 6 shillings and 8 pence: 3 to the pound sterling (derived), taken by the silver in twenty shillings.',
		cites: [
			WINDUS(
				'the ordinary Ducat, which with them is ten Ounces, or six Shillings and eight Pence of our Money.',
				66
			)
		]
	},
	mithqal([1767, 1767], 0.9, {
		tier: 'D',
		source: 'beyda-1921',
		how: 'In 1767, 9 ounces to the Spanish dollar, or 0.9 mithqals.',
		cites: [BEYDA_CHANGE(14, 'en 1767, sous le règne de Mohammed ben Abdallah, 9 onces')]
	}),
	mithqal([1775, 1782], 107 / (133 + 1 / 3), {
		tier: 'D',
		source: 'chenier-1787',
		how: 'In Chénier’s years there, to 1782, the ducat of ten ounces at 40 blanquils of 3 sols 4 deniers, and the Spanish dollar at about 107 sols: 0.8 mithqals (derived).',
		cites: [CHENIER, CHENIER_PIASTRE]
	}),
	{
		years: [1789, 1790],
		value: perOunce((STERLING * 50) / 240),
		tier: 'C',
		source: 'lempriere-1793',
		how: 'In 1789–90, the ounce at about five pence, so ten at 50: 4.8 mithqals to the pound sterling (derived), taken by the silver in twenty shillings.',
		cites: [LEMPRIERE]
	},
	mithqal([1800, 1817], 1.25, {
		// A dollar to the mithqal, as Jackson's sum for ostrich feathers has it.
		low: perOunce(DOLLAR),
		high: perOunce(DOLLAR / 1.25),
		tier: 'C',
		source: 'jackson-1809',
		how: 'Eight-tenths of a dollar, by Jackson about 1800–08, and 12½ ounces to the dollar at Saffi about 1817, by Meakin: 1.25 mithqals of 10 ounces (derived). A sum elsewhere in Jackson’s book takes 10 ounces to the dollar, so the mithqal may have been worth up to a quarter more.',
		cites: [
			read(
				'Jackson, J. G. (1809). An Account of the Empire of Marocco. London, p. 247',
				ia('accountofempireo00jack'),
				'The mitkal, called by Europeans ducat, is worth eighth-tenths of a Mexico dollar'
			),
			read(
				'Jackson, J. G. (1809). An Account of the Empire of Marocco. London, on the trade in ostrich feathers',
				ia('accountofempireo00jack'),
				'100 lb. at 90 drahims per lb. is 9000, or 900 Mexico dollars.'
			),
			read(
				'Meakin, B. (1901). The Land of the Moors. London: Swan Sonnenschein, p. 193',
				ia('landofmoorscompr00meakuoft'),
				'At that period the dollar was worth only 12½ okiat, and the peseta passed for 2½.'
			)
		]
	}),
	mithqal([1822, 1822], 1.35, {
		tier: 'C',
		source: 'noback-1858',
		how: `About 1822, 13½ ounces to the Spanish dollar, or 1.35 mithqals. ${COUNTED_BACK} A London handbook of 1821 has 54 blanquils of four to the ounce, the same.`,
		cites: [NOBACK(NOBACK_RISE), book('kelly-cambist-1821', 260, 'The Blankeel, 54 ditto ditto.')]
	}),
	mithqal([1837, 1845], 1.6, {
		tier: 'C',
		source: 'noback-1858',
		how: `From about 1837 to 1845, 16 ounces to the Spanish dollar, or 1.6 mithqals. ${COUNTED_BACK} A Moroccan chronicle has the same in 1842 and 1845.`,
		cites: [NOBACK(NOBACK_RISE), NASIRI('172', 'La piastre forte « au canon » était à 16 oqiyas')]
	}),
	mithqal([1852, 1852], 2, {
		tier: 'B',
		source: 'noback-1858',
		how: 'The rate fixed at the start of 1852: 20 ounces to the Spanish dollar, or 2 mithqals, after steps of 17, 18 and 19.',
		cites: [
			NOBACK([
				'dann wurde er nacheinander auf 17, 18 und 19 Uckien erhöht, endlich auf 20 Uckien oder 2 Mitskal',
				'auf den Werth von 20 Uckien'
			])
		]
	}),
	{
		years: [1853, 1854],
		value: 1.9 / 5,
		hub: 'X-FRR',
		tier: 'D',
		source: 'nasiri-istiqsa',
		how: 'The sultan’s rate of 1852, 19 ounces to the five-franc piece, or 1.9 mithqals (derived). It was still his tariff about 1859, when trade gave 24½ or more.',
		cites: [
			NASIRI('188–189', 'celle du douro « sans canon » à 19 oqiyas'),
			GODARD('p. 167', 'Il la reçoit, selon son tarif, pour 19 onces seulement')
		]
	},
	{
		years: [1859, 1860],
		value: 2.475 / 5,
		low: 2.45 / 5,
		high: 2.5 / 5,
		hub: 'X-FRR',
		tier: 'C',
		source: 'godard-1860',
		how: 'About 1859, 24½ to 25 ounces to the five-franc piece in trade, or 2.475 mithqals (derived), against 19 by the sultan’s tariff.',
		cites: [
			GODARD(
				'p. 167',
				'Il la reçoit, selon son tarif, pour 19 onces seulement, tandis qu’elle en représente 24 1/2 ou 25 dans le commerce.'
			)
		]
	},
	{
		years: [1861, 1862],
		value: 0.5,
		hub: 'X-FRR',
		tier: 'C',
		source: 'rohlfs-1873',
		how: 'At Fez in 1861–62, the French piece of 20 centimes passed for one ounce: 2.5 mithqals to the five-franc piece (derived).',
		cites: [ROHLFS]
	},
	{
		years: [1870, 1872],
		value: 3.25 / 5,
		high: 3.6 / 5,
		hub: 'X-FRR',
		tier: 'B',
		source: 'leared-1876',
		how: 'Before 1873, 32½ ounces to the five-franc piece, or 3.25 mithqals (derived), by the sultan’s decree and in trade. It ranged “at times as high as 36 ounces”. The US consul gives the same 32½ in April 1871.',
		cites: [LEARED, CONSUL_1871]
	},
	{
		years: [1873, 1873],
		value: 3.5 / 5,
		hub: 'X-FRR',
		tier: 'C',
		source: 'beyda-1921',
		how: 'In 1873 (AH 1290), 35 ounces to the Spanish dollar, or 3.5 mithqals (derived). The dollar is taken as a five-franc piece, 2 per cent less in 1879.',
		cites: [
			BEYDA_CHANGE(
				15,
				'En 1290 de l’hégire, moins de 30 ans après, sous le règne de Sidi-Mohammed ben Abderrahman, le douro espagnol passe de 16 onces à 35'
			)
		]
	},
	{
		years: [1877, 1877],
		value: round(Math.sqrt(5.3 * 6.3) / 5),
		low: 5.3 / 5,
		high: 6.3 / 5,
		hub: 'X-FRR',
		tier: 'C',
		source: 'nasiri-istiqsa',
		how: 'In August 1877, 63 ounces to the dollar at Marrakesh and 53 at Fez: 5.78 mithqals between them (geometric mean; derived). The sultan then ordered 3¼. The dollar is taken as a five-franc piece.',
		cites: [
			NASIRI(
				'317',
				'le change était, à Morrâkch, à 63 oqiyas, tandis qu’à Fès il était à 53 oqiyas.'
			)
		]
	},
	{
		years: [1879, 1879],
		value: 1.05,
		low: 1,
		high: 1.2,
		hub: 'X-FRR',
		tier: 'C',
		source: 'frus-1879-morocco',
		how: 'The market in 1879: the five-franc piece passed for 50 copper ounces in January and 55 in July, so 1.0 and 1.1 mithqals to the franc (derived), and 1.05 between them. In June it had touched 60, or 1.2. Customs still took it at 32½ silver ounces, an official rate.',
		cites: [
			MATHEWS([
				'In January last the Spanish dollar circulated for 51 copper ounces of 4 blankils, and the 5-franc piece for 50.',
				'During last month the accumulation of floos increased the exchange of the silver dollar to 60 ounces, and brought the Spanish and French dollar to an equal value. The exchange of these coins now are 55 ounces.'
			])
		]
	},
	{
		years: [1880, 1881],
		value: 1.05,
		low: 1,
		high: 1.3,
		hub: 'X-FRR',
		tier: 'D',
		source: 'frus-1879-morocco',
		how: '1879’s market rate carried to the reform of 1881, as no figure was found. The copper coins were falling, so the mithqal was probably worth a little less.',
		cites: [
			MATHEWS([
				'In January last the Spanish dollar circulated for 51 copper ounces of 4 blankils, and the 5-franc piece for 50.',
				'The exchange of these coins now are 55 ounces.'
			])
		]
	}
];

/** Falus to the Spanish dollar, as falus to the troy ounce of silver. */
const falusSilver = (perDollar: number) => perOunce(DOLLAR / perDollar);
/** Falus to the pound sterling, by its silver. */
const falusSterling = (perPound: number) => perOunce(STERLING / perPound);
const FALUS: Point[] = [
	{
		years: [1690, 1710],
		value: falusSilver(7.5 * 4 * 24),
		tier: 'D',
		source: 'beyda-1921',
		how: 'Late in the 17th century and early in the 18th, 7½ ounces to the Spanish dollar: at 4 mouzounas to the ounce and 24 falus to the mouzouna, 720 falus (derived). That the count was already 24 rests on a tradition of Moulay ar-Rashid’s reign.',
		cites: [
			BEYDA_CHANGE(14, 'il vaut 7 onces 1/2'),
			book('beyda-1921', 11, 'puis 24 à la mouzouna')
		]
	},
	{
		years: [1767, 1767],
		value: falusSilver(9 * 4 * 24),
		tier: 'D',
		source: 'beyda-1921',
		how: 'In 1767, 9 ounces to the Spanish dollar: at 96 falus to the ounce, 864 falus (derived).',
		cites: [
			BEYDA_CHANGE(14, 'en 1767, sous le règne de Mohammed ben Abdallah, 9 onces'),
			book('beyda-1921', 11, 'puis 24 à la mouzouna')
		]
	},
	{
		years: [1721, 1721],
		value: falusSterling(240 * 12),
		tier: 'D',
		source: 'windus-1725',
		how: 'In 1721, 24 falus (“fluces”) to the blanquil, which was worth about two pence: 12 to the penny, or 2,880 to the pound sterling (derived). Windus gives a falus as a third of a farthing, which agrees.',
		cites: [
			WINDUS([
				'worth about two Pence',
				'twenty four of which go to a Blankill, so that their lowest piece of Money is equal to the third part of a Farthing'
			])
		]
	},
	{
		years: [1775, 1782],
		value: falusSilver((107 * 12 * 24) / 40),
		tier: 'D',
		source: 'chenier-1787',
		how: 'In Chénier’s years as France’s chargé d’affaires, to 1782, 24 falus to the blanquil of 3 sols 4 deniers, and the Spanish dollar worth about 107 sols: 32 blanquils, or 770 falus (derived).',
		cites: [CHENIER, CHENIER_PIASTRE]
	},
	{
		years: [1789, 1790],
		value: falusSterling((240 / 1.25) * 24),
		tier: 'C',
		source: 'lempriere-1793',
		how: 'In 1789–90, 24 falus (“fluces”) to the blanquil, worth five farthings: 4,608 to the pound sterling (derived).',
		cites: [LEMPRIERE]
	},
	{
		years: [1795, 1805],
		value: falusSilver(10 * 4 * 24),
		tier: 'D',
		source: 'beyda-1921',
		how: 'About 1800, under Moulay Sliman, 10 ounces to the Spanish dollar: at 96 falus to the ounce, 960 falus (derived).',
		cites: [
			BEYDA_CHANGE(14, 'au commencement du 19e siècle, sous Moulay Sliman, 10 onces'),
			book('beyda-1921', 11, 'puis 24 à la mouzouna')
		]
	},
	{
		years: [1821, 1821],
		value: falusSilver(54 * 24),
		tier: 'C',
		source: 'kelly-cambist-1821',
		how: 'In 1821, 54 blanquils to the dollar and 24 falus (“fluce”) to the blanquil: 1,296 falus (derived).',
		cites: [
			book('kelly-cambist-1821', 260, 'the Blankeel into 24 Fluce'),
			book('kelly-cambist-1821', 260, 'The Blankeel, 54 ditto ditto.')
		]
	},
	{
		years: [1837, 1845],
		value: falusSilver(16 * 4 * 24),
		tier: 'C',
		source: 'noback-1858',
		how: 'From about 1837 to 1845, 16 ounces to the Spanish dollar. The ounce was 4 blanquils until 1852, of 24 falus each: 1,536 falus (derived).',
		cites: [
			NOBACK([
				'vor 15 Jahren 16',
				'welche bisher 4 Musunen oder Blanquillos galt',
				'à 6 Quartes, à 4 Flus'
			]),
			BEYDA_CHANGE(14, 'on le retrouve à 16 onces en 1845')
		]
	},
	{
		years: [1852, 1852],
		value: falusSilver(20 * 4.5 * 24),
		tier: 'B',
		source: 'noback-1858',
		how: 'The rate fixed at the start of 1852: 20 ounces to the Spanish dollar, the ounce raised to 4½ blanquils “to further the circulation of the quartes”, each blanquil 6 quartes of 4 falus: 2,160 falus (derived).',
		cites: [
			NOBACK([
				'à 6 Quartes, à 4 Flus',
				'auf den Werth von 20 Uckien',
				'auf 4½ Blanquillos (siehe oben), erhöht worden, um den Umlauf der Quartes zu fördern'
			])
		]
	},
	{
		years: [1853, 1854],
		value: (19 * 4.5 * 6) / 5,
		hub: 'X-FRR',
		tier: 'D',
		source: 'nasiri-istiqsa',
		how: 'The sultan’s rate of 1852, 19 ounces to the five-franc piece and 4½ blanquils to the ounce: at 6 falus to the blanquil, 513 (derived). It was still his tariff about 1859, when trade gave 24½ or more. From here the falus is the larger piece, once called a quarte. A book of 1854 gives it as four maravedis, a quarte’s value; the old falus was about one. The year of the change isn’t known exactly.',
		cites: [
			NASIRI('188–189', [
				'celle du douro « sans canon » à 19 oqiyas',
				'roubâ’i à 4 moûzoûnas et demie'
			]),
			GODARD('p. 167', 'Il la reçoit, selon son tarif, pour 19 onces seulement'),
			read(
				'Durrieu, X. (1854). The present state of Morocco. London, p. 64',
				ia('presentstateofmo00durruoft'),
				'The copper flous, four maravedis, or two-thirds of a half-penny.'
			)
		]
	},
	{
		years: [1859, 1860],
		value: (24.75 * 24) / 5,
		low: (24.5 * 24) / 5,
		high: (25 * 24) / 5,
		hub: 'X-FRR',
		tier: 'C',
		source: 'godard-1860',
		how: 'About 1859, 24½ to 25 ounces to the five-franc piece in trade, against 19 by the sultan’s tariff: at 4 mouzounas of 6 falus to the ounce, 594 falus (derived). Godard says one was worth less than a centime, which agrees.',
		cites: [
			GODARD('p. 167', [
				'Il la reçoit, selon son tarif, pour 19 onces seulement, tandis qu’elle en représente 24 1/2 ou 25 dans le commerce.',
				'cette monnaie, dont l’unité ne vaut pas un centime'
			]),
			ROHLFS
		]
	},
	{
		years: [1861, 1862],
		value: 24 / 0.2,
		hub: 'X-FRR',
		tier: 'C',
		source: 'rohlfs-1873',
		how: 'At Fez in 1861–62, the French piece of 20 centimes passed for one ounce, of 4 mouzounas of 6 falus: 120 falus to the franc, or 600 to the five-franc piece (derived).',
		cites: [ROHLFS]
	},
	{
		years: [1870, 1872],
		value: (32.5 * 24) / 5,
		high: (36 * 24) / 5,
		hub: 'X-FRR',
		tier: 'B',
		source: 'leared-1876',
		how: 'Before 1873, 32½ ounces of 24 falus to the five-franc piece, by the sultan’s decree and in trade: 780 falus (derived). It ranged “at times as high as 36 ounces”, or 864. The US consul gives the same 32½ in April 1871.',
		cites: [LEARED, CONSUL_1871]
	},
	{
		years: [1873, 1873],
		value: (35 * 24) / 5,
		hub: 'X-FRR',
		tier: 'C',
		source: 'beyda-1921',
		how: 'In 1873 (AH 1290), 35 ounces to the Spanish dollar: at the 24 falus to the ounce of 1879, 840 falus (derived). The dollar is taken as a five-franc piece, 2 per cent less in 1879.',
		cites: [
			BEYDA_CHANGE(
				15,
				'En 1290 de l’hégire, moins de 30 ans après, sous le règne de Sidi-Mohammed ben Abderrahman, le douro espagnol passe de 16 onces à 35'
			),
			MATHEWS(FLOOS_COUNT)
		]
	},
	{
		years: [1877, 1877],
		value: round((Math.sqrt(53 * 63) * 24) / 5),
		low: (53 * 24) / 5,
		high: (63 * 24) / 5,
		hub: 'X-FRR',
		tier: 'C',
		source: 'nasiri-istiqsa',
		how: 'In August 1877, 63 ounces to the dollar at Marrakesh and 53 at Fez: 1,512 and 1,272 falus at 24 to the ounce, and 1,387 between them (geometric mean; derived). The chronicle dates it by an eclipse of the moon, that of 23 August 1877. The sultan then ordered 32½. The dollar is taken as a five-franc piece.',
		cites: [
			NASIRI(
				'317',
				'le change était, à Morrâkch, à 63 oqiyas, tandis qu’à Fès il était à 53 oqiyas.'
			),
			MATHEWS(FLOOS_COUNT)
		]
	},
	{
		years: [1879, 1879],
		value: (52.5 * 24) / 5,
		low: (50 * 24) / 5,
		high: (60 * 24) / 5,
		hub: 'X-FRR',
		tier: 'B',
		source: 'frus-1879-morocco',
		how: 'The market in 1879: the five-franc piece passed for 50 copper ounces of 24 falus in January and 55 in July, 1,200 and 1,320 falus (derived), with 1,260 between them. In June it touched 60 ounces, or 1,440.',
		cites: [
			MATHEWS([
				FLOOS_COUNT,
				'In January last the Spanish dollar circulated for 51 copper ounces of 4 blankils, and the 5-franc piece for 50.',
				'The exchange of these coins now are 55 ounces.'
			])
		]
	},
	{
		years: [1882, 1882],
		value: (100 * 24) / 5,
		hub: 'X-FRR',
		tier: 'C',
		source: 'foucauld-1888',
		how: 'In 1882, ten mithqals of copper to the rial or five-franc piece, by Erckmann: 100 ounces of 24 falus, 2,400 (derived). Foucauld has the same at Tangier, Fez and Meknes in 1883. Erckmann still counts in the old falus, 96 to the ounce.',
		cites: [
			ERCKMANN('160', 'En 1882, le réal valait 10 mettquall'),
			FOUCAULD('Tanger, Tétouan, El Qçar, Fâs, Meknâs, 10 mitqals')
		]
	},
	{
		years: [1883, 1884],
		value: 100 * 24,
		low: 80 * 24,
		high: 120 * 24,
		hub: 'X-MAR',
		tier: 'C',
		source: 'foucauld-1888',
		how: 'Ten mithqals of copper to the rial or five-franc piece at Tangier, Fez and Meknes in 1883: 100 ounces of 24 falus, 2,400 (derived). It ran from 8 to 12 elsewhere in the north and centre, and was 4 or less in the Sahara. Foucauld’s coin of a sixth of a mouzouna is the falus.',
		cites: [
			FOUCAULD([
				'il y en a de 2/3 de mouzouna, de 1/6 de mouzouna, etc.',
				'Tanger, Tétouan, El Qçar, Fâs, Meknâs, 10 mitqals',
				'la pièce de 5 francs ou real vaut de 8 à 12 mitqals dans le nord et dans le centre du Maroc'
			])
		]
	},
	{
		years: [1893, 1902],
		value: 140 * 24,
		hub: 'X-MAR',
		tier: 'C',
		source: 'beyda-1921',
		how: 'From 1893 (AH 1310), 14 mithqals to the dollar on average, a rate made official under Moulay Abdelaziz (1894–1908): 140 ounces of 24 falus, 3,360 to the rial (derived). At Rabat about 1905 the rial was still 560 mouzounas.',
		cites: [
			BEYDA_CHANGE(
				15,
				'en 1310 de l’hégire, il vaut 14 mitqâls en moyenne (140 onces), et ce taux devient officiel sous Moulay Abdelaziz'
			),
			MATHEWS(FLOOS_COUNT)
		]
	}
];

// ── Liberia's paper dollar ────────────────────────────────────────────────────
/** US dollars to the pound at the gold par. */
const PAR = 4.8665;
const GARDNER = (page: number, quote: string) =>
	read(
		`Gardner, L. (2014). The Rise and Fall of Sterling in Liberia, 1847–1943. Economic History Review, 67(4), accepted manuscript, p. ${page}`,
		`https://researchonline.lse.ac.uk/id/eprint/88849/1/Gardner_The%20Rise%20and%20Fall%20of%20Sterling_Accepted.pdf#page=${page + 1}`,
		quote
	);
const BUTTIKOFER = (page: number, quote: string) =>
	read(
		`Büttikofer, J. (1890). Reisebilder aus Liberia, vol. 2. Leiden: Brill, p. ${page} (read on the page image)`,
		'https://archive.org/details/reisebilderausli02btti',
		quote
	);
const LIBERIA: Point[] = [
	{
		years: [1863, 1874],
		value: Math.sqrt(85_000 / 12_000 / PAR),
		tier: 'D',
		source: 'gardner-2014',
		how: 'An estimate, 1.21 to the US gold dollar: the middle (geometric mean) of par to 1862 and 1.46 about 1876.',
		cites: [GARDNER(4, 'The Liberian dollar was initially issued at par with the American dollar')]
	},
	{
		years: [1880, 1889],
		value: 2,
		tier: 'D',
		source: 'buttikofer-1890',
		how: 'Two to the gold dollar: before 1884 the paper had sunk to about half its face, by a traveller who was there in 1880–82 and 1886–87. Traders took only as much as they needed for customs and fees, so it had no settled price. Laws to burn part of it, from 1882, had got “not much further” by 1889.',
		cites: [
			BUTTIKOFER(
				92,
				'Vor 1884 war der wirkliche Werth des Papiergeldes (currency) auf ungefähr die Hälfte des Nominalwerthes herabgesunken'
			),
			BUTTIKOFER(93, 'ohne schliesslich viel weiter zu kommen')
		]
	},
	{
		years: [1890, 1892],
		value: 2,
		tier: 'E',
		source: 'gardner-2014',
		how: 'The two to the gold dollar of the 1880s, carried forward. More paper was issued in 1893, and it fell to a quarter of its face.',
		cites: [GARDNER(14, 'the value of the paper currency fell 75 per cent below par')]
	},
	{
		years: [1894, 1902],
		value: Math.sqrt(8),
		tier: 'D',
		source: 'gardner-2014',
		how: 'An estimate, 2.83 to the gold dollar: the middle (geometric mean) of four in 1893 and two in 1903.',
		cites: [GARDNER(14, 'the value of the paper currency fell 75 per cent below par')]
	},
	{
		years: [1904, 1904],
		value: Math.sqrt(2 / 0.55),
		tier: 'D',
		source: 'gardner-2014',
		how: 'An estimate, 1.91 to the gold dollar: the middle (geometric mean) of two in 1903 and 1.82 in 1905.',
		cites: [GARDNER(14, 'the value of the paper currency fell 75 per cent below par')]
	},
	{
		years: [1907, 1907],
		value: 1 / 0.55,
		tier: 'D',
		source: 'gardner-2014',
		how: 'The rate of 1905–06, 1.82 to the gold dollar, carried to the paper’s last year.',
		cites: [GARDNER(14, 'the value of the paper currency fell 75 per cent below par')]
	},
	{
		years: [1847, 1862],
		value: 1,
		tier: 'C',
		source: 'gardner-2014',
		how: 'Issued at par with the US dollar. The paper fell below it later in the 1860s, by how much is not known.',
		cites: [GARDNER(4, 'The Liberian dollar was initially issued at par with the American dollar')]
	},
	{
		years: [1875, 1877],
		value: 85_000 / 12_000 / PAR,
		tier: 'C',
		source: 'syb-1878',
		how: 'The Statesman’s Year-Book put a revenue of 85,000 dollars in paper at about £12,000: 7.08 to the pound, or 1.46 to a gold dollar at 4.8665 to the pound (derived). The paper stood about 30% below par.',
		cites: [
			read(
				'The Statesman’s Year-Book, 1878, “Liberia”, pp. 642–643',
				ia('statesmansyearbo1878londuoft'),
				'estimated to have amounted annually to 85,000 dollars, in paper currency, equal to about 12,000l.'
			)
		]
	},
	{
		years: [1878, 1879],
		value: 1,
		tier: 'D',
		source: 'frus-1879-liberia',
		how: 'Near par with gold by the president’s message to the legislature, after some of the paper had been burned. This is a president’s claim about his own currency, and it sits beside a discount of about 30% only a year or two earlier.',
		cites: [
			read(
				'Papers relating to the Foreign Relations of the United States, 1879, document 348, message of the president of Liberia',
				'https://history.state.gov/historicaldocuments/frus1879/d348',
				'it is nearly at par value with gold coin. Currency is in great demand.'
			)
		]
	},
	{
		years: [1893, 1893],
		value: 4,
		tier: 'D',
		source: 'gardner-2014',
		how: 'After the paper issued in 1893 for a war with the Grebo, 75 per cent below par: four to the gold dollar (1 / 0.25, derived). Gardner takes it from Brown’s Economic History of Liberia (1941), and the date of the low is not given.',
		cites: [GARDNER(14, 'the value of the paper currency fell 75 per cent below par')]
	},
	{
		years: [1903, 1903],
		value: 2,
		tier: 'D',
		source: 'acs-liberia-1903',
		how: 'Merchants took the government’s cheques and approved bills at half their face: two to the gold dollar (1 / 0.50, derived). They were paper of the treasury, by then its legal tender, not the old notes themselves. The writer is complaining, and the law let the same paper pay three quarters of the customs duties at its face.',
		cites: [
			read(
				'Dunbar, J. F. Honest Money. Liberia (American Colonization Society), no. 23, November 1903, p. 37',
				ia('liberia-1892_1903-11_23'),
				'He buys a check at 50 per cent. discount'
			)
		]
	},
	{
		years: [1905, 1906],
		value: 1 / 0.55,
		tier: 'D',
		source: 'acs-liberia-1907',
		how: 'At 40 to 50 per cent below its face, by the American consul-general’s report: 1.82 to the gold dollar at the middle (1 / 0.55, derived). The report gives the trade of 1905 and was reprinted in February 1907. Little of the paper was left, and part of it was already demonetised.',
		cites: [
			read(
				'Republic of Liberia, from the Monthly Consular and Trade Reports. Liberia (American Colonization Society), no. 30, February 1907, p. 95',
				ia('liberia-1892_1907-02_30'),
				'depreciated currency, negotiable at 40 to 50 per cent. discount'
			)
		]
	}
];

// ── The Transvaal's paper ─────────────────────────────────────────────────────
const THEAL = (page: string, quote: string) =>
	read(
		`Theal, G. M. (1889). History of South Africa: The Republics and Native Territories from 1854 to 1872. London: Swan Sonnenschein, ${page}`,
		ia('historysouthafr03theagoog'),
		quote
	);
const TRANSVAAL: Point[] = [
	{
		years: [1868, 1868],
		value: 1 / 0.3,
		tier: 'C',
		source: 'theal-1889',
		how: 'Thirty per cent of gold in 1868: 3.33 paper pounds to the pound sterling (1 / 0.30, derived). The law made the notes legal tender at their face. In 1866 the first issue had already passed at no more than half.',
		cites: [
			THEAL(
				'p. 219',
				'Notwithstanding the stringent laws making the notes a legal tender, their purchasing power was then only thirty per cent of that of gold'
			)
		]
	},
	{
		years: [1869, 1869],
		value: 1 / 0.275,
		tier: 'D',
		source: 'theal-1889',
		how: 'An estimate for 1869, 3.64 paper pounds to the pound sterling: midway between 1868’s thirty per cent of gold and 1870’s twenty-five (derived).',
		cites: [
			THEAL(
				'pp. 230–231',
				'In 1870 the government notes were in general not worth more than twenty-five per cent of their nominal value.'
			)
		]
	},
	{
		years: [1870, 1870],
		value: 4,
		tier: 'C',
		source: 'theal-1889',
		how: 'No more than a quarter of the face in 1870: four paper pounds to the pound sterling (1 / 0.25, derived).',
		cites: [
			THEAL(
				'pp. 230–231',
				'In 1870 the government notes were in general not worth more than twenty-five per cent of their nominal value.'
			)
		]
	},
	{
		years: [1871, 1871],
		value: 4,
		tier: 'C',
		source: 'pelzer-papiergeld',
		how: 'In April 1871 a shopkeeper on the diamond fields took the notes, with much persuasion, at 5 shillings in the pound: four paper pounds to the pound sterling (20 / 5, derived).',
		cites: [
			read(
				'Pelzer, A. N. (1966), “Die ingebruikstelling van papiergeld in die Suid-Afrikaanse Republiek”, part II, Historia, 11(1), 1966, p. 15',
				'https://upjournals.up.ac.za/index.php/historia/article/view/3276',
				'teen 5/- in die pond'
			)
		]
	}
];

// ── The Kongo's nzimbu ────────────────────────────────────────────────────────
const DARTEVELLE = (page: number, quote: string | string[]) =>
	read(
		`Dartevelle, E. (1953). Les “N’zimbu”, monnaie du Royaume de Congo. Mémoires de la Société royale belge d’Anthropologie et de Préhistoire, nouvelle série 1, ${page === 111 ? 'the table facing p. 112' : `p. ${page}`}`,
		'https://biblio.naturalsciences.be/associated_publications/anthropologica-prehistorica/bulletin-de-la-societe-royale-belge-d-anthropologie-et-de-prehistoire/ap-064-1953-memoires/ap-64_p99-p120.pdf',
		quote
	);
/** A cofo of 20,000 shells, two lufuku of 10,000, and a cruzado of 400 réis, as the table reckons them. */
const COFO = 20_000;
const CRUZADO = 400;
const KONGO_KIND =
	'A cofo is taken as 20,000 shells (some writers say 10,000) and a cruzado as 400 réis. The values are approximate, as the table’s title says.';
const NZIMBU: Point[] = (
	[
		[1540, 5000 / 150, 'About 1540: 150 cofos were 5,000 cruzados.', '150 cofos = 5.000 cruzadas'],
		[1553, 50, '1553: a cofo was 50 cruzados, by the Jesuit Polanco.', '1 cofo = 50 cruz.'],
		[1622, 5, '1622: a cofo was 5 cruzados, by King Pedro Afonso.', '1 cofo 5 cruzadas 2$000 R.'],
		[1651, 2.5, '1651: a cofo was 2½ cruzados, by the Capuchin Cavazzi.', '1 cofo 2,5 cruz.'],
		[
			1680,
			2.75,
			'1680: a cofo was 2½ to 3 cruzados, by Cadornega; 2¾ in the middle.',
			'1 cofo 2,5/3 cruz.'
		],
		[
			1692,
			2,
			'1692: a cofo was 2 cruzados, by the Capuchin Marcellin d’Atri.',
			'1 cofo 2 cruzados 800 R.'
		]
	] as const
)
	.map(([year, cruzados, what, row]): Point => {
		const value = COFO / (cruzados * CRUZADO);
		return {
			years: [year, year],
			value,
			tier: 'D',
			source: 'dartevelle-1953',
			how: `${what} That is ${round(value, 3)} shells to the real (derived). ${KONGO_KIND}`,
			cites: [DARTEVELLE(111, row)]
		};
	})
	.concat({
		years: [1782, 1782],
		value: 1000 / 50,
		tier: 'C',
		source: 'dartevelle-1953',
		how: 'In 1782 a funda of 1,000 shells of the best kind was 50 réis, by Silva Corrêa’s manuscript history of Angola: 20 to the real (derived).',
		cites: [DARTEVELLE(110, ['1 funda, 1.000 zimbos, 50 reis', 'Isto em relação ao melhor zimbo'])]
	});

// ── The Danish mark before 1541 ───────────────────────────────────────────────
/** The Danish mark of silver, nine-tenths of a Cologne mark: Hauberg counts 160 sterlings to it. */
const DANISH_MARK = 233.855 * 0.9;
const HAUBERG = (quote: string | string[]) =>
	read(
		'Hauberg, P. (1884). Danmarks Myntvæsen og Mynter i Tidsrummet 1241–1377, pp. 248–267, as transcribed by Dansk Mønt',
		'https://www.danskmoent.dk/artikler/hbg3b.htm',
		quote
	);
const GALSTER = (quote: string | string[]) =>
	read(
		'Galster, G. Danmarks Mønter, as transcribed by Dansk Mønt',
		'https://www.danskmoent.dk/artikler/galkult.htm',
		quote
	);
const WILCKE = (quote: string | string[]) =>
	read(
		'Wilcke, J. (1950). Renæssancens Mønt- og Pengeforhold 1481–1588, as transcribed by Dansk Mønt',
		'https://www.danskmoent.dk/artikler/w7hans.htm',
		quote
	);
const counted = (
	years: [Year, Year],
	marks: number,
	written: string,
	where: string,
	cites: Citation[],
	source = 'hauberg-1884'
): Point => ({
	years,
	value: perOunce(DANISH_MARK / marks),
	tier: 'D',
	source,
	how: `${written} marks of pennies to a mark of silver${where}: ${round(DANISH_MARK / marks, 3)} g of silver to the mark of 240 pennies (derived, with a Danish mark of silver of 210.5 g, nine-tenths of Cologne’s).`,
	cites,
	alone: true
});
const minted = (
	year: Year,
	grams: number,
	tier: Tier,
	source: string,
	how: string,
	cites: Citation[]
): Point => ({
	years: [year, year],
	value: perOunce(grams),
	tier,
	source,
	how,
	cites,
	alone: true
});
const COUNTS_FEUD =
	'This is the war money of the Count’s Feud: by 1541 the mark held 8.8 g again, so it is not joined to that year.';
const DANISH: Point[] = [
	counted(
		[1231, 1231],
		3,
		'Three',
		', in King Valdemar’s survey of 1231 as Galster reads it; Hauberg makes it 2½',
		[
			GALSTER('var en Mark Penge kun 1/3 Mark Sølv værd'),
			HAUBERG('1231 er 2 1/2 Mk. Penge = 1 Mk. Sølv')
		],
		'galster-mark'
	),
	counted([1256, 1256], 3 + 17 / 24, '3 17/24', ' in 1256', [
		HAUBERG('1256 er 3 17/24 Mk. P. = 1 Mk. Sølv')
	]),
	counted([1263, 1266], 4 + 4 / 9, '4 4/9', ' in Schleswig in 1263 and Ribe in 1266', [
		HAUBERG('1 mr. arg. = 4 4/9 mr. den.')
	]),
	counted(
		[1282, 1282],
		5,
		'Five',
		' in 1282; Hauberg has 4½ in Zealand that year, and five from 1284',
		[
			GALSTER('i 1282 sattes Kursen paa den danske Mark Penge i Forhold til Mark Sølv som 1:5'),
			HAUBERG('5 Mk. P. = 1 Mk. Sølv')
		],
		'galster-mark'
	),
	counted([1296, 1296], 6 + 2 / 3, '6 2/3', ' in Schleswig in 1296', [
		HAUBERG('1 mr. arg. = 6 2/3 mr. den.')
	]),
	counted([1298, 1298], 5 + 1 / 3, '5 1/3', ' in Ribe in 1298', [
		HAUBERG('1 mr arg. = 5 1/3 mr. den.')
	]),
	counted([1306, 1306], 8, 'Eight', ' in 1306', [HAUBERG('1306 er 1 Mk. Sølv = 8 Mk. Penninge')]),
	counted([1313, 1313], 10 + 2 / 3, '10 2/3', ' in Ribe in 1313', [
		HAUBERG('1 mr. arg. = 10 2/3 mr. den.')
	]),
	counted(
		[1314, 1336],
		10,
		'Ten',
		' in 1314, and about that until the old coinage ran out in the 1330s',
		[
			HAUBERG([
				'1314: 1 Mk. Sølv = 10 Mk. Penninge.',
				'Mynten holder sig senere næsten stadig i denne ringe Værdi, indtil Udmyntningen standser.'
			])
		]
	),
	minted(
		1424,
		32 * 0.95,
		'D',
		'galster-mark',
		'The Søsling of the treaty of 8 October 1424 with Lübeck and other towns, half a skilling at 0.95 g of silver: 32 to the mark, 30.4 g (derived). The rise from 21 g in 1336 is a new mark, not a recovery: the old pennies stopped, and the crown began again in 1397 on Lübeck’s count, 16 skilling or 192 pennies to the mark. The two are not joined.',
		[
			GALSTER('holdt Søslingen 703/1000 - 1,35g. Raavægt - 0,95g. Finvægt'),
			read(
				'Galster, G. (1965). Mønt, pp. 23–43, as transcribed by Dansk Mønt',
				'https://www.danskmoent.dk/artikler/galshist.htm',
				[
					'Omved 1377 ophører udmøntningen efter gammel nordisk mark-øre regning.',
					'Dronning Margrethe genopretter møntvæsenet i Erik af Pommerns navn 1397 efter lybsk regning'
				]
			)
		]
	),
	minted(
		1483,
		14.0418,
		'C',
		'wilcke-mark',
		'Half a Rhenish gulden, 14.04 g of silver, about 1483: two marks to the gulden.',
		[WILCKE('1/2 r. Gylden af Finvægt 14,0418 gr. Sølv, altsaa 2 M dansk = 1 r. Gylden')]
	),
	minted(
		1503,
		(2 * 14.0418) / 2.5,
		'C',
		'wilcke-mark',
		'Two and a half marks to the Rhenish gulden by the turn of the century: 11.23 g of silver, at the same 28.08 g to the gulden (derived).',
		[WILCKE('ved Aarhundredskiftet at stige til 2 1/2 M d.')]
	),
	minted(
		1513,
		16 * 0.75,
		'C',
		'galster-mark',
		'The mint ordinance of 1513: skilling of 0.75 g of silver, 16 to the mark, 12.0 g (derived).',
		[GALSTER('ß | 96 | 2,40 | 5 3/4 | 5 1/32 | 314,5 | 0,75 | 32')]
	),
	minted(
		1524,
		9.15,
		'C',
		'galster-mark',
		'The mark coin of Frederik I’s ordinance of 1524, 9.15 g of silver.',
		[GALSTER('Mark | 22 | 10,45 | 14 | 875 | 9,15')]
	),
	minted(
		1534,
		8.98 / 2,
		'D',
		'galster-mark',
		`The two-mark klipping of 1534, 8.98 g of silver: 4.49 g to the mark (derived). ${COUNTS_FEUD}`,
		[GALSTER('Klipping 2 Mk 1534 | 16 | 14,38 | 10 | 625 | 8,98')]
	),
	minted(
		1535,
		7.19 / 2,
		'D',
		'galster-mark',
		`The first two-mark klipping of 1535, 7.19 g of silver: 3.6 g to the mark (derived). Later ones of that year held 6.29 and 5.30 g. ${COUNTS_FEUD}`,
		[GALSTER('1. Klipping 2 Mk 1535 | 16 | 14,38 | 8 | 500 | 7,19')]
	)
];

// ── The Zurich gulden ─────────────────────────────────────────────────────────
const ALTHERR = (page: string, quote: string | string[]) =>
	read(
		`Altherr, H. (1910). Das Münzwesen der Schweiz bis zum Jahre 1798. Bern: Stämpfli, ${page}`,
		ia('dasmnzwesendersc00alth'),
		quote
	);
/** Zurich's mark before 1736: 4,368 As, where Cologne's 233.855 g has 4,352. */
const ZURICH_MARK = (233.855 * 4368) / 4352;
const ZURICH: Point[] = [
	{
		years: [1425, 1425],
		value: perOunce((24 / 94) * 0.5 * ZURICH_MARK),
		tier: 'D',
		source: 'altherr-1910',
		alone: true,
		how: 'By the coinage treaty of 18 May 1425, 24 blapharts passed for a Rhenish gulden, and 94 of them, half silver, weighed a Zurich mark of 234.7 g: 29.96 g of silver (24 / 94 × ½ × 234.7, derived). It is the small silver a gold gulden fetched, not a silver gulden. It is not joined to 1780.',
		cites: [
			ALTHERR('pp. 60–61', [
				'24 Blapharte einen rheinischen Gulden gelten',
				'die Blapharte sollten zur Hälfte feines Silber enthalten und 94 Blapharte'
			]),
			ALTHERR('p. 10', 'bis zum Jahre 1736 hielt 4368 kölnische As')
		]
	},
	{
		years: [1780, 1780],
		value: perOunce(2 * 1.16 * 4.5),
		tier: 'C',
		source: 'altherr-1910',
		alone: true,
		how: 'In 1780 the pound of 20 schillings was a coin worth 1.16 francs in silver, and the gulden two pounds: 10.44 g at the franc’s 4.5 g (derived).',
		cites: [ALTHERR('p. 10', 'als 20-Schillingstück mit einem Silberwerte von Fr. 1.16 ausgeprägt')]
	},
	{
		years: [1821, 1821],
		value: perOunce(164 * 0.06479891),
		tier: 'B',
		source: 'kelly-zurich',
		alone: true,
		how: 'A London handbook of 1821: 164 English grains of fine silver, 10.63 g (derived), half an écu of eleven to the Cologne mark.',
		cites: [
			book(
				'kelly-cambist-1821',
				375,
				'the Florin, Zurich currency, contains 164 English Grains of fine silver'
			)
		]
	},
	{
		years: [1851, 1851],
		value: perOunce((7 / 3) * 4.5),
		tier: 'A',
		source: 'zurich-1851',
		alone: true,
		how: 'The canton’s decree of 28 January 1851 rated the gulden at 2⅓ new Swiss francs: 10.5 g of silver at the franc’s 4.5 g (derived).',
		cites: [
			read(
				'Canton of Zurich, decree of 28 January 1851 on the five-franc piece, Offizielle Sammlung vol. 8, pp. 232–233 (Staatsarchiv Zürich)',
				'https://suche.staatsarchiv.djiktzh.ch/Dateien/107/D538802.pdf',
				'im Verhältniß von einem Gulden zu 2 1/3 Franken neuer Schweizerwährung'
			)
		]
	}
];

// ── The Golden Horde's dang ───────────────────────────────────────────────────
const GONCHAROV = (quote: string | string[]) =>
	read(
		'Гончаров, Е. Ю. (2026). Восточные монеты из собрания Н. К. Минко. Часть 2. Золотая Орда. Проблемы истории, филологии, культуры, 2, 269–282',
		'https://doi.org/10.18503/1992-0431-2026-2-92-269–282',
		quote
	);
const FEDAN = (quote: string | string[]) =>
	read(
		'Fedan, P. V., Mukhametshin, D. G., Khramchenkova, R. Kh. and Sitdikov, A. G. (2020), Археология евразийских степей, 5, pp. 216–217',
		'https://doi.org/10.24852/2587-6112.2020.5.214.226',
		quote
	);
const dang = (
	years: [Year, Year],
	weight: number,
	fineness: number,
	coins: string,
	more: string,
	khan: string,
	fine: string
): Point => ({
	years,
	value: perOunce(weight * fineness),
	tier: 'D',
	source: 'goncharov-fedan-dang',
	alone: true,
	how: `${coins}: ${weight} g, the middle weight of one collection’s, at ${fineness * 100}% silver: ${round(weight * fineness, 3)} g (derived). ${more}`,
	cites: [GONCHAROV(khan), FEDAN(fine)]
});
const FINE_95 = 'серебро в них превышает 95%';
const ASSUMED =
	'The fineness is that of coins of 1346–1366, assumed to hold for these earlier ones.';
const DANG: Point[] = [
	dang(
		[1310, 1312],
		1.36,
		0.95,
		'Two dangs of Toqta, struck at Sarai',
		ASSUMED,
		'данги Токты (2 экз. – Сарай ал-Махруса)',
		FINE_95
	),
	dang(
		[1313, 1341],
		1.49,
		0.95,
		'Twenty-five dangs of Özbek',
		`${ASSUMED} Pegolotti’s asper of Tana, of about these years, held less, 1.03 g.`,
		'Узбек (712–741 г.х. = 1313–1341 гг.)',
		FINE_95
	),
	dang(
		[1357, 1368],
		1.53,
		0.95,
		'Nine or so dangs of the khans from Berdibek to Öljei Temür',
		'Analysed dangs of 1346–1366 are over 95% silver.',
		'Бердибек (758–760 г.х. = 1357–1359 гг.)',
		FINE_95
	),
	dang(
		[1400, 1410],
		1.05,
		0.85,
		'Three dangs of Shadibek and Pulad',
		'Analysed coins of both are 80–90% silver; 85% is the middle.',
		'Шадибек (802–809 г.х. = 1399–1407 гг.)',
		'его значения не превышают 90%'
	)
];

// ── The Ilkhanid dinar ────────────────────────────────────────────────────────
const KHALILI = read(
	'Khalili Collections, Islamic Coins, online catalogue: the weights of its Ilkhanid silver, by date; for instance no. 4688, a double dirham of Tabriz, 728 AH',
	'https://khalilicollections.org/islamic-coins/4688-ilkhanid-silver-double-dirham-tabriz-728-ah/',
	'Weight (g): 3.48g'
);
const TABRIZ = doc('pegolotti-evans-1936', [
	'E la moneta dell’ariento si è di lega d’once 11 e denari 17 d’ariento fine per libbra',
	'li quali aspri li 6 sono 1 bisante torrisino'
]);
/** 11 ounces 17 denari of fine silver in a pound of 12 ounces of 24. */
const TABRIZ_FINE = (11 + 17 / 24) / 12;
const ILKHANID: Point[] = (
	[
		[1297, 1312, '696–712', 4.28, 15],
		[1313, 1318, '713–718', 3.9, 42],
		[1319, 1328, '719–728', 3.52, 117],
		[1329, 1333, '729–733', 3.18, 59],
		[1334, 1337, '734–737', 2.8, 10],
		[1338, 1338, '738', 2.46, 35],
		[1339, 1339, '739', 2.11, 8],
		[1340, 1346, '741–747', 1.4, 42]
	] as const
).map(([from, to, ah, double, n]) => {
	const grams = 3 * double * TABRIZ_FINE;
	return {
		years: [from, to],
		value: perOunce(grams),
		tier: 'D',
		source: 'khalili-ilkhanid',
		alone: true,
		how: `${round(grams, 3)} g of silver to the dinar of six dirhams, on coins dated ${ah} of the Hijra: three double dirhams of ${double} g (derived). The weight is the median of ${n} coins, worked out for this app from one collection’s online catalogue. The fineness, 97.6%, is one witness’s, Pegolotti’s for Tabriz about 1340, applied to every period. The Iranica article puts the dirham at 4.30 g; that is the weight of the coin catalogued as a double dirham, and the six-dirham coins agree with half of it.`,
		cites: [
			KHALILI,
			TABRIZ,
			book('iranica-dinar', 4, [
				'defined as the equivalent of six silver dirhams',
				'It was a unit of account, not an actual coin.'
			])
		]
	};
});

// ── Sichuan's paper money ─────────────────────────────────────────────────────
const PENG = (page: number, quote: string | string[]) => book('peng-1994', page, quote);
const SICHUAN: Point[] = [
	{
		years: [1147, 1147],
		value: 1 / 400,
		tier: 'D',
		source: 'peng-1994-sichuan',
		alone: true,
		how: 'A law case of 1147 values ten vouchers of a string each at 8 strings of iron coins, or 4 of copper: 400 copper cash to the string of notes (derived).',
		cites: [PENG(409, 'with a market value of 8 strings, or if of copper coins, only 4 strings.')]
	},
	{
		years: [1210, 1210],
		value: 1 / 170,
		tier: 'E',
		source: 'peng-1994-sichuan',
		alone: true,
		how: 'About 1210, 170 copper cash to the string of notes, “outside the passes in the northwest”, where copper coins were used; in Sichuan itself coins were iron, and the voucher fetched 500 of them. The year is inferred: Peng gives none, but it follows a slide he dates to 1208 and a buying-back.',
		cites: [
			PENG(421, 'were worth less than 400 iron cash by the beginning of jiading (1208)'),
			PENG(422, 'a voucher was only worth 170 cash')
		]
	}
];

// ── The medieval Serbian dinar ────────────────────────────────────────────────
const RADIC = (page: number, quote: string | string[]) =>
	read(
		`Radić, V. R. (2016). Новац српске деспотовине. Doctoral thesis, University of Belgrade, p. ${page}`,
		'https://fedorabg.bg.ac.rs/fedora/get/o:15800/bdef:Content/get',
		quote
	);
const serbian = (
	years: [Year, Year],
	weight: number,
	fineness: number,
	what: string,
	cites: Citation[]
): Point => ({
	years,
	value: perOunce(weight * fineness),
	tier: 'C',
	source: 'radic-2016',
	alone: true,
	how: `${what} ${round(weight * fineness, 3)} g of silver (derived). The figures are Ivanišević’s (2001), as a later thesis gives them.`,
	cites
});
const DUSAN = RADIC(56, [
	'већих средњих тежина од 1,89 до 1,75 грама и финоће, од 88,1%',
	'мањих тежина од 1,59 до 1,40 грама',
	'као и финоће од 76,4% до 74,9%'
]);
const SERBIAN: Point[] = [
	serbian(
		[1276, 1282],
		2.18,
		0.922,
		'King Dragutin’s heavy dinar, modelled on the Venetian grosso: 2.18 g on average, 91.4% to 92.94% fine.',
		[RADIC(60, 'процентом сребра од 92,94% до 91,4%, тако и средњом тежином од чак 2,18 г')]
	),
	serbian(
		[1331, 1340],
		1.82,
		0.881,
		'Stefan Dušan’s first dinars, 1.75 to 1.89 g and 88.1% fine. The last year is approximate.',
		[DUSAN]
	),
	serbian(
		[1341, 1345],
		1.495,
		0.757,
		'Dušan’s lighter dinars with a helmet, 1.40 to 1.59 g and 74.9% to 76.4% fine, which replaced them. The first year is approximate.',
		[DUSAN]
	)
];

// ── The Kabul rupee before 1919 ───────────────────────────────────────────────
const kabul = (
	year: Year,
	perPound: number,
	source: string,
	how: string,
	cite: Citation
): Point => ({
	years: [year, year],
	value: perPound,
	tier: 'C',
	source,
	how,
	cites: [cite],
	hub: 'GBP'
});
export const KABUL_RUPEE = points('X-AFR', [
	kabul(
		1836,
		2_300_000 / 160_000,
		'vigne-1840',
		'Dost Mohammad’s revenue of 23 lakhs of Kabul rupees was about £160,000: 14.4 to the pound (derived). It rests on a traveller’s “about two-thirds” of the Indian rupee’s value.',
		read(
			'Vigne, G. T. (1840). A Personal Narrative of a Visit to Ghuzni, Kabul, and Afghanistan. London: Whittaker, p. 373',
			ia('dli.pahar.0269'),
			'twenty-three laks, which in Kabul rupees, averaging about two-thirds of the value of those of Hindustan, is equivalent to about 160,000l. sterling'
		)
	),
	kabul(
		1857,
		6 / (9 / 20),
		'bellew-1862',
		'A soldier’s monthly pay, six Kabul rupees or about nine shillings: 13.3 to the pound (derived).',
		read(
			'Bellew, H. W. (1862). Journal of a Political Mission to Afghanistan in 1857. London: Smith, Elder, p. 354',
			ia('in.ernet.dli.2015.69758'),
			'The pay of the sipahi is nominally six Kabul rupees, or about nine shillings a month.'
		)
	),
	kabul(
		1898,
		240 / 12,
		'abdur-rahman-1900',
		'About 1898, twelve pence, where the Indian rupee was sixteen: 20 to the pound (derived). The book came out in 1900.',
		read(
			'The Life of Abdur Rahman, Amir of Afghanistan, ed. Sultan Mahomed Khan (1900). London: John Murray, vol. 1, p. 203, note',
			ia('in.ernet.dli.2015.211005'),
			'The value of the English rupee is sixteen pence, that of the Kabul rupee twelve pence.'
		)
	)
]);

// ── R-155 and R-024: eight with a rate to a currency the app has ──────────────
const RENNELL = (page: string, quote: string | string[]) =>
	read(
		`Rennell of Rodd, Lord (1948). British Military Administration of Occupied Territories in Africa during the Years 1941–1947. London: HMSO, ${page}`,
		ia('brit-mil-admin-africa'),
		quote
	);
const TRIPOLITANIA: Point[] = [
	{
		years: [1943, 1952],
		value: 480,
		tier: 'B',
		source: 'rennell-1948',
		how: 'Fixed at 480 to the pound sterling, from the notes of September 1943 to the exchange for the Libyan pound, equal to sterling, from 24 March 1952. The sources give the rate at both ends; none was read for the years between.',
		cites: [
			RENNELL(
				'p. 375',
				'create a new Military Authority Lira currency for Tripolitania and maintain the local sterling-lira rate at 480'
			),
			doc('ly-law-4-1951', 'ويكون سعر المبادلة جنيها واحدا لكل 480 ليرة عسكرية')
		]
	}
];
const KATANGA: Point[] = [
	{
		years: [1960, 1962],
		value: 50,
		tier: 'C',
		source: 'wb-congo-1964',
		how: 'The official rate, 50 to the US dollar, at par with the Belgian franc. The Congo’s own franc was devalued to 64 in November 1961; Katanga’s was not. The market paid less for it: Wikipedia has 195 to the dollar just before Katanga’s return to the Congo in January 1963, without a source.',
		cites: [
			read(
				'International Bank for Reconstruction and Development (1964). The Economy of the Republic of Congo (Léopoldville), vol. 2, report AF-23a, “Currency Equivalents”',
				'https://documents1.worldbank.org/curated/en/867701468028818383/pdf/multi0page.pdf#page=2',
				['Franc katangais (FK)', 'U. S. $1.00 = FK 50']
			),
			doc('liganda-cdkg', 'Fixed rate against Belgian Franc')
		]
	}
];
/** The rate for bills on Bombay in each of Kutch's official years, April to March: koris to 100 rupees. */
const HUNDI: [year: Year, low: number, high: number, quote: string][] = [
	[
		1902,
		525,
		576,
		'The Exchange or Hoondi rates fluctuated between Koris 525 to Koris 576 per Rs 100.'
	],
	[
		1903,
		392,
		530,
		'The exchange or Hoondi rates fluctuated between Koris 392 to Koris 530 per Rs 100'
	],
	[1904, 416, 519, 'Koris 416 to Koris 519, per Rs. 100 in the year under notice'],
	[1905, 432, 522, 'The exchange or Hundi rates varied from Koris 432 to Koris 522 per Rs. 100'],
	[1906, 400, 470, 'The Exchange or Hoondi rates varied from Koris 400 to Koris 470 per Rs. 100'],
	[1907, 413, 460, 'The Exchange or Hoondi rates varied from Koris 413 to Koris 460 per Rs. 100']
];
/** The same from the next two volumes (R-174): 108971 has the reports to 1914–15, 108972 those after. */
const HUNDI_LATER: [year: Year, low: number, high: number, report: string, quote: string][] = [
	[
		1908,
		416,
		450,
		'1909–10, p. 15',
		'against Koris 416 to Koris 450 per Rs 100 in the previous year'
	],
	[
		1909,
		370,
		440,
		'1909–10, p. 15',
		'The exchange or Hoondi rates varied from Koris 370 to Koris 440'
	],
	[
		1910,
		340,
		440,
		'1910–11, p. 11',
		'The exchange of Hoondi rates fluctuated between 340 and 440 Korees per Rs. 100'
	],
	[
		1911,
		330,
		450,
		'1911–12, p. 12',
		'The exchange of Hundi rates fluctuated between Koris 330-450 per 100 Rs'
	],
	[1912, 310, 370, '1912–13, p. 10', 'fluctuated between 310 and 370 Korees per 100 Rupees'],
	[1913, 270, 325, '1913–14, p. 12', 'between 270 and 325 Koris per 100 rupees'],
	[1914, 259, 315, '1914–15, p. 13', 'between 259 and 315 Korees per 100 Rupees'],
	[1915, 266, 299, '1915–16, p. 11', 'fluctuated between 266-299'],
	[
		1916,
		243.75,
		271.75,
		'1916–17, p. 11',
		'The exchange rates for Hundis fluctuated between 243¾ & 271¾ Koris per 100 Rupees'
	],
	[
		1917,
		234.5,
		265,
		'1917–18, p. 12',
		'The exchange rates for Hundis fluctuated between 234½ and 265 Koris per 100 Rupees'
	]
];
const KUTCH_1971 = (quote: string | string[]) =>
	read(
		'Gujarat State Gazetteers: Kutch District (1971). Ahmedabad: Government of Gujarat, p. 288',
		'https://archive.org/details/dli.ministry.13697/page/n306',
		quote
	);
/** The society's three-year accounts, in Gujarati: the koris on p. 8, the rupees on p. 10. */
const MUNDRA_ACCOUNTS = (quote: string | string[], page = 8) =>
	read(
		`Kutch Pradesh Arya Samaj, Mundra, accounts from 19 December 1942 to 31 December 1945 (in Gujarati), p. ${page}; in the papers of the Kutch Kadva Patidar Sanatani Samaj, document set 5`,
		`https://archive.org/details/ktdj016/page/n${page + 124}`,
		quote
	);
/** 733¼ koris and 4½ dokda, at 24 dokda to the kori, for 225 rupees. */
const MUNDRA = (733.25 + 4.5 / 24) / 225;
const KORI: Point[] = [
	{
		years: [1820, 1820],
		value: 4,
		hub: 'X-INM',
		tier: 'D',
		source: 'hamilton-1820',
		how: 'Koris were worth four to the rupee on average, in a description of India printed in 1820. It doesn’t say which rupee, or in what year.',
		cites: [
			read(
				'Hamilton, W. (1820). A Geographical, Statistical, and Historical Description of Hindostan, vol. I. London: John Murray, p. 653 (read on the page image)',
				ia('in.ernet.dli.2015.150248'),
				'It is a small handsome silver coin, with Hindui characters, and its average value four to a rupee.'
			)
		]
	},
	{
		years: [1837, 1837],
		value: round(3.75 + 1 / 21.25),
		tier: 'D',
		source: 'codrington-1895',
		how: 'Three and three quarter koris and a dokra to the Surat rupee, at 21 to 21½ dokras to the kori: 3.80 (derived). The Surat rupee held almost the same silver as the Company’s of 1835, and is taken as equal to it.',
		cites: [
			read(
				'Codrington, O. (1895). The Coinages of Cutch and Kathiawar. Numismatic Chronicle, 3rd ser., 15, p. 68, quoting Lieut. Leech in the Bombay Government Records, 1837 (read on the page image)',
				ia('in.ernet.dli.2015.530031'),
				['21 and 21½ Dokras = 1 Kori', '3¾ Koris and 1 Dokra=1 Surat Rupee']
			)
		]
	},
	{
		years: [1838, 1878],
		value: Math.sqrt(3.797 * 3.79),
		low: 3.79,
		high: 3.797,
		tier: 'E',
		source: 'codrington-1895',
		how: 'An estimate, 3.79 to the rupee: the middle (geometric mean) of 3.80 in 1837 and 3.79 in about 1879. Both coins were silver, and the two known rates are almost the same. No rate was found for the years between.',
		cites: [
			read(
				'Codrington, O. (1895). The Coinages of Cutch and Kathiawar. Numismatic Chronicle, 3rd ser., 15, p. 68, quoting Lieut. Leech in the Bombay Government Records, 1837 (read on the page image)',
				ia('in.ernet.dli.2015.530031'),
				['21 and 21½ Dokras = 1 Kori', '3¾ Koris and 1 Dokra=1 Surat Rupee']
			),
			read(
				'Gazetteer of the Bombay Presidency, vol. V: Cutch, Pálanpur, and Mahi Kántha (1880). Bombay: Government Central Press, p. 111, note 1',
				ia('in.ernet.dli.2015.546999'),
				'379 koris are equal to 100 Imperial rupees.'
			)
		]
	},
	{
		years: [1879, 1880],
		value: 3.79,
		tier: 'C',
		source: 'gazetteer-cutch-1880',
		how: '379 koris to 100 Imperial rupees, or 3.79 to the rupee (derived). The gazetteer gives no year; it was printed in 1880 and calls 1879 the present year.',
		cites: [
			read(
				'Gazetteer of the Bombay Presidency, vol. V: Cutch, Pálanpur, and Mahi Kántha (1880). Bombay: Government Central Press, p. 111, note 1',
				ia('in.ernet.dli.2015.546999'),
				'379 koris are equal to 100 Imperial rupees.'
			)
		]
	},
	{
		years: [1881, 1892],
		value: 3.79,
		tier: 'D',
		source: 'gazetteer-cutch-1880',
		how: '379 koris to 100 rupees, the rate of about 1879, carried on. Both coins were silver and freely struck until India closed its mints in 1893, so the rate should have held; none was found for these years.',
		cites: [
			read(
				'Gazetteer of the Bombay Presidency, vol. V: Cutch, Pálanpur, and Mahi Kántha (1880). Bombay: Government Central Press, p. 111, note 1',
				ia('in.ernet.dli.2015.546999'),
				'379 koris are equal to 100 Imperial rupees.'
			)
		]
	},
	{
		years: [1893, 1901],
		value: Math.sqrt(3.79 * 5.505),
		low: 3.79,
		high: 5.505,
		tier: 'D',
		source: 'cutch-administration-1903',
		how: 'An estimate, 4.57 to the rupee: the middle (geometric mean) of 3.79 to 1892 and 5.51 in 1902. India stopped coining silver freely in 1893, and the kori fell with silver.',
		cites: [
			read(
				'Report on the Administration of the Cutch State for 1902–1903. Bhuj: Cutch Darbari Press',
				ia('india.history.resource.108970'),
				'The Exchange or Hoondi rates fluctuated between Koris 525 to Koris 576 per Rs 100.'
			)
		]
	},
	{
		years: [1918, 1942],
		value: Math.sqrt(2.4975 * MUNDRA),
		low: 1.75,
		high: 6.2,
		tier: 'E',
		source: 'gazetteer-kutch-1971',
		how: 'An estimate, 2.85 to the rupee: the middle (geometric mean) of 2.50 in 1917–18 and the market’s 3.26 of 1942–45 (derived). The rate “had never remained steady”: it was 1.75 at one time and 6.2 at others, in years the gazetteer doesn’t give.',
		cites: [
			read(
				'Report on the Administration of the Cutch State for 1917–18, p. 12. Bhuj: Cutch Darbari Press',
				ia('india.history.resource.108972'),
				'The exchange rates for Hundis fluctuated between 234½ and 265 Koris per 100 Rupees'
			),
			MUNDRA_ACCOUNTS('રૂા. ૨૨૫) વટાવ્યા તેની ઉપજી તે જમા'),
			KUTCH_1971(
				'There was a time when Rs. 100 were exchanged for 175 koris, while at other times Rs. 100 yielded 620 koris.'
			)
		]
	},
	{
		years: [1943, 1945],
		value: MUNDRA,
		low: 3,
		high: MUNDRA,
		tier: 'D',
		source: 'kutch-arya-samaj-1945',
		how: 'A society at Mundra in Kutch turned 225 rupees into 733 koris and 10½ dokda “at the market rate”: 3.26 to the rupee (derived, at 24 dokda to the kori). Its accounts run from 19 December 1942 to the end of 1945 and don’t date the exchange. They also book a gift of 30 rupees as 90 koris, 3 to the rupee.',
		cites: [
			MUNDRA_ACCOUNTS([
				'૭૩૩। ૪॥ શ્રી રૂ. ખાતે જમા છે. રૂા. ૨૨૫) વટાવ્યા તેની ઉપજી તે જમા',
				'૯૦)',
				'તરફથી રૂા. ૩૦)'
			]),
			MUNDRA_ACCOUNTS('બજાર ભાવે કોરીઓ કરી તેના', 10)
		]
	},
	{
		years: [1946, 1947],
		value: Math.sqrt(MUNDRA * 3),
		low: 3,
		high: MUNDRA,
		tier: 'E',
		source: 'gazetteer-kutch-1971',
		how: 'An estimate, 3.13 to the rupee: the middle (geometric mean) of the market’s 3.26 of 1942–45 and the 3 at which koris were withdrawn in 1949 (derived).',
		cites: [
			MUNDRA_ACCOUNTS('રૂા. ૨૨૫) વટાવ્યા તેની ઉપજી તે જમા'),
			KUTCH_1971('the exchange rate fixed by the Government was three koris for a rupee.')
		]
	},
	{
		years: [1948, 1948],
		value: 3,
		tier: 'D',
		source: 'gazetteer-kutch-1971',
		how: 'The rate at which India withdrew the kori in April 1949, 3 to the rupee, carried back to the year Kutch joined India. No market rate was found.',
		cites: [KUTCH_1971('the exchange rate fixed by the Government was three koris for a rupee.')]
	},
	{
		years: [1949, 1949],
		value: 3,
		tier: 'B',
		source: 'gazetteer-kutch-1971',
		how: 'India withdrew the kori from 26 April 1949 at a fixed 3 to the rupee: 16,762,230 koris were exchanged for 5,587,410 rupees.',
		cites: [
			KUTCH_1971([
				'demonetised kori currency after Independence with effect from 26th April, 1949',
				'Thus 16,762,230 koris were exchanged for Rs. 5,587,410 in 1949.'
			])
		]
	},
	...HUNDI_LATER.map(([year, low, high, report, quote]): Point => ({
		years: [year, year],
		value: (low + high) / 200,
		low: low / 100,
		high: high / 100,
		tier: 'D',
		source: 'cutch-administration-1909',
		how: `Bills of exchange on Bombay cost ${low} to ${high} koris per 100 rupees in the official year from April ${year}: ${round((low + high) / 200)} to the rupee at the middle of the range (derived), which is not an average.`,
		cites: [
			read(
				`Report on the Administration of the Cutch State for ${report}. Bhuj: Cutch Darbari Press`,
				ia(`india.history.resource.${year < 1915 ? 108971 : 108972}`),
				quote
			)
		]
	})),
	...HUNDI.map(([year, low, high, quote]): Point => ({
		years: [year, year],
		value: (low + high) / 200,
		low: low / 100,
		high: high / 100,
		tier: 'D',
		source: 'cutch-administration-1903',
		how: `Bills of exchange on Bombay cost ${low} to ${high} koris per 100 rupees in the official year from April ${year}: ${round((low + high) / 200)} to the rupee at the middle of the range (derived), which is not an average. The Imperial Gazetteer reckons a kori at 4 annas, four to the rupee, and calls the rates for bills “unusually high”.`,
		cites: [
			read(
				`Report on the Administration of the Cutch State for ${year}–${year + 1}. Bhuj: Cutch Darbari Press`,
				ia('india.history.resource.108970'),
				quote
			)
		]
	}))
];
const TRAVANCORE: Point[] = [
	{
		years: [1906, 1947],
		value: 28.5 / 28,
		tier: 'B',
		source: 'travancore-manual-1906',
		how: 'The state’s fixed rate: 28½ chuckrams to the British rupee and 28 to its own, so 1.018 to the Indian rupee (derived). Its administration reports of 1928–29, 1943–44 and 1946–47 still put the chuckram at 6.74 pies, the same rate.',
		cites: [
			read(
				'Nagam Aiya, V. (1906). The Travancore State Manual, vol. III. Trivandrum: Government Press, p. 540',
				ia('india.history.resource.117312'),
				[
					'The established rate of exchange is 28½ chs. per King’s Rupee.',
					'The Travancore Rupee which is no coin is commuted at 28 chs.'
				]
			),
			read(
				'Travancore Administration Report, 1928–29, § 7',
				ia('in.ernet.dli.2015.95280'),
				'the bronze chackram (6·74 pies) and the cash (0·42 pie)'
			),
			read(
				'Travancore Administration Report, 1943–44, “The Currency”',
				ia('in.ernet.dli.2015.105961'),
				'the copper chuckram (6·74 pies) and the cash (0·42 pie)'
			),
			read(
				'Travancore Administration Report, 1122 M.E. (1946–47), p. 5',
				ia('pli.kerala.rare.42602'),
				'the copper chuckram (6·74 pies) and the cash (0·42 pie)'
			)
		]
	},
	{
		years: [1948, 1949],
		value: 28.5 / 28,
		tier: 'C',
		source: 'travancore-manual-1906',
		how: 'The state’s fixed rate, 1.018 to the Indian rupee (derived), carried on from the report of 1946–47, the last one read.',
		cites: [
			read(
				'Travancore Administration Report, 1122 M.E. (1946–47), p. 5',
				ia('pli.kerala.rare.42602'),
				'the copper chuckram (6·74 pies) and the cash (0·42 pie)'
			)
		]
	}
];
const NOBACK_ITALY = (page: number, city: string, quote: string | string[]) =>
	read(
		`Noback, C. and Noback, F. (1858). Münz-, Maass- und Gewichtsbuch. Leipzig: Brockhaus, p. ${page}, “${city}”`,
		ia('10291470bsb'),
		quote
	);
const PARMA: Point[] = [
	{
		years: [1815, 1859],
		value: 1,
		tier: 'B',
		source: 'noback-1858-lire',
		how: 'Equal to the French franc: reckoned from 1815 in the French coinage and at its value. An older lira of Parma was rated at 20 centesimi in 1829.',
		cites: [
			NOBACK_ITALY(573, 'Parma', [
				'Seit 1809 und neuerdings seit 1815 wird hier gesetzmässig gerechnet',
				'in dem seit 1803 in Frankreich bestehenden Münzsystem und Zahlwerthe'
			])
		]
	}
];
const MODENA: Point[] = [
	{
		years: [1814, 1859],
		value: 1,
		tier: 'B',
		source: 'noback-1858-lire',
		how: 'Equal to the French franc, by the decree of 1807, which the restored duchy kept in the main. An older lira of Modena, worth about a third of it, was still used in common trade.',
		cites: [
			NOBACK_ITALY(489, 'Modena', [
				'Lire nuove di Modena',
				'Das Werthverhältniss dieser Lira ist also das des französischen Franken'
			])
		]
	}
];
const YUGOSLAV_KRONE: Point[] = [
	{
		years: [1920, 1922],
		value: 4,
		tier: 'B',
		source: 'hnb-money-croatia',
		how: 'The official rate from 1 January 1920: four to the dinar. The new notes carried both, 100 dinars overprinted 400 krone. The rate was disputed, as many in Croatia held the krone to be worth more, and New York paid about 116 krone to the dollar in 1920, where this makes 135. The rate of 1919 is New York’s.',
		cites: [
			book(
				'hnb-money-croatia',
				155,
				'the official exchange rate of the dinar against the krone as of 1 January 1920 was to be 1:4'
			)
		]
	}
];
export const FIUME_DECREE = read(
	'Italy, Regio decreto-legge 24 February 1924, no. 235, “Conversione monetaria di Fiume”, art. 2, Gazzetta Ufficiale no. 52, 1 March 1924, p. 1007',
	'https://www.gazzettaufficiale.it/eli/gu/1924/03/01/52/sg/pdf',
	'sono convertite in lire in ragione di L. 0,40 per ogni corona'
);
const KLINGER = (date: string, page: number, quote: string) =>
	read(
		`German consulate in Fiume, report of ${date}, in Klinger, W. (2011). Germania e Fiume: La questione fiumana nella diplomazia tedesca (1921–1924). Trieste: Deputazione di Storia Patria per la Venezia Giulia, p. ${page}`,
		ia('germania-e-fiume-la-questione-fiumana-ne'),
		quote
	);
const FIUME: Point[] = [
	{
		years: [1919, 1919],
		value: 1 / 0.21,
		low: 1 / 0.4,
		high: 1 / 0.21,
		tier: 'D',
		source: 'enwiki-fiume-krone',
		how: 'On the black market in November 1919, 21 centesimi: 4.76 to the lira (derived). The official value was 40 centesimi, or 2.5 to the lira. One month stands for the year.',
		cites: [
			wiki('Fiume krone', [
				'In November 1919, one Fiume krone was worth 3 Yugoslav krone or 40 Italian centesimi.',
				'On the black market however, one Fiume krone sold for 21 centesimi.'
			])
		]
	},
	{
		years: [1921, 1921],
		value: 100 / 12,
		tier: 'D',
		source: 'klinger-2011',
		how: 'The market’s price on 24 November 1921, by the German consul: 12 lire for 100 krone with the city’s stamp, 8.33 to the lira (derived). The city hoped for 30 to 40 from Italy. One day stands for the year.',
		cites: [KLINGER('24 November 1921', 140, 'attualmente si ha una quotazione di 12 Lire')]
	},
	{
		years: [1922, 1922],
		value: 100 / 26,
		tier: 'D',
		source: 'klinger-2011',
		how: 'The market’s price on 11 March 1922, by the German consul: about 26 lire for 100 krone with the city’s stamp, 3.85 to the lira (derived). It had risen with the hope of being bought in, and 10 lire were already paid on account. One day stands for the year.',
		cites: [KLINGER('11 March 1922', 164, 'ca. lit. 26 per 100 corone')]
	},
	{
		years: [1924, 1924],
		value: 2.5,
		tier: 'B',
		source: 'fiume-decree-1924',
		how: 'Italy bought the krone in at 40 centesimi from 3 March 1924, after annexing the city: 2.5 to the lira (derived). The price took in 12 centesimi already paid on account.',
		cites: [FIUME_DECREE]
	}
];

// ── R-024, second part: the yugolira, Ragusa's perpera, and two Indian states' rupees ─
export const WORLD_TODAY = read(
	'“Trieste”, The World Today, vol. 8, no. 10 (October 1952). London: Royal Institute of International Affairs, p. 432',
	ia('sim_world-today_1952-10_8_10'),
	'originally of similar value to the Italian lira but by October 1946 equal to twice its value'
);
const YUGOLIRA: Point[] = [
	{
		years: [1945, 1945],
		value: 1,
		tier: 'C',
		source: 'world-today-1952',
		how: 'Of similar value to the Italian lira when it came in, in October 1945.',
		cites: [WORLD_TODAY]
	},
	{
		years: [1947, 1949],
		value: 0.5,
		tier: 'B',
		source: 'world-today-1952',
		how: 'Worth two Italian lire, from October 1946 until it was withdrawn in July 1949: half a lira B to the Italian lira (derived).',
		cites: [
			WORLD_TODAY,
			book('bolzon-2014', 119, 'Il cambio era fissato a 1 Lira Triestina = 2 Lire italiane.')
		]
	}
];

/** Fine gold in the Venetian ducat, as the app has it (DUCAT_STANDARDS). */
const DUCAT_GOLD = 3.545 * 0.9947;
const PERPERA = book('zivkovic-1985', 36, 'perpera — yperperus = 12 groša (denara)');
/** Perperas to an ounce of gold, from the Ragusan dinars paid for a Venetian ducat. */
const ragusa = (
	from: Year,
	to: Year,
	dinars: number | [low: number, high: number],
	cite: Citation,
	extra = ''
): Point => {
	const [low, high] = typeof dinars === 'number' ? [dinars, dinars] : dinars;
	const mid = (low + high) / 2;
	const per = (n: number) => ((n / 12) * TROY_OUNCE) / DUCAT_GOLD;
	return {
		years: [from, to],
		value: per(mid),
		...(low === high ? {} : { low: per(low), high: per(high) }),
		tier: 'C',
		source: 'ragusa-ducat-rates',
		how: `The Venetian gold ducat cost ${low === high ? round(low) : `${round(low)} to ${round(high)}`} Ragusan dinars, 12 to the perpera: ${round(mid / 12, 3)} perperas to 3.526 g of gold (derived).${extra}`,
		cites: [cite, PERPERA]
	};
};
const Z14 = book('zivkovic-1985', 33, 'odnosu, što pokazuje priložena tablica');
const Z15 = book('zivkovic-1985', 33, 'kako se u to vrijeme kretao odnos dukata i denara');
const Z16 = book('zivkovic-1985', 33, 'kad se dobivalo od 40 do 46 denara za svaki dukat');
const V237 = book('vinaver-1959', 237, 'Vrednost cekina kretala se isprva ovako (u dinarima)');
const V238 = book('vinaver-1959', 238, 'Naglo su skočile zlatne monete');
const V239 = book('vinaver-1959', 239, 'u prvim godinama 18 veka. Oko 1701 bio je kurs ovaj');
const V241 = book(
	'vinaver-1959',
	241,
	'Cekin će dostići kurs od 188 (1730) a onda će se ustaliti na 182 (1740)'
);
const V242 = book('vinaver-1959', 242, '1738 je računat na 186, 1739 — 186, 1740 — 180—186');
const V481 = book('vinaver-1962', 481, 'Cekin se 1787 uzimao po ceni od 210 dinara a 1788 — 214');
const V481B = book('vinaver-1962', 481, 'cekin beležio kao da stoji 191-192 dinara');
const V482 = book('vinaver-1962', 482, '1790 — 224-227½, 1791 — 230-231');
const V483 = book('vinaver-1962', 483, 'Zlatni je cekin imao ovo kretanje');
const V485 = book('vinaver-1962', 485, 'Cekin je 1805 računat po 352-353 dinara, 1806 po 362-365');
const each = (cite: Citation, rows: [year: Year, dinars: number | [number, number]][]): Point[] =>
	rows.map(([year, dinars]) => ragusa(year, year, dinars, cite));
const RAGUSA: Point[] = [
	...each(Z14, [
		[1331, 24],
		[1332, 24],
		[1337, 24],
		[1357, 25],
		[1364, 27],
		[1378, 30],
		[1379, 29.5],
		[1380, [30, 31]],
		[1382, 32],
		[1387, 32],
		[1390, 30],
		[1395, 30]
	]),
	...each(Z15, [
		[1402, 33.5],
		[1404, 30],
		[1413, 36],
		[1419, 30],
		[1425, 30],
		[1442, 44],
		[1448, 35],
		[1450, 36],
		[1451, 36],
		[1452, 42],
		[1453, 36],
		[1470, 40 + 1 / 3],
		[1471, 39],
		[1473, 37.5],
		[1486, 39 + 2 / 3]
	]),
	...each(book('zivkovic-1985', 33, 'ad yperperi tres pro ducato'), [[1434, 36]]),
	...each(Z16, [
		[1537, 41],
		[1538, 40],
		[1539, 41],
		[1541, 40],
		[1552, [45, 46]],
		[1553, 42],
		[1555, 44],
		[1556, 44],
		[1557, 43.5],
		[1558, 44.5],
		[1559, 43],
		[1560, 43],
		[1561, [43, 44.2]],
		[1563, 44],
		[1564, 44],
		[1565, [43.5, 44]],
		[1566, 43.5],
		[1572, 42]
	]),
	ragusa(1670, 1671, 120, V237),
	ragusa(1672, 1673, 125, V237),
	ragusa(1676, 1676, 126, V237),
	ragusa(1677, 1678, 123, V237),
	...each(V237, [
		[1680, 120],
		[1681, 120],
		[1682, [118, 120]],
		[1683, [113, 120]],
		[1684, 118],
		[1685, [118, 120]],
		[1686, 120],
		[1687, 120],
		[1688, 120],
		[1689, 120]
	]),
	...each(V238, [
		[1690, [120, 132]],
		[1691, [130, 140]],
		[1692, [120, 140]],
		[1693, [125, 152]],
		[1694, [125, 150]],
		[1695, [130, 148]],
		[1696, [125, 130]],
		[1697, [140, 150]],
		[1698, [130, 152]],
		[1699, [130, 146]],
		[1700, [140, 149]]
	]),
	...each(V239, [
		[1701, 150],
		[1702, [150, 152]],
		[1703, [150, 158]],
		[1704, [150, 160]],
		[1705, [154, 156]],
		[1706, [156, 158]],
		[1707, 158],
		[1708, [158, 165]],
		[1709, [170, 174]],
		[1710, [174, 175]],
		[1712, 178],
		[1713, 178],
		[1714, 180],
		[1715, 180]
	]),
	ragusa(1730, 1730, 188, V241),
	...each(V242, [
		[1738, 186],
		[1739, 186],
		[1740, [180, 186]]
	]),
	ragusa(
		1741,
		1775,
		182,
		V241,
		' This was the official price; buyers paid more: in 1754 the government ordered the price down from 192, and 4 to 12 dinars more are recorded from 1766.'
	),
	...each(V481B, [
		[1776, [191, 192]],
		[1779, [191, 192]]
	]),
	ragusa(1783, 1783, 200, book('vinaver-1962', 481, 'Već 1783 računat je cekin po 200 dinara')),
	ragusa(1785, 1785, [208, 209], V481B),
	ragusa(1787, 1787, 210, V481),
	ragusa(1788, 1788, [212, 214], V481),
	...each(V482, [
		[1789, [220, 222]],
		[1790, [224, 227.5]]
	]),
	...each(V483, [
		[1791, [230, 231]],
		[1792, 232],
		[1793, [232, 242]],
		[1794, [248, 290]],
		[1795, [287, 290]],
		[1796, [280, 297]],
		[1797, [300, 302]],
		[1798, 300],
		[1799, 300],
		[1800, [304, 310]],
		[1801, 338],
		[1802, 340],
		[1803, [350, 352]],
		[1804, [342, 352]]
	]),
	...each(V485, [
		[1805, [352, 353]],
		[1806, [362, 365]],
		[1807, [360, 363]],
		[1808, 360]
	])
];

const BARODA_1923 = (quote: string | string[]) =>
	read(
		'Desai, G. H. and Clarke, A. B. (1923). Gazetteer of the Baroda State, vol. I. Bombay: Times Press, p. 360',
		ia('in.ernet.dli.2015.94277'),
		quote
	);
const BARODA: Point[] = [
	{
		years: [1844, 1882],
		value: round(16 / (13 + 11 / 12)),
		low: 1.12,
		high: 1.2,
		tier: 'D',
		source: 'gazetteer-baroda-1883',
		how: 'By its silver a Baroda rupee was worth 13 annas 11 pies of British money “nearly forty years ago”, so about 1844, and “its value has not much altered” by 1883: 1.15 to the British rupee of 16 annas (derived). The exchange moved about this, and the range is that of 1883.',
		cites: [
			read(
				'Gazetteer of the Bombay Presidency, vol. VII: Baroda (1883). Bombay: Government Central Press, p. 135 (read on the page image)',
				ia('bk1282'),
				'Each rupee was then intrinsically worth 13 annas 11 pies in British currency, and its value has not much altered.'
			)
		]
	},
	{
		years: [1883, 1883],
		value: 1.16,
		low: 1.12,
		high: 1.2,
		tier: 'C',
		source: 'gazetteer-baroda-1883',
		how: '112 to 120 Baroda rupees to 100 British: 1.16 at the middle of the range (derived), which is not an average.',
		cites: [
			read(
				'Gazetteer of the Bombay Presidency, vol. VII: Baroda (1883). Bombay: Government Central Press, p. 135',
				ia('bk1282'),
				'The exchange for 100 British rupees varies from 112 to 120'
			)
		]
	},
	{
		years: [1884, 1895],
		value: 1.165,
		low: 1.13,
		high: 1.2,
		tier: 'D',
		source: 'gazetteer-baroda-1923',
		how: 'The usual range before the plague and famine at the end of the century, 113 to 120 to 100 British rupees: 1.165 at the middle (derived). The source gives no years.',
		cites: [BARODA_1923('ordinarily ranged from 113 to 120 Babashahi coins for 100 British coins')]
	},
	{
		years: [1896, 1898],
		value: 1.165,
		low: 1.13,
		high: 1.2,
		tier: 'D',
		source: 'gazetteer-baroda-1923',
		how: 'Taken at the usual range before the plague and famine, 113 to 120 to 100 British rupees: 1.165 at the middle (derived). No figure was found for these years, when the coins may already have been falling.',
		cites: [BARODA_1923('ordinarily ranged from 113 to 120 Babashahi coins for 100 British coins')]
	},
	{
		years: [1899, 1899],
		value: 1.4,
		tier: 'D',
		source: 'gazetteer-baroda-1923',
		how: 'In the famine the market went above 140 Baroda rupees to 100 British, and once to 148: 140 is taken. It is a peak, not an average.',
		cites: [BARODA_1923('at the rate of 100 British rupees for every 130 Babashahi rupees')]
	},
	{
		years: [1900, 1901],
		value: 1.3,
		tier: 'B',
		source: 'gazetteer-baroda-1923',
		how: 'The fixed price at which the state’s treasuries called the coins in, from 13 August 1900 to 13 February 1901. In the famine just before, the market had gone above 140 to 100, and once to 148.',
		cites: [BARODA_1923('at the rate of 100 British rupees for every 130 Babashahi rupees')]
	}
];
const KASHMIR: Point[] = [
	{
		years: [1897, 1898],
		value: 100 / 59,
		low: 1.6,
		high: 100 / 59,
		tier: 'C',
		source: 'daily-excelsior-2024',
		how: 'Called in at 59 British rupees for 100, by an announcement of 1897: 1.69 to the British rupee (derived). The Imperial Gazetteer put the coin at 10 British annas, or 1.6. The smaller kham rupee, used in the Vale, went at 48 for 100.',
		cites: [
			read(
				'Khajuria, A., “Demonetisation of Jammu & Kashmir Currency: 1898”, Daily Excelsior, 1 December 2024',
				'https://www.dailyexcelsior.com/demonetisation-of-jammu-kashmir-currency-1898/',
				'100 chilkis = 59 British rupees'
			),
			read(
				'Imperial Gazetteer of India, Provincial Series: Kashmir and Jammu (1909). Calcutta: Superintendent of Government Printing, p. 75',
				ia('dli.pahar.1837'),
				[
					'the chilki rupee, value 10 British annas',
					'The British rupee is now the only rupee used in the State'
				]
			)
		]
	}
];

// ── Costa Rica's cacao peso ───────────────────────────────────────────────────
/** The index of Cartago's notaries: volume, printed page, image. The pages were read by eye (R-136, 2026-12-28). */
const CARTAGO = (volume: 1 | 2 | 3 | 4 | 5, page: number, quote: string | string[]) => {
	const item = `indicedelosproto0${volume}${volume === 4 ? 'arch' : 'cost'}`;
	const leaf = page + { 1: 3, 2: 3, 3: 3, 4: 7, 5: 3 }[volume];
	return read(
		`Archivos Nacionales, Índice de los protocolos de Cartago, vol. ${volume} (San José, 1909 on), p. ${page}`,
		`${ia(item)}/page/n${leaf}`,
		quote
	);
};
export const CHACON = (page: number | string, quote: string | string[]) =>
	read(
		`Chacón Hidalgo, M. (2008). “El cacao como moneda en Costa Rica en el siglo XVIII”. Diálogos, special number, p. ${page}`,
		'https://revistas.ucr.ac.cr/index.php/dialogos/article/view/31194',
		quote
	);
const cacao = (
	years: [Year, Year],
	value: number,
	how: string,
	cites: Citation[],
	p: { tier?: Tier; low?: number; high?: number } = {}
): Point => ({ years, value, tier: 'C', source: 'cartago-protocolos', how, cites, ...p });
const BAG = CARTAGO(
	2,
	164,
	'cacao de Matina de 1ª suerte de 20 millares el zurrón y al precio de 25 pesos'
);
/**
 * Pesos of cacao to the peso of silver, from contracts before Cartago's notaries that state both.
 * Two for one was the treasury's rate and was sometimes used by others, beside about 1.5 in private.
 */
const CACAO_PESO: Point[] = [
	cacao(
		[1699, 1699],
		1,
		'16 January 1699, a dowry: 80 bags (zurrones) of cacao at 25 pesos each, or failing them 2,000 pesos in silver, so equal (derived). One contract, ten years before cacao had to be accepted.',
		[
			CARTAGO(
				1,
				444,
				'80 zurrones de cacao, á $ 25-00 cada uno y en su defecto $ 2000-00 en plata corriente'
			)
		],
		{ tier: 'D' }
	),
	cacao(
		[1709, 1709],
		1,
		'4 March 1709, a debt of 242 pesos payable in pearls, silver or cacao, at 25 pesos the bag of 20,000 beans. That was the bag’s count in pesos of cacao, so equal (derived). It is four months before sellers of food had to accept cacao.',
		[BAG],
		{ tier: 'D' }
	),
	cacao(
		[1715, 1715],
		25 / 21,
		'21 February 1715, a debt to the treasury: payable in money, or in cacao at 21 pesos the bag of 20,000 beans. The bag was 25 pesos of cacao, so 1.19 (derived).',
		[
			CARTAGO(
				2,
				286,
				'que pagará en dinero ó en cacao á razón de 21 pesos el tercio de 20 millares'
			),
			BAG
		],
		{ tier: 'D' }
	),
	cacao(
		[1721, 1721],
		190 / 125,
		'29 April 1721: 125 pesos of silver or 190 of cacao, the valuation of an enslaved man, so 1.52 (derived).',
		[CARTAGO(2, 451, 'se obligan por 125 pesos de plata ó 190 pesos de cacao')]
	),
	cacao(
		[1722, 1722],
		Math.sqrt(1.4 * 1.875),
		'1722: 1.62, the geometric middle of two rates (derived). Spring, an estate: cacao trees at 10 reales of silver or 14 of cacao, so 1.4. October, a house: 800 pesos of silver, “or failing that” 1,500 of cacao over some eight months, so 1.875.',
		[
			CARTAGO(
				2,
				486,
				'á 10 reales de plata cada uno, 11718 pesos 6 reales plata y en cacao á 14 reales 16406 pesos cacao'
			),
			CARTAGO(2, 498, 'Precio: 800 pesos de plata y en su defecto 1500 pesos de cacao')
		],
		{ tier: 'D', low: 1.4, high: 1.875 }
	),
	cacao(
		[1723, 1723],
		200 / (8 * 12),
		'19 October 1723, land: 200 pesos in eight bags (tercios) of cacao, each reckoned at 12 pesos of silver, so 2.08 (derived).',
		[
			CARTAGO(
				2,
				520,
				'Precio: 200 pesos en 8 tercios de cacao, regulados á 12 pesos de plata cada uno'
			)
		]
	),
	cacao(
		[1725, 1726],
		2,
		'Two for one. June 1725: a deed gives the price of an enslaved boy as 150 pesos of silver or 300 of cacao. January 1726: 550 pesos in cacao, tallow, garlic and other goods, 275 in silver. Chacón gives two for one as the usual practice.',
		[
			CARTAGO(2, 549, 'en 150 pesos de plata ó 300 pesos de cacao'),
			CARTAGO(
				3,
				5,
				'Precio 550 pesos cacao, sebo, ajos y otros géneros que regulados en plata importan 275 pesos'
			),
			CHACON(
				739,
				'la relación de la moneda de plata con la de cacao era, en la práctica, de dos a uno'
			)
		]
	),
	cacao(
		[1732, 1732],
		400 / 240,
		'1 July 1732, a dowry: 400 pesos of cacao, “at the current price” 240 in silver, so 1.67 (derived). In April a debt of 498 pesos 2 reales of silver could be paid with 750 of cacao, so 1.51 (derived), if the 750 is for each of the two heirs, as the silver is.',
		[
			CARTAGO(3, 114, '400 pesos de cacao que al precio corriente valen en plata 240 pesos'),
			CARTAGO(3, 113, 'pagará, no habiendo dinero, con 750 pesos de cacao')
		],
		{ low: 750 / 498.25, high: 400 / 240 }
	),
	cacao(
		[1735, 1735],
		400 / 320,
		'10 October 1735: 400 pesos of cacao or 320 of silver, the price of an enslaved woman, so 1.25 (derived). One sale, below the rates before and after.',
		[CARTAGO(3, 195, 'Precio 400 pesos de cacao, ó 320 de reales de plata')],
		{ tier: 'D' }
	),
	cacao(
		[1750, 1750],
		500 / 300,
		'May 1750: 300 pesos of silver or 500 of cacao, the price an enslaved man was to pay for his own freedom, so 1.67 (derived). It is stated in the act of 1751 that freed him.',
		[
			CARTAGO(
				4,
				20,
				'los 300 pesos plata de su precio o 500 pesos de cacao para obtener la libertad'
			)
		]
	),
	cacao(
		[1755, 1755],
		(864 + 5 / 8) / (576 + 3.5 / 8),
		'10 July 1755, a couple’s property: 576 pesos 3½ reales of silver are 864 pesos 5 reales of cacao, so 1.5 (derived).',
		[CARTAGO(4, 53, '576 pesos 3½ reales plata, que valen 864 pesos 5 reales cacao')]
	),
	cacao(
		[1758, 1758],
		2,
		'3 June 1758, a debt on a sugar estate: 100 pesos of cacao for 50 of silver, so 2 (derived).',
		[
			CARTAGO(
				4,
				72,
				'por la suma de 484 pesos 2 reales de cacao, con obligación de reconocer 100 pesos por 50 pesos de plata'
			)
		]
	),
	cacao(
		[1765, 1765],
		703 / 450,
		'5 June 1765, a loan: 450 pesos of silver, to be repaid with 28 bags of cacao of 25 pesos each and 3 pesos more, so 1.56 (derived). The treasury counted two for one: its receipt of 24 October 1764 is for 100 pesos of silver or 200 of cacao.',
		[
			CARTAGO(
				4,
				124,
				'por 28 zurrones de cacao de 25 pesos cada uno, más 3 pesos de la misma especie, que es lo que corresponde por 450 pesos plata'
			),
			CARTAGO(4, 66, 'por 100 pesos plata, ó 200 pesos cacao, importe de su deuda')
		],
		{ low: 703 / 450, high: 2 }
	),
	cacao(
		[1766, 1766],
		1.5,
		'April 1766, church endowments: 1,200 pesos of cacao or 800 of silver, and 1,725 or 1,150, so 1.5 (derived).',
		[CARTAGO(4, 134, ['1200 pesos cacao (ú ochocientos plata)', '1725 pesos cacao (1150 plata)'])]
	),
	cacao(
		[1768, 1768],
		1.5,
		'16 August 1768: a copper pan sold for 100 pesos of silver or 150 of cacao, so 1.5 (derived). An endowment of the same year counts 8 reales of cacao as 4 of silver for papal bulls, two for one.',
		[
			CARTAGO(4, 157, [
				'en 100 pesos plata o 150 pesos cacao',
				'8 reales cacao o 4 plata para bulas'
			])
		],
		{ low: 1.5, high: 2 }
	),
	cacao(
		[1770, 1770],
		1.5,
		'Late 1770, the fee for a mass: 3 pesos of cacao “correspond to” 2 of silver, so 1.5 (derived).',
		[CARTAGO(4, 187, 'tres pesos cacao que es lo que corresponde a 2 de plata')]
	),
	cacao(
		[1775, 1775],
		1.5,
		'22 September 1775, a debt paid: 150 pesos of cacao “correspond to” 100 of silver, so 1.5 (derived).',
		[CARTAGO(4, 231, '150 pesos de cacao, que corresponden a los 100 pesos de plata')]
	),
	cacao(
		[1776, 1776],
		250 / 150,
		'26 April 1776, a house: 250 pesos of cacao, paid as 150 of silver at 15 pesos the bag, so 1.67 (derived).',
		[
			CARTAGO(
				4,
				260,
				'Precio: 250 pesos de cacao que en 150 de plata, a razón de 15 pesos cada tercio de cacao'
			)
		]
	),
	cacao(
		[1780, 1780],
		1.5,
		'Early 1780, the price of an enslaved child: 100 pesos of silver, “that is” 150 of cacao, so 1.5 (derived).',
		[CARTAGO(4, 347, 'cien pesos plata, o sean ciento cincuenta pesos cacao')]
	),
	cacao(
		[1781, 1781],
		25 / 16,
		'19 January 1781, a debt paid: 16 pesos of silver for each bag of 25 pesos of cacao, “its lawful value today”, so 1.56 (derived).',
		[
			CARTAGO(
				4,
				331,
				'a 16 pesos cada tercio de cacao de 25 pesos, que es su legítimo valor en el día'
			)
		]
	),
	cacao(
		[1782, 1782],
		1.5,
		'January and November 1782: 380 pesos of silver are 570 of cacao, and 118 pesos 6½ reales are 178 pesos 2 reales, so 1.5 (derived).',
		[
			CARTAGO(4, 383, '380 pesos plata que en especie de cacao importan 570 pesos'),
			CARTAGO(4, 407, '118 pesos 6 ½ reales plata, equivalente a 178 pesos 2 reales de cacao')
		]
	),
	cacao(
		[1784, 1784],
		1.5,
		'10 May 1784: an enslaved man of advanced age, valued at 50 pesos of cacao in an estate, paid 33 pesos 3 reales of silver for his freedom, so 1.5 (derived). The treasury counted two for one, as a royal order of 5 April 1783 says.',
		[
			CARTAGO(
				4,
				444,
				'fué apreciado en 50 pesos de cacao, los que ha exhibido en 33 pesos 3 reales plata, su equivalente'
			),
			CHACON(
				740,
				'determinando que cada peso de esta especie equivaliese à medio de plata efectiva'
			)
		],
		{ low: 1.5, high: 2 }
	),
	cacao(
		[1788, 1788],
		1.5,
		'1 February 1788, a church endowment: 600 pesos of cacao or 400 of silver, so 1.5 (derived).',
		[CARTAGO(5, 52, '$ 600 cacao o $ 400 plata')]
	),
	cacao(
		[1797, 1797],
		1.5,
		'3 October 1797, a house: 125 pesos of cacao, equivalent to 83 pesos 3½ reales of silver, so 1.5 (derived).',
		[CARTAGO(5, 190, 'Precio: 125 pesos cacao, equivalentes a 83 pesos 3½ reales de plata')]
	),
	cacao(
		[1798, 1807],
		1.5,
		'No deed of these years was read. The rate is carried across: it is 1.5 in every deed found from 1782 to 1817, those of 1797 and 1808 included.',
		[
			CARTAGO(5, 190, 'Precio: 125 pesos cacao, equivalentes a 83 pesos 3½ reales de plata'),
			CARTAGO(5, 335, 'Esta suma equivale a 100 pesos cacao')
		],
		{ tier: 'D' }
	),
	cacao(
		[1808, 1808],
		1.5,
		'April 1808: 66 pesos 5½ reales of silver paid for 100 pesos of cacao, an old endowment, so 1.5 (derived). By now cacao was little used in payment, and this is the rate for settling old debts.',
		[CARTAGO(5, 335, ['Precio 66 pesos 5½ reales plata', 'Esta suma equivale a 100 pesos cacao'])]
	),
	cacao(
		[1809, 1810],
		1.5,
		'No deed of these years was read. The rate is carried across: it is 1.5 in every deed found from 1782 to 1817, those of 1808 and 1811 included.',
		[
			CARTAGO(5, 335, 'Esta suma equivale a 100 pesos cacao'),
			CARTAGO(
				5,
				415,
				'225 pesos cacao que a razón de 16 pesos 5½ reales de plata el tercio hacen 150 pesos 1½ reales'
			)
		],
		{ tier: 'D' }
	),
	cacao(
		[1811, 1812],
		1.5,
		'October 1811 and October 1812, old endowments: 16 pesos 5½ reales of silver to the bag of 25 pesos, and 133 pesos 2½ reales for 200 pesos of cacao, so 1.5 (derived). It is the rate for settling old debts.',
		[
			CARTAGO(
				5,
				415,
				'225 pesos cacao que a razón de 16 pesos 5½ reales de plata el tercio hacen 150 pesos 1½ reales'
			),
			CARTAGO(5, 435, '133 pesos 2½ reales, igual a 200 pesos cacao')
		]
	),
	cacao(
		[1813, 1816],
		1.5,
		'No deed of these years was read. The rate is carried across: it is 1.5 in every deed found from 1782 to 1817, those of 1812 and 1817 included.',
		[
			CARTAGO(5, 435, '133 pesos 2½ reales, igual a 200 pesos cacao'),
			CARTAGO(5, 493, 'Los 200 pesos cacao iguales a 133 pesos 2½ reales de plata')
		],
		{ tier: 'D' }
	),
	cacao(
		[1817, 1817],
		1.5,
		'11 November 1817, an old endowment: 200 pesos of cacao “equal to” 133 pesos 2½ reales of silver, so 1.5 (derived). It is the rate for settling old debts.',
		[CARTAGO(5, 493, 'Los 200 pesos cacao iguales a 133 pesos 2½ reales de plata')]
	)
];

/** The Danish mark's points before Allen and Unger's series, which begins in 1541. */
export const DANISH_MARK_BEFORE_1541 = points('X-DKM', DANISH);

export const MISSING_SERIES: AncientSeries[] = [
	// 15 years part the mithqal's figures of 1822, 1837 and 1852, a rise the source describes step by step.
	{ id: 'X-MAM', hub: 'XAG', reach: 15, anchors: points('X-MAM', MITHQAL) },
	// Eight years part the falus's figures of 1862 and 1870, and nine those of 1884 and 1893.
	{ id: 'X-MAF', hub: 'XAG', reach: 16, anchors: points('X-MAF', FALUS) },
	{ id: 'X-LRL', hub: 'USD', reach: 0, anchors: points('X-LRL', LIBERIA) },
	{ id: 'X-ZAT', hub: 'GBP', reach: 2, anchors: points('X-ZAT', TRANSVAAL) },
	{ id: 'X-AOZ', hub: 'X-PTR', reach: 0, anchors: points('X-AOZ', NZIMBU) },
	{ id: 'X-CHZ', hub: 'XAG', reach: 0, anchors: points('X-CHZ', ZURICH) },
	{ id: 'X-XGH', hub: 'XAG', reach: 0, anchors: points('X-XGH', DANG) },
	{ id: 'X-XIK', hub: 'XAG', reach: 0, anchors: points('X-XIK', ILKHANID as Point[]) },
	{ id: 'X-CNQ', hub: 'X-CNW', reach: 0, anchors: points('X-CNQ', SICHUAN) },
	{ id: 'X-RSM', hub: 'XAG', reach: 0, anchors: points('X-RSM', SERBIAN) },
	{ id: 'X-LYM', hub: 'GBP', reach: 0, anchors: points('X-LYM', TRIPOLITANIA) },
	{ id: 'X-CDK', hub: 'USD', reach: 0, anchors: points('X-CDK', KATANGA) },
	{ id: 'X-INB', hub: 'INR', reach: 0, anchors: points('X-INB', KORI) },
	{ id: 'X-INL', hub: 'INR', reach: 0, anchors: points('X-INL', TRAVANCORE) },
	{ id: 'X-ITA', hub: 'X-FRR', reach: 0, anchors: points('X-ITA', PARMA) },
	{ id: 'X-ITC', hub: 'X-FRR', reach: 0, anchors: points('X-ITC', MODENA) },
	{ id: 'X-YUK', hub: 'X-YUA', reach: 0, anchors: points('X-YUK', YUGOSLAV_KRONE) },
	{ id: 'X-ITJ', hub: 'ITL', reach: 0, anchors: points('X-ITJ', FIUME) },
	{ id: 'X-YUL', hub: 'ITL', reach: 2, anchors: points('X-YUL', YUGOLIRA) },
	// 20 years part the rates of 1337 and 1357, and 17 those of 1453 and 1470.
	{ id: 'X-XRP', hub: 'XAU', reach: 20, anchors: points('X-XRP', RAGUSA) },
	{ id: 'X-INS', hub: 'INR', reach: 0, anchors: points('X-INS', BARODA) },
	{ id: 'X-INJ', hub: 'INR', reach: 0, anchors: points('X-INJ', KASHMIR) },
	// 15 years part the contracts of 1735 and 1750.
	{ id: 'X-CRM', hub: 'X-XSD', reach: 15, anchors: points('X-CRM', CACAO_PESO) }
];
export const MISSING_CITES = CITES;
