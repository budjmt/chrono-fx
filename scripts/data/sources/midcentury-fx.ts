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
 * Indonesia 1962–66 (R-172, 2026-12-28): what a dollar of rubber exports earned, certificates and premiums
 * included, by Pitt's yearly averages. 1967: the central bank's certificate (B.E.) rate, the mean of the months. Reinhart and Rogoff have the official rates, at which little was paid: 45,
 * 250 from April 1964, and 10 new rupiah from December 1965.
 */
import { book, citeText, read, type Citation } from '../cite.js';
import type { CurrencyId, Tier } from '../../../src/lib/domain/types.js';
import { HIGH_INFLATION_NOTE } from '../curation.js';
import { RUPIAH_BE_1967, RUPIAH_BE_NOTE, WB_RUPIAH_1967 } from './rupiah-1967.js';
import { run } from './older-inflations.js';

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

// ── Indonesia, 1962–67 ────────────────────────────────────────────────────────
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
/** 75 on 9 June 1966, in the issue of 18 July; between 120 and 130 in October. */
const RUPIAH_COMMERCE_1966 = commerce('7 November 1966', 25, '1966-11-07_72_45', [
	'The free market rate for export bonuses has been fluctuating between Rp. 120 and Rp. 130 per U.S. dollar'
]);
const RUPIAH_CERTIFICATES_1964 = commerce(
	'18 January 1965',
	34,
	'1965-01-18_71_3',
	'SPP’s could be purchased through private channels in late November at Rp. 5,000 per U.S. dollar'
);
const RUPIAH_CERTIFICATES_1965 = commerce(
	'5 July 1965',
	25,
	'1965-07-05_71_27',
	'At the end of April, private sales of SPP’s were being made at 27 times the transaction rate of Rp. 250 per U.S. dollar, or Rp. 6,750 per U.S. dollar'
);
const RUPIAH_BONUS_1966 = commerce(
	'18 July 1966',
	34,
	'1966-07-18_72_29',
	'The value of export bonuses was estimated at Rp. 75 per U.S. dollar on June 9'
);
const RUPIAH_TREASURY = read(
	'US Treasury, Treasury Reporting Rates of Exchange as of March 31, 1964, Amendment no. 1',
	'https://www.govinfo.gov/content/pkg/GOVPUB-T63_100-3465e27acacbf9fdf8a34d53fa976aac/pdf/GOVPUB-T63_100-3465e27acacbf9fdf8a34d53fa976aac.pdf',
	'Effective April 23, 1964 the Rate of Exchange for Indonesia was changed from 314.6 to 516.9'
);
/** Read on the page images of the NBER's copy: table 5.10, p. 201; its notes and the choice of rubber, pp. 199–200. */
const PITT_URL = 'https://www.nber.org/system/files/chapters/c8734/c8734.pdf';
const PITT = read(
	'Pitt, M. M. (1981). Alternative trade strategies and employment in Indonesia. In Trade and Employment in Developing Countries, vol. 1. University of Chicago Press, table 5.10, p. 201',
	PITT_URL,
	'Exchange Rates, Variously Defined and Adjusted, Annual Averages, 1950–72'
);
const PITT_RUBBER = read(
	'Pitt (1981), pp. 199–200',
	PITT_URL,
	'the rubber exchange rate is an adequate proxy for an average EER, weighted by the value of exports'
);
export const RUPIAH_DECREE_1965 = read(
	'Indonesia, Peraturan Presiden no. 20 of 1965, articles 1, 3 and 6',
	'https://peraturan.bpk.go.id/Read/73335/Perpres%20No.20%20Tahun%201965.pdf',
	[
		'disamping Nilai Traksaksi Rupiah yang berjumlah US $ 1,- = Rp. 250,-',
		'ditetapkan sebesar Rp. 9.750,- (sembilan ribu tujuh ratus lima puluh rupiah) untuk tiap US $ 1,- hasil f.o.b. netto dari ekspor'
	]
);
const RUPIAH_GATT_1962 = read(
	'GATT, Consultations under Article XVIII:12(b) with Indonesia, BOP/26, 15 May 1963, p. 3',
	'https://www.wto.org/gatt_docs/English/SULPDF/90360133.pdf',
	'Exporters have been granted the use of 15 per cent of foreign currency earnings of all exports except petroleum'
);
/** Rupiah per dollar of rubber exports, and on the free market: columns 1 and 4. Old rupiah to 1965, then new. */
const RUBBER: Record<number, [exports: number, free: number]> = {
	1962: [136.5, 760.42],
	1963: [320.55, 1456],
	1964: [788.35, 3004],
	1965: [2683, 14_083],
	1966: [36, 105.67]
};
const rupiah = (
	id: CurrencyId,
	year: number,
	how: string,
	cites: Citation[],
	per = 1
): MidcenturyRate => {
	const [value, free] = RUBBER[year]!;
	const market = free / per;
	return {
		id,
		year,
		value: value / per,
		source: 'pitt-1981',
		tier: 'D',
		note: `What a dollar of rubber exports earned, averaged over the year, with certificates and premiums; rubber stands for exports as a whole. ${how} On the free market a dollar cost about ${market >= 1000 ? Math.round(market).toLocaleString('en-GB') : Number(market.toPrecision(3))}. ${[PITT, ...cites].map(citeText).join(' ')}`
	};
};
const CERTIFICATES_1965 =
	'Until 20 December exporters got 250 old rupiah and certificates, which sold for 27 times that in April, and sold the dollars they could keep for more still. From 21 December they got 10,000 old rupiah, or 10 new.';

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

/** The same rates by month, for Taiwan's period of high inflation (R-193). */
export const TAIPEI_MARKET_MONTHS = new Map([
	...run(1946, 6, MARKET[1946]!),
	...run(1947, 1, MARKET[1947]!.slice(0, 2)),
	...run(1947, 6, MARKET[1947]!.slice(2)),
	...run(1948, 1, MARKET[1948]!),
	...run(1949, 1, MARKET[1949]!)
]);
export const BANK_OF_TAIWAN_MONTHS = new Map([
	...run(1949, 6, BANK[1949]!),
	...run(1950, 1, BANK[1950]!)
]);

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
	source: 'lin-2013' | 'imf-fx' | 'un-syb-1955-fx' | 'pitt-1981' | 'wb-as143a';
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
	rupiah(
		'X-IDP',
		1962,
		'The official rate was 45, but from 5 March exporters could sell certificates for 15% of their dollars to the highest bidder.',
		[RUPIAH_GATT_1962]
	),
	rupiah(
		'X-IDP',
		1963,
		'The official 45 stayed on paper after 26 May, when exporters began to get 315 and could keep some of their dollars.',
		[RUPIAH_DECREE_1963]
	),
	rupiah(
		'X-IDP',
		1964,
		'From 17 April exporters got 250, and certificates for a fifth of their dollars, whose price went from 1,350 to 5,000 by late November.',
		[RUPIAH_DECREE_1964]
	),
	rupiah('X-IDP', 1965, CERTIFICATES_1965, [RUPIAH_DECREE_1965]),
	rupiah('IDR', 1965, CERTIFICATES_1965, [RUPIAH_DECREE_1965], 1000),
	rupiah(
		'IDR',
		1966,
		'The official rate was 10, but exporters also got certificates for part of their dollars, worth 75 to 130 to the dollar from June to October.',
		[RUPIAH_COMMERCE_1966]
	),
	{
		id: 'IDR',
		year: 1967,
		value: mean(RUPIAH_BE_1967),
		source: 'wb-as143a',
		tier: 'C',
		note: `${RUPIAH_BE_NOTE} This is the average of the twelve months. Rubber exporters earned less, 103 on average (Pitt 1981), as part of their dollars was taken at 10 until July and taxed after. ${citeText(WB_RUPIAH_1967)}`
	}
];

export const MIDCENTURY_FX_CITES: { label: string; cite: Citation }[] = [
	{ label: 'TWD 1949–53, the Bank of Taiwan’s rate', cite: LIN_BANK },
	{ label: 'TWD 1950, the certificates', cite: LIN_CERTIFICATES },
	{ label: 'X-TWL 1946–49, the Taipei market', cite: LIN_MARKET },
	{ label: 'TWD 1957–58, the government’s rate', cite: IMF_1958 },
	{ label: 'TWD 1959–60, the government’s rate', cite: IMF_1960 },
	{ label: 'LKR 1948 (UN)', cite: UN_CEYLON },
	{ label: 'X-IDP, IDR 1962–66, rubber exports', cite: PITT },
	{ label: 'X-IDP 1962, certificates', cite: RUPIAH_GATT_1962 },
	{ label: 'IDR 1967, the central bank’s rates', cite: WB_RUPIAH_1967 },
	{ label: 'X-IDP, IDR 1962–66, rubber for all exports', cite: PITT_RUBBER },
	{ label: 'X-IDP 1964, certificates in November', cite: RUPIAH_CERTIFICATES_1964 },
	{ label: 'X-IDP 1965, certificates in April', cite: RUPIAH_CERTIFICATES_1965 },
	{ label: 'IDR 1965, the decree', cite: RUPIAH_DECREE_1965 },
	{ label: 'IDR 1966, export bonuses in June', cite: RUPIAH_BONUS_1966 },
	{ label: 'IDR 1966, export bonuses in October', cite: RUPIAH_COMMERCE_1966 },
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
