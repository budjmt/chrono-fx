/** Household purchasing power (R-063). */
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { copyLink, stubLiveRates } from './helpers.js';

test.beforeEach(async ({ page }) => stubLiveRates(page));

async function ready(page: Page, url: string) {
	await page.goto(url);
	await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
}
const LINK = '/?from=EUR&fromYear=2021&to=EUR&toYear=2021&amount=100&method=household';
const summary = (page: Page) => page.locator('.result .summary');
const toggle = (page: Page) => page.getByRole('checkbox', { name: 'Household purchasing power' });

test('is off, and its data not fetched, until chosen', async ({ page }) => {
	const fetched: string[] = [];
	page.on('request', (r) => fetched.push(r.url()));
	await ready(page, '/?from=USD&fromYear=2021&to=INR&toYear=2021&amount=100');
	await expect(summary(page)).toContainText('7,391.80');
	await expect(toggle(page)).not.toBeChecked();
	expect(fetched.filter((u) => u.includes('household.json'))).toEqual([]);

	await toggle(page).check();
	// Several places use the dollar, one the rupee.
	await expect(summary(page)).toContainText('Choose where the source money is spent');
	const from = page.getByLabel(/^From: where the US Dollar is spent/);
	await expect(from).toHaveValue('');
	await expect(page.getByLabel(/^To: where the Indian Rupee is spent/)).toHaveValue('IN');
	await from.selectOption({ label: 'United States' });
	await expect(summary(page)).toContainText('1,946.90');
	await expect(summary(page)).toContainText('in India at 2021 prices');
	// What a bank would pay stays in sight, marked as the usual conversion.
	await expect(page.getByText(/The usual conversion gives/)).toContainText('7,391.80');
	expect(fetched.filter((u) => u.includes('household.json'))).toHaveLength(1);

	await toggle(page).uncheck();
	await expect(summary(page)).toContainText('7,391.80');
});

test('compares one currency in two places, and keeps them in the link', async ({ page }) => {
	await ready(page, LINK);
	// No year is said to lack data before the places are known.
	await expect(page.locator('#from-pin-range')).toHaveText(/Choose the places below/);
	const [from, to] = [page.locator('#household-from'), page.locator('#household-to')];
	await from.selectOption('DE');
	await to.selectOption('PT');
	await expect(summary(page)).toContainText('82.47');
	await copyLink(page);
	const url = new URL(page.url());
	expect([url.searchParams.get('fromPlace'), url.searchParams.get('toPlace')]).toEqual([
		'DE',
		'PT'
	]);
	await ready(page, url.href);
	await expect(summary(page)).toContainText('82.47');
	await page.getByRole('button', { name: 'How this was calculated' }).click();
	await expect(page.locator('#explanation-steps')).toContainText(
		'What buys the same household goods and services in Germany and in Portugal'
	);
});

test('says why there is no figure, and shows no other in its place', async ({ page }) => {
	await ready(
		page,
		'/?from=USD&fromYear=2023&to=ARS&toYear=2023&amount=100&method=household&fromPlace=US&toPlace=AR'
	);
	await expect(summary(page)).toContainText(
		'There is no household purchasing power for Argentina in 2023: the World Bank’s figures for it end in 2021.'
	);
	await expect(page.locator('#to-amount')).toHaveValue('');
	// Nor offers the year's months, which it would refuse.
	await expect(page.getByText(/Choose a month/)).toHaveCount(0);
});

test('isn’t offered with a digital asset on either side', async ({ page }) => {
	for (const pair of ['from=BTC&to=USD', 'from=USD&to=BTC']) {
		await ready(page, `/?${pair}&fromYear=2021&toYear=2021&amount=1&method=household`);
		await expect(summary(page)).toContainText('≈');
		await expect(toggle(page)).toHaveCount(0);
	}
});

test(
	'fits a small phone, with targets big enough to touch',
	{ tag: '@mobile' },
	async ({ page }) => {
		await page.setViewportSize({ width: 320, height: 640 });
		await ready(page, `${LINK}&fromPlace=DE&toPlace=PT`);
		await expect(summary(page)).toContainText('82.47');
		expect(
			await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
		).toBeLessThanOrEqual(0);
		for (const id of ['#household-from', '#household-to']) {
			const b = (await page.locator(id).boundingBox())!;
			expect(b.height).toBeGreaterThanOrEqual(44);
			expect(b.x + b.width).toBeLessThanOrEqual(320);
		}
	}
);

for (const scheme of ['light', 'dark'] as const)
	test(`passes axe WCAG 2.2 AA (${scheme})`, { tag: '@mobile' }, async ({ page }) => {
		await page.emulateMedia({ colorScheme: scheme });
		await ready(page, `${LINK}&fromPlace=DE&toPlace=PT`);
		await expect(summary(page)).toContainText('82.47');
		await page.getByRole('button', { name: 'How this was calculated' }).click();
		const { violations } = await new AxeBuilder({ page })
			.withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
			.include('.card')
			.analyze();
		expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual(
			[]
		);
	});
