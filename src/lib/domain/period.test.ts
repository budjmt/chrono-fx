import { describe, expect, it } from 'vitest';
import {
	readableDate,
	daysBetween,
	dayNumber,
	formatDate,
	formatPeriod,
	formatYear,
	formatYears,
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

describe('years before 1000 and BCE', () => {
	it('are shown as BCE, and as CE only below 1000', () => {
		expect([2026, 1000, 999, 1, 0, -1, -43, -210].map(formatYear)).toEqual([
			'2026',
			'1000',
			'999 CE',
			'1 CE',
			'1 BCE',
			'2 BCE',
			'44 BCE',
			'211 BCE'
		]);
		expect(formatPeriod({ year: -43, month: 3, day: 15 })).toBe('15 March 44 BCE');
	});

	it('write the era once in a span that keeps to one', () => {
		expect(formatYears(1817, 1960)).toBe('1817–1960');
		expect(formatYears(-509, -99)).toBe('510–100 BCE');
		expect(formatYears(309, 700)).toBe('309–700 CE');
		expect(formatYears(700, 1050)).toBe('700–1050 CE');
		expect(formatYears(-210, 215)).toBe('211 BCE – 215 CE');
		expect(formatYears(0, 1)).toBe('1 BCE – 1 CE');
		expect(formatYears(-43, -43)).toBe('44 BCE');
	});

	it('have no year 0: 1 BCE is followed by 1 CE', () => {
		expect(parsePeriod('1BCE')!.year + 1).toBe(parsePeriod('1 CE')!.year);
		expect(formatYear(parsePeriod('1 BCE')!.year + 1)).toBe('1 CE');
		for (const t of ['0 BCE', '0 CE', '-5 BCE', 'AD 5 BCE'])
			expect(parsePeriod(t), t).toBeUndefined();
	});

	it('are written in links as people write them, and read back in any usual form', () => {
		expect(periodText({ year: -43 })).toBe('44BCE');
		expect(periodText({ year: 0 })).toBe('1BCE');
		expect(periodText({ year: 79 })).toBe('79');
		for (const t of ['44BCE', '44 BCE', '44 bc', '44BC', '-43']) {
			expect(parsePeriod(t), t).toEqual({ year: -43 });
		}
		for (const t of ['79', '79 CE', 'AD 79', 'ad79', '79AD'])
			expect(parsePeriod(t), t).toEqual({ year: 79 });
		expect(parsePeriod('44BCE-03-15')).toEqual({ year: -43, month: 3, day: 15 });
		expect(periodText({ year: -43, month: 3, day: 15 })).toBe('44BCE-03-15');
	});

	it('count days and months across years 0–99 and below zero', () => {
		// Date.UTC would read 79 as 1979.
		expect(dayNumber(80, 1, 1) - dayNumber(79, 1, 1)).toBe(365);
		expect(dayNumber(1, 1, 1) - dayNumber(0, 1, 1)).toBe(366); // 1 BCE was a leap year (proleptic)
		expect(monthAt(monthNumber(-43, 3))).toEqual({ year: -43, month: 3 });
		expect(monthAt(monthNumber(0, 12) + 1)).toEqual({ year: 1, month: 1 });
		expect(weekday(1970, 1, 1)).toBe(4); // a Thursday, as before
	});

	it('show a bare ISO year with its era', () => {
		expect(formatDate('-000043')).toBe('44 BCE');
		expect(formatDate('0079')).toBe('79 CE');
		expect(formatDate('1923')).toBe('1923');
	});

	it('show a changeover’s date as people read it, or in full', () => {
		expect(readableDate('-0499')).toBe('500 BCE');
		expect(readableDate('0301')).toBe('301 CE');
		expect(readableDate('1971')).toBe('1971');
		expect(readableDate('1971-02-15')).toBe('1971-02-15');
		expect(readableDate('1990-03')).toBe('1990-03');
	});
});
