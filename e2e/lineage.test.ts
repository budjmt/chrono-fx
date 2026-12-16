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
	// The euro's merge, in codes, beside its points.
	await expect(dialog.getByRole('button', { name: /merged into Euro/ }).first()).toContainText(
		/DEM \+ .*→ EUR/
	);

	await dialog.getByRole('searchbox').fill('Czechoslovak');
	const split = dialog.getByRole('button', { name: /split into Czech Koruna and Slovak Koruna/ });
	await expect(split).toHaveText('CSK → CZK + SKK');
	// Selected: the split in full, with its ratios and ratings, each currency a link.
	await split.click();
	const about = page.locator('.card-pop .about');
	await expect(about).toContainText('1 CSK = 1 SKK');
	await expect(about).toContainText(/Secondary|Uncertain/);
	await about.getByRole('button', { name: 'Slovak Koruna', exact: true }).click();
	await expect(page.getByRole('dialog', { name: /^Browse currencies/ })).toBeVisible();
});

test('a point where each currency starts and ends shows its card', async ({ page }) => {
	await page.goto('/');
	await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
	await page.getByRole('button', { name: 'Currency lineage' }).click();
	const dialog = page.getByRole('dialog', { name: /^Currency lineage/ });
	await dialog.getByRole('searchbox').fill('Czechoslovak');
	// The Slovak koruna starts in the split and ends in the euro.
	const dot = dialog.getByRole('button', { name: /^SKK · Slovak Koruna: show its card/ });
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

test('where one currency gives way to the next, its point shows both cards', async ({
	page
}, testInfo) => {
	await page.goto('/');
	await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
	await page.getByRole('button', { name: 'Currency lineage' }).click();
	const dialog = page.getByRole('dialog', { name: /^Currency lineage/ });
	await dialog.getByRole('searchbox').fill('Czechoslovak');
	const card = page.locator('.card-pop');
	const wide = (page.viewportSize()?.width ?? 0) >= 736;
	testInfo.annotations.push({ type: 'layout', description: wide ? 'side by side' : 'halves' });
	if (wide) {
		await dialog
			.getByRole('button', { name: /^CSK · .* → CZK · Czech Koruna: show both cards/ })
			.click();
		await expect(card.getByRole('heading')).toHaveText([/Czechoslovak/, /Czech Koruna/]);
	} else {
		// Cut in two: each half shows its own currency.
		const halves = dialog.locator('.dot.half');
		await dialog.getByRole('button', { name: /^CZK · Czech Koruna: show its card/ }).click();
		await expect(card.getByRole('heading')).toHaveText([/Czech Koruna/]);
		await page.keyboard.press('Escape');
		await dialog
			.getByRole('button', { name: /^CSK · .*: show its card/ })
			.first()
			.click();
		await expect(card.getByRole('heading')).toHaveText([/Czechoslovak/]);
		expect(await halves.count()).toBeGreaterThan(1);
	}
});

test('an event with one point is one target: the point and its box', async ({ page }) => {
	await page.goto('/');
	await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
	await page.getByRole('button', { name: 'Currency lineage' }).click();
	const dialog = page.getByRole('dialog', { name: /^Currency lineage/ });
	await dialog.getByRole('searchbox').fill('Swiss');
	const start = dialog.getByRole('button', { name: /Swiss Franc comes into use/ });
	await expect(start).toHaveText('CHF');
	await expect(dialog.getByRole('button', { name: /^CHF · Swiss Franc/ })).toHaveCount(0);
	await start.click();
	const pop = page.locator('.card-pop');
	await expect(pop.locator('.about')).toContainText('Swiss Franc comes into use.');
	await expect(pop.getByRole('heading', { name: /Swiss Franc/ })).toBeVisible();
});

test('an arrow on a long line goes to its other end', async ({ page }) => {
	await page.goto('/');
	await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
	await page.getByRole('button', { name: 'Currency lineage' }).click();
	const dialog = page.getByRole('dialog', { name: /^Currency lineage/ });
	// The Babylonian shekel, 2600 to 61 BCE: from its start to its end, and back.
	await dialog.getByRole('button', { name: /^To where XBS · .* ends, 61 BCE/ }).click();
	await expect(page.locator(':focus')).toHaveAccessibleName(/shekel .* goes out of use/);
	await expect(page.locator(':focus')).toBeInViewport();
	await dialog.getByRole('button', { name: /^To where XBS · .* starts, 2600 BCE/ }).click();
	await expect(page.locator(':focus')).toHaveAccessibleName(/shekel .* comes into use/);
});

test('commodities start where their figures begin, wheat after barley', async ({ page }) => {
	await page.goto('/');
	await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
	await page.getByRole('button', { name: 'Currency lineage' }).click();
	const dialog = page.getByRole('dialog', { name: /^Currency lineage/ });
	const barley = dialog.getByRole('button', { name: /^3300 BCE: Barley.*its figures begin here/ });
	await expect(barley).toHaveText('XBL');
	await expect(
		dialog.getByRole('button', { name: /^1595 BCE: Wheat.*its figures begin here/ })
	).toHaveText('XWT');
	await dialog.getByRole('button', { name: /^2450 BCE: Gold/ }).click();
	await expect(page.locator('.card-pop .about')).toContainText('It is a commodity');
});
