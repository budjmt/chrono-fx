import { describe, expect, it } from 'vitest';
import { notches } from './notches';

describe('notches', () => {
	it('marks each thousand years of the whole map', () => {
		expect(notches(-3299, 2026)).toEqual([-2999, -1999, -999, 1, 1000, 2000]);
	});
	it('marks each ten years of the second slider', () => {
		expect(notches(1966, 2026)).toEqual([1970, 1980, 1990, 2000, 2010, 2020]);
		expect(notches(1960, 1980)).toEqual([1960, 1970, 1980]);
		expect(notches(-29, 31)).toEqual([-29, -19, -9, 1, 10, 20, 30]);
	});
	it('marks hundreds between', () => {
		expect(notches(1694, 2026)).toEqual([1700, 1800, 1900, 2000]);
	});
});
