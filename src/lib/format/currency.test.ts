import { describe, expect, it } from 'vitest';
import type { Currency } from '#lib/domain/types.js';
import {
	currencySymbol,
	dividedInto,
	hasOwnStyle,
	isIsoCode,
	moneyOf,
	shortSymbol,
	subdivisionNotes,
	subunitNote,
	symbolLang,
	type AmountStyle
} from './currency.js';
import { formatMoney } from './number.js';
import { SUBUNITS } from './subunits.js';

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

describe('amount style', () => {
	it('is offered only where it changes how amounts are written', () => {
		expect(hasOwnStyle(c('GBP', { preDecimal: [{ until: 1971 }] as Currency['preDecimal'] }))).toBe(
			true
		);
		expect(hasOwnStyle(c('USD', { symbol: '$' }), 'en-US')).toBe(false);
	});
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

describe('symbolLang', () => {
	it('gives only the modern lev Bulgarian letter shapes', () => {
		expect(symbolLang({ id: 'BGN' })).toBe('bg');
		for (const id of ['BGL', 'BGM', 'BGO', 'KGS', 'RUB'])
			expect(symbolLang({ id })).toBeUndefined();
		expect(symbolLang(undefined)).toBeUndefined();
	});
});

describe('old sub-units', () => {
	const src = {
		citation: 'Wikipedia, “Decimal Day”',
		url: 'https://en.wikipedia.org/wiki/Decimal_Day'
	};
	const gbp = c('GBP', {
		name: 'British Pound',
		symbol: '£',
		notation: { position: 'before' },
		preDecimal: [
			{
				until: 1970,
				...SUBUNITS.lsd,
				subdivision: '£1 = 20 shillings = 240 pence',
				...src
			}
		]
	});
	const note = (year: number | undefined, v?: number) => subunitNote(gbp, year, v, 'en-GB')?.text;

	it('shows how an amount adds up, in the years that had them', () => {
		expect(subunitNote(gbp, 1950, 2.375, 'en-GB')).toEqual({
			text: 'In 1950 £1 = 20 shillings = 240 pence: £2 7s 6d = 2 + 7/20 + 6/240 = 2.375 pounds.',
			...src
		});
		expect(note(1950, 2.3781)).toMatch(/£2 7s 7d = 2 \+ 7\/20 \+ 7\/240 ≈ 2\.3781 pounds/);
		expect(note(1950, 3)).toBe('In 1950 £1 = 20 shillings = 240 pence.');
		expect(note(1950)).toBe('In 1950 £1 = 20 shillings = 240 pence.');
		expect(note(1971, 2.375)).toBeUndefined();
		expect(note(undefined, 2.375)).toBeUndefined();
		expect(subunitNote(c('USD'), 1950, 1)).toBeUndefined();
		// A sign the app draws is named, so the page can draw it here too (Lübeck's).
		expect(subunitNote({ ...gbp, drawn: 'its own form' }, 1950, 2.375, 'en-GB')?.drawn).toBe('£');
		expect(subdivisionNotes(gbp).map((n) => n.text)).toEqual([
			'Until 1970, £1 = 20 shillings = 240 pence.'
		]);
	});

	it('are written by default, and not in the standard style', () => {
		const money = (v: number, year?: number, style?: AmountStyle) =>
			formatMoney(v, moneyOf(gbp, year, style), 'en-GB');
		expect(money(2.375, 1950)).toBe('£2 7s 6d');
		expect(money(0.375, 1950)).toBe('7s 6d');
		expect(money(2.375, 1950, 'standard')).toBe('£2.38');
		expect(money(2.375, 1980)).toBe('£2.38');
		expect(money(1e15, 1950)).toBe('£1E15');
	});

	it('leaves the home’s own notation out of the standard style', () => {
		const pte = c('PTE', { symbol: '$', notation: { position: 'after', decimal: '$' } });
		expect(formatMoney(250.5, moneyOf(pte), 'en-GB')).toBe('250$50');
		expect(formatMoney(250.5, moneyOf(pte, undefined, 'standard'), 'en-GB')).toBe('$250.50');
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
		expect(currencySymbol(riyal, 2010)).toBe('ر.س');
		expect(currencySymbol(riyal, 2025)).toBe('⃁');
		expect(currencySymbol(riyal)).toBe('⃁');
	});

	it('spaces each symbol by its own rule', () => {
		const dirham = {
			...lira,
			id: 'AED',
			iso: 'AED',
			symbol: 'Dh',
			symbolsBefore: [{ until: 1990, symbol: 'DH', space: true }],
			notation: { position: 'before', space: false },
			sign: { char: '⃃', credit: 0, since: 2025, space: true }
		} satisfies Currency;
		const at = (year: number) => formatMoney(5, moneyOf(dirham, year), 'en').replace(/\s/gu, ' ');
		expect(at(1985)).toBe('DH 5.00');
		expect(at(2010)).toBe('Dh5.00');
		expect(at(2026)).toBe('⃃ 5.00');
	});
});

describe('dividedInto', () => {
	const lines = (...a: Parameters<typeof dividedInto>) =>
		dividedInto(a[0], a[1], 'en-US').map((l) => l.replaceAll('\u00a0', ' '));

	it('gives each unit with its symbol, and units of one size together', () => {
		expect(lines(c('USD'), [{ name: 'cent', plural: 'cents', symbol: '¢', per: 100 }])).toEqual([
			'100 cents (¢)'
		]);
		expect(
			lines(c('CHF'), [
				{ name: 'Rappen', symbol: 'Rp.', per: 100 },
				{ name: 'centime', plural: 'centimes', symbol: 'c.', per: 100 },
				{ name: 'mil', plural: 'mils', per: 1000, use: 'past' }
			])
		).toEqual(['100 Rappen (Rp.) or centimes (c.)', '1,000 mils, no longer used']);
		expect(lines(c('VUV'))).toEqual([]);
	});

	it('tells how money was divided and written before it was decimal', () => {
		const pre = [{ until: 1970, ...SUBUNITS.lsd, subdivision: '', citation: '', url: '' }];
		expect(
			lines(c('GBP', { symbol: '£', preDecimal: pre }), [
				{ name: 'penny', plural: 'pence', symbol: 'p', per: 100 }
			])
		).toEqual([
			'Until 1970: 20 shillings (s), each of 12 pence (d), written £2 7s 6d',
			'Since 1971: 100 pence (p)'
		]);
	});

	it('leaves out the units the infobox dates as ending with the pre-decimal period', () => {
		const pre = [{ until: 1854, ...SUBUNITS.lsd, subdivision: '', citation: '', url: '' }];
		const units = lines(c('X-SER', { preDecimal: pre }), [
			{ name: 'skilling', per: 48, years: 'to 1855' },
			{ name: 'öre', per: 100, years: 'from 1855' }
		]);
		expect(units.slice(1)).toEqual(['Since 1855: 100 öre']);
	});
});
