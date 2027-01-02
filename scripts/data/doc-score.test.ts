import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import type { Catalog, Currency, Details, Summary } from '../../src/lib/domain/types.js';
import { baseName, scoreDoc, statesItsYears, yearInText } from './doc-score.js';
import { PLACES } from './overrides.js';

describe('baseName', () => {
	it('drops CLDR’s years and the app’s own qualifiers, to find the name in an article', () => {
		expect(baseName('Angolan Kwanza (1977–1991)')).toBe('angolan kwanza');
		expect(baseName('Uruguayan peso (to 1975)')).toBe('uruguayan peso');
		expect(baseName('Silver (troy ounce)')).toBe('silver');
		expect(baseName('Royal Lao kip')).toBe('royal lao kip');
	});
});

describe('yearInText', () => {
	it('finds a year of the common era by its digits', () => {
		expect(yearInText(1812, 'issued from 1812 to 1819')).toBe(true);
		expect(yearInText(1813, 'issued from 1812 to 1819')).toBe(false);
	});
	it('finds a year before the common era written with BCE or BC (astronomical 0 is 1 BCE)', () => {
		expect(yearInText(-210, 'introduced in 211 bce')).toBe(true);
		expect(yearInText(-210, 'introduced in 211 b.c.')).toBe(true);
		expect(yearInText(-210, 'introduced in 211bc')).toBe(true);
		expect(yearInText(0, 'from 1 bce')).toBe(true);
		expect(yearInText(-210, 'in 1211 bce')).toBe(false);
		expect(yearInText(-210, 'in 211 ce')).toBe(false);
	});
	it('finds a year written with the era first, as Head writes it', () => {
		expect(yearInText(-430, 'and in b.c. 431 the inhabitants were expelled')).toBe(true);
		expect(yearInText(-242, 'garrison from b.c. 338-243, when')).toBe(true);
		expect(yearInText(-42, 'in b.c. 431')).toBe(false);
		expect(yearInText(-145, 'in 200 b.c. 146 coins')).toBe(false);
	});
	it('reads the first year of a range before the common era', () => {
		expect(yearInText(-2699, 'the period spanning c. 2700 – c. 2200 bc.')).toBe(true);
		expect(yearInText(-1548, 'new kingdom (1549–1069 bc)')).toBe(true);
		expect(yearInText(-2699, 'from 2700 to 2200 ce')).toBe(false);
	});
	it('reads a year that opens or closes a century from the century named', () => {
		expect(yearInText(1001, 'used in eastern europe from the 11th century.')).toBe(true);
		expect(yearInText(1399, 'since the 14th century, when coins started to be minted')).toBe(true);
		expect(yearInText(1399, 'in the 14th-century charters')).toBe(true);
		expect(yearInText(1100, 'ruling delhi in the 11th century')).toBe(false);
		expect(yearInText(201, 'from the 3rd century')).toBe(true);
		expect(yearInText(1101, 'from the 11th century')).toBe(false);
		expect(yearInText(1050, 'from the 11th century')).toBe(false);
		expect(yearInText(1001, 'from the 111th century')).toBe(false);
	});
	it('reads an archon year by its first year', () => {
		expect(yearInText(-41, 'the end of the new style silver in 42/1 b.c.')).toBe(true);
		expect(yearInText(-40, 'the end of the new style silver in 42/1 b.c.')).toBe(false);
	});
});

describe('statesItsYears', () => {
	it('finds the first year, the last, or the year after the last, when it was replaced', () => {
		expect(statesItsYears(1650, 1931, 'from the 17th century until 1932')).toBe(true);
		expect(statesItsYears(1650, 1931, 'introduced in 1650')).toBe(true);
		expect(statesItsYears(1650, 1931, 'withdrawn in 1931')).toBe(true);
		expect(statesItsYears(1650, 1931, 'a coin of 1649 and 1933')).toBe(false);
		expect(statesItsYears(-322, -30, 'until 30 bc')).toBe(true);
		expect(statesItsYears(1975, undefined, 'still in use')).toBe(false);
		expect(statesItsYears(undefined, undefined, 'a troy ounce of silver')).toBe(true);
	});
});

describe('scoreDoc', () => {
	const lacks = (summary: object) =>
		scoreDoc(
			{ id: 'X', name: 'Shekel', issuers: [] } as unknown as Currency,
			{} as Catalog,
			{ articles: {} } as unknown as Details,
			{ currencies: { X: { prices: [], fx: [], ...summary } } } as unknown as Summary,
			(t) => t
		).missing.includes('data to convert with');
	it('counts prices, a rate, or a value in metal or grain as data to convert with', () => {
		expect(lacks({})).toBe(true);
		expect(lacks({ goods: {} })).toBe(true);
		expect(lacks({ prices: [[1900, 1910, 'B']] })).toBe(false);
		expect(lacks({ fx: [[1900, 1910, 'B']] })).toBe(false);
		expect(lacks({ goods: { metal: [[-2599, -60, 'C']] } })).toBe(false);
	});
});

describe('PLACES', () => {
	it('names only currencies in the catalog', () => {
		const ids = new Set(
			(
				JSON.parse(readFileSync('static/data/core/catalog.json', 'utf8')) as {
					currencies: { id: string }[];
				}
			).currencies.map((c) => c.id)
		);
		expect(Object.keys(PLACES).filter((id) => !ids.has(id))).toEqual([]);
	});
});
