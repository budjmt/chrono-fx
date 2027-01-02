/**
 * The rouble used in Transnistria since 1994, and prices there (R-162, 2026-12-25).
 *
 * - Money: Soviet notes with stamps from July 1993; the rouble's own notes (“coupons”) from
 *   22 August 1994, at 100 stamped roubles each; a new rouble of 1,000,000 of those from 1 January 2001.
 * - Rates: the Transnistrian Republican Bank's yearly averages. For 1995–97 the World Bank's, which are
 *   what the commercial banks charged. For 1998 and 1999 the official rate was far from that, so the
 *   rate of trade is estimated and the official one is in the note.
 * - Prices: the consumer price index the bank republishes from Transnistria's statistical service, as an
 *   economy of its own ('MD-SN', ISO 3166-2's code for the area), never joined to Moldova's.
 *   1995 and 1996 are left out: the bank has prices rising 401 and 5.5 times from December to December,
 *   the World Bank, from the same service, about 134 and 3.3 times (10.4% a month).
 *
 * The bank's bulletin of 1999 and those of 2003–04 survive on its site as Word files; what is taken from
 * them is cited with `read`, as the citation check can't open them.
 */
import { monthNumber } from '../../../src/lib/domain/period.js';
import type { Currency, Tier, Year } from '../../../src/lib/domain/types.js';
import { book, read, type Citation } from '../cite.js';
import type { MonthlyPrices } from '../monthly.js';
import type { CuratedRates } from './older-inflations.js';

export const MD_SN = 'MD-SN';

const BANK = 'Transnistrian Republican Bank (Приднестровский республиканский банк)';
const ALIASES = [
	'Transnistrian ruble',
	'Transnistria',
	'Pridnestrovie',
	'Pridnestrovian ruble',
	'приднестровский рубль',
	'рубль ПМР',
	'rublă transnistreană',
	'Tiraspol',
	'PRB',
	'Moldova'
];

/**
 * No `wiki`: the article's first lines, which the app would show, are about the area's status.
 */
export const TRANSNISTRIAN_CURRENCIES: Currency[] = [
	{
		id: 'X-MDK',
		name: 'Transnistrian rouble (1994–2000)',
		aliases: [...ALIASES, 'coupon', 'kupon', 'купон'],
		minorUnits: 2,
		issuers: ['X-PMR'],
		region: 'europe',
		validFrom: 1994,
		validTo: 2000,
		kind: 'national',
		economy: MD_SN
	},
	{
		id: 'X-MDR',
		name: 'Transnistrian rouble',
		aliases: ALIASES,
		minorUnits: 2,
		issuers: ['X-PMR'],
		region: 'europe',
		validFrom: 2001,
		kind: 'national',
		economy: MD_SN
	}
];

const mean = (xs: readonly number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;

// ── Rates ─────────────────────────────────────────────────────────────────────
export const PRB_CHRONOLOGY_1994 = book(
	'prb-history',
	1,
	'Обмен советских банкнот с наклеенными марками на новые купоны производился в соотношении 100:1.'
);
export const PRB_CHRONOLOGY_2001 = book('prb-history', 1, [
	'С 1 января 2001 года проведена деноминация',
	'в соотношении 1000 000:1'
]);
const DECEMBERS = book('prb-vestnik-8-2000', 2, [
	'Средний официальный курс за декабрь',
	'1’945,2*',
	'* с учётом деноминации в 1994 году'
]);
const AUCTIONS = book('prb-vestnik-8-2000', 2, [
	'на валютном аукционе ПРБ в 1999 году',
	'Средний курс за месяц',
	'3’006’778'
]);
const WORLD_BANK = book('wb-transnistria-1998', 17, [
	'Annual average exchange rate',
	'from TR 650,000 per US dollar to TR 1,200,000 per US dollar'
]);
const COMMERCIAL = book(
	'wb-transnistria-1998',
	18,
	'the average exchange rate of commercial banks is referred to'
);
const BLACK_MARKET = book(
	'wb-transnistria-1998',
	19,
	'the difference between the black market rate and the commercial rate was about 10-15 percent'
);
const YEAR_2000 = book(
	'prb-vestnik-20-2001',
	24,
	'Средневзвешенная за 2000 год величина обменного курса доллара сложилась на уровне 4,593 млн. руб.'
);
const YEARS_2004_07 = book(
	'prb-fx-2004-2007',
	1,
	'Средневзвешенный обменный курс, руб. ПМР/долл. США'
);
const HELD_DOWN = book(
	'prb-vestnik-228-2018',
	37,
	'административного сдерживания роста курса иностранной валюты по отношению к рублю'
);
const CASH_MARKET = book(
	'prb-vestnik-228-2018',
	39,
	'спрос на иностранную валюту в основном удовлетворялся через наличный сегмент валютного рынка'
);

/** The dollar at the bank's currency auction, July to December 1999. */
const AUCTION_1999 = [3006778, 3037200, 3315433, 3412774, 3517167, 3727226];
/** 650,000 until mid-March 1998 (73 days, to the 14th), then 1,200,000. */
const TRADE_1998 = (73 * 650_000 + 292 * 1_200_000) / 365;
/**
 * The official rate by month in 1998, as the bank's index of what a rouble was worth in dollars
 * (December 1997, 645,000 = 100): Вестник, no. 1 of 1999.
 */
const OFFICIAL_1998 =
	645_000 *
	mean([100, 100, 95.5, 90.8, 87.2, 87.2, 87.2, 87.2, 86, 79.9, 78.7, 68.6].map((x) => 100 / x));
/** Monthly averages: Вестник nos. 32 (January–November 2001) and 45 (December 2001 to December 2002). */
const MONTHS_2001 = [
	5.4652, 5.4863, 5.5385, 5.6754, 5.7571, 5.7682, 5.8091, 5.8448, 5.8353, 5.8202, 5.8151, 5.8551
];
const MONTHS_2002 = [
	5.9539, 6.0053, 6.0918, 6.1444, 6.2096, 6.3548, 6.4308, 6.5065, 6.5764, 6.6008, 6.6523, 6.6558
];

interface Rate {
	id: 'X-MDK' | 'X-MDR';
	year: Year;
	value: number;
	source: 'prb-fx' | 'wb-transnistria-1998';
	tier: Tier;
	note: string;
}
const mln = (x: number) => Math.round(x / 1000) * 1000;
const n = (x: number) => x.toLocaleString('en-GB');
const OFFICIAL = 'The Transnistrian Republican Bank’s official rate, its average for the year.';
const HELD =
	'The Transnistrian Republican Bank’s official rate, its average for the year. The bank wrote later that the rate was held down and that buyers mostly had to find dollars in the cash market, at a price it doesn’t give.';

const OLD: Omit<Rate, 'id'>[] = [
	{
		year: 1994,
		value: 1945.2,
		source: 'prb-fx',
		tier: 'D',
		note: 'The average official rate of December 1994 alone, 1,945.2 roubles to the dollar. The currency began on 22 August, and no rate was found for its first months.'
	},
	{
		year: 1995,
		value: 61_300,
		source: 'wb-transnistria-1998',
		tier: 'D',
		note: 'What commercial banks charged on average, by the World Bank’s reckoning. The dollar rose from about 3,000 roubles in January to 210,000 in December, so an average says little about any date.'
	},
	{
		year: 1996,
		value: 410_083,
		source: 'wb-transnistria-1998',
		tier: 'C',
		note: 'What commercial banks charged on average, by the World Bank’s reckoning. The dollar’s official rate rose about 2.5 times from December to December.'
	},
	{
		year: 1997,
		value: 650_417,
		source: 'wb-transnistria-1998',
		tier: 'B',
		note: 'What commercial banks charged on average, by the World Bank’s reckoning. On the black market a dollar cost some 10–15% more at the end of the year.'
	},
	{
		year: 1998,
		value: TRADE_1998,
		source: 'wb-transnistria-1998',
		tier: 'D',
		note: `An estimate (derived): 650,000 roubles to the dollar until mid-March and 1,200,000 after it, as the World Bank reported that spring, taking the second to have held for the rest of the year. The official rate averaged about ${n(mln(OFFICIAL_1998))}.`
	},
	{
		year: 1999,
		value: mean(AUCTION_1999),
		source: 'prb-fx',
		tier: 'D',
		note: `The average at the Transnistrian Republican Bank’s currency auction from July to December (derived); no rate of trade was found for the first half, when a dollar was probably cheaper. The official rate, used for budget payments, was held at 1,120,000 from 18 January, and the bank gives 1,131,000 for the year.`
	},
	{ year: 2000, value: 4_593_000, source: 'prb-fx', tier: 'A', note: OFFICIAL }
];
const NEW: [year: Year, value: number, tier?: Tier][] = [
	[2001, mean(MONTHS_2001)],
	[2002, mean(MONTHS_2002)],
	[2003, 7.12],
	[2004, 7.8618],
	[2005, 8.1137],
	[2006, 8.3004],
	[2007, 8.3981],
	[2008, 8.4801],
	[2009, 8.947],
	[2010, 9.4592],
	[2011, 10.3392],
	[2012, 11.1334],
	[2013, 11.1],
	[2014, 11.1],
	[2015, 11.1, 'C'],
	[2016, 11.259, 'C'],
	[2017, 13.3797],
	[2018, 16.0592],
	...[2019, 2020, 2021, 2022, 2023, 2024, 2025].map((y): [Year, number] => [y, 16.1])
];
export const TRANSNISTRIA_FX: Rate[] = [
	...OLD.map((r): Rate => ({ id: 'X-MDK', ...r })),
	...NEW.map(([year, value, tier = 'A']): Rate => ({
		id: 'X-MDR',
		year,
		value,
		source: 'prb-fx',
		tier,
		note: tier === 'C' ? HELD : OFFICIAL
	}))
];

// ── Prices ────────────────────────────────────────────────────────────────────
/** December 1997 = 100, by month (Вестник, no. 1 of 1999). */
const CPI_1998 = [104.4, 108.4, 119.2, 124.1, 130.5, 133.2, 131.8, 126.6, 129, 134.1, 158.4, 181.4];
/** Each month of 1998 over the same month of 1997 (the same bulletin). */
const OVER_1997 = [
	1.42895, 1.46856, 1.59943, 1.60096, 1.58888, 1.57346, 1.52718, 1.46609, 1.45043, 1.46733, 1.6504,
	1.81702
];
/** December 1997 = 100, January to June 1999 (the same bulletin). */
const CPI_1999_H1 = [212.2, 231.3, 242.8, 264.7, 271.3, 286.2];
/** Each month over the one before, July to November 1999, in whole per cent (Вестник nos. 3–7 and 10). */
const STEPS_1999 = [1.06, 1.04, 1.07, 1.08, 1.1];
/** December 1999 over December 1998: “240%” (Вестник no. 10, p. 2). */
const YEAR_1999 = 2.4;

/** By month, December of the year before = 100: the bank's price tables (content.php?id=14). */
const OVER_DECEMBER: Record<Year, number[]> = {
	2000: [114.4, 119.4, 120.5, 128.1, 132, 150.4, 155.1, 156.2, 165, 173.1, 179.1, 190.4],
	2001: [104.2, 108.6, 111.3, 115.4, 117, 118.6, 115.7, 116, 119.5, 121, 123.1, 126.8],
	2002: [103.3, 102.2, 101.4, 104.6, 104.8, 102.6, 103.7, 102.5, 104.6, 106.8, 109.6, 110.6],
	2003: [102.6, 102.2, 102.8, 107.5, 108.2, 114.7, 117.6, 117.8, 121.9, 125.2, 130.1, 132.4],
	2004: [104.2, 108.2, 109.7, 112.3, 113.1, 112.2, 111.7, 111.4, 113.6, 115.5, 119.1, 120.4],
	2005: [101.2, 104.2, 104.5, 105.6, 105.8, 106.1, 104.3, 104.5, 105, 106.4, 109.3, 110.8],
	2006: [102.5, 105.8, 105.6, 105.5, 104.7, 103.7, 102.4, 101.7, 104.5, 106.9, 107.7, 108.9],
	2007: [102.6, 105.5, 106.4, 108.6, 108.2, 110.9, 115.8, 119.2, 121.9, 124.7, 127, 129.4],
	2008: [104.3, 107.7, 110.8, 115.8, 117.9, 120.4, 122.6, 123.8, 125.1, 125.5, 125.7, 125.1],
	2009: [99.5, 100.1, 100.6, 99.6, 99.9, 100.5, 100.7, 101, 101.6, 102.6, 104.6, 105.7],
	2010: [
		102.56, 105.6, 106.49, 107.31, 107.41, 107.3, 106.95, 107.38, 109.12, 110.76, 112.04, 113.24
	],
	2011: [
		102.9, 105.91, 107.02, 108.51, 109.73, 111.35, 112.32, 112.94, 113.36, 113.89, 114.68, 115.98
	],
	2012: [
		102.26, 105.24, 105.96, 106.6, 107.07, 107.75, 107.62, 107.69, 108.65, 109.24, 109.53, 110.43
	],
	2013: [
		101.36, 101.89, 102, 102.56, 103.38, 103.42, 102.42, 101.49, 102.38, 102.86, 103.28, 103.63
	],
	2014: [
		100.63, 100.74, 100.54, 100.8, 101.73, 101.96, 100.91, 100.62, 100.77, 101.16, 101.09, 100.98
	],
	2015: [100.91, 100.08, 99.19, 99.06, 99.43, 100.22, 98.71, 97.65, 98.06, 98.71, 98.43, 98.23],
	2016: [
		100.2, 99.58, 99.99, 100.67, 101.08, 103.75, 102.31, 101.38, 101.54, 103.11, 103.79, 104.44
	],
	2017: [
		100.37, 99.98, 99.7, 101.26, 103.51, 106.28, 106.64, 106.46, 108.58, 109.77, 110.45, 111.82
	],
	2018: [
		101.92, 102.94, 103.96, 104.55, 104.57, 105.36, 104.71, 104.38, 105.1, 106.03, 106.1, 106.97
	],
	2019: [
		100.89, 101.09, 101.53, 102.08, 103.22, 102.96, 102.69, 102.59, 103.5, 104.13, 104.32, 104.7
	],
	2020: [
		100.85, 100.86, 101.21, 102.26, 101.98, 102.03, 101.17, 100.14, 100.44, 101.04, 101.08, 101.45
	],
	2021: [
		101.04, 101.61, 102.06, 102.78, 103.68, 104.43, 103.69, 102.89, 104.33, 105.94, 106.78, 107.35
	],
	2022: [
		101.33, 102.12, 104.44, 106.96, 108.58, 109.83, 110.37, 110.21, 111.1, 112.34, 113.08, 113.19
	],
	2023: [
		101.07, 101.75, 102.83, 103.72, 104.27, 105.08, 104.09, 103.5, 104.1, 104.37, 104.08, 104.24
	],
	2024: [
		101.57, 102.05, 102.11, 102.18, 102.62, 102.78, 103.05, 103.47, 104.4, 104.88, 105.03, 105.35
	],
	2025: [
		100.96, 101.09, 101.5, 109.52, 110.32, 110.72, 110.72, 111.44, 111.66, 113.41, 113.97, 114.68
	]
};

const SERVICE =
	'Transnistria’s own statistical service, as the Transnistrian Republican Bank republishes it: the average of the year’s months (derived).';
const ROUND_1999 = `${SERVICE} July to November 1999 are given in whole per cent only.`;
const BACK_1997 = `${SERVICE} The months of 1997 are worked back from those of 1998 and the rise over a year before.`;

/** Every month of 1998–2000 on December 1997 = 100; those of July to November 1999 from rounded steps. */
const SECOND_1999 = STEPS_1999.reduce<number[]>(
	(out, step) => [...out, (out.at(-1) ?? CPI_1999_H1.at(-1)!) * step],
	[]
);
const DECEMBER_1999 = CPI_1998.at(-1)! * YEAR_1999;
const MONTHS_1999 = [...CPI_1999_H1, ...SECOND_1999, DECEMBER_1999];

function yearly(): { year: Year; value: number; tier: Tier; note: string }[] {
	// Every month on December 1997 = 100, averaged by year.
	let december = DECEMBER_1999;
	const levels: [Year, number, Tier, string][] = [
		[1997, mean(CPI_1998.map((x, i) => x / OVER_1997[i]!)), 'B', BACK_1997],
		[1998, mean(CPI_1998), 'A', SERVICE],
		[1999, mean(MONTHS_1999), 'B', ROUND_1999]
	];
	for (const [y, months] of Object.entries(OVER_DECEMBER)) {
		levels.push([Number(y), (december * mean(months)) / 100, 'A', SERVICE]);
		december *= months.at(-1)! / 100;
	}
	const base = levels.find(([y]) => y === 2010)![1];
	return levels.map(([year, x, tier, note]) => ({ year, value: (100 * x) / base, tier, note }));
}
/** 2010 = 100. */
export const TRANSNISTRIA_PRICES = yearly();

const monthsFrom = (year: Year, values: readonly number[]): Map<number, number> =>
	new Map(values.map((v, i) => [monthNumber(year, 1) + i, v]));

/** The same prices by month, 1998–2000 (R-193): the years above are these months' averages. */
export const TRANSNISTRIA_MONTHLY_PRICES: MonthlyPrices = {
	source: 'prb-cpi',
	values: monthsFrom(1998, [
		...CPI_1998,
		...MONTHS_1999,
		...OVER_DECEMBER[2000]!.map((x) => (DECEMBER_1999 * x) / 100)
	]),
	tier: (y) => (y === 1999 ? 'B' : 'A'),
	note: (y) =>
		y === 1999
			? 'Transnistria’s own statistical service. July to November 1999 are given in whole per cent only.'
			: 'Transnistria’s own statistical service.'
};

/** The auction's monthly averages, July to December 1999; no month of 2000 was found as a figure. */
export const TRANSNISTRIA_MONTHLY_RATES: CuratedRates[] = [
	{
		currency: 'X-MDK',
		source: 'prb-fx',
		values: new Map(AUCTION_1999.map((v, i) => [monthNumber(1999, 7) + i, v])),
		tier: 'B',
		market: true,
		note: 'The month’s average at the Transnistrian Republican Bank’s currency auction. The official rate, used for budget payments, was held at 1,120,000.'
	}
];

const PRICE_TABLES = read(
	`${BANK}, consumer price indices by month, 2000–2007 and each year since, after the State Statistical Service`,
	'https://www.cbpmr.net/content.php?id=14',
	'по данным Государственной службы статистики ПМР'
);
const BULLETIN_1 = read(
	`${BANK}, Вестник, no. 1 of 1999 (a Word file)`,
	'https://www.cbpmr.net/content.php?id=85',
	['Темпы обесценения рубля на товарном и валютном рынках', 'Индексы номинального обменного курса']
);
const BULLETIN_45 = read(
	`${BANK}, Вестник, no. 45 (2003), table 17 (a Word file)`,
	'https://www.cbpmr.net/content.php?id=89',
	'Показатели динамики валютного курса рубля ПМР в 2002 году'
);
const BULLETIN_56 = read(
	`${BANK}, Вестник, no. 56 (2004) (a Word file)`,
	'https://www.cbpmr.net/content.php?id=90',
	'Средневзвешенное значение курса доллара США за 2003 год достигло 7,12 руб. за долл.'
);
const AVERAGES = read(
	`${BANK}, average rates by year, 2009–2025, cumulative tables`,
	'https://www.cbpmr.net/content.php?id=75',
	'Средние номинальные курсы иностранных валют'
);
export const TRANSNISTRIA_CITES: { label: string; cite: Citation }[] = [
	{ label: 'X-MDK 1994', cite: DECEMBERS },
	{ label: 'X-MDK 1995–98', cite: WORLD_BANK },
	{ label: 'X-MDK 1995–97, commercial', cite: COMMERCIAL },
	{ label: 'X-MDK 1997, black market', cite: BLACK_MARKET },
	{ label: 'X-MDK 1998, official', cite: BULLETIN_1 },
	{ label: 'X-MDK 1999', cite: AUCTIONS },
	{ label: 'X-MDK 2000', cite: YEAR_2000 },
	{
		label: 'X-MDR 2001',
		cite: book(
			'prb-vestnik-32-2002',
			8,
			'Средневзвешенный курс за одиннадцать месяцев составил 5,7105 руб.'
		)
	},
	{ label: 'X-MDR 2002', cite: BULLETIN_45 },
	{ label: 'X-MDR 2003', cite: BULLETIN_56 },
	{ label: 'X-MDR 2004–07', cite: YEARS_2004_07 },
	{ label: 'X-MDR 2008–25', cite: AVERAGES },
	{ label: 'X-MDR 2016, held down', cite: HELD_DOWN },
	{ label: 'X-MDR 2015–16, cash market', cite: CASH_MARKET },
	{
		label: 'MD-SN prices 1999',
		cite: book('prb-vestnik-10-2000', 2, 'целом за год – 240%')
	},
	{ label: 'MD-SN prices 2000–25', cite: PRICE_TABLES }
];
