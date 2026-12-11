/**
 * Board of Governors of the Federal Reserve System (1976), Banking and Monetary Statistics,
 * 1941–1970, table 15.24 "Foreign Exchange Rates, by Country, Monthly, 1941–70", pp. 1035–1046.
 * Annual averages of daily New York rates, in US cents per unit of the currency of the time.
 *
 * Transcribed by hand from the page scans (FRASER), because the OCR layer misreads footnote
 * markers as digits. Mostly 1946–1949 are used: later years are covered by IMF, BIS and World Bank
 * data. Where the table gives official and free rates, the official rate is used, except where a
 * footnote shows the official rate was nominal (Italy 1946–47), and France 1948–49, where most
 * trade went through the legal free market (R-011). LATER has two years the others get wrong.
 * Cross-checked against Clio Infra: most values agree within 0.1% (both derive from New York
 * quotations); see docs/research/m0-data-sources.md.
 */
import type { Obs } from './index.js';

interface Row {
	area: string;
	page: number;
	/** Cents per unit, 1946–1949; null where the table has no annual figure. */
	cents: [number | null, number | null, number | null, number | null];
	/** Per-year notes from the table's footnotes. */
	notes?: Partial<Record<1946 | 1947 | 1948 | 1949, string>>;
}

const ROWS: Row[] = [
	{ area: 'AU', page: 1035, cents: [321.3446, 321.0047, 321.2173, 293.8003] },
	{
		area: 'BE',
		page: 1036,
		cents: [2.2829, 2.2817, 2.2816, 2.2009],
		notes: { 1949: 'Official rate (a bank-notes account rate also applied).' }
	},
	{
		area: 'CA',
		page: 1036,
		cents: [95.1984, 100, 100, 97.4909],
		notes: { 1949: 'Official rate (free rate 92.8805 cents).' }
	},
	{
		area: 'DK',
		page: 1037,
		cents: [20.8758, 20.8637, 20.8573, 19.1168],
		notes: { 1946: 'Based on quotations beginning Feb. 5.' }
	},
	{ area: 'IN', page: 1039, cents: [30.1545, 30.1642, 30.1687, 27.7062] },
	{
		area: 'IT',
		page: 1040,
		cents: [0.1867, 0.1533, 0.174, 0.1699],
		notes: {
			1946: 'Free-rate annual average from the table’s footnote; the official rate (0.4434 cents, about 225 lire per dollar) was nominal. Official quotations begin Mar. 22 and the free rate only on June 13, so this average covers about half the year.',
			1947: 'Free-rate annual average from the table’s footnote; the official rate (0.3715 cents) was nominal until Nov. 27, 1947.'
		}
	},
	{
		area: 'MX',
		page: 1041,
		cents: [20.5807, 20.5772, 18.8595, 12.6201],
		notes: {
			1948: 'No quotations July 22–Oct. 12 (the devaluation period), so the average leans on the old rate.'
		}
	},
	{ area: 'NL', page: 1042, cents: [37.813, 37.7601, 37.6681, 34.5279] },
	{
		area: 'NZ',
		page: 1042,
		cents: [322.6332, 322.2924, 350.4825, 365.0689],
		notes: {
			1948: 'The New Zealand pound was revalued to parity with sterling from Aug. 19 (footnote, p. 1043), so the annual average straddles two rates.'
		}
	},
	{
		area: 'NO',
		page: 1043,
		cents: [20.1762, 20.1599, 20.1586, 18.4805],
		notes: { 1946: 'Based on quotations beginning Feb. 5.' }
	},
	{
		area: 'PT',
		page: 1043,
		cents: [4.0501, 4.0273, 4.0183, 3.88],
		notes: { 1946: 'Based on quotations beginning Feb. 5.' }
	},
	// R-011: the free rate for 1948–49, the legal market most trade went through by 1949 (the
	// user's choice, 2026-12-11); the official rate is in the notes.
	{
		area: 'FR',
		page: 1038,
		cents: [0.8409, 0.8407, 0.324, 0.3017],
		notes: {
			1948: 'The free rate. The official rate averaged 0.4929 cents (202.9 francs to the dollar), “based on quotations through Oct. 15”.',
			1949: 'The free rate. The official rate averaged 0.4671 cents (214.1 francs to the dollar), “based on quotations through Sept. 16; rate abolished thereafter”.'
		}
	},
	{ area: 'ZA', page: 1044, cents: [400.5, 400.7386, 400.75, 366.6215] },
	{
		area: 'ES',
		page: 1045,
		cents: [9.1324, 9.1324, 9.1324, null],
		notes: {
			1946: 'Based on quotations beginning Feb. 5.',
			1948: 'Based on quotations through Dec. 17.'
		}
	},
	{
		area: 'SE',
		page: 1045,
		cents: [25.8592, 27.8239, 27.8244, 25.4796],
		notes: {
			1946: 'Based on quotations beginning Feb. 5. The krona was revalued on July 13 (the Riksbank cut its buying rate from 4.20 to 3.60 kronor per dollar; footnote, p. 1045), so the annual average straddles two rates.'
		}
	},
	{
		area: 'CH',
		page: 1046,
		cents: [23.3627, 23.3628, 23.3628, 23.3136],
		notes: { 1946: 'Based on quotations beginning Feb. 5.' }
	},
	{ area: 'GB', page: 1046, cents: [403.2843, 402.8572, 403.1317, 368.7222] }
];

/** Years outside 1946–49 the other sources get wrong (FX_EXCLUDE). */
const LATER: { area: string; page: number; year: number; cents: number; note: string }[] = [
	{ area: 'CA', page: 1036, year: 1945, cents: 90.909, note: 'Official rate (free rate 90.4849).' },
	{
		area: 'MX',
		page: 1041,
		year: 1954,
		cents: 9.0515,
		note: 'The peso was devalued from 8.65 to 12.50 to the dollar on April 19, so the annual average straddles two rates.'
	}
];

/** Years whose figure comes with a caveat strong enough to rate it B rather than A. */
export const FED_WEAKER = new Set(['MX:1948', 'IT:1946', 'IT:1947', 'FR:1948', 'FR:1949']);

export function fedFx(): Obs[] {
	const out: Obs[] = [];
	for (const r of ROWS)
		r.cents.forEach((c, i) => {
			const year = (1946 + i) as 1946 | 1947 | 1948 | 1949;
			if (c === null) return;
			const extra = r.notes?.[year];
			out.push({
				area: r.area,
				year,
				value: 100 / c,
				note: `Federal Reserve, Banking and Monetary Statistics 1941–1970, table 15.24, p. ${r.page}: ${c} US cents per unit, converted to ${(100 / c).toPrecision(6)} per US dollar.${extra ? ` ${extra}` : ''}`
			});
		});
	for (const r of LATER)
		out.push({
			area: r.area,
			year: r.year,
			value: 100 / r.cents,
			note: `Federal Reserve, Banking and Monetary Statistics 1941–1970, table 15.24, p. ${r.page}: ${r.cents} US cents per unit, converted to ${(100 / r.cents).toPrecision(6)} per US dollar. ${r.note}`
		});
	return out;
}

/**
 * Board of Governors of the Federal Reserve System (1943), Banking and Monetary Statistics
 * [1914–1941], table 173 "Foreign Exchange Rates, by Countries, Monthly", p. 671 (Germany), in
 * US cents. These are the two Reichsmark years Clio Infra gets wrong; transcribed from the
 * page scan.
 *   - 1924: the table quotes cents per billion paper marks through Oct. 28 (annual average
 *     0.0230, footnote 8) and the new gold reichsmark from Oct. 29 (23.8008 cents, Oct. 29–Dec.
 *     31). The paper mark is restated at the legal 10¹² paper marks per reichsmark and the two
 *     averages weighted by days (302 and 64 of 1924's 366).
 *   - 1941: 39.9676 cents, "based on quotations through June 14" (footnote 9), when US
 *     quotations stopped.
 */
const FED_1943_DE: { year: number; cents: number; note: string }[] = [
	{
		year: 1924,
		cents: (302 * 23.0 + 64 * 23.8008) / 366,
		note: 'The table quotes 0.0230 cents per billion paper marks through Oct. 28 (23.0 cents per trillion, the reichsmark’s legal equivalent) and 23.8008 cents per reichsmark from Oct. 29; the two averages are weighted by days.'
	},
	{
		year: 1941,
		cents: 39.9676,
		note: 'Based on quotations through June 14, after which New York quoted no rate for the mark.'
	}
];

/**
 * The same table's yearly averages (US cents) for years no other source has (or has right), read from the page scans.
 * Yearly figures for a part of a year carry the table's footnote.
 */
const FED_1943: {
	area: string;
	page: number;
	from: number;
	cents: (number | null)[];
	notes?: Record<number, string>;
}[] = [
	// Clio Infra (or the BIS, for Portugal) is 6–13% off in these years, and the League of Nations'
	// yearbooks have the same as the table, except for 1919, which they don't cover.
	{
		area: 'BE',
		page: 663,
		from: 1926,
		cents: [(298 * 3.3721 + (67 * 13.9095) / 5) / 365],
		notes: {
			1926: 'The average for the franc until October 25 (3.3721) and a fifth of that for the belga after (13.9095), weighted by days.'
		}
	},
	{ area: 'FR', page: 670, from: 1919, cents: [13.682] },
	{ area: 'FR', page: 670, from: 1927, cents: [3.924] },
	{ area: 'IT', page: 673, from: 1919, cents: [11.369] },
	{ area: 'PT', page: 676, from: 1928, cents: [4.4675, 4.4714, 4.494] },
	{ area: 'ES', page: 678, from: 1936, cents: [12.3138] },
	{ area: 'FI', page: 670, from: 1940, cents: [1.871] },
	{ area: 'CA', page: 665, from: 1915, cents: [99.5979, 99.7649, 99.8109, 98.3726] },
	{ area: 'IN', page: 664, from: 1916, cents: [32.8645, 34.2417, 36.7483] },
	{
		// Clio Infra's figures for 1932 and 1933 are up to twice these.
		area: 'CO',
		page: 668,
		from: 1926,
		cents: [
			...[98.4547, 97.6879, 97.6937, 96.5512, 96.493, 96.5697, 95.275, 81.6966],
			...[61.7799, 56.011, 57.0825, 56.7257, 55.9531, 57.0608, 57.0853, 57.0035]
		]
	},
	{
		area: 'HK',
		page: 672,
		from: 1916,
		cents: [
			...[51.2029, 64.0855, 78.5375, null, null, 52.2854, 55.7126, 52.8985, 52.4691, 56.5199],
			...[53.329, 49.2085, 50.0717, 47.1669, 33.853, 24.3305, 23.4604, 29.4516, 38.7156, 48.2173],
			...[31.7105, 30.6944, 30.4574, 27.4541, 22.9584, 24.5923]
		],
		notes: {
			1921: 'Based on quotations June through December.',
			1941: 'Based on quotations through December 24.'
		}
	},
	{
		area: 'TR',
		page: 680,
		from: 1926,
		cents: [
			...[52.2549, 51.3204, 50.9987, 48.4105, 47.0608, 47.1814, 47.2854, 60.4396, 79.0472],
			...[80.3123, 80.3567, 80.1303, 80.1094, 80.8024]
		],
		notes: { 1939: 'Based on quotations through September 1.' }
	}
];

export const fed1943Gaps = (): Obs[] =>
	FED_1943.flatMap(({ area, page, from, cents, notes }) =>
		cents.flatMap((c, i) =>
			c === null
				? []
				: [
						{
							area,
							year: from + i,
							value: 100 / c,
							note: `Federal Reserve, Banking and Monetary Statistics [1914–1941] (1943), table 173, p. ${page}: ${+c.toFixed(4)} US cents, the year’s average in New York.${notes?.[from + i] ? ` ${notes[from + i]}` : ''}`
						}
					]
		)
	);

export function fed1943Fx(): Obs[] {
	return FED_1943_DE.map(({ year, cents, note }) => ({
		area: 'DE',
		year,
		value: 100 / cents,
		note: `Federal Reserve, Banking and Monetary Statistics [1914–1941] (1943), table 173, p. 671: ${+cents.toFixed(4)} US cents per reichsmark, converted to ${(100 / cents).toPrecision(6)} per US dollar. ${note}`
	}));
}
