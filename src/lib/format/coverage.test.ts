import { describe, expect, it } from 'vitest';
import type { CoverageSpan } from '#lib/domain/types.js';
import {
	bestTier,
	describeCoverage,
	meetsTier,
	territoryName,
	tierAt,
	timelineTicks
} from './coverage.js';

const usd: CoverageSpan[] = [
	[1792, 1910, 'C'],
	[1911, 1959, 'B'],
	[1960, 2025, 'A']
];

describe('coverage', () => {
	it('describes a range, its tiers and its gaps', () => {
		expect(describeCoverage(usd)).toEqual({
			range: '1792–2025',
			tiers: 'A–C',
			best: 'A',
			worst: 'C',
			detail: '1792–1910 C, 1911–1959 B, 1960–2025 A',
			gaps: 0
		});
		expect(
			describeCoverage([
				[1900, 1900, 'B'],
				[1905, 1910, 'B']
			])
		).toMatchObject({
			range: '1900–1910',
			tiers: 'B',
			gaps: 4
		});
		expect(describeCoverage([])).toBeUndefined();
	});

	it('finds the tier of a year, and the best tier', () => {
		expect(tierAt(usd, 1950)).toBe('B');
		expect(tierAt(usd, 1700)).toBeUndefined();
		expect(bestTier(usd)).toBe('A');
		expect(meetsTier('B', 'C')).toBe(true);
		expect(meetsTier('C', 'B')).toBe(false);
	});

	it('names withdrawn issuer codes after the country they were, not its successor', () => {
		expect(territoryName('DE')).toBe('Germany');
		expect(territoryName('DD', { DD: 'East Germany' })).toBe('East Germany');
	});
});

describe('timelineTicks', () => {
	it('picks round years, at most five', () => {
		expect(timelineTicks(1887, 2025)).toEqual([1900, 1950, 2000]);
		expect(timelineTicks(1946, 2025)).toEqual([1960, 1980, 2000, 2020]);
	});
	it('rounds BCE years as they are written', () => {
		expect(timelineTicks(-2099, -60)).toEqual([-1999, -1499, -999, -499]);
		expect(timelineTicks(-210, 215)).toEqual([-199, -99, 100, 200]);
	});
});
