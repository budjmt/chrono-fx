/**
 * Live current rates, fetched from the browser (docs/spec.md §6.5, D6):
 * Frankfurter → fawazahmed0 (only if Frankfurter fails or lacks a currency) → the snapshot
 * bundled at build time, per currency. The Sudanese pound comes first from Rate Sudan's parallel
 * market, live or bundled if recent enough, and only then from the official quotes. A monthly
 * market rate bundled at build time comes before an official quote while it is recent
 * (monthly-market.ts). The rouble used in Transnistria is only ever bundled (prb.ts),
 * as is the Somaliland shilling: the market's monthly rate, or once that is old the official one
 * (somaliland.ts).
 *
 * Each provider's rates are shown as they arrive (`onArrival`): a slow one holds up only its own.
 */
import { daysBetween, utcStamp } from '#lib/domain/period.js';
import type { CurrencyId, RateSnapshot, Source } from '#lib/domain/types.js';
import { isFreshMonthly, MONTHLY_SOURCES } from './monthly-market.js';
import { mergeRates, type ProviderRates } from './merge.js';
import { isFreshPrb, PRB_CURRENCY } from './prb.js';
import { SOMALILAND_RATE, SOMALILAND_RATE_SOURCE, SOMALILAND_SHILLING } from './somaliland.js';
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
	/** What the page shows now: kept for each currency whose provider hasn't answered yet. */
	shown?: { snapshot: RateSnapshot; stale: ReadonlySet<CurrencyId> };
	/**
	 * Called when a provider answers before another has: the rates so far. `main` once most of them
	 * are live, not only one country's. It can still be called after a failure (Rate Sudan alone).
	 */
	onArrival?: (soFar: LiveRatesResult, main: boolean) => void;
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

/** Throws if every main provider fails; the caller keeps the rates it shows. */
export async function loadLiveRates(
	fetch: Fetch,
	opts: LiveRatesOptions
): Promise<LiveRatesResult> {
	const stamp = utcStamp(opts.now);
	const providers: ProviderRates[] = [];
	const errors: unknown[] = [];
	/** Currencies a main provider may still give. */
	let awaited = new Set([...opts.wanted].filter((c) => c !== 'USD'));
	let parallel: ProviderRates | undefined;
	let sudanAwaited = opts.wanted.has('SDG');

	const arrived = () => {
		const pending = new Set(awaited);
		// Not the official rate meanwhile, a twentieth of the market's.
		if (sudanAwaited) pending.add('SDG');
		else if (parallel) pending.delete('SDG');
		if (pending.size)
			opts.onArrival?.(assemble(opts, stamp, providers, parallel, pending), providers.length > 0);
	};

	const sudan = sudanAwaited
		? fromRateSudan(fetch, stamp.today, opts)
				.catch(() => undefined)
				.then((p) => {
					parallel = p;
					sudanAwaited = false;
					if (p) arrived();
				})
		: Promise.resolve();

	try {
		providers.push(await fromFrankfurter(fetch, opts));
	} catch (e) {
		errors.push(e);
	}

	const lacking = [...opts.wanted].filter(
		(c) => c !== 'USD' && !BUNDLED_ONLY.has(c) && !providers[0]?.rates.has(c)
	);
	if (providers.length) {
		awaited = new Set(lacking);
		arrived();
	}
	if (lacking.length) {
		try {
			providers.push(await fromFawazahmed0(fetch, opts));
			awaited = new Set();
			arrived();
		} catch (e) {
			errors.push(e);
		}
	}

	if (providers.length === 0) {
		throw new AggregateError(errors, 'All live rate providers failed');
	}
	awaited = new Set();
	await sudan;
	return assemble(opts, stamp, providers, parallel);
}

/** The rates from what has arrived, each currency in `pending` as the page shows it now. */
function assemble(
	opts: LiveRatesOptions,
	stamp: ReturnType<typeof utcStamp>,
	main: ProviderRates[],
	parallel: ProviderRates | undefined,
	pending: ReadonlySet<CurrencyId> = new Set()
): LiveRatesResult {
	const settled = new Set([...opts.wanted].filter((c) => !pending.has(c)));
	const providers = parallel ? [parallel, ...main] : main;
	const { snapshot, missing } = mergeRates({ wanted: settled, providers, ...stamp });

	const stale: CurrencyId[] = [];
	// A recent bundled parallel rate beats a live official one.
	const bundled = opts.fallback?.rates.SDG;
	if (
		settled.has('SDG') &&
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
			settled.has(code) &&
			snapshot.rates[code]?.source !== RATE_SUDAN.id &&
			isFreshMonthly(r, stamp.today)
	);
	for (const [code, r] of monthly) snapshot.rates[code] = r;
	const used = new Set(monthly.map(([, r]) => r.source));
	snapshot.sources.push(...MONTHLY_SOURCES.filter((s) => used.has(s.id)));

	const stillMissing: CurrencyId[] = [];
	const sources = new Map<string, Source>(snapshot.sources.map((s) => [s.id, s]));
	for (const code of missing.filter((c) => !snapshot.rates[c])) {
		const bundledRate = opts.fallback?.rates[code];
		// Here only once the market's monthly rate is too old: the official one, then.
		const old = code === SOMALILAND_SHILLING && bundledRate ? SOMALILAND_RATE : bundledRate;
		if (!old) {
			stillMissing.push(code);
			continue;
		}
		snapshot.rates[code] = old;
		// No provider has it live, so a recent one isn't marked stale; its own date is shown.
		if (old.source !== SOMALILAND_RATE_SOURCE.id && !isFreshPrb(old, stamp.today)) stale.push(code);
		const src = [...(opts.fallback?.sources ?? []), SOMALILAND_RATE_SOURCE].find(
			(s) => s.id === old.source
		);
		if (src && !sources.has(src.id)) sources.set(src.id, src);
	}
	const now = opts.shown?.snapshot ?? opts.fallback;
	for (const code of pending) {
		const rate = now?.rates[code];
		if (!rate) continue;
		snapshot.rates[code] = rate;
		if (opts.shown?.stale.has(code)) stale.push(code);
		const src = now.sources.find((s) => s.id === rate.source);
		if (src && !sources.has(src.id)) sources.set(src.id, src);
	}
	// One country's rate alone doesn't make them today's.
	if (!main.length && now) snapshot.date = now.date;
	snapshot.sources = [...sources.values()];

	return { snapshot, stale, missing: stillMissing };
}
