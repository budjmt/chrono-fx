/**
 * Page-level orchestration around the converter: reading the link, loading history on demand
 * (with retry), fetching live rates, and the notices these produce. Kept out of the page so it
 * can be unit-tested; the page only renders it.
 */
// Sets here are immutable values, replaced wholesale ($state.raw), so they needn't be reactive.
/* eslint-disable svelte/prefer-svelte-reactivity */
import type { CurrencyIndex } from '#lib/data/catalog.js';
import { loadHistory as defaultLoadHistory } from '#lib/data/loader.js';
import { loadLiveRates as defaultLoadLiveRates } from '#lib/data/rates/live.js';
import { hasTemporal as defaultHasTemporal } from '#lib/domain/period.js';
import type { CurrencyId, History, RateSnapshot } from '#lib/domain/types.js';
import { staleRatesNotice, type LinkProblem } from '#lib/format/summary.js';
import { ConverterState } from './converter.svelte.js';

type Fetch = typeof fetch;

export interface SessionDeps {
	fetch: Fetch;
	loadHistory: (fetch: Fetch) => Promise<History>;
	loadLiveRates: typeof defaultLoadLiveRates;
	hasTemporal: () => boolean;
}

export const HISTORY_ERROR = 'Couldn’t load historical data. Check your connection and try again.';

export class AppSession {
	readonly conv: ConverterState;
	/** The prerendered snapshot: shown first, and the fallback for any rate not fetched live. */
	readonly bundled: RateSnapshot;

	/** The link has been read; the URL may now be kept in sync. */
	ready = $state(false);
	linkProblems = $state.raw<LinkProblem[]>([]);
	noTemporal = $state(false);
	ratesNotice = $state<string>();
	/** Currencies whose live rate was unavailable, served from the bundled snapshot. */
	staleRates = $state.raw<ReadonlySet<CurrencyId>>(new Set());

	historyError = $state<string>();
	/** The Sources panel asks for the history so it can list lineage citations. */
	wantHistory = $state(false);
	#historyAttempt = $state(0);
	#historyLoading = false;

	readonly #deps: SessionDeps;

	constructor(index: CurrencyIndex, bundled: RateSnapshot, deps: Partial<SessionDeps> = {}) {
		this.bundled = bundled;
		this.conv = new ConverterState(index, bundled);
		this.#deps = {
			fetch: (...a) => fetch(...a),
			loadHistory: defaultLoadHistory,
			loadLiveRates: defaultLoadLiveRates,
			hasTemporal: defaultHasTemporal,
			...deps
		};
	}

	/** Notice for the selected currencies that are on the bundled rate. */
	get staleNotice(): string | undefined {
		const stale = [this.conv.from, this.conv.to].filter((c) => this.staleRates.has(c));
		return staleRatesNotice([...new Set(stale)], this.bundled.date);
	}

	/** Read the link, then fetch live rates. Call once, in the browser. */
	async start(params: Pick<URLSearchParams, 'get'>, locale: string): Promise<void> {
		this.conv.locale = locale;
		this.linkProblems = this.conv.applyLink(params);
		this.ready = true;

		// D6: live rates straight from the providers; the prerendered snapshot stays as fallback.
		if (!this.#deps.hasTemporal()) {
			// Conversion itself doesn't need Temporal; live rates and date features do.
			this.noTemporal = true;
			return;
		}
		const wanted = new Set(Object.keys(this.bundled.rates));
		try {
			const live = await this.#deps.loadLiveRates(this.#deps.fetch, {
				wanted,
				fallback: this.bundled
			});
			this.conv.snapshot = live.snapshot;
			this.staleRates = new Set(live.stale);
		} catch {
			this.ratesNotice = `Couldn’t fetch live rates — showing rates from ${this.bundled.date}.`;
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
		this.#deps
			.loadHistory(this.#deps.fetch)
			.then((h) => {
				this.conv.history = h;
				this.historyError = undefined;
			})
			.catch(() => (this.historyError = HISTORY_ERROR))
			.finally(() => (this.#historyLoading = false));
	}

	retryHistory(): void {
		this.historyError = undefined;
		this.#historyAttempt++;
	}

	/** The history error matters only while the conversion is waiting for history. */
	get historyBlocking(): boolean {
		const r = this.conv.result;
		return !!this.historyError && !r.ok && r.reason === 'history-loading';
	}
}
