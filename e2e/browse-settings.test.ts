import { expect, test, type Locator, type Page } from '@playwright/test';
import { copyLink, historySettled, stubLiveRates, wcag } from './helpers.js';

test.beforeEach(async ({ page }) => stubLiveRates(page));

/** Wait until the page has read its link (hydrated), so clicks reach Svelte. */
async function ready(page: Page, url = '/') {
	await page.goto(url);
	await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
}

/** On a phone the browser's filters fold away behind a button. */
async function showFilters(dialog: Locator) {
	// It is made when first opened.
	await expect(dialog).toBeVisible();
	const toggle = dialog.getByRole('button', { name: /^Filters/ });
	if (await toggle.isVisible()) await toggle.click();
}

test.describe('browse dialog (S4–S5)', () => {
	test('the main screen favourites a chosen currency and opens its details', async ({ page }) => {
		await ready(page, '/?from=DEM&fromYear=1975&to=USD');
		const main = page.getByRole('main');
		const star = main.getByRole('button', { name: 'Favorite Deutsche Mark' });
		await expect(star).toHaveAttribute('aria-pressed', 'false');
		await star.click();
		await expect(star).toHaveAttribute('aria-pressed', 'true');

		await main.getByRole('button', { name: 'Details of US Dollar' }).click();
		const dialog = page.getByRole('dialog', { name: 'Browse currencies' });
		await expect(dialog.getByRole('heading', { name: 'US Dollar', level: 3 })).toBeVisible();
		await dialog.getByRole('button', { name: 'All currencies' }).click();
		// Back in the list at that currency, though it is far down it.
		await expect(dialog.getByRole('article', { name: 'US Dollar', exact: true })).toBeInViewport();
		// The favourite shows in the browser too.
		await dialog.getByRole('searchbox', { name: 'Search currencies' }).fill('deutsche');
		await expect(
			dialog
				.getByRole('article', { name: 'Deutsche Mark' })
				.getByRole('button', { name: 'Favorite Deutsche Mark' })
		).toHaveAttribute('aria-pressed', 'true');
	});

	test(
		'filters, then assigns the chosen card to the chosen side',
		{ tag: '@mobile' },
		async ({ page }) => {
			await ready(page);
			await page.getByRole('button', { name: 'Browse currencies' }).click();
			const dialog = page.getByRole('dialog', { name: 'Browse currencies' });
			await expect(dialog).toBeVisible();

			await dialog.getByRole('searchbox', { name: 'Search currencies' }).fill('mark');
			await showFilters(dialog);
			await dialog.getByLabel('Status').selectOption('historical');
			await dialog.getByLabel('Region').selectOption('europe');

			const card = dialog
				.getByRole('article')
				.filter({ has: page.getByRole('heading', { name: /Deutsche Mark/ }) });
			await expect(card).toContainText('Deutsche Mark');
			await expect(card).toContainText('1948–2002');
			await expect(card).toContainText(/Became\s*EUR/);
			// Coverage comes from the summary file, with its reliability, over the mark's own years.
			await expect(
				card.getByRole('button', { name: /^Prices: 1948–2002, reliability/ })
			).toBeVisible();

			// Filters sit on one line; the reliability filter uses the legend's swatches.
			// On a busy machine the cards still being made can move it from under the click.
			await expect(() =>
				dialog.getByRole('radio', { name: 'Secondary or better' }).check({ timeout: 2000 })
			).toPass();
			await expect(card).toBeVisible();
			await dialog.getByRole('checkbox', { name: 'Favorites only' }).check();
			await expect(card).toBeHidden();
			await dialog.getByRole('checkbox', { name: 'Favorites only' }).uncheck();

			// Each card can be used for either side.
			await card.getByRole('button', { name: 'Use Deutsche Mark as target' }).click();
			await expect(dialog).toBeHidden();
			await expect(page.getByRole('button', { name: /Target currency/ })).toContainText('DEM');
			// Focus returns to what opened the dialog.
			await expect(page.getByRole('button', { name: 'Browse currencies' })).toBeFocused();
		}
	);

	test('a lineage link far down the list scrolls its card into view at once', async ({ page }) => {
		await ready(page);
		await page.getByRole('button', { name: 'Browse currencies' }).click();
		const dialog = page.getByRole('dialog', { name: 'Browse currencies' });
		await dialog.getByRole('searchbox', { name: 'Search currencies' }).fill('Rhodesian');
		const rhd = dialog.getByRole('article', { name: 'Rhodesian Dollar' });
		// Its successor is well past the cards drawn so far, whose heights are only estimated.
		await rhd.getByRole('button', { name: 'ZWF' }).click();
		const zwl = dialog.locator('[data-id="X-ZWF"]');
		await expect(zwl).toBeFocused();
		await expect(zwl).toBeInViewport({ ratio: 0.5 });
	});

	test('cards link to their lineage, their country and their details', async ({ page }) => {
		await ready(page);
		await page.getByRole('button', { name: 'Browse currencies' }).click();
		const dialog = page.getByRole('dialog', { name: 'Browse currencies' });
		await dialog.getByRole('searchbox', { name: 'Search currencies' }).fill('Deutsche');
		const dem = dialog.getByRole('article', { name: 'Deutsche Mark' });
		// Region, status and type are shown.
		await expect(dem.getByRole('list', { name: 'Classification' })).toHaveText(
			/Europe\s*Historical\s*National/
		);
		await expect(dem.getByText('W Europe', { exact: true })).toBeVisible();
		// Clicking text in the card doesn't choose it.
		await dem.getByRole('heading').click();
		await expect(dialog).toBeVisible();

		// A successor jumps to its card (clearing the search that hides it).
		await dem.getByRole('button', { name: 'EUR' }).click();
		await expect(dialog.getByRole('article', { name: 'Euro', exact: true })).toBeFocused();

		// An issuer filters to that country's currencies.
		await dialog.getByRole('searchbox', { name: 'Search currencies' }).fill('mark');
		await dem.getByRole('button', { name: 'Germany', exact: true }).click();
		await expect(dialog.getByLabel('Country')).toHaveValue('DE');
		await expect(dialog.getByRole('article', { name: 'Japanese Yen' })).toHaveCount(0);

		// The detail view: history from Wikipedia, credited, and cited changeovers.
		await dialog.getByRole('button', { name: 'Details of Deutsche Mark' }).click();
		await expect(dialog.getByRole('heading', { name: 'Deutsche Mark', level: 3 })).toBeFocused();
		await expect(dialog.getByText(/From Wikipedia,/)).toContainText('CC BY-SA 4.0');
		await expect(
			dialog.getByRole('link', { name: /Council Regulation \(EC\) No 2866\/98/ })
		).toBeVisible();
		await expect(dialog.getByText(/1 Deutsche Mark coin:/)).toContainText('Wikimedia Commons');
		// Germany has no currency of its own today, so its last one shows its flag; the gallery
		// also has the banknote and coin, each credited.
		// The pictures show inline, the chosen one large; it opens the lightbox at that picture.
		const pictures = dialog.getByRole('group', { name: 'Pictures' });
		await expect(pictures.getByRole('button')).toHaveCount(3);
		await pictures.getByRole('button', { name: 'Coin: 1 Deutsche Mark coin' }).click();
		await dialog.getByRole('button', { name: 'View larger: Coin, 1 Deutsche Mark coin' }).click();
		const gallery = page.getByRole('dialog', { name: /^Pictures Deutsche Mark/ });
		await expect(gallery).toContainText('Wikimedia Commons');
		await expect(
			gallery.getByRole('button', { name: 'Coin: 1 Deutsche Mark coin' })
		).toHaveAttribute('aria-pressed', 'true');
		await gallery.getByRole('button', { name: 'Flag: Flag of Germany' }).click();
		await expect(gallery).toContainText('flag-icons');
		await page.keyboard.press('Escape');
		await expect(gallery).toBeHidden();
		await expect(dialog).toBeVisible();
		// A linked currency opens its own details.
		// Each with the year of the changeover: the mark became the euro in 1999.
		await dialog.getByRole('button', { name: 'Euro (EUR, 1999)' }).click();
		await expect(dialog.getByRole('heading', { name: 'Euro', level: 3 })).toBeFocused();
		// Its predecessors lead with the most relevant one: the ECU, replaced at 1:1.
		await expect(dialog.locator('dd').filter({ hasText: '(XEU,' }).first()).toHaveText(
			/^European Currency Unit \(XEU, 1999\), Andorran Peseta \(ADP, 1999\)/
		);
		await dialog.getByRole('button', { name: 'All currencies' }).click();
		await expect(dialog.getByRole('button', { name: 'Details of Deutsche Mark' })).toBeFocused();
	});

	test('details say what a currency is divided into, with symbols and sources', async ({
		page
	}) => {
		await ready(page, '/?from=GBP&to=USD&amount=100');
		await page.getByRole('button', { name: 'Browse currencies' }).click();
		const dialog = page.getByRole('dialog', { name: 'Browse currencies' });
		await dialog.getByRole('searchbox').fill('GBP');
		await dialog.getByRole('button', { name: 'Details of British Pound', exact: true }).click();
		const units = dialog.locator('.units');
		await expect(units).toContainText('Until 1970: 20 shillings (s), each of 12 pence (d)');
		await expect(units).toContainText('Since 1971: 100 pence (p)');
		await expect(dialog.getByRole('heading', { name: 'Sub-units' })).toBeVisible();
		// Its banknotes, from the infobox: in common use, then rarely used.
		const notes = dialog.locator('.denominations').first();
		await expect(notes).toContainText('£5, £10, £20, £50');
		await expect(notes).toContainText('Rarely used: £1, £100');
	});

	test('commemorative notes have a heading of their own (R-127)', async ({ page }) => {
		await ready(page, '/?from=HKD&to=USD&amount=100');
		await page.getByRole('button', { name: 'Browse currencies' }).click();
		const dialog = page.getByRole('dialog', { name: 'Browse currencies' });
		await dialog.getByRole('searchbox').fill('HKD');
		await dialog.getByRole('button', { name: 'Details of Hong Kong Dollar', exact: true }).click();
		await expect(dialog.locator('.denominations').first()).toContainText('Commemorative: HK$150');
	});

	test('a sub-unit period lists each of its sources (R-074)', async ({ page }) => {
		await ready(page, '/?from=X-SER&fromYear=1800&to=USD&amount=1');
		await page.getByRole('button', { name: 'Browse currencies' }).click();
		const dialog = page.getByRole('dialog', { name: 'Browse currencies' });
		await dialog.getByRole('searchbox').fill('riksdaler');
		await dialog
			.getByRole('button', { name: /^Details of Swedish riksdaler/ })
			.first()
			.click();
		await expect(dialog.getByText('48 skilling = 576 rundstycken')).toBeVisible();
		await expect(
			dialog.getByRole('link', { name: 'Wikipedia (Swedish), “Skilling”' })
		).toHaveAttribute('href', 'https://sv.wikipedia.org/wiki/Skilling');
	});

	test('links reach cards not loaded yet, also after leaving the details', async ({ page }) => {
		await ready(page);
		await page.getByRole('button', { name: 'Browse currencies' }).click();
		const dialog = page.getByRole('dialog', { name: 'Browse currencies' });
		// Common currencies come first, as in the picker.
		await expect(dialog.getByRole('article').first()).toHaveAccessibleName('US Dollar');
		// Load further cards, open one's details and go back: its card is still there.
		const euro = dialog.getByRole('article', { name: 'Euro', exact: true });
		await euro.getByRole('button', { name: 'XEU' }).click();
		const ecu = dialog.getByRole('article', { name: 'European Currency Unit' });
		await expect(ecu).toBeFocused();
		await ecu.getByRole('button', { name: /^Details/ }).click();
		await dialog.getByRole('button', { name: 'All currencies' }).click();
		await expect(ecu.getByRole('button', { name: /^Details/ })).toBeFocused();
		await expect(ecu).toBeInViewport();
	});

	test('sorts either way', { tag: '@mobile' }, async ({ page }) => {
		await ready(page);
		await page.getByRole('button', { name: 'Browse currencies' }).click();
		const dialog = page.getByRole('dialog', { name: 'Browse currencies' });
		await showFilters(dialog);
		const direction = dialog.getByRole('button', { name: 'Reverse the order' });
		await expect(direction).toBeDisabled();
		await dialog.getByLabel('Sort', { exact: true }).selectOption('Number of countries');
		await expect(dialog.getByRole('article').first()).toHaveAccessibleName('Euro');
		await dialog.getByLabel('Sort', { exact: true }).selectOption('Code');
		await expect(dialog.getByRole('article').first()).toHaveAccessibleName('Andorran Peseta');
		await direction.click();
		await expect(dialog.getByRole('article').first()).toHaveAccessibleName(/^Zimbabwe/);
	});

	test('opens from a picker for that side', async ({ page }) => {
		await ready(page);
		await page.getByRole('button', { name: /Source currency/ }).click();
		await page.getByRole('button', { name: /Browse all currencies/ }).click();
		const dialog = page.getByRole('dialog', { name: 'Browse currencies' });
		// The side it was opened for is the emphasised button on each card.
		await expect(
			dialog.getByRole('article', { name: 'British Pound' }).locator('button.primary')
		).toHaveText(/As source/);
		await page.keyboard.press('Escape');
		await expect(dialog).toBeHidden();
	});
});

test.describe('reliability flyouts', () => {
	test('explain a rating and the legend', async ({ page }) => {
		await ready(page, '/?from=CHF&fromYear=1886&to=USD&amount=100');
		await expect(page.getByText(/≈/)).toBeVisible();
		// The result's badge says which inputs set its rating.
		await page
			.locator('.result')
			.getByRole('button', { name: /reliability of this result/ })
			.click();
		const fly = page.getByRole('dialog', { name: /reliability of this result/ });
		await expect(fly).toContainText('Set by its weakest steps');
		await expect(fly).toContainText(/exchange rate|consumer prices/);
		await page.keyboard.press('Escape');
		await expect(fly).toBeHidden();

		// A legend square lists the years at that level, and why.
		const key = page
			.locator('#from-pin-range')
			.locator('..')
			.getByRole('button', {
				name: /^Uncertain: which years/
			});
		await key.click();
		const legend = page.getByRole('dialog', { name: /^Uncertain: which years/ });
		await expect(legend).toContainText(/1\d{3}–1\d{3}/);
		await page.keyboard.press('Escape');
	});
});

test.describe('favorites, recents and the last conversion (S2, U5)', () => {
	test('remembers them across visits', async ({ page }) => {
		await ready(page);
		// A recent currency, picked in the quick picker.
		await page.getByRole('button', { name: /Target currency/ }).click();
		const search = page.getByRole('combobox', { name: 'Search currencies' });
		await search.fill('yen');
		await search.press('Enter');
		await copyLink(page);
		await expect(page).toHaveURL(/to=JPY/);

		// A favorite, starred in the browse dialog.
		await page.getByRole('button', { name: 'Browse currencies' }).click();
		const dialog = page.getByRole('dialog', { name: 'Browse currencies' });
		await dialog.getByRole('searchbox', { name: 'Search currencies' }).fill('CHF');
		const star = dialog.getByRole('button', { name: 'Favorite Swiss Franc' });
		await star.click();
		await expect(star).toHaveAttribute('aria-pressed', 'true');
		await page.keyboard.press('Escape');
		// Closing takes its history entry off; wait for that before loading the page again.
		await expect(dialog).toBeHidden();
		await historySettled(page);

		// A visit without a link restores the last conversion, and the picker lists
		// favorites and recents first.
		await ready(page);
		await expect(page.getByRole('button', { name: /Target currency/ })).toContainText('JPY');
		await page.getByRole('button', { name: /Source currency/ }).click();
		const list = page.getByRole('listbox', { name: 'Source currency' });
		await expect(list.getByRole('presentation').first()).toHaveText('Favorites');
		await expect(list.getByRole('option').first()).toContainText('CHF');
		await expect(list.getByText('Recent', { exact: true })).toBeVisible();

		// A link still wins over the remembered conversion.
		await ready(page, '/?from=GBP&to=USD&amount=10');
		await expect(page.getByRole('button', { name: /Target currency/ })).toContainText('USD');
	});
});

test.describe('settings (U3, U6, U9)', () => {
	test('applies and keeps the theme and number format', async ({ page }) => {
		await ready(page, '/?from=USD&to=EUR&amount=1234.5');
		await page.getByRole('button', { name: 'Settings' }).click();
		const dialog = page.getByRole('dialog', { name: 'Settings' });
		await dialog.getByRole('radio', { name: 'Dark' }).check();
		await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
		await dialog.getByLabel('Number format').selectOption('de-DE');
		await page.keyboard.press('Escape');
		await expect(page.getByLabel('Amount in US Dollar')).toHaveValue('1.234,5');

		await ready(page, '/?from=USD&to=EUR&amount=1234.5');
		await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
		await expect(page.getByLabel('Amount in US Dollar')).toHaveValue('1.234,5');
		// The theme toggle in the header switches straight back.
		await page.getByRole('button', { name: 'Use light theme' }).click();
		await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
	});

	test('writes the ryō in bu and shu, and reads them typed (R-038)', async ({ page }) => {
		await ready(page, '/?from=X-JPR&fromYear=1850&to=USD&amount=2.8125');
		const ryo = page.getByLabel('Amount in Japanese ryō');
		await expect(ryo).toHaveValue('2 3bu 1shu');
		await expect(page.getByText('2 3bu 1shu = 2 + 3/4 + 1/16 = 2.8125 ryō')).toBeVisible();
		await ryo.fill('1 2bu');
		await ryo.press('Enter');
		await expect(page.getByText('1 2bu = 1 + 2/4 = 1.5 ryō')).toBeVisible();
		await expect(page.getByLabel('Amount in US Dollar')).not.toHaveValue('');
		if (process.env.SHOT) await page.screenshot({ path: process.env.SHOT, fullPage: true });
	});

	test('reads a thaler in the groschen of its year (R-074)', async ({ page }) => {
		await ready(page, '/?from=X-DET&fromYear=1850&to=USD&amount=1.5');
		const thaler = page.getByLabel('Amount in Prussian thaler and Vereinsthaler');
		await expect(thaler).toHaveValue('1 15sgr');
		await thaler.fill('2 10sgr 6pf');
		await thaler.press('Enter');
		await expect(
			page.getByText('2 10sgr 6pf = 2 + 10/30 + 6/360 = 2.35 thalers', { exact: false })
		).toBeVisible();
		await expect(page.getByLabel('Amount in US Dollar')).not.toHaveValue('');
		if (process.env.SHOT) await page.screenshot({ path: process.env.SHOT, fullPage: true });
	});

	test('reads contos of réis and writes réis by the thousand (R-075)', async ({ page }) => {
		await ready(page, '/?from=X-PTR&fromYear=1850&to=USD&amount=1');
		await page.getByLabel('Amount in Portuguese real').fill('2 contos');
		await page.getByLabel('Amount in Portuguese real').press('Enter');
		await expect(page.getByText('2 contos = 2,000$000', { exact: false })).toBeVisible();
		await expect(page.getByLabel('Amount in US Dollar')).not.toHaveValue('');
		if (process.env.SHOT) await page.screenshot({ path: process.env.SHOT, fullPage: true });
	});

	test('reads guineas at the year’s value, with its source and tier', async ({ page }) => {
		await ready(page, '/?from=GBP&fromYear=1700&to=GBP&toYear=1800&amount=1');
		const pounds = page.getByLabel('Amount in British Pound').first();
		await pounds.fill('5 guineas');
		await expect(
			page.getByText(
				'In 1700 a guinea was worth £1 1s 6d (the rate the revenue took it at): 5 guineas = £5 7s 6d. Tier B, Secondary.'
			)
		).toBeVisible();
		await expect(page.getByRole('link', { name: /Shaw, W\. A\. \(1895\).*p\. 226/ })).toBeVisible();
		// No value for the guinea before it was struck, in 1663.
		await ready(page, '/?from=GBP&fromYear=1650&to=USD&amount=1');
		await page.getByLabel('Amount in British Pound').fill('5 gns');
		await expect(
			page.getByText(/No value for the guinea in 1650: sources give one for 1663–/)
		).toBeVisible();
	});

	test('writes old money its own way or in decimals', async ({ page }) => {
		await ready(page, '/?from=GBP&fromYear=1950&to=USD&amount=2.375');
		const pounds = page.getByLabel('Amount in British Pound');
		await expect(pounds).toHaveValue('2 7s 6d');
		await expect(page.locator('.summary')).toContainText('£2 7s 6d');
		await expect(page.getByText('£2 7s 6d = 2 + 7/20 + 6/240 = 2.375 pounds')).toBeVisible();

		await page.getByRole('button', { name: 'Settings' }).click();
		const dialog = page.getByRole('dialog', { name: 'Settings' });
		await dialog.getByRole('radio', { name: /^Standard/ }).check();
		await page.keyboard.press('Escape');
		await expect(pounds).toHaveValue('2.375');
		await expect(page.locator('.summary')).not.toContainText('7s 6d');

		// Kept, and shillings are still read.
		await ready(page, '/?from=GBP&fromYear=1950&to=USD&amount=2.375');
		await expect(pounds).toHaveValue('2.375');
		await expect(page.getByLabel('Amount in US Dollar')).not.toHaveValue('');
		const before = await page.getByLabel('Amount in US Dollar').inputValue();
		await pounds.fill('1');
		await expect(page.getByLabel('Amount in US Dollar')).not.toHaveValue(before);
		await pounds.fill('£2/7/6');
		await expect(page.getByLabel('Amount in US Dollar')).toHaveValue(before);
		await copyLink(page);
		await expect(page).toHaveURL(/amount=2\.375/);
	});

	test('picks the method by default, and shows which one it used', async ({ page }) => {
		// Lebanon has no price index before 1980, so only converting first gives a result.
		await ready(page, '/?from=LBP&fromYear=1960&to=USD&amount=1000');
		const method = page.getByRole('group', { name: 'Method' });
		await expect(method.getByRole('radio', { name: 'Most accurate' })).toBeChecked();
		await expect(page.locator('.summary')).toContainText('USD at today’s prices');
		await expect(page.locator('#from-pin-range')).not.toContainText('No data');
		await expect(method.locator('label.in-use')).toHaveCount(1);
		await expect(method.locator('label.in-use')).toContainText('Convert, then inflate');
		await expect(method.locator('label.in-use')).toContainText('(in use)');
		await expect(page.getByText(/^Using convert, then inflate/)).toBeVisible();
		await copyLink(page);
		await expect(page).not.toHaveURL(/method=/);

		// Choosing a method puts it in the link.
		await method.getByRole('radio', { name: 'Inflate, then convert' }).check();
		await copyLink(page);
		await expect(page).toHaveURL(/method=itc/);
		// The better one is still pointed out.
		await expect(method.locator('label.in-use')).toHaveCount(0);
		await expect(method.locator('label', { has: page.locator('.suggested') })).toContainText(
			'Convert, then inflate'
		);

		await page.getByRole('button', { name: 'Settings' }).click();
		const dialog = page.getByRole('dialog', { name: 'Settings' });
		await expect(dialog.getByRole('group', { name: 'Theme' })).toBeVisible();
		await expect(dialog.getByText(/method/i)).toHaveCount(0);
	});

	test('narrows the pickers to a minimum reliability', async ({ page }) => {
		await ready(page, '/?from=DEM&fromYear=1955&to=USD');
		await page.getByRole('button', { name: 'Settings' }).click();
		await page
			.getByRole('dialog', { name: 'Settings' })
			.getByLabel('Currencies in lists')
			.selectOption('A');
		await page.keyboard.press('Escape');
		await page.getByRole('button', { name: /Source currency/ }).click();
		await expect(page.getByText(/currencies in use in 1955 with data rated A/)).toBeVisible();
	});
});

test.describe('accessibility audit (M3 exit, N2)', () => {
	const audit = async (page: Page, what: string, include?: string) => {
		let axe = wcag(page);
		if (include) axe = axe.include(include);
		// The currency lists built ahead: inert until opened, and audited then.
		axe = axe.exclude('.panel.closed');
		const { violations } = await axe.analyze();
		expect(
			violations.map((v) => `${what}: ${v.id} (${v.nodes.map((n) => n.target).join(' ')})`)
		).toEqual([]);
	};

	// One test a screen, so they spread over the workers: each audit takes seconds.
	const screens: [string, (page: Page) => Promise<void>][] = [
		[
			'converter',
			async (page) => {
				await ready(page, '/?from=DEM&fromYear=1975&to=USD&amount=100');
				await expect(page.getByText(/≈/)).toBeVisible();
				await audit(page, 'converter');
			}
		],
		[
			'long tracks',
			async (page) => {
				// Both sides on long tracks: their labelled years and drawn thumbs.
				await ready(page, '/?from=GBP&fromYear=1450&to=XRD&toYear=44BCE&amount=100');
				await expect(page.locator('.pin').nth(1).locator('.tick').first()).toBeVisible();
				await audit(page, 'long tracks');
			}
		],
		[
			'months and shillings',
			async (page) => {
				await ready(page, '/?from=ARA&fromYear=1989-07&to=GBP&toYear=1950&amount=1000');
				await page.locator('.pin-slot summary').filter({ hasText: 'Month' }).click();
				await expect(page.getByRole('group', { name: 'Month for the source' })).toBeVisible();
				await audit(page, 'months and shillings');
			}
		],
		[
			'days',
			async (page) => {
				await ready(page, '/?from=X-DEP&fromYear=1923-11-15&to=USD&amount=1000');
				await page.locator('.pin-slot summary').filter({ hasText: 'Month' }).click();
				await page.locator('.pin-slot summary').filter({ hasText: 'Day' }).click();
				await expect(page.getByRole('group', { name: 'Day for the source' })).toBeVisible();
				await audit(page, 'days');
			}
		],
		[
			'picker',
			async (page) => {
				await ready(page, '/?from=X-DEP&fromYear=1923-11-15&to=USD&amount=1000');
				await page.getByRole('button', { name: /Source currency/ }).click();
				// Just the open picker: the rest of the page is audited above, and targets the
				// popup covers for now (the slider) would otherwise count as too small.
				await audit(page, 'picker', '.picker');
			}
		],
		[
			'browse',
			async (page) => {
				await ready(page, '/?from=X-DEP&fromYear=1923-11-15&to=USD&amount=1000');
				await page.getByRole('button', { name: 'Browse currencies' }).click();
				await expect(page.getByRole('article').first()).toBeVisible();
				await showFilters(page.getByRole('dialog', { name: 'Browse currencies' }));
				await audit(page, 'browse');
			}
		],
		[
			'details',
			async (page) => {
				await ready(page, '/?from=X-DEP&fromYear=1923-11-15&to=USD&amount=1000');
				await page.getByRole('button', { name: 'Browse currencies' }).click();
				// In the dialog: the main screen has such a button too, behind it.
				await page
					.getByRole('dialog', { name: 'Browse currencies' })
					.getByRole('button', { name: /^Details of / })
					.first()
					.click();
				await expect(page.getByText(/From Wikipedia,|No article found/)).toBeVisible();
				await expect(page.getByRole('heading', { name: 'Changeovers' })).toBeVisible();
				await audit(page, 'details');
			}
		],
		[
			'settings',
			async (page) => {
				await ready(page, '/?from=X-DEP&fromYear=1923-11-15&to=USD&amount=1000');
				await page.getByRole('button', { name: 'Settings' }).click();
				await audit(page, 'settings');
			}
		]
	];
	for (const scheme of ['light', 'dark'] as const) {
		for (const [name, open] of screens) {
			test(
				`passes axe WCAG 2.2 AA: ${name} (${scheme})`,
				// @a11y: a CI job of its own (.github/workflows/ci.yml).
				{ tag: ['@mobile', '@a11y'] },
				async ({ page }) => {
					await page.emulateMedia({ colorScheme: scheme });
					await open(page);
				}
			);
		}
	}
});

test('a currency still in use lists the ones that split off from it in its details, not on its card', async ({
	page
}) => {
	await ready(page);
	await page.getByRole('button', { name: 'Browse currencies' }).click();
	const dialog = page.getByRole('dialog', { name: 'Browse currencies' });
	await dialog.getByRole('searchbox').fill('GBP');
	const card = dialog
		.getByRole('article')
		.filter({ has: page.getByRole('heading', { name: 'British Pound', exact: true }) });
	await expect(card).not.toContainText('Became');
	await card.getByRole('button', { name: 'Details of British Pound' }).click();
	await expect(dialog.getByText('Split off', { exact: true })).toBeVisible();
	await dialog.getByRole('button', { name: /^Sri Lankan Rupee \(LKR, 1872\)/ }).click();
	await expect(dialog.getByRole('heading', { name: 'Sri Lankan Rupee', level: 3 })).toBeFocused();
});

/** Browse, open at the top of its grid, with the first cards made. */
async function openGrid(page: Page) {
	await ready(page);
	await page.getByRole('button', { name: 'Browse currencies' }).click();
	const dialog = page.getByRole('dialog', { name: 'Browse currencies' });
	const cards = dialog.locator('.grid article[data-id]');
	await expect(cards.first()).toBeVisible();
	const all = await dialog.locator('.grid > li').count();
	expect(all).toBeGreaterThan(200);
	return { dialog, cards, all };
}

test(
	'the grid, left idle, has cards only near the view',
	// @grid: a CI job of its own (.github/workflows/ci.yml).
	{ tag: ['@mobile', '@grid'] },
	async ({ page }) => {
		const { cards, all } = await openGrid(page);
		await page.waitForTimeout(3000);
		expect(await cards.count()).toBeLessThan(all / 4);
	}
);

// The whole grid is scrolled through, a screen at a time, in parts that spread over the workers:
// it is the longest test, and grows with the catalog. A part is a run of cards, not of pixels: the
// placeholders' heights are estimates, so the grid grows as its cards are made.
// Each part is scrolled on a desktop or on a phone, by turns: between them every card is seen once.
const GRID_PARTS = 4;
for (let part = 0; part < GRID_PARTS; part++) {
	test(
		`scrolled through, the grid has no card missing in view (part ${part + 1} of ${GRID_PARTS})`,
		{ tag: ['@mobile', '@grid'] },
		async ({ page, isMobile }) => {
			test.skip(isMobile !== (part % 2 === 1), 'Scrolled in the other project');
			test.slow();
			const { dialog, cards, all } = await openGrid(page);
			// What is in view is cards, the grid never moves by itself, and those gone far off are
			// placeholders again.
			const seen = await dialog.evaluate(
				async (d, { part, parts }) => {
					const box = [...d.querySelectorAll<HTMLElement>('*')].find((e) =>
						/auto|scroll/.test(getComputedStyle(e).overflowY)
					)!;
					const frame = () =>
						new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
					const v = box.getBoundingClientRect();
					const items = [...box.querySelectorAll<HTMLElement>('.grid > li')];
					const inView = (li: HTMLElement) => {
						const r = li.getBoundingClientRect();
						return r.bottom > v.top && r.top < v.bottom;
					};
					const empty = () =>
						[...box.querySelectorAll<HTMLElement>('.grid > li.slot')].filter(inView).length;
					const first = Math.floor((part * items.length) / parts);
					const own = items.slice(first, Math.floor(((part + 1) * items.length) / parts));
					const unseen = new Set(own);
					const last = own.at(-1)!;
					// A later part jumps to its first card. The cards made around it take their own
					// heights, which can move it: brought back to the top until they are all made (on a
					// busy machine, long after those in view) and it stays there.
					let y = 0;
					if (part > 0) {
						const above = () =>
							[...box.querySelectorAll<HTMLElement>('.grid > li.slot')].some((li) => {
								const { bottom } = li.getBoundingClientRect();
								return bottom <= v.top && bottom > v.top - 2 * box.clientHeight;
							});
						const until = performance.now() + 30_000;
						for (let still = 0; still < 5 && performance.now() < until;) {
							const off = own[0]!.getBoundingClientRect().top - v.top;
							box.scrollTop += off;
							still = Math.abs(off) < 1 && !above() ? still + 1 : 0;
							await frame();
						}
						y = box.scrollTop;
					}
					let moved = 0;
					let missing = 0;
					// A whole screen at a time, so each part of the grid is in view once. At each stop
					// the cards in view have two frames and 100 ms to be made, as long as they need and
					// no more, then two frames more in which the grid must not move.
					for (; y < box.scrollHeight; y += box.clientHeight) {
						box.scrollTop = y;
						await frame();
						const until = performance.now() + 100;
						while (empty() && performance.now() < until) await frame();
						await frame();
						moved = Math.max(
							moved,
							Math.abs(box.scrollTop - Math.min(y, box.scrollHeight - box.clientHeight))
						);
						missing += empty();
						for (const li of unseen)
							if (!li.classList.contains('slot') && inView(li)) unseen.delete(li);
						// The last part goes on to the very end, past its last card.
						if (part < parts - 1 && last.getBoundingClientRect().bottom <= v.bottom) break;
					}
					return { moved, missing, unseen: unseen.size };
				},
				{ part, parts: GRID_PARTS }
			);
			expect(seen.missing).toBe(0);
			// Every card of this part came into view, so between them the parts miss none.
			expect(seen.unseen).toBe(0);
			// Less than a pixel: a scroll position can be a fraction of one.
			expect(seen.moved).toBeLessThan(1);
			expect(await cards.count()).toBeLessThan(all / 4);
		}
	);
}
