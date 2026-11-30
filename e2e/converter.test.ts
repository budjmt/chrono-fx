import { readFileSync } from 'node:fs';
import { expect, test, type Page } from '@playwright/test';
import type { RateSnapshot } from '../src/lib/domain/types.js';

const bundled = JSON.parse(
	readFileSync(new URL('../static/data/rates/latest.json', import.meta.url), 'utf8')
) as RateSnapshot;

const PROVIDERS = /api\.frankfurter\.dev|cdn\.jsdelivr\.net|currency-api\.pages\.dev/;

/**
 * Deterministic live rates: Frankfurter answers with the bundled rates, except EUR = 0.5 so
 * the live value is distinguishable; the other providers are unreachable.
 */
async function stubLiveRates(page: Page, omit: string[] = []) {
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

test.describe('converter (M1)', () => {
	test.beforeEach(async ({ page }) => stubLiveRates(page));

	test('shows a default conversion', async ({ page }) => {
		await page.goto('/');
		await expect(page.getByRole('heading', { level: 1 })).toHaveText('Temporal Currency Converter');
		await expect(page.getByLabel('Amount in US Dollar')).toHaveValue('100');
		await expect(page.getByLabel('Amount in Euro')).not.toHaveValue('');
		await expect(page.getByText(/^Rates: /)).toBeVisible();
	});

	test('picks a currency by search and updates the URL', async ({ page }) => {
		await page.goto('/');
		await page.getByRole('button', { name: /Target currency/ }).click();
		const search = page.getByRole('combobox', { name: 'Search currencies' });
		await search.fill('yen');
		await search.press('Enter');
		await expect(page.getByRole('button', { name: /Target currency/ })).toContainText('JPY');
		await expect(page).toHaveURL(/to=JPY/);
	});

	test('supports editing the target amount and swapping', async ({ page }) => {
		await page.goto('/?from=GBP&to=USD&amount=10');
		// The prerendered page is USD→EUR until hydration applies the URL; wait for it.
		await expect(page.getByRole('button', { name: /Source currency/ })).toContainText('GBP');
		const target = page.getByLabel('Amount in US Dollar');
		await target.fill('50');
		await expect(page).toHaveURL(/toAmount=50/);
		const source = page.getByLabel('Amount in British Pound');
		await expect(source).not.toHaveValue('10');

		await page.getByRole('button', { name: 'Swap source and target' }).click();
		await expect(page.getByLabel('Amount in US Dollar')).toHaveValue('50');
		await expect(page).toHaveURL(/from=USD&to=GBP&amount=50/);
	});

	test('restores state from the URL', async ({ page }) => {
		await page.goto('/?from=EUR&to=CHF&amount=250');
		await expect(page.getByRole('button', { name: /Source currency/ })).toContainText('EUR');
		await expect(page.getByLabel('Amount in Euro')).toHaveValue('250');
	});

	test('explains the calculation', async ({ page }) => {
		await page.goto('/?from=EUR&to=GBP&amount=1');
		await page.locator('.explanation summary').click();
		await expect(page.getByText(/cross rate via USD/)).toBeVisible();
	});

	test('uses live rates once they arrive', async ({ page }) => {
		await page.goto('/');
		await expect(page.getByLabel('Amount in Euro')).toHaveValue('50.00');
		await expect(page.getByText(/^Rates: Frankfurter/)).toBeVisible();
	});

	test('flags a selected currency whose live rate is missing', async ({ page }) => {
		await page.unrouteAll();
		await stubLiveRates(page, ['GBP']);
		await page.goto('/?from=GBP&to=EUR');
		await expect(page.getByText(/Live rate unavailable for GBP/)).toBeVisible();
	});

	test('falls back to the bundled snapshot with a notice when providers are unreachable', async ({
		page
	}) => {
		await page.unrouteAll();
		await page.route(PROVIDERS, (route) => route.abort());
		await page.goto('/');
		await expect(page.getByText(/Couldn[’']t fetch live rates/)).toBeVisible();
		await expect(page.getByLabel('Amount in Euro')).not.toHaveValue('');
	});
});

test.describe('time dimension (M2)', () => {
	test.beforeEach(async ({ page }) => stubLiveRates(page));

	test('restores a pinned conversion and explains it step by step', async ({ page }) => {
		await page.goto('/?from=DEM&fromYear=1975&to=USD&toYear=2020&amount=100');
		await expect(page.locator('.summary')).toContainText('DEM (1975)');
		await expect(page.locator('.summary')).toContainText('USD (2020)');
		await page.locator('.explanation summary').click();
		const steps = page.locator('.explanation li');
		await expect(steps.nth(0)).toContainText('Germany consumer prices');
		await expect(steps.nth(1)).toContainText('1 EUR = 1.95583 DEM');
		await expect(
			steps.nth(1).getByRole('link', { name: 'European Central Bank, n.d.' })
		).toBeVisible();
		await expect(page.locator('.explanation .references')).toContainText('Euro conversion rates');
	});

	test('pins a year and keeps it in the URL', async ({ page }) => {
		await page.goto('/?from=USD&to=EUR&amount=100');
		await page.getByRole('button', { name: 'Pin a year for the source amount' }).click();
		await expect(page).toHaveURL(/fromYear=1990/);
		const year = page.getByRole('textbox', { name: 'Year for the source amount' });
		await year.fill('1970');
		await expect(page).toHaveURL(/fromYear=1970/);
		await expect(page.locator('.summary')).toContainText('USD (1970)');
		await page.getByRole('button', { name: /Unpin the source year/ }).click();
		await expect(page).not.toHaveURL(/fromYear/);
	});

	test('sets the slider from a URL year below its default range', async ({ page }) => {
		await page.goto('/?from=GBP&fromYear=1850&to=USD&amount=1');
		await expect(page.locator('#from-pin-range')).toContainText('1850');
		await expect(page.getByRole('slider', { name: 'Year for the source amount' })).toHaveValue(
			'1850'
		);
	});

	test('switches calculation method (F9)', async ({ page }) => {
		await page.goto('/?from=USD&fromYear=1990&to=JPY&toYear=2020&amount=100');
		const before = await page.locator('.summary strong').innerText();
		await expect(page.getByText(/The other method gives/)).toBeVisible();
		await page.getByRole('radio', { name: 'Convert, then inflate' }).check();
		await expect(page).toHaveURL(/method=cti/);
		await expect(page.locator('.summary strong')).not.toHaveText(before);
	});

	test('lists currencies in use in the pinned year, with an option to show all (S3)', async ({
		page
	}) => {
		await page.goto('/?from=USD&to=EUR&toYear=1985&amount=100');
		await page.getByRole('button', { name: /Target currency/ }).click();
		const search = page.getByRole('combobox', { name: 'Search currencies' });
		await search.fill('deutsche');
		await expect(page.getByRole('option', { name: /Deutsche Mark/ })).toBeVisible();
		await search.fill('croatian kuna');
		await expect(page.getByText(/No currencies match/)).toBeVisible();
		// Clicking the label text must toggle the checkbox, not close the panel.
		await page.locator('.scope label').click();
		await expect(page.getByLabel('Show all')).toBeChecked();
		await expect(page.getByRole('option', { name: /Croatian Kuna/ })).toBeVisible();
	});

	test('describes each year by what the conversion actually needs (U2)', async ({ page }) => {
		// 1886 has Swiss prices but no franc exchange rate: fine when converting to today...
		await page.goto('/?from=CHF&fromYear=1886&to=USD&amount=100');
		await expect(page.locator('#from-pin-range')).toContainText('Uncertain data for 1886');
		await expect(page.locator('.summary')).toContainText('USD (today)');
		// ...but not when the other side is also pinned to 1886, which needs that rate.
		await page.goto('/?from=CHF&fromYear=1886&to=USD&toYear=1886&amount=100');
		await expect(page.locator('#from-pin-range')).toContainText('No data for 1886');
		await expect(page.locator('.result')).toContainText(/No 1886 exchange rate/);
	});

	test('keeps references when both sides are pinned', async ({ page }) => {
		await page.goto('/?from=DEM&fromYear=1975&to=USD&toYear=2020&amount=100');
		await page.locator('.explanation summary').click();
		await expect(page.locator('.explanation .references li').first()).toBeVisible();
		for (const a of await page.locator('.explanation .references a').all())
			expect((await a.innerText()).trim()).not.toBe('');
	});

	test('lists and searches all sources with context', async ({ page }) => {
		await page.goto('/');
		await page.locator('.sources summary').click();
		await expect(page.locator('.sources h3', { hasText: 'Currency changes' })).toBeVisible();
		const search = page.getByRole('searchbox', { name: 'Search sources' });
		await search.fill('Ghanaian cedi');
		// Wikipedia citations sit under one Wikipedia heading, each with its own link.
		const wiki = page.locator('#source-lineage-source-wikipedia');
		await expect(wiki.locator('.cite')).toContainText('Wikipedia');
		await expect(wiki.locator('.usage a', { hasText: 'Ghanaian cedi' })).toHaveAttribute(
			'href',
			/wikipedia\.org\/wiki\/Ghanaian_cedi/
		);
		await expect(wiki.locator('.usages > li')).toHaveCount(1);
		await search.fill('price index founding');
		await expect(page.locator('.sources .context', { hasText: 'founding members' })).toBeVisible();
		// Sources carry their confidence level.
		await search.fill('Frankfurter');
		await expect(
			page.locator('.sources .cite', { hasText: 'Frankfurter' }).locator('.tier')
		).toContainText('A');
		await search.fill('zzzz-no-match');
		await expect(page.getByText(/No sources match/)).toBeVisible();
	});

	test('explains the reliability levels and where they apply', async ({ page }) => {
		await page.goto('/');
		await page.locator('#reliability summary').click();
		for (const label of ['Official', 'Secondary', 'Uncertain', 'Rough'])
			await expect(page.locator('#reliability')).toContainText(label);
		await expect(page.locator('#reliability')).toContainText('synthetic euro-area price index');
	});

	test('links the synthetic euro-area index to its description', async ({ page }) => {
		await page.goto('/?from=EUR&fromYear=1985&to=EUR&amount=100');
		await page.locator('.explanation summary').click();
		await page.locator('.explanation .references a[href="#source-ea-synthetic"]').first().click();
		await expect(page.locator('#source-ea-synthetic')).toBeVisible();
		await expect(page.locator('#source-ea-synthetic')).toContainText('GDP-weighted average');
	});

	test('explains deferred and unavailable conversions', async ({ page }) => {
		await page.goto('/?from=ZWL&fromYear=2010&to=USD&amount=100');
		await expect(page.locator('.result')).toContainText(/high-inflation work planned for M6/);
		await page.goto('/?from=EUR&fromYear=1970&to=USD&amount=100');
		await expect(page.locator('.result')).toContainText(/wasn’t in use in 1970/);
	});
});

test.describe('review fixes', () => {
	test('a shared link keeps its amount across locales', async ({ browser }) => {
		const de = await browser.newContext({ locale: 'de-DE' });
		const p = await de.newPage();
		await p.goto('/?from=EUR&to=USD');
		await p.getByLabel('Amount in Euro').fill('1.000');
		await expect(p).toHaveURL(/amount=1000(&|$)/);
		const url = p.url();
		await de.close();

		const en = await browser.newContext({ locale: 'en-US' });
		const q = await en.newPage();
		await q.goto(url);
		await expect(q.getByLabel('Amount in Euro')).toHaveValue('1,000');
		await en.close();
	});

	test('says when a link names an unknown currency', async ({ page }) => {
		await page.goto('/?from=ZZZ&to=EUR&amount=5');
		await expect(page.getByText(/currency “ZZZ” isn’t in this converter/)).toBeVisible();
	});

	test('resolves a pre-ISO code as shown, and finds it in search', async ({ page }) => {
		await page.goto('/?from=RM&fromYear=1930&to=USD&amount=100');
		await expect(page.getByRole('button', { name: /Source currency/ })).toContainText('RM');
		await page.getByRole('button', { name: /Target currency/ }).click();
		await page.getByRole('combobox', { name: 'Search currencies' }).fill('AUP');
		await expect(page.getByRole('option').first()).toContainText('Australian pound');
	});

	test('shows no "NaN%" for a zero amount, and tiny values are not zero', async ({ page }) => {
		await page.goto('/?from=USD&fromYear=1990&to=EUR&amount=0');
		await expect(page.locator('.summary')).toBeVisible();
		await expect(page.locator('main')).not.toContainText('NaN');
		await page.goto('/?from=ARL&fromYear=2017&to=USD&amount=100');
		await expect(page.locator('.summary')).toContainText('E-');
	});
});
