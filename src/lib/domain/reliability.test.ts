import { describe, expect, it } from 'vitest';
import { compareReliability } from './reliability.js';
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
