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
 * Ceylon 1948: the UN's table of exchange rates, from data the IMF supplied.
 *
 * Indonesia 1963–64 (R-172, 2026-12-28): what a visitor's dollar bought, and an exporter's brought in all, by
 * days, instead of the official 45 that Reinhart and Rogoff keep to March 1964 and the 250 they have after it.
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

// ── Indonesia, 1963–64 ────────────────────────────────────────────────────────
const commerce = (date: string, page: number, item: string, quote: string | string[]) =>
	read(
		`US Department of Commerce, International Commerce, ${date}, p. ${page}`,
		`https://archive.org/details/sim_international-commerce_${item}`,
		quote
	);
/** Exports (article 1) and services (article 2), from 27 May 1963 (article 7). */
export const RUPIAH_DECREE_1963 = read(
	'Indonesia, Peraturan Presiden no. 5 of 1963, articles 1, 2 and 7',
	'https://pasal.id/peraturan/perpres/perpres-no-5-tahun-1963',
	[
		'270 Rupiah untuk satu US Dollar hasil f.o.b. dari ekspor',
		'di samping nilai resmi (US $ 1. = Rp. 45, -)',
		'Peraturan Presiden ini mulai berlaku pada tanggal 27 Mei 1963'
	]
);
export const RUPIAH_DECREE_1964 = read(
	'Indonesia, Peraturan Presiden no. 13 of 1964, articles 1, 2 and 6, and explanation',
	'https://peraturan.bpk.go.id/Read/73359/Perpres%20No.13%20Tahun%201964.pdf',
	[
		'perangsang ekspor yang berjumlah 20 persen dari jumlah hasil f.o.b. ekspornya dalam valuta asing',
		'Peraturan Presiden ini mulai berlaku pada tanggal 17 April 1964',
		'nilai transaksi yang berlaku menurut peraturan sekarang, yakni Rp. 315,- per 1 US.$.'
	]
);
export const RUPIAH_COMMERCE_1963 = commerce('24 June 1963', 22, '1963-06-24_69_25', [
	'became effective on May 27',
	'After deduction of the retensi, the effective exchange rate for exports is 315 rupiahs per U.S. dollar (the official rate plus an incentive of 270 rupiahs per U.S. dollar)'
]);
export const RUPIAH_COMMERCE_1964 = commerce('25 May 1964', 20, '1964-05-25_70_21', [
	'receive rupiah for the f.o.b. value of his exports at the rate of 520 rupiah per U.S. dollar',
	'A new hard currency buying rate of 520 rupiah per U.S. dollar also was established for short-stay visa holders, tourists, and diplomats. This compares to the former rate of 315 rupiah per U.S. dollar'
]);
const RUPIAH_TREASURY = read(
	'US Treasury, Treasury Reporting Rates of Exchange as of March 31, 1964, Amendment no. 1',
	'https://www.govinfo.gov/content/pkg/GOVPUB-T63_100-3465e27acacbf9fdf8a34d53fa976aac/pdf/GOVPUB-T63_100-3465e27acacbf9fdf8a34d53fa976aac.pdf',
	'Effective April 23, 1964 the Rate of Exchange for Indonesia was changed from 314.6 to 516.9'
);
/** Days at 45, then 315 from 27 May 1963; days at 315, then 520 from 17 April 1964. */
const RUPIAH_1963 = (146 * 45 + 219 * 315) / 365;
const RUPIAH_1964 = (107 * 315 + 259 * 520) / 366;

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
	source: 'lin-2013' | 'imf-fx' | 'un-syb-1955-fx' | 'us-commerce-rupiah';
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
		id: 'X-IDP',
		year: 1963,
		value: RUPIAH_1963,
		source: 'us-commerce-rupiah',
		tier: 'D',
		note: `The average by days (derived): the official 45 to 26 May, then 315, as exporters and visitors were paid 270 rupiah on top of it for each dollar. The official rate stayed on paper. On the parallel market a dollar cost about 1,460. ${citeText(RUPIAH_DECREE_1963)}`
	},
	{
		id: 'X-IDP',
		year: 1964,
		value: RUPIAH_1964,
		source: 'us-commerce-rupiah',
		tier: 'D',
		note: `The average by days (derived): 315 to 16 April, then 520. That is what visitors and diplomats were paid for a dollar, and about what exporters made: 250, and certificates for a fifth of their dollars that sold at 1,350 at first. Importers of the most needed goods paid 250. On the parallel market a dollar cost about 3,000. ${citeText(RUPIAH_DECREE_1964)}`
	}
];

export const MIDCENTURY_FX_CITES: { label: string; cite: Citation }[] = [
	{ label: 'TWD 1949–53, the Bank of Taiwan’s rate', cite: LIN_BANK },
	{ label: 'TWD 1950, the certificates', cite: LIN_CERTIFICATES },
	{ label: 'X-TWL 1946–49, the Taipei market', cite: LIN_MARKET },
	{ label: 'TWD 1957–58, the government’s rate', cite: IMF_1958 },
	{ label: 'TWD 1959–60, the government’s rate', cite: IMF_1960 },
	{ label: 'LKR 1948 (UN)', cite: UN_CEYLON },
	{ label: 'X-IDP 1963, the decree', cite: RUPIAH_DECREE_1963 },
	{ label: 'X-IDP 1963, 315 to the dollar', cite: RUPIAH_COMMERCE_1963 },
	{ label: 'X-IDP 1964, the decree', cite: RUPIAH_DECREE_1964 },
	{ label: 'X-IDP 1964, 520 to the dollar', cite: RUPIAH_COMMERCE_1964 },
	{ label: 'X-IDP 1964, the US Treasury', cite: RUPIAH_TREASURY },
	{
		label: 'X-IDP 1964, the IMF’s own books at 315',
		cite: book('imf-ar-1964', 152, ['Indonesian rupiah', '315.000'])
	}
];
