import { expect, test, type Page } from '@playwright/test';
import { stubLiveRates } from './helpers.js';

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
});
