/**
 * Live current rates, fetched from the browser (docs/spec.md §6.5, D6):
 * Frankfurter → fawazahmed0 (only if Frankfurter fails or lacks a currency) → the snapshot
 * bundled at build time, per currency. The Sudanese pound comes first from Rate Sudan's parallel
 * market, live or bundled if recent enough, and only then from the official quotes. A monthly
 * market rate bundled at build time comes before an official quote while it is recent
 * (monthly-market.ts). The rouble used in Transnistria is only ever bundled (prb.ts),
 * as is the Somaliland shilling (somaliland.ts).
 */
import { daysBetween, utcStamp } from '#lib/domain/period.js';
import type { CurrencyId, RateSnapshot, Source } from '#lib/domain/types.js';
import { isFreshMonthly, MONTHLY_SOURCES } from './monthly-market.js';
import { mergeRates, type ProviderRates } from './merge.js';
import { isFreshPrb, PRB_CURRENCY } from './prb.js';
import { SOMALILAND_RATE_SOURCE, SOMALILAND_SHILLING } from './somaliland.js';
import {
	fromFawazahmed0,
	fromFrankfurter,
	fromRateSudan,
	RATE_SUDAN,
	RATE_SUDAN_MAX_AGE_DAYS,
	type ProviderOptions
} from './providers.js';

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

/** Currencies no live provider has. */
const BUNDLED_ONLY: ReadonlySet<CurrencyId> = new Set([PRB_CURRENCY, SOMALILAND_SHILLING]);

/** Throws if every live provider fails; the caller keeps the bundled snapshot. */
export async function loadLiveRates(
	fetch: Fetch,
	opts: LiveRatesOptions
): Promise<LiveRatesResult> {
	const stamp = utcStamp(opts.now);
	const providers: ProviderRates[] = [];
	const errors: unknown[] = [];

	const sudan = opts.wanted.has('SDG')
		? fromRateSudan(fetch, stamp.today, opts).catch(() => undefined)
		: Promise.resolve(undefined);

	try {
		providers.push(await fromFrankfurter(fetch, opts));
	} catch (e) {
		errors.push(e);
	}

	const lacking = (p?: ProviderRates) =>
		[...opts.wanted].some((c) => c !== 'USD' && !BUNDLED_ONLY.has(c) && !p?.rates.has(c));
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

	const parallel = await sudan;
	if (parallel) providers.unshift(parallel);

	const { snapshot, missing } = mergeRates({ wanted: opts.wanted, providers, ...stamp });

	const stale: CurrencyId[] = [];
	// A recent bundled parallel rate beats a live official one.
	const bundled = opts.fallback?.rates.SDG;
	if (
		opts.wanted.has('SDG') &&
		!parallel &&
		bundled?.source === RATE_SUDAN.id &&
		daysBetween(bundled.date, stamp.today) >= 0 &&
		daysBetween(bundled.date, stamp.today) <= RATE_SUDAN_MAX_AGE_DAYS
	) {
		snapshot.rates.SDG = bundled;
		if (!snapshot.sources.some((s) => s.id === RATE_SUDAN.id)) snapshot.sources.push(RATE_SUDAN);
		stale.push('SDG');
	}
	// So does a recent monthly one, but not Rate Sudan's, which is newer. It isn't marked stale: it is
	// never fetched live, and its own date is shown.
	const monthly = Object.entries(opts.fallback?.market ?? {}).filter(
		([code, r]) =>
			opts.wanted.has(code) &&
			snapshot.rates[code]?.source !== RATE_SUDAN.id &&
			isFreshMonthly(r, stamp.today)
	);
	for (const [code, r] of monthly) snapshot.rates[code] = r;
	const used = new Set(monthly.map(([, r]) => r.source));
	snapshot.sources.push(...MONTHLY_SOURCES.filter((s) => used.has(s.id)));

	const stillMissing: CurrencyId[] = [];
	const sources = new Map<string, Source>(snapshot.sources.map((s) => [s.id, s]));
	for (const code of missing.filter((c) => !snapshot.rates[c])) {
		const old = opts.fallback?.rates[code];
		if (!old) {
			stillMissing.push(code);
			continue;
		}
		snapshot.rates[code] = old;
		// No provider has it live, so a recent one isn't marked stale; its own date is shown.
		if (old.source !== SOMALILAND_RATE_SOURCE.id && !isFreshPrb(old, stamp.today)) stale.push(code);
		const src = opts.fallback?.sources.find((s) => s.id === old.source);
		if (src && !sources.has(src.id)) sources.set(src.id, src);
	}
	snapshot.sources = [...sources.values()];

	return { snapshot, stale, missing: stillMissing };
}
