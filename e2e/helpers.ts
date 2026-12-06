import { readFileSync } from 'node:fs';
import { expect, type Page } from '@playwright/test';
import type { RateSnapshot } from '../src/lib/domain/types.js';

export const bundled = JSON.parse(
	readFileSync(new URL('../static/data/rates/latest.json', import.meta.url), 'utf8')
) as RateSnapshot;

export const PROVIDERS = /api\.frankfurter\.dev|cdn\.jsdelivr\.net|currency-api\.pages\.dev/;

/**
 * Deterministic live rates: Frankfurter answers with the bundled rates, except EUR = 0.5 so
 * the live value is distinguishable; the other providers are unreachable.
 */
export async function stubLiveRates(page: Page, omit: string[] = []) {
	await page.route(PROVIDERS, (route) => {
		if (!route.request().url().includes('frankfurter')) return route.abort();
		const body = Object.entries(bundled.rates)
			.filter(([quote]) => quote !== 'USD' && !omit.includes(quote))
			.map(([quote, r]) => ({
				date: '2026-11-28',
				base: 'USD',
				quote,
				rate: quote === 'EUR' ? 0.5 : r.perUsd
			}));
		return route.fulfill({ json: body });
	});
}

/** U4: the URL changes only when the link is copied. */
export async function copyLink(page: Page) {
	await page.getByRole('button', { name: 'Copy link' }).click();
	await expect(page.getByRole('status').filter({ hasText: /^Link / })).toBeVisible();
}

/** Popups closed: their steps are off the history (lib/stores/layers), before loading a page. */
export async function historySettled(page: Page) {
	await expect(page.locator('html')).not.toHaveAttribute('data-history-busy', 'true');
}
