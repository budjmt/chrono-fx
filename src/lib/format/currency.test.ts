import { describe, expect, it } from 'vitest';
import type { Currency } from '#lib/domain/types.js';
import { currencySymbol, isIsoCode, preDecimalNote, shortSymbol } from './currency.js';

const c = (id: string, extra: Partial<Currency> = {}): Currency => ({
	id,
	iso: id.startsWith('X-') ? undefined : id,
	name: id,
	aliases: [],
	minorUnits: 2,
	issuers: [],
	region: 'europe',
	kind: 'national',
	...extra
});

describe('currency labels', () => {
	it('marks the app’s own codes for pre-ISO currencies', () => {
		expect(isIsoCode(c('GBP'))).toBe(true);
		expect(isIsoCode(c('X-AUP'))).toBe(false);
	});
	it('shows short symbols only', () => {
		expect(currencySymbol(c('EUR', { symbol: '€' }))).toBe('€');
		expect(currencySymbol(c('CHF', { symbol: 'CHF' }))).toBeUndefined();
	});
});

describe('preDecimalNote', () => {
	const src = {
		citation: 'Wikipedia, “Decimal Day”',
		url: 'https://en.wikipedia.org/wiki/Decimal_Day'
	};
	const gbp = c('GBP', {
		name: 'British Pound',
		preDecimal: { until: 1970, subdivision: '£1 = 20 shillings = 240 pence', ...src }
	});
	it('explains decimal pounds for £sd years only, with its source', () => {
		expect(preDecimalNote(gbp, 1950)).toEqual({
			text: 'British Pound amounts are shown in decimal pounds. At the time £1 = 20 shillings = 240 pence, so £12.50 was written £12 10s 0d.',
			...src
		});
		expect(preDecimalNote(gbp, 1971)).toBeUndefined();
		expect(preDecimalNote(gbp, undefined)).toBeUndefined();
		expect(preDecimalNote(c('USD'), 1950)).toBeUndefined();
	});
	it('states a subdivision other than pence as its source does', () => {
		const cyp = c('CYP', {
			name: 'Cypriot Pound',
			validTo: 2008,
			preDecimal: { until: 1954, subdivision: '£1 = 20 shillings = 180 piastres', ...src }
		});
		expect(preDecimalNote(cyp, 1950)?.text).toBe(
			'Cypriot Pound amounts are shown in decimal pounds. At the time £1 = 20 shillings = 180 piastres.'
		);
	});
});

describe('shortSymbol', () => {
	it('allows three characters once a closing full stop is dropped', () => {
		expect(shortSymbol('ر.ق.\u200f')).toBe('ر.ق');
		expect(shortSymbol('лв.')).toBe('лв');
		expect(shortSymbol('$')).toBe('$');
		expect(shortSymbol('Lekë')).toBeUndefined();
		expect(shortSymbol(undefined)).toBeUndefined();
	});
});

describe('currencySymbol by year', () => {
	const lira = {
		id: 'TRY',
		iso: 'TRY',
		name: 'Turkish Lira',
		aliases: [],
		minorUnits: 2,
		issuers: ['TR'],
		region: 'asia',
		kind: 'national',
		symbol: '₺',
		symbolsBefore: [
			{ until: 2008, symbol: 'YTL' },
			{ until: 2011, symbol: 'TL' }
		]
	} as const satisfies Currency;
	const riyal = {
		...lira,
		id: 'SAR',
		iso: 'SAR',
		symbol: 'ر.س.',
		symbolsBefore: undefined,
		sign: { char: '⃁', credit: 0, since: 2025 }
	} satisfies Currency;

	it('gives the symbol in daily use that year', () => {
		expect(currencySymbol(lira, 2006)).toBe('YTL');
		expect(currencySymbol(lira, 2010)).toBe('TL');
		expect(currencySymbol(lira, 2015)).toBe('₺');
		expect(currencySymbol(lira)).toBe('₺');
	});

	it('shows a new sign only from the year it came into use', () => {
		expect(currencySymbol(riyal, 2010)).toBe('ر.س.');
		expect(currencySymbol(riyal, 2025)).toBe('⃁');
		expect(currencySymbol(riyal)).toBe('⃁');
	});
});
