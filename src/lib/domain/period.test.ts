import { describe, expect, it } from 'vitest';
import {
	daysBetween,
	formatPeriod,
	hasTemporal,
	monthAt,
	monthNumber,
	parsePeriod,
	periodText,
	utcStamp,
	weekday
} from './period.js';

describe('period', () => {
	it('detects Temporal', () => {
		expect(hasTemporal()).toBe(true);
	});

	it('stamps the UTC date, not the local one', () => {
		// 23:30 in New York on the 28th is already the 29th in UTC.
		const instant = Temporal.ZonedDateTime.from('2026-11-28T23:30[America/New_York]').toInstant();
		expect(utcStamp(instant)).toEqual({ today: '2026-11-29', now: '2026-11-29T04:30:00.000Z' });
	});

	it('counts whole calendar days', () => {
		expect(daysBetween('2026-11-28', '2026-11-29')).toBe(1);
		expect(daysBetween('2024-02-28', '2024-03-01')).toBe(2); // leap year
		expect(daysBetween('2026-03-07', '2026-03-09')).toBe(2); // across a DST change
		expect(daysBetween('2026-11-29', '2026-11-20')).toBe(-9);
	});
});

describe('months', () => {
	it('count through year ends, and back', () => {
		expect(monthNumber(1924, 1) - monthNumber(1923, 12)).toBe(1);
		expect(monthAt(monthNumber(1923, 12))).toEqual({ year: 1923, month: 12 });
	});

	it('are written and read as "1923-06"', () => {
		for (const t of ['1923', '1923-06', '1923-12']) expect(periodText(parsePeriod(t)!)).toBe(t);
		for (const t of ['1923-13', '1923-6', '1923-00', 'June 1923', '']) {
			expect(parsePeriod(t), t).toBeUndefined();
		}
		expect(periodText(parsePeriod('1923-11-05')!)).toBe('1923-11-05');
		for (const t of ['1923-11-31', '1923-02-29', '1923-11-00', '1923-11-5'])
			expect(parsePeriod(t), t).toBeUndefined();
		expect(parsePeriod('1924-02-29')).toEqual({ year: 1924, month: 2, day: 29 });
		expect(formatPeriod({ year: 1923, month: 11, day: 5 })).toBe('5 November 1923');
		// 15 November 1923 was a Thursday; 1 July 1945 and 30 November 1975 were Sundays.
		expect([weekday(1923, 11, 15), weekday(1945, 7, 1), weekday(1975, 11, 30)]).toEqual([4, 7, 7]);
		expect(formatPeriod({ year: 1923, month: 6 })).toBe('June 1923');
		expect(formatPeriod({ year: 1923 })).toBe('1923');
	});
});
