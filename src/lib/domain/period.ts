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

/**
 * The earliest year a pin may be set to (from a URL or the year input): 3000 BCE, before the
 * oldest money with prices (the Mesopotamian shekel). Years are astronomical: 1 BCE is 0, 44 BCE
 * is −43 (`formatYear`).
 */
export const EARLIEST_YEAR: Year = -2999;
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
	month: ((((n % 12) + 12) % 12) + 1) as Month
});

/**
 * Days since 1970 of a date, so they can be compared and counted. Set through setUTCFullYear,
 * because Date.UTC reads years 0–99 as 1900–1999.
 */
export const dayNumber = (year: Year, month: Month | number, day: number): number =>
	new Date(0).setUTCFullYear(year, month - 1, day) / 86_400_000;

/** The days of a month. */
export const daysIn = (year: Year, month: Month): number =>
	dayNumber(year, month + 1, 1) - dayNumber(year, month, 1);

/** Monday 1 to Sunday 7. */
export const weekday = (year: Year, month: Month, day: number): number =>
	((((dayNumber(year, month, day) + 3) % 7) + 7) % 7) + 1;

const two = (n: number) => String(n).padStart(2, '0');

/**
 * "1923-11-15", "1923-11" or "1923": how data files and links write a period. Years before 1 CE
 * as people write them, "44BCE", not as the astronomical −43 a reader would take for 43 BCE.
 */
export function periodText(p: Period): string {
	const year = p.year > 0 ? String(p.year) : `${1 - p.year}BCE`;
	if (!p.month) return year;
	return `${year}-${two(p.month)}${p.day ? `-${two(p.day)}` : ''}`;
}

/**
 * Read `periodText` back; undefined when it isn't a year, a month or a day. Also takes "44 BCE",
 * "44 BC", "500 CE" and "AD 500", in any case, and a signed astronomical year ("-43").
 */
export function parsePeriod(s: string): Period | undefined {
	const m =
		/^(?:(?<ad>ad)\s*)?(?<y>-?\d{1,4})(?:\s*(?<era>bce|bc|ce|ad))?(?:-(?<mo>0[1-9]|1[0-2])(?:-(?<d>\d{2}))?)?$/i.exec(
			s.trim()
		)?.groups;
	if (!m) return undefined;
	const era = (m.era ?? m.ad)?.toLowerCase();
	const n = Number(m.y);
	// A signed year is astronomical; one with an era counts from 1 (there is no year 0 BCE or CE).
	if (era && (m.ad && m.era ? true : n < 1 || m.y!.startsWith('-'))) return undefined;
	const year = era === 'bce' || era === 'bc' ? 1 - n : n;
	if (!m.mo) return { year };
	const month = Number(m.mo) as Month;
	if (!m.d) return { year, month };
	const day = Number(m.d);
	return day >= 1 && day <= daysIn(year, month) ? { year, month, day } : undefined;
}

/**
 * A year as people read it: "1923", "500 CE", "44 BCE". There is no year 0: astronomical 0 is
 * 1 BCE. "CE" only below 1000, where a bare number could be taken for an amount or a code.
 */
export function formatYear(year: Year): string {
	if (year <= 0) return `${1 - year} BCE`;
	return year < 1000 ? `${year} CE` : String(year);
}

/**
 * Two years as a span, the era written once where both share it: "1817–1960", "510–100 BCE",
 * "309–700 CE", "211 BCE – 215 CE" (spaced, as each side has its own era). One year when equal.
 */
export function formatYears(from: Year | undefined, to: Year): string {
	if (from === undefined) return `?–${formatYear(to)}`;
	if (from === to) return formatYear(from);
	if (to <= 0) return `${1 - from}–${1 - to} BCE`;
	if (from <= 0) return `${formatYear(from)} – ${to} CE`;
	return from < 1000 ? `${from}–${to} CE` : `${from}–${to}`;
}

/**
 * A period as text: "15 November 1923", "June 1923", or "1923" ("44 BCE"). Months are in English unless a locale is given, to
 * match the sentences they stand in.
 */
export function formatPeriod(p: Period, locale = 'en', month: 'long' | 'short' = 'long'): string {
	if (!p.month) return formatYear(p.year);
	return `${p.day ? `${p.day} ` : ''}${monthName(p.month, locale, month)} ${formatYear(p.year)}`;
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
		if (/^[+-]?\d{4,6}$/.test(iso)) return formatYear(yearOf(iso));
		return Temporal.PlainDate.from(iso).toLocaleString(locale, { dateStyle: 'medium' });
	} catch {
		return iso;
	}
}

/**
 * The date of a changeover or a cited work as lists show it: a year alone as people read it ("500 BCE", "301 CE"),
 * a fuller date as the ISO string it is.
 */
export function readableDate(iso: string): string {
	return /^[+-]?\d{4,6}$/.test(iso) ? formatYear(yearOf(iso)) : iso;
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

/**
 * The year span some names end with, which lists showing their own years drop: CLDR's
 * "Zairean Zaire (1971–1993)", and the catalog's "(211 BCE – 215 CE)" or "(510–100 BCE)".
 */
export const NAME_YEARS = /\s*\(\d{1,4}(?:\s*B?CE)?\s*[–—-]\s*\d{1,4}(?:\s*B?CE)?\)\s*$/;
