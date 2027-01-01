import { describe, expect, it } from 'vitest';
import { DEFAULT_SETTINGS, MAX_RECENTS, Preferences, STORAGE_KEY } from './prefs.svelte.js';

/** An in-memory Storage. */
function memory(initial?: unknown) {
	const m = new Map<string, string>();
	if (initial !== undefined) m.set(STORAGE_KEY, JSON.stringify(initial));
	return {
		getItem: (k: string) => m.get(k) ?? null,
		setItem: (k: string, v: string) => void m.set(k, v),
		m
	};
}

describe('Preferences', () => {
	it('starts empty, and saves favorites, recents and the last conversion', () => {
		const store = memory();
		const p = new Preferences().load(store);
		expect(p.settings).toEqual(DEFAULT_SETTINGS);
		p.toggleFavorite('CHF');
		p.used('JPY');
		p.used('EUR');
		p.used('JPY');
		p.rememberConversion('from=USD&to=JPY');
		const q = new Preferences().load(store);
		expect(q.favorites).toEqual(['CHF']);
		expect(q.recents).toEqual(['JPY', 'EUR']);
		expect(q.last).toBe('from=USD&to=JPY');
		q.toggleFavorite('CHF');
		expect(q.isFavorite('CHF')).toBe(false);
	});

	it('keeps only the most recent few', () => {
		const p = new Preferences().load(memory());
		for (const id of ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']) p.used(id);
		expect(p.recents).toHaveLength(MAX_RECENTS);
		expect(p.recents[0]).toBe('H');
	});

	it('ignores corrupt or invalid saved values', () => {
		const p = new Preferences().load(
			memory({
				favorites: ['EUR', 3, 'EUR'],
				recents: 'nope',
				settings: { theme: 'purple', numberLocale: 'not a locale!', minTier: 'Z' }
			})
		);
		expect(p.favorites).toEqual(['EUR']);
		expect(p.recents).toEqual([]);
		expect(p.settings).toEqual(DEFAULT_SETTINGS);

		const broken = { getItem: () => '{oops', setItem: () => {} };
		expect(new Preferences().load(broken).favorites).toEqual([]);
	});

	it('drops the default method that earlier versions saved', () => {
		const store = memory({ favorites: ['EUR'], settings: { theme: 'dark', method: 'itc' } });
		const p = new Preferences().load(store);
		expect(p.favorites).toEqual(['EUR']);
		expect(p.settings).toEqual({ ...DEFAULT_SETTINGS, theme: 'dark' });
		p.update({ minTier: 'B' });
		expect(store.m.get(STORAGE_KEY)).not.toContain('method');
	});

	it('reads a "show all" saved before tier E as show all, and keeps "D or better" from then on', () => {
		// Before E, the lowest tier D was what "Show all currencies" saved.
		const before = new Preferences().load(memory({ settings: { minTier: 'D' } }));
		expect(before.settings.minTier).toBe('E');
		const store = memory();
		new Preferences().load(store).update({ minTier: 'D' });
		expect(new Preferences().load(store).settings.minTier).toBe('D');
	});

	it('works without storage, or when storage throws', () => {
		const throwing = {
			getItem: () => {
				throw new Error('blocked');
			},
			setItem: () => {
				throw new Error('blocked');
			}
		};
		for (const store of [undefined, throwing]) {
			const p = new Preferences().load(store);
			p.update({ theme: 'dark', numberLocale: 'de-de' });
			expect(p.settings.theme).toBe('dark');
			expect(p.settings.numberLocale).toBe('de-DE');
		}
	});

	it('forgets history but keeps settings', () => {
		const p = new Preferences().load(memory());
		p.update({ minTier: 'B' });
		p.toggleFavorite('EUR');
		p.used('EUR');
		p.rememberConversion('from=EUR');
		p.forgetHistory();
		expect([p.favorites, p.recents, p.last]).toEqual([[], [], undefined]);
		expect(p.settings.minTier).toBe('B');
	});

	it('remembers whether the map’s sidebar is open, which it is at first', () => {
		const store = memory();
		const p = new Preferences().load(store);
		expect(p.settings.mapSidebar).toBe(true);
		p.update({ mapSidebar: false });
		expect(new Preferences().load(store).settings.mapSidebar).toBe(false);
		const wrong = new Preferences().load(memory({ settings: { mapSidebar: 'no' } }));
		expect(wrong.settings.mapSidebar).toBe(true);
	});
});
