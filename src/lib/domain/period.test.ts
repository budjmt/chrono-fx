import { describe, expect, it } from 'vitest';
import { daysBetween, hasTemporal, utcStamp } from './period.js';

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
