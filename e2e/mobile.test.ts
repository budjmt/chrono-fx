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
			.filter(
				(e) =>
					e.checkVisibility({ visibilityProperty: true }) && !e.closest('.visually-hidden, svg')
			)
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

/**
 * CSS pixels. Samsung's latest (2026) Galaxy phones, as their browsers report them (sizes from
 * viewport tables; the Fold's inner screen is approximate), on end and on their side, and others.
 */
const PHONES = [
	['small', 320, 640],
	['Galaxy S26', 360, 780],
	['Galaxy S26+', 384, 832],
	['iPhone 17', 393, 852],
	['Galaxy S26 Ultra', 412, 891],
	['Galaxy Z Flip7', 412, 960],
	['iPhone 17 Pro Max', 440, 956],
	['Galaxy S26 on its side', 780, 360],
	['Galaxy S26 Ultra on its side', 891, 412],
	['Galaxy Z Fold7, open', 884, 1032]
] as const;

for (const [name, width, height] of PHONES) {
	test(`everything fits on a ${name} (${width} × ${height})`, async ({ page }) => {
		await page.setViewportSize({ width, height });
		await ready(page, PINNED);
		await expect(page.locator('.summary')).toContainText('at 1990 prices');
		await fits(page, 'converter');
		await onOneLine(page.getByRole('navigation', { name: 'Tools' }).getByRole('button'));
		await onOneLine(page.getByRole('group', { name: 'Method' }).locator('label'));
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
		// Folded away under the search on a phone; always there on a wider screen (an open Fold).
		const filters = dialog.getByRole('button', { name: /^Filters/ });
		if (await filters.isVisible()) await filters.click();
		await dialog.getByLabel('Region').selectOption('europe');
		await fits(page, 'browser');
		await page.keyboard.press('Escape');

		await page.getByRole('button', { name: 'Details of US Dollar' }).first().click();
		await expect(dialog.getByRole('heading', { name: 'Changeovers' })).toBeVisible();
		await fits(page, 'details');
	});
}

test('months of high inflation and old money fit a small phone', async ({ page }) => {
	await page.setViewportSize({ width: 320, height: 640 });
	await ready(page, '/?from=GBP&fromYear=1923&to=X-DEP&toYear=1923-11&amount=1234.86875');
	await expect(page.locator('.months label')).toHaveCount(13);
	await expect(page.getByLabel('Amount in British Pound')).toHaveValue(/^1,234 17s 4/);
	await expect(page.locator('.days label')).toHaveCount(31);
	await fits(page, 'closed pickers');
	for (const s of await page.locator('.pin-slot summary').all()) await s.click();
	await expect(page.locator('.days')).toBeVisible();
	await fits(page, 'months');
	for (const side of ['from', 'to']) {
		const field = page.locator(`#${side}-amount`);
		expect(await field.evaluate((e) => e.scrollWidth - e.clientWidth), side).toBeLessThanOrEqual(0);
	}
});

test('a long amount shows every digit', async ({ page }) => {
	await page.setViewportSize({ width: 320, height: 640 });
	await ready(page, '/?from=ZWL&to=IDR&amount=987654321987');
	const field = page.getByRole('textbox', { name: /Amount in Zimbabwean/ });
	await expect(field).toHaveValue(/^987\.654321987\sB$/);
	expect(await field.evaluate((e) => e.scrollWidth - e.clientWidth)).toBeLessThanOrEqual(0);
});

test('enlarged text doesn’t push a pinned side out of the panel', async ({ page }) => {
	await page.setViewportSize({ width: 360, height: 740 });
	await ready(page, PINNED);
	await page.addStyleTag({ content: 'html { font-size: 20px }' });
	const card = (await page.locator('.card').boundingBox())!;
	for (const part of await page.locator('.side :is(.trigger, .pin-button, .amount)').all()) {
		const b = (await part.boundingBox())!;
		expect(b.x + b.width).toBeLessThan(card.x + card.width);
	}
});

test('the legend has the levels on one line and the marks on the next', async ({ page }) => {
	await ready(page, PINNED);
	const rows = page.locator('#to-pin-year').locator('xpath=ancestor::*[@role="group"]');
	await expect(rows.locator('.legend-row')).toHaveCount(2);
	const [levels, marks] = await rows.locator('.legend-row').all();
	// A year that has just ended has no data yet: that is no level, so it is with the marks.
	await expect(
		marks!.getByRole('button', { name: /^(Monthly data|No data)/ }).first()
	).toBeVisible();
	await expect(levels!.getByRole('button', { name: /^No data/ })).toHaveCount(0);
	await onOneLine(levels!.locator('button'));
	await onOneLine(marks!.locator('button, i'));
	const a = (await levels!.boundingBox())!;
	const b = (await marks!.boundingBox())!;
	expect(b.y).toBeGreaterThanOrEqual(a.y + a.height);
});

test('the currency list opens without the keyboard and fits above it', async ({ page }) => {
	await ready(page, PINNED);
	await page.getByRole('button', { name: /Source currency/ }).tap();
	const search = page.getByRole('combobox', { name: 'Search currencies' });
	await expect(search).toBeVisible();
	await expect(search).not.toBeFocused();
	await search.tap();
	// As the on-screen keyboard does.
	await page.evaluate(() => {
		Object.defineProperty(visualViewport, 'height', { value: 400, configurable: true });
		visualViewport!.dispatchEvent(new Event('resize'));
	});
	const panel = page.locator('.sheet:not(.closed)');
	await expect.poll(async () => (await panel.boundingBox())!.height).toBeLessThan(400);
	const list = (await panel.getByRole('listbox').boundingBox())!;
	expect(list.height).toBeGreaterThan(220);
	expect(list.y + list.height).toBeLessThan(400);
	await page.getByRole('button', { name: 'Close', exact: true }).tap();
	await expect(panel).toHaveCount(0);
});

test('a finger drags the slider, zoomed in or not, and scrolls past it', async ({ page }) => {
	await ready(page, PINNED);
	const year = page.locator('#from-pin-year');
	await expect(page.locator('#from-pin-range')).toContainText('1950');
	const cdp = await page.context().newCDPSession(page);
	const track = page.locator('.track').first();
	/** From the middle of the part of the track in view, by so many pixels. */
	async function drag(dx: number, dy: number) {
		const from = await track.evaluate((t) => {
			const r = t.getBoundingClientRect();
			const v = visualViewport!;
			const left = Math.max(r.left, v.offsetLeft);
			const right = Math.min(r.right, v.offsetLeft + v.width);
			return {
				x: (left + right) / 2 - v.offsetLeft,
				y: r.top + r.height / 2 - v.offsetTop
			};
		});
		const touch = (type: 'touchStart' | 'touchMove' | 'touchEnd', i = 0) =>
			cdp.send('Input.dispatchTouchEvent', {
				type,
				touchPoints:
					type === 'touchEnd' ? [] : [{ x: from.x + (dx * i) / 10, y: from.y + (dy * i) / 10 }]
			});
		await touch('touchStart');
		for (let i = 1; i <= 10; i++) await touch('touchMove', i);
		await touch('touchEnd');
	}
	await drag(40, 4);
	const dragged = Number(await year.inputValue());
	expect(dragged).not.toBe(1950);
	await drag(0, -100);
	await expect(year).toHaveValue(String(dragged));

	await page.evaluate(() => scrollTo(0, 0));
	const box = (await track.boundingBox())!;
	await cdp.send('Input.synthesizePinchGesture', {
		x: box.x + box.width / 2,
		y: box.y + box.height / 2,
		scaleFactor: 2
	});
	await expect(page.locator('.track.zoomed')).not.toHaveCount(0);
	const at = () => page.evaluate(() => visualViewport!.pageLeft);
	const left = await at();
	await drag(30, 12);
	const right = Number(await year.inputValue());
	await drag(-30, 12);
	expect(Number(await year.inputValue())).toBeLessThan(right);
	expect(await at()).toBe(left);
});

test('a tap sets the year, and a long track keeps modern years apart', async ({ page }) => {
	await ready(page, '/?from=GBP&fromYear=1300&to=USD&amount=1');
	const slider = page.getByRole('slider', { name: 'Year for the source amount' });
	await expect(slider).toHaveAttribute('min', '1209');
	const track = page.locator('.track').first();
	await track.scrollIntoViewIfNeeded();
	const r = (await track.boundingBox())!;
	expect(r.height).toBeGreaterThanOrEqual(24);
	await track.tap({ position: { x: r.width * 0.75, y: r.height / 2 } });
	await expect(slider).not.toHaveValue('1300');

	// From the 1900 label, 40px to the right: a few decades, not a century or more.
	const tick = (await page
		.locator('.pin')
		.first()
		.locator('.tick', { hasText: '1900' })
		.boundingBox())!;
	const cdp = await page.context().newCDPSession(page);
	const [x, y] = [tick.x + tick.width / 2, r.y + r.height / 2];
	const touch = (type: 'touchStart' | 'touchMove' | 'touchEnd', dx = 0) =>
		cdp.send('Input.dispatchTouchEvent', {
			type,
			touchPoints: type === 'touchEnd' ? [] : [{ x: x + dx, y }]
		});
	await touch('touchStart');
	const start = Number(await slider.inputValue());
	expect(Math.abs(start - 1900)).toBeLessThanOrEqual(3);
	for (let i = 1; i <= 10; i++) await touch('touchMove', 4 * i);
	await touch('touchEnd');
	const end = Number(await slider.inputValue());
	expect(end).toBeGreaterThan(start);
	expect(end - start).toBeLessThan(60);
});

test('the page lines up, with larger text too', async ({ page }) => {
	const box = async (l: Locator) => (await l.boundingBox())!;
	// Loaded once: the layout follows the width by CSS alone, so a resize is enough.
	await page.setViewportSize({ width: 320, height: 850 });
	await ready(page, '/');
	// The panels at the foot of the page, which replace their headings once they load.
	await expect(page.locator('#reliability > :not(summary)')).not.toHaveCount(0);
	for (const width of [320, 360, 384, 393, 412, 440]) {
		await page.setViewportSize({ width, height: 850 });
		const side = page.locator('.side').first();
		const actions = await box(side.locator('.actions'));
		const pin = await box(side.locator('.pin-button'));
		expect(Math.abs(actions.x - pin.x)).toBeLessThan(1);
		expect(Math.abs(actions.width - pin.width)).toBeLessThan(1);

		const arrow = await box(page.locator('div.direction .arrow'));
		const card = await box(page.locator('.sides'));
		expect(Math.abs(arrow.x + arrow.width / 2 - (card.x + card.width / 2))).toBeLessThan(1);

		for (const size of ['100%', '115%', '130%']) {
			await page.evaluate((s) => {
				document.documentElement.style.fontSize = s;
				document.body.style.fontSize = '1rem';
			}, size);
			// The right edge of each tool button past the header's, measured all at once.
			const past = await page.evaluate(() => {
				const header = document.querySelector('main > header')!.getBoundingClientRect();
				return [...document.querySelectorAll('.tools button')]
					.map((b) => b.getBoundingClientRect())
					.filter((r) => r.width > 0)
					.map((r) => r.right - header.right);
			});
			expect(past.length).toBeGreaterThan(1);
			for (const over of past) expect(over, `${width} at ${size}`).toBeLessThanOrEqual(1);
			const summary = page.locator('#reliability > summary');
			// Lines of its text: the disclosure arrow beside it is a box of its own, not a line.
			const lines = await summary.evaluate((e) => {
				const tops = new Set<number>();
				for (const n of e.childNodes) {
					if (n.nodeType !== Node.TEXT_NODE || !n.textContent?.trim()) continue;
					const r = document.createRange();
					r.selectNodeContents(n);
					for (const rect of r.getClientRects()) tops.add(Math.round(rect.top));
				}
				return tops.size;
			});
			expect(lines, `${width} at ${size}`).toBe(1);
		}
	}
});

test('the tools give up their labels in turn: Settings’s and Copy link’s first, then Browse’s “currencies”', async ({
	page
}) => {
	const tools = page.getByRole('navigation', { name: 'Tools' });
	/** Whether a button's label shows (not only to screen readers). */
	const shows = (text: string) =>
		tools.getByText(text, { exact: true }).evaluate((e) => e.getBoundingClientRect().width > 1);
	for (const [width, height, settings, currencies] of [
		[600, 900, true, true],
		[440, 956, false, true],
		[412, 891, false, false],
		[384, 832, false, false],
		[360, 780, false, false],
		[891, 412, true, true],
		[744, 1053, true, true]
	] as const) {
		// Loaded once, at the first size: the labels follow the width by CSS alone.
		await page.setViewportSize({ width, height });
		if (width === 600) await ready(page, '/');
		const at = `${width} × ${height}`;
		expect(await shows('Settings'), at).toBe(settings);
		expect(await shows('Copy link'), at).toBe(settings);
		expect(await shows('currencies'), at).toBe(currencies);
		await onOneLine(tools.getByRole('button'));
		// Under the masthead's rule, over the panel.
		const header = (await page.locator('main > header').boundingBox())!;
		const row = (await tools.boundingBox())!;
		const card = (await page.locator('.card').boundingBox())!;
		expect(row.y, at).toBeGreaterThanOrEqual(header.y + header.height);
		expect(row.y + row.height, at).toBeLessThanOrEqual(card.y);
	}
});
