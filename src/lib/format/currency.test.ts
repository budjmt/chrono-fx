import { describe, expect, it } from 'vitest';
import type { Currency } from '#lib/domain/types.js';
import { currencySymbol, isIsoCode, preDecimalNote } from './currency.js';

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
