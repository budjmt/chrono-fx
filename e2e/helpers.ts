import { readFileSync } from 'node:fs';
import AxeBuilder from '@axe-core/playwright';
import { expect, type Page } from '@playwright/test';
import { convert } from '../src/lib/domain/convert.js';
import { Lineage } from '../src/lib/domain/lineage.js';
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
 * A currency and a year inside its use with prices, unbroken since, but no exchange rate; and what the
 * app calls its data. The US dollar, the test's other side, was in use that year.
 * Read from the data, because research keeps filling the gap a fixed example relies on: uncertain
 * (C) prices if there are any such, otherwise rough (D) or secondary ones (B). The app's own converter
 * says whether the rate is missing: some are worked out from a coin's metal, outside the yearly table.
 */
export function pricesWithoutRate(): { currency: string; year: number; label: string } {
	const history = core<History>('history.json');
	const { currencies } = core<Catalog>('catalog.json');
	const byId = new Map(currencies.map((c) => [c.id, c]));
	// Both years are given below, so today's rates don't matter.
	const snapshot: RateSnapshot = {
		date: '2026-01-01',
		generatedAt: '',
		base: 'USD',
		rates: {},
		sources: []
	};
	const ctx = { snapshot, history, lineage: new Lineage(history.lineage, (id) => byId.get(id)) };
	const toDollars = (currency: string, year: number, toYear: number, method: 'itc' | 'cti') =>
		convert(
			{
				amount: 100,
				from: { currency, pin: { year } },
				to: { currency: 'USD', pin: { year: toYear } },
				method
			},
			ctx
		);
	const dollar = byId.get('USD')!.validFrom!;
	for (const [wanted, label] of [
		['C', 'Uncertain'],
		['D', 'Rough'],
		['B', 'Secondary']
	] as const)
		for (const c of currencies) {
			const prices = history.cpi[c.economy ?? ''];
			if (c.kind !== 'national' || !prices) continue;
			const first = prices.start + prices.values.findLastIndex((v) => v === null) + 1;
			// Its last year too: the pengő's 1946 has prices but no rate for the year.
			const last = Math.min(c.validTo ?? Infinity, prices.start + prices.values.length - 1);
			for (let year = Math.max(first, dollar, (c.validFrom ?? first) + 1); year <= last; year++) {
				// The app rates a year by the weakest prices from it to today. Years only passed over may
				// have a rating of their own for that (domain/inflation.ts).
				const since = prices.segments
					.filter(([, to]) => to >= year)
					.map(([from, , , tier, , inside]) => (from > year && inside ? inside[0] : tier));
				if (since.toSorted().at(-1) !== wanted) continue;
				const then = toDollars(c.id, year, year, 'cti');
				if (then.ok || then.reason !== 'no-history-rate') continue;
				if (toDollars(c.id, year, 2020, 'itc').ok) return { currency: c.id, year, label };
			}
		}
	throw new Error(
		'No currency has B, C or D prices and no exchange rate in any year: give this test another case'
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
