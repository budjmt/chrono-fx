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
import { book, citeText, doc, read, type Citation } from '../cite.js';
import type { AncientSeries } from './ancient.js';
import { pogrebetsky } from './far-east-roubles.js';
import { run, type CuratedRates } from './older-inflations.js';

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
const POLISH_1920 = doc('hai-nyzhnyk-2013', [
	'іноземні грошові знаки могли купуватися та продаватися в Держбанку та в його відділах за цінами й на умовах, визначених міністром фінансів',
	'тимчасово польські марки мали обіг за курсом 1 марка = 5 крб.'
]);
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
			note: `65 karbovantsi to the gold rouble of 0.774234 g: the mean (derived) of the black market’s 15 in January, 60 in July and 120 in November. The exchange at Kamianets shows the same rise. Other reports put the karbovanets much higher: 10 to 12 to the dollar in Odesa in autumn. ${[BLACK_MARKET_1919, KAMIANETS_1919, VIENNA_1919].map(citeText).join(' ')}`
		},
		{
			year: 1920,
			span: 0,
			value: 5,
			hub: 'X-PLM',
			tier: 'E',
			source: 'hai-nyzhnyk-2013',
			note: `5 karbovantsi to the Polish mark in May, and the mark’s average for the year (derived). It was the rate of the Ukrainian People’s Republic’s own government, whose State Bank dealt in Polish notes. No market rate was found for 1920, and the karbovanets may have been worth much less. ${citeText(POLISH_1920)}`
		}
	]
};

// ── North Russia ──────────────────────────────────────────────────────────────
const frus = (volume: string, slug: string, doc: number, page: number, quote: string | string[]) =>
	read(
		`Papers Relating to the Foreign Relations of the United States, ${volume}, document ${doc}, p. ${page}`,
		`https://history.state.gov/historicaldocuments/${slug}/d${doc}`,
		quote
	);
const frus1918 = (d: number, page: number, quote: string | string[]) =>
	frus('1918, Russia, vol. III', 'frus1918Russiav03', d, page, quote);
const frus1920 = (d: number, page: number, quote: string) =>
	frus('1920, vol. III', 'frus1920v03', d, page, quote);
export const NORTH_FORTY = frus1918(
	112,
	90,
	'issues national credit notes of northern Russia secured by foreign exchange at the rate of forty rubles for one pound sterling'
);
export const NORTH_NOTES = frus1918(111, 89, [
	'Kopek denominations of new note will bear on front, “Northern Russia, having equal currency with small change silver money.” On back, “Forgery of this note is punishable by law.”',
	'The state issue office changes credit notes for pounds sterling without restriction of amount at forty rubles to one pound sterling.',
	'Notes resemble Imperial issue. Phrase, “Throughout the Empire,” in second paragraph above, is being stamped out locally together with initial surmounted by imperial crown which occurs in design, through inadvertence it is said.'
]);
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
export const NORTH_WITHDRAWN = doc('hansard-1919-11-19', [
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
const PRIMORYE_YEAR = pogrebetsky('120', [
	'один рубль золотом по среднему рыночному курсу в 1920 году был равен',
	'с 6-го июня по 1-е ноября — 430 р. буферными'
]);
const PRIMORYE_AUTUMN = pogrebetsky('90', [
	'9-го сентября иена стоила 200 рублей',
	'последняя цифра является тем приблизительным уровнем, на котором рубль держится в течении всего октября',
	'Средний курс частного рынка за ноябрь составлял 1938 рублей, за декабрь—1760 рублей.'
]);
/**
 * New roubles to the yen on the private market. 9 September to 8 October by the day (p. 90, read on the
 * page image: the OCR text misreads some); 1–9 September is a mean of nine days (p. 125), and from 8
 * October the rate stayed at about 1,800 to the month's end.
 */
const SEPTEMBER = [
	...Array<number>(9).fill(173),
	...[235, 320, 290, 300, 405, 450, 420, 350, 360, 370, 360, 350, 332, 360, 400]
];
const OCTOBER = [460, 625, 900, 1100, 1325, 1500, ...Array<number>(24).fill(1800)];
/** June (25–30 only), July, August (p. 128), September, October, November and December (p. 90). */
const PRIMORYE_MONTHS = [19.12, 36.7, 84.22, mean(SEPTEMBER), mean(OCTOBER), 1938, 1760];

export const PRIMORYE: AncientSeries = {
	id: 'X-RUP',
	hub: 'XAU',
	reach: 0,
	anchors: [
		{
			year: 1920,
			span: 0,
			value: 430 * (OZ_G / GOLD_ROUBLE_G),
			low: 19.12 * (OZ_G / GOLD_ROUBLE_G),
			high: 1938 * (OZ_G / GOLD_ROUBLE_G),
			tier: 'D',
			source: 'pogrebetsky-1924',
			note: `430 new roubles to the gold rouble of 0.774234 g: the credit office’s average of the market from 6 June to 1 November 1920, the notes’ life as the government’s money. The notes fell steeply, so it fits no one month: from 19 to the yen at the end of June to about 1,800 in October, and 1,938 in November, after the government had gone over to silver. The monthly means from June to October average about 410 to the yen (derived), and the author takes the yen as equal to the gold rouble. The official rate, 9.70 to the yen until 23 September, was not the market’s. ${[PRIMORYE_YEAR, PRIMORYE_1920, PRIMORYE_AUTUMN].map(citeText).join(' ')}`
		}
	]
};

export const PRIMORYE_MONTHLY: CuratedRates = {
	currency: 'X-RUP',
	source: 'pogrebetsky-1924',
	hub: 'JPY',
	values: run(1920, 6, PRIMORYE_MONTHS),
	tier: 'D',
	note: 'Vladivostok’s private market, in roubles to the yen: 25 to 30 June only; the author’s means for July, August, November and December; and the means of his dated prices for September and October (derived). Taken to the dollar at the yen’s rate for the year.'
};

// ── Georgia ───────────────────────────────────────────────────────────────────
const GEORGIA_1920 = read(
	'The Statesman’s Year-Book 1921. London: Macmillan, p. 916',
	'https://commons.wikimedia.org/wiki/File:Statesman%27s_Year-Book_1921.djvu?page=968',
	'The Georgian rouble steadily fell in value throughout 1920, and now stands at about 1,100-1,200 to the pound sterling'
);

/** A traveller’s figure, of the winter of 1921–22. */
const GEORGIA_1921 = book(
	'buxton-1926',
	38,
	'800,000 roubles to the pound sterling (in December, 1921), but it rapidly went from bad to worse during the winter'
);
/** Dated, with a range: only an anchored series can be rated E. */
export const GEORGIA_COLLAPSE: AncientSeries = {
	id: 'X-GEA',
	hub: 'GBP',
	reach: 0,
	anchors: [
		{
			year: 1921,
			span: 0,
			value: 800_000,
			low: 1150,
			high: 800_000,
			tier: 'E',
			source: 'buxton-1926',
			note: `December’s rate, not the year’s average: a pound had cost about 1,150 roubles at the end of 1920, so earlier in the year the rouble was worth far more than this. ${citeText(GEORGIA_1921)}`
		}
	]
};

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
	PRIMORYE_YEAR,
	PRIMORYE_AUTUMN,
	GEORGIA_1920,
	GEORGIA_1921
];
export const CIVIL_WAR_CITES = CITES.map((cite, i) => ({ label: `Civil-war rouble ${i}`, cite }));
