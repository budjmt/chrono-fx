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
		await expect(page.locator('.summary')).toContainText('USD (today)');
		const fonts = await page.evaluate(async () => {
			await document.fonts.ready;
			return [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family);
		});
		expect(new Set(fonts)).toEqual(new Set(['Newsreader', 'IBM Plex Sans', 'IBM Plex Mono']));
		expect(errors).toEqual([]);
	});
});
