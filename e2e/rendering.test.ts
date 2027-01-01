import { expect, test, type Locator, type Page } from '@playwright/test';
import { stubLiveRates } from './helpers.js';

/**
 * What only shows in the pixels, where browsers differ: the sliders' patterns, the signs drawn by
 * the app's own font, and flyouts. The only tests that also run in Firefox (playwright.config.ts).
 */

/** Rows of an element's screenshot (or of part of the page), as luminance 0–255. */
async function pixels(
	page: Page,
	target: Locator,
	clip?: { x: number; y: number; width: number; height: number }
): Promise<number[][]> {
	const png = (clip ? await page.screenshot({ clip }) : await target.screenshot()).toString(
		'base64'
	);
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

/**
 * A sign in the app's fonts, large and black on white: for each row with ink, its runs of ink
 * ([from, to] columns). Counted in the page, so only the runs come back, not every pixel.
 */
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
				'position:fixed;inset:0 auto auto 0;z-index:9999;padding:16px;background:#fff;box-shadow:0 0 0 4px #fff;color:#000;font-size:100px;line-height:1.3;font-weight:600';
			el.style.fontFamily = getComputedStyle(el).getPropertyValue('--font');
		},
		[text, className]
	);
	// The sign's font loads when first used.
	await page.evaluate(
		() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))
	);
	await page.evaluate(() => document.fonts.ready.then(() => undefined));
	// Again until the sign is in it: a busy Firefox can take the screenshot before it paints.
	let rows: [number, number][][] = [];
	await expect(async () => {
		rows = await inkRuns(page);
		expect(rows.length).toBeGreaterThan(10);
	}).toPass({ timeout: 20_000 });
	return rows;
}

/** The runs of ink in each row of #specimen's screenshot that has any. */
async function inkRuns(page: Page): Promise<[number, number][][]> {
	const png = (await page.locator('#specimen').screenshot()).toString('base64');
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
		const rows: [number, number][][] = [];
		for (let y = 0; y < img.height; y++) {
			const runs: [number, number][] = [];
			for (let x = 0; x < img.width; x++) {
				const i = (y * img.width + x) * 4;
				if (0.299 * px[i]! + 0.587 * px[i + 1]! + 0.114 * px[i + 2]! > 128) continue;
				const last = runs.at(-1);
				if (last && last[1] === x - 1) last[1] = x;
				else runs.push([x, x]);
			}
			if (runs.length) rows.push(runs);
		}
		return rows;
	}, png);
}

const middle = ([a, b]: [number, number]) => (a + b) / 2;

test.describe('rendering', () => {
	// The page a test opens, '/' unless it says (test.info().annotations, type 'url'): loaded
	// once, as a page load is most of a test here, in Firefox above all.
	test.beforeEach(async ({ page }) => {
		await stubLiveRates(page);
		const url = test.info().annotations.find((a) => a.type === 'url')?.description ?? '/';
		await page.goto(url);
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

	test(
		'draws one thumb on the track, with a focus ring that shows over the bands',
		{ annotation: { type: 'url', description: '/?from=GBP&fromYear=1950&to=USD&amount=1' } },
		async ({ page }) => {
			const pin = page.locator('.pin').first();
			const thumb = pin.locator('.thumb');
			await expect(thumb).toBeVisible();
			// The bands come with the data, which also changes the track's scale and moves the thumb.
			await expect(pin.locator('.band').first()).toBeVisible();
			// The native input's thumb is there for keys and screen readers, but not drawn.
			await expect(pin.locator('.slider')).toHaveCSS('opacity', '0');
			const t = (await thumb.boundingBox())!;
			const clip = { x: t.x - 6, y: t.y - 6, width: t.width + 12, height: t.height + 12 };
			const before = await pixels(page, page.locator('body'), clip);
			// The thumb's dark edge stands out from its light fill.
			const inside = before.slice(8, -8).map((r) => r.slice(6, -6));
			const lum = inside.flat();
			expect(Math.max(...lum) - Math.min(...lum)).toBeGreaterThan(100);

			await page.locator('#from-pin-year').focus();
			await page.keyboard.press('Tab');
			await expect(pin.locator('.slider')).toBeFocused();
			// The ring: a band around the thumb that changed, and by much. Again until it has: a
			// busy Firefox can take the screenshot before it paints the focus.
			await expect(async () => {
				const after = await pixels(page, page.locator('body'), clip);
				const changed = after.flatMap((row, y) =>
					row.filter((v, x) => Math.abs(v - before[y]![x]!) > 40)
				).length;
				expect(changed).toBeGreaterThan(2 * (t.width + t.height));
			}).toPass({ timeout: 5000 });
		}
	);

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
		const panel = page.locator('details.sources');
		const cited = panel.locator('.cite .trigger');
		// Again if the panel took its heading's place just as it was clicked.
		await expect(async () => {
			if (!(await panel.evaluate((d: HTMLDetailsElement) => d.open)))
				await panel.locator('> summary').click();
			await expect(cited.nth(5)).toBeVisible({ timeout: 3000 });
		}).toPass();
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

test('the riel’s sign stands as tall as Western figures, and keeps its size beside Khmer digits', async ({
	page
}) => {
	await stubLiveRates(page);
	const ratio = async () => (await sign(page, '៛')).length / (await sign(page, 'H')).length;
	await page.goto('/');
	await expect(page.locator('html')).toHaveAttribute('data-digits', 'latn');
	const beside = await ratio();
	expect(beside).toBeGreaterThan(0.96);
	expect(beside).toBeLessThan(1.06);
	// English words with Khmer digits: every browser has those, but not always the Khmer locale.
	await page.evaluate(() =>
		localStorage.setItem(
			'tcc:prefs:v1',
			JSON.stringify({ settings: { numberLocale: 'en-u-nu-khmr' } })
		)
	);
	await page.reload();
	await expect(page.locator('html')).toHaveAttribute('data-digits', 'khmr');
	expect(await ratio()).toBeLessThan(0.9);
});

test('a panel opened before the page is ready stays open, and fills', async ({ page }) => {
	await stubLiveRates(page);
	await page.route(/\.js(\?|$)/, async (route) => {
		await new Promise((resolve) => setTimeout(resolve, 800));
		await route.continue();
	});
	await page.goto('/', { waitUntil: 'commit' });
	await page.locator('details.sources > summary').click();
	await expect(page.locator('html')).not.toHaveAttribute('data-hydrated', 'true');
	await expect(page.locator('details.sources .cite').nth(5)).toBeVisible({ timeout: 20_000 });
});
