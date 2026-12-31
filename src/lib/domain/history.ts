/**
 * Lookups into the annual series in `History` (docs/spec.md §6).
 */
import { dayNumber, monthNumber, parsePeriod, periodOf } from './period.js';
import type {
	AnnualSeries,
	CurrencyId,
	DailySeries,
	History,
	Monthly,
	MonthlySeries,
	Period,
	Tier,
	Year
} from './types.js';

export interface SeriesPoint {
	value: number;
	tier: Tier;
	/** Index into `History.sources`. */
	source: number;
	/** Index into `History.notes`. */
	note?: number;
	/** The range the sources give, for a value from anchors ("between 8 and 25"). */
	low?: number;
	high?: number;
	/** What an anchor's value is quoted in, where it isn't the series' hub (SeriesAnchor.hub). */
	hub?: CurrencyId;
}

/**
 * What a series' value for `year` is units of this currency per: the dollar for its yearly
 * values; for its anchors, the point's own hub, else the series'.
 */
export function hubAt(s: AnnualSeries | undefined, year: Year): CurrencyId {
	if (!s?.hub) return 'USD';
	if (year >= s.start && s.values.length) {
		if (s.values[year - s.start] != null) return 'USD';
		const a = coveringAnchor(s, year);
		return a ? (a.hub ?? s.hub) : 'USD';
	}
	return anchorAt(s, year)?.hub ?? s.hub;
}

/**
 * `find`, with its answer for each series and year kept: a conversion asks for the same year of a
 * long list of anchors several times, and the summary build (build-summary.ts) for every year of
 * them all. A series isn't changed once it is read from history.json, nor is a point.
 */
function remembered(
	find: (s: AnnualSeries, year: Year) => Readonly<SeriesPoint> | undefined
): typeof find {
	const known = new WeakMap<AnnualSeries, Map<Year, Readonly<SeriesPoint> | undefined>>();
	return (s, year) => {
		if (!s.anchors?.length) return undefined;
		let years = known.get(s);
		if (!years) known.set(s, (years = new Map()));
		let point = years.get(year);
		if (!point && !years.has(year)) years.set(year, (point = find(s, year)));
		return point;
	};
}

/**
 * The anchor whose own span takes `year` (the nearest, if several do): what fills a year the
 * yearly values leave empty, where a point covers it. Never estimated between points, so a gap
 * the yearly values leave on purpose stays one unless a source covers it.
 */
const coveringAnchor = remembered((s, year) => {
	let best: NonNullable<AnnualSeries['anchors']>[number] | undefined;
	for (const a of s.anchors ?? []) {
		if (a.ownHub) continue;
		const d = Math.abs(year - a.year);
		if (d <= a.span && (!best || d < Math.abs(year - best.year))) best = a;
	}
	return best && pointOf(best);
});

/** The anchor kept for conversions to or from `other` (SeriesAnchor.ownHub, ownFor), if one covers `year`. */
export function ownAnchorAt(
	s: AnnualSeries | undefined,
	year: Year,
	other: CurrencyId
): SeriesPoint | undefined {
	const a = s?.anchors?.find(
		(a) =>
			a.ownHub &&
			(a.ownFor ? a.ownFor.includes(other) : a.hub === other) &&
			Math.abs(year - a.year) <= a.span
	);
	return a && pointOf(a);
}

/** A series' anchors less those that stand alone, worked out once for each list. */
const joinableCache = new WeakMap<object, NonNullable<AnnualSeries['anchors']>>();
function joinableAnchors(list: NonNullable<AnnualSeries['anchors']>) {
	let out = joinableCache.get(list);
	if (!out)
		joinableCache.set(
			list,
			(out = list.some((p) => p.alone || p.ownHub)
				? list.filter((p) => !p.alone && !p.ownHub)
				: list)
		);
	return out;
}

/**
 * The value for a year from a series' anchors (AnnualSeries.anchors): the point whose span takes
 * the year (the nearest, if several do), else one interpolated geometrically between the points
 * either side when they are within `reach` years, rated E, with its range interpolated likewise.
 */
export const anchorAt = remembered((s, year) => {
	const list = s.anchors!;
	const covering = coveringAnchor(s, year);
	if (covering) return covering;
	// A point that stands alone covers only its own span: it is no one's neighbour, so the points
	// either side of it may still join.
	const joinable = joinableAnchors(list);
	const i = joinable.findIndex((a) => a.year > year);
	if (i <= 0) return undefined;
	const [a, b] = [joinable[i - 1]!, joinable[i]!];
	// From the edges of their spans: a span already stands for the years it covers.
	const [lo, hi] = [a.year + a.span, b.year - b.span];
	if (s.reach === undefined || hi - lo > s.reach || a.hub !== b.hub || a.region !== b.region)
		return undefined;
	const t = (year - lo) / (hi - lo);
	const mid = (x: number, y: number) => Math.exp(Math.log(x) * (1 - t) + Math.log(y) * t);
	const range =
		a.low !== undefined && a.high !== undefined && b.low !== undefined && b.high !== undefined
			? { low: mid(a.low, b.low), high: mid(a.high, b.high) }
			: {};
	return {
		value: mid(a.value, b.value),
		tier: 'E',
		source: a.source,
		...range,
		...(a.hub ? { hub: a.hub } : {})
	};
});

const pointOf = (a: NonNullable<AnnualSeries['anchors']>[number]): SeriesPoint => ({
	value: a.value,
	tier: a.tier,
	source: a.source,
	...(a.note !== undefined ? { note: a.note } : {}),
	...(a.low !== undefined && a.high !== undefined ? { low: a.low, high: a.high } : {}),
	...(a.hub ? { hub: a.hub } : {})
});

export function pointAt(
	s: AnnualSeries | undefined,
	year: Year
): Readonly<SeriesPoint> | undefined {
	if (!s) return undefined;
	// Before the yearly values (or a series of anchors alone): the anchors.
	if (year < s.start || !s.values.length) return anchorAt(s, year);
	const value = s.values[year - s.start];
	// A year the yearly values leave empty: a point that covers it, if any.
	if (value == null) return coveringAnchor(s, year);
	const seg = s.segments.find(([from, to]) => from <= year && year <= to);
	if (!seg) return undefined;
	return { value, tier: seg[3], source: seg[2], ...(seg[4] !== undefined ? { note: seg[4] } : {}) };
}

/** The value for a month, if the series has one. */
export function monthPointAt(s: MonthlySeries | undefined, p: Period): SeriesPoint | undefined {
	if (!s || !p.month) return undefined;
	const start = periodOf(s.start);
	return at(s, monthNumber(p.year, p.month) - monthNumber(start.year, start.month!));
}

/** The value for a day, where there are daily ones and one is quoted. */
export function dayPointAt(s: DailySeries | undefined, p: Period): SeriesPoint | undefined {
	if (!s || !p.month || !p.day) return undefined;
	const start = parsePeriod(s.start)!;
	return at(s, dayNumber(p.year, p.month, p.day) - dayNumber(start.year, start.month!, start.day!));
}

function at(s: Pick<MonthlySeries, 'values' | 'segments'>, i: number): SeriesPoint | undefined {
	const value = s.values[i];
	if (value == null) return undefined;
	const seg = s.segments.find(([from, to]) => from <= i && i <= to);
	if (!seg) return undefined;
	return { value, tier: seg[3], source: seg[2], ...(seg[4] !== undefined ? { note: seg[4] } : {}) };
}

/** First and last years with a value, the anchors' spans included. */
export function seriesRange(s: AnnualSeries | undefined): [Year, Year] | undefined {
	if (!s) return undefined;
	let last = s.values.length - 1;
	while (last >= 0 && s.values[last] == null) last--;
	let first = 0;
	while (first <= last && s.values[first] == null) first++;
	// A point kept for one other currency isn't a value of the series (SeriesAnchor.ownHub).
	const own = s.anchors?.filter((p) => !p.ownHub);
	const a = own?.[0];
	const z = own?.at(-1);
	const from = a ? a.year - a.span : last >= 0 ? s.start + first : undefined;
	const to = last >= 0 ? s.start + last : z ? z.year + z.span : undefined;
	return from === undefined || to === undefined ? undefined : [from, to];
}

/** Distinct adjustment notes for the given note indices. */
export function notesFor(history: History | Monthly, indices: (number | undefined)[]): string[] {
	const out = new Set<string>();
	for (const i of indices) if (i !== undefined && history.notes?.[i]) out.add(history.notes[i]);
	return [...out];
}

/** Segments overlapping [from, to]. */
export function segmentsIn(s: AnnualSeries, from: Year, to: Year) {
	const [a, b] = from <= to ? [from, to] : [to, from];
	return s.segments.filter(([x, y]) => x <= b && y >= a);
}
