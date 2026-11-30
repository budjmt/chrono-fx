import { describe, expect, it } from 'vitest';
import { snapshot } from '#lib/test/fixtures.js';
import { currentCrossRate } from './fx.js';

describe('currentCrossRate', () => {
	it('returns identity for the same currency', () => {
		const r = currentCrossRate(snapshot, 'EUR', 'EUR');
		expect(r).toMatchObject({ ok: true, rate: 1, step: { operation: 'identity' } });
	});

	it('converts from the USD base directly', () => {
		const r = currentCrossRate(snapshot, 'USD', 'EUR');
		expect(r.ok && r.rate).toBeCloseTo(0.9);
		expect(r.ok && r.step.operation === 'fx' && r.step.via).toBeUndefined();
	});

	it('computes cross rates via USD and records the hub', () => {
		const r = currentCrossRate(snapshot, 'EUR', 'GBP');
		expect(r.ok && r.rate).toBeCloseTo(0.75 / 0.9);
		expect(r.ok && r.step).toMatchObject({ operation: 'fx', via: 'USD', period: 'current' });
	});

	it('reports the older observation date and the worst tier', () => {
		const r = currentCrossRate(snapshot, 'GBP', 'KPW');
		expect(r.ok && r.step).toMatchObject({
			date: '2026-11-20',
			tier: 'B',
			sources: ['frankfurter', 'fawazahmed0']
		});
	});

	it('fails when a rate is missing', () => {
		expect(currentCrossRate(snapshot, 'EUR', 'DEM')).toEqual({ ok: false, missing: 'DEM' });
		expect(currentCrossRate(snapshot, 'XYZ', 'EUR')).toEqual({ ok: false, missing: 'XYZ' });
	});

	it('round-trips', () => {
		const a = currentCrossRate(snapshot, 'JPY', 'GBP');
		const b = currentCrossRate(snapshot, 'GBP', 'JPY');
		expect(a.ok && b.ok && a.rate * b.rate).toBeCloseTo(1, 12);
	});
});
