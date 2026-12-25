import { describe, expect, it, vi } from 'vitest';
import { CurrencyIndex } from '#lib/data/catalog.js';
import type { Currency, History } from '#lib/domain/types.js';
import { currencies, history, snapshot } from '#lib/test/fixtures.js';
import { AppSession, HISTORY_ERROR } from './session.svelte.js';

const usd: Currency = {
	id: 'USD',
	iso: 'USD',
	name: 'US Dollar',
	aliases: [],
	minorUnits: 2,
	issuers: ['US'],
	region: 'americas',
	kind: 'national'
};
const index = new CurrencyIndex([...currencies.filter((c) => c.id !== 'USD'), usd]);
const flush = () => new Promise((r) => setTimeout(r, 0));

describe('AppSession', () => {
	it('reports link problems and keeps the defaults', async () => {
		const s = new AppSession(index, snapshot, { hasTemporal: () => false });
		await s.start(new URLSearchParams('from=ZZZ&amount=abc'), 'en-US');
		expect(s.linkProblems.map((p) => p.kind)).toEqual(['invalid-amount', 'unknown-currency']);
		expect(s.noTemporal).toBe(true);
	});

	it('restores the last conversion only without a link', async () => {
		const s = new AppSession(index, snapshot, { hasTemporal: () => false });
		await s.start(new URLSearchParams(), 'en-US', {
			last: 'from=DEM&to=USD&amount=5&method=cti'
		});
		expect([s.conv.from, s.conv.text, s.conv.method]).toEqual(['DEM', '5', 'cti']);

		const t = new AppSession(index, snapshot, { hasTemporal: () => false });
		await t.start(new URLSearchParams('from=USD&to=DEM&method=itc'), 'en-US', {
			last: 'from=ZZZ'
		});
		expect([t.conv.from, t.conv.method]).toEqual(['USD', 'itc']);
		expect(t.linkProblems).toEqual([]);
	});

	it('uses the default method when a link names none', async () => {
		const s = new AppSession(index, snapshot, { hasTemporal: () => false });
		await s.start(new URLSearchParams('from=DEM&to=USD'), 'en-US');
		expect(s.conv.method).toBe('accurate');
		// Back and forward: the previous conversion's method doesn't carry over.
		s.open(new URLSearchParams('from=DEM&to=USD&method=cti'));
		expect(s.conv.method).toBe('cti');
		s.open(new URLSearchParams('from=DEM&to=USD'));
		expect(s.conv.method).toBe('accurate');
	});

	it('loads the summary once, and again after a failure', async () => {
		let calls = 0;
		const s = new AppSession(index, snapshot, {
			hasTemporal: () => false,
			loadSummary: () =>
				++calls === 1
					? Promise.reject(new Error('offline'))
					: Promise.resolve({ version: 'v', generatedAt: '', currencies: {} })
		});
		await s.loadSummary();
		expect(s.summaryError).toBeDefined();
		await Promise.all([s.loadSummary(), s.loadSummary()]);
		expect([calls, s.summary?.version, s.summaryError]).toEqual([2, 'v', undefined]);
		await s.loadSummary();
		expect(calls).toBe(2);
	});

	it('shows the last visit’s live rates until today’s arrive, and keeps those', async () => {
		const m = new Map<string, string>();
		const store = {
			getItem: (k: string) => m.get(k) ?? null,
			setItem: (k: string, v: string) => void m.set(k, v)
		};
		const day = (date: string, eur: number) => ({
			...snapshot,
			date,
			rates: {
				...snapshot.rates,
				EUR: { perUsd: eur, date, source: 'frankfurter', tier: 'A' as const }
			}
		});
		const first = new AppSession(index, snapshot, {
			hasTemporal: () => true,
			loadLiveRates: () =>
				Promise.resolve({ snapshot: day('2026-12-01', 0.93), stale: [], missing: [] })
		});
		await first.start(new URLSearchParams(), 'en-US', { store });

		let seenAtStart: number | undefined;
		const next = new AppSession(index, snapshot, {
			hasTemporal: () => true,
			loadLiveRates: () => {
				seenAtStart = next.conv.snapshot?.rates.EUR?.perUsd;
				return Promise.reject(new Error('offline'));
			}
		});
		await next.start(new URLSearchParams(), 'en-US', { store });
		expect(seenAtStart).toBe(0.93);
		expect(next.conv.snapshot?.rates.EUR?.perUsd).toBe(0.93);
		expect(next.ratesNotice).toContain('2026-12-01');
	});

	it('falls back to the bundled rates with a notice when providers fail', async () => {
		const s = new AppSession(index, snapshot, {
			hasTemporal: () => true,
			loadLiveRates: () => Promise.reject(new Error('offline'))
		});
		await s.start(new URLSearchParams(), 'en-US');
		expect(s.ratesNotice).toContain(snapshot.date);
		expect(s.conv.snapshot).toBe(snapshot);
	});

	it('shows live rates as they arrive, before the last provider answers', async () => {
		let arrive!: (main: boolean, eur: number) => void;
		let fail!: () => void;
		const s = new AppSession(index, snapshot, {
			hasTemporal: () => true,
			online: () => false,
			loadLiveRates: (_, { onArrival }) =>
				new Promise((_, reject) => {
					fail = () => reject(new Error('offline'));
					arrive = (main, perUsd) =>
						onArrival!(
							{
								snapshot: {
									...snapshot,
									rates: {
										...snapshot.rates,
										EUR: { perUsd, date: '2026-12-01', source: 'frankfurter', tier: 'A' }
									}
								},
								stale: ['GBP'],
								missing: []
							},
							main
						);
				})
		});
		const started = s.start(new URLSearchParams(), 'en-US');
		await flush();
		fail();
		await started;
		expect(s.offline).toBe(true);
		// One country's rate is shown, but the rest are still not live.
		arrive(false, 0.5);
		expect(s.conv.snapshot?.rates.EUR?.perUsd).toBe(0.5);
		expect(s.offline).toBe(true);
		expect(s.ratesNotice).toBeDefined();
		void s.refreshRates();
		await flush();
		arrive(true, 0.6);
		expect(s.conv.snapshot?.rates.EUR?.perUsd).toBe(0.6);
		expect([...s.staleRates]).toEqual(['GBP']);
		expect([s.offline, s.ratesNotice]).toEqual([false, undefined]);
	});

	it('clears a history error once a retry succeeds', async () => {
		const loadHistory = vi
			.fn<() => Promise<History>>()
			.mockRejectedValueOnce(new Error('offline'))
			.mockResolvedValueOnce(history);
		const s = new AppSession(index, snapshot, { loadHistory });
		s.conv.setYear('from', 1990);

		s.syncHistory();
		await flush();
		expect(s.historyError).toBe(HISTORY_ERROR);
		s.syncHistory(); // no retry loop while the error stands
		expect(loadHistory).toHaveBeenCalledTimes(1);

		s.retryHistory();
		s.syncHistory();
		await flush();
		expect(s.historyError).toBeUndefined();
		expect(s.conv.history).toBe(history);
	});
});
