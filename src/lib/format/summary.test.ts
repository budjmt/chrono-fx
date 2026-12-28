import { describe, expect, it } from 'vitest';
import type { ConversionResult } from '#lib/domain/types.js';
import { describeLinkProblem } from './link-problem.js';
import { comparisonOf, staleRatesNotice } from './summary.js';

const ok = (amount: number): ConversionResult => ({
	ok: true,
	amount,
	factor: 1,
	steps: [],
	tier: 'A'
});

describe('comparisonOf (F9)', () => {
	it('gives the other amount and the relative change', () => {
		expect(comparisonOf(ok(100), ok(127.3))).toEqual({
			amount: 127.3,
			change: expect.closeTo(0.273, 6)
		});
	});
	it('says nothing for a zero amount (no "NaN%")', () => {
		expect(comparisonOf(ok(0), ok(0))).toBeUndefined();
	});
	it('says nothing when both methods agree, or either fails', () => {
		expect(comparisonOf(ok(100), ok(100.01))).toBeUndefined();
		expect(comparisonOf(ok(100), undefined)).toBeUndefined();
		expect(comparisonOf(ok(100), { ok: false, reason: 'history-loading' })).toBeUndefined();
	});
});

describe('describeLinkProblem (U4)', () => {
	const shown = { from: 'US Dollar', to: 'Euro' };
	it('names the code and what is shown instead', () => {
		expect(
			describeLinkProblem({ kind: 'unknown-currency', side: 'from', code: 'ZZZ' }, shown)
		).toBe(
			'This link’s source currency “ZZZ” isn’t in this converter, so US Dollar is shown instead.'
		);
		expect(describeLinkProblem({ kind: 'invalid-amount', text: '1,000' }, shown)).toContain(
			'“1,000” couldn’t be read'
		);
	});
});

describe('staleRatesNotice', () => {
	it('lists codes in English', () => {
		expect(staleRatesNotice(['GBP', 'JPY'], '2026-11-30')).toBe(
			'Live rate unavailable for GBP and JPY; using the 2026-11-30 rate.'
		);
		expect(staleRatesNotice([], '2026-11-30')).toBeUndefined();
	});
});
