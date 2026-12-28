import { expect, it } from 'vitest';
import { contested, DETAILS, DISPUTES, disputedIn, UNDATED } from './map-contested.js';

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

it('says who administers and claims an area that Natural Earth has no note for, by Wikipedia', () => {
	const ids = DETAILS.flatMap(([ids]) => ids);
	expect(new Set(ids).size).toBe(ids.length);
	for (const [, , article, quote] of DETAILS)
		expect(quote.split(' ').length, article).toBeLessThan(15);
	expect(contested({ BRK_A3: 'B57', BRK_NAME: 'Kosovo' })).toEqual({
		name: 'Kosovo',
		note: 'self-administered; claimed by Serbia',
		by: 'Wikipedia'
	});
	expect(
		contested({
			BRK_A3: 'B07',
			BRK_NAME: 'Aksai Chin',
			NOTE_BRK: 'Admin. by China; Claimed by India'
		})
	).not.toHaveProperty('by');
});

it('knows when a dispute began and ended', () => {
	expect(disputedIn('B12')).toEqual([[1833, null]]); // the Falklands
	expect(disputedIn('B38')).toEqual([[1992, 2023]]); // Artsakh
	expect(() => disputedIn('Z99')).toThrow('no years');
});
