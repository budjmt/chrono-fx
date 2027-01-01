import { readFileSync } from 'node:fs';
import AxeBuilder from '@axe-core/playwright';
import { expect, type Page } from '@playwright/test';
import type { Catalog, History, RateSnapshot } from '../src/lib/domain/types.js';

export const bundled = JSON.parse(
	readFileSync(new URL('../static/data/rates/latest.json', import.meta.url), 'utf8')
) as RateSnapshot;

/** Every site the page asks for live rates (src/lib/data/rates/providers.ts): no test asks them. */
export const PROVIDERS =
	/api\.frankfurter\.dev|cdn\.jsdelivr\.net|currency-api\.pages\.dev|www\.ratesudan\.com/;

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

/**
 * The page opens in the year of its own rates, and live ones move it to today's: after a new year
 * every slider then gets a year longer, and is drawn again. Wait for it before measuring one.
 */
export async function yearSettled(page: Page) {
	const year = String(new Date().getUTCFullYear());
	for (const slider of await page.locator('.pin input[type="range"]').all())
		await expect(slider).toHaveAttribute('max', year);
}

/** The last year the pound has a yearly exchange rate for: the next isn't out yet. */
export function lastYearly(): number {
	const s = core<History>('history.json').fx.GBP!;
	return s.start + s.values.length - 1;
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

const core = <T>(file: string) =>
	JSON.parse(readFileSync(new URL(`../static/data/core/${file}`, import.meta.url), 'utf8')) as T;

/**
 * A currency of today and a year with uncertain (C) prices, unbroken and no worse since, but no exchange rate.
 * The US dollar, the test's other side, was in use that year.
 * Read from the data, because research keeps filling the gap a fixed example relies on.
 */
export function pricesWithoutRate(): { currency: string; year: number } {
	const { cpi, fx } = core<History>('history.json');
	const { currencies } = core<Catalog>('catalog.json');
	const dollar = currencies.find((c) => c.id === 'USD')!.validFrom!;
	for (const c of currencies) {
		const prices = cpi[c.economy ?? ''];
		const rates = fx[c.id];
		if (c.kind !== 'national' || c.validTo || !prices || !rates) continue;
		// The app rates a year by the weakest prices between it and today, so start after any D or E.
		const rough = prices.segments.filter(([, , , tier]) => tier > 'C').map(([, to]) => to + 1);
		const gap = prices.start + prices.values.findLastIndex((v) => v === null) + 1;
		const first = Math.max(gap, ...rough);
		for (
			let year = Math.max(first, dollar, (c.validFrom ?? first) + 1);
			year < rates.start + rates.values.length;
			year++
		)
			if (
				(rates.values[year - rates.start] ?? null) === null &&
				prices.segments.some(([from, to, , tier]) => from <= year && year <= to && tier === 'C')
			)
				return { currency: c.id, year };
	}
	throw new Error(
		'No currency has C prices and no exchange rate in any year: give this test another case'
	);
}

/**
 * An audit of the whole page by axe's WCAG 2.2 AA rules. In its "legacy" mode, which differs only in
 * leaving out frames from other sites: the app has none, and the other mode takes twice as long.
 */
export const wcag = (page: Page) =>
	new AxeBuilder({ page })
		.setLegacyMode()
		.withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']);
