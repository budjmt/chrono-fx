/**
 * Hand-curated corrections to the history data, from the data audit. Each entry states why it
 * exists; the validation check (validate.ts) is there to catch new problems of the same kind.
 */
import { worstTier } from '../../src/lib/domain/reliability.js';
import { citeText, wiki, type Citation } from './cite.js';
import type { CurrencyId, EconomyId, Tier } from '../../src/lib/domain/types.js';

type Point = { value: number; source: string; tier: Tier; note?: string };
type Points = Map<number, Point>;

/**
 * Exchange-rate observations that are wrong in the source and have no sourced replacement yet.
 * Leaving the year out is better than a wrong number: conversions then say no rate is available.
 */
export const FX_EXCLUDE: {
	id: CurrencyId;
	years: [number, number];
	/** The source to drop, or '*' for every source (they share the error). */
	source: string;
	/** Evidence from the data itself, or a claim supported by `cite`. */
	why: string;
	cite?: Citation;
}[] = [
	{
		id: 'X-RM',
		years: [1924, 1924],
		source: 'clio-fx',
		why: 'Clio Infra’s 1924 value (3.6 × 10¹² per dollar) is about 10¹² times its own 1925 value (4.2): a unit mix-up, with no other source for 1924.'
	},
	{
		id: 'X-RM',
		years: [1941, 1941],
		source: 'clio-fx',
		why: 'Clio Infra’s 19.7 per dollar is about 8× its own 1940 value, and no other source covers 1941.'
	},
	{
		id: 'IQD',
		years: [1971, 2002],
		source: '*',
		why: 'The World Bank and BIS jump from 0.357 per dollar (1970) to about 935–2,000 from 1971 with no currency change in between: a unit we can’t identify.'
	},
	{
		id: 'LRD',
		years: [1974, 1997],
		source: '*',
		why: 'The World Bank and BIS jump from 1.0 per dollar (1973) to 23.7 and then a constant 46.44 for two decades, with no currency change in between: a unit or back-cast we can’t identify.'
	},
	{
		id: 'LAK',
		years: [1979, 1979],
		source: '*',
		why: 'The 1979 figure (367.5) is in the liberation kip, replaced by the new kip at 100:1 in December 1979; 1980 is 10.',
		cite: wiki(
			'Lao kip',
			'On 16 December 1979, the former Pathet Lao "liberation kip" was replaced by the new Lao kip at a rate of 100 to 1.'
		)
	}
];

/**
 * Official rates under exchange controls: multiple rates, or a currency that couldn't be freely
 * bought, while a market rate diverged. The data holds the official rate, which may not reflect
 * what money was worth, so these years are rated C (Uncertain) with the source in the note. Each
 * period is the one its quote supports; periods without a supporting quote were left out (see
 * docs/research/data-backlog.md for a systematic source).
 */
export const EXCHANGE_CONTROLS: { ids: CurrencyId[]; from: number; to: number; cite: Citation }[] =
	[
		{
			ids: ['VEB'],
			from: 2003,
			to: 2007,
			cite: wiki('Venezuelan bolívar', [
				'Exchange controls were imposed on February 5, 2003, to limit capital flight.'
			])
		},
		{
			ids: ['VEF'],
			from: 2008,
			to: 2017,
			cite: wiki(
				'Venezuelan bolívar',
				'The central bank stuck to the pegged subsidised exchange rate until January 2018, which was overpriced so people began using parallel exchange rates despite a ban on publishing them.'
			)
		},
		{
			ids: ['CNY'],
			from: 1980,
			to: 1993,
			cite: wiki(
				'Foreign exchange certificate',
				'This type of FECs was in use in Germany in 1931–1948 and China in 1980–1994.'
			)
		},
		{
			ids: ['MMK'],
			from: 2001,
			to: 2012,
			cite: wiki('Myanmar kyat', [
				'From 2001 to 2012, the official exchange rate varied between Ks. 5/75 and Ks. 6/70 per US dollar',
				'However, the street rate (black market rate), which more accurately took into account the standing of the national economy, has varied from Ks. 750/- to Ks. 1,335/- per USD'
			])
		},
		{
			ids: ['LBP'],
			from: 2020,
			to: 2022,
			cite: wiki('Lebanese pound', [
				'from December 1997 until February 2023, the official rate was fixed at LL 1,507.50 = USD1.00.',
				'In August 2019, due to the increasing supply of Lebanese pounds in the economy, pressure on the fixed exchange rate with the US dollar started, creating a parallel market rate.'
			])
		},
		{
			ids: ['SYP'],
			from: 1961,
			to: 1989,
			cite: wiki('Syrian pound', [
				'From 1961, a series of official exchange rates were in operation, alongside a parallel, black market rate',
				'The black market rate diverged dramatically from the official rate in the 1980s.'
			])
		},
		{
			ids: ['CUP'],
			from: 1994,
			to: 2020,
			cite: wiki('Cuban peso', [
				'From 1994 to 2020 the Cuban peso co-circulated with the Cuban convertible peso',
				'From 1 January 2021, Cuba implemented the so-called "Day Zero" of monetary unification, which abolished the Cuban convertible peso as well as the 1 CUP/USD rate for state enterprises.'
			])
		},
		{
			ids: ['KPW'],
			from: 1978,
			to: 2000,
			cite: wiki(
				'North Korean won',
				"From 1978 onwards, the North Korean government maintained a rate of ₩2.16 to each US dollar, which may have been based upon Kim Jong Il's birthday, February 16. Over the decades, however, rampant inflation eroded the currency's value, and from 2001 the government abandoned the rate in favor of those closer to the black market's."
			)
		},
		{
			ids: ['DDM'],
			from: 1948,
			to: 1990,
			cite: wiki('East German mark', [
				'However, due to limited convertibility and a restricted export profile, it was essentially worthless outside of East Germany.',
				'On the black market, the exchange rate was about 5 to 10 Mark der DDR to one Deutsche Mark.'
			])
		},
		{
			ids: ['BGL'],
			from: 1962,
			to: 1989,
			cite: wiki('Bulgarian lev', [
				"However, like other Communist countries' currencies, it was not freely convertible for Western funds.",
				'Consequently, black market rates were five to ten times higher than the official rate.'
			])
		},
		{
			ids: ['ROL'],
			from: 1970,
			to: 1989,
			cite: wiki('Romanian leu', [
				'Between 1970 and 1989, the official exchange rate was fixed by the government through law.',
				'This exchange rate was used by the government to calculate the value of foreign trade, but foreign currency was not available to be bought and sold by private individuals.'
			])
		}
	];

export function exchangeControl(id: CurrencyId, year: number): string | undefined {
	const e = EXCHANGE_CONTROLS.find((x) => x.ids.includes(id) && year >= x.from && year <= x.to);
	return (
		e &&
		`Official rate under exchange controls, which may not reflect what the currency was worth; treat as a rough guide. ${citeText(e.cite)}.`
	);
}

/**
 * Clio Infra leaves 0% years blank (checked against BIS data when the pipeline was written), so
 * short blanks are filled with 0% and rated C. But a blank next to inflation (or deflation)
 * beyond this many percent a year, in Clio's own neighbouring values, is left as a gap: there it
 * means "unrecorded", not 0% (Hungary 1946, Zimbabwe 2008, Thailand 1942–43, all of which the
 * data audit found filled as 0%). Early series routinely swing ±25% with harvests, so the bar
 * is higher than that.
 */
export const CALM_INFLATION = 50;

/**
 * Index values inconsistent with their neighbours in every source we have, replaced by
 * log-linear interpolation and rated D (Rough).
 */
export const CPI_REPAIRS: { economy: EconomyId; year: number; why: string }[] = [
	{
		economy: 'IT',
		year: 1929,
		why: 'The source shows prices rising 33% in 1929 and falling 25% in 1930, out of line with the years around it.'
	},
	{
		economy: 'GR',
		year: 1956,
		why: 'The source shows prices falling 25% in 1956 and rising 41% in 1957, out of line with the years around it.'
	}
];

export function repairCpi(e: EconomyId, points: Points): void {
	for (const r of CPI_REPAIRS) {
		if (r.economy !== e) continue;
		const a = points.get(r.year - 1);
		const b = points.get(r.year + 1);
		if (!a || !b) continue;
		points.set(r.year, {
			value: Math.sqrt(a.value * b.value),
			source: points.get(r.year)?.source ?? a.source,
			tier: 'D',
			note: `${r.why} Interpolated between ${r.year - 1} and ${r.year + 1}.`
		});
	}
}

/**
 * Changes of base inside a source, hidden by our own chaining across them: the years bridging
 * the change are dropped and the year declared a break, so no price ratio spans it.
 */
export const CPI_SPLITS: { economy: EconomyId; year: number; why: string }[] = [
	{
		economy: 'LS',
		year: 1999,
		why: 'The World Bank index for Lesotho resumes in 1999, after a gap, 37% below its 1996 level, so no ratio across the gap is reliable.'
	}
];

/** Apply CPI_SPLITS to `points`; returns the break years to declare. */
export function splitCpi(e: EconomyId, points: Points): number[] {
	const out: number[] = [];
	for (const s of CPI_SPLITS) {
		if (s.economy !== e || !points.has(s.year)) continue;
		const native = points.get(s.year)!.source;
		for (let y = s.year - 1; points.has(y) && points.get(y)!.source !== native; y--)
			points.delete(y);
		out.push(s.year);
	}
	return out;
}

/**
 * Years whose level rests on a source rate that disagrees with the neighbouring index, without
 * a way to tell which is right: rated D (Rough) with a note.
 */
export const CPI_DOUBTS: { economy: EconomyId; years: [number, number]; why: string }[] = [
	{
		economy: 'KR',
		years: [1953, 1959],
		why: 'These years are chained back from 1960 with Clio Infra’s rate for 1960 (−20%), which the World Bank index doesn’t bear out; they may be off by about a quarter.'
	}
];

export function doubtCpi(e: EconomyId, points: Points): void {
	for (const d of CPI_DOUBTS) {
		if (d.economy !== e) continue;
		for (let y = d.years[0]; y <= d.years[1]; y++) {
			const p = points.get(y);
			if (p) downgrade(p, 'D', d.why);
		}
	}
}

/** Inflation above this (100% a year) makes an annual average a poor guide (README §6.4). */
export const HIGH_INFLATION = 2;

/** Years in which prices more than doubled, from an index. */
export function highInflationYears(points: Points): Set<number> {
	const out = new Set<number>();
	for (const [y, p] of points) {
		const prev = points.get(y - 1);
		if (prev && p.value / prev.value > HIGH_INFLATION) out.add(y);
	}
	return out;
}

export const HIGH_INFLATION_NOTE =
	'Prices more than doubled this year, so an annual average is a poor guide to any particular date. Treat as order-of-magnitude only.';

/** Lower a point's tier to at least `tier` and add a note (once). */
export function downgrade(p: Point, tier: Tier, note: string): void {
	p.tier = worstTier([p.tier, tier]);
	if (!p.note?.includes(note)) p.note = p.note ? `${p.note} ${note}` : note;
}

// ── Extreme one-year moves ──────────────────────────────────────────────────────

/** A one-year exchange-rate move beyond this factor is suspect (often a unit mix-up). */
export const MAX_FX_MOVE = 10;
/** A one-year price-index fall below this factor is suspect. */
export const MIN_CPI_RATIO = 0.8;
/**
 * Price-index falls are only checked from here: earlier series swing 20–50% a year with
 * harvests, so a fall says nothing about data quality there.
 */
export const CPI_CHECK_FROM = 1900;

/**
 * Extreme moves explained by a cited event (a reform, devaluation or float), keyed
 * "fx.<currency>:<year>" or "cpi.<economy>:<year>". Moves not listed are rated D.
 */
export const EXPLAINED_MOVES: Record<string, Citation> = {
	'fx.MMK:2012': wiki(
		'Myanmar kyat',
		'On 2 April 2012, the Central Bank of Myanmar announced that the value of the kyat against the US dollar would float, setting an initial rate of Ks.818/- per US dollar.'
	),
	'fx.VNN:1985': wiki(
		'Vietnamese đồng',
		'On 14 September 1985, the dong was revalued again, with one new dong worth 10 old dong.'
	)
};

export const UNEXPLAINED_NOTE =
	'An unusually large one-year move (more than 10× for an exchange rate, or prices falling more than 20%) that no cited event explains, so it is not independently confirmed.';

/** Years in `points` whose move from the year before is extreme, unexplained and not D already. */
export function unexplainedMoves(
	kind: 'fx' | 'cpi',
	key: string,
	points: Points,
	breaks: readonly number[] = []
): number[] {
	const out: number[] = [];
	for (const [y, p] of points) {
		const prev = points.get(y - 1);
		if (!prev || breaks.includes(y) || EXPLAINED_MOVES[`${kind}.${key}:${y}`]) continue;
		if (p.tier === 'D' || prev.tier === 'D') continue;
		const r = p.value / prev.value;
		const extreme =
			kind === 'fx'
				? r > MAX_FX_MOVE || r < 1 / MAX_FX_MOVE
				: y >= CPI_CHECK_FROM && r < MIN_CPI_RATIO;
		if (extreme) out.push(y);
	}
	return out.sort((a, b) => a - b);
}
