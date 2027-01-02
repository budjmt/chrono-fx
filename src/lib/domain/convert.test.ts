import { describe, expect, it } from 'vitest';
import { history, lineage, snapshot } from '#lib/test/fixtures.js';
import { convert, convertInverse, isOneToOne } from './convert.js';

const ctx = { snapshot };
const pair = (from = 'USD', to = 'EUR') => ({
	from: { currency: from },
	to: { currency: to },
	method: 'itc' as const
});
const req = (amount: number, from?: string, to?: string) => ({ amount, ...pair(from, to) });

describe('convert', () => {
	it('converts at current rates', () => {
		const r = convert(req(100), ctx);
		expect(r.ok && r.amount).toBeCloseTo(90);
		expect(r.ok && r.tier).toBe('A');
		expect(r.ok && r.steps).toHaveLength(1);
	});

	it('propagates the worst tier', () => {
		const r = convert(req(1, 'EUR', 'KPW'), ctx);
		expect(r.ok && r.tier).toBe('B');
	});

	it('rejects non-finite amounts', () => {
		expect(convert(req(NaN), ctx)).toEqual({ ok: false, reason: 'invalid-amount' });
	});

	it('reports missing rates', () => {
		expect(convert(req(1, 'USD', 'DEM'), ctx)).toEqual({
			ok: false,
			reason: 'no-rate',
			currency: 'DEM'
		});
	});

	it('needs history once a year is pinned', () => {
		const r = convert({ ...req(1), from: { currency: 'USD', pin: { year: 1975 } } }, ctx);
		expect(r).toEqual({ ok: false, reason: 'history-loading' });
	});
});

describe('convertInverse', () => {
	it('solves for the source amount', () => {
		const r = convertInverse(20_000, pair('GBP', 'JPY'), ctx);
		expect(r.ok && r.amount).toBeCloseTo(100);
	});

	it('is the inverse of convert', () => {
		const forward = convert(req(123.45, 'EUR', 'GBP'), ctx);
		const back = convertInverse(forward.ok ? forward.amount : NaN, pair('EUR', 'GBP'), ctx);
		expect(back.ok && back.amount).toBeCloseTo(123.45, 10);
	});
});

// ── Time dimension (M2) ──────────────────────────────────────────────────────

const hctx = { snapshot, history, lineage };
type Method = 'itc' | 'cti' | 'ref';
const at = (currency: string, year?: number) => ({ currency, ...(year ? { pin: { year } } : {}) });
const run = (
	amount: number,
	from: ReturnType<typeof at>,
	to: ReturnType<typeof at>,
	method: Method = 'itc'
) => convert({ amount, from, to, method }, hctx);
/** Fixture index value, matching the log-linear fill in fixtures.ts. */
const between = (v0: number, v1: number, t: number) => v0 * (v1 / v0) ** t;

describe('convert across time', () => {
	it('gives the same result for both methods when both sides share a year', () => {
		for (const method of ['itc', 'cti'] as const) {
			const r = run(100, at('DEM', 1990), at('USD', 1990), method);
			expect(r.ok && r.amount).toBeCloseTo(62.5);
		}
	});

	it("uses the source's own lineage when the target didn't exist yet (D9)", () => {
		for (const method of ['itc', 'cti'] as const) {
			const r = run(100, at('DEM', 1990), at('EUR', 1990), method);
			expect(r.ok && r.amount).toBeCloseTo(50);
			expect(r.ok && r.steps.map((s) => s.operation)).toEqual(['redenominate']);
		}
	});

	it('falls back to the primary predecessor (ECU) otherwise', () => {
		const r = run(100, at('USD', 1990), at('EUR', 1990));
		expect(r.ok && r.amount).toBeCloseTo(80);
		expect(r.ok && r.steps.map((s) => s.operation)).toEqual(['fx', 'redenominate']);
	});

	it('inflates within one economy', () => {
		const r = run(100, at('USD', 1970), at('USD', 2020));
		expect(r.ok && r.amount).toBeCloseTo(500);
		expect(r.ok && r.steps).toMatchObject([
			{ operation: 'inflate', economy: 'US', fromYear: 1970, toYear: 2020 }
		]);
	});

	it('treats an unpinned side as the latest price data and current rates', () => {
		const r = run(100, at('USD', 1970), at('EUR'));
		expect(r.ok && r.steps[0]).toMatchObject({ operation: 'inflate', toYear: 2025, latest: true });
		expect(r.ok && r.amount).toBeCloseTo(100 * (110 / 20) * 0.9);
	});

	it('rates money of the latest year with prices, taken as today’s, by that index', () => {
		// Nothing is moved, but "now" is 2025 only because the prices end there.
		const step = { operation: 'inflate', fromYear: 2025, toYear: 2025, factor: 1, latest: true };
		for (const method of ['itc', 'cti'] as const)
			for (const [from, to] of [
				[at('EUR', 2025), at('EUR')],
				[at('EUR'), at('EUR', 2025)]
			] as const) {
				const r = run(100, from, to, method);
				expect(r).toMatchObject({ ok: true, factor: 1, tier: 'C', steps: [step] });
				expect(isOneToOne(r)).toBe(false);
			}
		expect(run(1, at('USD', 2025), at('USD'))).toMatchObject({ tier: 'A', steps: [step] });
		expect(run(1, at('XOF', 2025), at('XOF'))).toMatchObject({
			tier: 'C',
			steps: [{ proxy: true }]
		});
		// Exchanged today, or in a unit no longer used, it rests on the same prices.
		expect(run(1, at('EUR', 2025), at('USD'))).toMatchObject({ tier: 'C' });
		expect(run(1, at('DEM', 2025), at('EUR'))).toMatchObject({ tier: 'C' });
	});

	it('leaves the same year on both sides exact', () => {
		for (const [from, to] of [
			[at('EUR', 2025), at('EUR', 2025)],
			[at('EUR'), at('EUR')]
		] as const) {
			const r = run(100, from, to);
			expect(r).toMatchObject({
				ok: true,
				factor: 1,
				tier: 'A',
				steps: [{ operation: 'identity' }]
			});
			expect(isOneToOne(r)).toBe(true);
		}
	});

	it('switches price index at a changeover (DEM 1990 → EUR 2020)', () => {
		const expected = (between(60, 75, 0.9) / 60) * 0.5 * (85 / between(50, 70, 0.9));
		for (const method of ['itc', 'cti'] as const) {
			const r = run(1, at('DEM', 1990), at('EUR', 2020), method);
			expect(r.ok && r.factor).toBeCloseTo(expected, 10);
			expect(r.ok && r.steps.map((s) => s.operation)).toEqual([
				'inflate',
				'redenominate',
				'inflate'
			]);
			expect(r.ok && r.tier).toBe('C'); // the synthetic euro-area index in the fixture
		}
	});

	it('differs between methods when currencies and years both differ', () => {
		const itc = run(1, at('USD', 1990), at('DEM', 2000), 'itc');
		const cti = run(1, at('USD', 1990), at('DEM', 2000), 'cti');
		expect(itc.ok && itc.factor).toBeCloseTo((70 / 50) * 2.2);
		expect(cti.ok && cti.factor).toBeCloseTo(1.6 * (75 / 60));
	});

	it('merges same-economy segments across redenominations', () => {
		const r = run(1, at('ARL', 1975), at('ARS', 2020));
		expect(r.ok && r.steps.map((s) => s.operation)).toEqual(['inflate', 'redenominate']);
		expect(r.ok && r.factor).toBeCloseTo((100 / between(1e-11, 100, 5 / 50)) * 1e-11);
		expect(r.ok && r.tier).toBe('B'); // the ratio's citation
	});

	it('expresses a result in a legacy unit after its changeover', () => {
		const r = run(100, at('USD'), at('DEM'));
		expect(r.ok && r.amount).toBeCloseTo(100 * 0.9 * 2);
	});

	it('flags proxy economies (currency unions) as tier C', () => {
		const r = run(100, at('XOF', 1990), at('XOF', 2025));
		expect(r.ok && r.steps[0]).toMatchObject({ operation: 'inflate', proxy: true, tier: 'C' });
	});

	it('explains why a conversion is unavailable', () => {
		expect(run(1, at('EUR', 1970), at('USD', 1970))).toMatchObject({
			ok: false,
			reason: 'not-in-use',
			currency: 'EUR',
			year: 1970
		});
		expect(run(1, at('DEM', 1980), at('USD', 1980))).toMatchObject({
			ok: false,
			reason: 'no-history-rate',
			currency: 'DEM',
			year: 1980
		});
		expect(run(1, at('DEM', 1950), at('DEM', 1960))).toMatchObject({
			ok: false,
			reason: 'no-price-index',
			economy: 'DE'
		});
	});
});

describe('isOneToOne', () => {
	const at = (from: string, y1: number | undefined, to: string, y2 = y1) =>
		convert(
			{
				amount: 100,
				from: { currency: from, ...(y1 ? { pin: { year: y1 } } : {}) },
				to: { currency: to, ...(y2 ? { pin: { year: y2 } } : {}) },
				method: 'itc'
			},
			hctx
		);

	it('holds for one currency at one time', () => {
		expect(isOneToOne(at('USD', undefined, 'USD'))).toBe(true);
		expect(isOneToOne(at('USD', 1990, 'USD'))).toBe(true);
	});

	it('holds for two currencies exchanged 1:1', () => {
		const rates = { ...snapshot.rates, BMD: { ...snapshot.rates.EUR!, perUsd: 1 } };
		const par = convert(req(5, 'USD', 'BMD'), { snapshot: { ...snapshot, rates } });
		expect(isOneToOne(par)).toBe(true);
	});

	it('fails for other rates, across years, and without a result', () => {
		expect(isOneToOne(at('USD', undefined, 'EUR'))).toBe(false);
		expect(isOneToOne(at('USD', 1990, 'USD', 2000))).toBe(false);
		expect(isOneToOne({ ok: false, reason: 'invalid-amount' })).toBe(false);
		// Level prices are still an estimate.
		const moved = at('USD', 1990, 'USD', 2000);
		expect(isOneToOne(moved.ok ? { ...moved, factor: 1 } : moved)).toBe(false);
	});
});

describe('through US prices (ref)', () => {
	it('goes by dollars at both ends and US prices between, rated C at best', () => {
		const r = run(100, at('DEM', 1990), at('XOF', 2025), 'ref');
		expect(r.ok && r.amount).toBeCloseTo((100 / 1.6) * (110 / 50) * 600);
		expect(r.ok && r.tier).toBe('C');
		expect(r.ok && r.steps).toMatchObject([
			{ operation: 'fx', from: 'DEM', to: 'USD', tier: 'A' },
			{ operation: 'inflate', economy: 'US', reference: true, tier: 'C' },
			{ operation: 'fx', from: 'USD', to: 'XOF', tier: 'A' }
		]);
	});

	it('undoes itself the other way round, and ends in the target’s own unit', () => {
		const there = run(1, at('DEM', 1990), at('EUR', 2020), 'ref');
		const back = run(1, at('EUR', 2020), at('DEM', 1990), 'ref');
		expect(there.ok && back.ok && there.factor * back.factor).toBeCloseTo(1, 10);
		// The target didn't exist yet: its predecessor's rate, then the fixed ratio.
		const early = run(1, at('XOF', 2000), at('EUR', 1990), 'ref');
		expect(early.ok && early.steps.at(-1)).toMatchObject({ operation: 'redenominate', to: 'EUR' });
	});

	it('needs an exchange rate at both ends', () => {
		expect(run(1, at('XOF', 1970), at('DEM', 2000), 'ref')).toMatchObject({
			ok: false,
			reason: 'no-history-rate',
			currency: 'XOF'
		});
	});
});
