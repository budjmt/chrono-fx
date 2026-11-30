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

	it('falls back to the bundled rates with a notice when providers fail', async () => {
		const s = new AppSession(index, snapshot, {
			hasTemporal: () => true,
			loadLiveRates: () => Promise.reject(new Error('offline'))
		});
		await s.start(new URLSearchParams(), 'en-US');
		expect(s.ratesNotice).toContain(snapshot.date);
		expect(s.conv.snapshot).toBe(snapshot);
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
