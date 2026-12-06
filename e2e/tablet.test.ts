import { expect, test, type Page } from '@playwright/test';
import { stubLiveRates } from './helpers.js';

test.beforeEach(async ({ page }) => stubLiveRates(page));
test.skip(({ isMobile }) => !isMobile, 'Sets its own tablet sizes');

/**
 * Popular tablets in CSS pixels, upright: iPads and Android tablets (Galaxy Tab S10 and its
 * Ultra, Tab A9+, and the many 800 × 1280 ones). Each is tried upright and on its side, less
 * the browser's own bars (about 80 pixels).
 */
const TABLETS = [
	['iPad mini', 744, 1133],
	['iPad', 820, 1180],
	['iPad Pro 11″', 834, 1210],
	['iPad Pro 13″', 1032, 1376],
	['Galaxy Tab S10 / A9+', 800, 1280],
	['Galaxy Tab S10 Ultra', 924, 1480]
] as const;
const BARS = 80;

/** Both sides pinned: the tallest converter an ordinary conversion makes. */
const PINNED = '/?from=USD&fromYear=1950&to=EUR&toYear=2000&amount=100';

async function ready(page: Page, url: string) {
	await page.goto(url);
	await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
}

for (const [name, w, h] of TABLETS) {
	for (const [orientation, width, height] of [
		['upright', w, h - BARS],
		['on its side', h, w - BARS]
	] as const) {
		test(`the converter and its result show without scrolling on an ${name}, ${orientation}`, async ({
			page
		}) => {
			await page.setViewportSize({ width, height });
			await ready(page, PINNED);
			const summary = page.locator('.summary');
			await expect(summary).toContainText('at 2000 prices');
			const box = (await summary.boundingBox())!;
			expect(box.y + box.height, 'the result’s bottom').toBeLessThanOrEqual(height);
			// The two sides side by side, and nothing past the edges.
			const [from, to] = await page.locator('.side').all();
			const a = (await from!.boundingBox())!;
			const b = (await to!.boundingBox())!;
			expect(Math.abs(a.y - b.y)).toBeLessThan(1);
			const out = await page.evaluate(
				() =>
					[...document.body.querySelectorAll('*')].filter((e) => {
						const r = e.getBoundingClientRect();
						return r.width > 0 && (r.left < -1 || r.right > innerWidth + 1);
					}).length
			);
			expect(out).toBe(0);
		});
	}
}
