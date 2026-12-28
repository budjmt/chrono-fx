/**
 * Page-level orchestration around the converter: reading the link, loading history on demand
 * (with retry), fetching live rates, and the notices these produce. Kept out of the page so it
 * can be unit-tested; the page only renders it.
 */
// Sets here are immutable values, replaced wholesale ($state.raw), so they needn't be reactive.
/* eslint-disable svelte/prefer-svelte-reactivity */
import type { CurrencyIndex } from '#lib/data/catalog.js';
import {
	loadAssets as defaultLoadAssets,
	loadHistory as defaultLoadHistory,
	loadHousehold as defaultLoadHousehold,
	loadMonthly as defaultLoadMonthly,
	loadDetails as defaultLoadDetails,
	loadSummary as defaultLoadSummary
} from '#lib/data/loader.js';
import type { LiveRatesResult } from '#lib/data/rates/live.js';
import { readSavedRates, saveRates } from '#lib/data/rates/saved.js';
import { hasTemporal as defaultHasTemporal } from '#lib/domain/period.js';
import type { AssetPack } from '#lib/domain/assets.js';
import type { HouseholdKit } from '#lib/domain/household.js';
import type {
	CurrencyId,
	Details,
	History,
	Monthly,
	RateSnapshot,
	Summary
} from '#lib/domain/types.js';
import { staleRatesNotice, type LinkProblem } from '#lib/format/summary.js';
import { engine } from '#lib/stores/engine-later.svelte.js';
import { ConverterState, DEFAULTS } from './converter.svelte.js';

type Fetch = typeof fetch;
type LoadLiveRates = typeof import('#lib/data/rates/live.js').loadLiveRates;

/** Its script comes after the page's own (N1), which shows the bundled rates meanwhile. */
const defaultLoadLiveRates: LoadLiveRates = async (...args) =>
	(await import('#lib/data/rates/live.js')).loadLiveRates(...args);

export interface SessionDeps {
	fetch: Fetch;
	loadHistory: (fetch: Fetch) => Promise<History>;
	loadMonthly: (fetch: Fetch) => Promise<Monthly>;
	loadAssets: (fetch: Fetch) => Promise<AssetPack>;
	loadHousehold: (fetch: Fetch) => Promise<HouseholdKit>;
	loadSummary: (fetch: Fetch) => Promise<Summary>;
	loadDetails: (fetch: Fetch) => Promise<Details>;
	loadLiveRates: LoadLiveRates;
	hasTemporal: () => boolean;
	/** Whether the browser has a connection, as far as it knows. */
	online: () => boolean;
}

export const HISTORY_ERROR = 'Couldn’t load historical data. Check your connection and try again.';
export const MONTHLY_ERROR = 'Couldn’t load monthly data. Check your connection and try again.';
export const ASSETS_ERROR =
	'Couldn’t load digital asset prices. Check your connection and try again.';
export const HOUSEHOLD_ERROR =
	'Couldn’t load household purchasing power. Check your connection and try again.';
export const SUMMARY_ERROR = 'Couldn’t load data coverage. Check your connection and try again.';
export const DETAILS_ERROR = 'Couldn’t load the article. Check your connection and try again.';

/** A data file loaded once, on first use, and again after a failure. */
class Lazy<T> {
	value = $state.raw<T>();
	error = $state<string>();
	#loading: Promise<void> | undefined;

	constructor(
		readonly load: () => Promise<T>,
		readonly message: string
	) {}

	get(): Promise<void> {
		if (this.value) return Promise.resolve();
		this.error = undefined;
		this.#loading ??= this.load()
			.then((v) => {
				this.value = v;
			})
			.catch(() => {
				this.error = this.message;
			})
			.finally(() => (this.#loading = undefined));
		return this.#loading;
	}
}

export interface StartOptions {
	/** The last conversion (URL params), used when the link names nothing. */
	last?: string;
	/** Where the last live rates are kept between visits (localStorage). */
	store?: Pick<Storage, 'getItem' | 'setItem'>;
}

export class AppSession {
	readonly conv: ConverterState;
	/** The prerendered snapshot: shown first, and the fallback for any rate not fetched live. */
	readonly bundled: RateSnapshot;

	/** The link has been read; the URL may now be kept in sync. */
	ready = $state(false);
	linkProblems = $state.raw<LinkProblem[]>([]);
	noTemporal = $state(false);
	ratesNotice = $state<string>();
	/** Live rates couldn't be fetched for want of a connection (U7). */
	offline = $state(false);
	/** Currencies whose live rate was unavailable, served from the bundled snapshot. */
	staleRates = $state.raw<ReadonlySet<CurrencyId>>(new Set());

	historyError = $state<string>();
	/** The Sources panel asks for the history so it can list lineage citations. */
	wantHistory = $state(false);
	#historyAttempt = $state(0);
	#historyLoading = false;

	readonly #monthly: Lazy<Monthly>;
	/** Prices of digital assets, once one is chosen (R-148). */
	readonly #assets: Lazy<AssetPack>;
	readonly #household: Lazy<HouseholdKit>;
	/** Coverage and lineage per currency, for browsing and the reliability filter. */
	readonly #summary: Lazy<Summary>;
	readonly #details: Lazy<Details>;

	readonly #deps: SessionDeps;

	constructor(index: CurrencyIndex, bundled: RateSnapshot, deps: Partial<SessionDeps> = {}) {
		this.bundled = bundled;
		this.conv = new ConverterState(index, bundled);
		this.#deps = {
			fetch: (...a) => fetch(...a),
			loadHistory: defaultLoadHistory,
			loadMonthly: defaultLoadMonthly,
			loadAssets: defaultLoadAssets,
			loadHousehold: defaultLoadHousehold,
			loadSummary: defaultLoadSummary,
			loadDetails: defaultLoadDetails,
			loadLiveRates: defaultLoadLiveRates,
			hasTemporal: defaultHasTemporal,
			online: () => typeof navigator === 'undefined' || navigator.onLine !== false,
			...deps
		};
		const d = this.#deps;
		this.#monthly = new Lazy(
			() =>
				d.loadMonthly(d.fetch).then((m) => {
					this.conv.monthly = m;
					return m;
				}),
			MONTHLY_ERROR
		);
		this.#assets = new Lazy(
			() =>
				d.loadAssets(d.fetch).then((a) => {
					this.conv.assets = a;
					return a;
				}),
			ASSETS_ERROR
		);
		this.#household = new Lazy(
			() =>
				d.loadHousehold(d.fetch).then((h) => {
					this.conv.household = h;
					return h;
				}),
			HOUSEHOLD_ERROR
		);
		this.#summary = new Lazy(() => d.loadSummary(d.fetch), SUMMARY_ERROR);
		this.#details = new Lazy(() => d.loadDetails(d.fetch), DETAILS_ERROR);
	}

	/** Show the conversion of another link (back and forward). */
	open(params: URLSearchParams): void {
		// A link leaves out what is unset, and `applyLink` leaves alone what isn't named.
		this.conv.text = '';
		this.conv.edited = 'from';
		this.conv.fromYear = undefined;
		this.conv.toYear = undefined;
		this.conv.setMonth('from', undefined);
		this.conv.setMonth('to', undefined);
		this.conv.method = DEFAULTS.method;
		this.conv.fromPlace = undefined;
		this.conv.toPlace = undefined;
		this.linkProblems = this.conv.applyLink(params);
	}

	/** The reader has closed a notice about the link. */
	dismissProblem(p: LinkProblem): void {
		this.linkProblems = this.linkProblems.filter((x) => x !== p);
	}

	/** Notice for the selected currencies that are on the bundled rate. */
	get staleNotice(): string | undefined {
		const stale = [this.conv.from, this.conv.to].filter((c) => this.staleRates.has(c));
		return staleRatesNotice([...new Set(stale)], this.bundled.date);
	}

	/**
	 * Read the link (or, without one, restore the last conversion), then fetch live rates.
	 * Call once, in the browser.
	 */
	async start(params: URLSearchParams, locale: string, opts: StartOptions = {}): Promise<void> {
		this.conv.locale = locale;
		if (params.size === 0 && opts.last) {
			// What was saved may name a currency since dropped from the catalog; just skip it.
			this.conv.applyLink(new URLSearchParams(opts.last));
		} else {
			this.linkProblems = this.conv.applyLink(params);
		}
		// The last visit's live rates, if newer than the page's: shown until today's arrive, so the
		// figures don't change in front of the reader (app.html hides the page until then).
		const saved = readSavedRates(opts.store, this.bundled);
		if (saved) {
			this.conv.snapshot = saved.snapshot;
			this.staleRates = new Set(saved.stale);
		}
		this.ready = true;
		await this.refreshRates(opts.store);
	}

	/** Fetch live rates: at the start, and again once back online after failing. */
	async refreshRates(store?: StartOptions['store']): Promise<void> {
		// D6: live rates straight from the providers; the prerendered snapshot stays as fallback.
		if (!this.#deps.hasTemporal()) {
			// Conversion itself doesn't need Temporal; live rates and date features do.
			this.noTemporal = true;
			return;
		}
		const wanted = new Set(Object.keys(this.bundled.rates));
		// Each provider's as they arrive, so that a slow one holds up only its own.
		const show = (live: LiveRatesResult, main: boolean) => {
			this.conv.snapshot = live.snapshot;
			this.staleRates = new Set(live.stale);
			if (!main) return;
			saveRates(store, live);
			this.ratesNotice = undefined;
			this.offline = false;
		};
		try {
			const live = await this.#deps.loadLiveRates(this.#deps.fetch, {
				wanted,
				fallback: this.bundled,
				shown: { snapshot: this.conv.snapshot ?? this.bundled, stale: this.staleRates },
				onArrival: show
			});
			show(live, true);
		} catch {
			const date = (this.conv.snapshot ?? this.bundled).date;
			this.offline = !this.#deps.online();
			this.ratesNotice = this.offline
				? `Rates from ${date} (offline).`
				: `Couldn’t fetch live rates — showing rates from ${date}.`;
		}
	}

	/**
	 * Load the history once something needs it. Reactive: call from an `$effect`. After a
	 * failure it waits for `retryHistory()` rather than retrying on every change.
	 */
	syncHistory(): void {
		void this.#historyAttempt;
		const needed = this.conv.needsHistory || this.wantHistory;
		if (!needed || this.conv.history || this.historyError || this.#historyLoading) return;
		this.#historyLoading = true;
		// With the code that reads it, at the same time.
		Promise.all([this.#deps.loadHistory(this.#deps.fetch), engine.load()])
			.then(([h]) => {
				this.conv.history = h;
				this.historyError = undefined;
			})
			.catch(() => (this.historyError = HISTORY_ERROR))
			.finally(() => (this.#historyLoading = false));
	}

	/** The code alone, for a digital asset, or a method chosen without a year. Reactive, as above. */
	syncEngine(): void {
		void this.#historyAttempt;
		const alone = this.conv.needsEngine && !this.conv.needsHistory;
		if (!alone || engine.in || this.historyError) return;
		void engine.load().catch(() => (this.historyError = HISTORY_ERROR));
	}

	/** Load the months once a pinned year has them. Reactive, and waits after a failure, as above. */
	syncMonthly(): void {
		if (!this.conv.past?.needsMonthly || this.conv.monthly || this.#monthly.error) return;
		void this.#monthly.get();
	}

	/** Load the digital assets' prices once one is chosen. Reactive, and waits after a failure. */
	syncAssets(): void {
		if (!this.conv.needsAssets || this.conv.assets || this.#assets.error) return;
		void this.#assets.get();
	}

	/** Load the household factors once that comparison is chosen. Reactive, and waits as above. */
	syncHousehold(): void {
		if (this.conv.method !== 'household' || this.conv.household || this.#household.error) return;
		void this.#household.get();
	}
	/** The same for the list of sources, which names theirs. */
	loadHousehold(): Promise<void> {
		return this.#household.get();
	}

	/**
	 * A link's month that isn't on offer: said once the history shows it, and the year stands. The
	 * same for a day, once the months are in.
	 */
	checkLinkMonths(): void {
		if (!this.conv.history || !this.ready || (this.conv.needsAssets && !this.conv.assets)) return;
		for (const side of ['from', 'to'] as const) {
			const [year, month] =
				side === 'from'
					? [this.conv.fromYear, this.conv.fromMonth]
					: [this.conv.toYear, this.conv.toMonth];
			if (!month || year === undefined) continue;
			const pin = this.conv.pin(side);
			const day = side === 'from' ? this.conv.fromDay : this.conv.toDay;
			if (pin?.month) {
				if (!day || pin.day) continue;
				this.conv.setDay(side, undefined);
				this.linkProblems = [...this.linkProblems, { kind: 'no-day', side, year, month, day }];
				continue;
			}
			this.conv.setMonth(side, undefined);
			this.linkProblems = [...this.linkProblems, { kind: 'no-month', side, year, month }];
		}
	}

	/** Coverage and lineage per currency, for browsing and the reliability filter. */
	get summary(): Summary | undefined {
		return this.#summary.value;
	}
	get summaryError(): string | undefined {
		return this.#summary.error;
	}
	loadSummary(): Promise<void> {
		return this.#summary.get();
	}

	/** Wikipedia lead sections, for currency details. */
	get details(): Details | undefined {
		return this.#details.value;
	}
	get detailsError(): string | undefined {
		return this.#details.error;
	}
	loadDetails(): Promise<void> {
		return this.#details.get();
	}

	/** For a digital asset's page: its prices, kept in `conv.assets`. */
	loadAssets(): Promise<void> {
		return this.#assets.get();
	}
	get assetsError(): string | undefined {
		return this.#assets.error;
	}

	retryHistory(): void {
		this.historyError = undefined;
		this.#historyAttempt++;
		if (this.#monthly.error) void this.#monthly.get();
		if (this.#assets.error) void this.#assets.get();
		if (this.#household.error) void this.#household.get();
	}

	/** Why the conversion's data isn't in: only while it is waiting for it. */
	get blockingError(): string | undefined {
		const r = this.conv.result;
		if (r.ok || r.reason !== 'history-loading') return undefined;
		return (
			(this.conv.needsAssets ? this.#assets.error : undefined) ??
			(this.conv.byHousehold ? this.#household.error : undefined) ??
			this.historyError ??
			this.#monthly.error
		);
	}

	get monthlyError(): string | undefined {
		return this.#monthly.error;
	}
}
