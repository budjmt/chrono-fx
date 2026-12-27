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
	await dialog.getByRole('button', { name: 'Euro (EUR, 1999)' }).click();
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

test('Back goes from details to the map they were opened from, then closes it', async ({
	page
}) => {
	test.slow();
	await ready(page);
	const address = page.url();
	await page.getByRole('button', { name: 'Map of currencies' }).click();
	const map = page.getByRole('dialog', { name: /on the map/ });
	await map.getByRole('application').waitFor();
	const year = map.getByRole('textbox', { name: 'Year' });
	await year.fill('1955');
	await year.press('Enter');
	const details = map.getByRole('button', { name: 'Details of Tibetan srang' });
	const srang = page.getByRole('heading', { name: 'Tibetan srang', level: 3 });

	await details.click();
	await expect(srang).toBeVisible();
	await back(page);
	await expect(srang).toBeHidden();
	await expect(details).toBeVisible();
	await expect(year).toHaveValue('1955');

	// Closed by its own button, or by asking for the map: it is there too, and Back closes it.
	await details.click();
	await page
		.getByRole('dialog', { name: /Browse/ })
		.getByRole('button', { name: 'Close' })
		.click();
	await expect(srang).toBeHidden();
	await details.click();
	await page.getByRole('button', { name: 'Show on the map' }).first().click();
	await expect(srang).toBeHidden();
	await expect(map.getByRole('button', { name: 'All currencies' })).toBeVisible();
	await back(page);
	await expect(map).toBeHidden();
	expect(page.url()).toBe(address);
});

test('Back goes from the map to the details it was opened from', async ({ page }) => {
	test.slow();
	await ready(page);
	await page.getByRole('button', { name: 'Browse currencies' }).click();
	const browser = page.getByRole('dialog', { name: 'Browse currencies' }).first();
	await browser.getByRole('searchbox').fill('DEM');
	await browser.getByRole('button', { name: 'Details of Deutsche Mark' }).click();
	await browser.getByRole('button', { name: 'Show on the map' }).first().click();
	const map = page.getByRole('dialog', { name: /on the map/ });
	await map.getByRole('button', { name: 'All currencies' }).click();
	const mark = page.getByRole('heading', { name: 'Deutsche Mark', level: 3 });
	const other = map.getByRole('button', { name: /^Details of / }).first();
	const name = (await other.getAttribute('aria-label'))!.replace('Details of ', '');
	await other.click();
	const heading = page.getByRole('heading', { name, level: 3, exact: true });
	await expect(heading).toBeVisible();
	await back(page);
	await expect(heading).toBeHidden();
	await expect(other).toBeVisible();
	await back(page);
	await expect(map).toBeHidden();
	await expect(mark).toBeVisible();
	await back(page);
	await expect(browser.getByRole('button', { name: 'Details of Deutsche Mark' })).toBeVisible();
	await back(page);
	await expect(browser).toBeHidden();
});

test('a currency chosen from the map’s details closes them all', async ({ page }) => {
	test.slow();
	await ready(page);
	await page.getByRole('button', { name: 'Map of currencies' }).click();
	const map = page.getByRole('dialog', { name: /on the map/ });
	await map.getByRole('button', { name: 'Details of Australian Dollar' }).click();
	await page.getByRole('button', { name: /^Use .* as source/ }).click();
	await expect(map).toBeHidden();
	await expect(page.locator('html')).not.toHaveAttribute('data-history-busy');
	await expect
		.poll(() => page.evaluate(() => history.state?.['sveltekit:states']?.layers ?? []))
		.toEqual([]);
	await expect(page.locator('.summary')).toContainText('AUD');
});

test('the details’ own Back button goes to the currency before', async ({ page }) => {
	await ready(page);
	await page.getByRole('button', { name: 'Browse currencies' }).click();
	const dialog = page.getByRole('dialog', { name: 'Browse currencies' });
	await dialog.getByRole('searchbox').fill('DEM');
	await dialog.getByRole('button', { name: 'Details of Deutsche Mark' }).click();
	await dialog.getByRole('button', { name: 'Euro (EUR, 1999)' }).click();
	await dialog.getByRole('button', { name: 'Back to Deutsche Mark' }).click();
	await expect(dialog.getByRole('heading', { name: 'Deutsche Mark', level: 3 })).toBeFocused();
	// Then the browser's Back: the grid, not the Euro again.
	await back(page);
	await expect(dialog.getByRole('button', { name: 'Details of Deutsche Mark' })).toBeVisible();
	await back(page);
	await expect(dialog).toBeHidden();
});
