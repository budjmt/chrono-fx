/**
 * Price-level ratios between years (README §4.2, §6.3). Gaps of up to five years at an
 * endpoint are interpolated (log-linear) and flagged tier D (F7), unless prices moved more than
 * tenfold across the gap; longer gaps inside the span make the calculation unavailable.
 */
import { notesFor, pointAt, segmentsIn, seriesRange } from './history.js';
import { worstTier } from './reliability.js';
import type { AnnualSeries, EconomyId, History, SourceId, StepBasis, Tier, Year } from './types.js';

export const MAX_GAP = 5;
/** Beyond this, a point between the two sides of a gap would be invented (Germany 1923). */
const MAX_GAP_MOVE = 10;

export type PriceRatio =
	| {
			ok: true;
			factor: number;
			tier: Tier;
			sources: SourceId[];
			interpolated: Year[];
			notes: string[];
			/** The segments spanned, clipped to the years asked for. */
			basis: StepBasis[];
	  }
	| { ok: false; missing: Year[] };

/** Index value at `year`, interpolating across a short gap. */
function valueAt(
	s: AnnualSeries,
	year: Year
): { value: number; interpolated: boolean } | undefined {
	const p = pointAt(s, year);
	if (p) return { value: p.value, interpolated: false };
	let lo = year - 1;
	let hi = year + 1;
	while (lo >= s.start && s.values[lo - s.start] == null && year - lo <= MAX_GAP) lo--;
	while (hi < s.start + s.values.length && s.values[hi - s.start] == null && hi - year <= MAX_GAP)
		hi++;
	const a = pointAt(s, lo);
	const b = pointAt(s, hi);
	if (!a || !b || hi - lo - 1 > MAX_GAP || breakIn(s, lo, hi)) return undefined;
	if (Math.max(a.value / b.value, b.value / a.value) > MAX_GAP_MOVE) return undefined;
	const t = (year - lo) / (hi - lo);
	return {
		value: Math.exp(Math.log(a.value) * (1 - t) + Math.log(b.value) * t),
		interpolated: true
	};
}

/** Whether a break lies in (lo, hi]: the values at lo and hi can't be compared. */
const breakIn = (s: AnnualSeries, lo: Year, hi: Year) => !!s.breaks?.some((y) => y > lo && y <= hi);

/**
 * Years in [from, to] that are missing and not bridgeable: runs longer than MAX_GAP, and any
 * run ending at a break. A break with no missing years before it is reported as that year.
 */
function unbridgeable(s: AnnualSeries, from: Year, to: Year): Year[] {
	const [a, b] = from <= to ? [from, to] : [to, from];
	const out: Year[] = [];
	let run: Year[] = [];
	for (let y = a; y <= b; y++) {
		if (s.values[y - s.start] == null) run.push(y);
		else {
			const broken = y > a && s.breaks?.includes(y);
			if (run.length > MAX_GAP || (broken && run.length)) out.push(...run);
			else if (broken) out.push(y);
			run = [];
		}
	}
	if (run.length > MAX_GAP) out.push(...run); // a short trailing run is bridged by valueAt
	return out;
}

export function priceRatio(history: History, economy: EconomyId, from: Year, to: Year): PriceRatio {
	const s = history.cpi[economy];
	if (!s) return { ok: false, missing: [from, to] };
	const a = valueAt(s, from);
	const b = valueAt(s, to);
	const gaps = unbridgeable(s, from, to).filter((y) => y !== from && y !== to);
	const missing = [...(a ? [] : [from]), ...(b ? [] : [to]), ...gaps];
	if (!a || !b || gaps.length)
		return { ok: false, missing: [...new Set(missing)].sort((x, y) => x - y) };

	const segs = segmentsIn(s, from, to);
	const interpolated = [...(a.interpolated ? [from] : []), ...(b.interpolated ? [to] : [])];
	return {
		ok: true,
		factor: b.value / a.value,
		tier: worstTier([...segs.map((g) => g[3]), ...(interpolated.length ? (['D'] as Tier[]) : [])]),
		sources: [...new Set(segs.map((g) => history.sources[g[2]]!.id))],
		notes: notesFor(
			history,
			segs.map((g) => g[4])
		),
		interpolated,
		basis: segs.map(([x, y, src, tier, note]) => {
			const text = note !== undefined ? history.notes?.[note] : undefined;
			return {
				series: 'cpi',
				key: economy,
				from: Math.max(x, Math.min(from, to)),
				to: Math.min(y, Math.max(from, to)),
				source: history.sources[src]!.id,
				tier,
				...(text ? { note: text } : {})
			};
		})
	};
}

/** The latest year with an index value: what "now" means for inflation. */
export function latestYear(history: History, economy: EconomyId): Year | undefined {
	return seriesRange(history.cpi[economy])?.[1];
}
