import { describe, expect, it } from 'vitest';
import type { RateSnapshot } from '#lib/domain/types.js';
import { snapshot } from '#lib/test/fixtures.js';
import { RATES_KEY, readSavedRates, saveRates } from './saved.js';

const memory = () => {
	const m = new Map<string, string>();
	return {
		getItem: (k: string) => m.get(k) ?? null,
		setItem: (k: string, v: string) => m.set(k, v)
	};
};

const live: RateSnapshot = {
	...snapshot,
	date: '2026-12-03',
	generatedAt: '2026-12-03T08:00:00.000Z',
	rates: {
		USD: snapshot.rates.USD!,
		EUR: { perUsd: 0.95, date: '2026-12-02', source: 'frankfurter', tier: 'A' },
		KPW: { perUsd: 800, date: '2026-11-01', source: 'old', tier: 'B' }
	},
	sources: [snapshot.sources[0]!, snapshot.sources[1]!, { id: 'old', name: 'Old', url: '' }]
};

describe('saved live rates', () => {
	it('come back when newer than the bundled snapshot, stale ones from the bundle', () => {
		const store = memory();
		saveRates(store, { snapshot: live, stale: ['KPW'], missing: [] });
		const got = readSavedRates(store, snapshot);
		expect(got?.snapshot.date).toBe('2026-12-03');
		expect(got?.snapshot.rates.EUR?.perUsd).toBe(0.95);
		expect(got?.snapshot.rates.KPW).toEqual(snapshot.rates.KPW);
		expect(got?.snapshot.sources.map((s) => s.id)).toContain('fawazahmed0');
		expect(got?.stale).toEqual(['KPW']);
	});

	it('are left alone when no newer than the bundle, or unreadable', () => {
		const store = memory();
		saveRates(store, { snapshot: { ...live, date: snapshot.date }, stale: [], missing: [] });
		expect(readSavedRates(store, snapshot)).toBeUndefined();
		store.setItem(RATES_KEY, '{not json');
		expect(readSavedRates(store, snapshot)).toBeUndefined();
		store.setItem(RATES_KEY, JSON.stringify({ snapshot: { date: 'soon' } }));
		expect(readSavedRates(store, snapshot)).toBeUndefined();
		expect(readSavedRates(undefined, snapshot)).toBeUndefined();
	});

	it('are not needed: a full or refused store is ignored', () => {
		const store = {
			getItem: () => null,
			setItem: () => {
				throw new Error('QuotaExceededError');
			}
		};
		expect(() => saveRates(store, { snapshot: live, stale: [], missing: [] })).not.toThrow();
	});
});
