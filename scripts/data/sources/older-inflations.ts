/**
 * Prices and dollar rates of older hyperinflations and of their neighbouring years, hand-transcribed
 * and checked against the page images (R-025, R-028 and R-029, 2026-12-24): Austria, Hungary and Poland
 * 1921–24, Greece 1941–46, China 1947–49, Guinea-Bissau and Venezuela.
 */
import { monthNumber } from '../../../src/lib/domain/period.js';
import type { CurrencyId, Tier, Year } from '../../../src/lib/domain/types.js';
import { book, doc } from '../cite.js';
import type { MonthlyPrices, Months } from '../monthly.js';

/** Consecutive months from a first one; null where there is no figure. */
export const run = (year: Year, month: number, values: readonly (number | null)[]): Months =>
	new Map(
		values.flatMap((v, i): [number, number][] =>
			v === null ? [] : [[monthNumber(year, month as 1) + i, v]]
		)
	);

export interface CuratedRates {
	/** In this currency throughout. */
	currency: CurrencyId;
	/** What the values are quoted in, if not US dollars, and stay quoted in: the Spanish dollar has no yearly rate. */
	quotedIn?: CurrencyId;
	source: string;
	/** Per US dollar, or per unit of `hub`. */
	values: Months;
	/** Turned into dollars at the hub's yearly rate. */
	hub?: CurrencyId;
	tier: Tier;
	note?: string;
	/** A market's own rate, so a jump in it isn't a change of official rate. */
	market?: true;
}

const average = (xs: readonly number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
/** Units per dollar, from US cents per unit. */
const fromCents = (cents: readonly number[]) => cents.map((c) => 100 / c);
/** The same from a month's lowest and highest US cents per 100 units: their midpoint. */
const midpoints = (ranges: readonly [low: number, high: number][]) =>
	ranges.map(([low, high]) => 100 / ((low + high) / 2));

const NEW_YORK = 'The month’s average New York rate for cable transfers.';
const MIDPOINT =
	'Halfway between the month’s lowest and highest New York rates for cable transfers; no average was published.';

/**
 * January to June 1921, US cents a unit, lowest and highest: Federal Reserve Bulletin, April 1921, p. 494
 * (January–March), and July 1921, p. 890 (April–June), printed in dollars per 100 units.
 */
const AT_1921 = midpoints([
	...([
		[0.2, 0.34],
		[0.215, 0.29],
		[0.205, 0.315]
	] as [number, number][]),
	...([
		[0.265, 0.375],
		[0.18, 0.29],
		[0.173, 0.25]
	] as [number, number][])
]);
const PL_1921 = midpoints([
	[0.125, 0.165],
	[0.125, 0.135],
	[0.12, 0.1425],
	[0.125, 0.135],
	[0.1075, 0.14],
	[0.058, 0.105]
]);

// ── Austria ───────────────────────────────────────────────────────────────────

/**
 * The krone in New York, US cents per krone, monthly averages from July 1921: Federal Reserve Bulletin,
 * January 1928, p. 57; 0.0014 from September 1922 to February 1925. The Bulletins of the time print the
 * same averages for October 1921 – February 1922, with each month's lowest and highest (December 1921,
 * p. 1498; January 1922, p. 116; February 1922, p. 253; March 1922, p. 366). December 1921 ran from
 * 0.0325 to 0.0438, 2,283 to 3,077 crowns a dollar, so the 5,275 that Sargent (1982) is reported to give
 * for it can't be a New York rate of that month.
 */
const AT_CENTS = [
	...[0.1417, 0.1193, 0.0936, 0.0561, 0.036, 0.0387],
	...[0.0325, 0.0281, 0.015, 0.0134, 0.0112, 0.0067, 0.0038, 0.0017],
	...Array<number>(28).fill(0.0014)
];
/** To August 1922: 14 months. */
const AT_EXACT = 14;

export const AT_RATES: CuratedRates[] = [
	{
		currency: 'X-ATK',
		source: 'frb-1921',
		values: run(1921, 1, AT_1921),
		tier: 'C',
		note: MIDPOINT
	},
	{
		currency: 'X-ATK',
		source: 'frb-1928-01',
		values: run(1921, 7, fromCents(AT_CENTS.slice(0, AT_EXACT))),
		tier: 'B',
		note: NEW_YORK
	},
	{
		currency: 'X-ATK',
		source: 'frb-1928-01',
		values: run(1922, 9, fromCents(AT_CENTS.slice(AT_EXACT))),
		tier: 'B',
		note: 'The month’s average New York rate for cable transfers, printed as 0.0014 US cents a crown: rounded, so anything from about 69,000 to 74,000 crowns to the dollar.'
	}
];

// ── Hungary, 1921–24 ──────────────────────────────────────────────────────────

/** The korona in New York, US cents, monthly averages from July 1921: the same page. */
const HU_CENTS = [
	...[0.3323, 0.2629, 0.1944, 0.1432, 0.1078, 0.1512],
	...[0.1525, 0.1497, 0.1256, 0.1258, 0.1261, 0.1079, 0.076, 0.0595, 0.0423, 0.0402, 0.0413, 0.043],
	...[
		0.0392, 0.0381, 0.0289, 0.0217, 0.0191, 0.014, 0.0097, 0.0056, 0.0055, 0.0054, 0.0054, 0.0052
	],
	...[
		0.0039, 0.0033, 0.0015, 0.0014, 0.0012, 0.0011, 0.0012, 0.0013, 0.0013, 0.0013, 0.0013, 0.0013
	]
];
/** To February 1924: 32 months. */
const HU_EXACT = 32;

export const HU_1920S_RATES: CuratedRates[] = [
	{
		currency: 'X-HUK',
		source: 'frb-1928-01',
		values: run(1921, 7, fromCents(HU_CENTS.slice(0, HU_EXACT))),
		tier: 'B',
		note: NEW_YORK
	},
	{
		currency: 'X-HUK',
		source: 'frb-1928-01',
		values: run(1924, 3, fromCents(HU_CENTS.slice(HU_EXACT))),
		tier: 'B',
		note: 'The month’s average New York rate for cable transfers, printed as 0.0011 to 0.0015 US cents a korona: rounded, so known to within about 4%.'
	}
];

/**
 * Benő Gál's consumer prices in Budapest, July 1914 = 100: the index behind the yearly values
 * (un-yearbooks.ts), chained by month as in R-020's derive-east-europe.py. Each figure is the mean of
 * the month's two ends, so the years average to the yearly values.
 */
export const HU_1920S_PRICES: MonthlyPrices = {
	source: 'botos-2015',
	values: run(1922, 1, [
		...[5912.4, 6311.5, 6981.2, 7818.1, 8413.4, 9316.3],
		...[10325.6, 14197.2, 19967.2, 24297.1, 26454.3, 27193.6],
		...[29974.7, 34303.5, 43062.5, 56850.3, 70772.9, 98175.1],
		...[176152.2, 292585.2, 385505.3, 444024.8, 488230.8, 540818.2],
		...[632801.6, 897965, 1287502.2, 1509459.2, 1635059, 1808438.6],
		...[1916382.1, 1942859.4, 1948057.8, 1968184.6, 2021173.8, 2068069.6]
	]),
	tier: () => 'C',
	note: () =>
		'Budapest only. This month’s average is the middle of its two ends, worked out from monthly changes. Rents were held down, so anyone outside rent control paid more.'
};

// ── Poland, 1921–24 ───────────────────────────────────────────────────────────

/** Polish marks in a złoty, the reform of April 1924. */
const MARKS_PER_ZLOTY = 1_800_000;
/**
 * US cents per Polish mark, monthly averages from July 1921, pp. 58–59 of the same Bulletin. From July
 * 1923 the page prints cents per thousand marks. January–May 1924 carry footnote 11, which is about
 * Russia; it is read as a misprint for 12, "Per thousand". The check: 0.0116 cents per thousand is 8.6
 * million marks to the dollar, and the reform's 1.8 million marks to the złoty times 5.18 złoty is 9.3.
 */
const PL_CENTS = [
	...[0.0516, 0.0489, 0.0256, 0.0212, 0.029, 0.0313],
	...[
		0.0327, 0.0286, 0.0236, 0.0262, 0.0249, 0.0237, 0.0185, 0.0135, 0.0127, 0.0095, 0.0065, 0.0057
	],
	...[0.0043, 0.0025, 0.0024, 0.0023, 0.0021, 0.0013],
	...[0.724, 0.42, 0.3546, 0.1113, 0.0502, 0.0234].map((x) => x / 1000)
];
const PL_CENTS_1924 = [0.0116, 0.0109, 0.0113, 0.0114].map((x) => x / 1000);
/** May 1924: still quoted in marks, after the złoty had begun on 29 April. */
const PL_CENTS_MAY_1924 = 0.0113 / 1000;
const MISPRINT =
	'The table’s footnote for these months, 11, is about Russia; it is read as a misprint for 12, “per thousand” marks. That fits the reform of April 1924, at 1.8 million marks to the złoty, or about 9.3 million to the dollar.';

export const PL_RATES: CuratedRates[] = [
	{
		currency: 'X-PLM',
		source: 'frb-1921',
		values: run(1921, 1, PL_1921),
		tier: 'C',
		note: MIDPOINT
	},
	{
		currency: 'X-PLM',
		source: 'frb-1928-01',
		values: run(1921, 7, fromCents(PL_CENTS)),
		tier: 'B',
		note: NEW_YORK
	},
	{
		currency: 'X-PLM',
		source: 'frb-1928-01',
		values: run(1924, 1, fromCents(PL_CENTS_1924)),
		tier: 'B',
		note: `${NEW_YORK} ${MISPRINT}`
	},
	{
		currency: 'X-PLL',
		source: 'frb-1928-01',
		values: run(1924, 5, [100 / PL_CENTS_MAY_1924 / MARKS_PER_ZLOTY]),
		tier: 'C',
		note: `The month’s average New York rate, still quoted in marks, divided by 1,800,000 marks to the złoty. ${MISPRINT}`
	},
	{
		currency: 'X-PLL',
		source: 'frb-1928-01',
		values: run(
			1924,
			6,
			fromCents([19.2928, 19.2465, 19.2254, 19.2188, 19.2181, 19.2074, 19.2035])
		),
		tier: 'B',
		note: NEW_YORK
	}
];

/**
 * The statistical office's wholesale index, January 1914 = 100, in the last week of each month: League of
 * Nations, Memorandum on Currency and Central Banks 1913–1925, vol. 1 (1926), Table VIII, p. 198. In
 * marks to April 1924, in złoty from May; the page gives both for three months ("The corresponding
 * figures for February, March and April are: 111.8, 110.4 and 109.0 respectively"), so the two are joined
 * by their mean ratio, 2,222,315, from which none is more than 0.05% away.
 */
const PL_IN_MARKS = [
	...[59231, 63445, 73729, 75106, 78634, 87694, 101587, 135786, 152365, 201326, 275647, 346353],
	...[544690, 859110, 988500, 1058920, 1125350, 1881410],
	...[3069970, 5294680, 7302200, 27380680, 67943700, 142300700],
	...[252167700, 248429600, 245277900, 242321800]
];
const PL_JOIN = average([248429600 / 111.8, 245277900 / 110.4, 242321800 / 109]);
const PL_IN_ZLOTY = [
	...PL_IN_MARKS.map((x) => x / PL_JOIN),
	...[104, 100.6, 102.3, 109.2, 112.4, 116.4, 116.6, 118.3]
];
const PL_WHOLESALE =
	'Wholesale prices, not what households paid: the statistical office’s index, for the last week of the month.';

export const PL_1920S_PRICES: MonthlyPrices = {
	source: 'lon-memorandum-1926-pl',
	values: run(1922, 1, PL_IN_ZLOTY),
	tier: () => 'C',
	note: () => PL_WHOLESALE
};

const PL_YEAR = (i: number) => average(PL_IN_ZLOTY.slice(12 * i, 12 * (i + 1)));
/** Poland's prices in 1922 and 1923, as a share of 1924's. */
export const PL_OF_1924: Record<number, number> = {
	1922: PL_YEAR(0) / PL_YEAR(2),
	1923: PL_YEAR(1) / PL_YEAR(2)
};
export const PL_YEAR_NOTE =
	'Wholesale prices, not what households paid: the average of the statistical office’s index for the last week of each month, joined to 1924. Source: the League of Nations’ Memorandum on Currency and Central Banks 1913–1925, table VIII, p. 198.';

// ── Greece, 1941–46 ───────────────────────────────────────────────────────────

/** Old drachmas in a new one, 11 November 1944. */
const OLD_DRACHMAS = 50e9;
/**
 * The Bank of Greece's general price index, "with 1938.09–1939.08 = 100 as the base year until November
 * 10, 1944 and 1938 = 100, onwards" (SEEMHN 2014, chapter on Greece, note 111, p. 140): workbook
 * Data_3_GREECE.xlsx, table GR7_M, column CK. In old drachmas throughout here. Across the reform the
 * two bases run on: 18.85 × 10¹² on 10 November 1944 is 377 in new drachmas, and the 11th has 380.
 *
 * December 1941 (CK40) repeats the year's average, 309.3 (DW7). That average needs 1,490.7, which
 * lies between November's 401 and January's 1,608. December 1944 is missing.
 */
const GR_1941 = 309.3;
const GR_1941_MONTHS = [125.5, 126.2, 128.5, 131.5, 142.8, 147.3, 162.03, 200.4, 321.2, 334.5, 401];
const GR_MONTHS = run(1941, 1, [
	...GR_1941_MONTHS,
	12 * GR_1941 - GR_1941_MONTHS.reduce((a, b) => a + b, 0),
	...[1608, 1859, 2468, 3246, 3707, 5133, 6560, 8315, 10202, 15192, 13259, 9902],
	...[8420, 7480, 8290, 10991, 11686, 13007, 17464, 19995, 27173, 40074, 76171, 102610],
	...[250854, 382552, 729009, 1462000, 3775000, 6039000],
	...[24474000, 109907000, 2208247000, 198630000000],
	394.6 * OLD_DRACHMAS,
	null,
	...[
		...[827.7, 699.5, 609.7, 808.5, 1126, 1169.1, 1066.3, 1079.7, 1562.3, 2459.8, 3917.4, 7422.7],
		...[15822.1, 13662.2, 13955.1, 14251.3, 14426.1, 14459.4],
		...[14418.1, 13979.2, 14435.7, 14879.1, 15431.3, 14550.1]
	].map((x) => x * OLD_DRACHMAS)
]);
const GR_INDEX = 'The Bank of Greece’s general price index.';

export const GR_PRICES: MonthlyPrices = {
	source: 'seemhn',
	values: GR_MONTHS,
	tier: () => 'C',
	note: () => GR_INDEX,
	own: new Map([
		[
			monthNumber(1941, 12),
			{
				note: `${GR_INDEX} The source repeats the year’s average, 309.3, for this month by mistake. This figure, 1,490.7, is worked out from that average and the other eleven months.`
			}
		],
		[
			monthNumber(1944, 11),
			{ note: `${GR_INDEX} The average from 11 November, when the new drachma began.` }
		]
	])
};

/** Fine gold in a sovereign, in troy ounces. */
export const SOVEREIGN_GOLD = 7.322381 / 31.1034768;

export const GR_RATES: CuratedRates[] = [
	{
		currency: 'X-GRR',
		source: 'seemhn',
		values: run(1941, 1, Array<number>(4).fill(152.5)),
		tier: 'C',
		note: 'The Bank of Greece’s official rate. The occupation began in April 1941; the official rate was 126.25 later that year, but gold sold at many times that.'
	},
	{
		// R-174. Table GR7_M, column CL: month-ends, "against the British gold sovereign traded on the Athens
		// money market" (p. 140). November 1944's 43.2 trillion is left out: the drachma was replaced on the 11th.
		currency: 'X-GRR',
		source: 'seemhn',
		values: new Map(
			[
				...run(1941, 5, [
					...[4930, 7400, 8000, 11220, 12130, 20800, 28650, 21130],
					...[
						21500, 21500, 37250, 50500, 59030, 58830, 130500, 196210, 217530, 352870, 273000, 151720
					],
					...[
						144350, 134710, 161320, 170500, 239625, 307175, 322240, 355230, 419120, 762400, 1253080
					],
					...[1562890, 3112000, 5520000, 14720000, 35700000, 102964000, 126260870, 364230769],
					...[2390846153, 18528000000, 2583111000000]
				])
			].map(([m, drachmas]) => [m, drachmas / SOVEREIGN_GOLD])
		),
		hub: 'XAU',
		market: true,
		tier: 'D',
		note: 'The price of a gold sovereign in Athens at the month’s end, at its 7.32 g of gold and the US price of gold, $35 an ounce (derived).'
	}
];

/**
 * Yearly averages on 1939 = 100.2 (the same table, DW5–DW9), put on the yearly cost of living at 1939.
 * The cost-of-living table's own 1941, twice 1940, is the mean of January to November.
 */
const GR_YEARS: Record<number, number> = { 1941: GR_1941, 1942: 6787.6, 1943: 28613.4 };
export const greekYears = (in1939: number): Record<number, number> =>
	Object.fromEntries(Object.entries(GR_YEARS).map(([y, v]) => [y, (v * in1939) / 100.2]));
export const GR_YEARS_NOTE =
	'From 1941 the figures are those of the Bank of Greece’s general price index (table GR 7_M), joined at 1939. The country was occupied from April 1941.';

// ── China, 1947–49 ────────────────────────────────────────────────────────────

/**
 * The dollar in Shanghai, "上海美汇市价及其指数表": the compilation of 1958, p. 117, re-read on the page
 * image on 2026-12-24. Fabi to 18 August 1948, then gold yuan.
 */
const CN_FABI = [
	...[6755, 12129, 14000, 16250, 27204, 36826, 43060, 42280, 51500, 87000, 109400, 149600],
	...[178900, 213250, 411154, 661154, 1166923, 2290000, 6430000, 10700000]
];
const CN_GOLD = [4.5, 9, 38.5, 75.7, 289, 1884.34, 8898.46, 813880, 23280000];
const SHANGHAI = 'Shanghai’s market rate, not the official one.';

export const CN_RATES: CuratedRates[] = [
	{
		currency: 'X-CNU',
		source: 'shanghai-prices-1958',
		values: run(1947, 1, CN_FABI),
		tier: 'C',
		note: SHANGHAI
	},
	{
		currency: 'X-CNG',
		source: 'shanghai-prices-1958',
		values: run(1948, 9, CN_GOLD),
		tier: 'C',
		note: SHANGHAI
	}
];

// ── Yearly rates ──────────────────────────────────────────────────────────────

/**
 * Guinea-Bissau's official rate (the BIS's averages) and what the parallel market asked over it (%).
 *
 * - 1988–90: World Bank, Program Completion Report on the Reconstruction Import Credits and the first
 *   adjustment credit (1992), table 1, p. 21. The months in Guimarães (1992), tables 20–22, average
 *   1,348, 2,417 and 2,700, within 0.5%.
 * - 1991 and 1992: CEsA, Documento de Trabalho 64 (2002), table IV, p. 12, "Diferencial
 *   oficial/paralelo da taxa de câmbio", read on the page image. It names no source, but its
 *   1986, 1989 and 1991 are Guimarães's, a thesis it cites elsewhere; so 1991 should cover January to
 *   August only, as there (inferred). 1993's is for five months.
 */
const GW_MARKET: [
	Year,
	official: number,
	premium: number,
	source: 'wb-gnb-1992' | 'cesa-64-2002'
][] = [
	[1988, 1109.71, 21.8, 'wb-gnb-1992'],
	[1989, 1810.15, 33.8, 'wb-gnb-1992'],
	[1990, 2185.46, 23.1, 'wb-gnb-1992'],
	[1991, 3658.61, 22, 'cesa-64-2002'],
	[1992, 6933.91, 8.1, 'cesa-64-2002']
];

/**
 * What a dollar cost on Guinea-Bissau's parallel market, 1977–86: Guimarães (1992), table 18, p. 135,
 * "Taxas de câmbio médias dos mercados oficial e paralelo", from the Ministry of Economy and Finance;
 * read on the page image. Its official column is the BIS's to within 3%.
 *
 * D to 1982, as the World Bank has "1 to 5 in 1980" (3529-GUB, para. 4.31), and in 1984 and 1985, when
 * it has "about 3-to-1" throughout (6361-GUB, para. 1.6). The two agree on 1983 and 1986.
 */
const GW_MINISTRY: [Year, official: string, parallel: string, premium: number, tier: Tier][] = [
	[1977, '33,70', '73,60', 118, 'D'],
	[1978, '35,00', '77,10', 120, 'D'],
	[1979, '34,00', '74,40', 119, 'D'],
	[1980, '33,80', '73,90', 119, 'D'],
	[1981, '38,40', '82,30', 114, 'D'],
	[1982, '40,00', '90,60', 127, 'D'],
	[1983, '41,80', '120,00', 187, 'C'],
	[1984, '105,11', '250,00', 138, 'D'],
	[1985, '160,47', '400,00', 149, 'D'],
	[1986, '203,92', '550,00', 170, 'C']
];

/**
 * 1976, estimated: no market rate was found (R-028 lists where). The official average (BIS) times the gap of
 * 1977, which stayed between 114 and 120% to 1981. The peso was tied to the escudo in both years, and Symes
 * calls it overvalued from its start in 1976.
 */
const GW_1976 = 30.2291 * (73.6 / 33.7);

/** 1987 by month (table 19, p. 136): 69% over the official average, where the World Bank's table has 41.1% and its text 68%. */
const GW_1987: [month: string, parallel: string][] = [
	['Janeiro', '716,79'],
	['Fevereiro', '728,84'],
	['Março', '740,90'],
	['Abril', '752,95'],
	['Maio', '765,00'],
	['Junho', '956,25'],
	['Julho', '815,00'],
	['Agosto', '937,00'],
	['Setembro', '1150,00'],
	['Outubro', '1200,00'],
	['Novembro', '1225,00'],
	['Dezembro', '1340,00']
];
const decimal = (s: string) => Number(s.replace(',', '.'));

/** The rows of 1977–87, checked against the thesis by `pnpm data:citations`. */
export const GW_MARKET_CITES = [
	{
		label: 'Guinea-Bissau, parallel rate 1976',
		cite: doc(
			'symes-guinea-bissau',
			'when the Guinean peso was exchanged at par for the escudo in 1976, the peso was overvalued'
		)
	},
	{
		label: 'Guinea-Bissau, parallel rate 1977–86',
		cite: book(
			'guimaraes-1992',
			135,
			GW_MINISTRY.map(
				([year, official, parallel, premium]) => `${year} ${official} ${parallel} ${premium},00`
			)
		)
	},
	{
		label: 'Guinea-Bissau, parallel rate 1987',
		cite: book(
			'guimaraes-1992',
			136,
			GW_1987.map(([, parallel]) => parallel)
		)
	}
];

/**
 * Japan's paper yen, 1877–85 (R-030): Clio Infra's silver yen per dollar times the average price of a
 * one-yen silver coin in paper money. Japan's prices of those years are in paper.
 *
 * - 1877–81: Shindo 1954, table II, p. 46, "Price of paper note per 1 yen silver coin".
 * - 1882–85: Droppers 1898, p. 162, "Average premium", 100 = par. His 1877–81 (p. 159) are 103.4, 100.2,
 *   121.2, 147.7 and 170.4. 1878's is a misprint: his text has 9 per cent.
 */
const JP_PAPER: [Year, silver: number, price: number, source: 'shindo-1954' | 'droppers-1898'][] = [
	[1877, 0.98352, 1.033, 'shindo-1954'],
	[1878, 1.07505, 1.099, 'shindo-1954'],
	[1879, 1.1215, 1.212, 'shindo-1954'],
	[1880, 1.0971, 1.477, 'shindo-1954'],
	[1881, 1.1109, 1.696, 'shindo-1954'],
	[1882, 1.0991, 1.57, 'droppers-1898'],
	[1883, 1.128, 1.265, 'droppers-1898'],
	[1884, 1.1247, 1.088, 'droppers-1898'],
	[1885, 1.1786, 1.058, 'droppers-1898']
];

const BLACK_MARKET_VE = 'The black market’s average for the year. The official rate was far lower';

/** Yearly averages that take the place of the databases'. */
export const INFLATION_FX: {
	id: CurrencyId;
	year: Year;
	value: number;
	source: string;
	tier: Tier;
	area: string;
	note: string;
}[] = [
	{
		// In place of Clio Infra's 1,806, which only November and December passed.
		id: 'X-ATK',
		year: 1921,
		value: average([...AT_1921, ...fromCents(AT_CENTS.slice(0, 6))]),
		source: 'frb-1928-01',
		tier: 'C',
		area: 'AT',
		note: 'The average of the twelve months’ New York rates. January to June are midpoints of the month’s lowest and highest rate.'
	},
	{
		// In place of Clio Infra's 1,124, which every month from June passed.
		id: 'X-PLM',
		year: 1921,
		value: average([...PL_1921, ...fromCents(PL_CENTS.slice(0, 6))]),
		source: 'frb-1928-01',
		tier: 'C',
		area: 'PL',
		note: 'The average of the twelve months’ New York rates. January to June are midpoints of the month’s lowest and highest rate.'
	},
	{
		id: 'X-CNU',
		year: 1947,
		value: average(CN_FABI.slice(0, 12)),
		source: 'shanghai-prices-1958',
		tier: 'C',
		area: 'CN',
		note: `The average of the twelve months. ${SHANGHAI}`
	},
	// In place of Clio Infra's 1,049, 5,618, 52,630 and 5,000, all below the year's own months.
	...(
		[
			['X-HUK', 1922, HU_CENTS, 6, 'HU'],
			['X-HUK', 1923, HU_CENTS, 18, 'HU'],
			['X-HUK', 1924, HU_CENTS, 30, 'HU'],
			['X-PLM', 1922, PL_CENTS, 6, 'PL']
		] as const
	).map(([id, year, cents, first, area]) => ({
		id,
		year,
		value: average(fromCents(cents.slice(first, first + 12))),
		source: 'frb-1928-01',
		tier: 'C' as const,
		area,
		note: 'The average of the twelve months’ New York rates. The rate moved so far within the year that a month is a better guide.'
	})),
	...JP_PAPER.map(([year, silver, price, source]) => ({
		id: 'JPY',
		year,
		value: silver * price,
		source,
		tier: 'C' as const,
		area: 'JP',
		note: `Paper yen, the money people used, which couldn’t be exchanged for silver at par until 1886. A silver yen cost ${price.toFixed(3)} in paper on average; a dollar was ${silver.toFixed(2)} silver yen.${year < 1879 ? ' These are paper dollars, which weren’t exchanged for gold from 1862 to 1878.' : ''}`
	})),
	{
		id: 'GWP',
		year: 1976,
		value: GW_1976,
		source: 'guimaraes-1992',
		tier: 'D',
		area: 'GW',
		note: 'An estimate, as no market rate was found for 1976: the official average, 30.2, plus the 118% more that a dollar cost on the parallel market in 1977. That gap hardly changed until 1981, and the peso was already overvalued when it replaced the escudo in 1976 (Symes, The banknotes of Guinea-Bissau).'
	},
	...GW_MINISTRY.map(([year, official, parallel, premium, tier]) => ({
		id: 'GWP',
		year,
		value: decimal(parallel),
		source: 'guimaraes-1992',
		tier,
		area: 'GW',
		note: `The parallel market’s average, as the Ministry of Economy recorded it: ${premium}% over the official ${decimal(official).toFixed(1)}.${year <= 1982 ? ' The World Bank put the gap wider, at five times the official rate in 1980.' : year === 1984 || year === 1985 ? ' The World Bank put it at about three times the official rate.' : ''}`
	})),
	{
		id: 'GWP',
		year: 1987,
		value: average(GW_1987.map(([, parallel]) => decimal(parallel))),
		source: 'guimaraes-1992',
		tier: 'C',
		area: 'GW',
		note: 'The average of the parallel market’s twelve months, as the Ministry of Economy recorded them: 69% over the official 559.0. It rose from 717 in January to 1,340 in December.'
	},
	...GW_MARKET.map(([year, official, premium, source]) => {
		const rate = official.toLocaleString('en', {
			maximumFractionDigits: 1,
			minimumFractionDigits: 1
		});
		const above = `plus the ${premium}% more that ${source === 'wb-gnb-1992' ? 'the World Bank' : 'a Lisbon study (CEsA, 2002)'} says a dollar cost there${year === 1991 ? ' from January to August' : ''}`;
		return {
			id: 'GWP',
			year,
			value: official * (1 + premium / 100),
			source,
			tier: 'C' as const,
			area: 'GW',
			note: `The parallel market’s rate: the official average, ${rate}, ${above}.`
		};
	}),
	// Harvard Growth Lab (2016), table B5.1, p. 30, "Average black market exchange rate VEF/USD" and
	// "Average strongest official FX exchange rate VEF/USD"; read on the page image, 2026-12-24.
	...(
		[
			[2012, 10.82, '4.30'],
			[2013, 35.17, '6.13'],
			[2014, 90.55, '6.30'],
			[2015, 517.85, '6.30']
		] as const
	).map(([year, value, official]) => ({
		id: 'VEF',
		year,
		value,
		source: 'growthlab-2016',
		tier: 'C' as const,
		area: 'VE',
		note: `${BLACK_MARKET_VE}: ${official} at its strongest.`
	}))
];
