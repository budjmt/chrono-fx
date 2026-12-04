import { describe, expect, it } from 'vitest';
import { editableAmount, formatAmount, formatMoney, nameNote, readAmount } from './number.js';

const named = (v: number, locale = 'en-US') =>
	formatAmount(v, 2, locale, { scientific: true, names: true });
import { SUBUNITS } from './subunits.js';

describe('number names', () => {
	it.each([
		[1e6, '1 M'],
		[1234567.891, '1.235 M'],
		[2.5e12, '2.5 T'],
		[1e15, '1 Qa'],
		[1.23e20, '123 Qi'],
		[1e21, '1,000 Qi'],
		[1.234e23, '123,400 Qi'],
		[1e24, '1 TT'],
		[1e27, '1 TQa'],
		[1e30, '1 QaQa'],
		[4.6e31, '46 QaQa'],
		[1e33, '1 QaQi'],
		[1e36, '1 QiQi'],
		[1e39, '1 TTQa'],
		[1e54, '1 QiQiQi'],
		// Rounded up to the next name.
		[9.99996e17, '1 Qi'],
		// Fractions: the whole part stays zero.
		[1.23e-11, '0.0123 Bth'],
		[0.00005, '0.05 Kth'],
		[1.234e-6, '0.001234 Kth'],
		[5e-7, '0.5 Mth'],
		[1e-9, '0.001 Mth'],
		[9.99996e-10, '0.001 Mth'],
		[1.5e-21, '0.0015 Qith'],
		[2e-31, '0.2 QaQath']
	])('%d → %s', (value, text) => {
		expect(named(value).replaceAll(' ', ' ')).toBe(text);
	});

	it('leaves numbers under a million alone, and those too large for names', () => {
		expect(named(999999.5)).toBe('999,999.50');
		expect(named(0.0001)).toBe('0.0001');
		expect(named(0.00123)).toBe('0.00123');
		expect(named(0)).toBe('0.00');
		expect(named(1e60)).toBe('1E60');
		expect(formatAmount(1.23e20, 2, 'en-US', { scientific: true })).toBe('1.23E20');
	});

	it('uses the reader’s digits and separators', () => {
		expect(named(1.5e15, 'de-DE')).toBe('1,5 Qa');
		// Laid out left to right among right-to-left text.
		expect(named(1.5e15, 'ar-EG')).toBe('⁦١٫٥ Qa⁩');
	});

	it('goes with a currency sign', () => {
		expect(formatMoney(2e30, { symbol: '$', minorUnits: 2, names: true }, 'en-US')).toBe('$2 QaQa');
		// Instead of shillings, and of a sign in the separator's place.
		const pound = { symbol: '£', minorUnits: 2, subunits: SUBUNITS.lsd, names: true };
		expect(formatMoney(2e6, pound, 'en-US')).toBe('£2\u00a0M');
		expect(formatMoney(2.375, pound, 'en-US')).toBe('£2 7s 6d');
	});

	it('says what the names stand for', () => {
		expect(nameNote(2e30)).toBe('QaQa: quadrillion quadrillion (10³⁰)');
		expect(nameNote(1.23e-11)).toBe('Bth: billionths (10⁻⁹)');
		expect(nameNote(0.00005)).toBe('Kth: thousandths (10⁻³)');
		expect(nameNote(2e6, 2, 'en-US')).toBe('M: million (10⁶)');
		expect(nameNote(1234567.891, 2, 'en-US')).toBe('M: million (10⁶); in full, 1,234,567.89');
		expect(nameNote(1234)).toBeUndefined();
	});

	it.each([
		['1 QaQa', 1e30],
		['1000 Qi', 1e21],
		['1.5 TTQa', 1.5e39],
		['3 million', 3e6],
		['3 quadrillion quadrillion', 3e30],
		['2.5B', 2.5e9],
		['0.0123 Bth', 1.23e-11],
		['0.5 Tth', 5e-13],
		['2 billionths', 2e-9],
		['1,000 qi', 1e21]
	])('reads %s', (text, value) => {
		expect(readAmount(text, 'en-US').value).toBe(value);
	});

	it.each(['Qa', '5 th', '5 Qx', '-5 M', '5 M 3'])('rejects %s', (text) => {
		expect(readAmount(text, 'en-US').value).toBeNaN();
	});

	it.each(['en-US', 'de-DE', 'ar-EG', 'hi-IN'])('reads back what a field shows (%s)', (locale) => {
		for (const v of [1.23456789012e20, 4.6e30, 7.25e-14, 1e15, 3.3e-30])
			expect(readAmount(editableAmount(v, locale, true), locale).value).toBeCloseTo(v, 40);
	});
});
