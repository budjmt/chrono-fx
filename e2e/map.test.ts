import { expect as expects, test, type Locator, type Page } from '@playwright/test';
import { stubLiveRates, wcag } from './helpers.js';

// Reading a year's borders, and drawing them, takes a busy machine longer than the usual 5 seconds.
const expect = expects.configure({ timeout: 20_000 });

test.beforeEach(async ({ page }) => {
	test.slow();
	await stubLiveRates(page);
});

/** The map's dialog, once the map is read and drawn. */
async function openMap(page: Page) {
	await page.goto('./');
	await page.getByRole('button', { name: 'Map of currencies' }).click();
	const dialog = page.getByRole('dialog', { name: /on the map|by place/ });
	const map = dialog.getByRole('application');
	await map.waitFor();
	await still(map);
	return { dialog, map };
}

/** What is drawn, as a number that changes with it. */
const drawn = (map: Locator) =>
	map.evaluate((c: HTMLCanvasElement) => {
		const { data } = c.getContext('2d')!.getImageData(0, 0, c.width, c.height);
		let hash = 0;
		for (let i = 0; i < data.length; i += 41) hash = (hash * 31 + data[i]!) | 0;
		return hash;
	});

/** The drawing once it has stopped changing: the borders are read, and it is sharp again. */
async function still(map: Locator) {
	let last = NaN;
	await expect
		.poll(
			async () => {
				const now = await drawn(map);
				const same = now === last;
				last = now;
				return same;
			},
			{ intervals: [250] }
		)
		.toBe(true);
	return last;
}

async function setYear(dialog: Locator, year: string) {
	const field = dialog.getByRole('textbox', { name: 'Year' });
	await field.fill(year);
	await field.press('Enter');
}

test('the map shows a currency where and when it was used', async ({ page }) => {
	const { dialog, map } = await openMap(page);
	await expect(dialog.getByRole('heading', { name: /^\d+ currencies in 20\d\d$/ })).toBeVisible();

	await setYear(dialog, '100 CE');
	await expect(dialog.getByRole('heading', { name: 'currencies in 100 CE' })).toBeVisible();
	await dialog.getByRole('button', { name: /Roman denarius/ }).click();
	await expect(map).toHaveAccessibleName(
		'Map of where the Roman denarius was used in 100 CE: Roman Empire'
	);
	// The names follow the year.
	await dialog.getByRole('button', { name: 'All currencies' }).click();
	await setYear(dialog, '1950');
	await dialog.getByRole('button', { name: /Soviet Rouble/i }).click();
	await expect(map).toHaveAccessibleName(/in 1950: Soviet Union$/);

	// Its details, and back to the map from them, at the year it was left.
	await dialog.getByRole('button', { name: 'Details' }).click();
	const details = page.getByRole('dialog', { name: /currencies/i });
	await details.getByRole('button', { name: 'Show on the map' }).click();
	await expect(map).toHaveAccessibleName(/used in 1950/);
});

test('a unit of account is on the map only when chosen, over the countries that shared it', async ({
	page
}) => {
	await page.goto('/');
	await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
	await page.getByRole('button', { name: 'Browse currencies' }).click();
	const browser = page.getByRole('dialog', { name: 'Browse currencies' });
	await browser.getByRole('searchbox').fill('ECU');
	await browser.getByRole('button', { name: 'Details of European Currency Unit' }).click();
	await browser.getByRole('button', { name: 'Show on the map' }).click();
	const dialog = page.getByRole('dialog', { name: /on the map/ });
	const map = dialog.getByRole('application');
	await expect(map).toHaveAccessibleName(/used for reckoning in 1998: Belgium.*Spain/);
	await expect(dialog.getByText(/^A unit of account: for reckoning sums/)).toContainText(
		'Greece from 1984'
	);
	await setYear(dialog, '1983');
	await expect(map).not.toHaveAccessibleName(/Greece/);
	await dialog.getByRole('button', { name: 'All currencies' }).click();
	await expect(dialog.getByRole('button', { name: /European Currency Unit/ })).toHaveCount(0);
});

test('the SDR, which no country issues, is on the map over the IMF’s members', async ({ page }) => {
	await page.goto('/');
	await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
	await page.getByRole('button', { name: 'Browse currencies' }).click();
	const browser = page.getByRole('dialog', { name: 'Browse currencies' });
	await browser.getByRole('searchbox').fill('XDR');
	await browser.getByRole('button', { name: 'Details of Special Drawing Right' }).click();
	await browser.getByRole('button', { name: 'Show on the map' }).click();
	const dialog = page.getByRole('dialog', { name: /on the map/ });
	await expect(dialog.getByRole('application')).toHaveAccessibleName(/used for reckoning in/);
	await expect(dialog.getByText(/^A unit of account: for reckoning sums/)).toContainText(
		'IMF’s members'
	);
});

/** Does `act`, and waits for the drawing to change. */
async function changes(map: Locator, act: () => Promise<unknown>) {
	const before = await still(map);
	await act();
	await expect.poll(() => drawn(map)).not.toBe(before);
}

/** Drags the map from its middle. */
async function drag(page: Page, map: Locator) {
	const box = (await map.boundingBox())!;
	const [x, y] = [box.x + box.width / 2, box.y + box.height / 2];
	await page.mouse.move(x, y);
	await page.mouse.down();
	await page.mouse.move(x + 120, y + 30, { steps: 5 });
	await page.mouse.up();
}

test('the map zooms and moves by pointer', async ({ page }) => {
	const { dialog, map } = await openMap(page);
	const box = (await map.boundingBox())!;
	await changes(map, async () => {
		await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
		await page.mouse.wheel(0, -600);
	});
	await changes(map, () => drag(page, map));
	await changes(map, () => dialog.getByRole('button', { name: 'Whole world' }).click());
});

test('the map zooms and moves by button and key', async ({ page }) => {
	const { dialog, map } = await openMap(page);
	await changes(map, () => dialog.getByRole('button', { name: 'Zoom in' }).click());
	await map.focus();
	for (const key of ['ArrowRight', '+', '0']) await changes(map, () => page.keyboard.press(key));
});

test('a chosen currency’s area is in the middle, though the map grows as its notes shrink', async ({
	page
}) => {
	const { dialog, map } = await openMap(page);
	/** What is in the middle, from the top, on the map as it is before zooming. */
	const middle = () =>
		map.evaluate((c) => {
			const { k, y } = (c as HTMLCanvasElement & { __zoom: { k: number; y: number } }).__zoom;
			return (c.clientHeight / 2 - y) / k;
		});
	await setYear(dialog, '1955');
	const before = (await map.boundingBox())!.height;
	await dialog.getByRole('button', { name: /Tibetan srang/ }).click();
	await expect.poll(async () => (await map.boundingBox())!.height).toBeGreaterThan(before);
	await still(map);
	const chosen = await middle();
	await dialog.getByRole('button', { name: 'Bring its area into view' }).click();
	expect(await middle()).toBeCloseTo(chosen, 0);
});

test('the map’s layers can be switched', async ({ page }) => {
	const { dialog, map } = await openMap(page);
	await dialog.getByText('Map and borders').click();
	await setYear(dialog, '1950');
	for (const layer of [
		'Today’s borders',
		'Borders in 1950',
		'Disputed areas (Natural Earth, 2022)',
		'Names'
	])
		await changes(map, () => dialog.getByRole('checkbox', { name: layer }).click());
});

test('the map turns as a globe, and remembers its projection', async ({ page }) => {
	const { dialog, map } = await openMap(page);
	await dialog.getByText('Map and borders').click();
	const projection = dialog.getByRole('combobox', { name: /Projection/ });
	await changes(map, () => projection.selectOption('Globe'));
	await changes(map, () => drag(page, map));

	await page.reload();
	await page.getByRole('button', { name: 'Map of currencies' }).click();
	await dialog.getByText('Map and borders').click();
	await expect(projection).toHaveValue('globe');
});

test('the timeline shows what was used where together', async ({ page }) => {
	const { dialog, map } = await openMap(page);
	await dialog.getByRole('button', { name: 'Timeline' }).click();
	await expect(page.getByRole('dialog', { name: 'Currencies by place and year' })).toBeVisible();
	await expect(map).toBeHidden();
	const rows = dialog.getByRole('region', { name: 'Places and their currencies' });
	const row = (name: string) => rows.getByRole('button', { name: new RegExp(`^${name}`) });

	await setYear(dialog, '2000');
	await expect(row('Germany')).toHaveText(/DEM · EUR/);
	// Only the places with several.
	await expect(row('Japan')).toBeVisible();
	await dialog.getByRole('checkbox', { name: 'Several at once in 2000' }).check();
	await expect(row('Japan')).toBeHidden();
	await expect(row('Germany')).toBeVisible();
	await dialog.getByRole('checkbox', { name: 'Several at once in 2000' }).uncheck();

	// An earlier year than the axis begins at moves its start.
	await setYear(dialog, '100 CE');
	await expect(dialog.getByRole('combobox', { name: 'From' })).toHaveValue('1');
	await dialog.getByRole('searchbox', { name: 'Find a place' }).fill('franc');
	await expect(dialog.getByRole('status').filter({ hasText: /^1 place$/ })).toBeVisible();

	// The same in words, and from there one currency alone, in the places that used it.
	await row('France').click();
	await rows.getByRole('button', { name: 'Roman denarius' }).first().click();
	await dialog.getByRole('searchbox', { name: 'Find a place' }).fill('');
	await expect(page.getByRole('dialog', { name: /denarius by place and year/ })).toBeVisible();
	await expect(row('Italy')).toBeVisible();
	await expect(row('Japan')).toBeHidden();

	// Back to the map at the same year.
	await rows.getByRole('button', { name: /^Show on the map in 100 CE/ }).click();
	await expect(map).toHaveAccessibleName(/denarius was used in 100 CE: Roman Empire/);
});

test('the timeline has no accessibility violations', async ({ page }) => {
	const { dialog } = await openMap(page);
	await dialog.getByRole('button', { name: 'Timeline' }).click();
	// A few rows: all of them take the checker most of a minute, and are alike.
	await dialog.getByRole('searchbox', { name: 'Find a place' }).fill('ger');
	await dialog.getByRole('button', { name: /^Germany/ }).click();
	const { violations } = await wcag(page).include('dialog[open]').analyze();
	expect(violations).toEqual([]);
});

test('the list names every place’s money in one year', async ({ page }) => {
	const { dialog, map } = await openMap(page);
	await dialog.getByRole('button', { name: 'List', exact: true }).click();
	const list = dialog.getByRole('region', { name: /^Places and their money in/ });
	const place = (name: string) =>
		list.getByRole('listitem').filter({ has: page.getByRole('button', { name, exact: true }) });

	await setYear(dialog, '1980');
	await expect(place('Germany')).toContainText('Deutsche Mark');
	await expect(place('Cyprus (northern part)')).toContainText(/Cypriot Pound\s*Turkish Lira/);
	// By currency, and only the places with several.
	const find = dialog.getByRole('searchbox', { name: 'Find a place or a currency' });
	await find.fill('turkish lira');
	await expect(place('Germany')).toBeHidden();
	await expect(place('Türkiye')).toBeVisible();
	await dialog.getByRole('checkbox', { name: 'Several at once in 1980' }).check();
	await expect(place('Türkiye')).toBeHidden();
	await dialog.getByRole('checkbox', { name: 'Several at once in 1980' }).uncheck();
	await find.fill('');

	// Places without money that year are named too.
	await setYear(dialog, '1000');
	await expect(list.getByText(/^None in the app’s data for 1000: .*Australia/)).toBeVisible();

	// One currency alone, and a place on the map.
	await setYear(dialog, '100 CE');
	await place('France').getByRole('button', { name: 'Roman denarius' }).click();
	await expect(page.getByRole('dialog', { name: 'Roman denarius by place' })).toBeVisible();
	await expect(place('India')).toBeHidden();
	await place('France').getByRole('button', { name: 'France' }).click();
	await expect(map).toHaveAccessibleName(/denarius was used in 100 CE: Roman Empire/);
});

test('the list has no accessibility violations', async ({ page }) => {
	const { dialog } = await openMap(page);
	await dialog.getByRole('button', { name: 'List', exact: true }).click();
	await dialog.getByRole('searchbox', { name: 'Find a place or a currency' }).fill('ger');
	const { violations } = await wcag(page).include('dialog[open]').analyze();
	expect(violations).toEqual([]);
});

test('the map has no accessibility violations', async ({ page }) => {
	const { dialog } = await openMap(page);
	await dialog.getByText('Map and borders').click();
	const { violations } = await wcag(page).include('dialog[open]').analyze();
	expect(violations).toEqual([]);
});

test.describe('reading ahead', () => {
	const borders = (page: Page) => {
		const read: string[] = [];
		page.on('request', (r) => {
			const file = /data\/map\/([^/]+)\.json/.exec(r.url())?.[1];
			if (file) read.push(file);
		});
		return read;
	};

	test('the map is read before it is opened, for the year of the amount', async ({ page }) => {
		const read = borders(page);
		await page.goto('/?from=GBP&to=USD&fromYear=1950&amount=5');
		await expect.poll(() => read.toSorted()).toEqual(['1886', 'today', 'use']);
		await page.getByRole('button', { name: 'Map of currencies' }).click();
		const dialog = page.getByRole('dialog', { name: 'on the map' });
		await still(dialog.getByRole('application'));
		await expect(dialog.getByRole('heading', { name: /currencies in 1950$/ })).toBeVisible();
		expect(read).toHaveLength(3);
	});

	test('but not for a browser set to save data', async ({ page }) => {
		await page.addInitScript(() =>
			Object.defineProperty(navigator, 'connection', { value: { saveData: true } })
		);
		const read = borders(page);
		// The last thing read ahead, after the map's turn.
		const last = page.waitForResponse(/pictures\.json/);
		await page.goto('./');
		await last;
		expect(read).toEqual([]);
		await page.getByRole('button', { name: 'Map of currencies' }).click();
		await page.getByRole('dialog', { name: 'on the map' }).getByRole('application').waitFor();
		expect(read).toContain('today');
	});
});
