/**
 * Single years of the 1940s and 1950s that no database has, or has at another rate than trade paid
 * (R-011, R-014; docs/research/m0-data-sources.md, 2026-12-24).
 *
 * Taiwan: Lin Zi-Xin (林子新, 2013), doctoral thesis, National Taiwan University, appendix table 5,
 * pp. 253–258, read from the page images. Taiwan money for one US dollar, month by month.
 *
 * - New Taiwan dollar, 1949, 1950 and 1953: the Bank of Taiwan's selling rate, the mean of the months.
 *   The table marks some months: "加網底者系代購結匯證價格，加底線者系外幣寄存證價格" (p. 258). So from
 *   February 1950 the figures are the prices at which the Bank sold exchange certificates (shaded) and,
 *   from May to July, foreign-currency deposit certificates (underlined), not the 5.00 of January. They
 *   are averaged together because they are what a buyer paid the Bank that month. The IMF's 10.30 for
 *   1950 and 18.78 for 1953 are the last month's.
 * - Old Taiwan dollar, 1946–49: the Taipei market's selling rate, the mean of the months printed. The
 *   Bank's rate stood still for months while the market moved. Rated D: the table's wholesale prices
 *   (1937 = 100) more than doubled in each of these years.
 *
 * New Taiwan dollar, 1957–60: the IMF's period averages (.cache/sources/imf-er-1948-1962.csv), the
 * rate private traders paid. The Penn World Table's 24.78 and 36.38 were the government's own rates.
 *
 * Ceylon 1948, Uruguay 1949 and 1951: the UN's table of exchange rates, from data the IMF supplied.
 */
import { book, citeText, read, type Citation } from '../cite.js';
import type { CurrencyId, Tier } from '../../../src/lib/domain/types.js';
import { HIGH_INFLATION_NOTE } from '../curation.js';

const LIN =
	'Lin Zi-Xin (2013), Encompassing Villages with Cities (doctoral thesis, National Taiwan University), appendix table 5';
const LIN_URL = 'https://tdr.lib.ntu.edu.tw/bitstream/123456789/6211/1/ntu-102-1.pdf';
const lin = (page: string, quote: string | string[]) => read(`${LIN}, ${page}`, LIN_URL, quote);

const LIN_BANK = lin('p. 258', '美匯官價指臺銀當月月底賣價');
const LIN_CERTIFICATES = lin('p. 258', '加網底者系代購結匯證價格，加底線者系外幣寄存證價格');
const LIN_MARKET = lin('p. 258', '美匯市價指臺北市成交賣價');

const IMF_1958 = book(
	'imf-ar-1958',
	138,
	'An official selling rate of NT$24.78 per U.S. dollar was established'
);
const IMF_1960 = book('imf-ar-1960', 129, [
	'new official selling rate of NT$36.38 per U.S. dollar is confined to government',
	'all other purchasers of exchange are required to surrender an exchange certificate'
]);

const UN_CEYLON = book('un-syb-1955', 462, ['Ceylon (Rupee)', '30.22']);
const UN_URUGUAY = book('un-syb-1955', 462, ['Uruguay (Peso)', '65.83', '32.26']);

const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
const times = (n: number, v: number): number[] => Array<number>(n).fill(v);

/** The Bank of Taiwan's selling rate by month, new Taiwan dollars per US dollar. */
const BANK: Record<number, number[]> = {
	1949: times(7, 5), // June to December
	1950: [5, 7.5, 7.55, 8, 8.35, 9.85, 10.35, 10.35, ...times(4, 10.3)],
	1953: [...times(8, 15.65), ...times(4, 18.78)]
};

/** The Taipei market's selling rate by month, old Taiwan dollars per US dollar; months printed blank left out. */
const MARKET: Record<number, number[]> = {
	1946: [103, 105, 110, 120, 138, 160, 240], // June to December
	1947: [275, 650, 800, 750, 780, 1060, 1350, 1850, 1850], // no March, April or May
	1948: [1960, 2290, 2650, 3350, 3850, 6100, 7000, 7350, 7600, 21500, 18000, 33000],
	1949: [42000, 59000, 73500, 165000, 233000] // January to May
};

/** The IMF's yearly averages, which the pipeline otherwise reads only to 1956. */
const TRADE: Record<number, number> = {
	1957: 30.8538,
	1958: 35.0811,
	1959: 39.465,
	1960: 39.7258
};

export interface MidcenturyRate {
	id: CurrencyId;
	year: number;
	value: number;
	source: 'lin-2013' | 'imf-fx' | 'un-syb-1955-fx';
	tier: Tier;
	note: string;
}

const bankNote: Record<number, string> = {
	1949: 'The Bank of Taiwan’s selling rate from June, when this dollar began: 5 to the US dollar in every month. On the Taipei market a dollar cost 5.80 in June and 9.10 in December.',
	1950: `The Bank of Taiwan’s selling rate, the average of the year’s months: 5 in January, then the price of the certificates it sold foreign money through, 7.50 in February and 10.30 in December. On the Taipei market a dollar cost 10.77 on average. ${citeText(LIN_CERTIFICATES)}`,
	1953: 'The Bank of Taiwan’s selling rate, the average of the year’s months: 15.65 to August, 18.78 from September, with a defence tax of a fifth.'
};

const marketNote: Record<number, string> = {
	1946: 'from June to December. The Bank of Taiwan’s own rate was 67.34 in June and 95.72 in December.',
	1947: 'without March, April and May, for which none is printed. The Bank of Taiwan’s own rate rose from 185 to 1,000.',
	1948: 'over the year. The Bank of Taiwan’s own rate was well below it for most of the year.',
	1949: 'from January to May: the new dollar replaced this one on 15 June. The Bank of Taiwan’s own rate averaged 56,864.'
};

const TRADE_NOTE = `The rate private importers and exporters dealt at, averaged over the year. The government bought its dollars more cheaply: at 24.78, then at 36.38.`;

export const MIDCENTURY_FX: MidcenturyRate[] = [
	...Object.entries(BANK).map(([y, months]) => ({
		id: 'TWD',
		year: Number(y),
		value: mean(months),
		source: 'lin-2013' as const,
		tier: 'C' as Tier,
		note: `${bankNote[Number(y)]} ${citeText(LIN_BANK)}`
	})),
	...Object.entries(MARKET).map(([y, months]) => ({
		id: 'X-TWL',
		year: Number(y),
		value: mean(months),
		source: 'lin-2013' as const,
		tier: 'D' as Tier,
		note: `The Taipei market’s rate, the average of its months ${marketNote[Number(y)]} ${HIGH_INFLATION_NOTE} ${citeText(LIN_MARKET)}`
	})),
	...Object.entries(TRADE).map(([y, value]) => ({
		id: 'TWD',
		year: Number(y),
		value,
		source: 'imf-fx' as const,
		tier: (y === '1960' ? 'B' : 'C') as Tier,
		note: `${TRADE_NOTE} ${citeText(Number(y) < 1959 ? IMF_1958 : IMF_1960)}`
	})),
	{
		id: 'LKR',
		year: 1948,
		value: 100 / 30.22,
		source: 'un-syb-1955-fx',
		tier: 'B',
		note: `The UN’s average for the year, 30.22 US cents a rupee. ${citeText(UN_CEYLON)}`
	},
	{
		id: 'X-UYN',
		year: 1949,
		value: 100 / 65.83,
		source: 'un-syb-1955-fx',
		tier: 'C',
		note: `The basic official buying rate, 65.83 US cents all year, one of several. Goods were traded at these. On the free market, for private services and transfers, a dollar cost 3.10 pesos, twice as much. ${citeText(UN_URUGUAY)}`
	},
	{
		id: 'X-UYN',
		year: 1951,
		value: 100 / 65.83,
		source: 'un-syb-1955-fx',
		tier: 'C',
		note: `The basic official buying rate, 65.83 US cents, one of several. The selling rate was 52.63 cents and the free market’s 41.67, so a dollar could cost 2.40 pesos. From 1952 the app has the free rate. ${citeText(UN_URUGUAY)}`
	}
];

export const MIDCENTURY_FX_CITES: { label: string; cite: Citation }[] = [
	{ label: 'TWD 1949–53, the Bank of Taiwan’s rate', cite: LIN_BANK },
	{ label: 'TWD 1950, the certificates', cite: LIN_CERTIFICATES },
	{ label: 'X-TWL 1946–49, the Taipei market', cite: LIN_MARKET },
	{ label: 'TWD 1957–58, the government’s rate', cite: IMF_1958 },
	{ label: 'TWD 1959–60, the government’s rate', cite: IMF_1960 },
	{ label: 'LKR 1948 (UN)', cite: UN_CEYLON },
	{ label: 'X-UYN 1949 (UN)', cite: UN_URUGUAY }
];
