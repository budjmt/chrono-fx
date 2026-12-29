/**
 * Monthly data for periods of high inflation (docs/m6-spec.md): finds the periods, puts monthly
 * price indices on the yearly index's scale, and states monthly exchange rates in the currency
 * in use that month.
 *
 * A year's months are scaled to average to its yearly value, so a month compares with any year
 * directly. Where the two come from the same index that changes nothing; where they don't, the
 * difference is measured, and stated or refused.
 */
import { daysBetween, monthAt, monthNumber, periodText } from '../../src/lib/domain/period.js';
import { worstTier } from '../../src/lib/domain/reliability.js';
import type {
	DailySeries,
	InflationEpisode,
	MonthlySegment,
	MonthlySeries,
	PriceMeasure,
	Tier,
	Year
} from '../../src/lib/domain/types.js';
import { HIGH_INFLATION, highInflationYears } from './curation.js';
import type { DailyRates } from './sources/daily.js';

/** Values by `monthNumber`. */
export type Months = Map<number, number>;

export interface MonthlyPrices {
	source: string;
	values: Months;
	tier: (year: Year) => Tier;
	measures?: PriceMeasure;
	/** The yearly value an index of 1 stands for, when no year has both. */
	base?: Year;
	note?: (year: Year) => string | undefined;
	/** Months known to be wrong: used for the year's average, which has them too, but not shown. */
	wrong?: ReadonlySet<number>;
	/** Months that differ from the rest: another source, rating or note (which replaces the year's). */
	own?: ReadonlyMap<number, { source?: string; tier?: Tier; note?: string }>;
}

export interface MonthPoint {
	/** What people paid, not an official rate: a jump in it is real. */
	market?: true;
	value: number;
	source: string;
	tier: Tier;
	note?: string;
}

type YearPoints = Map<number, { value: number; source: string; tier: Tier }>;

export const monthsOf = (y: Year) => Array.from({ length: 12 }, (_, i) => monthNumber(y, i + 1));
const label = (n: number) => periodText(monthAt(n));
export const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;

/** The average of a year's months, if all twelve are there. */
export function yearMean(values: Months, y: Year): number | undefined {
	const xs = monthsOf(y).map((m) => values.get(m));
	return xs.every((x) => x !== undefined) ? mean(xs as number[]) : undefined;
}

// ── Periods ───────────────────────────────────────────────────────────────────

/** Runs of high years this far apart (years of calm between them) are one period. */
const JOIN_GAP = 2;
/** "Steady": prices moved by less than this factor in the year. */
const STEADY = 1.5;
/** A year averaging no more than this times the December before it was a calm one. */
const CALM = 1.25;

/** Whether a year's prices averaged about what they were the December before. */
function settled(yearly: YearPoints, { values, wrong }: MonthlyPrices, y: Year): boolean {
	const before = monthNumber(y - 1, 12);
	const december = values.get(before);
	const m = yearMean(values, y - 1);
	const [was, is] = [yearly.get(y - 1)?.value, yearly.get(y)?.value];
	if (!december || wrong?.has(before) || !m || !was || !is) return false;
	return is / ((was * december) / m) <= CALM;
}

/**
 * Years of high inflation: prices more than doubled on the year before, or within the year
 * itself (Russia in 1992, the first year with any index).
 */
export function highYears(yearly: YearPoints, monthly: readonly MonthlyPrices[]): Set<Year> {
	const out = highInflationYears(yearly);
	for (const y of yearly.keys())
		for (const { values } of monthly) {
			// February too: the IMF's January 2007 for Guinea is half its neighbours, a slip.
			const [jan, feb, dec] = [1, 2, 12].map((m) => values.get(monthNumber(y, m)));
			if (jan && feb && dec && dec / Math.max(jan, feb) > HIGH_INFLATION) out.add(y);
		}
	// Not a year prices had already stopped in, high only against the average of the year before
	// (Germany in 1924: prices stood at December 1923's all year).
	for (const y of [...out]) if (monthly.some((m) => settled(yearly, m, y))) out.delete(y);
	return out;
}

/** The periods those years form, each with the last steady year before it. */
export function episodesOf(
	economy: string,
	high: ReadonlySet<Year>,
	yearly: YearPoints,
	breaks: readonly Year[] = []
): InflationEpisode[] {
	const out: InflationEpisode[] = [];
	for (const y of [...high].sort((a, b) => a - b)) {
		const last = out.at(-1);
		if (last && y - last.to <= JOIN_GAP + 1) last.to = y;
		else out.push({ economy, from: y, to: y });
	}
	for (const e of out) {
		for (let y = e.from - 1; yearly.has(y) && yearly.has(y - 1) && !breaks.includes(y); y--) {
			const p = yearly.get(y)!;
			const r = p.value / yearly.get(y - 1)!.value;
			if (high.has(y) || p.tier === 'D' || r > STEADY || r < 1 / STEADY) continue;
			e.stableYear = y;
			break;
		}
	}
	return out;
}

// ── Prices ────────────────────────────────────────────────────────────────────

/** Two indices that move apart by no more than this between years count as the same one. */
export const SAME_INDEX = 0.05;
/** Beyond this they disagree too much to be used together. */
export const DIFFERENT_INDEX = 0.3;

/** Prices rising faster than this in a month make its average a rough guide (Cagan 1956). */
const FAST = 1.5;
export const FAST_NOTE =
	'Prices rose by more than half this month, so a monthly average is only a rough guide to any day in it.';
export const DOUBLED_NOTE =
	'Prices more than doubled this month, so a monthly average is an order of magnitude only.';

/** A month's rating, given how fast prices rose in it. */
export function rateMonth<T extends { tier: Tier; note?: string }>(p: T, rise: number): T {
	if (!(rise > FAST)) return p;
	const [tier, note]: [Tier, string] =
		rise > HIGH_INFLATION ? ['D', DOUBLED_NOTE] : ['C', FAST_NOTE];
	return { ...p, tier: worstTier([p.tier, tier]), note: p.note ? `${p.note} ${note}` : note };
}

export interface ScaledPrices {
	points: Map<number, MonthPoint>;
	used: MonthlyPrices;
	report: string;
}

/**
 * An episode's months from the first index that fits: each year's months scaled to average to
 * its yearly value, a year without twelve months by the nearest year that has them.
 */
export function scalePrices(
	e: InflationEpisode,
	yearly: YearPoints,
	candidates: readonly MonthlyPrices[]
): ScaledPrices | undefined {
	let best: ScaledPrices | undefined;
	let bestRank = -Infinity;
	for (const c of candidates) {
		const years = Array.from({ length: e.to - e.from + 1 }, (_, i) => e.from + i);
		const scale = new Map<Year, number>();
		for (const y of years) {
			const m = yearMean(c.values, y);
			const a = yearly.get(y)?.value;
			if (m && a) scale.set(y, a / m);
		}
		// A year either side can stand in where the period itself has no complete year.
		if (!scale.size)
			for (const y of [e.from - 1, e.to + 1]) {
				const m = yearMean(c.values, y);
				const a = yearly.get(y)?.value;
				if (m && a) scale.set(y, a / m);
			}
		const base = c.base !== undefined && yearly.get(c.base)?.value;
		if (!scale.size && base) scale.set(c.base!, base);
		if (!scale.size) continue;
		const known = [...scale.keys()].sort((a, b) => a - b);
		let drift = 0;
		let at = known[0]!;
		for (let i = 1; i < known.length; i++) {
			const d = Math.abs(Math.log(scale.get(known[i]!)! / scale.get(known[i - 1]!)!));
			if (d > drift) [drift, at] = [d, known[i]!];
		}
		drift = Math.exp(drift) - 1;
		if (drift > DIFFERENT_INDEX) continue;
		const points = new Map<number, MonthPoint>();
		const differs =
			drift > SAME_INDEX
				? `This monthly index and the yearly one are different: between ${at - 1} and ${at} they move ${(drift * 100).toFixed(0)}% apart. Each year’s months are scaled to average to its yearly value.`
				: undefined;
		for (const y of years) {
			const near = known.reduce((a, b) => (Math.abs(b - y) < Math.abs(a - y) ? b : a));
			const tier = c.tier(y);
			for (const m of monthsOf(y)) {
				const v = c.values.get(m);
				if (v === undefined || c.wrong?.has(m)) continue;
				const own = c.own?.get(m);
				const note = [own?.note ?? c.note?.(y), differs].filter(Boolean).join(' ');
				const prev = c.wrong?.has(m - 1) ? undefined : c.values.get(m - 1);
				points.set(
					m,
					rateMonth(
						{
							value: v * scale.get(near)!,
							source: own?.source ?? c.source,
							tier: worstTier([own?.tier ?? tier, ...(differs ? ['C' as const] : [])]),
							...(note ? { note } : {})
						},
						prev ? v / prev : 1
					)
				);
			}
		}
		if (!points.size) continue;
		// More months first, then the closer fit; earlier candidates win ties.
		const rank = points.size - (drift > SAME_INDEX ? 6 : 0);
		if (rank > bestRank) {
			bestRank = rank;
			best = {
				points,
				used: c,
				report: `${e.economy} ${e.from}–${e.to}: ${c.source}, ${points.size} of ${years.length * 12} months, drift ${(drift * 100).toFixed(1)}%${drift > SAME_INDEX ? ` at ${at}` : ''}`
			};
		}
	}
	return best;
}

/** The month of the fastest rise, and how fast. */
export function peakOf(points: ReadonlyMap<number, MonthPoint>): InflationEpisode['peak'] {
	let best: { m: number; rate: number } | undefined;
	for (const [m, p] of points) {
		const prev = points.get(m - 1);
		if (prev && (!best || p.value / prev.value - 1 > best.rate))
			best = { m, rate: p.value / prev.value - 1 };
	}
	return best && { month: label(best.m), rate: Number(best.rate.toPrecision(3)) };
}

// ── Exchange rates ────────────────────────────────────────────────────────────

/** A year's monthly rates must average to within this of its yearly rate, or they're not used. */
export const FX_TOLERANCE = 0.05;
/** The same for a currency's first year, where the yearly rate may cover fewer months. */
export const FX_TOLERANCE_PARTIAL = 0.1;

/**
 * The unit a year's monthly rates are in, as the factor from it to the yearly rate's unit: one
 * of the lineage's own ratios, or undefined when the two don't fit (another rate, or two units
 * within the year).
 */
export function unitFactor(
	monthly: readonly number[],
	yearly: number,
	ratios: readonly number[]
): number | undefined {
	const r = yearly / mean([...monthly]);
	const tolerance = monthly.length === 12 ? FX_TOLERANCE : FX_TOLERANCE_PARTIAL;
	return ratios.find((f) => Math.abs(r / f - 1) <= tolerance);
}

/** Beyond this factor in a month, an exchange rate's move needs explaining. */
const MAX_MONTH_MOVE = 10;
export const JUMP_NOTE =
	'The official rate moved more than tenfold this month: a devaluation, or a different rate quoted from here on. Neither month shows what people paid.';

/** Rate D the months either side of a jump. */
export function rateJumps(points: Map<number, MonthPoint>): void {
	for (const [m, p] of points) {
		const prev = points.get(m - 1);
		if (!prev || p.market || Math.abs(Math.log(p.value / prev.value)) <= Math.log(MAX_MONTH_MOVE))
			continue;
		for (const x of [prev, p]) {
			x.tier = 'D';
			if (!x.note?.includes(JUMP_NOTE)) x.note = x.note ? `${x.note} ${JUMP_NOTE}` : JUMP_NOTE;
		}
	}
}

// ── Output ────────────────────────────────────────────────────────────────────

export function toMonthlySeries(
	points: ReadonlyMap<number, MonthPoint>,
	sourceIndex: (id: string) => number,
	noteIndex: (note: string) => number
): MonthlySeries | undefined {
	const ms = [...points.keys()].sort((a, b) => a - b);
	if (!ms.length) return undefined;
	const start = ms[0]!;
	const values: (number | null)[] = [];
	const segments: MonthlySegment[] = [];
	for (let m = start; m <= ms.at(-1)!; m++) {
		const p = points.get(m);
		const i = m - start;
		values.push(p ? Number(p.value.toPrecision(6)) : null);
		if (!p) continue;
		const s = sourceIndex(p.source);
		const n = p.note === undefined ? undefined : noteIndex(p.note);
		const last = segments.at(-1);
		if (last && last[1] === i - 1 && last[2] === s && last[3] === p.tier && last[4] === n)
			last[1] = i;
		else segments.push(n === undefined ? [i, i, s, p.tier] : [i, i, s, p.tier, n]);
	}
	return { start: label(start), values, segments };
}

/** Daily rates as stored: every day from the first, null where there was no quotation. */
export function dailySeries(
	all: readonly DailyRates[],
	sourceIndex: (id: string) => number,
	noteIndex: (note: string) => number
): Record<string, DailySeries> {
	const out: Record<string, DailySeries> = {};
	for (const r of all) {
		const start = [...r.values.keys()].sort()[0]!;
		const values: (number | null)[] = [];
		const segments: MonthlySegment[] = [];
		for (const [date, v] of r.values) {
			const i = daysBetween(start, date);
			while (values.length < i) values.push(null);
			values.push(v);
			const note = r.note(date);
			const n = note === undefined ? undefined : noteIndex(note);
			const tier = r.tier(date);
			const last = segments.at(-1);
			// A day without a quotation doesn't end a run: it has no value to rate.
			if (last && last[3] === tier && last[4] === n) last[1] = i;
			else
				segments.push(
					n === undefined
						? [i, i, sourceIndex(r.source), tier]
						: [i, i, sourceIndex(r.source), tier, n]
				);
		}
		out[r.currency] = { economy: r.economy, start, values, segments };
	}
	return out;
}
