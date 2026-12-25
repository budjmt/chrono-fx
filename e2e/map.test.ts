import { expect, test, type Locator, type Page } from '@playwright/test';
import { stubLiveRates, wcag } from './helpers.js';

test.beforeEach(async ({ page }) => stubLiveRates(page));

async function openMap(page: Page) {
	await page.goto('./');
	await page.getByRole('button', { name: 'Map of currencies' }).click();
	const dialog = page.getByRole('dialog', { name: /on the map/ });
	const map = dialog.getByRole('application');
	await expect(map).toBeVisible();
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

test('the map has no accessibility violations', async ({ page }) => {
	const { dialog } = await openMap(page);
	await dialog.getByText('Map and borders').click();
	const { violations } = await wcag(page).include('dialog[open]').analyze();
	expect(violations).toEqual([]);
});
