/**
 * Lookups into the annual series in `History` (docs/spec.md §6).
 */
import { dayNumber, monthNumber, parsePeriod, periodOf } from './period.js';
import type {
	AnnualSeries,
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
}

export function pointAt(s: AnnualSeries | undefined, year: Year): SeriesPoint | undefined {
	if (!s) return undefined;
	const value = s.values[year - s.start];
	if (value == null) return undefined;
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

/** First and last years with a value. */
export function seriesRange(s: AnnualSeries | undefined): [Year, Year] | undefined {
	if (!s) return undefined;
	let last = s.values.length - 1;
	while (last >= 0 && s.values[last] == null) last--;
	if (last < 0) return undefined;
	let first = 0;
	while (s.values[first] == null) first++;
	return [s.start + first, s.start + last];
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
