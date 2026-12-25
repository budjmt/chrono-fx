/**
 * Price-level ratios between years, or months and days inside high inflation (docs/spec.md §4.2, §6.3). Gaps of up to five years at an
 * endpoint are interpolated (log-linear) and flagged tier D (F7), unless prices moved more than
 * tenfold across the gap; longer gaps inside the span make the calculation unavailable.
 */
import {
	anchorAt,
	dayPointAt,
	monthPointAt,
	pointAt,
	segmentsIn,
	seriesRange,
	type SeriesPoint
} from './history.js';
import { periodText } from './period.js';
import { worstTier } from './reliability.js';
import type {
	AnnualSeries,
	CurrencyId,
	DailySeries,
	EconomyId,
	History,
	Monthly,
	Period,
	PriceMeasure,
	SourceId,
	StepBasis,
	Tier,
	Year
} from './types.js';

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
			/** What the monthly index used measures, when not consumer prices. */
			measures?: PriceMeasure;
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
		// Before the yearly values, a year the anchors give (history.ts anchorAt) is as good as one.
		if (y < s.start ? !anchorAt(s, y) : s.values[y - s.start] == null) run.push(y);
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

/**
 * The period an economy's price data has for `p`: the month itself where there is a monthly
 * index (or a day of it, where the dollar was quoted), else its year.
 */
export function pricePeriod(monthly: Monthly | undefined, economy: EconomyId, p: Period): Period {
	if (!monthPointAt(monthly?.cpi[economy], p)) return { year: p.year };
	return dollarMove(monthly, economy, p) ? p : { year: p.year, month: p.month };
}

/**
 * An economy's daily dollar rates: of its currencies with any, the first quoted on `p`. Two can follow
 * each other in one period of high inflation, each with its own days (Yugoslavia, January 1994).
 */
export function dailyOf(
	monthly: Monthly | undefined,
	economy: EconomyId,
	p: Period
): [CurrencyId, DailySeries] | undefined {
	return Object.entries(monthly?.days ?? {}).find(
		([, s]) => s.economy === economy && dayPointAt(s, p)
	);
}

/** How far the dollar stood from its month's rate on a day, and what that is read from. */
function dollarMove(monthly: Monthly | undefined, economy: EconomyId, p: Period) {
	const daily = p.day ? dailyOf(monthly, economy, p) : undefined;
	if (!daily) return undefined;
	const day = dayPointAt(daily[1], p);
	const month = monthPointAt(monthly!.fx[daily[0]], p);
	return day && month ? { currency: daily[0], day, factor: day.value / month.value } : undefined;
}

export const DAY_PRICES =
	'No price index was kept by the day. This is the month’s, moved in step with the dollar from the month’s rate to the day’s. Shops could be days behind it.';
/** A day whose dollar was further than this from its month's is an estimate of size only. */
const NEAR_MONTH = 2;

/**
 * The yearly data between two periods, as the parts of each segment used. The years at the ends
 * are compared directly; the index only passes through those between (SeriesSegment `inside`).
 * A month at an end stands instead of its year.
 */
function yearlyParts(s: AnnualSeries, from: Period, to: Period) {
	const [lo, hi] = from.year <= to.year ? [from, to] : [to, from];
	const first = lo.month ? lo.year + 1 : lo.year;
	const last = hi.month ? hi.year - 1 : hi.year;
	if (first > last) return [];
	const ends = new Set([...(lo.month ? [] : [lo.year]), ...(hi.month ? [] : [hi.year])]);
	const out: { from: Year; to: Year; source: number; tier: Tier; note?: number }[] = [];
	// Years before the yearly values, from the anchors: a run per point, or per stretch between.
	for (let y = first; y <= Math.min(last, s.start - 1); y++) {
		const p = anchorAt(s, y);
		if (!p) continue;
		const prev = out.at(-1);
		if (
			prev &&
			prev.to === y - 1 &&
			prev.tier === p.tier &&
			prev.source === p.source &&
			prev.note === p.note
		)
			prev.to = y;
		else
			out.push({
				from: y,
				to: y,
				source: p.source,
				tier: p.tier,
				...(p.note === undefined ? {} : { note: p.note })
			});
	}
	for (const [x, y, source, tier, note, inside] of segmentsIn(s, first, last)) {
		const a = Math.max(x, first);
		const b = Math.min(y, last);
		const whole = { from: a, to: b, source, tier, ...(note === undefined ? {} : { note }) };
		if (!inside) {
			out.push(whole);
			continue;
		}
		const between = {
			source,
			tier: inside[0],
			...(inside[1] === undefined ? {} : { note: inside[1] })
		};
		const atA = ends.has(a);
		const atB = b !== a && ends.has(b);
		if (atA) out.push({ ...whole, to: a });
		const [c, d] = [atA ? a + 1 : a, atB ? b - 1 : b];
		if (c <= d) out.push({ from: c, to: d, ...between });
		if (atB) out.push({ ...whole, from: b });
	}
	return out;
}

export function priceRatio(
	history: History,
	economy: EconomyId,
	from: Period,
	to: Period,
	monthly?: Monthly
): PriceRatio {
	const s = history.cpi[economy];
	if (!s) return { ok: false, missing: [from.year, to.year] };
	const ms = monthly?.cpi[economy];
	// A month's index is on the yearly scale, so either kind compares with the other.
	const level = (p: Period) => {
		const m = monthPointAt(ms, p);
		if (!m) return valueAt(s, p.year);
		const move = dollarMove(monthly, economy, p);
		return {
			value: m.value * (move?.factor ?? 1),
			interpolated: false,
			month: m,
			...(move ? { move } : {})
		};
	};
	const a = level(from);
	const b = level(to);
	const gaps = unbridgeable(s, from.year, to.year).filter((y) => y !== from.year && y !== to.year);
	const missing = [...(a ? [] : [from.year]), ...(b ? [] : [to.year]), ...gaps];
	const [lo, hi] = [Math.min(from.year, to.year), Math.max(from.year, to.year)];
	// A break at the later end isn't among the gaps (the ends are left out above), so check it here.
	if (a && b && !gaps.length && breakIn(s, lo, hi)) missing.push(hi);
	if (!a || !b || missing.length)
		return { ok: false, missing: [...new Set(missing)].sort((x, y) => x - y) };

	const interpolated = [
		...(a.interpolated ? [from.year] : []),
		...(b.interpolated ? [to.year] : [])
	];
	const basis: StepBasis[] = yearlyParts(s, from, to).map((p) => {
		const text = p.note !== undefined ? history.notes?.[p.note] : undefined;
		return {
			series: 'cpi',
			key: economy,
			from: p.from,
			to: p.to,
			source: history.sources[p.source]!.id,
			tier: p.tier,
			...(text ? { note: text } : {})
		};
	});
	for (const [p, l] of [
		[from, a],
		[to, b]
	] as const) {
		if (!('month' in l)) continue;
		const { move } = l as { month: SeriesPoint; move?: ReturnType<typeof dollarMove> };
		const text = l.month.note !== undefined ? monthly!.notes[l.month.note] : undefined;
		const note = move ? DAY_PRICES : text;
		const far = move && Math.abs(Math.log(move.factor)) > Math.log(NEAR_MONTH);
		const entry: StepBasis = {
			series: 'cpi',
			key: economy,
			from: p.year,
			to: p.year,
			month: periodText(move ? p : { year: p.year, month: p.month }),
			source: monthly!.sources[l.month.source]!.id,
			tier: move ? worstTier([l.month.tier, far ? 'D' : 'C']) : l.month.tier,
			...(note ? { note } : {})
		};
		// In time order, as the yearly parts are.
		const entries = move
			? [
					entry,
					{
						series: 'fx' as const,
						key: move.currency,
						from: p.year,
						to: p.year,
						month: periodText(p),
						source: monthly!.sources[move.day.source]!.id,
						tier: move.day.tier
					}
				]
			: [entry];
		if (p.year <= lo && (p === from || from.year !== to.year)) basis.unshift(...entries);
		else basis.push(...entries);
	}
	return {
		ok: true,
		factor: b.value / a.value,
		tier: worstTier([
			...basis.map((x) => x.tier),
			...(interpolated.length ? (['D'] as Tier[]) : [])
		]),
		sources: [...new Set(basis.map((x) => x.source))],
		notes: [...new Set(basis.flatMap((x) => x.note ?? []))],
		interpolated,
		...(ms?.measures && basis.some((x) => x.month) ? { measures: ms.measures } : {}),
		basis
	};
}

/** The latest year with an index value: what "now" means for inflation. */
export function latestYear(history: History, economy: EconomyId): Year | undefined {
	return seriesRange(history.cpi[economy])?.[1];
}
