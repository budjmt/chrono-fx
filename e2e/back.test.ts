import { expect, test, type Page } from '@playwright/test';
import { stubLiveRates } from './helpers.js';

test.beforeEach(async ({ page }) => stubLiveRates(page));

const URL = '/?from=USD&to=EUR&amount=100';

async function ready(page: Page) {
	await page.goto(URL);
	await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
}

/** As the browser's Back button, or a phone's back gesture. */
const back = (page: Page) => page.evaluate(() => history.back());

test('Back closes the currency list, and the address stays', async ({ page }) => {
	await ready(page);
	const address = page.url();
	await page.getByRole('button', { name: /Source currency/ }).click();
	const search = page.getByRole('combobox', { name: 'Search currencies' });
	await expect(search).toBeVisible();
	await back(page);
	await expect(search).toBeHidden();
	expect(page.url()).toBe(address);
	// Still the converter, as it was.
	await expect(page.getByRole('button', { name: /Source currency/ })).toBeVisible();
	await expect(page.locator('.summary')).toContainText('USD');
});

test('a list closed by itself leaves nothing for Back to undo', async ({ page }) => {
	await ready(page);
	await page.getByRole('button', { name: /Source currency/ }).click();
	await expect(page.getByRole('combobox', { name: 'Search currencies' })).toBeVisible();
	await page.keyboard.press('Escape');
	await page.getByRole('button', { name: 'Browse currencies' }).click();
	const dialog = page.getByRole('dialog', { name: 'Browse currencies' });
	await expect(dialog).toBeVisible();
	// The one Back closes the dialog: the list's step was taken off when it closed.
	await back(page);
	await expect(dialog).toBeHidden();
	await expect(page.getByRole('combobox', { name: 'Search currencies' })).toBeHidden();
});

test('Back goes through the currencies viewed, then the grid, then closes', async ({ page }) => {
	await ready(page);
	const address = page.url();
	await page.getByRole('button', { name: 'Browse currencies' }).click();
	const dialog = page.getByRole('dialog', { name: 'Browse currencies' });
	await dialog.getByRole('searchbox').fill('DEM');
	await dialog.getByRole('button', { name: 'Details of Deutsche Mark' }).click();
	const mark = dialog.getByRole('heading', { name: 'Deutsche Mark', level: 3 });
	await expect(mark).toBeVisible();
	await dialog.getByRole('button', { name: 'Euro (EUR, since 1999)' }).click();
	const euro = dialog.getByRole('heading', { name: 'Euro', level: 3 });
	await expect(euro).toBeVisible();
	// Its own button back, named for where it goes.
	await expect(dialog.getByRole('button', { name: 'Back to Deutsche Mark' })).toBeVisible();

	await back(page);
	await expect(mark).toBeVisible();
	await expect(dialog.getByRole('button', { name: /^Back to/ })).toHaveCount(0);
	await back(page);
	await expect(dialog.getByRole('button', { name: 'Details of Deutsche Mark' })).toBeVisible();
	await back(page);
	await expect(dialog).toBeHidden();
	expect(page.url()).toBe(address);
});

test('the details’ own Back button goes to the currency before', async ({ page }) => {
	await ready(page);
	await page.getByRole('button', { name: 'Browse currencies' }).click();
	const dialog = page.getByRole('dialog', { name: 'Browse currencies' });
	await dialog.getByRole('searchbox').fill('DEM');
	await dialog.getByRole('button', { name: 'Details of Deutsche Mark' }).click();
	await dialog.getByRole('button', { name: 'Euro (EUR, since 1999)' }).click();
	await dialog.getByRole('button', { name: 'Back to Deutsche Mark' }).click();
	await expect(dialog.getByRole('heading', { name: 'Deutsche Mark', level: 3 })).toBeFocused();
	// Then the browser's Back: the grid, not the Euro again.
	await back(page);
	await expect(dialog.getByRole('button', { name: 'Details of Deutsche Mark' })).toBeVisible();
	await back(page);
	await expect(dialog).toBeHidden();
});
