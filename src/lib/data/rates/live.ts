/**
 * Live current rates, fetched from the browser (docs/spec.md §6.5, D6):
 * Frankfurter → fawazahmed0 (only if Frankfurter fails or lacks a currency) → the snapshot
 * bundled at build time, per currency.
 */
import { utcStamp } from '#lib/domain/period.js';
import type { CurrencyId, RateSnapshot, Source } from '#lib/domain/types.js';
import { mergeRates, type ProviderRates } from './merge.js';
import { fromFawazahmed0, fromFrankfurter, type ProviderOptions } from './providers.js';

type Fetch = typeof fetch;

export interface LiveRatesOptions extends ProviderOptions {
	wanted: Set<CurrencyId>;
	/** Bundled snapshot used for any currency no live provider returned. */
	fallback?: RateSnapshot;
	/** Injected for tests. */
	now?: Temporal.Instant;
}

export interface LiveRatesResult {
	snapshot: RateSnapshot;
	/** Currencies served from `fallback` rather than live. */
	stale: CurrencyId[];
	/** Currencies with no rate at all. */
	missing: CurrencyId[];
}

/** Throws if every live provider fails; the caller keeps the bundled snapshot. */
export async function loadLiveRates(
	fetch: Fetch,
	opts: LiveRatesOptions
): Promise<LiveRatesResult> {
	const providers: ProviderRates[] = [];
	const errors: unknown[] = [];

	try {
		providers.push(await fromFrankfurter(fetch, opts));
	} catch (e) {
		errors.push(e);
	}

	const lacking = (p?: ProviderRates) =>
		[...opts.wanted].some((c) => c !== 'USD' && !p?.rates.has(c));
	if (lacking(providers[0])) {
		try {
			providers.push(await fromFawazahmed0(fetch, opts));
		} catch (e) {
			errors.push(e);
		}
	}

	if (providers.length === 0) {
		throw new AggregateError(errors, 'All live rate providers failed');
	}

	const { snapshot, missing } = mergeRates({
		wanted: opts.wanted,
		providers,
		...utcStamp(opts.now)
	});

	const stale: CurrencyId[] = [];
	const stillMissing: CurrencyId[] = [];
	const sources = new Map<string, Source>(snapshot.sources.map((s) => [s.id, s]));
	for (const code of missing) {
		const old = opts.fallback?.rates[code];
		if (!old) {
			stillMissing.push(code);
			continue;
		}
		snapshot.rates[code] = old;
		stale.push(code);
		const src = opts.fallback?.sources.find((s) => s.id === old.source);
		if (src && !sources.has(src.id)) sources.set(src.id, src);
	}
	snapshot.sources = [...sources.values()];

	return { snapshot, stale, missing: stillMissing };
}
