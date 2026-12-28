import { expect, it } from 'vitest';
import { yearOf } from '../../src/lib/domain/period.js';
import {
	contested,
	DATES,
	datesOf,
	DETAILS,
	DISPUTES,
	disputedIn,
	UNDATED
} from './map-contested.js';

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

it('has dates that fit the years a dispute is shown in, by a short quotation', () => {
	const seen = new Set<string>();
	for (const [ids, run, end, date, article, quote] of DATES) {
		expect(quote.split(' ').length, article).toBeLessThan(15);
		for (const id of ids) {
			expect(seen, id).not.toContain(`${id} ${run} ${end}`);
			seen.add(`${id} ${run} ${end}`);
			const [from, to] = disputedIn(id)[run]!;
			// Shown on 1 July of the first year and of the last
			if (end === 'from') {
				expect(date < `${from}-07-01`, `${id} ${date}`).toBe(true);
				expect(from - yearOf(date), `${id} ${date}`).toBeLessThanOrEqual(2);
			} else {
				expect(date >= `${to}-07-01`, `${id} ${date}`).toBe(true);
				expect(yearOf(date) - to!, `${id} ${date}`).toBeLessThanOrEqual(1);
			}
		}
	}
	expect(datesOf('B36', 0)).toEqual({ since: '1990-09-02' });
	expect(datesOf('B71', 0)).toEqual({});
});

it('knows when a dispute began and ended', () => {
	expect(disputedIn('B12')).toEqual([[1833, null]]); // the Falklands
	expect(disputedIn('B38')).toEqual([[1992, 2023]]); // Artsakh
	expect(() => disputedIn('Z99')).toThrow('no years');
});
