/**
 * Soviet Russia's paper money, 1918–1924 (R-096): yearly rates per US dollar for the paper rouble
 * that carried on the imperial one (`X-RUE`), the roubles of 1922 (`X-SUA`, 10,000 old) and 1923
 * (`X-SUC`, 1,000,000 old), and the State Bank's chervonets (`X-SUD`, 10 gold roubles).
 *
 * The paper rouble is valued by its price in gold, times the dollar's par of 1.9434 gold roubles
 * (Arnold 1937, Table 23): for 1918–1921 Moscow's black-market price of the gold rouble by
 * half-year (Arnold, Table 14, from Our Monetary Circulation, 1926); for 1922 points from the
 * Labour index and the gold coin's purchasing power (Yurovsky 1925) and from Gosplan's paper and
 * chervonets indices (League of Nations 1926); from December 1922 the official rates of Table 26.
 * Between points, log-linear by day. The transcription and arithmetic are in
 * docs/research/investigations/R-096-russia-1917-1924/.
 */
import { monthNumber } from '../../../src/lib/domain/period.js';
import type { CurrencyId, Tier, Year } from '../../../src/lib/domain/types.js';
import { book, citeText, doc } from '../cite.js';
import type { MonthlyPrices, Months } from '../monthly.js';
import type { CuratedRates } from './hyperinflations.js';

/** A figure for a day, `YYYY-MM-DD`. */
type Dated = [date: string, value: number];

const DAY = 86_400_000;
const dayOf = (d: string) => Date.parse(`${d}T00:00:00Z`) / DAY;

/** The mean of `points` over [from, to) in days, log-linear between them; undefined past either end. */
function meanOver(points: readonly Dated[], from: number, to: number): number | undefined {
	const at = points.map(([d, v]) => [dayOf(d), Math.log(v)] as const);
	if (from < at[0]![0] || to - 1 > at.at(-1)![0]) return undefined;
	let sum = 0;
	for (let day = from; day < to; day++) {
		const i = at.findIndex(([d]) => d > day);
		const [a, va] = at[i === -1 ? at.length - 1 : i - 1]!;
		const [b, vb] = i === -1 ? [a + 1, va] : at[i]!;
		sum += Math.exp(va + ((day - a) / (b - a)) * (vb - va));
	}
	return sum / (to - from);
}
const yearMean = (points: readonly Dated[], y: Year) =>
	meanOver(points, dayOf(`${y}-01-01`), dayOf(`${y + 1}-01-01`));
const monthStart = (y: Year, m: number) =>
	dayOf(`${y + Math.floor((m - 1) / 12)}-${String(((m - 1) % 12) + 1).padStart(2, '0')}-01`);

/** Each month's mean, as a Months map, over the months the points cover. */
function monthMeans(points: readonly Dated[], scale = 1): Months {
	const out: Months = new Map();
	const [y0, m0] = points[0]![0].split('-').map(Number) as [number, number];
	for (let y = y0, m = m0; ; m === 12 ? ((y += 1), (m = 1)) : (m += 1)) {
		const v = meanOver(points, monthStart(y, m), monthStart(y, m + 1));
		if (v === undefined) break;
		out.set(monthNumber(y, m), v * scale);
	}
	return out;
}

/** Gold roubles to the dollar, the pre-war par. */
const GOLD_PAR = 1.9434;

/** Paper roubles for a gold rouble in Moscow, by half-year (Arnold, Table 14). */
const HALVES: Record<number, [number, number]> = {
	1918: [7.8, 20.2],
	1919: [105, 523],
	1920: [1633, 4083]
};

export const PAR_CITE = book('arnold-1937', 163, 'The then Par=1.943 Rubles per Dollar');
const TABLE_14 = book(
	'arnold-1937',
	86,
	'in Moscow the price of the gold ruble in terms of paper money was as shown in Table 14'
);
const GOLD_NOT_GOODS = book(
	'arnold-1937',
	87,
	'in terms of gold was much smaller than in terms of all other commodities'
);
const TABLE_26 = book('arnold-1937', 180, 'On January 1, 1923, as shown by Table 26');
const GOSPLAN = book('lon-memorandum-1926', 210, 'Base figures in chervonetz roubles');
const CHERVONETS = book(
	'lon-memorandum-1926',
	142,
	'(the name of the pre-war 10-rouble piece), equalling 10 gold roubles'
);
const TABLE_9 = book(
	'arnold-1937',
	49,
	'INDICES OF FOREIGN EXCHANGE, PRICE LEVEL AND CURRENCY CIRCULATION'
);
const TABLE_15 = book('arnold-1937', 91, 'INDICES OF CURRENCY CIRCULATION AND PRICES');
const TABLE_19 = book(
	'arnold-1937',
	126,
	'As shown in Table 19, the total amount of notes issued during 1921'
);
const TABLE_27 = book(
	'arnold-1937',
	185,
	'the increase in the volume of notes and in the price level was more pronounced in the second half than in the first half of 1923'
);
const GOLD_COIN = doc('yurovsky-1925-gold', [
	'underwent the following fluctuations during that year in',
	'December to 8 roubles 70 kopeks'
]);
export const PATTERN_1922 = doc('yurovsky-1925', [
	'of new notes of the so-called 1922 pattern',
	'which was made equal to 10,000 roubles of all previous issues'
]);
export const PATTERN_1923 = doc(
	'yurovsky-1925',
	'to a hundred roubles of the 1922 pattern, or to one million roubles of all previous issues'
);

const BLACK =
	'A black-market rate, under severe penalties: the paper rouble lost much less against gold than against goods, so at this rate it buys several times what prices say (Arnold).';

interface Point {
	id: CurrencyId;
	year: number;
	value: number;
	tier: Tier;
	note: string;
}

const halves: Point[] = Object.entries(HALVES).map(([y, [a, b]]) => ({
	id: 'X-RUE',
	year: Number(y),
	value: ((a + b) / 2) * GOLD_PAR,
	tier: 'C',
	note: `The Soviet paper rouble, ${y}: ${a.toLocaleString('en')} and ${b.toLocaleString('en')} paper roubles for a gold rouble in Moscow in the two halves of the year (Arnold, Table 14), times the pre-war par of 1.9434 gold roubles to the dollar. ${BLACK} ${citeText(TABLE_14)} ${citeText(GOLD_NOT_GOODS)} ${citeText(PAR_CITE)}`
}));

/** Retail prices, 1913 = 1, by quarter and then by month (Arnold, Table 9, p. 49). */
const RETAIL_1916: Dated[] = [
	['1916-01-01', 1.43],
	['1916-04-01', 1.63],
	['1916-07-01', 1.95],
	['1916-10-01', 2.35],
	['1917-01-01', 2.94],
	['1917-04-01', 3.35],
	['1917-07-01', 5.76],
	['1917-08-01', 6.55],
	['1917-09-01', 6.8],
	['1917-10-01', 7.4],
	['1917-11-01', 10.2],
	['1917-12-01', 15.45]
];
/** The Labour Statistics index on the first of the month, 1913 = 1 (Arnold, Tables 15, 19 and 27). */
const LABOUR: Dated[] = [
	['1918-01-01', 20.8],
	['1918-02-01', 26.9],
	['1918-03-01', 33],
	['1918-04-01', 43.2],
	['1918-05-01', 57.4],
	['1918-06-01', 70.6],
	['1918-07-01', 88.5],
	['1918-08-01', 101],
	['1918-09-01', 93.5],
	['1918-10-01', 93.5],
	['1918-11-01', 107.5],
	['1918-12-01', 135],
	['1919-01-01', 164],
	['1919-02-01', 203],
	['1919-03-01', 258],
	['1919-04-01', 336],
	['1919-05-01', 414],
	['1919-06-01', 516],
	['1919-07-01', 656],
	['1919-08-01', 750],
	['1919-09-01', 814],
	['1919-10-01', 923],
	['1919-11-01', 1360],
	['1919-12-01', 1790],
	['1920-01-01', 2420],
	['1920-02-01', 3090],
	['1920-03-01', 3810],
	['1920-04-01', 4770],
	['1920-05-01', 5780],
	['1920-06-01', 6570],
	['1920-07-01', 8140],
	['1920-08-01', 9070],
	['1920-09-01', 9230],
	['1920-10-01', 9620],
	['1920-11-01', 10500],
	['1920-12-01', 12000],
	['1921-01-01', 16800],
	['1921-02-01', 21600],
	['1921-03-01', 27600],
	['1921-04-01', 35700],
	['1921-05-01', 42700],
	['1921-06-01', 62000],
	['1921-07-01', 80700],
	['1921-08-01', 80300],
	['1921-09-01', 76400],
	['1921-10-01', 81900],
	['1921-11-01', 95500],
	['1921-12-01', 138000],
	['1922-01-01', 288000],
	['1922-02-01', 545000],
	['1922-03-01', 1.153e6],
	['1922-04-01', 2.524e6],
	['1922-05-01', 4.162e6],
	['1922-06-01', 5.087e6],
	['1922-07-01', 5.795e6],
	['1922-08-01', 5.589e6],
	['1922-09-01', 5.995e6],
	['1922-10-01', 7.342e6],
	['1922-11-01', 1.1561e7],
	['1922-12-01', 1.644e7],
	['1923-01-01', 2.1242e7],
	['1923-02-01', 2.77e7],
	['1923-03-01', 3.1e7],
	['1923-04-01', 3.926e7],
	['1923-05-01', 5.4741e7],
	['1923-06-01', 7.7549e7],
	['1923-07-01', 1.17569e8],
	['1923-08-01', 1.94834e8],
	['1923-09-01', 3.35365e8],
	['1923-10-01', 6.59838e8],
	['1923-11-01', 1.1017e9],
	['1923-12-01', 2.3148e9],
	['1924-01-01', 5.457e9],
	['1924-02-01', 1.631e10],
	['1924-03-01', 6.192e10]
];
/** The official dollar on the Moscow exchange, millions of paper roubles (Arnold, Table 26). */
const DOLLAR: Dated[] = [
	['1922-12-01', 23],
	['1923-01-01', 32.25],
	['1923-02-01', 40.3],
	['1923-02-15', 48.55],
	['1923-03-01', 46],
	['1923-04-01', 58],
	['1923-05-01', 102],
	['1923-06-01', 150],
	['1923-07-01', 163],
	['1923-08-01', 243],
	['1923-09-01', 425],
	['1923-10-01', 842],
	['1923-11-01', 1460],
	['1923-12-01', 3090],
	['1924-01-01', 6600],
	['1924-02-01', 19062],
	['1924-03-01', 69930]
];
/** The official chervonets, millions of paper roubles (Arnold, Table 26). */
const CHERVONETS_PRICE: Dated[] = [
	['1922-12-01', 117],
	['1923-01-01', 175],
	['1923-02-01', 212],
	['1923-02-15', 233],
	['1923-03-01', 240],
	['1923-04-01', 302],
	['1923-05-01', 457],
	['1923-06-01', 580],
	['1923-07-01', 760],
	['1923-08-01', 1150],
	['1923-09-01', 2050],
	['1923-10-01', 4100],
	['1923-11-01', 7100],
	['1923-12-01', 14600],
	['1924-01-01', 30000],
	['1924-02-01', 86000],
	['1924-03-01', 330000],
	['1924-03-08', 450000]
];

/**
 * The paper rouble's price of a dollar on the first of the month, 1922: the Labour index times
 * the gold ten-rouble coin's purchasing power in Moscow over 10 (Yurovsky) in January, April and
 * July; Gosplan's paper over its chervonets index for August–October (League of Nations, 1926);
 * each times the dollar's gold par; then Table 26's official dollar (derived, R-096 and R-098).
 */
const GOLD_1922: Dated[] = [
	['1922-01-01', ((288_000 * 4.41) / 10) * GOLD_PAR],
	['1922-04-01', ((2_524_000 * 6.11) / 10) * GOLD_PAR],
	['1922-07-01', ((5_795_000 * 3.69) / 10) * GOLD_PAR],
	['1922-08-01', 2_370_000 * GOLD_PAR],
	['1922-09-01', 3_230_000 * GOLD_PAR],
	['1922-10-01', 5_020_000 * GOLD_PAR],
	...DOLLAR.filter(([d]) => d < '1923-02').map(([d, v]): Dated => [d, v * 1e6])
];
const RUE_1922 = yearMean(GOLD_1922, 1922)!;

/** Paper roubles of the old denomination per dollar, 1921 and 1923 (derived; see the report). */
const RUE_1921 = 71_800;
const RUE_1923 = 793_520_000;

const late: Point[] = [
	{
		id: 'X-RUE',
		year: 1921,
		value: RUE_1921,
		tier: 'D',
		note: `The Soviet paper rouble, 1921: 11,300 paper roubles for a gold rouble in the first half (Arnold, Table 14); the second half log-linear by day to 127,000 on 1 January 1922 (the Labour index times the gold coin’s purchasing power, Yurovsky); times 1.9434 gold roubles to the dollar. ${BLACK} ${citeText(TABLE_14)} ${citeText(PAR_CITE)}`
	},
	{
		id: 'X-RUE',
		year: 1922,
		value: RUE_1922,
		tier: 'D',
		note: `The Soviet paper rouble, 1922, in roubles of before the 1922 issue: log-linear by day between paper roubles for a gold rouble on the first of January, April and July (127,000, 1.54 million and 2.14 million: the Labour index times the gold ten-rouble coin’s purchasing power in Moscow, Yurovsky), Gosplan’s paper over its chervonets index on 1 August, September and October (2.37, 3.23 and 5.02 million), times 1.9434 gold roubles to the dollar; and the official dollar from 1 December (Arnold, Table 26). The coin’s figures run near the free market’s. ${citeText(GOLD_COIN)} ${citeText(TABLE_19)} ${citeText(GOSPLAN)} ${citeText(TABLE_26)} ${citeText(PAR_CITE)}`
	},
	{
		id: 'X-RUE',
		year: 1923,
		value: RUE_1923,
		tier: 'C',
		note: `The Soviet paper rouble, 1923, in roubles of before the 1922 issue: the official price of a dollar on the Moscow exchange on the first of each month (Arnold, Table 26, in millions of paper roubles), log-linear by day and averaged over the year. ${citeText(TABLE_26)}`
	}
];

/** The same rates in the roubles of 1922 and 1923, which were these divided by 10⁴ and 10⁶. */
const scaled: Point[] = [
	{ ...late[1]!, id: 'X-SUA', value: RUE_1922 / 1e4 },
	{ ...late[2]!, id: 'X-SUA', value: RUE_1923 / 1e4 },
	{ ...late[2]!, id: 'X-SUC', value: RUE_1923 / 1e6 }
].map((p) => ({
	...p,
	note: `${p.note} ${p.id === 'X-SUA' ? 'Divided by 10,000, the 1922 rouble’s worth in roubles of earlier issues' : 'Divided by 1,000,000, the 1923 rouble’s worth in roubles of earlier issues'} (Yurovsky). ${citeText(p.id === 'X-SUA' ? PATTERN_1922 : PATTERN_1923)}`
}));

const chervonets: Point[] = [
	{
		id: 'X-SUD',
		year: 1922,
		value: 23 / 117,
		tier: 'D',
		note: `The chervonets, 1922: one official quote, 1 December (the dollar at 23 million paper roubles, the chervonets at 117 million; Arnold, Table 26). The State Bank issued it from late November. ${citeText(TABLE_26)} ${citeText(CHERVONETS)}`
	},
	{
		id: 'X-SUD',
		year: 1923,
		value: 0.21003,
		tier: 'B',
		note: `The chervonets, 1923: the official prices of the dollar and of the chervonets in paper roubles on the first of each month (Arnold, Table 26), log-linear by day; their ratio averaged over the year, $4.76 against a gold par of $5.15. ${citeText(TABLE_26)} ${citeText(CHERVONETS)}`
	}
];

export const SOVIET_FX: Point[] = [...halves, ...late, ...scaled, ...chervonets];

/**
 * Russia's prices 1885–1912, 1913 = 100: Podtiagin's retail index of 66 goods in regional markets,
 * column (2c) of Gregory's Table A.1, from Strumilin (1966), p. 89 (R-099). Same base as Arnold's.
 */
const PODTIAGIN = [
	75.4, 73.1, 74.1, 75.4, 72.8, 70.4, 85.6, 88.2, 78.8, 66.4, 62.3, 62.2, 72.2, 79.2, 78.3, 76.0,
	77.9, 79.0, 77.8, 80.1, 84.6, 91.0, 102.7, 103.3, 98.6, 94.4, 94.6, 101.5
];
const TABLE_A1 = book('gregory-1982', 205, [
	'markets (Podtiagin)',
	'the Podtiagin index encompasses 66'
]);
export const RU_PRICES_1885: { year: Year; value: number; tier: Tier; note: string }[] =
	PODTIAGIN.map((value, i) => ({
		year: 1885 + i,
		value,
		tier: 'B' as Tier,
		note: `Russia’s prices: average retail prices of 66 goods in various regional markets (Podtiagin), weighted by workers’ budgets, 1913 = 100, as Gregory gives them from Strumilin (1966). On the same base as Arnold’s index, which follows from 1913. ${citeText(TABLE_A1)}`
	}));

/**
 * Russia's prices, 1913 = 100, by year (derived): Table 9's retail index for 1914 and 1915 (yearly)
 * and 1916–1917 (quarterly, then monthly from July 1917), the Labour Statistics index from January
 * 1918; each year the mean of its figures log-linear by day. A run of its own: nothing joins it to
 * Gregory's 1885–1912, on the same base (R-098, R-099).
 */
const RETAIL_AND_LABOUR: Dated[] = [...RETAIL_1916, ...LABOUR];
const PRICE_SOURCES = `Russia’s prices: Arnold (1937), Table 9 (retail prices, 1913 = 1) to 1917 and the All-Union index of the Department of Labour Statistics from 1918 (Tables 15, 19 and 27), averaged over the year from its figures for the first of each month (quarters in 1916), log-linear between them. Before 1913, Gregory’s index on the same base.`;
export const RU_PRICES: { year: Year; value: number; tier: Tier; note: string }[] = [
	{ year: 1913, value: 100, tier: 'C', note: `${PRICE_SOURCES} ${citeText(TABLE_9)}` },
	{ year: 1914, value: 101, tier: 'C', note: `${PRICE_SOURCES} ${citeText(TABLE_9)}` },
	{ year: 1915, value: 130, tier: 'C', note: `${PRICE_SOURCES} ${citeText(TABLE_9)}` },
	...([1916, 1917] as const).map((year) => ({
		year,
		value: yearMean(RETAIL_AND_LABOUR, year)! * 100,
		tier: 'D' as Tier,
		note: `${PRICE_SOURCES} ${year === 1916 ? 'Four figures in the year.' : 'The retail index to December, joined to the Labour index in January 1918 without overlap.'} ${citeText(TABLE_9)}`
	})),
	...[1918, 1919, 1920, 1921, 1922, 1923].map((year) => ({
		year,
		value: yearMean(LABOUR, year)! * 100,
		tier: 'C' as Tier,
		note: `${PRICE_SOURCES} ${citeText(year < 1921 ? TABLE_15 : year < 1923 ? TABLE_19 : TABLE_27)}`
	}))
];

/** The month's mean of the Labour index, January 1918 – February 1924 (derived). */
export const RU_MONTHLY_PRICES: MonthlyPrices = {
	source: 'arnold-1937',
	values: monthMeans(LABOUR),
	tier: () => 'C',
	note: () =>
		'The All-Union index of the Department of Labour Statistics (Arnold, Tables 15, 19 and 27), given for the first of each month: the month’s mean is log-linear between them.'
};

const RATE_NOTE =
	'The official price of a dollar on the Moscow exchange on the first of each month (Arnold, Table 26); the month’s mean is log-linear between them. The free market’s ran up to 40% above it early in 1923 and within 5% from June.';
const EARLY_NOTE =
	'Between figures for the first of January, April, July, August, September, October and December 1922, from the gold rouble’s price in paper money times the dollar’s gold par (Yurovsky; League of Nations, Gosplan’s indices), log-linear by day: a rough guide.';
const monthOf = (ym: string) => monthNumber(Number(ym.slice(0, 4)), Number(ym.slice(5)));
/** A paper rouble's months from `from` to `to`, worth `per` roubles of before 1922. */
const paper = (currency: CurrencyId, per: number, from: string, to = '1924-12'): CuratedRates[] =>
	[
		{
			values: monthMeans(GOLD_1922, 1 / per),
			last: monthNumber(1922, 11),
			tier: 'D' as Tier,
			note: EARLY_NOTE
		},
		{ values: monthMeans(DOLLAR, 1e6 / per), last: Infinity, tier: 'C' as Tier, note: RATE_NOTE }
	]
		.map(({ values, last, tier, note }) => ({
			currency,
			source: 'arnold-1937',
			values: new Map(
				[...values].filter(([m]) => m >= monthOf(from) && m <= Math.min(last, monthOf(to)))
			),
			tier,
			note
		}))
		.filter((r) => r.values.size);
const ratio: Dated[] = DOLLAR.map(([d, v]) => [d, v / CHERVONETS_PRICE.find(([c]) => c === d)![1]]);

/** Monthly rates: the paper rouble and the roubles of 1922 and 1923, and the chervonets. */
export const RU_MONTHLY_RATES: CuratedRates[] = [
	...paper('X-RUE', 1, '1922-01'),
	...paper('X-SUA', 1e4, '1922-01', '1922-12'),
	...paper('X-SUC', 1e6, '1923-01'),
	{
		currency: 'X-SUD',
		source: 'arnold-1937',
		values: monthMeans(ratio),
		tier: 'B',
		note: 'The official prices of the dollar and the chervonets in paper roubles on the first of each month (Arnold, Table 26): their ratio, log-linear between them.'
	}
];

export const SOVIET_CITES = [
	TABLE_A1,
	TABLE_9,
	TABLE_15,
	TABLE_19,
	TABLE_27,
	GOLD_COIN,
	PAR_CITE,
	TABLE_14,
	GOLD_NOT_GOODS,
	TABLE_26,
	GOSPLAN,
	CHERVONETS,
	PATTERN_1922,
	PATTERN_1923
];
