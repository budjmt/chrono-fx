/**
 * The money of Ukraine and of the anti-Bolshevik governments, 1918–1920 (R-096): the Ukrainian
 * karbovanets, the North Russian, South Russian and Primorye roubles, and the Transcaucasian and
 * Georgian ones. Each is an economy of its own without prices, as the Siberian rouble is
 * (siberia.ts), so it converts in its own years only. Yearly figures are means of the dated ones
 * (derived). Evidence and what was searched: docs/research/investigations/R-096-russia-1917-1924/.
 *
 * Left out on purpose: the karbovanets of 1920, whose only figure is a nominal official one (5 to
 * the Polish mark). The notes of Chita and of the Far Eastern Republic are in
 * far-east-roubles.ts.
 */
import type { Tier } from '../../../src/lib/domain/types.js';
import { citeText, doc, read, type Citation } from '../cite.js';
import type { AncientSeries } from './ancient.js';

const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;

/** Fine gold in the Russian rouble of 1897, and in a troy ounce. */
const GOLD_ROUBLE_G = 0.774234;
const OZ_G = 31.1034768;

// ── Ukraine ───────────────────────────────────────────────────────────────────
const MARKS_1918 = read(
	'Гай-Нижник П. П. Теоретичні засади фінансової системи Української держави у 1917–1919 рр. Український історичний журнал, 1998, № 4, p. 10',
	'https://nasu-periodicals.org.ua/index.php/uhj/article/download/22048/20819/40775',
	'2 австро-угорські крони дорівнювали 1 українському карбованцю, а 1 1/3 німецької марки — одному карбованцю'
);
const BLACK_MARKET_1919 = doc('hai-nyzhnyk-2013', [
	'В січні 1919 р. на чорному ринку за золотий рубль платилося 15 крб.',
	'такий рубль коштував вже 60 крб.',
	'ціна золотого рубля зросла до 120 крб.'
]);
const VIENNA_1919 = doc('hai-nyzhnyk-2013', 'в українській валюті – 10–12 карбованцям');
const POLISH_1920 = doc(
	'hai-nyzhnyk-2013',
	'тимчасово польські марки мали обіг за курсом 1 марка = 5 крб.'
);
export const KAMIANETS_1919 = read(
	'Дмитрієнко М. Ф., Лисенко О. Є. Національна валюта України (1918–1919 рр.). Український історичний журнал, 1994, № 6, p. 40',
	'https://nasu-periodicals.org.ua/index.php/uhj/article/download/21419/20317/39766',
	'з 30 гривень до 240 гривень за 1 золотий рубль'
);

/** An anchored series: only those can be rated E. Karbovantsi to the troy ounce of gold. */
export const UKRAINE_1919: AncientSeries = {
	id: 'X-UAN',
	hub: 'XAU',
	reach: 0,
	anchors: [
		{
			year: 1919,
			span: 0,
			value: mean([15, 60, 120]) * (OZ_G / GOLD_ROUBLE_G),
			low: 15 * (OZ_G / GOLD_ROUBLE_G),
			high: 120 * (OZ_G / GOLD_ROUBLE_G),
			tier: 'E',
			source: 'hai-nyzhnyk-2013',
			note: `65 karbovantsi to the gold rouble of 0.774234 g: the mean (derived) of the black market’s 15 in January, 60 in July and 120 in November. The exchange at Kamianets shows the same rise. Other reports put the karbovanets much higher: 10 to 12 to the dollar in Odesa in autumn. No figure is given for 1920: the only one known, 5 karbovantsi to the Polish mark in May, was the government’s own. ${[BLACK_MARKET_1919, KAMIANETS_1919, VIENNA_1919, POLISH_1920].map(citeText).join(' ')}`
		}
	]
};

// ── North Russia ──────────────────────────────────────────────────────────────
const frus = (volume: string, slug: string, doc: number, page: number, quote: string) =>
	read(
		`Papers Relating to the Foreign Relations of the United States, ${volume}, document ${doc}, p. ${page}`,
		`https://history.state.gov/historicaldocuments/${slug}/d${doc}`,
		quote
	);
const frus1918 = (d: number, page: number, quote: string) =>
	frus('1918, Russia, vol. III', 'frus1918Russiav03', d, page, quote);
const frus1920 = (d: number, page: number, quote: string) =>
	frus('1920, vol. III', 'frus1920v03', d, page, quote);
export const NORTH_FORTY = frus1918(
	112,
	90,
	'issues national credit notes of northern Russia secured by foreign exchange at the rate of forty rubles for one pound sterling'
);
export const NORTH_OLD = frus1918(
	122,
	98,
	'40 new rubles are the fixed equivalent of one pound; the same quantity of the new rubles are declared for the present to be worth 48 old rubles'
);
export const NORTH_KOPECKS = frus1918(
	111,
	89,
	'The state issue office changes credit notes for pounds sterling without restriction of amount at forty rubles to one pound sterling'
);
const NORTH_WITHDRAWN = doc('hansard-1919-11-19', [
	'changed for English money at the rate of 6d. for each rouble',
	'before the facilities were withdrawn on 1st November'
]);

// ── South Russia ──────────────────────────────────────────────────────────────
/** The 1921 edition, as Google scanned it. The Internet Archive's two copies are a later, altered text. */
export const bechhofer = (page: string, quote: string) =>
	read(
		`Bechhofer, C. E. (1921). In Denikin’s Russia and the Caucasus, 1919–1920. London: Collins, p. ${page}`,
		'https://abkhazworld.com/aw/Pdf/In_Denikin_s_Russia_and_the_Caucasus_1919-1920_Carl_Bechhofer.pdf',
		quote
	);
const CAUCASUS_1919 = doc(
	'hansard-1919-08-18',
	'the rouble rate in the bazaar was between 350 and 450 roubles to the pound sterling'
);
const SAME_VALUE = bechhofer('23', 'to be accepted as legal tender and as equivalent in value');
const CHRISTMAS_1919 = bechhofer('26', '120,000 Don roubles, equivalent then to about £120');
const SOUTH_1920 = [
	bechhofer('163', 'six thousand roubles for an English pound note'),
	frus1920(691, 596, 'Pound sterling could be exchanged for 5,000 roubles'),
	frus1920(
		698,
		602,
		'15,000 roubles must now be paid for one pound sterling when a month ago rate was only 6,000 roubles'
	),
	frus1920(710, 614, 'the pound sterling now being worth 100,000 rubles')
];

/** Roubles to the pound: the retreat, 29 April, early May, 3 June, 31 August 1920. */
const SOUTH_POINTS = [6000, 5000, 6000, 15_000, 100_000];

/** An anchored series, not yearly points, so that 1920 can carry its range. */
export const SOUTH_RUSSIA: AncientSeries = {
	id: 'X-RUV',
	hub: 'GBP',
	reach: 0,
	anchors: [
		{
			year: 1919,
			span: 0,
			value: mean([400, 1000]),
			low: 350,
			high: 1000,
			tier: 'E',
			source: 'bechhofer-1921',
			note: `About 700 South Russian roubles to the pound: the mean of 350–450 in the Caucasus in August, where the British treated these and the Transcaucasian notes as equal, and 1,000 at Batum at Christmas (derived). Two dates, no mean of the year. ${[CAUCASUS_1919, SAME_VALUE, CHRISTMAS_1919].map(citeText).join(' ')}`
		},
		{
			year: 1920,
			span: 0,
			value: mean(SOUTH_POINTS),
			low: 5000,
			high: 100_000,
			tier: 'E',
			source: 'frus-1920-russia',
			note: `The pound rose twentyfold in these notes within the year, from 5,000 or 6,000 roubles in spring to 15,000 on 3 June and 100,000 on 31 August. The figure, 26,400, is the mean of five quotations (derived) and fits no one month. None was found after August. ${SOUTH_1920.map(citeText).join(' ')}`
		}
	]
};

// ── The Russian Far East ──────────────────────────────────────────────────────
export const PRIMORYE_1920 = read(
	'Погребецкий, М. И. (1924). Денежное обращение и денежные знаки Дальнего Востока за период войны и революции (1914–1924). Харбин, p. 125',
	'https://archive.org/details/denezhnoeobraschenieidenezhnyeznakidaln24',
	'Средний курс за август был равен 84 руб. 22 коп., а за первые 9 дней сентября курс упал до 173 руб.'
);
/** New roubles to the yen: 25–30 June, July, August (p. 128), 1–9 September 1920 (p. 125). */
const PRIMORYE_POINTS = [19.12, 36.7, 84.22, 173];

// ── Georgia ───────────────────────────────────────────────────────────────────
const GEORGIA_1920 = read(
	'The Statesman’s Year-Book 1921. London: Macmillan, p. 916',
	'https://commons.wikimedia.org/wiki/File:Statesman%27s_Year-Book_1921.djvu?page=968',
	'The Georgian rouble steadily fell in value throughout 1920, and now stands at about 1,100-1,200 to the pound sterling'
);

interface Point {
	id: string;
	to: string;
	year: number;
	/** Units of the currency for one of `to`. */
	ratio: number;
	source: string;
	tier: Tier;
	note: string;
}

export const CIVIL_WAR_FX: Point[] = [
	{
		id: 'X-UAN',
		to: 'X-DEP',
		year: 1918,
		ratio: 3 / 4,
		source: 'hai-nyzhnyk-1998',
		tier: 'C',
		note: `1⅓ German marks to the karbovanets, the rate Ukraine agreed with Germany and Austria-Hungary in April 1918 for their payments. A fixed rate, not the market’s. ${citeText(MARKS_1918)}`
	},
	...[1918, 1919].map((year): Point => ({
		id: 'X-RUN',
		to: 'GBP',
		year,
		ratio: 40,
		source: 'frus-1918-russia',
		tier: 'B',
		note: `Fixed at 40 roubles to the pound, against sterling held in London. ${year === 1918 ? 'The notes came out late in the year.' : 'Notes were changed for sterling until 1 November 1919; no rate is known after that.'} ${citeText(NORTH_FORTY)}${year === 1919 ? ` ${citeText(NORTH_WITHDRAWN)}` : ''}`
	})),
	{
		id: 'X-RUP',
		to: 'JPY',
		year: 1920,
		ratio: mean(PRIMORYE_POINTS),
		source: 'pogrebetsky-1924',
		tier: 'D',
		note: `New roubles for one yen on Vladivostok’s market: the mean (derived) of 19.12 for 25 to 30 June, 36.70 in July, 84.22 in August and 173 for 1 to 9 September 1920 (Pogrebetsky, pp. 125 and 128). The official rate, about 9.50, was not the market’s. On 17 September the yen stood at 350; in December a minister reckoned 1,500. ${citeText(PRIMORYE_1920)}`
	},
	{
		id: 'X-XTR',
		to: 'GBP',
		year: 1919,
		ratio: 400,
		source: 'hansard-1919',
		tier: 'D',
		note: `The bazaar’s rate for the rouble in the Caucasus in August 1919, 350 to 450 to the pound; 400 is its middle (derived). One month, not the year’s average. ${citeText(CAUCASUS_1919)}`
	},
	{
		id: 'X-GEA',
		to: 'GBP',
		year: 1920,
		ratio: 1150,
		source: 'statesmans-1921',
		tier: 'D',
		note: `About 1,100 to 1,200 to the pound after a year’s steady fall; 1,150 is the middle (derived), and nearer the year’s end than its average. ${citeText(GEORGIA_1920)}`
	}
];

const CITES: Citation[] = [
	MARKS_1918,
	BLACK_MARKET_1919,
	VIENNA_1919,
	POLISH_1920,
	KAMIANETS_1919,
	NORTH_FORTY,
	NORTH_KOPECKS,
	NORTH_OLD,
	NORTH_WITHDRAWN,
	CAUCASUS_1919,
	SAME_VALUE,
	CHRISTMAS_1919,
	...SOUTH_1920,
	PRIMORYE_1920,
	GEORGIA_1920
];
export const CIVIL_WAR_CITES = CITES.map((cite, i) => ({ label: `Civil-war rouble ${i}`, cite }));
