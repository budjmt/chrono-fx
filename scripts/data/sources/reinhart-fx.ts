/**
 * Exchange rates for 1946–66 from Reinhart and Rogoff's monthly workbook, for years no other source
 * has, or has right. Their official rates agree with ours wherever rates were fixed (1946–60), apart from 1949, which
 * they average by month and we by day. derive/reinhart-fx.py makes the yearly table.
 *
 * Usually the official rate, as elsewhere, rated C; D where a dollar cost five times as much or more on the
 * parallel market. The parallel rate instead for Japan 1946–48, when practically nobody could
 * convert at the official one (R-174), and for Thailand 1948–49 and Greece 1946–49, whose official
 * rates don't join what we have from 1950: the IMF's rate for the baht that year is the free
 * market's (22.34; theirs is 22.35, the official one 12.50), and its rate for the drachma is 15,000,
 * where they keep the official one at 5,000.
 *
 * Some of these replace other sources (FX_EXCLUDE in curation.ts): the IMF's figures for 1950–56 are year-end
 * rates for some countries (Bolivia, Peru, Korea, Iceland, Lebanon, Venezuela), and the BIS rounds a rate
 * to its last digit where many zeros have since been dropped (Turkey's 2.80 is 3, and its 5.49 and 9.02 as well).
 *
 * Left out, as wrong or in another money: Uruguay 1957–59 (the workbook's "official" 4.16, 7.38 and 10.13 are the free
 * market's rate, the same as its parallel one; trade had 2 to 4 pesos, sources/uruguay-fx.ts), Indonesia 1946–49 (the
 * Dutch guilder of the Indies, not the Republic's rupiah), Germany before the Deutsche Mark (the workbook counts in tens of Reichsmarks;
 * sources/gap-years-r174.ts has the black market's rate for 1946–48), Mauritius 1946–47 (6.87 rupees,
 * twice the rate its par gives), Liberia 1992–93 (a parallel rate of 4.95 and
 * 4.50, against the IMF's 6.5 and 27–30, R-016).
 */
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { CurrencyId, Tier } from '../../../src/lib/domain/types.js';
import { citeText, type Citation } from '../cite.js';

const ROWS: Record<
	string,
	Record<string, [official: number | null, parallel: number | null]>
> = JSON.parse(
	readFileSync(resolve(dirname(fileURLToPath(import.meta.url)), 'reinhart-fx.json'), 'utf8')
).rows;

/** The parallel rate over the official one, from which an official rate is rated D. */
const NOMINAL = 5;

interface Fill {
	area: string;
	id: CurrencyId;
	years: [from: number, to: number];
	/** The row to take, if not each year's own. */
	row?: string;
	/** Units of `id` per unit of the table's. */
	times?: number;
	parallel?: true;
	/** For rates without a parallel market to compare with; C if not given. */
	tier?: Tier;
	note?: string;
	/** What the figure is, where the workbook's "official" is wrong; replaces that sentence. */
	what?: string;
	/** The source of `what`, cited after it and checked by `pnpm data:citations`. */
	cite?: Citation;
}

const FREE = 'The free market’s rate, the average of monthly figures.';

const LEBANON =
	'In practice the free market’s: no one traded at the parity agreed with the IMF, 2.19 pounds.';

const FILLS: Fill[] = [
	{ area: 'CN', id: 'X-CNR', years: [1950, 1955], times: 10_000 },
	{ area: 'CN', id: 'CNY', years: [1955, 1956] },
	{ area: 'ID', id: 'X-IDP', years: [1950, 1965], times: 1000 },
	{ area: 'ID', id: 'IDR', years: [1965, 1966] },
	// R-174, the user's decision of 2026-12-28: practically nobody could convert at the official rates.
	{
		area: 'JP',
		id: 'JPY',
		years: [1946, 1946],
		parallel: true,
		tier: 'D',
		note: 'The black market’s rate, the average of monthly figures from March. The official one was 15 yen to the dollar.'
	},
	{
		area: 'JP',
		id: 'JPY',
		years: [1947, 1947],
		parallel: true,
		tier: 'D',
		note: 'The black market’s rate, the average of monthly figures. The official one was 15 yen to the dollar, and 50 from March.'
	},
	{
		area: 'JP',
		id: 'JPY',
		years: [1948, 1948],
		parallel: true,
		tier: 'D',
		note: 'The black market’s rate, the average of monthly figures. The official one was 50 yen to the dollar, and 270 from July.'
	},
	{ area: 'JP', id: 'JPY', years: [1949, 1949] },
	{
		area: 'TH',
		id: 'THB',
		years: [1948, 1949],
		parallel: true,
		note: `${FREE} The official one was about half as many baht to the dollar.`
	},
	{ area: 'PE', id: 'PES', years: [1946, 1949] },
	{ area: 'PE', id: 'PES', years: [1950, 1956], tier: 'B' },
	{ area: 'PY', id: 'PYG', years: [1946, 1947] },
	{ area: 'PY', id: 'PYG', years: [1950, 1951] },
	{ area: 'PK', id: 'PKR', years: [1948, 1949] },
	{
		area: 'DE',
		id: 'DEM',
		years: [1948, 1948],
		row: '1948M7-12',
		note: 'From July to December: the Deutsche Mark began on 20 June.'
	},
	{ area: 'DE', id: 'DEM', years: [1949, 1949] },
	{
		area: 'TR',
		id: 'TRL',
		years: [1942, 1945],
		row: '1946M1',
		note: 'January 1946’s official rate. No source has one for this year; it is taken as unchanged, because 1941’s is the same (within 2%).'
	},
	{ area: 'TR', id: 'TRL', years: [1946, 1946] },
	{ area: 'TR', id: 'TRL', years: [1950, 1959] },
	{
		area: 'SE',
		id: 'SEK',
		years: [1942, 1945],
		row: '1946M1',
		note: 'January 1946’s official rate. No source has one for this year; it is taken as unchanged, because 1941’s is the same (within 2%).'
	},
	{
		area: 'GR',
		id: 'X-GRC',
		years: [1946, 1949],
		times: 1000,
		parallel: true,
		note: `${FREE} The official one stayed at 5,000 drachmas to the dollar while the market’s rose to three times that.`
	},
	{ area: 'VE', id: 'VEB', years: [1950, 1959], tier: 'B' },
	{ area: 'DO', id: 'DOP', years: [1947, 1947], tier: 'B' },
	{ area: 'NI', id: 'X-NIR', years: [1946, 1987] },
	{ area: 'CL', id: 'X-CLS', years: [1946, 1956] },
	{ area: 'BO', id: 'BOL', years: [1950, 1956] },
	{ area: 'BO', id: 'BOL', years: [1957, 1959], tier: 'B' },
	{ area: 'LB', id: 'LBP', years: [1948, 1948], note: LEBANON },
	{ area: 'LB', id: 'LBP', years: [1949, 1956], tier: 'B', note: LEBANON },
	{ area: 'IS', id: 'ISJ', years: [1950, 1950] },
	{ area: 'IR', id: 'IRR', years: [1955, 1955] },
	{ area: 'IR', id: 'IRR', years: [1956, 1957], tier: 'B' },
	{ area: 'KR', id: 'KRO', years: [1950, 1952], times: 100 },
	{ area: 'KR', id: 'KRH', years: [1953, 1955] }
];

/** How the parallel market compared, in bands so that years can share a note. */
function compared(ratio: number | undefined): string {
	if (ratio === undefined || ratio <= 1.1) return '';
	const more =
		ratio >= 10
			? 'more than ten times as much'
			: ratio >= NOMINAL
				? 'five to ten times as much'
				: ratio > 2
					? 'two to five times as much'
					: ratio > 1.5
						? '50–100% more'
						: ratio > 1.25
							? '25–50% more'
							: '10–25% more';
	return ` On the parallel market a dollar cost ${more}, so it may not reflect what the currency was worth.`;
}

/** The fills' citations, for `pnpm data:citations`. */
export const REINHART_FX_CITES = () =>
	FILLS.flatMap((f) =>
		f.cite ? [{ label: `REINHART_FX ${f.id} ${f.years.join('–')}`, cite: f.cite }] : []
	);

export function reinhartFx() {
	return FILLS.flatMap((f) =>
		Array.from({ length: f.years[1] - f.years[0] + 1 }, (_, i) => {
			const year = f.years[0] + i;
			const row = ROWS[f.area]?.[f.row ?? String(year)];
			const value = row?.[f.parallel ? 1 : 0];
			if (!row || !value) throw new Error(`Reinhart and Rogoff: no ${f.area} ${year}`);
			const ratio = !f.parallel && row[0] && row[1] ? row[1] / row[0] : undefined;
			const tier: Tier = ratio !== undefined && ratio >= NOMINAL ? 'D' : (f.tier ?? 'C');
			const note = f.parallel
				? f.note!
				: f.row === '1946M1'
					? f.note!
					: `${f.what ? `${f.what} ${citeText(f.cite!)}.` : 'The official rate, the average of monthly figures.'}${f.note ? ` ${f.note}` : ''}${compared(ratio)}`;
			return { id: f.id, year, value: value * (f.times ?? 1), tier, note };
		})
	);
}
