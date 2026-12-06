import { describe, expect, it } from 'vitest';
import {
	compareReliability,
	decimalsForTier,
	keepsPayersPrices,
	roundForTier,
	TIER_INFO,
	worstTier
} from './reliability.js';
import type { ConversionResult, Step, Tier } from './types.js';

const step = (tier: Tier): Step =>
	({
		operation: 'inflate',
		economy: 'US',
		from: 2000,
		to: 2020,
		factor: 1,
		sources: [],
		tier
	}) as unknown as Step;
const ok = (...tiers: Tier[]): ConversionResult => ({
	ok: true,
	amount: 1,
	factor: 1,
	steps: tiers.map(step),
	tier: tiers.reduce((w, t) => (t > w ? t : w), 'A' as Tier)
});
const fail = { ok: false, reason: 'no-rate' } as unknown as ConversionResult;

describe('compareReliability', () => {
	it('prefers a result to a failure, then the better worst tier', () => {
		expect(compareReliability(ok('C'), fail)).toBeLessThan(0);
		expect(compareReliability(fail, ok('D'))).toBeGreaterThan(0);
		expect(compareReliability(ok('A', 'B'), ok('A', 'C'))).toBeLessThan(0);
	});

	it('below A, prefers fewer steps at the worst tier; all-A results tie', () => {
		expect(compareReliability(ok('C', 'A'), ok('C', 'C'))).toBeLessThan(0);
		expect(compareReliability(ok('A', 'A', 'A'), ok('A'))).toBe(0);
	});
});

describe('tier E: an order of magnitude, not a figure', () => {
	it('is the worst tier, below D', () => {
		expect(worstTier(['A', 'E', 'D'])).toBe('E');
		expect(compareReliability(ok('D'), ok('E'))).toBeLessThan(0);
	});

	it('is worded apart from D: D is a figure that may be off, E only a size', () => {
		expect(TIER_INFO.D.label).not.toBe(TIER_INFO.E.label);
		expect(TIER_INFO.D.description).not.toMatch(/order of magnitude/i);
		expect(TIER_INFO.E.label).toMatch(/order of magnitude/i);
		expect(TIER_INFO.E.caution).toMatch(/within a few times/);
	});

	it('rounds a result to two significant figures, and shows only their decimals', () => {
		expect(roundForTier(36.82, 'E')).toBe(37);
		expect(roundForTier(40_862.17, 'E')).toBe(41_000);
		expect(roundForTier(0.3712, 'E')).toBe(0.37);
		expect(roundForTier(36.82, 'D')).toBe(36.82);
		expect([37, 3.7, 0.37, 41_000].map((v) => decimalsForTier(v, 'E', 2))).toEqual([0, 1, 2, 0]);
		expect(decimalsForTier(37, 'D', 2)).toBe(2);
	});

	it('lets "most accurate" leave the payer’s prices for a better-rated result, from D or E alike', () => {
		expect(keepsPayersPrices(ok('E'), ok('D'))).toBe(false);
		expect(keepsPayersPrices(ok('E'), ok('E'))).toBe(true);
		expect(keepsPayersPrices(ok('D'), ok('E'))).toBe(true);
		expect(keepsPayersPrices(ok('C'), ok('A'))).toBe(true);
	});
});
