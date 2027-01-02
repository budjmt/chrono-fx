import { expect, test, type Locator, type Page } from '@playwright/test';
import { stubLiveRates } from './helpers.js';

test.beforeEach(async ({ page }) => stubLiveRates(page));

async function details(page: Page, code: string, name: RegExp) {
	await page.goto('/');
	await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
	return showDetails(page, code, name);
}

/** A currency's details, from the page as it is. */
async function showDetails(page: Page, code: string, name: RegExp) {
	await page.getByRole('button', { name: 'Browse currencies' }).click();
	const dialog = page.getByRole('dialog', { name: 'Browse currencies' });
	await dialog.getByRole('searchbox').fill(code);
	await dialog.getByRole('button', { name }).first().click();
	await expect(dialog.getByRole('heading', { level: 3 })).toBeVisible();
	return dialog;
}

test(
	'the pictures beside the large one show whole, and never scroll sideways',
	{ tag: '@mobile' },
	async ({ page }) => {
		const dialog = await details(page, 'RUB', /^Details of Russian Ruble/);
		const column = dialog.locator('.viewer .thumbs');
		await expect(column.getByRole('button').first()).toBeVisible();
		expect(await column.evaluate((e) => e.scrollWidth - e.clientWidth)).toBeLessThanOrEqual(0);
		const box = (await column.boundingBox())!;
		for (const t of await column.getByRole('button').all()) {
			const b = (await t.boundingBox())!;
			expect(b.x).toBeGreaterThanOrEqual(box.x - 0.5);
			expect(b.x + b.width).toBeLessThanOrEqual(box.x + box.width + 0.5);
		}
	}
);

test(
	'the lightbox keeps its pictures in a row under the one shown, which stays put',
	{ tag: '@mobile' },
	async ({ page }) => {
		const dialog = await details(page, 'RUB', /^Details of Russian Ruble/);
		await dialog.locator('.viewer .large').click();
		const gallery = page.getByRole('dialog', { name: 'Pictures' });
		const strip = gallery.getByRole('group', { name: 'Pictures' });
		await expect(strip).toBeInViewport({ ratio: 1 });
		const at = async () => (await strip.boundingBox())!;
		const before = await at();
		const scroll = () => strip.evaluate((e) => e.scrollLeft);
		const left = await scroll();
		// A thumbnail in view, chosen: neither the row nor its scroll moves. (Whole in view, as the
		// test's click would otherwise scroll it in itself.)
		await strip.getByRole('button').nth(2).click();
		await strip.getByRole('button').nth(1).click();
		await expect(strip.getByRole('button').nth(1)).toHaveAttribute('aria-pressed', 'true');
		const shown = await scroll();
		await strip
			.getByRole('button')
			.nth(2)
			.evaluate((b: HTMLElement) => b.click());
		await expect(strip.getByRole('button').nth(2)).toHaveAttribute('aria-pressed', 'true');
		expect(await at()).toEqual(before);
		expect(await scroll()).toBe(shown);
		expect(shown).toBeGreaterThanOrEqual(left);
		await expect(gallery).toHaveAccessibleName(/Pictures/);
		await expect(page.locator('#gallery-note')).toHaveText(/3 of \d+/);

		// The arrows, and the keyboard's, step through them.
		await gallery.getByRole('button', { name: 'Next picture' }).click();
		await expect(page.locator('#gallery-note')).toHaveText(/4 of \d+/);
		await page.keyboard.press('ArrowLeft');
		await expect(page.locator('#gallery-note')).toHaveText(/3 of \d+/);
		await gallery.getByRole('button', { name: 'Previous picture' }).click();
		await gallery.getByRole('button', { name: 'Previous picture' }).click();
		await expect(gallery.getByRole('button', { name: 'Previous picture' })).toBeDisabled();
		expect(await at()).toEqual(before);
	}
);

test(
	'the lightbox opens with the picture chosen inline in view in its row',
	{ tag: '@mobile' },
	async ({ page }) => {
		const dialog = await details(page, 'RUB', /^Details of Russian Ruble/);
		const column = dialog.locator('.viewer .thumbs').getByRole('button');
		const last = (await column.count()) - 1;
		await column.nth(last).evaluate((b: HTMLElement) => b.click());
		await dialog.locator('.viewer .large').click();
		const strip = page.getByRole('dialog', { name: 'Pictures' }).getByRole('group', {
			name: 'Pictures'
		});
		const thumb = strip.getByRole('button').nth(last);
		await expect(thumb).toHaveAttribute('aria-pressed', 'true');
		await expect
			.poll(async () => {
				const [s, t] = [(await strip.boundingBox())!, (await thumb.boundingBox())!];
				return t.x >= s.x - 0.5 && t.x + t.width <= s.x + s.width + 0.5;
			})
			.toBe(true);
	}
);

test('the lightbox swipes between pictures, and zooms by pinch, wheel and double tap', async ({
	page
}) => {
	const dialog = await details(page, 'RUB', /^Details of Russian Ruble/);
	await dialog.locator('.viewer .large').click();
	const gallery = page.getByRole('dialog', { name: 'Pictures' });
	const stage = gallery.locator('.stage');
	const note = page.locator('#gallery-note');
	await expect(note).toHaveText(/1 of \d+/);
	await expect(stage.locator('.current img')).toHaveJSProperty('complete', true);
	const box = (await stage.boundingBox())!;
	const [cx, cy] = [box.x + box.width / 2, box.y + box.height / 2];
	const drag = async (dx: number) => {
		await page.mouse.move(cx, cy);
		await page.mouse.down();
		await page.mouse.move(cx + dx / 2, cy, { steps: 4 });
		await page.mouse.move(cx + dx, cy, { steps: 4 });
		await page.mouse.up();
	};
	// Partway through a drag, the next picture is coming in beside the first, not under it.
	const slots = stage.locator('.slot');
	await expect(slots).toHaveCount(2);
	await page.mouse.move(cx, cy);
	await page.mouse.down();
	await page.mouse.move(cx - box.width / 2, cy, { steps: 4 });
	const [first, next] = [(await slots.nth(0).boundingBox())!, (await slots.nth(1).boundingBox())!];
	expect(next.x).toBeLessThan(box.x + box.width);
	expect(next.x).toBeGreaterThanOrEqual(first.x + first.width);
	await page.mouse.move(cx, cy, { steps: 2 });
	await page.mouse.up();
	await expect(note).toHaveText(/1 of \d+/);
	// A drag to the left brings the next; a short one, nothing.
	await drag(-box.width / 3);
	await expect(slots).toHaveCount(3);
	await expect(note).toHaveText(/2 of \d+/);
	await drag(box.width / 3);
	await expect(note).toHaveText(/1 of \d+/);
	await drag(-10);
	await expect(note).toHaveText(/1 of \d+/);

	const zoom = () => stage.evaluate((e) => Number((e as HTMLElement).dataset.zoom));
	// Ctrl and the wheel (a touchpad's pinch) zooms the picture, not the page.
	await page.mouse.move(cx, cy);
	await page.keyboard.down('Control');
	await page.mouse.wheel(0, -100);
	await page.keyboard.up('Control');
	await expect.poll(zoom).toBeGreaterThan(1);
	expect(await page.evaluate(() => visualViewport?.scale ?? 1)).toBe(1);
	// Zoomed, a drag moves the picture instead of changing it.
	await drag(-box.width / 3);
	await expect(note).toHaveText(/1 of \d+/);
	await gallery.getByRole('button', { name: 'Reset zoom' }).click();
	await expect.poll(zoom).toBe(1);
	// A double click zooms in, and another back out.
	await page.mouse.dblclick(cx, cy);
	await expect.poll(zoom).toBeGreaterThan(1);
	await page.mouse.dblclick(cx, cy);
	await expect.poll(zoom).toBe(1);
	// The keys zoom too; another picture starts unzoomed.
	await gallery.getByRole('button', { name: 'Next picture' }).focus();
	await page.keyboard.press('+');
	await expect.poll(zoom).toBeGreaterThan(1);
	await page.keyboard.press('ArrowRight');
	await expect.poll(zoom).toBe(1);
});

test('fractions are drawn as fractions, a run-together mixed number apart', async ({ page }) => {
	const dialog = await details(page, 'KHR', /^Details of Cambodian Riel/);
	const frac = dialog.locator('.frac').filter({ hasText: '10' }).first();
	await expect(frac.locator('sup')).toHaveText('1');
	await expect(frac.locator('sub')).toHaveText('10');
});

test('no line of the details starts with a comma or a full stop', async ({ page }) => {
	// The real, and three of the longest details: two medieval histories and a new currency's.
	const currencies = [
		['Brazilian Real', /^Details of Brazilian Real/],
		['Catalan lliura', /^Details of Catalan lliura/],
		['Pisan lira', /^Details of Pisan lira/],
		['Zimbabwean Gold', /^Details of Zimbabwean Gold/]
	] as const;
	// Loaded once: the details follow the width by CSS alone, so a resize is enough.
	await page.setViewportSize({ width: 360, height: 900 });
	await page.goto('/');
	await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
	for (const [search, name] of currencies) {
		const dialog = await showDetails(page, search, name);
		await expect(dialog.getByRole('heading', { name: 'Pictures and catalog' })).toBeVisible();
		for (const width of [360, 412, 768]) {
			await page.setViewportSize({ width, height: 900 });
			const leading = await page.evaluate(() => {
				const root = document.querySelector('dialog[open]')!;
				const out: string[] = [];
				const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
				for (let n: Node | null; (n = walker.nextNode());) {
					const t = n as Text;
					if (!/^[,.;:]/.test(t.data) || !t.parentElement?.checkVisibility()) continue;
					const own = document.createRange();
					own.setStart(t, 0);
					own.setEnd(t, 1);
					const me = own.getClientRects()[0];
					const before = document.createRange();
					before.setStart(root, 0);
					before.setEnd(t, 0);
					const prev = [...before.getClientRects()].filter((r) => r.width > 0).at(-1);
					if (me && prev && me.top > prev.top + prev.height / 2 && me.left < prev.left)
						out.push(t.data.slice(0, 20));
				}
				return out;
			});
			expect(leading, `${search} at ${width}`).toEqual([]);
		}
		// Closed, for the next.
		for (let i = 0; i < 3 && (await dialog.isVisible()); i++) await page.keyboard.press('Escape');
		await expect(dialog).toBeHidden();
	}
});

test('a series found but not used is cited, explained and listed, not converted (R-027)', async ({
	page
}) => {
	const dialog = await details(page, 'Yugoslavian 1993', /^Details of Yugoslavian 1993 Dinar/);
	await expect(dialog.getByRole('heading', { name: 'Found but not used' })).toBeVisible();
	await expect(dialog.getByText(/black market’s rate for 1991–94/)).toBeVisible();
	await expect(dialog.getByRole('link', { name: /Kursna Lista/ })).toHaveAttribute(
		'href',
		'https://www.kursna-lista.com/en/historical-serbian-dinar-rates'
	);
	const table = dialog.locator('details.unused');
	await table.getByText(/The 30 published values/).click();
	await expect(table.getByRole('row')).toHaveCount(31);
	await expect(table.getByRole('row').last()).toContainText('1,028,727,207,263');
});

test('a picture from outside Commons shows its stored copy, credited to its collection', async ({
	page
}) => {
	const dialog = await details(page, 'British West Indies', /^Details of British West Indies/);
	// The gallery is newest first: the federation's flag of 1958, then the coin of 1955.
	await dialog
		.locator('.viewer .thumbs')
		.getByRole('button', { name: /^Coin: 1 cent proof/ })
		.click();
	await expect(dialog.locator('.viewer .large img')).toHaveAttribute(
		'src',
		/proof-coin-1-cent-british-caribbean-territories-1955[^/]*\.webp$/
	);
	await expect(dialog.locator('.viewer .large img')).toHaveJSProperty('complete', true);
	expect(
		await dialog.locator('.viewer .large img').evaluate((i: HTMLImageElement) => i.naturalWidth)
	).toBeGreaterThan(0);
	await expect(dialog.locator('.credits')).toContainText(
		'Jennifer McNair, Museums Victoria, CC BY 4.0, via Museums Victoria'
	);
});

test('a note on the data explains years without a rate, with its source (R-039)', async ({
	page
}) => {
	const dialog = await details(page, 'Shanghai tael', /^Details of Chinese tael \(Shanghai\)/);
	await expect(dialog.getByRole('heading', { name: 'Notes' })).toBeVisible();
	await expect(dialog.getByText(/amounts of 1843–56 were Spanish dollars/)).toBeVisible();
	await expect(dialog.getByRole('link', { name: /Morse, H\. B\. \(1910\)/ })).toHaveAttribute(
		'href',
		'https://archive.org/details/internationalrel01mors'
	);
});

test('a series of points, not yearly rates, is listed with its sources (R-034)', async ({
	page
}) => {
	const dialog = await details(page, 'X-XWG', /^Details of Day’s wage/);
	await expect(
		dialog.getByRole('heading', { name: 'Exchange rate, or value in other money' })
	).toBeVisible();
	const data = dialog.locator('section[aria-labelledby="detail-data"]');
	await expect(data).toContainText('1400–1490');
	await expect(data).toContainText('Rogers, J. E. T. (1882)');
	await expect(data).not.toContainText('No annual series');
});

test('quoted sources come before a neighbour’s article, each excerpt with its source', async ({
	page
}) => {
	const dialog = await details(page, 'X-XMS', /^Details of Merovingian solidus/);
	const history = dialog.locator('section.history');
	const first = history.locator('blockquote').first();
	await expect(first.locator('p')).toHaveCount(3);
	await expect(first.locator('p').first()).toHaveAttribute('lang', 'fr');
	await expect(first.locator('p').nth(1)).toHaveText(/^\[…\] La fabrication/);
	await expect(first.getByRole('link')).toHaveCount(2); // its source, and Translate
	await expect(first).toContainText('Les Mérovingiens continuèrent à frapper en Provence');
	await expect(first.getByRole('link', { name: /^Blet-Lemarquand/ })).toHaveText(/p\. 179$/);
	await expect(history.getByRole('heading', { level: 5, name: 'Tremissis' })).toBeVisible();
	await expect(history).toContainText('From Wikipedia');
});

test('an article on the currency itself comes before the quoted sources', async ({ page }) => {
	const dialog = await details(page, 'IQD', /^Details of Iraqi Dinar/);
	const history = dialog.locator('section.history');
	await expect(history.locator('blockquote').first()).toBeVisible();
	const article = (await history.locator('.attribution').boundingBox())!;
	const quote = (await history.locator('blockquote').first().boundingBox())!;
	expect(quote.y).toBeGreaterThan(article.y);
});

test('a currency a quotation names opens its details, by the years it is about', async ({
	page
}) => {
	// "The initial exchange rate of 175 auksinas for 1 litas…" (1922): the first litas, not today's.
	const dialog = await details(page, 'X-LTA', /^Details of Lithuanian auksinas/);
	const quote = dialog.locator('section.history blockquote');
	await quote
		.locator('.currency-link', { hasText: /^litas$/ })
		.first()
		.click();
	// Its heading leaves its years out; today's is "Lithuanian Litas", CLDR's name.
	await expect(dialog.getByRole('heading', { level: 3 })).toHaveText(/^Lithuanian litas$/);
});

/** A stand-in for the browser's Translator API, `state` being what `availability` answers. */
const fakeTranslator = (page: Page, state: string) =>
	page.addInitScript((state) => {
		(globalThis as Record<string, unknown>).Translator = {
			availability: async () => state,
			create: async () => ({ translate: async (t: string) => `EN: ${t.slice(0, 20)}` })
		};
	}, state);

test('a passage in another language is translated on load by a browser ready to', async ({
	page
}) => {
	await fakeTranslator(page, 'available');
	const dialog = await details(page, 'X-XMS', /^Details of Merovingian solidus/);
	const first = dialog.locator('section.history blockquote').first();
	await expect(first.locator('p.translation').first()).toHaveText('EN: Les Mérovingiens con');
	await expect(first).toContainText('Machine translation from French by your browser');
});

test('a browser that must download its model translates when asked', async ({ page }) => {
	await fakeTranslator(page, 'downloadable');
	const dialog = await details(page, 'X-XMS', /^Details of Merovingian solidus/);
	const first = dialog.locator('section.history blockquote').first();
	await expect(first.locator('p.translation')).toHaveCount(0);
	await first.getByRole('button', { name: 'Translate from French' }).click();
	await expect(first.locator('p.translation').first()).toHaveText('EN: Les Mérovingiens con');
});

test('a passage’s context stands under its source, apart from the link (R-180)', async ({
	page
}) => {
	await page.addInitScript(() => delete (globalThis as Record<string, unknown>).Translator);
	const dialog = await details(page, 'X-KGK', /^Details of Sheep \(Kyrgyz\)/);
	const quote = dialog.locator('section.history blockquote').last();
	const words = /^Under Kyrgyz customary law/;
	await expect(quote.getByText(words)).toBeVisible();
	await expect(quote.getByRole('link', { name: 'Semenov' })).toHaveText(/July 1857$/);
	await quote.getByRole('link', { name: 'Translate from Russian' }).click();
	await expect(page.locator('#context')).toHaveText(words);
	await expect(page.locator('#source')).toHaveText(/July 1857$/);
});

test('without a translator, a quotation opens alone on a page in its language', async ({
	page
}) => {
	await page.addInitScript(() => delete (globalThis as Record<string, unknown>).Translator);
	const dialog = await details(page, 'X-XMS', /^Details of Merovingian solidus/);
	const link = dialog
		.locator('section.history blockquote')
		.first()
		.getByRole('link', { name: 'Translate from French' });
	// In the same tab: browsers inside apps often ignore a link to a new one.
	await expect(link).not.toHaveAttribute('target', /./);
	await link.click();
	// One page for every quotation, given it in the address after "#".
	await expect(page).toHaveURL(/\/quote\.html#lang=fr&p=/);
	await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
	await expect(page.locator('blockquote p')).toHaveCount(3);
	await expect(page.locator('blockquote p').nth(2)).toHaveText(/^\[…\] Les deux frères/);
	await expect(page.locator('footer')).toHaveAttribute('lang', 'en');
	await expect(page.locator('#source a')).toHaveText(/Blet-Lemarquand.*p\. 179$/);
	await page.getByRole('link', { name: 'Back to ChronoFX' }).click();
	await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('a quotation in the reader’s own language can be translated too, on its own page', async ({
	page
}) => {
	const dialog = await details(page, 'X-AGC', /^Details of Antigua/);
	const first = dialog.locator('section.history blockquote').first();
	await expect(first.locator('p').first()).toHaveAttribute('lang', 'en');
	await first.getByRole('link', { name: 'Translate', exact: true }).click();
	await expect(page).toHaveURL(/\/quote\.html#lang=en&p=/);
	await expect(page.locator('html')).toHaveAttribute('lang', 'en');
	await expect(page.locator('#source a')).toHaveText(/^Chalmers/);
});

test('the quotation page shows what it is given as text, and links only to the web', async ({
	page
}) => {
	const q = new URLSearchParams({ lang: 'fr"><b', p: '<img src=x onerror=alert(1)>' });
	q.set('cite', 'Evil');
	q.set('url', 'javascript:alert(1)');
	await page.goto(`/quote.html#${q}`);
	await expect(page.locator('html')).toHaveAttribute('lang', 'und');
	await expect(page.locator('blockquote p')).toHaveText('<img src=x onerror=alert(1)>');
	await expect(page.locator('blockquote img')).toHaveCount(0);
	await expect(page.locator('#source')).toHaveText('Evil');
	await expect(page.locator('#source a')).toHaveCount(0);
});

test(
	'a quotation’s lines, its source’s too, end where the article’s below it do',
	{ tag: '@mobile' },
	async ({ page }) => {
		const dialog = await details(page, 'X-XMS', /^Details of Merovingian solidus/);
		const history = dialog.locator('section.history');
		// The article, not its "Loading…" line, which goes when the article comes.
		await expect(history.locator('.attribution')).toBeVisible();
		const article = (await history.locator(':scope > p').first().boundingBox())!;
		const right = article.x + article.width;
		const quote = history.locator('blockquote').first();
		const text = (await quote.locator('p').first().boundingBox())!;
		expect(Math.abs(text.x + text.width - right)).toBeLessThan(2);
		// Its source and translate line wraps inside the same edge.
		for (const link of await quote.locator('footer a').all()) {
			const box = await link.boundingBox();
			if (box) expect(box.x + box.width).toBeLessThanOrEqual(right + 1);
		}
	}
);

test('every currency icon opens its pictures large', async ({ page }) => {
	await page.goto('/');
	await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
	const gallery = page.getByRole('dialog', { name: 'Pictures' });
	const close = () => gallery.getByRole('button', { name: /^Close/ }).click();

	// The converter's chosen currency: its icon, not its picker.
	const trigger = page.getByRole('button', { name: /Target currency/ });
	const before = await trigger.textContent();
	await trigger.locator('.icon.view').click();
	await expect(gallery).toBeVisible();
	await expect(page.getByRole('listbox', { name: 'Target currency' })).toHaveCount(0);
	await close();
	await expect(gallery).toBeHidden();

	// A currency in the picker's list: shown, not chosen.
	await trigger.click();
	await page.getByRole('combobox', { name: 'Search currencies' }).fill('RUB');
	const row = page.getByRole('option', { name: /Russian Ruble/ }).first();
	await row.locator('.icon.view').click();
	await expect(gallery).toHaveAccessibleName(/Russian Ruble/);
	await close();
	await expect(trigger).toHaveText(before!);

	// A card in the browser.
	await page.keyboard.press('Escape');
	await page.getByRole('button', { name: 'Browse currencies' }).click();
	const dialog = page.getByRole('dialog', { name: 'Browse currencies' });
	await dialog.getByRole('searchbox').fill('RUB');
	await dialog
		.getByRole('button', { name: /^View larger: / })
		.first()
		.click();
	await expect(gallery).toHaveAccessibleName(/Russian Ruble/);
	await close();
	await expect(dialog).toBeVisible();
});

test('a currency with no prices or rates shows what it can be valued by instead', async ({
	page
}) => {
	await page.goto('/');
	await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
	await page.getByRole('button', { name: 'Browse currencies' }).click();
	const dialog = page.getByRole('dialog', { name: 'Browse currencies' });
	await dialog.getByRole('searchbox').fill('X-XBS');
	const card = dialog.getByRole('article').filter({ hasText: 'Babylonian shekel' });
	const legend = card.locator('.legend');
	await expect(legend.getByText('Silver', { exact: true })).toBeVisible();
	await expect(legend.getByText('Barley', { exact: true })).toBeVisible();
	await expect(legend.getByText('Prices', { exact: true })).toHaveCount(0);
	await expect(card).not.toContainText('None');
	// Its coverage as lines on one axis of years, each run in its tier's fill; E drawn like the others.
	const e = card.locator('.band[data-tier="E"]').first();
	await expect(e).toBeVisible();
	expect(await e.evaluate((el) => getComputedStyle(el).backgroundImage)).not.toBe('none');
	await expect(card.locator('.timeline')).toContainText('61 BCE');
});

test('a card values by silver the years before its prices, with no empty rate line', async ({
	page
}) => {
	await page.goto('/');
	await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
	await page.getByRole('button', { name: 'Browse currencies' }).click();
	const dialog = page.getByRole('dialog', { name: 'Browse currencies' });
	await dialog.getByRole('searchbox').fill('X-OTA');
	const card = dialog.getByRole('article').filter({ hasText: 'Ottoman akçe' });
	const legend = card.locator('.legend');
	await expect(legend.getByText('Prices', { exact: true })).toBeVisible();
	await expect(legend.getByText('Silver', { exact: true })).toBeVisible();
	await expect(legend.getByText('Rate to USD', { exact: true })).toHaveCount(0);
	await expect(card.getByRole('button', { name: /Silver: 1327–1554/ })).toBeVisible();
});

test(
	'cards in a row are the same height, their coverage level',
	{ tag: '@mobile' },
	async ({ page }) => {
		await page.goto('/');
		await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
		await page.getByRole('button', { name: 'Browse currencies' }).click();
		const dialog = page.getByRole('dialog', { name: 'Browse currencies' });
		await dialog.getByRole('searchbox').fill('franc');
		const cards = dialog.getByRole('article');
		await expect(cards.nth(1)).toBeVisible();
		const [a, b] = await Promise.all([cards.nth(0).boundingBox(), cards.nth(1).boundingBox()]);
		if (a && b && Math.abs(a.y - b.y) < 1) {
			expect(Math.abs(a.height - b.height)).toBeLessThan(1);
		}
	}
);

test('the details show what a currency with no prices or rates is valued by, over its own years, with sources on hover', async ({
	page
}) => {
	const dialog = await details(page, 'X-ING', /^Details of Gupta dinar/);
	const coverage = dialog.locator('.facts .coverage');
	await expect(coverage.locator('.legend').getByText('Gold', { exact: true })).toBeVisible();
	await expect(coverage.locator('.legend').getByText('Wheat', { exact: true })).toBeVisible();
	await expect(dialog.locator('.facts')).not.toContainText('None');
	// The timeline runs over the dinar's own years, its data's end marked inside them.
	const ends = coverage.locator('.timeline .tick.start, .timeline .tick.end');
	await expect(ends).toHaveText(['320 CE', '550 CE']);
	await expect(coverage.locator('.timeline .tick.marked')).toHaveText('517 CE');
	await expect(coverage.locator('.data-mark')).toHaveCount(1);

	// Over a stretch of a line, a flyout with the sources that set its tier.
	const gold = coverage.locator('.track').first();
	const box = (await gold.boundingBox())!;
	await page.mouse.move(box.x + 2, box.y + box.height / 2);
	const flyout = page.locator('.coverage .flyout:popover-open');
	await expect(flyout).toBeVisible();
	await expect(flyout).toContainText('320–335 CE');
	await expect(flyout).toContainText('C · Uncertain');
	await expect(flyout.locator('li').first()).toBeVisible();
});

test('a long flyout over a coverage line scrolls, from the line and inside it, and stays open', async ({
	page
}) => {
	// Low, so the sources of the rouble's rate don't fit.
	await page.setViewportSize({ width: 1280, height: 420 });
	const dialog = await details(page, 'TRR', /^Details of Transferable rouble/);
	const coverage = dialog.locator('.facts .coverage');
	const line = coverage.locator('.track').last();
	await line.evaluate((e) => e.scrollIntoView({ block: 'center' }));
	const band = (await line.locator('.band').first().boundingBox())!;
	const x = band.x + band.width / 2;
	await page.mouse.move(x, band.y + band.height / 2);
	const flyout = page.locator('.coverage .flyout:popover-open');
	await expect(flyout.locator('li').first()).toBeVisible();
	await expect(flyout).toContainText('Rate to USD');
	const room = () => flyout.evaluate((e) => e.scrollHeight - e.clientHeight);
	expect(await room()).toBeGreaterThan(20);
	const scrolled = () => flyout.evaluate((e) => e.scrollTop);
	const lineTop = async () => (await line.boundingBox())!.y;
	const top = await lineTop();

	// The wheel over the line: the flyout's, not the page's.
	await page.mouse.wheel(0, 20);
	await expect.poll(scrolled).toBeGreaterThan(0);
	expect(await lineTop()).toBe(top);

	// Then over the flyout, reached slowly; past its end, the page stays put and it stays open.
	const f = (await flyout.boundingBox())!;
	expect(f.y).toBeGreaterThanOrEqual(0);
	expect(f.y + f.height).toBeLessThanOrEqual(420);
	const inside = f.y < top ? f.y + f.height - 20 : f.y + 20;
	await page.mouse.move(x, inside, { steps: 30 });
	await expect(flyout).toContainText('Rate to USD');
	await page.mouse.wheel(0, 3000);
	await expect.poll(async () => (await room()) - (await scrolled())).toBeLessThanOrEqual(1);
	await page.mouse.wheel(0, 300);
	await page.waitForTimeout(300);
	await expect(flyout).toBeVisible();
	expect(await lineTop()).toBe(top);
});

test('a few years of data on a long line can still be hovered', async ({ page }) => {
	await page.goto('/');
	await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
	await page.getByRole('button', { name: 'Browse currencies' }).click();
	const dialog = page.getByRole('dialog', { name: 'Browse currencies' });
	await dialog.getByRole('searchbox').fill('cacao');
	const card = dialog.getByRole('article').filter({ hasText: 'Mesoamerican cacao bean' });
	// Its rate’s last years, 1816–1818, near the end of a line from 400 BCE: reached from beside them.
	const line = card.locator('.track').first();
	const box = (await line.boundingBox())!;
	await page.mouse.move(box.x + box.width - 8, box.y + box.height / 2);
	await expect(page.locator('.coverage .flyout:popover-open')).toContainText('Rate to USD');
	// Drawn wider than its years, but never past the timeline's end.
	const past = await card.locator('.coverage').evaluate((c) => {
		const t = c.querySelector('.timeline')!.getBoundingClientRect();
		return [...c.querySelectorAll('.band')].filter((b) => {
			const r = b.getBoundingClientRect();
			return r.left < t.left - 0.5 || r.right > t.right + 0.5;
		}).length;
	});
	expect(past).toBe(0);
});

test('a currency’s context notes and issuer show in its details', async ({ page }) => {
	const dialog = await details(page, 'Chita', /^Details of Chita rouble/);
	await expect(dialog).toContainText('State Bank, Chita branch, for Ataman Semenov’s government');
	await expect(dialog).toContainText('the order “remained only on paper”');
});

test(
	'a coin shows both its sides, side by side, as one picture',
	{ tag: '@mobile' },
	async ({ page }) => {
		// Both are stored copies (static/pictures), so the test needs nothing from Commons.
		const dialog = await details(page, 'Azorean', /^Details of Azorean real/);
		const thumb = dialog
			.locator('.viewer .thumbs')
			.getByRole('button', { name: /20 réis of Maria/ });
		await expect(thumb).toHaveCount(1);
		await thumb.click();
		/** Whole and beside each other, neither over the other. */
		const beside = async (sides: Locator) => {
			await expect(sides).toHaveCount(2);
			for (const i of [0, 1])
				await expect
					.poll(() => sides.nth(i).evaluate((e: HTMLImageElement) => e.naturalWidth))
					.toBeGreaterThan(0);
			const [a, b] = [(await sides.first().boundingBox())!, (await sides.last().boundingBox())!];
			expect(b.x).toBeGreaterThanOrEqual(a.x + a.width);
			expect(Math.abs(a.y - b.y)).toBeLessThan(2);
		};
		await beside(dialog.locator('.viewer .large img'));
		await dialog.locator('.viewer .large').click();
		const gallery = page.getByRole('dialog', { name: 'Pictures' });
		await beside(gallery.locator('.stage .current img'));
		await expect(gallery.locator('figcaption')).toContainText('Its other side:');
	}
);

test(
	'a currency’s only picture shows on its page, with its caption',
	{ tag: '@mobile' },
	async ({ page }) => {
		// A stand-in, which only its caption says. The copy is stored, so nothing comes from Commons.
		const dialog = await details(page, 'X-ECQ', /^Details of Quijos/);
		const picture = dialog.getByRole('region', { name: 'Picture', exact: true });
		await expect(picture).toContainText('of which no picture was found');
		const large = picture.locator('.large img');
		await expect
			.poll(() => large.evaluate((e: HTMLImageElement) => e.naturalWidth))
			.toBeGreaterThan(0);
		await expect(picture.locator('.thumbs')).toHaveCount(0);
		await picture.locator('.large').click();
		await expect(page.getByRole('dialog', { name: 'Pictures' })).toBeVisible();
	}
);

test('a currency with no predecessor says how it began, with its source', async ({ page }) => {
	const dialog = await details(page, 'X-XLY', /^Details of Lydian stater/);
	const began = dialog.locator('dt', { hasText: 'How it began' }).locator('+ dd');
	await expect(began).toContainText('It was the first coinage');
	await expect(began.getByRole('link', { name: /Wikipedia/ })).toBeVisible();
	await expect(dialog.locator('dt', { hasText: 'Replaced' })).toHaveCount(0);
});
