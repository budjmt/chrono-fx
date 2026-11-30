import { describe, expect, it } from 'vitest';
import { CurrencyIndex } from '#lib/data/catalog.js';
import type { Currency } from '#lib/domain/types.js';
import { snapshot } from '#lib/test/fixtures.js';
import { ConverterState } from './converter.svelte.js';

const currency = (id: string, minorUnits = 2): Currency => ({
	id,
	iso: id,
	name: id,
	aliases: [],
	minorUnits,
	issuers: [],
	region: 'international',
	kind: 'national'
});
const index = new CurrencyIndex(
	['USD', 'EUR', 'GBP'].map((c) => currency(c)).concat(currency('JPY', 0))
);
const make = () => new ConverterState(index, snapshot, 'en-US');

describe('ConverterState', () => {
	it('derives the target amount from the source (F1)', () => {
		const s = make();
		expect(s.display('from')).toBe('100');
		expect(s.display('to')).toBe('90.00');
	});

	it('supports editing the target side (F3)', () => {
		const s = make();
		s.input('to', '45');
		expect(s.display('from')).toBe('50.00');
		expect(s.display('to')).toBe('45');
	});

	it('swaps currencies with their amounts (F4)', () => {
		const s = make();
		s.swap();
		expect([s.from, s.to]).toEqual(['EUR', 'USD']);
		expect(s.display('to')).toBe('100');
		expect(s.display('from')).toBe('90.00');
	});

	it('uses currency minor units', () => {
		const s = make();
		s.setCurrency('to', 'JPY');
		expect(s.display('to')).toBe('15,000');
	});

	it('round-trips through URL params (U4)', () => {
		const s = make();
		s.setCurrency('from', 'GBP');
		s.input('to', '12.5');
		const params = s.toSearchParams();
		expect(params.toString()).toBe('from=GBP&to=EUR&toAmount=12.5');

		const t = make();
		expect(t.applyLink(params)).toEqual([]);
		expect([t.from, t.to, t.edited, t.text]).toEqual(['GBP', 'EUR', 'to', '12.5']);
	});

	it('writes a canonical amount, so a link reads the same in every locale', () => {
		const de = new ConverterState(index, snapshot, 'de-DE');
		de.input('from', '1.000,5');
		expect(de.toSearchParams().get('amount')).toBe('1000.5');

		const en = make();
		en.applyLink(de.toSearchParams());
		expect(en.text).toBe('1,000.5');
		expect(en.parsed).toBe(1000.5);
	});

	it('omits an invalid amount from the URL', () => {
		const s = make();
		s.input('from', 'abc');
		expect(s.toSearchParams().has('amount')).toBe(false);
	});

	it('reports what a link asked for that it could not use', () => {
		const s = make();
		const problems = s.applyLink(new URLSearchParams('from=ZZZ&to=gbp&amount=1,000&fromYear=19x0'));
		expect([s.from, s.to, s.text]).toEqual(['USD', 'GBP', '100']);
		expect(problems).toEqual([
			{ kind: 'invalid-amount', text: '1,000' },
			{ kind: 'invalid-year', side: 'from', text: '19x0' },
			{ kind: 'unknown-currency', side: 'from', code: 'ZZZ' }
		]);
	});

	it('resolves pre-ISO codes as shown ("RM" → X-RM)', () => {
		const withRm = new CurrencyIndex([...index.all, { ...currency('X-RM'), iso: undefined }]);
		const s = new ConverterState(withRm, snapshot, 'en-US');
		expect(s.applyLink(new URLSearchParams('from=RM'))).toEqual([]);
		expect(s.from).toBe('X-RM');
	});

	it('only computes the other method when it matters', () => {
		const s = make();
		expect(s.methodMatters).toBe(false);
		expect(s.alternative).toBeUndefined();
	});
});
