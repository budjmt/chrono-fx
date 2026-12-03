import { expect, test, type Locator, type Page } from '@playwright/test';
import { stubLiveRates } from './helpers.js';

test.beforeEach(async ({ page }) => stubLiveRates(page));
test.skip(({ isMobile }) => !isMobile, 'Sets its own phone sizes');

const PINNED = '/?from=USD&fromYear=1950&to=BRL&toYear=1990&amount=1234567.89';

async function ready(page: Page, url: string) {
	await page.goto(url);
	await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
}

/** Nothing reaches past the sides of the screen. */
async function fits(page: Page, what: string) {
	const out = await page.evaluate(() => {
		const root = document.querySelector('dialog[open]') ?? document.body;
		return [...root.querySelectorAll('*')]
			.filter((e) => e.checkVisibility() && !e.closest('.visually-hidden, svg'))
			.filter((e) => {
				const r = e.getBoundingClientRect();
				return r.width > 0 && (r.left < -1 || r.right > innerWidth + 1);
			})
			.map((e) => `${e.tagName}.${e.classList} ${e.textContent?.trim().slice(0, 30)}`);
	});
	expect(out, what).toEqual([]);
}

/** Whether the elements sit on one line, by their middles. */
async function onOneLine(items: Locator) {
	const boxes = await Promise.all((await items.all()).map((i) => i.boundingBox()));
	const middles = boxes.filter((b) => !!b).map((b) => b.y + b.height / 2);
	expect(middles.length).toBeGreaterThan(1);
	expect(Math.max(...middles) - Math.min(...middles)).toBeLessThan(4);
}

for (const [width, height] of [
	[320, 640],
	[360, 740],
	[390, 844],
	[430, 932],
	[740, 360]
] as const) {
	test(`everything fits at ${width} × ${height}`, async ({ page }) => {
		await page.setViewportSize({ width, height });
		await ready(page, PINNED);
		await expect(page.locator('.summary')).toContainText('at 1990 prices');
		await fits(page, 'converter');
		await onOneLine(page.getByRole('navigation', { name: 'Tools' }).getByRole('button'));
		await onOneLine(page.locator('.method label'));
		// Side by side from 44rem, with the arrow over the button between the two.
		if (width < 704) await onOneLine(page.locator('.direction > *'));

		await page.getByRole('button', { name: /How this was calculated/ }).click();
		await fits(page, 'explanation');

		for (const side of ['Source', 'Target']) {
			await page.getByRole('button', { name: new RegExp(`${side} currency`) }).click();
			await fits(page, `${side} list`);
			await page.keyboard.press('Escape');
		}

		await page.getByRole('button', { name: 'Browse currencies' }).click();
		const dialog = page.getByRole('dialog', { name: 'Browse currencies' });
		await expect(dialog.getByRole('article').first()).toBeVisible();
		await dialog.getByRole('button', { name: /^Filters/ }).click();
		await dialog.getByLabel('Region').selectOption('europe');
		await fits(page, 'browser');
		await page.keyboard.press('Escape');

		await page.getByRole('button', { name: 'Details of US Dollar' }).first().click();
		await expect(dialog.getByRole('heading', { name: 'Changeovers' })).toBeVisible();
		await fits(page, 'details');
	});
}

test('a long amount shows every digit', async ({ page }) => {
	await page.setViewportSize({ width: 320, height: 640 });
	await ready(page, '/?from=ZWL&to=IDR&amount=987654321987');
	const field = page.getByRole('textbox', { name: /Amount in Zimbabwean/ });
	await expect(field).toHaveValue('987,654,321,987');
	expect(await field.evaluate((e) => e.scrollWidth - e.clientWidth)).toBeLessThanOrEqual(0);
});
