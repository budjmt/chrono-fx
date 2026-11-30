/**
 * Calendar helpers (README §5 "period.ts"). All date handling goes through here: parsing ISO
 * date strings, the periods a conversion side can be pinned to, year bounds, and date
 * arithmetic built on the JS Temporal API. Dates stay plain ISO strings in data, snapshots and
 * URLs; Temporal objects are only used inside these functions.
 *
 * Calendar dates are ISO (proleptic Gregorian) and "today" is the UTC date, matching how the
 * rate providers date their observations.
 *
 * Parsing and comparing periods doesn't need Temporal, so conversions keep working in browsers
 * without it; only "now" stamps, day arithmetic and localized dates do.
 */
import type { Period, Year } from './types.js';

export type { Period };

/** A point in time for a conversion side: a period, or "now" (current rates). */
export type When = Year | 'now';

/** The earliest year a pin may be set to (from a URL or the year input). */
export const EARLIEST_YEAR: Year = 1000;
/** The year slider's default range starts here; it narrows to what the data covers. */
export const SLIDER_FIRST_YEAR: Year = 1500;

const ISO_DATE = /^([+-]?\d{4,6})(?:-(\d{2})(?:-(\d{2}))?)?$/;

/** The year of an ISO date or partial date ("1999", "1999-01", "1999-01-01", "-000500-03"). */
export function yearOf(iso: string): Year {
	const m = ISO_DATE.exec(iso);
	if (!m) throw new Error(`Not an ISO date: ${iso}`);
	return Number(m[1]);
}

/** The period an ISO date or partial date falls in, at month precision when it has one. */
export function periodOf(iso: string): Period {
	const m = ISO_DATE.exec(iso);
	if (!m) throw new Error(`Not an ISO date: ${iso}`);
	const month = m[2] ? (Number(m[2]) as Period['month']) : undefined;
	return month ? { year: Number(m[1]), month } : { year: Number(m[1]) };
}

/** Orders periods; a bare year sorts before any month in it. */
export function comparePeriod(a: Period, b: Period): number {
	return a.year - b.year || (a.month ?? 0) - (b.month ?? 0);
}

/** The year a When stands for, given the current year. */
export function yearOfWhen(w: When, currentYear: Year): Year {
	return w === 'now' ? currentYear : w;
}

/**
 * A date for display, in the locale's style ("Nov 30, 2026"), or the ISO string where
 * Temporal or the date itself can't be read. Partial dates ("1999-01") show as month and year.
 */
export function formatDate(iso: string, locale?: string): string {
	if (!hasTemporal()) return iso;
	try {
		if (/^\d{4}-\d{2}$/.test(iso)) {
			return Temporal.PlainYearMonth.from(iso).toLocaleString(locale, {
				year: 'numeric',
				month: 'short',
				calendar: 'iso8601'
			});
		}
		if (/^\d{4}$/.test(iso)) return iso;
		return Temporal.PlainDate.from(iso).toLocaleString(locale, { dateStyle: 'medium' });
	} catch {
		return iso;
	}
}

/** False in browsers that haven't shipped Temporal yet; the UI warns and degrades. */
export function hasTemporal(): boolean {
	return typeof globalThis.Temporal !== 'undefined';
}

/** The current instant, plus its UTC calendar date: the stamps a rate snapshot carries. */
export function utcStamp(now: Temporal.Instant = Temporal.Now.instant()): {
	today: string;
	now: string;
} {
	return {
		today: now.toZonedDateTimeISO('UTC').toPlainDate().toString(),
		now: now.toString({ fractionalSecondDigits: 3 })
	};
}

/** The UTC calendar date of a moment given in epoch milliseconds (a file's mtime, say). */
export function utcDateOf(epochMs: number): string {
	return Temporal.Instant.fromEpochMilliseconds(Math.round(epochMs))
		.toZonedDateTimeISO('UTC')
		.toPlainDate()
		.toString();
}

/** Days of its year before `date` (YYYY-MM-DD): 0 for 1 January. */
export function daysBefore(date: string): number {
	return Temporal.PlainDate.from(date).dayOfYear - 1;
}

/** Whole days from `from` to `to` (YYYY-MM-DD); negative when `to` is earlier. */
export function daysBetween(from: string, to: string): number {
	return Temporal.PlainDate.from(from).until(Temporal.PlainDate.from(to), { largestUnit: 'days' })
		.days;
}
