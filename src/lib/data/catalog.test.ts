import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import type { Catalog } from '#lib/domain/types.js';
import { CurrencyIndex, isValidIn, normalize } from './catalog.js';

const catalog = JSON.parse(
	readFileSync(new URL('../../../static/data/core/catalog.json', import.meta.url), 'utf8')
) as Catalog;
const index = new CurrencyIndex(catalog.currencies);
const top = (q: string, filter?: Parameters<CurrencyIndex['search']>[1]) =>
	index.search(q, filter)[0]?.id;

describe('normalize', () => {
	it('lowercases and strips diacritics', () => {
		expect(normalize('  Bolívar ')).toBe('bolivar');
	});
	it('ignores apostrophes, so typed and typographic ones match', () => {
		expect(normalize('Côte d’Ivoire')).toBe('cote divoire');
		expect(normalize("Cote d'Ivoire")).toBe('cote divoire');
	});
	it('folds letters NFKD leaves alone, and decomposes symbols', () => {
		expect(normalize('złoty')).toBe('zloty');
		expect(normalize('Øre')).toBe('ore');
		expect(normalize('₨')).toBe('rs');
	});
});

describe('CurrencyIndex.search (S1)', () => {
	it.each([
		['DEM', 'DEM'],
		['dem', 'DEM'],
		['Germany', 'EUR'],
		['₰', 'DEM'],
		['yen', 'JPY'],
		['€', 'EUR'],
		['sterling', 'GBP'],
		['bolivar', 'VES']
	])('%s → %s', (q, id) => {
		expect(top(q)).toBe(id);
	});

	it.each([
		['AUP', 'X-AUP'], // pre-ISO currencies by the code the list shows
		['NZP', 'X-NZP'],
		['RM', 'X-RM'],
		['x-aup', 'X-AUP'],
		['złoty', 'PLN'],
		['円', 'JPY'],
		['российский рубль', 'RUB']
	])('%s → %s', (q, id) => {
		expect(top(q)).toBe(id);
	});

	it.each([
		['Ceylon', 'LKR'],
		['Turkey', 'TRY'],
		['Persia', 'IRR'],
		['Swaziland', 'SZL'],
		['Burma', 'MMK'],
		["Cote d'Ivoire", 'XOF'],
		['₨', 'PKR'],
		['рубль', 'RUB'] // CLDR names in the issuer's languages (Belarus's rouble matches too)
	])('finds %s among the results (%s)', (q, id) => {
		expect(index.search(q).map((c) => c.id)).toContain(id);
	});

	it('finds DEM by partial name among the top results', () => {
		expect(
			index
				.search('mark')
				.slice(0, 5)
				.map((c) => c.id)
		).toContain('DEM');
	});

	it('finds historical currencies by country', () => {
		expect(index.search('Germany').map((c) => c.id)).toEqual(
			expect.arrayContaining(['EUR', 'DEM', 'DDM'])
		);
	});

	it('orders current before historical on ties', () => {
		const results = index.search('franc').map((c) => c.id);
		expect(results.indexOf('CHF')).toBeLessThan(results.indexOf('FRF'));
	});

	it('applies filters', () => {
		const current = (c: { validTo?: number }) => c.validTo === undefined;
		expect(top('mark', current)).not.toBe('DEM');
	});

	it('lists everything sorted when the query is empty', () => {
		expect(index.search('')).toHaveLength(catalog.currencies.length);
	});
});

describe('catalog data', () => {
	it('has validity info for key historical currencies', () => {
		const dem = index.get('DEM')!;
		expect(dem.validTo).toBe(2002);
		expect(isValidIn(dem, 1975)).toBe(true);
		expect(isValidIn(dem, 2010)).toBe(false);
	});

	it('includes the ECU as a unit of account', () => {
		expect(index.get('XEU')).toMatchObject({ kind: 'account', validFrom: 1979 });
	});

	it('uses ISO minor units', () => {
		expect(index.get('JPY')?.minorUnits).toBe(0);
		expect(index.get('KWD')?.minorUnits).toBe(3);
	});
});
