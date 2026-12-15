import { expect, test } from '@playwright/test';
import { stubLiveRates } from './helpers.js';

test.beforeEach(async ({ page }) => stubLiveRates(page));

test('the lineage timeline shows merges, finds a family and opens a currency’s details', async ({
	page
}) => {
	await page.goto('/');
	await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
	await page.getByRole('button', { name: 'Currency lineage' }).click();
	const dialog = page.getByRole('dialog', { name: /^Currency lineage/ });
	await expect(dialog.getByText(/merged into/).first()).toBeVisible();

	await dialog.getByRole('searchbox').fill('Czechoslovak');
	const row = dialog
		.getByRole('listitem')
		.filter({ hasText: /Czechoslovak Hard Koruna split into/ })
		.first();
	await expect(row).toContainText(
		/Czechoslovak Hard Koruna split into Czech Koruna, Slovak Koruna/
	);

	await row.getByRole('button', { name: 'Slovak Koruna', exact: true }).click();
	await expect(page.getByRole('dialog', { name: /^Browse currencies/ })).toBeVisible();
});

test('every currency in a changeover has a dot that names it and shows its card', async ({
	page
}) => {
	await page.goto('/');
	await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
	await page.getByRole('button', { name: 'Currency lineage' }).click();
	const dialog = page.getByRole('dialog', { name: /^Currency lineage/ });
	await dialog.getByRole('searchbox').fill('Czechoslovak');
	// The split's three currencies, the Slovak koruna's dot among them though it changed only once
	// more (into the euro).
	const dot = dialog.getByRole('button', { name: /^SKK · Slovak Koruna/ });
	await expect(dot).toHaveCount(2);
	await dot.first().hover();
	await expect(dialog.locator('.tip')).toHaveText('SKK · Slovak Koruna');
	await dot.first().click();
	const card = page.locator('.card-pop');
	await expect(card.getByRole('heading', { name: /Slovak Koruna/ })).toBeVisible();
	await expect(card.getByRole('button', { name: /as source/ })).toBeVisible();
	await page.keyboard.press('Escape');
	await expect(card).toBeHidden();
	await expect(dialog).toBeVisible();
});
