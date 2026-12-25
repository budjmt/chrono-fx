import { expect, test, type Locator } from '@playwright/test';
import { stubLiveRates } from './helpers.js';

/**
 * Only what is near the view is drawn: scrolls along the timeline until a button named `name`
 * is there, in one call to the page. The timeline draws half a view above what is in view and
 * a view below, so steps of 1.4 views leave nothing out; each waits two frames for the drawing.
 * From today back, as most of what is looked for is recent, or from the `start` for older money.
 */
async function reveal(dialog: Locator, name: RegExp, from: 'start' | 'today' = 'today') {
	// Not a card's coverage lines, also a .timeline, in a flyout still closing.
	const found = await dialog.locator('.viewport > .timeline').evaluate(
		async (el, { source, flags, back }) => {
			const pattern = new RegExp(source, flags);
			const frames = () =>
				new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
			const there = () =>
				[...el.querySelectorAll('[aria-label]')].some((b) =>
					pattern.test(b.getAttribute('aria-label')!)
				);
			el.scrollTo(0, back ? el.scrollHeight : 0);
			await frames();
			while (!there()) {
				const end = back
					? el.scrollTop <= 0
					: el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
				if (end) return false;
				el.scrollBy(0, el.clientHeight * (back ? -1.4 : 1.4));
				await frames();
			}
			return true;
		},
		{ source: name.source, flags: name.flags, back: from === 'today' }
	);
	expect(found, `${name} in the timeline`).toBe(true);
	const target = dialog.getByRole('button', { name });
	await target.first().scrollIntoViewIfNeeded();
	return target;
}

test.beforeEach(async ({ page }) => stubLiveRates(page));

test('the lineage timeline shows merges, finds a family and opens a currency’s details', async ({
	page
}) => {
	await page.goto('/');
	await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
	await page.getByRole('button', { name: 'Currency lineage' }).click();
	const dialog = page.getByRole('dialog', { name: /^Currency lineage/ });
	// The euro's merge, in codes, beside its points.
	const euro = await reveal(dialog, /merged into Euro/);
	await expect(euro.first()).toContainText(/DEM \+ .*→ EUR/);

	await dialog.getByRole('searchbox').fill('Czechoslovak');
	const split = await reveal(dialog, /split into Czech Koruna and Slovak Koruna/);
	await expect(split).toHaveText('CSK → CZK + SKK');
	// Selected: the split in full, with its ratios and ratings, each currency a link.
	await split.click();
	const about = page.locator('.card-pop .about');
	await expect(about).toContainText('1 CSK = 1 SKK');
	await expect(about).toContainText(/Official/);
	await about.getByRole('button', { name: 'Slovak Koruna', exact: true }).click();
	await expect(page.getByRole('dialog', { name: /^Browse currencies/ })).toBeVisible();
});

test(
	'a point where each currency starts and ends shows its card',
	{ tag: '@mobile' },
	async ({ page }) => {
		await page.goto('/');
		await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
		await page.getByRole('button', { name: 'Currency lineage' }).click();
		const dialog = page.getByRole('dialog', { name: /^Currency lineage/ });
		await dialog.getByRole('searchbox').fill('Czechoslovak');
		// The Slovak koruna starts in the split and ends in the euro.
		const dot = dialog.getByRole('button', { name: /^SKK · Slovak Koruna: show its card/ });
		// Its start: drawn once scrolled to.
		await reveal(dialog, /^SKK · Slovak Koruna: show its card/);
		await dot.first().scrollIntoViewIfNeeded();
		await dot.first().hover();
		await expect(dialog.locator('.tip')).toHaveText('SKK · Slovak Koruna');
		await dot.first().click();
		const card = page.locator('.card-pop');
		await expect(card.getByRole('heading', { name: /Slovak Koruna/ })).toBeVisible();
		await expect(card.getByRole('button', { name: /as source/ })).toBeVisible();
		await page.keyboard.press('Escape');
		await expect(card).toBeHidden();
		await expect(dialog).toBeVisible();
	}
);

test('an event of a currency’s first days is marked on its line, though its branch drops', async ({
	page
}) => {
	await page.goto('/');
	await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
	await page.getByRole('button', { name: 'Currency lineage' }).click();
	const dialog = page.getByRole('dialog', { name: /^Currency lineage/ });
	// On the day the Singapore dollar began, and six days after the somalo took over.
	for (const [name, pattern] of [
		['Singapore Dollar', /^SGD pegged, Jun 12, 1967:/],
		['Somalo', /^SOM pegged, May 22, 1950:/]
	] as const) {
		await dialog.getByRole('searchbox').fill(name);
		await expect(await reveal(dialog, pattern)).toBeVisible();
	}
});

test('events after a family’s last date are spread down its line, each to be clicked', async ({
	page
}) => {
	await page.goto('/');
	await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
	await page.getByRole('button', { name: 'Currency lineage' }).click();
	const dialog = page.getByRole('dialog', { name: /^Currency lineage/ });
	// The yuan's family ends its dates in 1955; its pegs and revaluations come after.
	await dialog.getByRole('searchbox').fill('Cowrie (Yunnan)');
	for (const [name, pattern] of [
		['CNY pegged, 1997', /^CNY pegged, 1997:/],
		['CNY revalued, Jul 21, 2005', /^CNY revalued, Jul 21, 2005:/]
	] as const) {
		const mark = dialog.getByRole('button', { name: `${name}: show what happened` });
		await reveal(dialog, pattern);
		await mark.scrollIntoViewIfNeeded();
		await mark.click();
		await expect(page.locator('.card-pop')).toBeVisible();
		await page.keyboard.press('Escape');
		await expect(page.locator('.card-pop')).toBeHidden();
	}
});

test('a changeover to a later code of the same currency shows its one card', async ({ page }) => {
	await page.goto('/');
	await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
	await page.getByRole('button', { name: 'Currency lineage' }).click();
	const dialog = page.getByRole('dialog', { name: /^Currency lineage/ });
	await dialog.getByRole('searchbox').fill('afgh');
	// AFA's entry is AFN's: the afghani of 2002 under its earlier code.
	const handover = dialog.getByRole('button', {
		name: /Afghan Afghani \(1927–2002\) was replaced by Afghan Afghani$/
	});
	await handover.scrollIntoViewIfNeeded();
	await handover.click();
	const card = page.locator('.card-pop');
	await expect(card.getByRole('heading', { name: /Afghan Afghani/ })).toHaveCount(1);
	await expect(dialog).toBeVisible();
});

test(
	'where one currency gives way to the next, its point shows both cards',
	{ tag: '@mobile' },
	async ({ page }, testInfo) => {
		await page.goto('/');
		await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
		await page.getByRole('button', { name: 'Currency lineage' }).click();
		const dialog = page.getByRole('dialog', { name: /^Currency lineage/ });
		await dialog.getByRole('searchbox').fill('Czechoslovak');
		const card = page.locator('.card-pop');
		const wide = (page.viewportSize()?.width ?? 0) >= 736;
		testInfo.annotations.push({ type: 'layout', description: wide ? 'side by side' : 'halves' });
		if (wide) {
			const both = await reveal(dialog, /^CSK · .* → CZK · Czech Koruna: show both cards/);
			await both.click();
			await expect(card.getByRole('heading')).toHaveText([/Czechoslovak/, /Czech Koruna/]);
		} else {
			// Cut in two: each half shows its own currency.
			const halves = dialog.locator('.dot.half');
			// Fitted to the screen's width, every lane across, a half is too small to choose: zoom in.
			for (let i = 0; i < 5; i++) await dialog.getByRole('button', { name: 'Zoom in' }).click();
			const czk = await reveal(dialog, /^CZK · Czech Koruna: show its card/);
			await czk.click();
			await expect(card.getByRole('heading')).toHaveText([/Czech Koruna/]);
			await page.keyboard.press('Escape');
			// The other half of the same point, not where the Czechoslovak koruna starts in 1953.
			const row = await czk.getAttribute('data-row');
			await dialog
				.getByRole('button', { name: /^CSK · .*: show its card/ })
				.and(dialog.locator(`[data-row="${row}"]`))
				.click();
			await expect(card.getByRole('heading')).toHaveText([/Czechoslovak/]);
			expect(await halves.count()).toBeGreaterThan(1);
		}
	}
);

test('an event with one point is one target: the point and its box', async ({ page }) => {
	await page.goto('/');
	await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
	await page.getByRole('button', { name: 'Currency lineage' }).click();
	const dialog = page.getByRole('dialog', { name: /^Currency lineage/ });
	// The Confederate States dollar, 1861–65, with no predecessor or successor (the Swiss franc
	// has had one since ac284d3, the Belize dollar since R-136).
	await dialog.getByRole('searchbox').fill('Confederate');
	const start = dialog.getByRole('button', { name: /Confederate States dollar comes into use/ });
	await expect(start).toHaveText('XCD');
	await expect(
		dialog.getByRole('button', { name: /^XCD · Confederate States dollar/ })
	).toHaveCount(0);
	await start.click();
	const pop = page.locator('.card-pop');
	await expect(pop.locator('.about')).toContainText('Confederate States dollar comes into use.');
	await expect(pop.getByRole('heading', { name: /Confederate States dollar/ })).toBeVisible();
});

test('an arrow on a long line goes to its other end', async ({ page }) => {
	await page.goto('/');
	await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
	await page.getByRole('button', { name: 'Currency lineage' }).click();
	const dialog = page.getByRole('dialog', { name: /^Currency lineage/ });
	// The Babylonian shekel, 2600 to 61 BCE: from its start to its end, and back.
	await dialog.getByRole('button', { name: /^To where XBS · .* ends, 61 BCE/ }).click();
	// Its end is now where it hands on to the Parthian drachm: its own point there.
	await expect(page.locator(':focus')).toHaveAccessibleName(/^XBS · Babylonian shekel/);
	await expect(page.locator(':focus')).toHaveAttribute('data-cur', /X-XBS/);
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
		dialog.getByRole('button', { name: /^2100 BCE: Wheat.*its figures begin here/ })
	).toHaveText('XWT');
	await dialog.getByRole('button', { name: /^2450 BCE: Gold/ }).click();
	await expect(page.locator('.card-pop .about')).toContainText('It is a commodity');
});

test('opens fitted to every lane, and zooms in and back', { tag: '@mobile' }, async ({ page }) => {
	await page.goto('/');
	await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
	await page.getByRole('button', { name: 'Currency lineage' }).click();
	const dialog = page.getByRole('dialog', { name: /^Currency lineage/ });
	const timeline = dialog.locator('.timeline');
	// Drawing the timeline takes a busy machine longer than an assertion waits.
	test.slow();
	await timeline.waitFor();
	await expect(dialog.getByRole('button', { name: /^2450 BCE: Gold/ })).toBeVisible();
	const overflow = () => timeline.evaluate((el) => el.scrollWidth - el.clientWidth);
	// Every lane in view: nothing to scroll sideways.
	expect(await overflow()).toBeLessThanOrEqual(1);
	await expect(dialog.getByRole('button', { name: 'Fit every line' })).toBeDisabled();
	await dialog.getByRole('button', { name: 'Zoom in' }).click();
	await dialog.getByRole('button', { name: 'Zoom in' }).click();
	await expect.poll(overflow).toBeGreaterThan(50);
	await dialog.getByRole('button', { name: 'Fit every line' }).click();
	await expect.poll(overflow).toBeLessThanOrEqual(1);
	// The keyboard too, as in the picture viewer.
	await timeline.focus();
	await page.keyboard.press('+');
	await expect.poll(overflow).toBeGreaterThan(10);
	await page.keyboard.press('0');
	await expect.poll(overflow).toBeLessThanOrEqual(1);
	// A double click (or tap) on the empty timeline zooms in there, and a second one back out.
	const box = (await timeline.boundingBox())!;
	await page.mouse.dblclick(box.x + box.width - 40, box.y + 40);
	await expect.poll(overflow).toBeGreaterThan(50);
	await page.waitForTimeout(400);
	await page.mouse.dblclick(box.x + box.width - 40, box.y + 40);
	await expect.poll(overflow).toBeLessThanOrEqual(1);
});

test('a regional successor is dotted, and said to follow, not to replace', async ({ page }) => {
	// Flag the shekel's link to the Parthian drachm as one, whatever the data says yet.
	await page.route('**/history.json*', async (route) => {
		const res = await route.fetch();
		const h = await res.json();
		for (const l of h.lineage) if (l.from === 'X-XBS' && l.to === 'X-XPA') l.regional = true;
		await route.fulfill({ response: res, json: h });
	});
	await page.goto('/');
	await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
	await page.getByRole('button', { name: 'Currency lineage' }).click();
	const dialog = page.getByRole('dialog', { name: /^Currency lineage/ });
	await dialog.getByRole('searchbox').fill('Babylonian shekel');
	const label = await reveal(dialog, /Parthian drachm followed Babylonian shekel/, 'start');
	await expect(label).toBeVisible();
	// The shekel's, and any other regional successor in its family.
	await expect(dialog.locator('path.branch.dotted').first()).toBeAttached();
	await label.click();
	await expect(page.locator('.card-pop .about')).toContainText('a regional successor');
});

test('a peg is marked on its currency’s line, and says what happened', async ({ page }) => {
	await page.goto('/');
	await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
	await page.getByRole('button', { name: 'Currency lineage' }).click();
	const dialog = page.getByRole('dialog', { name: /^Currency lineage/ });
	await dialog.getByRole('searchbox').fill('Hong Kong dollar');
	const notch = await reveal(dialog, /^HKD pegged, .*1983/);
	await expect(notch).toBeVisible();
	await notch.click();
	const pop = page.locator('.card-pop');
	await expect(pop.locator('.about')).toContainText('pegged to the US dollar');
	await expect(pop.locator('.about')).toContainText(/7\.8 HKD = 1 USD/);
	await expect(pop.locator('.about')).toContainText('Hong Kong dollar');
});
