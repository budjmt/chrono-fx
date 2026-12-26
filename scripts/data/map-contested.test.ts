import { expect, it } from 'vitest';
import { DISPUTES, disputedIn, UNDATED } from './map-contested.js';

it('has each disputed area once, its years in order, by a short quotation', () => {
	const ids = DISPUTES.flatMap(([ids]) => ids);
	expect(new Set(ids).size).toBe(ids.length);
	for (const id of UNDATED) expect(ids).not.toContain(id);
	for (const [, years, article, quote] of DISPUTES) {
		expect(quote.split(' ').length, article).toBeLessThan(15);
		years.forEach(([from, to], i) => {
			expect(from <= (to ?? Infinity), article).toBe(true);
			if (i) expect(years[i - 1]![1]!, article).toBeLessThan(from);
		});
	}
});

it('knows when a dispute began and ended', () => {
	expect(disputedIn('B12')).toEqual([[1833, null]]); // the Falklands
	expect(disputedIn('B38')).toEqual([[1992, 2023]]); // Artsakh
	expect(() => disputedIn('Z99')).toThrow('no years');
});
