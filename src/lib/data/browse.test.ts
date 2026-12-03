import { describe, expect, it } from 'vitest';
import type { Currency, Summary } from '#lib/domain/types.js';
import { browse, bestTierIn, DEFAULT_FILTERS, inEra } from './browse.js';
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
	c('X-RM', 'German Reichsmark', { iso: undefined, validFrom: 1924, validTo: 1948 })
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
		'X-RM': { prices: [[1924, 2025, 'C']], fx: [] }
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
		expect(ids({ status: 'historical' })).toEqual(['DEM', 'X-RM']);
		expect(ids({ kind: 'union' })).toEqual(['EUR']);
	});

	it('filters by era: in use at some point in the range', () => {
		expect(ids({ from: 1930, to: 1940 })).toEqual(['USD', 'X-RM']);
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
		expect(ids({ sort: 'name' })).toEqual(['DEM', 'EUR', 'X-RM', 'USD']);
		expect(ids({ sort: 'code' })).toEqual(['DEM', 'EUR', 'X-RM', 'USD']);
		expect(ids({ sort: 'start' })).toEqual(['USD', 'X-RM', 'DEM', 'EUR']);
	});

	it('keeps the search ranking for a query', () => {
		expect(ids({ query: 'mark' })).toEqual(['DEM', 'X-RM']);
	});

	it('leaves the tier filter off until the summary is in', () => {
		const all = browse(index, { ...DEFAULT_FILTERS, minTier: 'A' }, {});
		expect(all).toHaveLength(4);
	});
});
