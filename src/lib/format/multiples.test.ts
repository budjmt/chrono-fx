import { describe, expect, it } from 'vitest';
import type { Currency } from '../domain/types.js';
import { moneyOf } from './currency.js';
import {
	multipleNote,
	multipleValue,
	multipleYears,
	readMultiple,
	unvaluedMultiple
} from './multiples.js';
import { SUBUNITS } from './subunits.js';

const cite = { citation: 'test', url: 'https://example.org' };
const pound = {
	id: 'GBP',
	name: 'British Pound',
	symbol: '£',
	minorUnits: 2,
	preDecimal: [{ until: 1970, ...SUBUNITS.lsd, subdivision: '£1 = 20s = 240d', ...cite }],
	multiples: [
		{
			name: 'guinea',
			plural: 'guineas',
			also: ['gn', 'gns'],
			values: [
				{ from: 1663, to: 1667, value: 1, tier: 'C', basis: 'issued at 20s', ...cite },
				{ from: 1699, to: 1717, value: 1.075, tier: 'B', basis: 'the revenue’s rate', ...cite },
				{ from: 1718, to: 1970, value: 1.05, tier: 'A', basis: 'fixed', ...cite },
				{ from: 1971, value: 1.05, tier: 'A', basis: 'a unit of account', ...cite }
			]
		}
	]
} as unknown as Currency;

describe('readMultiple', () => {
	it('reads a count of guineas at the year’s value', () => {
		expect(readMultiple('5 guineas', pound, 1700)?.value).toBeCloseTo(5.375);
		expect(readMultiple('5 guineas', pound, 1800)?.value).toBeCloseTo(5.25);
		expect(readMultiple('100 gns', pound, 1950)?.value).toBeCloseTo(105);
		expect(readMultiple('1 Guinea', pound, 1700)?.value).toBeCloseTo(1.075);
		expect(readMultiple('a guinea', pound, 1665)?.value).toBe(1);
		expect(readMultiple('2½ gns.', pound, 1800)?.value).toBeCloseTo(2.625);
		expect(readMultiple('1,000 guineas', pound, 1800, 'en')?.value).toBeCloseTo(1050);
	});
	it('takes the current value when no year is pinned', () => {
		expect(readMultiple('2 guineas', pound, undefined)?.value).toBeCloseTo(2.1);
	});
	it('reads nothing in a year without a value, or for another word', () => {
		expect(readMultiple('5 guineas', pound, 1690)).toBeUndefined();
		expect(readMultiple('5 crowns', pound, 1800)).toBeUndefined();
		expect(readMultiple('5', pound, 1800)).toBeUndefined();
		expect(readMultiple('£2 7s 6d', pound, 1800)).toBeUndefined();
		expect(unvaluedMultiple('5 guineas', pound, 1690)?.name).toBe('guinea');
		expect(unvaluedMultiple('5 guineas', pound, 1700)).toBeUndefined();
	});
});

describe('multipleNote', () => {
	it('gives the value, its basis, the sum and the tier', () => {
		const r = readMultiple('5 guineas', pound, 1700)!;
		const note = multipleNote(r, moneyOf(pound, 1700), 1700, 'en');
		expect(note.text).toBe(
			'In 1700 a guinea was worth £1 1s 6d (the revenue’s rate): 5 guineas = £5 7s 6d. Tier B, Secondary.'
		);
		expect(note.tier).toBe('B');
	});
});

describe('multipleValue and multipleYears', () => {
	it('find the value for a year, and list the years with one', () => {
		const [g] = pound.multiples!;
		expect(multipleValue(g!, 1666)?.tier).toBe('C');
		expect(multipleValue(g!, 1680)).toBeUndefined();
		expect(multipleYears(g!)).toBe('1663–1667, 1699–');
	});
});
