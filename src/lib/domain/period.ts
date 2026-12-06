/**
 * Calendar helpers (docs/spec.md §5 "period.ts"). All date handling goes through here: parsing ISO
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
import type { Month, Period, Year } from './types.js';

export type { Period };

/** A point in time for a conversion side: a year or month, or "now" (current rates). */
export type When = Period | 'now';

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

/** The period an ISO date or partial date falls in, at month precision when it has one (not days). */
export function periodOf(iso: string): Period {
	const m = ISO_DATE.exec(iso);
	if (!m) throw new Error(`Not an ISO date: ${iso}`);
	const month = m[2] ? (Number(m[2]) as Period['month']) : undefined;
	return month ? { year: Number(m[1]), month } : { year: Number(m[1]) };
}

/** Orders periods; a bare year sorts before any month in it, a month before its days. */
export function comparePeriod(a: Period, b: Period): number {
	return a.year - b.year || (a.month ?? 0) - (b.month ?? 0) || (a.day ?? 0) - (b.day ?? 0);
}

/** The year a When stands for, given the current year. */
export function yearOfWhen(w: When, currentYear: Year): Year {
	return w === 'now' ? currentYear : w.year;
}

export function sameWhen(a: When, b: When): boolean {
	if (a === 'now' || b === 'now') return a === b;
	return comparePeriod(a, b) === 0;
}

/** Months counted from year 0, so they can be compared and stepped through. */
export const monthNumber = (year: Year, month: Month | number): number => year * 12 + month - 1;

/** The month a `monthNumber` stands for. */
export const monthAt = (n: number): { year: Year; month: Month } => ({
	year: Math.floor(n / 12),
	month: ((n % 12) + 1) as Month
});

/** Days since 1970 of a date, so they can be compared and counted. */
export const dayNumber = (year: Year, month: Month | number, day: number): number =>
	Date.UTC(year, month - 1, day) / 86_400_000;

/** The days of a month. */
export const daysIn = (year: Year, month: Month): number =>
	dayNumber(year, month + 1, 1) - dayNumber(year, month, 1);

/** Monday 1 to Sunday 7. */
export const weekday = (year: Year, month: Month, day: number): number =>
	((((dayNumber(year, month, day) + 3) % 7) + 7) % 7) + 1;

const two = (n: number) => String(n).padStart(2, '0');

/** "1923-11-15", "1923-11" or "1923": how data files and links write a period. */
export function periodText(p: Period): string {
	if (!p.month) return String(p.year);
	return `${p.year}-${two(p.month)}${p.day ? `-${two(p.day)}` : ''}`;
}

/** Read `periodText` back; undefined when it isn't a year, a month or a day. */
export function parsePeriod(s: string): Period | undefined {
	const m = /^(\d{1,4})(?:-(0[1-9]|1[0-2])(?:-(\d{2}))?)?$/.exec(s);
	if (!m) return undefined;
	const year = Number(m[1]);
	if (!m[2]) return { year };
	const month = Number(m[2]) as Month;
	if (!m[3]) return { year, month };
	const day = Number(m[3]);
	return day >= 1 && day <= daysIn(year, month) ? { year, month, day } : undefined;
}

/**
 * A period as text: "15 November 1923", "June 1923", or "1923". Months are in English unless a locale is given, to
 * match the sentences they stand in.
 */
export function formatPeriod(p: Period, locale = 'en', month: 'long' | 'short' = 'long'): string {
	if (!p.month) return String(p.year);
	return `${p.day ? `${p.day} ` : ''}${monthName(p.month, locale, month)} ${p.year}`;
}

export function monthName(m: Month, locale = 'en', style: 'long' | 'short' = 'long'): string {
	return new Intl.DateTimeFormat(locale, { month: style, timeZone: 'UTC' }).format(
		Date.UTC(2001, m - 1, 15)
	);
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
