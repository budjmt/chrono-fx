/**
 * Exchange rates from the League of Nations' Statistical Year-Books, for years no database has (or
 * has right), read from the page scans:
 *   - 1929, table 107 (pp. 231–232): yearly averages in New York for 1921–29, in US cents.
 *   - 1938/39, table 120 b) (pp. 227–230), and 1942/44, table 96 b) (pp. 208–210): yearly averages
 *     for 1928–44, as a percentage of each currency's gold parity in 1929. A currency's value in US
 *     cents is its parity times its percentage over the dollar's, which the same table gives.
 *   - 1942/44, table 96 a) (p. 207): yearly averages for 1940 and 1941, in US cents.
 *   - The rates fixed in occupied Europe (1942/44, pp. 201–202), and the currencies held to another
 *     (1938/39, p. 223; 1941/42, pp. 183–184).
 * About 30 currencies that we also have from others were compared for 1921–44: they agree within 3%
 * in nearly every year, and the exceptions showed errors in Clio Infra and the BIS (see FX_EXCLUDE,
 * CLIO_UNITS and docs/research/data-backlog.md).
 */
import type { CurrencyId, Tier } from '../../../src/lib/domain/types.js';

export type LonSource = 'lon-fx-1929' | 'lon-fx-1938-39' | 'lon-fx-1941-42' | 'lon-fx-1942-44';

export interface LonRate {
	id: CurrencyId;
	year: number;
	/** Units per US dollar. */
	value: number;
	tier: Tier;
	source: LonSource;
	note: string;
}

/** The dollar's gold value, as a percentage of 1929's (pp. 228 and 209). */
const DOLLAR: Record<number, number> = {
	...Object.fromEntries([1928, 1929, 1930, 1931, 1932].map((y) => [y, 100])),
	...{ 1933: 80.7, 1934: 59.6, 1935: 59.4, 1936: 59.2 },
	...Object.fromEntries([1937, 1938, 1939, 1940, 1941, 1942, 1943, 1944].map((y) => [y, 59.1]))
};

interface Row {
	id: CurrencyId;
	from: number;
	values: (number | null)[];
	/** Yearly notes, from the tables' footnotes. */
	notes?: Record<number, string>;
	weaker?: Record<number, Tier>;
}

/** US cents per unit in New York, 1929 yearbook. */
const CENTS_1929: (Row & { page: number })[] = [
	{ id: 'BOL', page: 231, from: 1921, values: [22.9, 25.9, 31.8, 29.7, 33.8, 34.1, 34.4] },
	{ id: 'COP', page: 231, from: 1922, values: [92.4, 95.8, 98.7, 98] },
	{ id: 'CRC', page: 231, from: 1921, values: [22.6, 23, 22.1, 24.6, 25, 25, 25] },
	{
		id: 'ECS',
		page: 231,
		from: 1921,
		values: [27.3, 23.4, 26.4, 20.2, 22, 20.1],
		notes: {
			1921: 'From July to December.',
			1923: 'Not always the free market’s rate.',
			1924: 'Not always the free market’s rate.'
		},
		weaker: { 1923: 'C', 1924: 'C' }
	},
	{
		// Quoted in libras of 10 soles.
		id: 'PES',
		page: 232,
		from: 1922,
		values: [384.6, 416, 409.6, 405.9, 375.1, 374.4].map((x) => x / 10),
		notes: Object.fromEntries(
			[1922, 1923, 1924, 1925, 1926, 1927].map((y) => [
				y,
				'The table has the Peruvian libra, of 10 soles.'
			])
		)
	},
	{ id: 'TRL', page: 232, from: 1925, values: [53] }
];

/** US cents per unit, 1942/44 yearbook, p. 207. */
const CENTS_1940: Row[] = [
	{ id: 'BOL', from: 1940, values: [2.56, 2.31] },
	{ id: 'CRC', from: 1940, values: [17.79, 17.79] },
	{ id: 'CUP', from: 1940, values: [90, 97.5] },
	{ id: 'IRR', from: 1940, values: [5.84, 5.09] },
	{ id: 'PES', from: 1940, values: [16.79, 15.68] },
	{ id: 'SVC', from: 1940, values: [40, 40] },
	{ id: 'THB', from: 1940, values: [35.15, 36.96] },
	{
		id: 'TRL',
		from: 1940,
		values: [72.59, 76.08],
		notes: {
			1940: 'From April, sellers of foreign money got 40% more than this.',
			1941: 'From January to June. Sellers of foreign money got 40% more than this.'
		},
		weaker: { 1940: 'C', 1941: 'C' }
	},
	{ id: 'VEB', from: 1940, values: [29, 26.37] },
	{
		id: 'BGO',
		from: 1940,
		values: [1.2, 1.22],
		notes: { 1941: 'From January to June.' },
		weaker: { 1940: 'C', 1941: 'C' }
	}
];

/** Percentages of the 1929 gold parity, which is in US cents of 1929. */
const PERCENT: (Row & { page: string; parity: number })[] = [
	{
		id: 'BOL',
		page: '208',
		parity: 36.5,
		from: 1928,
		values: [
			...[97, 98.3, 97.1, 89, 58.1, 46.7, 41.5, 39.9, 21.6, 9.8, 6.2, 5],
			...[null, null, 3.5, 3.8, 3.8]
		],
		notes: {
			1935: 'The official rate. The free one was about four times as many bolivianos to the dollar.',
			1936: 'The official rate. The free one was about four times as many bolivianos to the dollar.',
			1937: 'From January to September.',
			1938: 'From March to December.'
		},
		weaker: { 1935: 'D', 1936: 'D', 1937: 'C', 1938: 'C' }
	},
	{
		id: 'CRC',
		page: '208',
		parity: 25,
		from: 1928,
		values: [
			...[100, 100, 100, 100, 90.8, 70.6, 56.1, 41.3, 38.7, 42, 42, 42],
			...[null, null, 42, 42, 42]
		]
	},
	{ id: 'CUP', page: '209', parity: 100, from: 1939, values: [56.9] },
	{
		id: 'PES',
		page: '209',
		parity: 40,
		from: 1928,
		values: [
			...[99.3, 100, 91.4, 69.7, 57.9, 37.4, 34.8, 36, 37.1, 37.7, 33.8, 28],
			...[null, null, 22.7, 22.7, 22.7]
		]
	},
	{ id: 'SVC', page: '209', parity: 50, from: 1935, values: [47.4] },
	{ id: 'SVC', page: '209', parity: 50, from: 1942, values: [47.3, 47.3, 47.3] },
	{ id: 'VEB', page: '209', parity: 19.3, from: 1935, values: [80.1] },
	{
		id: 'VEB',
		page: '209',
		parity: 19.3,
		from: 1937,
		values: [91.8, 95.9, 96.5, null, null, 88.7, 91.4, 91.4]
	},
	{
		id: 'IRR',
		page: '209',
		parity: 8.931,
		from: 1932,
		values: [41.3, 41.9, 42, 41.3, 39.7, 40.6, 40.2, 36.6, null, null, 19.7, 20.3, 20.3]
	},
	{
		id: 'THB',
		page: '210',
		parity: 44.24,
		from: 1928,
		values: [102.2, 100.9, 99.5, 100.4, 81.7, 68.7, 62.3, 60.3, 60.9, 60.4, 59.8, 54.3]
	},
	{ id: 'X-AUP', page: '230', parity: 486.66, from: 1928, values: [99.3, 98.8, 94.2, 72.2, 57.5] }
];

/** The Reichsmark's last official value, 2.50 to the dollar (1942/44, p. 201). */
const RM = 2.5;
const OCCUPIED =
	'Set by the occupiers against the Reichsmark, and taken to the dollar at the mark’s last official rate (2.50). Nobody could change money at it outside German control.';

/** Rates fixed by law or agreement: units per dollar. */
const FIXED: {
	id: CurrencyId;
	years: [from: number, to: number];
	perUsd: number;
	tier: Tier;
	source: LonSource;
	page: string;
	what: string;
}[] = [
	...(
		[
			['DKK', 1941, 1941, 1 / 0.48, '1 krone = 0.48 RM'],
			['DKK', 1942, 1944, 1 / 0.522, '1 krone = 0.522 RM'],
			['NOK', 1941, 1944, 1 / 0.57, '1 krone = 0.57 RM'],
			['NLG', 1941, 1944, 1 / 1.327, '1 gulden = 1.327 RM'],
			['BEF', 1941, 1944, 12.5, '1 belga (5 francs) = 0.40 RM'],
			['LUF', 1944, 1944, 10, '1 franc = 0.10 RM'],
			['X-FRF-1795', 1941, 1944, 20, '1 franc = 0.05 RM'],
			['X-RM', 1942, 1944, 1, 'its last official rate']
		] as const
	).map(([id, from, to, perMark, what]) => ({
		id,
		years: [from, to] as [number, number],
		perUsd: perMark * RM,
		tier: 'D' as Tier,
		source: 'lon-fx-1942-44' as const,
		page: '201–202',
		what:
			id === 'X-RM'
				? 'The mark’s last official rate, 2.50 to the dollar. No one traded the two after 1941.'
				: `${what}. ${OCCUPIED}`
	})),
	...(['X-DZF-1848', 'MAF'] as const).flatMap((id) => [
		{
			id,
			years: [1941, 1942] as [number, number],
			perUsd: 43.8,
			tier: 'D' as Tier,
			source: 'lon-fx-1942-44' as const,
			page: '201',
			what: 'French North Africa had the franc’s last official rate, 43.80 to the dollar, until the landings of November 1942.'
		},
		{
			id,
			years: [1943, 1944] as [number, number],
			perUsd: 50,
			tier: 'C' as Tier,
			source: 'lon-fx-1942-44' as const,
			page: '202',
			what: 'Set by the Allies in French North Africa: 50 francs to the dollar from February 1943, after 75.'
		}
	]),
	{
		id: 'X-BCF',
		years: [1941, 1944],
		perUsd: 176.625 / 4.035,
		tier: 'B',
		source: 'lon-fx-1942-44',
		page: '201',
		what: 'The Belgian Congo’s franc was held at 176.6 to the pound sterling (about 43.8 to the dollar) from 1940.'
	},
	{
		id: 'ISJ',
		years: [1940, 1944],
		perUsd: 6.51,
		tier: 'B',
		source: 'lon-fx-1941-42',
		page: '184',
		what: 'Iceland’s króna was held at 6.51 to the US dollar from September 1939.'
	}
];

export function lonFx(): LonRate[] {
	const out: LonRate[] = [];
	const add = (
		r: Row,
		source: (year: number) => LonSource,
		cents: (v: number, year: number) => number,
		what: (v: number, year: number) => string
	) =>
		r.values.forEach((v, i) => {
			if (v === null) return;
			const year = r.from + i;
			const extra = r.notes?.[year];
			out.push({
				id: r.id,
				year,
				value: 100 / cents(v, year),
				tier: r.weaker?.[year] ?? 'B',
				source: source(year),
				note: `${what(v, year)}${extra ? ` ${extra}` : ''}`
			});
		});
	for (const r of CENTS_1929)
		add(
			r,
			() => 'lon-fx-1929',
			(v) => v,
			(v) => `${+v.toFixed(3)} US cents in New York, the year’s average (p. ${r.page}).`
		);
	for (const r of CENTS_1940)
		add(
			r,
			() => 'lon-fx-1942-44',
			(v) => v,
			(v) => `${v} US cents, the year’s average (p. 207).`
		);
	for (const r of PERCENT)
		add(
			r,
			(y) => (y === 1928 || r.id === 'X-AUP' ? 'lon-fx-1938-39' : 'lon-fx-1942-44'),
			(v, y) => (r.parity * v) / DOLLAR[y]!,
			(v, y) =>
				`The year’s average: ${v}% of the currency’s gold value in 1929 (${r.parity} US cents), when the dollar stood at ${DOLLAR[y]}% of its own (p. ${y === 1928 ? '227–230' : r.page}).`
		);
	for (const f of FIXED)
		for (let year = f.years[0]; year <= f.years[1]; year++)
			out.push({
				id: f.id,
				year,
				value: f.perUsd,
				tier: f.tier,
				source: f.source,
				note: `${f.what} (p. ${f.page}).`.replace('. (p.', ' (p.')
			});
	return out;
}

/** Iceland's króna against sterling (1938/39, pp. 221 and 223), applied to each year's dollar rate. */
export const ISK_PER_POUND: { years: [number, number]; rate: number; note: string }[] = [
	{
		years: [1926, 1938],
		rate: 22.15,
		note: 'Iceland held the króna at 22.15 to the pound sterling from October 1925 (League of Nations, Statistical Year-Book 1941/42, p. 184).'
	},
	{
		// 94 days at 22.15, 166 at 27 from 5 April, then 6.51 to the dollar (105 days, at about 27 again).
		years: [1939, 1939],
		rate: (94 * 22.15 + 271 * 27) / 365,
		note: 'Iceland held the króna at 22.15 to the pound sterling until April 1939, then at 27 (League of Nations, Statistical Year-Book 1938/39, pp. 221 and 223): weighted by days.'
	}
];
