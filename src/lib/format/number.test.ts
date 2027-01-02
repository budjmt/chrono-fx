import { describe, expect, it } from 'vitest';
import {
	canonicalAmount,
	editableAmount,
	foldDigits,
	formatAmount,
	formatMoney,
	localeDirection,
	moneyParts,
	symbolSide,
	formatPercentChange,
	fractionDigits,
	parseAmount,
	parseCanonicalAmount,
	readAmount
} from './number.js';

describe('parseAmount', () => {
	it.each([
		['1,234.56', 'en-US', 1234.56],
		['1234', 'en-US', 1234],
		['.5', 'en-US', 0.5],
		['1.', 'en-US', 1],
		['1,500', 'en-US', 1500],
		['1.234,56', 'de-DE', 1234.56],
		['1.234', 'de-DE', 1234],
		['1 234,5', 'fr-FR', 1234.5],
		['1 234,5', 'fr-FR', 1234.5],
		['1.000', 'fr-FR', 1000], // same reading as de-DE
		['1’234.50', 'de-CH', 1234.5],
		["1'234.50", 'de-CH', 1234.5],
		['1,00,000.50', 'hi-IN', 100000.5],
		['12,34,567', 'en-IN', 1234567],
		['١٬٢٣٤٫٥٠', 'ar-EG', 1234.5],
		['١٠٠', 'ar-EG', 100],
		['۱۰۰', 'fa-IR', 100],
		['१००', 'hi-IN', 100],
		['‏١٠٠‏', 'ar-EG', 100],
		['+5', 'en-US', 5]
	])('%j (%s) → %d', (input, locale, expected) => {
		expect(readAmount(input, locale)).toEqual({ value: expected, guessed: false });
	});

	it.each([
		// The other convention, read but flagged so the UI can say how it was read.
		['1.5', 'de-DE', 1.5],
		['0.500', 'de-DE', 0.5],
		['1,5', 'en-US', 1.5],
		['12,34', 'en-US', 12.34],
		['1.000,50', 'en-US', 1000.5],
		['1,000.50', 'de-DE', 1000.5],
		['100.5', 'ar-EG', 100.5]
	])('%j (%s) → %d, guessed', (input, locale, expected) => {
		expect(readAmount(input, locale)).toEqual({ value: expected, guessed: true });
	});

	it.each([
		['', 'en-US'],
		['abc', 'en-US'],
		['1..2', 'en-US'],
		['1,2,3', 'en-US'],
		['1,2,3.4.5', 'en-US'],
		['1 5', 'en-US'],
		['1,234.567.8', 'en-US'],
		['-5', 'en-US'],
		['−5,00', 'sv-SE'],
		['$100', 'en-US']
	])('rejects %j (%s)', (input, locale) => {
		expect(parseAmount(input, locale)).toBeNaN();
	});
});

describe('foldDigits', () => {
	it('maps any decimal digit to ASCII', () => {
		expect(foldDigits('٠١٢٣٤٥٦٧٨٩ ۰۹ ०९ ০৯ ๐๙ ０９ 𝟎𝟗𝟘𝟡')).toBe('0123456789 09 09 09 09 09 0909');
	});
});

describe('fractionDigits', () => {
	it('uses minor units for values ≥ 1', () => {
		expect(fractionDigits(1234.5678, 2)).toBe(2);
		expect(fractionDigits(5, 0)).toBe(0);
	});
	it('keeps significant figures for small values', () => {
		expect(fractionDigits(0.002345, 2)).toBe(6);
		expect(fractionDigits(0.5, 2)).toBe(4);
	});
	it('keeps two digits of a small amount in a currency without minor units', () => {
		// A dollar was 3.25 Lebanese pounds in 1955, and 10.44 pesetas in 1931.
		expect(formatAmount(3.25, 0, 'en')).toBe('3.25');
		expect(formatAmount(10.4384, 0, 'en')).toBe('10.44');
		expect(formatAmount(2.3, 0, 'en')).toBe('2.30');
		expect(formatAmount(5, 0, 'en')).toBe('5');
		expect(formatAmount(99.999, 0, 'en')).toBe('100');
		expect(formatAmount(149.7, 0, 'en')).toBe('150');
	});
});

describe('formatAmount', () => {
	it('formats per locale and minor units', () => {
		expect(formatAmount(1234.5, 2, 'en-US')).toBe('1,234.50');
		expect(formatAmount(1234.5, 0, 'en-US')).toBe('1,235');
		expect(formatAmount(1234.5, 2, 'de-DE')).toBe('1.234,50');
	});
	it('never shows a non-zero amount as zero', () => {
		expect(formatAmount(4.95e-11, 2, 'en-US')).toBe('0.0000000000495');
		expect(formatAmount(4.95e-11, 2, 'en-US', { scientific: true })).toBe('4.95E-11');
		expect(formatAmount(0, 2, 'en-US')).toBe('0.00');
	});
	it('drops noise digits beyond double precision', () => {
		expect(formatAmount(1.2345678901234567e19, 2, 'en-US')).toBe('1.23457E19');
	});
	it('round-trips through parseAmount, extreme values included', () => {
		for (const locale of ['en-US', 'de-DE', 'fr-FR', 'hi-IN', 'ar-EG', 'fa-IR', 'sv-SE']) {
			for (const v of [1234.5, 0.000123, 4.95e-11, 1.5e16]) {
				expect(parseAmount(formatAmount(v, 2, locale), locale)).toBeCloseTo(v, 10);
			}
		}
	});
	it('returns empty for non-finite', () => {
		expect(formatAmount(NaN, 2)).toBe('');
	});
});

describe('localeDirection', () => {
	it('is right to left for Arabic, Hebrew and Persian, else left to right', () => {
		expect(localeDirection('ar-EG')).toBe('rtl');
		expect(localeDirection('he')).toBe('rtl');
		expect(localeDirection('fa-AF')).toBe('rtl');
		expect(localeDirection('en-US')).toBe('ltr');
		expect(localeDirection('de-DE')).toBe('ltr');
	});
});

describe('formatMoney', () => {
	it('places the symbol as the currency’s home does, whatever the reader’s locale', () => {
		const sek = {
			symbol: 'kr',
			minorUnits: 2,
			notation: { position: 'after' as const, space: true }
		};
		expect(formatMoney(100, sek, 'en-US')).toBe('100.00\u00a0kr');
		const usd = {
			symbol: '$',
			minorUnits: 2,
			notation: { position: 'before' as const }
		};
		expect(formatMoney(100, usd, 'de-DE')).toBe('$100,00');
	});

	it('keeps a home’s side for right-to-left readers too', () => {
		const sar = {
			symbol: '\u20c1',
			minorUnits: 2,
			notation: { position: 'before' as const, space: true }
		};
		expect(formatMoney(100, sar, 'en-US')).toBe('\u20c1\u00a0100.00');
		expect(moneyParts(100, sar, 'he')).toMatchObject({ before: true, dir: 'ltr' });
		expect(formatMoney(100, sar, 'he')).toBe('\u2066\u20c1\u00a0100.00\u2069');
		expect(symbolSide(sar.notation, 'ar-SA')).toBe('left');
		// Without a home, the reader's own way: Arabic's sign after the number is seen on its left.
		expect(symbolSide(undefined, 'ar-EG')).toBe('left');
		expect(symbolSide(undefined, 'de-DE')).toBe('right');
		expect(symbolSide(undefined, 'en-US')).toBe('left');
	});

	it('writes a letter symbol flush where its home does', () => {
		const idr = {
			symbol: 'Rp',
			minorUnits: 0,
			notation: { position: 'before' as const, space: false }
		};
		expect(formatMoney(5000, idr, 'en-US')).toBe('Rp5,000');
	});

	it('writes the cifrão in the decimal separator’s place', () => {
		const cve = { symbol: '$', minorUnits: 2, notation: { decimal: '$' } };
		expect(formatMoney(250.5, cve, 'en-US')).toBe('250$50');
		expect(formatMoney(1234, cve, 'pt-PT')).toBe('1234$00');
		expect(formatMoney(12345, cve, 'en-US')).toBe('12,345$00');
	});

	it('writes réis by the thousand, with Brazil’s "Rs" before (R-075)', () => {
		const notation = { decimal: '$', decimalScale: 1000 };
		const ptr = { symbol: '$', minorUnits: 2, notation };
		expect(formatMoney(60500, ptr, 'en-US')).toBe('60$500');
		expect(formatMoney(1000, ptr, 'en-US')).toBe('1$000');
		// A conto: a thousand mil-réis.
		expect(formatMoney(1_000_000, ptr, 'en-US')).toBe('1,000$000');
		// Whole réis: a conversion's fraction is rounded away.
		expect(formatMoney(1712.4, ptr, 'en-US')).toBe('1$712');
		const brs = { symbol: 'Rs$', minorUnits: 2, notation: { ...notation, lead: 'Rs' } };
		expect(formatMoney(1712, brs, 'en-US')).toBe('Rs 1$712');
	});

	it('writes the kyat as K or Ks., with /- after a whole amount', () => {
		const mmk = {
			symbol: 'K',
			minorUnits: 0,
			notation: { position: 'before' as const, space: false, plural: 'Ks.', wholeSuffix: '/-' }
		};
		expect(formatMoney(1, mmk, 'en-US')).toBe('K1/-');
		expect(formatMoney(818, mmk, 'en-US')).toBe('Ks.818/-');
	});

	it('spaces an abbreviation ending in a full stop like any letter symbol', () => {
		expect(formatMoney(100, { symbol: 'руб.', minorUnits: 2 }, 'en-US')).toBe('руб.\u00a0100.00');
	});

	it('isolates a right-to-left symbol so it stays before the digits', () => {
		const afn = { symbol: '؋', minorUnits: 2 };
		expect(formatMoney(100, afn, 'en-US')).toBe('\u2068؋\u2069100.00');
		// Kharosthi, among the ancient right-to-left scripts above U+FFFF.
		expect(formatMoney(100, { ...afn, symbol: '𐨯' }, 'en-US')).toContain('\u2068𐨯\u2069');
		// Left-to-right symbols are left as they are.
		expect(formatMoney(100, { symbol: '₪', minorUnits: 2 }, 'en-US')).toBe('₪100.00');
	});

	const eur = { symbol: '€', minorUnits: 2 };
	it('places the symbol the way the locale does', () => {
		expect(formatMoney(100, eur, 'en-US')).toBe('€100.00');
		expect(formatMoney(100, eur, 'de-DE')).toBe('100,00 €');
	});
	it('handles non-ISO currencies and missing symbols', () => {
		expect(formatMoney(5, { symbol: 'ℛℳ', minorUnits: 2 }, 'de-DE')).toBe('5,00 ℛℳ');
		expect(formatMoney(5, { minorUnits: 2 }, 'en-US')).toBe('5.00');
		expect(formatMoney(14.04, { symbol: '£', minorUnits: 2 }, 'en-US')).toBe('£14.04');
		expect(formatMoney(100, { symbol: 'ℛℳ', minorUnits: 2 }, 'en-US')).toBe('ℛℳ\u00a0100.00');
	});
	it('uses scientific notation for extreme values', () => {
		expect(formatMoney(4.95e-11, { symbol: '$', minorUnits: 2 }, 'en-US')).toBe('$4.95E-11');
	});
});

describe('formatPercentChange', () => {
	it('signs and localizes', () => {
		expect(formatPercentChange(0.273, 'en-US')).toBe('+27.3%');
		expect(formatPercentChange(-0.041, 'de-DE')).toBe('-4,1 %');
	});
});

describe('canonical URL amounts', () => {
	it.each([1000, 1000.5, 0.1, 4.95e-11, 1e21])('%d round-trips', (v) => {
		expect(parseCanonicalAmount(canonicalAmount(v))).toBe(v);
	});
	it('rejects anything locale-formatted', () => {
		expect(parseCanonicalAmount('1,000.50')).toBeNaN();
		expect(parseCanonicalAmount('1e3')).toBeNaN();
		expect(parseCanonicalAmount('-5')).toBeNaN();
	});
	it('turns into editable locale text', () => {
		expect(editableAmount(1000.5, 'de-DE')).toBe('1.000,5');
		expect(parseAmount(editableAmount(1000.5, 'de-DE'), 'de-DE')).toBe(1000.5);
	});
});

describe('very large and small amounts', () => {
	it('reads an exponent however it is typed', () => {
		for (const text of ['4e29', '4E29', '4 × 10^29', '4x10^29', '4e+29'])
			expect(parseAmount(text, 'en-US'), text).toBe(4e29);
		expect(parseAmount('4.5e-12', 'en-US')).toBe(4.5e-12);
		expect(parseAmount('4,5E-12', 'de-DE')).toBe(4.5e-12);
		for (const text of ['e29', '4e', '4e2.5', '4e9999', '-4e29'])
			expect(parseAmount(text, 'en-US'), text).toBeNaN();
	});

	it('writes amounts a field can read back, in any locale', () => {
		for (const locale of ['en-US', 'de-DE', 'sv-SE', 'ar-EG', 'fa-IR', 'hi-IN-u-nu-deva', 'uk-UA'])
			for (const v of [4e29, 4.6123e30, 1e15, 123456789, 0.5, 4.5e-7, 2.4e-13, 1.5e-30]) {
				expect(parseAmount(formatAmount(v, 2, locale), locale) / v, `${locale} ${v}`).toBeCloseTo(
					1,
					3
				);
				expect(parseAmount(editableAmount(v, locale), locale), `${locale} ${v}`).toBe(v);
			}
	});

	it('keeps links in plain digits', () => {
		expect(parseCanonicalAmount(canonicalAmount(4e29))).toBe(4e29);
		expect(parseCanonicalAmount(canonicalAmount(1.5e-30))).toBe(1.5e-30);
	});
});
