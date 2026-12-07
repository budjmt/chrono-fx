import { describe, expect, it } from 'vitest';
import type { Currency, Summary } from '#lib/domain/types.js';
import { browse, bestTierIn, DEFAULT_FILTERS, inEra, type SortKey } from './browse.js';
import { CurrencyIndex } from './catalog.js';

const c = (id: string, name: string, extra: Partial<Currency> = {}): Currency => ({
	id,
	iso: id,
	name,
	aliases: [],
	minorUnits: 2,
	issuers: [],
	region: 'europe',
	kind: 'national',
	...extra
});
const index = new CurrencyIndex([
	c('USD', 'US Dollar', { region: 'americas', validFrom: 1792, issuers: ['US'] }),
	c('EUR', 'Euro', { kind: 'union', validFrom: 1999 }),
	c('DEM', 'Deutsche Mark', { validFrom: 1948, validTo: 2002 }),
	c('X-DER', 'German Reichsmark', { iso: undefined, validFrom: 1924, validTo: 1948 })
]);
const summary: Summary = {
	version: '',
	generatedAt: '',
	currencies: {
		USD: { prices: [[1913, 2025, 'A']], fx: [] },
		EUR: { prices: [[1999, 2025, 'A']], fx: [[1999, 2025, 'A']] },
		DEM: {
			prices: [
				[1948, 1959, 'B'],
				[1960, 2025, 'A']
			],
			fx: [[1950, 2025, 'A']]
		},
		'X-DER': { prices: [[1924, 2025, 'C']], fx: [] }
	}
};
const ids = (f: Partial<typeof DEFAULT_FILTERS>, favorites?: Set<string>) =>
	browse(index, { ...DEFAULT_FILTERS, ...f }, { summary, favorites }).map((x) => x.id);

describe('browse (S4)', () => {
	it('filters by issuing country', () => {
		expect(ids({ issuer: 'US' })).toEqual(['USD']);
	});

	it('filters by region, status and type', () => {
		expect(ids({ region: 'americas' })).toEqual(['USD']);
		expect(ids({ status: 'historical' })).toEqual(['DEM', 'X-DER']);
		expect(ids({ kind: 'union' })).toEqual(['EUR']);
	});

	it('filters by era: in use at some point in the range', () => {
		expect(ids({ from: 1930, to: 1940 })).toEqual(['USD', 'X-DER']);
		expect(ids({ from: 2005 })).toEqual(['EUR', 'USD']);
		expect(inEra(index.get('DEM')!, undefined, 1947)).toBe(false);
	});

	it('filters by reliability, within the era when one is set', () => {
		expect(ids({ minTier: 'B' })).toEqual(['EUR', 'USD', 'DEM']);
		expect(ids({ minTier: 'A', from: 1948, to: 1955 })).toEqual(['USD', 'DEM']);
		expect(bestTierIn(summary.currencies.DEM, 1948, 1949)).toBe('B');
	});

	it('filters favorites and sorts', () => {
		expect(ids({ favoritesOnly: true }, new Set(['DEM', 'EUR']))).toEqual(['EUR', 'DEM']);
		expect(ids({ sort: 'name' })).toEqual(['DEM', 'EUR', 'X-DER', 'USD']);
		expect(ids({ sort: 'code' })).toEqual(['DEM', 'X-DER', 'EUR', 'USD']);
		expect(ids({ sort: 'start' })).toEqual(['USD', 'X-DER', 'DEM', 'EUR']);
	});

	it('keeps the search ranking for a query', () => {
		expect(ids({ query: 'mark' })).toEqual(['DEM', 'X-DER']);
	});

	it('leaves the tier filter off until the summary is in', () => {
		const all = browse(index, { ...DEFAULT_FILTERS, minTier: 'A' }, {});
		expect(all).toHaveLength(4);
	});

	it('sorts by years, countries, region and country, either way', () => {
		const names = {
			region: (r: string) => r,
			territory: (t: string) => ({ US: 'United States', DE: 'Germany', FR: 'France' })[t] ?? t
		};
		const world = new CurrencyIndex([
			c('USD', 'US Dollar', { region: 'americas', validFrom: 1792, issuers: ['EC', 'US'] }),
			c('DEM', 'Deutsche Mark', { validFrom: 1948, validTo: 2002, issuers: ['DE'] }),
			c('FRF', 'French Franc', { validTo: 2002, issuers: ['FR', 'MC', 'AD'] }),
			c('X-DER', 'Reichsmark', { validFrom: 1924, validTo: 1948, issuers: ['DE'] })
		]);
		const by = (sort: SortKey, desc = false) =>
			browse(world, { ...DEFAULT_FILTERS, sort, desc }, { names }).map((x) => x.id);
		expect(by('end')).toEqual(['X-DER', 'DEM', 'FRF', 'USD']);
		expect(by('end', true)).toEqual(['USD', 'DEM', 'FRF', 'X-DER']);
		// An unknown first year goes last either way.
		expect(by('start')).toEqual(['USD', 'X-DER', 'DEM', 'FRF']);
		expect(by('start', true)).toEqual(['DEM', 'X-DER', 'USD', 'FRF']);
		expect(by('countries', true)).toEqual(['FRF', 'USD', 'DEM', 'X-DER']);
		expect(by('region')[0]).toBe('USD');
		// By the country it is named after, not the first one listed.
		expect(by('country')).toEqual(['FRF', 'DEM', 'X-DER', 'USD']);
		expect(by('name', true)[0]).toBe('USD');
	});

	it('puts the picker’s first currencies first under best match, without a query', () => {
		const first = (query: string) =>
			browse(index, { ...DEFAULT_FILTERS, query }, { first: ['DEM', 'USD', 'DEM'] }).map(
				(x) => x.id
			);
		expect(first('')).toEqual(['DEM', 'USD', 'EUR', 'X-DER']);
		expect(first('euro')[0]).toBe('EUR');
	});
});
