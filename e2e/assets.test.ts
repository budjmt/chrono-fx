import { expect, test, type Page } from '@playwright/test';
import { stubLiveRates, wcag } from './helpers.js';

const PACK = '/data/packs/digital-assets.json';

/** Every request for the prices of digital assets. */
function packRequests(page: Page): string[] {
	const seen: string[] = [];
	page.on('request', (r) => {
		if (r.url().includes(PACK)) seen.push(r.url());
	});
	return seen;
}

test.describe('digital assets (R-148)', () => {
	test.beforeEach(async ({ page }) => stubLiveRates(page));

	test('load their prices only once one is chosen, with the licence shown', async ({ page }) => {
		const requests = packRequests(page);
		await page.goto('/?from=EUR&to=USD&fromYear=2015');
		await expect(page.getByLabel('Amount in US Dollar')).not.toHaveValue('');
		const licence = page.getByText(/^Digital asset prices: Coin Metrics/);
		await expect(licence).toHaveCount(0);
		expect(requests).toEqual([]);

		await page.getByRole('button', { name: /Source currency/ }).click();
		const search = page.getByRole('combobox', { name: 'Search currencies' });
		await search.fill('dogecoin');
		await search.press('Enter');
		await expect(licence).toBeVisible();
		await expect(licence.getByRole('link')).toHaveAttribute('href', /by-nc\/4\.0/);
		await expect(page.getByLabel('Amount in US Dollar')).not.toHaveValue('');
		expect(requests).toHaveLength(1);
	});

	test("show an asset's facts and prices on its page", async ({ page }) => {
		await page.goto('/?from=BTC&to=USD&fromYear=2015');
		await page.getByRole('button', { name: 'Details of Bitcoin' }).click();
		const dialog = page.getByRole('dialog');
		await expect(dialog.locator('dd', { hasText: /^\s*21 million bitcoins/ })).toBeVisible();
		await expect(dialog.getByRole('button', { name: 'View larger: Bitcoin logo' })).toBeVisible();
		await expect(dialog.getByRole('link', { name: 'Bitcoin.svg' })).toHaveCount(1);
		await expect(dialog.getByRole('heading', { name: 'Price in US dollars' })).toBeVisible();
		await expect(dialog.getByRole('row', { name: /^2015 / })).toContainText('$');
		await expect(dialog.getByRole('heading', { name: 'Changeovers' })).toHaveCount(0);
	});

	test('picture a stablecoin in use, and keep its badge for an icon', async ({ page }) => {
		await page.goto('/?from=USDC&to=USD&fromYear=2023');
		await page.getByRole('button', { name: 'Details of USD Coin' }).click();
		const dialog = page.getByRole('dialog');
		await expect(dialog.getByText(/^Shop dealing in USDT and USDC/).first()).toBeVisible();
		await expect(dialog.locator('.sprite-art')).toHaveCount(0);
	});

	test('give a stablecoin its own price on a day', async ({ page }) => {
		await page.goto('/?from=USDC&fromYear=2023-03-11&to=USD&toYear=2023-03-11&amount=100');
		await expect(page.getByLabel('Amount in US Dollar')).toHaveValue('97.06');
	});

	test('say so when a day has no price', async ({ page }) => {
		await page.goto('/?from=BTC&fromYear=2025-06-01&to=EUR&toYear=2025-06-01');
		await expect(page.getByText(/Euro has no exchange rate here for 1 June 2025/)).toBeVisible();
		await expect(page.getByLabel('Amount in Euro')).toHaveValue('');
	});

	test('show on a map where they were allowed, and what was seized (R-176)', async ({ page }) => {
		const requests: string[] = [];
		page.on('request', (r) => {
			if (r.url().includes('/data/packs/asset-map.json')) requests.push(r.url());
		});
		await page.goto('/?from=BTC&to=USD&fromYear=2015');
		await page.getByRole('button', { name: 'Details of Bitcoin' }).click();
		const open = page.getByRole('button', { name: 'Show on the map' });
		await expect(open).toBeVisible();
		expect(requests).toEqual([]);
		await open.click();

		const map = page.getByRole('dialog', { name: /Digital assets by country/ });
		const list = map.getByRole('region', { name: 'The same in words' });
		await expect(map.getByRole('heading', { name: /^Was Bitcoin allowed in/ })).toBeVisible();
		await expect(list.getByRole('heading', { name: /^Banned, even to hold/ })).toBeVisible();
		await expect(list.getByText('Algeria', { exact: true })).toBeVisible();
		expect((await wcag(page).include('dialog:has(#asset-map-title)').analyze()).violations).toEqual(
			[]
		);

		// Before any country's ban on holding.
		await map.getByRole('slider', { name: 'Year on the map' }).fill('2017');
		await expect(map.getByRole('heading', { name: 'Was Bitcoin allowed in 2017?' })).toBeVisible();
		await expect(list.getByRole('heading', { name: /^Banned, even to hold/ })).toHaveCount(0);

		await map.getByRole('button', { name: 'Seized, sold and returned' }).click();
		await map.getByRole('slider', { name: 'Year on the map' }).fill('2020');
		// 194,775 BTC, at 10,000 to a whole symbol: 19, and a half.
		await expect(map.locator('[data-block="CN"] .mark')).toHaveCount(20);
		await expect(list.getByText('194,775 BTC')).toBeVisible();
		await map.getByRole('button', { name: 'Dogecoin', exact: true }).click();
		await expect(map.getByText(/^One whole symbol is about 500,000,000/)).toBeVisible();
		expect((await wcag(page).include('dialog:has(#asset-map-title)').analyze()).violations).toEqual(
			[]
		);

		await page.keyboard.press('Escape');
		await expect(map).toHaveCount(0);
		await expect(page.getByRole('heading', { name: 'Where it was allowed' })).toBeVisible();
		expect(requests).toHaveLength(1);
	});
});
