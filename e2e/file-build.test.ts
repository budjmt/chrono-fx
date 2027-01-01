import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { expect, test } from '@playwright/test';

/**
 * The single-file build (`pnpm build:file`) must work opened straight from disk: data, scripts
 * and fonts are inlined, since file:// pages can't fetch their own files. The Playwright web
 * server builds it before the tests run.
 */
const FILE = resolve('build-file/index.html');

test.describe('single-file build (file://)', () => {
	test.skip(!existsSync(FILE), 'build-file/index.html not built');

	test('converts from a link, with history and fonts, and no errors', async ({ page }) => {
		const errors: string[] = [];
		page.on('pageerror', (e) => errors.push(String(e)));
		await page.goto(`${pathToFileURL(FILE).href}?from=DEM&fromYear=1975&to=USD&amount=50`);
		await expect(page.getByRole('button', { name: /Source currency/ })).toContainText('DEM');
		await expect(page.locator('.summary')).toContainText('USD at today’s prices');
		const fonts = await page.evaluate(async () => {
			await document.fonts.ready;
			return [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family);
		});
		// The page's two faces load from the file itself. (The currency-sign faces load only
		// when a sign needs one, so they may or may not have yet.)
		expect(fonts).toEqual(expect.arrayContaining(['Newsreader', 'IBM Plex Sans']));
		expect(fonts).not.toContain('IBM Plex Mono');
		expect(errors).toEqual([]);
	});

	test('shows a stored copy of a picture from outside Commons from the live site', async ({
		page
	}) => {
		await page.goto(pathToFileURL(FILE).href);
		await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
		await page.getByRole('button', { name: 'Browse currencies' }).click();
		const dialog = page.getByRole('dialog', { name: 'Browse currencies' });
		await dialog.getByRole('searchbox').fill('British West Indies');
		await dialog
			.getByRole('button', { name: /^Details of British West Indies/ })
			.first()
			.click();
		// The gallery is newest first: the federation's flag of 1958, then the coin of 1955.
		await dialog
			.locator('.viewer .thumbs')
			.getByRole('button', { name: /^Coin: 1 cent proof/ })
			.click();
		// Not inlined (it would triple the file): the live site serves the same copy at
		// /pictures/, as the split build does.
		const img = dialog.locator('.viewer .large img');
		await expect(img).toHaveAttribute(
			'src',
			/^https:\/\/[^/]+\/chrono-fx\/pictures\/proof-coin-1-cent-british-caribbean-territories-1955[^/]*\.webp$/
		);
		const file = decodeURIComponent((await img.getAttribute('src'))!.split('/').pop()!);
		expect(existsSync(resolve('static/pictures', file))).toBe(true);
	});

	test('has the map, with the borders of other years', async ({ page }) => {
		// The map draws slowly on a busy machine, as in map.test.ts.
		test.slow();
		const errors: string[] = [];
		page.on('pageerror', (e) => errors.push(String(e)));
		await page.goto(pathToFileURL(FILE).href);
		await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
		await page.getByRole('button', { name: 'Browse currencies' }).click();
		const browser = page.getByRole('dialog', { name: 'Browse currencies' });
		await browser.getByRole('searchbox').fill('wampum');
		await browser.getByRole('button', { name: /^Details of Wampum/ }).click();
		await browser.getByRole('button', { name: 'Show on the map' }).click();
		const dialog = page.getByRole('dialog', { name: /on the map/ });
		await expect(dialog.getByRole('application')).toHaveAccessibleName(
			/Wampum.* was used in \d{4}: .*Massachusetts/,
			{ timeout: 20_000 }
		);
		await dialog.getByRole('button', { name: 'All currencies' }).click();
		const year = dialog.getByRole('textbox', { name: 'Year' });
		for (const y of ['1950', '1850', '1600', '1000', '100 CE']) {
			await year.fill(y);
			await year.press('Enter');
			await expect(dialog.getByRole('heading', { name: `currencies in ${y}` })).toBeVisible();
			await expect(dialog.getByRole('alert')).toHaveCount(0);
		}
		await dialog.getByRole('button', { name: 'List', exact: true }).click();
		await expect(page.getByText(/^\d+ places with money$/)).toBeVisible();
		expect(errors).toEqual([]);
	});

	for (const how of ['a link', 'the last visit'] as const)
		test(`shows nothing but the conversion of ${how} while it loads`, async ({ page }) => {
			const url = pathToFileURL(FILE).href;
			const link = `${url}?from=DEM&fromYear=1975&to=JPY&amount=50`;
			if (how === 'the last visit') {
				await page.goto(link);
				await expect(page.locator('.summary')).toContainText('JPY');
			}
			// Every frame: the currencies and the panel's height, if it can be seen.
			await page.addInitScript(() => {
				// Shown unfinished only if it takes long (app.html, REVEAL_AFTER), as on a busy machine:
				// not what is tested here, so those times never come.
				const later = window.setTimeout;
				window.setTimeout = ((f: TimerHandler, ms?: number, ...args: unknown[]) =>
					later(f, [1000, 5000, 8000].includes(ms!) ? 600_000 : ms, ...args)) as typeof later;
				const seen: string[] = [];
				Object.assign(window, { __seen: seen });
				const look = () => {
					// Not the header on its own either.
					const header = document.querySelector('main > header');
					const panel = document.querySelector('.card .summary');
					const shown = (e: Element | null) => !!e && getComputedStyle(e).visibility === 'visible';
					if (shown(header) && !shown(panel)) seen.push('header alone');
					const card = document.querySelector<HTMLElement>('.card');
					if (card && getComputedStyle(card).visibility === 'visible') {
						// Those in sight: the closed calculation's steps are filled in later.
						const names = [...card.querySelectorAll('.trigger')]
							.filter((t) => t.checkVisibility())
							.map((t) => t.textContent);
						const now = `${names.join(' → ').replace(/\s+/g, ' ')} ${Math.round(card.offsetHeight / 8)}`;
						if (seen.at(-1) !== now) seen.push(now);
					}
					requestAnimationFrame(look);
				};
				look();
			});
			await page.goto(how === 'a link' ? link : url);
			await expect(page.locator('.summary')).toContainText('JPY');
			await page.waitForTimeout(500);
			const seen = await page.evaluate(() => (window as unknown as { __seen: string[] }).__seen);
			expect(seen).toHaveLength(1);
			expect(seen[0]).toContain('DEM');
		});
});
