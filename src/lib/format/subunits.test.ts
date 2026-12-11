import { describe, expect, it } from 'vitest';
import type { Currency } from '#lib/domain/types.js';
import {
	arithmetic,
	formatSubunits,
	isExact,
	readSubunits,
	split,
	SUBUNITS,
	subunitsOf
} from './subunits.js';

const { lsd, piastres, annas, ryo } = SUBUNITS;
const text = (v: number, s = lsd, locale = 'en-GB') => formatSubunits(v, s, locale)?.text;
const at = (l: number, s = 0, d = 0) => l + s / 20 + d / 240;

describe('reading pounds, shillings and pence', () => {
	it.each([
		['£2 7s 6d', at(2, 7, 6)],
		['2 7s 6d', at(2, 7, 6)],
		['£2/7/6', at(2, 7, 6)],
		['2/7/6', at(2, 7, 6)],
		['£2-7-6', at(2, 7, 6)],
		['2 7 6', at(2, 7, 6)],
		['£2 7s. 6d.', at(2, 7, 6)],
		['2 7 sh 6 pence', at(2, 7, 6)],
		['7/6', at(0, 7, 6)],
		['7s6d', at(0, 7, 6)],
		['7/-', at(0, 7)],
		['7/–', at(0, 7)],
		['£2/-/6', at(2, 0, 6)],
		['7 shillings', at(0, 7)],
		['6d', at(0, 0, 6)],
		['6½d', at(0, 0, 6.5)],
		['6 1/2d', at(0, 0, 6.5)],
		['6 ½ d', at(0, 0, 6.5)],
		['3/4d', at(0, 0, 0.75)],
		['¼d', at(0, 0, 0.25)],
		['7/6½', at(0, 7, 6.5)],
		['25s', at(1, 5)],
		['30d', at(0, 2, 6)],
		['£1,200 5s', at(1200, 5)],
		['1,200/5/0', at(1200, 5)],
		['٢/٧/٦', at(2, 7, 6)]
	])('%s', (input, value) => {
		expect(readSubunits(input, lsd, 'en-GB')).toBeCloseTo(value, 12);
	});

	it.each(['2.375', '1,200', '1 200', '12', '4e29', ''])(
		'leaves %s to be read as a decimal',
		(x) => {
			expect(readSubunits(x, lsd, 'en-GB')).toBeUndefined();
		}
	);

	it.each([
		'6d 7s',
		'7s 7s',
		'7x',
		'2/7/6/1',
		'1/2/3/4',
		'2.5/7/6',
		'7s 6½d 3',
		'½',
		'abc',
		'7/6x'
	])('refuses %s', (x) => {
		expect(readSubunits(x, lsd, 'en-GB')).toBeNaN();
	});
});

describe('writing them', () => {
	it.each([
		[2.375, '2 7s 6d'],
		[0.375, '7s 6d'],
		[1, '1'],
		[1.05, '1 1s'],
		[1 + 1 / 240, '1 1d'],
		[0, '0'],
		[6.5 / 240, '6½d'],
		[0.25 / 240, '¼d'],
		[1234.5, '1,234 10s'],
		// To the nearest penny, or farthing under a shilling.
		[2.3761, '2 7s 6d'],
		[1.9999, '2'],
		[0.0499999, '1s']
	])('%s', (v, expected) => {
		expect(text(v)).toBe(expected);
	});

	it('leaves what they can’t show to decimals', () => {
		for (const v of [0.0001, 1e12, 4e29, NaN, -1]) expect(text(v), String(v)).toBeUndefined();
	});

	it('keeps the reader’s digits and separators', () => {
		expect(text(1234.5, lsd, 'de-DE')).toBe('1.234 10s');
		expect(text(2.375, lsd, 'hi-IN-u-nu-deva')).toBe('२ ७s ६d');
	});

	it('round-trips every farthing to £2', () => {
		for (let f = 0; f <= 2 * 960; f++) {
			const v = f / 960;
			expect(isExact(v, lsd)).toBe(true);
			const written = formatSubunits(v, lsd, 'en-GB', true)!.text;
			expect(readSubunits(written, lsd, 'en-GB') ?? Number(written)).toBeCloseTo(v, 12);
		}
	});

	it('shows how the parts add up', () => {
		const sum = (v: number, s = lsd) => arithmetic(split(v, s)!, s, 'en-GB');
		expect(sum(2.375)).toBe('2 + 7/20 + 6/240');
		expect(sum(0.375)).toBe('7/20 + 6/240');
		expect(sum(6.5 / 240)).toBe('6/240 + 2/960');
		expect(sum(3)).toBe('3');
	});
});

describe('other systems', () => {
	it('Cyprus: 9 piastres to the shilling', () => {
		expect(text(1 + 2 / 20 + 4 / 180, piastres)).toBe('1 2s 4p');
		expect(readSubunits('1/2/4', piastres)).toBeCloseTo(1 + 2 / 20 + 4 / 180, 12);
	});

	it('rupees: 16 annas of 12 pies', () => {
		expect(text(5 + 4 / 16 + 6 / 192, annas, 'en-IN')).toBe('5 4a 6p');
		for (const t of ['Rs 5/4/6', 'Rs. 5-4-6', '₹5 4a 6p', '5 4 as 6 ps'])
			expect(readSubunits(t, annas, 'en-IN'), t).toBeCloseTo(5 + 4 / 16 + 6 / 192, 12);
		// Two numbers are rupees and annas.
		expect(readSubunits('5/8', annas)).toBe(5.5);
		expect(readSubunits('5/4/-', annas)).toBe(5.25);
	});

	it('ryō: 4 bu of 4 shu (R-038)', () => {
		expect(text(2 + 3 / 4 + 1 / 16, ryo, 'en')).toBe('2 3bu 1shu');
		expect(text(0.5, ryo, 'en')).toBe('2bu');
		for (const t of ['2 3bu 1shu', '2 3 bu 1 shu', '2/3/1', '2-3-1'])
			expect(readSubunits(t, ryo, 'en'), t).toBeCloseTo(2 + 3 / 4 + 1 / 16, 12);
		expect(readSubunits('3/2', ryo)).toBe(3.5);
	});

	it('apply to the years before decimalisation', () => {
		const c = (validTo?: number, until?: number) =>
			({
				validTo,
				preDecimal: [{ ...lsd, until, subdivision: '', citation: '', url: '' }]
			}) as Currency;
		expect(subunitsOf(c(undefined, 1970), 1970)?.units).toBe(lsd.units);
		expect(subunitsOf(c(undefined, 1970), 1971)).toBeUndefined();
		expect(subunitsOf(c(undefined, 1970), undefined)).toBeUndefined();
		expect(subunitsOf(c(1966), undefined)?.units).toBe(lsd.units);
		expect(subunitsOf({} as Currency, 1900)).toBeUndefined();
	});

	it('change with the period the year falls in', () => {
		const old = { main: 'thalers', units: [{ name: 'g', plural: 'g', sign: 'g', per: 24 }] };
		const later = { main: 'thalers', units: [{ name: 's', plural: 's', sign: 's', per: 30 }] };
		const cite = { citation: '', url: '' };
		const thaler: Pick<Currency, 'validTo' | 'preDecimal'> = {
			validTo: 1873,
			preDecimal: [
				{ ...old, until: 1820, subdivision: '24', ...cite },
				{ ...later, from: 1821, subdivision: '30', ...cite }
			]
		};
		const of = (c: typeof thaler, y?: number) => subunitsOf(c as Currency, y)?.units;
		expect(of(thaler, 1820)).toBe(old.units);
		expect(of(thaler, 1821)).toBe(later.units);
		expect(of(thaler, undefined)).toBe(later.units);
		expect(of({ ...thaler, preDecimal: [thaler.preDecimal![1]!] }, 1800)).toBeUndefined();
	});
});
