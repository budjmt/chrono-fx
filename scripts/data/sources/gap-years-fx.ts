/**
 * Years that no exchange-rate database covers, 1914–45, from the printed tables and studies of the time
 * (R-014; docs/research/m0-data-sources.md, 2026-12-24). Read on the page images. All per US dollar.
 */
import { book, read, citeText, type Citation } from '../cite.js';
import { type CuratedRates, run } from './older-inflations.js';
import type { CurrencyId, Tier } from '../../../src/lib/domain/types.js';

const mean = (xs: readonly number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
export type Range = readonly [low: number, high: number];
/** Units per dollar from each month's lowest and highest US cents a unit: the mean of the months' midpoints. */
export const fromRanges = (months: readonly Range[]) =>
	mean(months.map(([low, high]) => 100 / ((low + high) / 2)));

/**
 * Cable transfers in New York, US dollars per 100 kronen, lowest and highest each month: Federal Reserve
 * Bulletin, August 1919, p. 811 (July, the first month quoted after the war); November 1919, p. 1103
 * (August–October); January 1920, p. 111 (November, December); April 1920, p. 437; July 1920, p. 763;
 * October 1920 (its last text page, with July–September); January 1921, p. 130 (October–December).
 */
const PRAGUE_1919: Range[] = [
	[5.5, 5.75],
	[3.65, 5.5],
	[2.85, 4],
	[2.35, 3.85],
	[1.5, 2.4],
	[1.7, 2.1]
];
const PRAGUE_1920: Range[] = [
	[1.1, 1.75],
	[0.9, 1.05],
	[1.05, 1.5],
	[1.35, 1.71],
	[1.58, 2.81],
	[2.17, 2.5],
	[2.01, 2.38],
	[1.6, 2.02],
	[1.17, 1.9],
	[1.13, 1.36],
	[1, 1.33],
	[1.13, 1.25]
];
const MIDPOINTS =
	'halfway between the lowest and highest New York rates for cable transfers, as no average was published.';
export const HALF_1919 = `The average of July to December, the first months New York quoted it: each month is ${MIDPOINTS}`;
const ALL_1920 = `The average of the twelve months: each is ${MIDPOINTS}`;

/**
 * Riga and Kaunas on New York, by month: League of Nations, Memorandum on Currency and Central Banks
 * 1913–1925, vol. 1, table I, p. 116. Latvian roubles to October 1922, then lats; litas from November 1923.
 */
const ROUBLES_1922 = [241.79, 234.42, 258.14, 258.76, 258.55, 258.25, 260, 259.75, 244.75, 260];
const LATS_1922 = [5.18, 5.16];
const LATS_1923 = [5.11, 5.14, 5.13, 5.14, 5.15, 5.15, 5.15, 5.15, 5.15, 5.14, 5.16, 5.17];
const LITAS_1923 = [10.05, 10.04];
const LITAS_1924 = [
	10.05, 10.06, 10.04, 10.03, 10.05, 10.1, 10.12, 10.11, 10.1, 10.09, 10.07, 10.12
];
const LON = 'League of Nations’ table of monthly rates on New York (p. 116)';

/**
 * Bolivianos to the pound, measured on a chart (gráfico 2.1, p. 82) that prints no figures. It is a drawing, not a
 * scan, so the bars' heights are exact: 111.73 points for 18. Checks: 15.16 for 1922, where the text has 15.24, and
 * within 1% of the rates the app has for 1911–13. The bar for 1917 is exactly 1916's again, 13.3, outside the bank's
 * range for that year, so 1917 is taken from BOLIVIA_1917.
 */
const BAR_POINTS: Record<number, number> = {
	1914: 88.225,
	1915: 93.327,
	1916: 82.414,
	1918: 70.212,
	1919: 77.257
};
const BOLIVIANOS_PER_POINT = 18 / 111.73;
/** The Banco de la Nación's highest and lowest rates on London in 1917, pence to the boliviano, 90 days (R-136). */
const BOLIVIA_1917: Range = [19, 22];
const BOLIVIA_HANDBOOK = read(
	'Schurz, W. L. (1921). Bolivia: A Commercial and Industrial Handbook. Special Agents Series 208. Washington: Government Printing Office, p. 248',
	'https://archive.org/details/boliviacommercia00unitrich',
	'By the end of 1917 it was at 22d.'
);
const BOLIVIA = book('bcb-historia-monetaria-t2', 82, 'Con base en datos de Pacheco (2005)');

/**
 * Zurich's monthly average rates (demand): Swiss francs per 100 kronen of Austria-Hungary and per 100 marks, 1918, and
 * francs per dollar, 1918–20. Statistisches Jahrbuch der Schweiz 1918, p. 110; 1919, p. 146; 1920, p. 136.
 */
const ZURICH_KRONE_1918 = [
	54.45, 54.75, 54.51, 52.92, 49.46, 43.01, 39.98, 38.84, 36.9, 43.74, 34.49, 29.99
];
const ZURICH_MARK_DEC_1918 = 57.91;
const ZURICH_DOLLAR_1918 = [
	...[4 + 44 / 100 + 11 / 1600, 4.46 + 7 / 800, 4.39 + 1 / 1600, 4.23 + 7 / 1600],
	...[4.08 + 3 / 1600, 3.94 + 5 / 1600, 3.945, 4.08 + 1 / 800],
	...[4.43 + 1 / 400, 4.86, 4.94 + 1 / 400, 4.84 + 9 / 1600]
];
const ZURICH_DOLLAR_1919 = [
	...[4.85, 4.86 + 7 / 800, 4.89 + 3 / 400, 4.94 + 5 / 800, 5.02 + 7 / 800, 5.3 + 5 / 800],
	...[5.54, 5.62 + 5 / 800, 5.585, 5.575, 5.5 + 5 / 1600, 5.38 + 5 / 1600]
];
const ZURICH_DOLLAR_1920 = [
	...[5.56 + 7 / 1600, 6.03 + 11 / 1600, 5.9 + 5 / 800, 5.55 + 13 / 1600],
	...[5.64 + 1 / 1600, 5.48 + 15 / 1600, 5.64 + 3 / 1600, 5.99 + 3 / 800],
	...[6.13 + 7 / 800, 6.27 + 5 / 800, 6.42 + 11 / 1600, 6.48 + 13 / 1600]
];
/** The Hungarian korona in Zurich, centimes each, the month's average: Jankovich (1925), p. 115. */
const ZURICH_KORONA_1919 = [
	29.93, 25.46, 22.46, 18.56, 21.23, 17.9, 16.08, 11.63, 8.24, 5.95, 4.35, 3.2
];
const ZURICH_KORONA_1920 = [2.33, 2.3, 2.39, 2.57, 2.73, 3.19, 3.47, 2.86, 2.21, 1.68, 1.31, 1.24];
/** Austria's krone in Zurich, 1919, francs per 100: Statistisches Jahrbuch der Schweiz 1919, p. 146. */
const ZURICH_KRONE_1919 = [
	29.68, 25.22, 22.26, 18, 20.56, 17.44, 15.37, 11.71, 8.56, 5.7, 4.38, 3.1
];
/** The same for 1920, p. 136. */
const ZURICH_KRONE_1920 = [2.23, 1.95, 2.44, 2.58, 2.91, 3.77, 3.61, 2.83, 2.66, 2.16, 1.82, 1.65];
/** Units per dollar each month: francs per dollar over francs per 100 units. */
const monthsViaZurich = (dollar: readonly number[], per100: readonly number[]) =>
	dollar.map((d, i) => (100 * d) / per100[i]!);
/** The mean of those months. */
const viaZurich = (dollar: readonly number[], per100: readonly number[]) =>
	mean(monthsViaZurich(dollar, per100));

const THROUGH_ZURICH =
	'The month’s average in Zurich, taken to the dollar at the dollar’s average there (derived).';
/** Months of 1919 and 1920, when the year's average says little about any one day (R-014, 2026-12-24). */
export const AT_1919_RATES: CuratedRates[] = [
	{
		// Austria's own krone dates from March, when the old monarchy's notes were stamped.
		currency: 'X-AHK',
		source: 'ch-stj-1918-20',
		values: run(1919, 1, monthsViaZurich(ZURICH_DOLLAR_1919, ZURICH_KRONE_1919).slice(0, 2)),
		tier: 'C',
		note: THROUGH_ZURICH
	},
	{
		currency: 'X-ATK',
		source: 'ch-stj-1918-20',
		values: run(1919, 3, [
			...monthsViaZurich(ZURICH_DOLLAR_1919, ZURICH_KRONE_1919).slice(2),
			...monthsViaZurich(ZURICH_DOLLAR_1920, ZURICH_KRONE_1920)
		]),
		tier: 'C',
		note: THROUGH_ZURICH
	}
];
export const HU_1919_RATES: CuratedRates[] = [
	{
		currency: 'X-HUK',
		source: 'ch-stj-1918-20',
		values: run(1919, 1, [
			...monthsViaZurich(ZURICH_DOLLAR_1919, ZURICH_KORONA_1919),
			...monthsViaZurich(ZURICH_DOLLAR_1920, ZURICH_KORONA_1920)
		]),
		tier: 'C',
		note: THROUGH_ZURICH
	}
];

/**
 * Estonian marks to the pound on the free market, 1919–20, gathered “from many sides” by a writer in Eesti Majandus,
 * no. 1, January 1921, p. 2 (January 1920 is printed 400–450, February 375–340). Most trade was private: the
 * exchange reopened in May 1920. Over the pound's monthly average in New York (Federal Reserve, table 173, p. 681).
 */
const TALLINN_POUND_1919_20 = [
	...[60, 70, 75, 80, 100, 120, 150, 200, 300, 320, 350, 370],
	...[425, 357.5, 370, 450, 520, 780, 800, 900, 1000, 1200, 1300, 1350]
];
const NEW_YORK_POUND_1919_20 = [
	...[4.7658, 4.76486, 4.7147, 4.6617, 4.6676, 4.6211, 4.4287, 4.272, 4.179, 4.184, 4.0982, 3.8123],
	...[
		3.67793, 3.381, 3.7258, 3.931, 3.8477, 3.94975, 3.8647, 3.6219, 3.51025, 3.4751, 3.437239,
		3.49235
	]
];
const TALLINN_1919_20 = TALLINN_POUND_1919_20.map((marks, i) => marks / NEW_YORK_POUND_1919_20[i]!);
/**
 * The dollar in Tallinn, buyers' rates, monthly averages. 1921 is printed only as an index, the year's average being
 * 100 (Eesti Statistika 1922, no. 3–4, table 6, p. 97). It runs on to April 1922, so the four months printed in marks
 * as well (no. 9–11, table 13, p. 32) give its scale: 351.8 to 352 marks.
 */
const TALLINN_INDEX_1921 = [
	103.1, 85.5, 83.8, 90.9, 85.2, 93.8, 108.8, 112.2, 108.2, 110.8, 110.2, 106.2
];
const TALLINN_INDEX_1922 = [102, 97.2, 96.9, 95.5];
const TALLINN_1922 = [359, 342, 341, 336, 329, 329, 338, 338, 341, 342, 341, 341];
const TALLINN_1921_SCALE = mean(TALLINN_INDEX_1922.map((x, i) => TALLINN_1922[i]! / x));
const TALLINN_1921 = TALLINN_INDEX_1921.map((x) => x * TALLINN_1921_SCALE);
/** 1923 and 1924: the League, p. 116 of the memorandum cited below. */
const TALLINN_1923_24 = [
	...[341, 338, 338, 338, 339, 343, 345, 346, 346, 347, 349, 370],
	...[387, 380, 379, 379, 381, 384, 412, 429, 413, 384, 373, 372]
];
const FREE_POUND =
	'The free market’s rough rate for the pound in the month, as put together in January 1921, and the pound’s average in New York (derived).';
/** Estonia by month, 1919–24 (R-014, 2026-12-25). */
export const EE_1919_RATES: CuratedRates[] = [
	{
		currency: 'X-EEM',
		source: 'eesti-majandus-1921',
		values: run(1919, 1, TALLINN_1919_20.slice(0, 3)),
		tier: 'D',
		note: `${FREE_POUND} There was no trade with Britain until April, so this is only an estimate.`
	},
	{
		currency: 'X-EEM',
		source: 'eesti-majandus-1921',
		values: run(1919, 4, TALLINN_1919_20.slice(3)),
		tier: 'D',
		note: FREE_POUND
	},
	{
		currency: 'X-EEM',
		source: 'ee-statistika-1922',
		values: run(1921, 1, TALLINN_1921),
		tier: 'C',
		note: 'The month’s average buying rate in Tallinn, printed as an index (1921 = 100) and put in marks by the months of 1922 printed both ways (derived).'
	},
	{
		currency: 'X-EEM',
		source: 'ee-statistika-1922',
		values: run(1922, 1, TALLINN_1922),
		tier: 'B',
		note: 'The month’s average buying rate in Tallinn.'
	},
	{
		currency: 'X-EEM',
		source: 'lon-memorandum-1926',
		values: run(1923, 1, TALLINN_1923_24),
		tier: 'B',
		note: 'The month’s average buying rate in Tallinn.'
	}
];
const ESTONIAN_YEAR =
	'The dollar’s average in Tallinn, from Estonia’s statistical office (1928, p. 84).';

const swiss = (year: 1918 | 1919 | 1920, page: number) =>
	book(`ch-stj-${year}`, page, `Monatsdurchschnitt ${year}`);
const KORONA_SOURCE = book(
	'jankovich-1925',
	122,
	'zürichi kurzus szerint megállapított átlagok, a magyar statisztikai hivatal számításai alapján'
);
const LITAS_PAR = book(
	'lon-course-1946',
	123,
	'equivalent to the gold franc and to ten U.S. cents respectively'
);

/**
 * Latvian roubles to the pound in Riga, monthly averages, measured on a chart that prints no figures: Karnups, p. 26.
 * It is a drawing, not a scan, so the line's points are exact. It has 45 points for 53 months, so 1920 and 1921
 * lack a month or two each.
 */
const RIGA_POUND: Record<number, number[]> = {
	1920: [249, 288, 292, 276, 261, 307, 555, 564, 556, 555, 753],
	1921: [781, 957, 1487, 1876, 1858, 1535, 1376, 1387, 1168, 1014]
};
const RIGA_CHART = book(
	'karnups-lv-1920-40',
	26,
	'exchange rate of British pound sterling in rubles at the Riga Stock Exchange'
);

/**
 * Oslo's table of the world's monies as a percentage of their gold parity, “after the rate of exchange”, the dollar being
 * 100: Statistisk årbok for Norge 1923, p. 274 (1920–23), 1924, p. 285 (1924), 1926–27, p. 236 (1925). Parities in gold
 * kroner: the dollar 3.7315, the króna 1. The dollar's price is their ratio.
 */
const oslo = (parity: number, percent: number) => 3.7315 / ((parity * percent) / 100);

/** The yearly average gold value of 100 krónur, from the bank's selling rates (Tölfræðihandbók 1984, table XIII-18, p. 186). */
const ICELAND_GOLD: [year: number, percent: number][] = [
	[1922, 64.65],
	[1923, 58.12],
	[1924, 53],
	[1925, 71.41]
];
const ICELAND_BOOK = read(
	'Hagstofa Íslands (1984). Tölfræðihandbók 1984. Hagskýrslur Íslands II. Reykjavík, table XIII-18, p. 186',
	'https://timarit.is/page/6644986',
	'Meðalgullgildi, 100 ísl. kr./yearly average gold value of kr. 100'
);
const ICELAND_1930 = read(
	'Iceland 1930, “Money, Weights, and Measures”',
	'https://digi.econbiz.de/viewer/fulltext/1830571079/111/',
	'About the middle of June 1922, when foreign currencies began to be officially quoted'
);

/**
 * Iceland 1921 (R-169): the central bank's historians' estimate, in Statistics Iceland's historical database. In the
 * same table the pound is 24.54 and the Danish krone 1.15, which come to 6.38 and 6.55 to the dollar through the app's
 * rates for them (derived). Its 1920 is left out: 7.32, 25.90 and 1.03, which come to 7.32, 7.10 and 6.48.
 * Prices printed in Reykjavík from August to December 1921 bear it out (ICELAND_PAPERS); none was found before July.
 */
const ICELAND_1921 = 6.4503;
const ICELAND_TABLE = read(
	'Statistics Iceland, Skráð sölugengi erlends gjaldeyris, gullgildi og raungengi íslenskrar krónu 1914–2020 (SOG18006), after Jóhannes Nordal and Ólafur Tómasson, Frá floti til flots, pp. 227–229',
	'https://px.hagstofa.is/pxis/pxweb/is/Sogulegar/Sogulegar__sogul_peningamal/SOG18006.px',
	'Opinber skráning íslensku krónunnar í erlendri mynt hófst 13. júní 1922. Fyrir þann tíma er gengi hennar reiknað út frá gullgildi.'
);
/** What foreign money cost in Reykjavík, read on the page images on timarit.is on 2026-12-28. */
const ICELAND_PAPERS: { label: string; cite: Citation }[] = [
	{
		label: 'ISJ 1921, the pound in Reykjavík in August',
		cite: read(
			'Morgunblaðið, 14 August 1921, p. 1, “Bankarnir og útgerðin”',
			'https://timarit.is/page/1206774',
			['fengið hér í Reykjavík 26 krónur fyrir hvert sterlingspund', '23 kr. 65 aur.']
		)
	},
	{
		label: 'ISJ 1921, the pound in Reykjavík in summer and November',
		cite: read(
			'Morgunblaðið, 12 November 1921, p. 2, “Gengismálið”',
			'https://timarit.is/page/1207029',
			[
				'Nú er sölugengi pundsins hlutfallslega 25—26 kr. og 24. kr.',
				'ca. 15—20% undirgengi á ísl. krónu (miðað við danska)'
			]
		)
	},
	{
		label: 'ISJ 1921, the pound in Reykjavík in December',
		cite: read(
			'Morgunblaðið, 13 December 1921, p. 1, “Gengismálið”',
			'https://timarit.is/page/1207112',
			'sterlingspundið selt hér nú á 26—27 krónur'
		)
	},
	{
		label: 'ISJ 1921, the finance minister on the pound’s price',
		cite: read(
			'Lögrétta, 23 February 1922, p. 3',
			'https://timarit.is/page/2279215',
			'Sterlingspundið hefir verið selt hjer á 26—28 kr.'
		)
	}
];
const ICELAND_OUTSIDE_BANKS = read(
	'Thorsteinsson, T. (1928). Island under og efter Verdenskrigen. Copenhagen: Gad, pp. 41–42',
	'https://archive.org/details/EconomicSocialHi0004Carn_x1l2',
	[
		'en stor Del af Valutahandelen kom derfor til at foregaa udenom Bankerne til højere Priser i islandske Kroner',
		'I Slutningen af Aaret 1921 var £-Kursen i Reykjavik saaledes 26 à 27 Kr., medens den var Kr. 20,90 i danske Kroner'
	]
);

export interface GapYearRate {
	id: CurrencyId;
	year: number;
	/** Units per US dollar. */
	value: number;
	source: string;
	tier: Tier;
	note: string;
}

const FED = 'Federal Reserve, Banking and Monetary Statistics [1914–1941] (1943), table 173';
const NORGES = 'Norges Bank’s average for the year.';

const ICELAND: GapYearRate[] = ICELAND_GOLD.map(([year, percent]) => ({
	id: 'ISJ',
	year,
	value: oslo(1, percent),
	source: 'hagstofa-1984',
	tier: year === 1922 ? 'D' : 'C',
	note: `Worked out from Statistics Iceland’s average gold value of 100 krónur in the year, ${percent.toFixed(2)}, at the bank’s selling rates (derived).${
		year === 1922
			? ' Official quotations began in mid-June, at 6.03 to the dollar, so the average may cover only the months after it. The year ended at 5.75.'
			: ''
	}`
}));

export const GAP_YEARS_FX: GapYearRate[] = [
	{
		id: 'ISJ',
		year: 1921,
		value: ICELAND_1921,
		source: 'hagstofa-sog18006',
		tier: 'D',
		note: `A later estimate for the year, in Statistics Iceland’s historical series: 1.15 krónur to the Danish krone. Nothing was quoted officially before June 1922, so it was worked out from the króna’s gold value; how that was found isn’t said. The banks sold Danish kroner at par, which would make 5.69 to the dollar, but as few as they could, and much trade went past them at higher prices. Newspapers bear the estimate out for the later months: the pound cost 26 krónur in Reykjavík in mid-August, against 23.65 Danish kroner in Copenhagen, and 26 to 27 in mid-December, against 21.92, which comes to about 7.2 and 6.4 to the dollar (derived). No such price was found for the first half of the year. ${citeText(ICELAND_TABLE)}`
	},
	{
		id: 'X-AHK',
		year: 1918,
		value: viaZurich(ZURICH_DOLLAR_1918, ZURICH_KRONE_1918),
		source: 'ch-stj-1918-20',
		tier: 'C',
		note: 'Through Zurich, as New York quoted no rate: the mean of the twelve months, each the franc’s price of a dollar over its price of 100 kronen (derived).'
	},
	{
		id: 'X-HUK',
		year: 1919,
		value: viaZurich(ZURICH_DOLLAR_1919, ZURICH_KORONA_1919),
		source: 'ch-stj-1918-20',
		tier: 'D',
		note: 'Through Zurich, as New York quoted no rate: the mean of the twelve months, each the franc’s price of a dollar over the korona’s price in francs (derived; Jankovich, 1925, p. 115). A dollar went from 16 korona in January to 168 in December. Until the summer the notes were still largely the old monarchy’s.'
	},
	{
		id: 'X-HUK',
		year: 1920,
		value: viaZurich(ZURICH_DOLLAR_1920, ZURICH_KORONA_1920),
		source: 'ch-stj-1918-20',
		tier: 'D',
		note: 'Through Zurich, as New York quoted no rate: the mean of the twelve months, each the franc’s price of a dollar over the korona’s price in francs (derived; Jankovich, 1925, p. 115).'
	},
	{
		id: 'X-EEM',
		year: 1918,
		value: (100 * ZURICH_DOLLAR_1918[11]!) / ZURICH_MARK_DEC_1918,
		source: 'ch-stj-1918-20',
		tier: 'D',
		note: 'December only, when the first notes appeared, and nominal: the Estonian mark was fixed at one German mark, taken to the dollar at the mark’s average in Zurich that month (derived). The parity lapsed in 1919.'
	},
	{
		id: 'X-EEM',
		year: 1919,
		value: mean(TALLINN_1919_20.slice(0, 12)),
		source: 'eesti-majandus-1921',
		tier: 'D',
		note: 'The mean of the twelve months, each the free market’s rough rate for the pound and the pound’s in New York (derived). It fits no one day: a dollar went from 13 marks in January to 97 in December. The official rate was well below: 230 to the pound at the year’s end, not 370. Choose a month for a closer figure.'
	},
	{
		// In place of 190.8, from Norway's table of gold values: 2.2% of par, perhaps for part of the year.
		id: 'X-EEM',
		year: 1920,
		value: mean(TALLINN_1919_20.slice(12)),
		source: 'eesti-majandus-1921',
		tier: 'D',
		note: 'The mean of the twelve months, each the free market’s rough rate for the pound and the pound’s in New York (derived). A dollar went from 99 marks in March to 387 in December. Choose a month for a closer figure.'
	},
	{
		id: 'X-EEM',
		year: 1921,
		value: mean(TALLINN_1921),
		source: 'ee-statistika-1922',
		tier: 'C',
		note: 'The mean of the twelve months in Tallinn, printed as an index and put in marks by the months of 1922 printed both ways (derived). The statistical office later printed 361, which doesn’t fit its own months or its rate for the pound.'
	},
	...(
		[
			[1922, 340],
			[1923, 345],
			[1924, 389],
			[1925, 372],
			[1926, 372],
			[1927, 372]
		] as const
	).map(([year, value]) => ({
		id: 'X-EEM',
		year,
		value,
		source: 'ee-statistika-1928',
		tier: 'B' as Tier,
		note: ESTONIAN_YEAR
	})),
	...ICELAND,
	{
		id: 'X-LTS',
		year: 1922,
		value: 10,
		source: 'lon-course-1946',
		tier: 'C',
		note: 'Its parity, for October to December, its first months: ten US cents, and the notes could be exchanged for gold or foreign money from the start (p. 123). No quotation was found.'
	},
	{
		id: 'X-CSO',
		year: 1919,
		value: fromRanges(PRAGUE_1919),
		source: 'frb-1919-21',
		tier: 'C',
		note: `${HALF_1919} The koruna fell to a third of its value in those months.`
	},
	{
		id: 'X-CSO',
		year: 1920,
		value: fromRanges(PRAGUE_1920),
		source: 'frb-1919-21',
		tier: 'C',
		note: ALL_1920
	},
	{
		id: 'X-ATK',
		year: 1919,
		value: viaZurich(ZURICH_DOLLAR_1919, ZURICH_KRONE_1919),
		source: 'ch-stj-1918-20',
		tier: 'D',
		note: 'The mean of the twelve months in Zurich, taken to the dollar (derived). It fits no one day: a dollar went from 16 kronen in January to 174 in December, and passed the year’s average in September. Choose a month for a closer figure.'
	},
	{
		// In place of Clio Infra's 516 (FX_EXCLUDE).
		id: 'X-ATK',
		year: 1920,
		value: viaZurich(ZURICH_DOLLAR_1920, ZURICH_KRONE_1920),
		source: 'ch-stj-1918-20',
		tier: 'D',
		note: 'The mean of the twelve months in Zurich, taken to the dollar (derived). A dollar went from 146 kronen in June to 393 in December. Choose a month for a closer figure.'
	},
	{
		id: 'X-ATK',
		year: 1925,
		value: 1e4 / 0.140612,
		source: 'fed-bms-1914-1941',
		tier: 'C',
		note: `${FED}, p. 663: the schilling’s 14.0612 US cents, at 10,000 kronen to the schilling (derived). Until 12 March New York quoted the krone itself, at 0.0014 cents.`
	},
	{
		id: 'X-ATC',
		year: 1925,
		value: 100 / 14.0612,
		source: 'fed-bms-1914-1941',
		tier: 'B',
		note: `${FED}, p. 663: 14.0612 US cents, the average from 13 March, when New York began to quote the schilling.`
	},
	{
		id: 'X-CSO',
		year: 1939,
		value: 100 / 3.4252,
		source: 'fed-bms-1914-1941',
		tier: 'B',
		note: `${FED}, p. 668: 3.4252 US cents, the average to 14 March, the day before Germany occupied Prague.`
	},
	{
		id: 'X-YUA',
		year: 1941,
		value: 100 / 2.2397,
		source: 'fed-bms-1914-1941',
		tier: 'C',
		note: `${FED}, p. 682: 2.2397 US cents, from quotations through 28 January only. Germany invaded in April.`
	},
	{
		id: 'X-LVU',
		year: 1922,
		value: mean(ROUBLES_1922),
		source: 'lon-memorandum-1926',
		tier: 'B',
		note: `The average of January to October, from the ${LON}. The lats followed, at 50 roubles.`
	},
	{
		id: 'X-LVT',
		year: 1922,
		value: mean(LATS_1922),
		source: 'lon-memorandum-1926',
		tier: 'B',
		note: `The average of November and December, the lats’s first months, from the ${LON}.`
	},
	{
		id: 'X-LVT',
		year: 1923,
		value: mean(LATS_1923),
		source: 'lon-memorandum-1926',
		tier: 'B',
		note: `The average of the twelve months, from the ${LON}.`
	},
	{
		id: 'X-LTS',
		year: 1923,
		value: mean(LITAS_1923),
		source: 'lon-memorandum-1926',
		tier: 'C',
		note: `The average of November and December, the only months in the ${LON}.`
	},
	{
		id: 'X-LTS',
		year: 1924,
		value: mean(LITAS_1924),
		source: 'lon-memorandum-1926',
		tier: 'B',
		note: `The average of the twelve months, from the ${LON}.`
	},
	// 1940 as New York quoted them, in place of Clio Infra's 5.52, 4.92 and 3.88, which have them gaining
	// 3–8% in a year they were quoted no higher than in December 1939 (R-014).
	...(
		[
			['X-LTS', 16.69, 'January to September'],
			['X-LVT', 18.52, 'January to September'],
			['X-EER', 23.98, 'January to June']
		] as const
	).map(([id, cents, months]) => ({
		id,
		year: 1940,
		value: 100 / cents,
		source: 'lon-fx-1942-44',
		tier: 'B' as Tier,
		note: `New York’s average for ${months}, ${cents} US cents (League of Nations, 1942/44, p. 207). It wasn’t quoted there after that.`
	})),
	// 1941, January to March, all three alike. No market rate is known. The rouble itself stays without a rate:
	// its 5.30 was nominal. But by it these three come within 2% of New York's last quotations of them.
	...(
		[
			['X-LTS', 5.3 / 0.9, '0.90 rouble to the litas', '5.99'],
			['X-LVT', 5.3, 'one rouble to the lats', '5.40'],
			['X-EER', 5.3 * 0.8, '1.25 roubles to the kroon', '4.17']
		] as const
	).map(([id, value, rate, last]) => ({
		id,
		year: 1941,
		value,
		source: 'lon-fx-1942-44',
		tier: 'D' as Tier,
		note: `Official and nominal, for the months until it was abolished that spring: ${rate}, at 5.30 roubles to the dollar (derived). It was close to New York’s last average, ${last} in 1940, but nobody could freely exchange at it, and prices had risen markedly.`
	})),
	{
		id: 'NOK',
		year: 1914,
		value: 3.8,
		source: 'norges-bank-fx',
		tier: 'B',
		note: `${NORGES} Oslo quoted the dollar only from September 1914.`
	},
	{
		id: 'NOK',
		year: 1945,
		value: 4.76,
		source: 'norges-bank-fx',
		tier: 'B',
		note: `${NORGES} It joins the 4.40 kept through the occupation to the 4.96 set after the liberation in May.`
	},
	{
		id: 'ITL',
		year: 1944,
		value: 100,
		source: 'lon-fx-1942-44',
		tier: 'C',
		note: 'The Allies’ military rate, 100 lire to the dollar, set in July 1943 (p. 201). It held where they governed, in the south and centre.'
	},
	{
		id: 'X-GRC',
		year: 1944,
		value: 150,
		source: 'lon-fx-1942-44',
		tier: 'C',
		note: 'The official rate from November 1944, when this drachma began: 150 to the dollar, 600 to the pound (p. 201).'
	}
];

const BOLIVIA_CROSS = Object.entries(BAR_POINTS).map(([y, points]) => ({
	id: 'BOL',
	to: 'GBP',
	year: Number(y),
	ratio: points * BOLIVIANOS_PER_POINT,
	source: 'bcb-historia-monetaria',
	tier: 'C' as Tier,
	note: `Measured on a chart that prints no figures: ${(points * BOLIVIANOS_PER_POINT).toFixed(1)} bolivianos to the pound, and the pound’s rate to the dollar. ${citeText(BOLIVIA)}`
}));

/** Rates to another currency, applied to that one's dollar rate. */
export const GAP_YEARS_CROSS = [
	...BOLIVIA_CROSS,
	{
		id: 'BOL',
		to: 'GBP',
		year: 1917,
		ratio: 240 / mean(BOLIVIA_1917),
		source: 'schurz-1921',
		tier: 'C' as Tier,
		note: `From 19 to 22 pence to the boliviano in the year; the middle, 20½ pence, is 11.7 bolivianos to the pound (derived), and the pound’s rate to the dollar. ${citeText(BOLIVIA_HANDBOOK)}`
	},
	...Object.entries(RIGA_POUND).map(([y, months]) => ({
		id: 'X-LVU',
		to: 'GBP',
		year: Number(y),
		ratio: mean(months),
		source: 'karnups-lv',
		tier: 'D' as Tier,
		note: `Measured on a chart of monthly rates that prints no figures: about ${Math.round(mean(months))} roubles to the pound in Riga, and the pound’s rate to the dollar. A month or two may be missing. ${citeText(RIGA_CHART)}`
	})),
	...[1942, 1943, 1944].map((year) => ({
		id: 'X-ROE',
		to: 'CHF',
		year,
		ratio: 44.57,
		source: 'seemhn',
		tier: 'D' as Tier,
		note: 'Bucharest quoted no dollar from December 1941 to April 1945. This is its official rate for the Swiss franc with the premium, 44.57 lei (table RO 3_A), and the Swiss franc’s to the dollar (derived).'
	}))
];

export const GAP_YEARS_FX_CITES: { label: string; cite: Citation }[] = [
	{ label: 'ISJ 1921', cite: ICELAND_TABLE },
	{ label: 'ISJ 1921, outside the banks', cite: ICELAND_OUTSIDE_BANKS },
	...ICELAND_PAPERS,
	{ label: 'ISJ 1922–25', cite: ICELAND_BOOK },
	{ label: 'ISJ official quotations from June 1922', cite: ICELAND_1930 },
	{ label: 'X-AHK 1918, X-EEM 1918 dollar in Zurich', cite: swiss(1918, 110) },
	{ label: 'X-HUK, X-ATK 1919 in Zurich', cite: swiss(1919, 146) },
	{ label: 'X-HUK, X-ATK 1920 in Zurich', cite: swiss(1920, 136) },
	{ label: 'X-HUK 1919–20 korona in Zurich', cite: KORONA_SOURCE },
	{
		label: 'X-EEM 1918 parity with the German mark',
		cite: book(
			'lon-memorandum-1926',
			49,
			'1 Esthonian mark = 1 Ostmark = 50 Ostkopeken = 1 German mark'
		)
	},
	{
		label: 'X-EEM 1919–20, the pound on the free market',
		cite: book('eesti-majandus-1921-01', 2, [
			'Mitmelt poolt muretsetud andmete põhjal',
			'puudub weel läbikäimine Inglismaaga'
		])
	},
	{
		label: 'X-EEM 1919–20, the pound’s official rate',
		cite: book('eesti-majandus-1921-01', 3, 'Kuid silmitseme andmeid ametliku kursi')
	},
	{
		label: 'X-EEM 1919–20, the pound in New York',
		cite: read(
			`${FED}, p. 681`,
			'https://fraser.stlouisfed.org/title/banking-monetary-statistics-1914-1941-38',
			'Averages of daily rates. Cents per pound'
		)
	},
	{
		label: 'X-EEM 1921, the index of the dollar in Tallinn',
		cite: book('ee-statistika-1922-03', 97, 'NOMBRES-INDICES DES PRIX DE DÉTAIL')
	},
	{
		label: 'X-EEM 1921, how the index was made',
		cite: book(
			'ee-statistika-1922-03',
			96,
			'Talitades börsehindadega samal metoodil (kuu keskmistest ostjale hindadest'
		)
	},
	{
		label: 'X-EEM 1922, months, January to May',
		cite: book('ee-statistika-1922-09', 32, 'VALUUTA HINNAD TALLINNA BORSEL 1922 A.')
	},
	{
		label: 'X-EEM 1922, months, June to December',
		cite: book('ee-statistika-1922-09', 33, 'LINNA BÖRSEL 1922 A.')
	},
	{ label: 'X-EEM 1923–24, months', cite: book('lon-memorandum-1926', 116, 'RATES OF EXCHANGE') },
	{
		label: 'X-EEM 1922–27',
		cite: book(
			'ee-statistika-1928-02',
			84,
			'Börsikursid Tallinnas (mk) — Cours du change à Tallinn'
		)
	},
	{ label: 'ISJ 1923; X-EEM 1920, a check', cite: book('ssb-aarbok-1923', 274, 'myntverdi i') },
	{ label: 'ISJ 1924, a check', cite: book('ssb-aarbok-1924', 285, 'myntverdi i') },
	{ label: 'ISJ 1925, a check', cite: book('ssb-aarbok-1926-27', 236, 'Valeur') },
	{ label: 'X-LTS 1922', cite: LITAS_PAR },
	{
		label: 'X-LTS, X-LVT, X-EER 1941',
		cite: book('lon-yearbook-1942-44', 201, ['= Rouble 1 (0.98)', 'Rouble 0.90 (0.89)'])
	},
	{
		label: 'X-LTS, X-LVT, X-EER 1941, prices',
		cite: book('bis-ar-1941', 36, 'led to a marked increase')
	},
	{
		label: 'X-LTS, X-LVT, X-EER 1941, the rouble',
		cite: book('fed-rfd-37-1946', 15, '5.30 rubles to the dollar')
	},
	{
		label: 'X-LTS, X-LVT, X-EER 1940',
		cite: book('lon-yearbook-1942-44', 207, ['Kroon', 'Lat', 'Litas'])
	},
	{ label: 'X-LVU 1920–21, the chart', cite: RIGA_CHART },
	{ label: 'BOL 1914–19, the chart’s source', cite: BOLIVIA }
];
