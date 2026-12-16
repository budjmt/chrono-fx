/**
 * The last live rates, kept in the browser between visits. The prerendered page carries the
 * snapshot of its build; without these, every visit after the rates have moved would show that
 * snapshot's figures and then, a moment later, the live ones.
 *
 * app.html reads the key and the date too, before first paint (keep them in step).
 */
import type { CurrencyId, RateSnapshot, Source } from '#lib/domain/types.js';
import type { LiveRatesResult } from './live.js';

export const RATES_KEY = 'tcc:rates:v1';

type Store = Pick<Storage, 'getItem' | 'setItem'>;

interface Saved {
	snapshot: RateSnapshot;
	stale: CurrencyId[];
}

const DATE = /^\d{4}-\d{2}-\d{2}$/;

/** Save what the live providers returned; nothing is lost if it can't be saved. */
export function saveRates(store: Store | undefined, live: LiveRatesResult): void {
	const saved: Saved = { snapshot: live.snapshot, stale: live.stale };
	try {
		store?.setItem(RATES_KEY, JSON.stringify(saved));
	} catch {
		// Storage full or refused.
	}
}

/**
 * The saved rates, if they are newer than the bundled snapshot. A currency that was served from
 * the bundle when they were saved takes the current bundle's rate, which is at least as recent.
 */
export function readSavedRates(
	store: Store | undefined,
	bundled: RateSnapshot
): { snapshot: RateSnapshot; stale: CurrencyId[] } | undefined {
	let o: Partial<Saved>;
	try {
		o = JSON.parse(store?.getItem(RATES_KEY) ?? 'null') as Partial<Saved>;
	} catch {
		return undefined;
	}
	const s = o?.snapshot;
	if (
		!s ||
		typeof s.date !== 'string' ||
		!DATE.test(s.date) ||
		s.base !== 'USD' ||
		!s.rates ||
		typeof s.rates !== 'object' ||
		!Array.isArray(s.sources) ||
		s.date <= bundled.date
	) {
		return undefined;
	}
	const rates = { ...s.rates };
	const sources = new Map<string, Source>(s.sources.map((x) => [x.id, x]));
	const stale: CurrencyId[] = [];
	for (const code of Array.isArray(o.stale) ? o.stale : []) {
		const own = bundled.rates[code];
		if (!own) {
			delete rates[code];
			continue;
		}
		rates[code] = own;
		stale.push(code);
		const src = bundled.sources.find((x) => x.id === own.source);
		if (src && !sources.has(src.id)) sources.set(src.id, src);
	}
	return { snapshot: { ...s, rates, sources: [...sources.values()] }, stale };
}
