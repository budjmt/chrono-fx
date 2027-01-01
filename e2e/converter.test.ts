import { expect, test, type Page } from '@playwright/test';
import {
	copyLink,
	lastYearly,
	pricesWithoutRate,
	PROVIDERS,
	stubLiveRates,
	yearSettled
} from './helpers.js';

test.describe('converter (M1)', () => {
	test.beforeEach(async ({ page }) => stubLiveRates(page));

	test('shows a default conversion', async ({ page }) => {
		await page.goto('/');
		await expect(page.getByRole('heading', { level: 1 })).toHaveText('ChronoFX');
		await expect(page.getByLabel('Amount in US Dollar')).toHaveValue('100');
		await expect(page.getByLabel('Amount in Euro')).not.toHaveValue('');
		await expect(page.getByText(/^Rates: /)).toBeVisible();
	});

	test('picks a currency by search; the URL changes only on "Copy link"', async ({ page }) => {
		await page.goto('/');
		await page.getByRole('button', { name: /Target currency/ }).click();
		const search = page.getByRole('combobox', { name: 'Search currencies' });
		await search.fill('yen');
		await search.press('Enter');
		await expect(page.getByRole('button', { name: /Target currency/ })).toContainText('JPY');
		await expect(page).not.toHaveURL(/to=JPY/);
		await copyLink(page);
		await expect(page).toHaveURL(/to=JPY/);
	});

	test('draws the cifrão and the cedi with the app’s own font', async ({ page }) => {
		await page.goto('/?from=PTE&to=GHS&amount=250.5');
		await expect(page.locator('.summary .sym').first()).toBeVisible();
		await page.evaluate(() => document.fonts.ready);
		// The fonts the browser really used: a sign another font also has could come from that one.
		const cdp = await page.context().newCDPSession(page);
		await cdp.send('DOM.enable');
		await cdp.send('CSS.enable');
		const fontsOf = async (selector: string) => {
			const { root } = await cdp.send('DOM.getDocument');
			const { nodeIds } = await cdp.send('DOM.querySelectorAll', {
				nodeId: root.nodeId,
				selector
			});
			return Promise.all(
				nodeIds.map(async (nodeId) =>
					(await cdp.send('CSS.getPlatformFontsForNode', { nodeId })).fonts.map((f) => f.familyName)
				)
			);
		};
		for (const selector of ['.summary .sym', '.trigger .badge.compact'])
			await expect(async () => {
				const used = await fontsOf(selector);
				expect(used.length).toBeGreaterThanOrEqual(2);
				for (const fonts of used) expect(fonts).toContain('Chrono Derived Signs');
			}).toPass({ timeout: 5000 });
	});

	test('goes back and forward through copied links', async ({ page }) => {
		await page.goto('/?from=GBP&to=USD&amount=10');
		const source = page.getByRole('button', { name: /Source currency/ });
		await expect(source).toContainText('GBP');
		await page.getByLabel('Amount in British Pound').fill('20');
		await copyLink(page);
		await expect(page).toHaveURL(/amount=20/);
		await page.getByRole('button', { name: 'Swap source and target' }).click();
		await copyLink(page);
		await expect(page).toHaveURL(/from=USD&to=GBP/);

		await page.goBack();
		await expect(source).toContainText('GBP');
		await expect(page.getByLabel('Amount in British Pound')).toHaveValue('20');
		await page.goBack();
		await expect(page).toHaveURL(/amount=10$/);
		await expect(page.getByLabel('Amount in British Pound')).toHaveValue('10');
		await page.goForward();
		await page.goForward();
		await expect(source).toContainText('USD');
		// After a reload too, and without adding entries of its own.
		await page.reload();
		// The prerendered page is USD→EUR too: wait for the app, which must be there to hear "back".
		await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
		await expect(source).toContainText('USD');
		await page.goBack();
		await expect(source).toContainText('GBP');
		await expect(page.getByLabel('Amount in British Pound')).toHaveValue('20');
	});

	test('goes back to the first page, whose address names no conversion', async ({ page }) => {
		await page.goto('/');
		await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
		const target = page.getByRole('button', { name: /Target currency/ });
		await target.click();
		const search = page.getByRole('combobox', { name: 'Search currencies' });
		await search.fill('yen');
		await search.press('Enter');
		await copyLink(page);
		await page.goBack();
		await expect(page).not.toHaveURL(/to=/);
		await expect(target).toContainText('EUR');
		await page.goForward();
		await expect(target).toContainText('JPY');
	});

	test('supports editing the target amount and swapping', async ({ page }) => {
		await page.goto('/?from=GBP&to=USD&amount=10');
		// The prerendered page is USD→EUR until hydration applies the URL; wait for it.
		await expect(page.getByRole('button', { name: /Source currency/ })).toContainText('GBP');
		const target = page.getByLabel('Amount in US Dollar');
		await target.fill('50');
		await copyLink(page);
		await expect(page).toHaveURL(/toAmount=50/);
		const source = page.getByLabel('Amount in British Pound');
		await expect(source).not.toHaveValue('10');

		await page.getByRole('button', { name: 'Swap source and target' }).click();
		// The amount stays where it was typed, and the conversion runs the other way.
		await expect(page.getByLabel('Amount in British Pound')).toHaveValue('50');
		await copyLink(page);
		await expect(page).toHaveURL(/from=USD&to=GBP&toAmount=50/);
	});

	test('restores state from the URL', async ({ page }) => {
		await page.goto('/?from=EUR&to=CHF&amount=250');
		await expect(page.getByRole('button', { name: /Source currency/ })).toContainText('EUR');
		await expect(page.getByLabel('Amount in Euro')).toHaveValue('250');
	});

	test('explains the calculation', async ({ page }) => {
		await page.goto('/?from=EUR&to=GBP&amount=1');
		await page.locator('.explanation .toggle').click();
		await expect(page.getByText(/cross rate via USD/)).toBeVisible();
	});

	test('uses live rates once they arrive', async ({ page }) => {
		await page.goto('/');
		await expect(page.getByLabel('Amount in Euro')).toHaveValue('50.00');
		await expect(page.getByText(/^Rates: Frankfurter/)).toBeVisible();
	});

	test('shows live rates without waiting for a provider that doesn’t answer', async ({ page }) => {
		await page.route(/ratesudan\.com/, () => {});
		const asked = page.waitForRequest(/ratesudan\.com/);
		await page.goto('/');
		await asked;
		await expect(page.getByLabel('Amount in Euro')).toHaveValue('50.00');
	});

	test('names the sources the result uses, and only those', async ({ page }) => {
		await page.goto('/?from=GBP&fromYear=1950&to=USD&toYear=1975&amount=1&method=itc');
		const used = page.locator('footer .rates');
		await expect(used.filter({ hasText: /^\s*Rates: .*, 1975/ })).toBeVisible();
		await expect(used.filter({ hasText: /^\s*Prices: / })).toBeVisible();
		await expect(used.filter({ hasText: 'Frankfurter' })).toHaveCount(0);
		// A name leads to its entry among all sources.
		await used.getByRole('link').first().click();
		await expect(page.locator('details.sources')).toHaveAttribute('open', '');
	});

	test('has a methodology section', async ({ page }) => {
		await page.goto('/');
		await page.locator('#methodology summary').click();
		await expect(page.locator('#methodology')).toContainText('Two orders, two questions');
	});

	test('flags a selected currency whose live rate is missing', async ({ page }) => {
		await page.unrouteAll();
		await stubLiveRates(page, ['GBP']);
		await page.goto('/?from=GBP&to=EUR');
		await expect(page.getByText(/Live rate unavailable for GBP/)).toBeVisible();
	});

	test('falls back to the bundled snapshot with a notice when providers are unreachable', async ({
		page
	}) => {
		await page.unrouteAll();
		await page.route(PROVIDERS, (route) => route.abort());
		await page.goto('/');
		await expect(page.getByText(/Couldn[’']t fetch live rates/)).toBeVisible();
		await expect(page.getByLabel('Amount in Euro')).not.toHaveValue('');
	});
});

test.describe('time dimension (M2)', () => {
	test.beforeEach(async ({ page }) => stubLiveRates(page));

	test('restores a pinned conversion and explains it step by step', async ({ page }) => {
		await page.goto('/?from=DEM&fromYear=1975&to=USD&toYear=2020&amount=100');
		await expect(page.locator('.summary')).toContainText('DEM at 1975 prices');
		await expect(page.locator('.summary')).toContainText('USD at 2020 prices');
		await page.locator('.explanation .toggle').click();
		const steps = page.locator('.explanation li');
		await expect(steps.nth(0)).toContainText('Germany consumer prices');
		await expect(steps.nth(1)).toContainText('1 EUR = 1.95583 DEM');
		await expect(
			steps.nth(1).getByRole('link', { name: 'European Central Bank, n.d.' })
		).toBeVisible();
		await expect(page.locator('.explanation .references')).toContainText('Euro conversion rates');
	});

	test('builds the currency list before it is opened, and whole again after a search', async ({
		page
	}) => {
		// The rows are made a few at a time while the browser is idle, which a busy machine seldom
		// is: this waits for them all to come, not for how fast.
		test.slow();
		await page.goto('/?from=USD&to=ZMW&amount=1');
		const rows = page.locator('#to-picker-listbox [role="option"]');
		await expect.poll(() => rows.count(), { timeout: 45_000 }).toBeGreaterThan(200);
		const list = page.getByRole('listbox', { name: 'Target currency' });
		await expect(list).toHaveCount(0);

		const trigger = page.getByRole('button', { name: /Target currency/ });
		await trigger.click();
		await expect(list.getByRole('option', { selected: true })).toContainText('ZMW');
		await expect(list.getByRole('option', { selected: true })).toBeInViewport();
		await page.getByRole('combobox', { name: 'Search currencies' }).fill('THB');
		await expect(rows).toHaveCount(1);
		await page.keyboard.press('Escape');
		await expect(list).toHaveCount(0);
		await trigger.click();
		await expect.poll(() => rows.count()).toBeGreaterThan(200);
		await expect(list.getByRole('option', { selected: true })).toContainText('ZMW');
	});

	test('pins a year and keeps it in the URL', async ({ page }) => {
		await page.goto('/?from=USD&to=EUR&amount=100');
		await page.getByRole('button', { name: 'Pin a year for the source amount' }).click();
		await copyLink(page);
		await expect(page).toHaveURL(/fromYear=1990/);
		const year = page.getByRole('spinbutton', { name: 'Year for the source amount' });
		await year.fill('1970');
		await copyLink(page);
		await expect(page).toHaveURL(/fromYear=1970/);
		await expect(page.locator('.summary')).toContainText('USD at 1970 prices');
		await page.getByRole('button', { name: /Unpin the source year/ }).click();
		await copyLink(page);
		await expect(page).not.toHaveURL(/fromYear/);
	});

	test('steps the year with arrow keys and buttons, within its range', async ({ page }) => {
		await page.goto('/?from=USD&fromYear=1970&to=EUR&amount=100');
		const year = page.getByRole('spinbutton', { name: 'Year for the source amount' });
		await expect(page.locator('#from-pin-range')).toContainText('1970');
		await year.press('ArrowUp');
		await expect(year).toHaveValue('1971');
		await year.press('PageDown');
		await expect(year).toHaveValue('1961');
		await page.locator('.side').first().getByTitle('A year earlier').click();
		await expect(year).toHaveValue('1960');
		await expect(page.locator('.summary')).toContainText('USD at 1960 prices');
		const max = await year.getAttribute('aria-valuemax');
		await year.fill(max!);
		await year.press('ArrowUp');
		await expect(year).toHaveValue(max!);
	});

	test('tells years with monthly data from those known by the year only', async ({ page }) => {
		// Indonesia's high inflation ran from 1962; only 1967 (rates alone) and 1968 have months.
		await page.goto('/?from=IDR&fromYear=1968&to=USD&amount=100');
		const side = page.locator('.side').first();
		await expect(side.locator('.spans .by-month')).toHaveCount(1);
		await expect(side.locator('.spans span:not(.by-month)')).toHaveCount(1);
		await side.getByRole('button', { name: 'Monthly data: which years' }).click();
		await expect(
			page.getByRole('dialog', { name: 'Monthly data: which years' }).locator('.years')
		).toHaveText('1967–1968');
		await expect(side.locator('.by-day')).toHaveCount(0);

		// Germany's has days too, from July 1922: marked on the slider, and in its months.
		await page.goto('/?from=X-DEP&fromYear=1922&to=USD&amount=100');
		await expect(side.locator('.spans .by-day')).toHaveCount(1);
		await expect(side.getByRole('button', { name: 'Daily data: which years' })).toBeVisible();
		await side.locator('summary').filter({ hasText: 'Month' }).click();
		const months = page.getByRole('group', { name: 'Month for the source' });
		await expect(months.locator('.by-day')).toHaveCount(6);
		await expect(months.getByRole('radio', { name: /^July 1922.*by the day too/ })).toBeEnabled();
		await expect(months.getByRole('radio', { name: /^June 1922.*by the day too/ })).toHaveCount(0);
	});

	test('opens the details of a currency named anywhere', async ({ page }) => {
		await page.goto('/?from=BRL&fromYear=1990&to=GHS&amount=100');
		const title = page.locator('#detail-title');
		await page.locator('.summary .to .currency-link').click();
		await expect(title).toHaveText('Ghanaian Cedi');
		await page.keyboard.press('Escape');
		// A name in a note, by keyboard.
		await page.locator('.substitution .currency-link', { hasText: 'Cruzeiro' }).press('Enter');
		await expect(title).toHaveText('Brazilian Cruzeiro');
		// And from one currency's history to another's.
		await page.locator('.changes .currency-link').first().click();
		await expect(title).not.toHaveText('Brazilian Cruzeiro');
	});

	test('sets the slider from a URL year below its default range', async ({ page }) => {
		await page.goto('/?from=GBP&fromYear=1850&to=USD&amount=1');
		await expect(page.locator('#from-pin-range')).toContainText('1850');
		await expect(page.getByRole('slider', { name: 'Year for the source amount' })).toHaveValue(
			'1850'
		);
	});

	test('switches calculation method (F9)', async ({ page }) => {
		await page.goto('/?from=USD&fromYear=1990&to=JPY&toYear=2020&amount=100&method=itc');
		const before = await page.locator('.summary strong').innerText();
		await expect(
			page.getByText(/Depending on the method, .* to .*the other method gives/)
		).toBeVisible();
		await page.getByRole('radio', { name: 'Convert, then inflate' }).check();
		await copyLink(page);
		await expect(page).toHaveURL(/method=cti/);
		await expect(page.locator('.summary strong')).not.toHaveText(before);
	});

	test('names the city whose prices stand in for the country (R-055)', async ({ page }) => {
		await page.goto('/?from=X-XLT&fromYear=1600&to=EUR&toYear=2020&amount=1&method=itc');
		await page.getByRole('button', { name: /How this was calculated/ }).click();
		await expect(page.getByText('Prices in Paris stand in for France’s, 1600–1797.')).toBeVisible();
	});

	test('goes through US prices when neither method has the data, and says so', async ({ page }) => {
		await page.goto('/?from=CUP&fromYear=1930&to=SAR&toYear=2020&amount=100');
		await expect(page.locator('.summary')).toContainText('SAR');
		await expect(page.getByText(/^Neither method has the data here/)).toBeVisible();
		await expect(page.getByText(/Depending on the method/)).toHaveCount(0);
		await page.getByRole('button', { name: /How this was calculated/ }).click();
		await expect(page.getByText(/US prices stand in for both currencies’ own/)).toBeVisible();
		// A method chosen outright has no such fallback.
		await page.getByRole('radio', { name: 'Inflate, then convert' }).check();
		await expect(page.getByText(/No consumer price data for Cuba/)).toBeVisible();
		await expect(page.locator('label', { has: page.locator('.suggested') })).toContainText(
			'Most accurate'
		);
	});

	test('lists currencies in use in the pinned year, with an option to show all (S3)', async ({
		page
	}) => {
		await page.goto('/?from=USD&to=EUR&toYear=1985&amount=100');
		await page.getByRole('button', { name: /Target currency/ }).click();
		const search = page.getByRole('combobox', { name: 'Search currencies' });
		await search.fill('deutsche');
		await expect(page.getByRole('option', { name: /Deutsche Mark/ })).toBeVisible();
		await search.fill('croatian kuna');
		await expect(page.getByText(/No currencies match/)).toBeVisible();
		// Clicking the label text must toggle the checkbox, not close the panel.
		await page.locator('.scope label').click();
		await expect(page.getByLabel('Show all')).toBeChecked();
		await expect(page.getByRole('option', { name: /Croatian Kuna/ })).toBeVisible();
	});

	test('shades each year by its own side’s data (U2)', async ({ page }) => {
		// A year with prices but no exchange rate: fine when converting to today...
		const { currency, year, label } = pricesWithoutRate();
		const from = `/?from=${currency}&fromYear=${year}&to=USD&amount=100`;
		await page.goto(from);
		await expect(page.locator('#from-pin-range')).toContainText(`${label} data for ${year}`);
		await expect(page.locator('.summary')).toContainText('USD at today’s prices');
		// ...but not when the other side is also pinned to that year, which needs that rate. Each
		// slider is shaded by its own side's data, so the source's shading doesn't change; the
		// result says what is missing.
		await page.goto(`${from}&toYear=${year}`);
		await expect(page.locator('#from-pin-range')).toContainText(`${label} data for ${year}`);
		await expect(page.locator('.result')).toContainText(`No ${year} exchange rate`);
	});

	test('keeps references when both sides are pinned', async ({ page }) => {
		await page.goto('/?from=DEM&fromYear=1975&to=USD&toYear=2020&amount=100');
		await page.locator('.explanation .toggle').click();
		await expect(page.locator('.explanation .references li').first()).toBeVisible();
		for (const a of await page.locator('.explanation .references a').all())
			expect((await a.innerText()).trim()).not.toBe('');
	});

	test('lists and searches all sources with context', async ({ page }) => {
		await page.goto('/');
		await page.locator('.sources summary').click();
		await expect(page.locator('.sources h3', { hasText: 'Currency changes' })).toBeVisible();
		const search = page.getByRole('searchbox', { name: 'Search sources' });
		// Every Wikipedia article counts, once, however many changes cite it.
		const count = page.locator('.sources .count');
		await expect(count).toContainText(/^\s*\d{3,} unique sources, \d{3,} citations/);
		// The year leaves out the Costa Rican real, whose article also names the peso.
		await search.fill('Costa Rican peso 1896 wikipedia');
		await expect(count).toContainText('1 unique source, ');
		await search.fill('Costa Rican peso 1896');
		// Wikipedia citations sit under one Wikipedia heading, each with its own link.
		const wiki = page.locator('#source-lineage-source-wikipedia');
		await expect(wiki.locator('.cite')).toContainText('Wikipedia');
		await expect(wiki.locator('.usage a', { hasText: 'Costa Rican peso' })).toHaveAttribute(
			'href',
			/wikipedia\.org\/wiki\/Costa_Rican_peso/
		);
		await expect(wiki.locator('.usages > li')).toHaveCount(1);
		await search.fill('price index founding');
		await expect(page.locator('.sources .context', { hasText: 'founding members' })).toBeVisible();
		// Sources carry their confidence level.
		await search.fill('Frankfurter');
		// The live rates; the yearly averages (R-183) are a source of their own.
		await expect(
			page
				.locator('.sources .cite')
				.getByRole('button', { name: 'reliability of Frankfurter (central bank blend)' })
		).toHaveAccessibleName(/^A Official/);
		await search.fill('zzzz-no-match');
		await expect(page.getByText(/No sources match/)).toBeVisible();
	});

	test('explains the reliability levels and where they apply', async ({ page }) => {
		await page.goto('/');
		await page.locator('#reliability summary').click();
		for (const label of ['Official', 'Secondary', 'Uncertain', 'Rough'])
			await expect(page.locator('#reliability')).toContainText(label);
		await expect(page.locator('#reliability')).toContainText('synthetic euro-area price index');
	});

	test('explains its terms in a glossary', async ({ page }) => {
		await page.goto('/');
		const glossary = page.locator('#glossary');
		const term = glossary.getByText('Redenomination', { exact: true });
		await expect(term).toBeHidden();
		await glossary.locator('summary').click();
		await expect(term).toBeVisible();
	});

	test('links terms in the calculation to the glossary', async ({ page }) => {
		await page.goto('/?from=DEM&fromYear=1975&to=USD&amount=50');
		await page.locator('.explanation .toggle').click();
		const entry = page.locator('#glossary-inflate');
		const link = page.locator('#explanation-steps').getByRole('link', { name: /^(In|De)flate$/ });
		await link.first().click();
		await expect(entry).toBeInViewport();
		// Again, with the address already there.
		await page.locator('#glossary summary').click();
		await expect(entry).toBeHidden();
		await link.first().click();
		await expect(entry).toBeInViewport();
	});

	test('hides currency codes in the result, and remembers it', async ({ page }) => {
		await page.goto('/?from=USD&to=EUR&amount=100');
		const summary = page.locator('.result .summary');
		await expect(summary).toContainText('USD');
		await page
			.getByRole('group', { name: 'Currency codes' })
			.getByRole('radio', { name: 'Hide' })
			.check();
		await expect(summary).not.toContainText('USD');
		await expect(summary).toContainText('$');
		await page.reload();
		await expect(summary).toBeVisible();
		await expect(summary).not.toContainText('EUR');
		await page.getByRole('button', { name: 'Settings' }).click();
		await page.getByLabel('Show the code in the result').check();
		await expect(summary).toContainText('EUR');
	});

	test(
		'keeps the options on one line, the rest in a menu where they don’t fit',
		{ tag: '@mobile' },
		async ({ page }) => {
			const method = page.getByRole('group', { name: 'Method' });
			const codes = page.getByRole('group', { name: 'Currency codes' });
			const menu = page.getByRole('button', { name: 'Display', exact: true });
			await page.setViewportSize({ width: 1280, height: 900 });
			await page.goto('/?from=GBP&fromYear=1950&to=USD&amount=100');
			await expect(method).toBeVisible();
			await expect(menu).toHaveCount(0);
			const top = async (l: typeof method) => Math.round((await l.boundingBox())!.y);
			expect(await top(codes)).toBe(await top(method));
			expect(await top(page.getByRole('group', { name: 'Amounts' }))).toBe(await top(method));

			await page.setViewportSize({ width: 390, height: 800 });
			await expect(codes).toHaveCount(0);
			await menu.click();
			await codes.getByRole('radio', { name: 'Hide' }).check();
			await expect(page.locator('.result .summary')).not.toContainText('GBP');
			await page.keyboard.press('Escape');
			await page.setViewportSize({ width: 1280, height: 900 });
			await expect(codes.getByRole('radio', { name: 'Hide' })).toBeChecked();
		}
	);

	test('names powers of ten instead of writing an exponent', async ({ page }) => {
		await page.goto('/?from=USD&to=USD&amount=1234567.89');
		const summary = page.locator('.result .summary');
		await expect(summary).toContainText(/1\.235\sM/);
		await expect(page.locator('.result')).toContainText('in full, 1,234,567.89');

		await page.goto('/?from=USD&to=USD&amount=2000000000000000000000000000000');
		await expect(summary).toContainText(/2\sQaQa/);
		const choice = page.getByRole('group', { name: 'Large numbers' });
		await choice.getByRole('radio', { name: 'Digits' }).check();
		await expect(summary).toContainText('2E30');
		await choice.getByRole('radio', { name: 'Names' }).check();
		await expect(page.locator('.result')).toContainText('quadrillion quadrillion (10³⁰)');
		const amount = page.getByLabel('Amount in US Dollar').first();
		await expect(amount).toHaveValue(/^2\sQaQa$/);
		await amount.fill('3 Bth');
		await expect(summary).toContainText(/0\.003\sMth/);
	});

	test('closes the notice about a month without data', async ({ page }) => {
		await page.goto('/?from=DEM&fromYear=1923-06&to=USD&amount=100');
		await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
		await page.getByRole('button', { name: /Source currency/ }).click();
		const search = page.getByRole('combobox', { name: 'Search currencies' });
		await search.fill('CHF');
		await search.press('Enter');
		const notice = page.getByText(/There is no monthly data for June 1923/);
		await expect(notice).toBeVisible();
		await page.getByRole('button', { name: 'Close this notice' }).click();
		await expect(notice).toBeHidden();
	});

	test('writes = between equal amounts of the same money, ≈ otherwise', async ({ page }) => {
		const sign = page.locator('.result .approx');
		await page.goto('/?from=USD&to=USD&amount=100');
		await expect(sign).toHaveText(/=\s*equals/);
		await page.goto('/?from=USD&fromYear=1990&to=PAB&toYear=1990&amount=100');
		await expect(sign).toHaveText(/=\s*equals/);
		await page.goto('/?from=USD&fromYear=1990&to=USD&toYear=2000&amount=100');
		await expect(sign).toHaveText(/≈\s*approximately/);
	});

	test('links the synthetic euro-area index to its description', async ({ page }) => {
		await page.goto('/?from=EUR&fromYear=1985&to=EUR&amount=100');
		await page.locator('.explanation .toggle').click();
		await page.locator('.explanation .references a[href="#source-ea-synthetic"]').first().click();
		await expect(page.locator('#source-ea-synthetic')).toBeVisible();
		await expect(page.locator('#source-ea-synthetic')).toContainText('GDP-weighted average');
	});

	test('explains unavailable conversions', async ({ page }) => {
		await page.goto('/?from=EUR&fromYear=1970&to=USD&amount=100');
		await expect(page.locator('.result')).toContainText(/wasn’t in use in 1970/);
		// The Zimbabwean dollar of 2019 reused the code of the one abandoned in 2009.
		await page.goto('/?from=ZWL&fromYear=2010&to=USD&amount=100');
		await expect(page.locator('.result')).toContainText(/wasn’t in use in 2010/);
	});
});

test.describe('years with data (U2)', () => {
	test.beforeEach(async ({ page }) => stubLiveRates(page));

	test('a year the conversion uses has data, with money that has ended', async ({ page }) => {
		for (const [link, year] of [
			['from=X-ITO&fromYear=1800&to=X-ITN&toYear=1800', 1800],
			['from=X-MEP&fromYear=1913&to=USD&toYear=1913', 1913],
			// 1679 is before the escudo's track: known from the result itself.
			['from=BMD&fromYear=1695&to=GWE&toYear=1679', 1695]
		] as const) {
			await page.goto(`/?${link}&amount=54`);
			const pins = page.getByRole('group', { name: /^Year for the/ });
			await expect(pins).toHaveCount(2);
			await expect(pins.first().getByText(new RegExp(`data for ${year}$`))).toBeVisible();
			await expect(pins.getByRole('slider')).toHaveCount(2);
			await expect(pins.nth(1).getByText(/ data for \d+$/)).toBeVisible();
			await expect(pins.getByText(/No data for/)).toHaveCount(0);
			for (const slider of await pins.getByRole('slider').all())
				await expect(slider).toHaveAttribute('aria-valuetext', /, data /);
		}
	});

	test('a year just ended uses the latest rates and prices, and says so (R-183)', async ({
		page
	}) => {
		const ended = lastYearly() + 1;
		await page.clock.setFixedTime(`${ended + 1}-01-15T12:00:00Z`);
		await page.goto(`/?from=GBP&fromYear=${ended}&to=USD&toYear=1990&amount=100`);
		const result = page.locator('.result');
		await expect(result).toContainText(`Yearly figures for ${ended} aren’t out yet`);
		await expect(result).toContainText('USD at 1990 prices');
		const pins = page.getByRole('group', { name: /^Year for the/ });
		await expect(pins.first()).toContainText(`Latest data, in place of ${ended}’s own`);
		await expect(pins.first().getByRole('slider')).toHaveAttribute(
			'aria-valuetext',
			/latest data in place of its own/
		);
		// Two years on, it is a year without figures like any other.
		await page.clock.setFixedTime(`${ended + 2}-01-15T12:00:00Z`);
		await page.reload();
		await expect(pins.first()).toContainText(`No data for ${ended}`);
	});
});

test.describe('months of high inflation (F11)', () => {
	test('says so when only a year’s months have data', async ({ page }) => {
		await page.goto('/?from=USD&to=ZWG&toYear=2008-03&amount=1');
		const side = page.getByRole('region', { name: /^To/ });
		await expect(side.getByText('Rough data for March 2008')).toBeVisible();
		await expect(side.getByText(/No data for/)).toHaveCount(0);

		await page.goto('/?from=USD&to=ZWG&toYear=2008&amount=1');
		await expect(side.getByText('Data for the months of 2008 only')).toBeVisible();
		await expect(page.getByText(/only for its months\. Choose a month of 2008/)).toBeVisible();
	});

	test.beforeEach(async ({ page }) => stubLiveRates(page));
	const LINK = '/?from=X-DEP&fromYear=1923&to=USD&toYear=1923&amount=1000000';
	const open = async (page: Page, url: string) => {
		await page.goto(url);
		await page.waitForSelector('html[data-hydrated]');
	};
	const disclose = (page: Page, side: 'from' | 'to', what: 'Month' | 'Day') =>
		page.locator(`.side:has(#${side}-heading) summary`).filter({ hasText: what }).click();

	test('keeps the pickers closed until opened, then as they were left', async ({ page }) => {
		await open(page, LINK.replace('1923&to=', '1923-11&to='));
		const months = page.locator('.side:has(#from-heading) .months');
		const days = page.locator('.side:has(#from-heading) .days');
		await expect(page.locator('.side:has(#from-heading) summary')).toHaveText([
			/Month\s+November/,
			/Day\s+All of November/
		]);
		await expect(months).toBeHidden();
		await expect(days).toBeHidden();
		await disclose(page, 'from', 'Month');
		await expect(months).toBeVisible();
		await expect(days).toBeHidden();
		// A year without months has no picker; back in one with, it is open as before.
		const year = page.getByRole('spinbutton', { name: 'Year for the source amount' });
		await year.fill('1910');
		await expect(months).toHaveCount(0);
		await year.fill('1923');
		await expect(months).toBeVisible();
		// It goes with its year when the sides are swapped.
		await page.getByRole('button', { name: 'Swap source and target' }).click();
		await expect(page.locator('.side:has(#to-heading) .months')).toBeVisible();
		// Not kept over a reload.
		await page.reload();
		await page.waitForSelector('html[data-hydrated]');
		await expect(months).toBeHidden();
	});

	test('keeps the amounts level, whatever is pinned', { tag: '@mobile' }, async ({ page }) => {
		await open(page, LINK.replace('&toYear=1923', ''));
		await disclose(page, 'from', 'Month');
		const box = async (sel: string) => (await page.locator(sel).boundingBox())!;
		const [picker, amount, pin] = [
			await box('.side:has(#from-heading) .picker-row'),
			await box('#from-amount'),
			await box('.side:has(#from-heading) .pin-slot')
		];
		expect(amount.y - (picker.y + picker.height)).toBeLessThan(24);
		expect(pin.y).toBeGreaterThanOrEqual(amount.y + amount.height);
		if ((page.viewportSize()?.width ?? 0) > 704)
			expect((await box('#to-amount')).y).toBeCloseTo(amount.y, 0);
	});

	test('offers the months of such a year, and links to the one chosen', async ({ page }) => {
		await open(page, LINK);
		await disclose(page, 'from', 'Month');
		const months = page.getByRole('group', { name: 'Month for the source' });
		const whole = months.getByRole('radio', { name: 'Whole year' });
		await expect(whole).toBeChecked();
		await expect(page.getByText(/Prices in Germany rose very fast/)).toBeVisible();
		const dollars = page.getByLabel('Amount in US Dollar');
		const average = await dollars.inputValue();

		// By keyboard, as radio buttons are.
		await expect(months.getByRole('radio', { name: /^January 1923, data/ })).toBeEnabled();
		await whole.focus();
		await page.keyboard.press('ArrowRight');
		await expect(months.getByRole('radio', { name: /^January 1923/ })).toBeChecked();
		await expect(dollars).not.toHaveValue(average);
		const january = await dollars.inputValue();
		await expect(page.getByText(/Prices in Germany rose very fast/)).toBeHidden();

		await copyLink(page);
		await expect(page).toHaveURL(/fromYear=1923-01/);
		await open(page, page.url());
		await disclose(page, 'from', 'Month');
		await expect(months.getByRole('radio', { name: /^January 1923/ })).toBeChecked();
		await expect(dollars).toHaveValue(january);
	});

	test('says when only exchange rates are known by the month, not prices', async ({ page }) => {
		await open(page, '/?from=X-EEM&fromYear=1919&to=USD&toYear=1919&amount=1000');
		await disclose(page, 'from', 'Month');
		await expect(
			page.getByText(/Exchange rates in Estonia are known by the month from 1919 to 1924\./)
		).toBeVisible();
		await expect(page.getByText(/rose very fast/)).toBeHidden();
		const dollars = page.getByLabel('Amount in US Dollar');
		const average = await dollars.inputValue();
		const months = page.getByRole('group', { name: 'Month for the source' });
		await months.getByRole('radio', { name: /^December 1919/ }).check();
		await expect(dollars).not.toHaveValue(average);
	});

	test('offers the days the dollar was quoted on, and links to the one chosen', async ({
		page
	}) => {
		await open(page, LINK.replace('1923&to=', '1923-11&to='));
		await disclose(page, 'from', 'Day');
		const days = page.getByRole('group', { name: 'Day for the source' });
		await expect(days.getByRole('radio', { name: 'All of November' })).toBeChecked();
		// A Sunday.
		await expect(days.getByRole('radio', { name: /^18 November 1923/ })).toBeDisabled();
		const dollars = page.getByLabel('Amount in US Dollar');
		const month = await dollars.inputValue();
		await days.getByRole('radio', { name: /^1 November 1923, data/ }).check();
		await expect(dollars).not.toHaveValue(month);
		const first = await dollars.inputValue();
		await expect(page.locator('#from-heading')).toContainText('1 November 1923');

		await copyLink(page);
		await expect(page).toHaveURL(/fromYear=1923-11-01/);
		await open(page, page.url());
		await disclose(page, 'from', 'Day');
		await expect(days.getByRole('radio', { name: /^1 November 1923/ })).toBeChecked();
		await expect(dollars).toHaveValue(first);

		// A month without daily rates has no calendar.
		await disclose(page, 'from', 'Month');
		await page
			.getByRole('group', { name: 'Month for the source' })
			.getByRole('radio', { name: /^December 1923/ })
			.check();
		await expect(days).toHaveCount(0);
	});

	test(
		'switches how old money is written, beside the conversion',
		{ tag: '@mobile' },
		async ({ page }) => {
			await open(page, '/?from=USD&fromYear=1950&to=GBP&toYear=1950&amount=10');
			const style = page.getByRole('group', { name: 'Amounts' });
			const menu = page.getByRole('button', { name: 'Display', exact: true });
			if (page.viewportSize()!.width < 700) await menu.click();
			const pounds = page.getByLabel('Amount in British Pound');
			await expect(pounds).toHaveValue(/s/);
			await style.getByRole('radio', { name: /Standard/ }).check();
			await expect(pounds).toHaveValue(/^\d+\.\d\d$/);
			// Nothing to choose between two currencies with one way of writing.
			await open(page, '/?from=USD&to=CAD&amount=10');
			await expect(style).toHaveCount(0);
		}
	);

	test('offers the last steady year before', async ({ page }) => {
		await open(page, LINK);
		const steady = page.locator('.prompt button').first();
		const year = /\d{4}/.exec(await steady.innerText())![0];
		await steady.click();
		await expect(page.locator('#from-heading')).toContainText(year);
	});

	test('leaves calm years alone, and doesn’t fetch the months for them', async ({ page }) => {
		const fetched: string[] = [];
		page.on('request', (r) => fetched.push(r.url()));
		await open(page, '/?from=GBP&fromYear=1995&to=USD&amount=10');
		await expect(page.locator('.summary')).toBeVisible();
		await expect(page.locator('.months')).toHaveCount(0);
		expect(fetched.filter((u) => u.includes('monthly'))).toEqual([]);
	});
});

test.describe('review fixes', () => {
	test.beforeEach(async ({ page }) => stubLiveRates(page));

	test(
		'pins currencies with crowded histories without breaking the page',
		{ tag: '@mobile' },
		async ({ page }) => {
			const errors: string[] = [];
			page.on('pageerror', (e) => errors.push(String(e)));
			// Several changeovers, symbol changes and repegs, some in the same year.
			for (const q of [
				'from=RUB&fromYear=1995',
				'from=TRY&fromYear=1990',
				'from=BYN&fromYear=2010'
			]) {
				await page.goto(`/?${q}&to=USD`);
				await page.waitForSelector('html[data-hydrated]');
				await expect(page.locator('.summary')).toBeVisible();
			}
			expect(errors).toEqual([]);
		}
	);

	test('marks changeovers and fixed-rate changes on the year slider', async ({ page }) => {
		await page.goto('/?from=TRY&fromYear=1990&to=USD');
		await page.waitForSelector('html[data-hydrated]');
		const pin = page.locator('.pin-slot').first();
		// The lira's redenomination (cited lineage) and a reset of its dollar rate (from the data).
		await pin.getByRole('button', { name: 'Changeover: which years' }).click();
		await expect(page.getByRole('dialog', { name: 'Changeover: which years' })).toContainText(
			'1,000,000 TRL became 1 TRY'
		);
		await page.keyboard.press('Escape');
		await expect(pin.getByRole('button', { name: 'Repeg: which years' })).toBeVisible();
		// The symbol of the year: YTL in 2006, before TL and ₺.
		await page.goto('/?from=TRY&fromYear=2006&to=USD&amount=100');
		await page.waitForSelector('html[data-hydrated]');
		await expect(page.locator('.summary')).toContainText('YTL');
	});

	test('a shared link keeps its amount across locales', async ({ browser }) => {
		const de = await browser.newContext({ locale: 'de-DE' });
		const p = await de.newPage();
		await p.goto('/?from=EUR&to=USD');
		await p.waitForSelector('html[data-hydrated]');
		await p.getByLabel('Amount in Euro').fill('1.000');
		await copyLink(p);
		await expect(p).toHaveURL(/amount=1000(&|$)/);
		const url = p.url();
		await de.close();

		const en = await browser.newContext({ locale: 'en-US' });
		const q = await en.newPage();
		await q.goto(url);
		await expect(q.getByLabel('Amount in Euro')).toHaveValue('1,000');
		await en.close();
	});

	test('says when a link names an unknown currency', async ({ page }) => {
		await page.goto('/?from=ZZZ&to=EUR&amount=5');
		await expect(page.getByText(/currency “ZZZ” isn’t in this converter/)).toBeVisible();
	});

	test('resolves a pre-ISO code as shown, and finds it in search', async ({ page }) => {
		await page.goto('/?from=DER&fromYear=1930&to=USD&amount=100');
		await expect(page.getByRole('button', { name: /Source currency/ })).toContainText('DER');
		await page.getByRole('button', { name: /Target currency/ }).click();
		await page.getByRole('combobox', { name: 'Search currencies' }).fill('AUP');
		await expect(page.getByRole('option').first()).toContainText('Australian pound');
	});

	test('shows no "NaN%" for a zero amount, and tiny values are not zero', async ({ page }) => {
		await page.goto('/?from=USD&fromYear=1990&to=EUR&amount=0');
		await expect(page.locator('.summary')).toBeVisible();
		await expect(page.locator('main')).not.toContainText('NaN');
		await page.goto('/?from=ARL&fromYear=2017&to=USD&amount=100');
		await expect(page.locator('.summary')).toContainText(/0\.0\d+\sBth/);
	});
});

test.describe('year sliders', () => {
	test.beforeEach(async ({ page }) => stubLiveRates(page));

	test('one side’s year doesn’t reshade the other, and a new currency moves a stranded year', async ({
		page
	}) => {
		await page.goto('/?from=GBP&fromYear=1950&to=JPY&toYear=1990&amount=100');
		await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
		const toBands = page.locator('.pin').nth(1).locator('.band');
		await expect(toBands.first()).toBeVisible();
		await yearSettled(page);
		const before = await toBands.evaluateAll((els) =>
			els.map((e) => e.className + e.getAttribute('style'))
		);
		await page.locator('#from-pin-year').fill('1900');
		await expect(page.locator('.summary')).toContainText('at 1900 prices');
		const after = await toBands.evaluateAll((els) =>
			els.map((e) => e.className + e.getAttribute('style'))
		);
		expect(after).toEqual(before);

		// The euro has no data before its basket-unit predecessors: 1900 moves to the first
		// year it covers instead of leaving the slider stuck.
		await page.getByRole('button', { name: /Source currency/ }).click();
		const search = page.getByRole('combobox', { name: 'Search currencies' });
		await search.fill('EUR');
		await page.getByRole('checkbox', { name: 'Show all' }).check();
		await page.getByRole('option', { name: /^EUR/ }).first().click();
		await expect(page.locator('#from-pin-year')).not.toHaveValue('1900');
	});
	const sourceSlider = (page: Page) =>
		page.getByRole('slider', { name: 'Year for the source amount' });
	/** The middle of the source track's label for a year, and of its track. */
	async function tickAt(page: Page, year: string) {
		const tick = page.locator('.pin').first().locator('.tick', { hasText: year });
		await expect(tick).toBeVisible();
		const t = (await tick.boundingBox())!;
		const r = (await page.locator('.track').first().boundingBox())!;
		return { x: t.x + t.width / 2, y: r.y + r.height / 2, track: r };
	}

	test('Page Up and Down step ten years, a hundred with Shift, on the slider and the year box', async ({
		page
	}) => {
		await page.goto('/?from=GBP&fromYear=1950&to=USD&amount=1');
		await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
		const slider = sourceSlider(page);
		await expect(slider).not.toHaveAttribute('min', '1900'); // the range before the data loads
		const year = page.locator('#from-pin-year');
		await yearSettled(page);
		const min = await slider.getAttribute('min');
		const max = await slider.getAttribute('max');
		await slider.focus();
		for (const [key, value] of [
			['PageUp', '1960'],
			['Shift+PageUp', max!],
			['Home', min!],
			['End', max!],
			['ArrowLeft', String(Number(max) - 1)],
			['PageDown', String(Number(max) - 11)],
			['Shift+PageDown', String(Number(max) - 111)]
		] as const) {
			await page.keyboard.press(key);
			await expect(slider, key).toHaveValue(value);
			await expect(year, key).toHaveValue(value);
		}
		await year.focus();
		await year.press('Shift+PageDown');
		await expect(year).toHaveValue(String(Number(max) - 211));
		await expect(slider).toHaveValue(String(Number(max) - 211));
	});

	test('tells a year before the common era', async ({ page }) => {
		await page.goto('/?from=XRD&fromYear=40CE&to=USD&amount=1');
		await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
		const slider = sourceSlider(page);
		await expect(slider).not.toHaveAttribute('min', '1900'); // the range before the data loads
		await slider.focus();
		await page.keyboard.press('Home');
		await expect(slider).toHaveAttribute('aria-valuetext', /^211 BCE, /);
		await expect(page.locator('#from-pin-year')).toHaveValue('211 BCE');
	});

	test(
		'a long track gives recent years more room, and the thumb follows its scale',
		{ tag: '@mobile' },
		async ({ page }) => {
			await page.goto('/?from=GBP&fromYear=1300&to=USD&amount=1');
			await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
			const slider = sourceSlider(page);
			await expect(slider).toHaveAttribute('min', '1209');
			const at1900 = await tickAt(page, '1900');
			await page.mouse.click(at1900.x, at1900.y);
			expect(Math.abs(Number(await slider.inputValue()) - 1900)).toBeLessThanOrEqual(3);
			await expect(slider).toBeFocused();
			const { track } = at1900;
			await page.mouse.click(track.x + track.width * 0.95, at1900.y);
			expect(Number(await slider.inputValue())).toBeGreaterThanOrEqual(1990);

			// Typed, the thumb goes to the year's place on the scale.
			await page.locator('#from-pin-year').fill('1900');
			await expect(slider).toHaveValue('1900');
			const thumb = (await page.locator('.pin').first().locator('.thumb').boundingBox())!;
			expect(Math.abs(thumb.x + thumb.width / 2 - at1900.x)).toBeLessThan(2);
		}
	);

	test('a short track stays linear, without labels', async ({ page }) => {
		// The Swiss franc starts in 1799. The dollar's track is long: it reaches 1500 (R-179).
		await page.goto('/?from=CHF&fromYear=1950&to=USD&amount=1');
		await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
		const slider = sourceSlider(page);
		const pin = page.locator('.pin').first();
		await expect(pin.locator('.band').first()).toBeVisible();
		await expect(pin.locator('.tick')).toHaveCount(0);
		const [min, max] = [
			Number(await slider.getAttribute('min')),
			Number(await slider.getAttribute('max'))
		];
		expect(max - min + 1).toBeLessThanOrEqual(300);
		const r = (await pin.locator('.track').boundingBox())!;
		await page.mouse.click(r.x + r.width / 2, r.y + r.height / 2);
		const expected = Math.round(min + (max - min + 1) / 2);
		expect(Math.abs(Number(await slider.inputValue()) - expected)).toBeLessThanOrEqual(1);
	});

	test('a long run without data is squeezed, and drawn as cut short', async ({ page }) => {
		await page.goto('/?from=XRD&fromYear=40CE&to=USD&amount=1');
		await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
		const pin = page.locator('.pin').first();
		const gap = pin.locator('.band').last();
		await expect(gap).toHaveClass(/tier-fill-none/);
		await expect(gap).toHaveClass(/squeezed/);
		await expect(gap.locator('svg.break')).toHaveCount(1);
		const g = (await gap.boundingBox())!;
		const r = (await pin.locator('.track').boundingBox())!;
		expect(g.width).toBeLessThanOrEqual(r.width * 0.1);
	});

	test('offers "In barley" for Babylonian money, and picks it where wheat has no price', async ({
		page
	}) => {
		// 2200 BCE: barley has a price there and wheat has none (it starts in 2100 BCE, R-088, R-090).
		await page.goto('/?from=XBS&fromYear=2200BCE&to=USD&amount=1');
		await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
		const barley = page.getByRole('radio', { name: /^In barley/ });
		await expect(barley).toBeVisible();
		await expect(page.getByRole('radio', { name: /^In wheat/ })).toHaveCount(0);
		await expect(page.getByText(/so this goes in barley/)).toBeVisible();
		await barley.check();
		await expect(page.getByText('at today’s price of barley')).toBeVisible();
	});

	test('carries a denarius to England in wheat, then through British prices', async ({ page }) => {
		await page.goto('/?from=XRD&fromYear=40&to=USD&toYear=2020&amount=1');
		await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
		await expect(page.getByText(/so this goes in wheat to England of about 1270/)).toBeVisible();
		await page.getByRole('button', { name: /How this was calculated/ }).click();
		await expect(
			page.getByText(/on average in England over 1260–1280, at 1270 prices/)
		).toBeVisible();
		await expect(page.getByText(/British prices stand in for both currencies’ own/)).toBeVisible();
	});

	test('offers bread, rice and electricity for dollars across time, in years with a price', async ({
		page
	}) => {
		await page.goto('/?from=USD&fromYear=1980&to=USD&amount=10');
		await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
		const bread = page.getByRole('radio', { name: /^In bread/ });
		await expect(page.getByRole('radio', { name: /^In rice/ })).toBeVisible();
		await expect(page.getByRole('radio', { name: /^In electricity/ })).toBeVisible();
		await bread.check();
		// BLS: a pound of white bread was $0.50875 in 1980 and $1.97042 in 2024.
		await expect(page.locator('.summary')).toContainText('38.73');
		await expect(page.locator('.summary')).toContainText('at the 2024 price of bread');
		// Rice has no complete year in 2001.
		await page.goto('/?from=USD&fromYear=2001&to=USD&amount=10');
		await expect(page.getByRole('radio', { name: /^In bread/ })).toBeVisible();
		await expect(page.getByRole('radio', { name: /^In rice/ })).toHaveCount(0);
	});

	test('offers rice alone for silver monme, and converts the tax pengő at its changeover', async ({
		page
	}) => {
		await page.goto('/?from=JPM&fromYear=1818&to=JPM&toYear=1819&amount=150.4&method=rice');
		await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
		// Higo rice, 104.8 monme in 1818 and 97.4 in 1819 (R-143).
		await expect(page.locator('.summary')).toContainText('139.78');
		await expect(page.getByRole('radio', { name: /^In rice/ })).toBeChecked();
		await expect(page.getByRole('radio', { name: /^In bread/ })).toHaveCount(0);
		// Magyar Nemzeti Bank: 200 million tax pengő became one forint on 1 August 1946.
		await page.goto('/?from=HUT&fromYear=1946&to=HUF&toYear=1946&amount=200000000');
		await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
		await expect(page.locator('.summary')).toContainText(/≈.*\b1\s*Ft/s);
	});
});

test('the full icon sheet waits for the conversion, and other icons then use it (N1)', async ({
	page
}) => {
	const asked: string[] = [];
	page.on('request', (r) => asked.push(r.url()));
	const at = (name: RegExp) => asked.findIndex((u) => name.test(u));
	let release = () => {};
	const held = new Promise<void>((done) => (release = done));
	await page.route(/history\.json/, async (route) => {
		await held;
		await route.continue();
	});
	await page.goto('/?from=GBP&fromYear=1950&to=PLN&amount=100');
	await expect.poll(() => at(/history\.json/)).toBeGreaterThan(-1);
	expect(at(/first-icons\..*webp/)).toBeGreaterThan(-1);
	const icon = (label: RegExp) => page.getByRole('button', { name: label }).locator('.sprite-art');
	await expect(icon(/Source currency/)).toHaveClass(/ready/);
	// Poland's flag isn't in the small sheet: its colour stands in.
	await expect(icon(/Target currency/)).not.toHaveClass(/ready/);
	expect(at(/\/icons\..*webp/)).toBe(-1);
	release();
	await expect(page.locator('.summary')).toContainText('PLN at today’s prices');
	await expect(icon(/Target currency/)).toHaveClass(/ready/);
	expect(at(/\/icons\..*webp/)).toBeGreaterThan(at(/history\.json/));
});
