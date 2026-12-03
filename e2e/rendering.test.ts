import { expect, test, type Locator, type Page } from '@playwright/test';
import { stubLiveRates } from './helpers.js';

/**
 * What only shows in the pixels, where browsers differ: the sliders' patterns, the signs drawn by
 * the app's own font, and flyouts. The only tests that also run in Firefox (playwright.config.ts).
 */

/** Rows of an element's screenshot, as luminance 0–255. */
async function pixels(page: Page, target: Locator): Promise<number[][]> {
	const png = (await target.screenshot()).toString('base64');
	return page.evaluate(async (data) => {
		const img = new Image();
		img.src = `data:image/png;base64,${data}`;
		await img.decode();
		const canvas = document.createElement('canvas');
		canvas.width = img.width;
		canvas.height = img.height;
		const ctx = canvas.getContext('2d')!;
		ctx.drawImage(img, 0, 0);
		const { data: px } = ctx.getImageData(0, 0, img.width, img.height);
		return Array.from({ length: img.height }, (_, y) =>
			Array.from({ length: img.width }, (_, x) => {
				const i = (y * img.width + x) * 4;
				return 0.299 * px[i]! + 0.587 * px[i + 1]! + 0.114 * px[i + 2]!;
			})
		);
	}, png);
}

/** Runs of ink ([from, to] columns) in a row of dark text on white. */
function runs(row: number[]): [number, number][] {
	const out: [number, number][] = [];
	row.forEach((v, x) => {
		if (v > 128) return;
		const last = out.at(-1);
		if (last && last[1] === x - 1) last[1] = x;
		else out.push([x, x]);
	});
	return out;
}

/** A sign in the app's fonts, large and black on white: the rows that have ink. */
async function sign(page: Page, text: string, className = ''): Promise<[number, number][][]> {
	await page.evaluate(
		([text, className]) => {
			document.querySelector('#specimen')?.remove();
			const el = document.createElement('div');
			el.id = 'specimen';
			el.className = className!;
			el.textContent = text!;
			document.body.append(el);
			// The white shadow covers the page where the screenshot rounds a fractional width up.
			el.style.cssText =
				'position:fixed;inset:0 auto auto 0;z-index:9999;padding:40px;background:#fff;box-shadow:0 0 0 4px #fff;color:#000;font-size:200px;line-height:1.3;font-weight:600';
			el.style.fontFamily = getComputedStyle(el).getPropertyValue('--font');
		},
		[text, className]
	);
	// The sign's font loads when first used.
	await page.evaluate(
		() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))
	);
	await page.evaluate(() => document.fonts.ready.then(() => undefined));
	return (await pixels(page, page.locator('#specimen'))).map(runs).filter((r) => r.length > 0);
}
const middle = ([a, b]: [number, number]) => (a + b) / 2;

test.describe('rendering', () => {
	test.beforeEach(async ({ page }) => {
		await stubLiveRates(page);
		await page.goto('/');
		await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
	});

	test('keeps the reliability patterns across a wide band', async ({ page }) => {
		for (const tier of ['B', 'C', 'D']) {
			await page.evaluate((tier) => {
				document.querySelector('#specimen')?.remove();
				const el = document.createElement('div');
				el.id = 'specimen';
				el.className = `tier-fill-${tier}`;
				document.body.append(el);
				// Like a band on a slider: wide, low, and not on whole pixels.
				el.style.cssText =
					'position:fixed;left:10.4px;top:10px;width:301.3px;height:12px;z-index:9999';
			}, tier);
			const rows = await pixels(page, page.locator('#specimen'));
			// Each stretch of it has both the pattern's dark and its light.
			const width = rows[0]!.length;
			for (let x = 6; x + 24 < width; x += 24) {
				const part = rows.slice(1, -1).flatMap((r) => r.slice(x, x + 24));
				const contrast = Math.max(...part) - Math.min(...part);
				expect(contrast, `tier ${tier} at ${x}px`).toBeGreaterThan(50);
			}
		}
	});

	test('draws the cedi with an upright stroke', async ({ page }) => {
		const rows = await sign(page, '₵');
		const [top, bottom] = [rows[2]!, rows.at(-3)!];
		expect(top).toHaveLength(1);
		expect(bottom).toHaveLength(1);
		expect(Math.abs(middle(top[0]!) - middle(bottom[0]!))).toBeLessThan(3);
	});

	test('draws the cifrão with two strokes, only for the escudos', async ({ page }) => {
		const cifrao = await sign(page, '$', 'drawn-sign');
		expect(cifrao[2]).toHaveLength(2);
		expect(cifrao.at(-3)).toHaveLength(2);
		const dollar = await sign(page, '$');
		expect(dollar[2]).toHaveLength(1);
	});

	test('keeps a flyout’s text inside it, also in an indented reference', async ({ page }) => {
		await page.locator('details.sources > summary').click();
		const cited = page.locator('details.sources .cite .trigger');
		await expect(cited.nth(5)).toBeVisible();
		for (const i of [0, 3, 5]) {
			await cited.nth(i).click();
			const open = page.locator('.flyout:popover-open');
			await expect(open.locator('.general')).toBeVisible();
			const inset = await open.evaluate((el) => {
				const box = el.getBoundingClientRect();
				const range = document.createRange();
				range.selectNodeContents(el);
				const rects = [...range.getClientRects()].filter((r) => r.width > 0);
				return {
					left: Math.min(...rects.map((r) => r.left)) - box.left,
					right: box.right - Math.max(...rects.map((r) => r.right)),
					top: Math.min(...rects.map((r) => r.top)) - box.top
				};
			});
			expect(inset.left).toBeGreaterThan(5);
			expect(inset.right).toBeGreaterThan(5);
			// No empty first line either.
			expect(inset.top).toBeLessThan(20);
			await page.keyboard.press('Escape');
			await expect(open).toHaveCount(0);
		}
	});
});
