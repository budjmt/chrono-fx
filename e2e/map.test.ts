import { expect as expects, test, type Locator, type Page } from '@playwright/test';
import { stubLiveRates, wcag } from './helpers.js';

// Reading a year's borders, and drawing them, takes a busy machine longer than the usual 5 seconds. One that
// is short of memory can take half a minute over a single frame: only a test that fails waits this long.
const expect = expects.configure({ timeout: 60_000 });

test.beforeEach(async ({ page }) => {
	test.setTimeout(240_000);
	await stubLiveRates(page);
});

/** The map's dialog, once the map is read and drawn. */
async function openMap(page: Page) {
	await page.goto('./');
	// Before the page reads clicks, one is lost, and the map never opens.
	await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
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

/** The most frames that the map may take to come to rest: half a minute of them, where they are quick. */
const FRAMES = 1800;
/**
 * The drawing once it has stopped changing: the borders are read, and it is sharp again. Read only once the
 * map says so itself, as reading it back holds the page up. It is waited for by frames, not by seconds: they
 * are as many on a slow machine, and a map that never rests still fails.
 */
async function still(map: Locator): Promise<number> {
	const hash = await map.evaluate(async (c: HTMLCanvasElement, most) => {
		const read = () => {
			const { data } = c.getContext('2d')!.getImageData(0, 0, c.width, c.height);
			let hash = 0;
			for (let i = 0; i < data.length; i += 41) hash = (hash * 31 + data[i]!) | 0;
			return hash;
		};
		let last: number | undefined;
		let since = 0;
		for (let n = 0; n < most; n++) {
			await new Promise(requestAnimationFrame);
			if (c.dataset.settled !== 'true') last = undefined;
			// Twice the same, some frames apart.
			else if (last === undefined) [last, since] = [read(), n];
			else if (n - since >= 6) {
				const now = read();
				if (now === last) return now;
				[last, since] = [now, n];
			}
		}
		return undefined;
	}, FRAMES);
	expect(hash, `the map is at rest within ${FRAMES} frames`).toBeDefined();
	return hash!;
}

/**
 * For what depends on how quickly things follow each other: time is the test's, once the map is at rest, and
 * passes only as it says. A slow frame is no pause then. Before the page is opened.
 */
async function ownTime(page: Page) {
	await page.clock.install();
	return {
		stop: async (map: Locator) => {
			await still(map);
			// Well ahead: it can't be stopped at a time that has gone by.
			await page.clock.pauseAt((await page.evaluate(() => Date.now())) + 60_000);
		},
		pass: (ms: number) => page.clock.runFor(ms),
		/** The map comes to rest, which takes it a second or so of its own time. */
		rest: async (map: Locator) => {
			const settled = () => map.getAttribute('data-settled');
			for (let n = 0; n < 15; n++) {
				await page.clock.runFor(100);
				if ((await settled()) === 'true') break;
			}
			expect(await settled()).toBe('true');
		}
	};
}

async function setYear(dialog: Locator, year: string) {
	const field = dialog.getByRole('textbox', { name: 'Year' });
	await field.fill(year);
	await field.press('Enter');
}

test('on a wide monitor the map has most of the width, sharp, and the pointer is a finger over a place', async ({
	page
}) => {
	await page.setViewportSize({ width: 2200, height: 1000 });
	const { map } = await openMap(page);
	const box = (await map.boundingBox())!;
	expect(box.width).toBeGreaterThan(0.75 * 2200);
	// As many pixels as the screen shows it with: one more or fewer, and the browser stretches it.
	const [drawn, shown] = await map.evaluate((c: HTMLCanvasElement) => {
		const { left, right, top, bottom } = c.getBoundingClientRect();
		const { round } = Math;
		return [
			[c.width, c.height],
			[round(right) - round(left), round(bottom) - round(top)]
		];
	});
	expect(drawn).toEqual(shown);

	// A finger over what can be selected, and an arrow over the sea; the same while the map is dragged.
	const cursor = () => map.evaluate((c) => getComputedStyle(c).cursor);
	const sea = await placeOf(map, [-30, 25]);
	const brazil = await placeOf(map, [-52, -10]);
	await map.hover({ position: brazil });
	await expect.poll(cursor).toBe('pointer');
	await map.hover({ position: sea });
	await expect.poll(cursor).toBe('default');
	await page.mouse.down();
	await page.mouse.move(box.x + sea.x - 60, box.y + sea.y + 60, { steps: 4 });
	expect(await cursor()).toBe('default');
	await page.mouse.up();
});

test('Ctrl and the wheel zoom by a small step that glides', async ({ page }) => {
	const { map } = await openMap(page);
	/** How close the map is after one notch, in every frame until it rests. D3 keeps it on the element. */
	const steps = await map.evaluate(
		(c) =>
			new Promise<number[]>((done) => {
				const now = () => (c as unknown as { __zoom: { k: number } }).__zoom.k;
				const { left, top, width, height } = c.getBoundingClientRect();
				const [clientX, clientY] = [left + width / 2, top + height / 2];
				const notch = { deltaY: -100, ctrlKey: true, clientX, clientY, cancelable: true };
				c.dispatchEvent(new WheelEvent('wheel', notch));
				const seen = [now()];
				let same = 0;
				const look = () => {
					if (now() === seen.at(-1)) same++;
					else {
						same = 0;
						seen.push(now());
					}
					if (same > 10) done(seen);
					else requestAnimationFrame(look);
				};
				requestAnimationFrame(look);
			})
	);
	// Not all at once, and never back.
	expect(steps[0]).toBe(1);
	expect(steps.at(-1)).toBeCloseTo(1.35, 2);
	expect(steps.length).toBeGreaterThan(4);
	expect(steps).toEqual(steps.toSorted((a, b) => a - b));
});

test('the map shows a currency where and when it was used', async ({ page }) => {
	const { dialog, map } = await openMap(page);
	await expect(dialog.getByRole('heading', { name: /^\d+ currencies in 20\d\d$/ })).toBeVisible();

	await setYear(dialog, '100 CE');
	await expect(dialog.getByRole('heading', { name: 'currencies in 100 CE' })).toBeVisible();
	await dialog.getByRole('button', { name: /^Roman denarius/ }).click();
	await expect(map).toHaveAccessibleName(
		'Map of where the Roman denarius was used in 100 CE: Caucasian Albania, Caucasian Iberia, Kingdom of Armenia, Roman Empire'
	);
	// The names follow the year.
	await dialog.getByRole('button', { name: 'All currencies' }).click();
	await setYear(dialog, '1950');
	await dialog.getByRole('button', { name: /^Soviet Rouble/i }).click();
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

test('a unit of account people paid in stays with the other currencies', async ({ page }) => {
	const { dialog } = await openMap(page);
	await setYear(dialog, '1700');
	await dialog.getByRole('button', { name: /^Virginia tobacco/ }).click();
	await expect(dialog.getByText(/^A unit of account: for reckoning sums/)).toContainText(
		'though people also paid in it'
	);
	await expect(dialog.getByRole('application')).toHaveAccessibleName(
		/was used in 1700: .*Virginia/
	);
});

test('a good used as money has its note beside the map', async ({ page }) => {
	const { dialog } = await openMap(page);
	await setYear(dialog, '1790');
	await dialog.getByRole('button', { name: /^Dried cod/ }).click();
	await expect(dialog.getByText('paid in cod at the end of the season')).toBeVisible();
	await dialog.getByRole('button', { name: 'All currencies' }).click();
	await setYear(dialog, '150');
	await dialog.getByRole('button', { name: /^Sheep/ }).click();
	await expect(dialog.getByText('China paid the Xianbei in coins')).toBeVisible();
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

test('a double click glides, drawn on the way', async ({ page }) => {
	const time = await ownTime(page);
	const { map } = await openMap(page);
	await time.stop(map);
	const before = await drawn(map);
	await map.dblclick();
	await time.pass(120);
	const between = await drawn(map);
	await time.rest(map);
	expect(new Set([before, between, await drawn(map)]).size).toBe(3);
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
	await dialog.getByRole('button', { name: /^Tibetan srang/ }).click();
	await expect.poll(async () => (await map.boundingBox())!.height).toBeGreaterThan(before);
	await still(map);
	const chosen = await middle();
	await dialog.getByRole('button', { name: 'Bring its area into view' }).click();
	expect(await middle()).toBeCloseTo(chosen, 0);
});

test('the map’s settings come before the list of currencies @mobile', async ({ page }) => {
	const { dialog } = await openMap(page);
	const settings = (await dialog.getByText('Map and borders').boundingBox())!;
	const list = (await dialog.getByRole('heading', { name: /^\d+ currencies in/ }).boundingBox())!;
	expect(settings.y).toBeLessThan(list.y);
});

test('the map fills the screen though the page was magnified @mobile', async ({
	page,
	isMobile
}) => {
	test.skip(!isMobile, 'only a phone magnifies a page with two fingers');
	await page.goto('./');
	await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
	const scale = () => page.evaluate(() => visualViewport!.scale);
	const cdp = await page.context().newCDPSession(page);
	await cdp.send('Emulation.setPageScaleFactor', { pageScaleFactor: 1.8 });
	await expect.poll(scale).toBeCloseTo(1.8, 1);
	await page
		.getByRole('button', { name: 'Map of currencies' })
		.evaluate((b: HTMLElement) => b.click());
	await page.getByRole('dialog', { name: 'on the map' }).getByRole('application').waitFor();
	await expect.poll(scale).toBe(1);
	// And it can be magnified again.
	await expect(page.locator('meta[name="viewport"]')).not.toHaveAttribute(
		'content',
		/maximum-scale/
	);
});

/** Taps a place on the map, zoomed in on it: Equal Earth, from what D3 keeps on the canvas. */
async function tap(map: Locator, at: [number, number]) {
	await map.click({ position: await placeOf(map, at) });
}
function placeOf(map: Locator, at: [number, number]) {
	return map.evaluate((c, [lon, lat]) => {
		const { k, x, y } = (c as HTMLCanvasElement & { __zoom: { k: number; x: number; y: number } })
			.__zoom;
		const [w, h] = [c.clientWidth, c.clientHeight];
		const project = (lambda: number, phi: number) => {
			const l = Math.asin((Math.sqrt(3) / 2) * Math.sin(phi));
			const [l2, l6] = [l * l, l ** 6];
			const [a, b, d, e] = [1.340264, -0.081106, 0.000893, 0.003796];
			return [
				(lambda * Math.cos(l)) /
					((Math.sqrt(3) / 2) * (a + 3 * b * l2 + l6 * (7 * d + 9 * e * l2))),
				l * (a + b * l2 + l6 * (d + e * l2))
			] as const;
		};
		const [right, top] = [project(Math.PI, 0)[0], project(0, Math.PI / 2)[1]];
		const scale = Math.min((w - 16) / (2 * right), (h - 16) / (2 * top));
		const [px, py] = project((lon * Math.PI) / 180, (lat * Math.PI) / 180);
		return { x: (w / 2 + px * scale) * k + x, y: (h / 2 - py * scale) * k + y };
	}, at);
}

test('a tap finds the state of the year before today’s country @mobile', async ({ page }) => {
	const { dialog, map } = await openMap(page);
	await setYear(dialog, '1450');
	await still(map);
	await tap(map, [9.5, 50.5]);
	const names = dialog.getByRole('status').getByRole('strong');
	await expect(names.first()).toHaveText('Holy Roman Empire Minor States');
	await expect(names.filter({ hasText: 'Germany (today)' })).toHaveCount(0);
	// India's oldest coins are drawn by the states of their time, not over today's India.
	await setYear(dialog, '300 BCE');
	await still(map);
	await tap(map, [78, 24]);
	await expect(names).toHaveText(['Maurya Empire']);
});

test('a state without coins says how people paid, and where that is known from @mobile', async ({
	page
}) => {
	const { dialog, map } = await openMap(page);
	await setYear(dialog, '1500');
	await still(map);
	await tap(map, [-72, -13.5]);
	const here = dialog.getByRole('status');
	await expect(here).toContainText('Inca Empire: No money in general use is known');
	await expect(dialog.getByRole('link', { name: /Incan Economy/ })).toHaveAttribute(
		'href',
		/^https:/
	);
	// One whose money the app doesn't have says nothing of it.
	await setYear(dialog, '1000');
	await still(map);
	await tap(map, [79, 11]);
	await expect(here).toContainText('Chola Empire');
	await expect(here.locator('small')).toHaveCount(0);
});

test('a disputed area says who administers and claims it @mobile', async ({ page }) => {
	const { dialog, map } = await openMap(page);
	await tap(map, [-59.2, -51.7]);
	const here = dialog.getByRole('status');
	await expect(here).toContainText('Falkland Islands: contested since January 1833');
	// The names are out of the way of what was tapped.
	const [names, whole] = [(await here.boundingBox())!, (await map.boundingBox())!];
	expect(names.y + names.height).toBeLessThan(whole.y + whole.height * 0.75);
	await expect(here).toContainText('administered by the United Kingdom; claimed by Argentina');
	// Before anyone disputed them, they aren't: nor when they are tapped before that year's borders are there.
	await page.route(/\/data\/map\/1800/, async (route) => {
		await new Promise((resolve) => setTimeout(resolve, 1500));
		await route.continue();
	});
	await setYear(dialog, '1820');
	await tap(map, [-59.2, -51.7]);
	await expect(dialog.getByText('contested')).toHaveCount(0);
	await setYear(dialog, '2026');
	await tap(map, [-59.2, -51.7]);
	await expect(here).toContainText('contested');
	await dialog.getByText('Map and borders').click();
	await dialog.getByRole('checkbox', { name: /Areas in dispute/ }).uncheck();
	await tap(map, [-59.2, -51.7]);
	await expect(here).not.toContainText('contested');
});

test('the second slider moves year by year around the first’s @mobile', async ({ page }) => {
	const { dialog } = await openMap(page);
	await setYear(dialog, '1900');
	const near = dialog.getByRole('slider', { name: 'Year by year' });
	await expect(near).toHaveAttribute('min', '1870');
	await expect(near).toHaveAttribute('max', '1930');
	await near.fill('1913');
	await expect(dialog.getByRole('textbox', { name: 'Year' })).toHaveValue('1913');
	// Let go, it is around the new year.
	await expect(near).toHaveAttribute('min', '1883');
	await near.press('ArrowRight');
	await expect(near).toHaveAttribute('aria-valuetext', '1914');
});

test('the map’s layers can be switched', async ({ page }) => {
	const { dialog, map } = await openMap(page);
	await dialog.getByText('Map and borders').click();
	await setYear(dialog, '1950');
	for (const layer of ['Today’s borders', 'Borders in 1950', 'Areas in dispute in 1950', 'Names'])
		await changes(map, () => dialog.getByRole('checkbox', { name: layer }).click());
});

test('the edge of the area pointed at lies outside it, and hides no border', async ({ page }) => {
	const { dialog, map } = await openMap(page);
	await setYear(dialog, '1950');
	await dialog.getByText('Map and borders').click();
	const borders = dialog.getByRole('checkbox', { name: 'Borders in 1950' });
	await changes(map, () => dialog.getByRole('checkbox', { name: 'Names' }).uncheck());
	const keep = async (as: string) => {
		await still(map);
		await map.evaluate((c: HTMLCanvasElement, as) => {
			const kept = ((window as unknown as { kept: Record<string, Uint8ClampedArray> }).kept ??= {});
			kept[as] = c.getContext('2d')!.getImageData(0, 0, c.width, c.height).data;
		}, as);
	};
	await page.mouse.move(0, 0);
	await keep('before');
	await changes(map, () => borders.uncheck());
	await keep('without');
	await changes(map, () => borders.check());
	// Brazil, with nine neighbours.
	const at = await placeOf(map, [-52, -10]);
	await changes(map, () => map.hover({ position: at }));
	await keep('after');
	const found = await map.evaluate((c: HTMLCanvasElement, { x, y }) => {
		const { before, without, after } = (
			window as unknown as { kept: Record<string, Uint8ClampedArray> }
		).kept as Record<'before' | 'without' | 'after', Uint8ClampedArray>;
		const ratio = c.width / c.clientWidth;
		const middle = 4 * (Math.round(y * ratio) * c.width + Math.round(x * ratio));
		const apart = (a: Uint8ClampedArray, i: number, b: Uint8ClampedArray, j: number) =>
			Math.abs(a[i]! - b[j]!) + Math.abs(a[i + 1]! - b[j + 1]!) + Math.abs(a[i + 2]! - b[j + 2]!);
		const found = { yellow: 0, border: 0, overBorder: 0, area: 0, areaChanged: 0 };
		for (let i = 0; i < after.length; i += 4) {
			const yellow = after[i]! > 200 && after[i + 1]! > 160 && after[i + 2]! < 90;
			const border = apart(before, i, without, i) > 150;
			if (yellow) found.yellow++;
			if (border) found.border++;
			if (yellow && border) found.overBorder++;
			if (apart(before, i, before, middle) > 6) continue;
			found.area++;
			if (apart(after, i, before, i) > 30) found.areaChanged++;
		}
		return found;
	}, at);
	expect(found.yellow).toBeGreaterThan(200);
	expect(found.border).toBeGreaterThan(1000);
	expect(found.overBorder).toBeLessThan(found.yellow / 50);
	expect(found.area).toBeGreaterThan(5000);
	expect(found.areaChanged).toBeLessThan(found.area / 200);
});

test('tiny islands of the chosen area have its edge too, long before they are large', async ({
	page
}) => {
	const { dialog, map } = await openMap(page);
	await dialog.getByText('Map and borders').click();
	await changes(map, () => dialog.getByRole('checkbox', { name: 'Names' }).uncheck());
	// The islands north of Luzon, each a few pixels across here.
	const north: [number, number] = [121.9, 19.6];
	const near = await placeOf(map, north);
	await changes(map, () =>
		map.evaluate((c, { x, y }) => {
			const { left, top } = c.getBoundingClientRect();
			const at = { clientX: left + x, clientY: top + y };
			c.dispatchEvent(new WheelEvent('wheel', { deltaY: -2000, ...at, cancelable: true }));
		}, near)
	);
	await still(map);
	await tap(map, [121, 16.9]);
	await expect(dialog.getByRole('status')).toContainText('Philippines');
	await still(map);
	/** Whether the edge's yellow is about a place: as near as it is known, zoomed in so far. */
	const edged = async (place: [number, number]) =>
		map.evaluate(
			(c: HTMLCanvasElement, { x, y }) => {
				const ratio = c.width / c.clientWidth;
				const side = Math.round(24 * ratio);
				const [px, py] = [x, y].map((v) => Math.round(v * ratio) - (side >> 1)) as [number, number];
				const { data } = c.getContext('2d')!.getImageData(px, py, side, side);
				let yellow = 0;
				for (let i = 0; i < data.length; i += 4)
					if (data[i]! > 200 && data[i + 1]! > 160 && data[i + 2]! < 90) yellow++;
				return yellow;
			},
			await placeOf(map, place)
		);
	// Batan, Itbayat, Babuyan and Calayan; and none in the sea between.
	for (const island of [
		[121.97, 20.43],
		[121.84, 20.78],
		[121.94, 19.53],
		[121.45, 19.33]
	] as const)
		expect(await edged([...island]), `${island}`).toBeGreaterThan(8);
	expect(await edged([122.6, 19.9])).toBe(0);
});

test('the edge of the area pointed at lies against its colour, at rest and in every frame of a zoom', async ({
	page
}) => {
	// Borders are pale in it: the area's own showed between its colour and the edge.
	await page.emulateMedia({ colorScheme: 'dark' });
	const { dialog, map } = await openMap(page);
	await setYear(dialog, '219 CE');
	await dialog.getByText('Map and borders').click();
	await changes(map, () => dialog.getByRole('checkbox', { name: 'Names' }).uncheck());
	// The Parthian Empire, with the coast and islands of the Persian Gulf.
	const at = await placeOf(map, [54, 33]);
	const gulf = await placeOf(map, [53, 27]);
	await page.mouse.move(0, 0);
	await changes(map, () => map.hover({ position: at }));
	await still(map);
	const shares = await map.evaluate(
		async (c: HTMLCanvasElement, { at, gulf }) => {
			const ratio = c.width / c.clientWidth;
			const read = () => c.getContext('2d')!.getImageData(0, 0, c.width, c.height).data;
			const first = read();
			const middle = 4 * (Math.round(at.y * ratio) * c.width + Math.round(at.x * ratio));
			const colour = [0, 1, 2].map((k) => first[middle + k]!);
			const closer = () => (c as unknown as { __zoom: { k: number } }).__zoom.k;
			const k = closer();
			/**
			 * How much of the area's rim has the edge next to it, with nothing pale between. Only south of its
			 * middle: Armenia, north of it, has dots of the same colour.
			 */
			const share = (data: Uint8ClampedArray) => {
				const own = (i: number) => [0, 1, 2].every((k) => Math.abs(data[i + k]! - colour[k]!) < 12);
				let [all, good] = [0, 0];
				const from = Math.round((gulf.y + ((at.y - gulf.y) * closer()) / k) * ratio);
				for (let y = Math.max(8, from); y < c.height - 8; y++)
					for (let x = 8; x < c.width - 8; x++) {
						const i = 4 * (y * c.width + x);
						if (!own(i)) continue;
						for (const step of [4, -4, 4 * c.width, -4 * c.width]) {
							// Not a hair's breadth of something else within it.
							if (own(i + step) || own(i + 2 * step) || own(i + 3 * step)) continue;
							all++;
							for (let n = 1; n <= 7; n++) {
								const [r, g, b] = [0, 1, 2].map((k) => data[i + n * step + k]!);
								if (r! > 200 && g! > 160 && b! < 90) {
									good++;
									break;
								}
								if (Math.min(r!, g!, b!) > 105) break;
							}
						}
					}
				return all > 100 ? good / all : 0;
			};
			const shares = [share(first)];
			const { left, top } = c.getBoundingClientRect();
			const [clientX, clientY] = [left + gulf.x, top + gulf.y];
			for (let i = 0; i < 24; i++) {
				c.dispatchEvent(
					new WheelEvent('wheel', { deltaY: -50, clientX, clientY, cancelable: true })
				);
				await new Promise(requestAnimationFrame);
				await new Promise((done) => setTimeout(done));
				if (i % 4 === 3) shares.push(share(read()));
			}
			return shares;
		},
		{ at, gulf }
	);
	// Not all of it: at its corners, and in its narrowest inlets, there is none straight across.
	for (const share of shares) expect(share).toBeGreaterThan(0.65);
});

/**
 * How wide each red or green stripe is along a line of so many pixels through a place, without the first and last,
 * and how far apart they are.
 */
const stripes = (map: Locator, at: { x: number; y: number }, long = 140) =>
	map.evaluate(
		(c: HTMLCanvasElement, { x, y, long }) => {
			const ratio = c.width / c.clientWidth;
			const wide = Math.round(long * ratio);
			const { data } = c
				.getContext('2d')!
				.getImageData(Math.round(x * ratio) - wide / 2, Math.round(y * ratio), wide, 1);
			const runs: number[] = [];
			const starts: number[] = [];
			let last = '';
			for (let i = 0; i < wide; i++) {
				const [r, g, b] = [...data.slice(4 * i, 4 * i + 3)];
				// The light between them, or half of it.
				const kind = Math.min(r!, g!, b!) > 60 ? '' : r! > g! ? 'red' : 'green';
				if (kind && kind === last) runs[runs.length - 1]!++;
				else if (kind) {
					runs.push(1);
					starts.push(i);
				}
				last = kind;
			}
			return {
				all: runs.slice(1, -1).map((n) => n / ratio),
				apart: (starts.at(-1)! - starts[1]!) / (starts.length - 2) / ratio
			};
		},
		{ ...at, long }
	);

test('stripes are all as wide at any zoom', async ({ page }) => {
	// Small, as it is drawn many times.
	await page.setViewportSize({ width: 900, height: 600 });
	const time = await ownTime(page);
	const { dialog, map } = await openMap(page);
	await setYear(dialog, '800 CE');
	await dialog.getByText('Map and borders').click();
	await changes(map, () => dialog.getByRole('checkbox', { name: 'Names' }).uncheck());
	// Arabia, in the Abbasid Caliphate: gold and silver coins.
	const at = await placeOf(map, [44, 24.5]);
	await time.stop(map);
	/** Notches of a wheel, so many milliseconds apart: as quick as a hand, or all at once. */
	const zoom = async (times: number, apart = 0, deltaY = -50) => {
		for (let i = 0; i < times; i++) {
			if (i && apart) await time.pass(apart);
			await map.evaluate(
				(c, { x, y, deltaY }) => {
					const { left, top } = c.getBoundingClientRect();
					const [clientX, clientY] = [left + x, top + y];
					c.dispatchEvent(new WheelEvent('wheel', { deltaY, clientX, clientY, cancelable: true }));
				},
				{ ...at, deltaY }
			);
		}
	};
	// Straight across they are 15 pixels, and this line crosses them aslant.
	const usual = 15 * Math.SQRT2;
	const even = async () => {
		await time.rest(map);
		const { all, apart } = await stripes(map, at);
		expect(all.length).toBeGreaterThan(1);
		expect(Math.max(...all) - Math.min(...all)).toBeLessThan(4);
		// The map may rest a notch of the wheel from where they were laid: 1.15 times. Over many stripes, as each
		// is only read to a pixel.
		expect(apart).toBeGreaterThan(usual / 1.18);
		expect(apart).toBeLessThan(usual * 1.18);
	};
	await zoom(30);
	await even();
	// Stopped after every few notches, in and out again.
	for (const way of [-100, -100, -100, -100, -100, 100, 100, 100]) {
		await zoom(3, 50, way);
		await even();
	}
});

test('stripes stay on the land while the map is zoomed', async ({ page }) => {
	const time = await ownTime(page);
	const { dialog, map } = await openMap(page);
	await setYear(dialog, '800 CE');
	await dialog.getByText('Map and borders').click();
	await changes(map, () => dialog.getByRole('checkbox', { name: 'Names' }).uncheck());
	// Arabia, in the Abbasid Caliphate.
	const at = await placeOf(map, [44, 24.5]);
	await time.stop(map);
	const scale = () => map.evaluate((c) => (c as unknown as { __zoom: { k: number } }).__zoom.k);
	const zoom = async (steps: number, deltaY: number) => {
		const from = await scale();
		for (let i = 0; i < steps; i++) {
			await map.evaluate(
				(c, { x, y, deltaY }) => {
					const { left, top } = c.getBoundingClientRect();
					const [clientX, clientY] = [left + x, top + y];
					c.dispatchEvent(new WheelEvent('wheel', { deltaY, clientX, clientY, cancelable: true }));
				},
				{ ...at, deltaY }
			);
			// A frame.
			await time.pass(17);
		}
		return (await scale()) / from;
	};
	/** Where the light edges between stripes are, right of the pointer. */
	const edges = () =>
		map.evaluate((c: HTMLCanvasElement, { x, y }) => {
			const ratio = c.width / c.clientWidth;
			const wide = Math.round(90 * ratio);
			const { data } = c
				.getContext('2d')!
				.getImageData(Math.round(x * ratio), Math.round(y * ratio), wide, 1);
			const all: number[] = [];
			let light = 0;
			for (let i = 0; i < wide; i++) {
				if (Math.min(data[4 * i]!, data[4 * i + 1]!, data[4 * i + 2]!) > 120) light++;
				else if (light) {
					all.push((i - light / 2) / ratio);
					light = 0;
				}
			}
			return all;
		}, at);
	await zoom(1, -1200);
	await time.rest(map);
	const before = await edges();
	expect(before.length).toBeGreaterThan(2);
	const times = await zoom(5, -50);
	const all = await edges();
	expect(times).toBeGreaterThan(1.3);
	// Each as much farther from the pointer as the land is.
	for (const x of before.filter((x) => x * times < 85))
		expect(Math.min(...all.map((now) => Math.abs(now - x * times)))).toBeLessThan(2.5);
});

/** Arabia in the Abbasid Caliphate, close by, in the map's own time; and how far apart its stripes are. */
async function closeToArabia(page: Page) {
	const time = await ownTime(page);
	const { dialog, map } = await openMap(page);
	await setYear(dialog, '800 CE');
	await dialog.getByText('Map and borders').click();
	await changes(map, () => dialog.getByRole('checkbox', { name: 'Names' }).uncheck());
	const at = await placeOf(map, [46, 23]);
	await time.stop(map);
	await map.evaluate((c, { x, y }) => {
		const { left, top } = c.getBoundingClientRect();
		const on = { clientX: left + x, clientY: top + y, cancelable: true };
		c.dispatchEvent(new WheelEvent('wheel', { deltaY: -2200, ...on }));
	}, at);
	await time.rest(map);
	const scale = () => map.evaluate((c) => (c as unknown as { __zoom: { k: number } }).__zoom.k);
	const [first, { apart }] = [await scale(), await stripes(map, at, 300)];
	return {
		time,
		map,
		at,
		/** How much closer the map is than at first, and how much farther apart the stripes are. */
		grown: async () =>
			[(await scale()) / first, (await stripes(map, at, 300)).apart / apart] as const
	};
}

test('stripes take their usual width once, after a zoom with pauses in it', async ({ page }) => {
	const { time, map, at, grown } = await closeToArabia(page);
	for (let i = 0; i < 3; i++) {
		await map.evaluate((c, { x, y }) => {
			const { left, top } = c.getBoundingClientRect();
			const on = { clientX: left + x, clientY: top + y, cancelable: true };
			c.dispatchEvent(new WheelEvent('wheel', { deltaY: -100, ctrlKey: true, ...on }));
		}, at);
		// As a hand does that takes its time: the notch has glided to its end long before the next.
		await time.pass(450);
		const [closer, apart] = await grown();
		expect(closer).toBeGreaterThan(1.3 ** (i + 1));
		expect(apart / closer).toBeCloseTo(1, 1);
	}
	await time.rest(map);
	expect((await grown())[1]).toBeCloseTo(1, 1);
});

test.describe('with fingers', () => {
	test.use({ hasTouch: true });
	test('stripes keep to the land until the fingers of a pinch are lifted', async ({ page }) => {
		const { time, map, at, grown } = await closeToArabia(page);
		/** Two fingers, each so far from the place; or lifted. */
		const fingers = (type: string, off: number) =>
			map.evaluate(
				(c, { x, y, type, off }) => {
					const { left, top } = c.getBoundingClientRect();
					const changedTouches = [-off, off].map(
						(by, identifier) =>
							new Touch({ identifier, target: c, clientX: left + x + by, clientY: top + y })
					);
					const touches = type === 'touchend' ? [] : changedTouches;
					const all = { touches, targetTouches: touches, changedTouches };
					c.dispatchEvent(new TouchEvent(type, { ...all, bubbles: true, cancelable: true }));
				},
				{ ...at, type, off }
			);
		await fingers('touchstart', 40);
		for (const off of [50, 60, 70, 80]) {
			await fingers('touchmove', off);
			await time.pass(off === 60 ? 1500 : 17);
		}
		// Held still.
		await time.pass(1500);
		const [closer, apart] = await grown();
		expect(closer).toBeCloseTo(2, 1);
		expect(apart / closer).toBeCloseTo(1, 1);
		await fingers('touchend', 80);
		await time.rest(map);
		expect((await grown())[1]).toBeCloseTo(1, 1);
	});
});

test('an area in borders of today has a line round it over another’s dots', async ({ page }) => {
	const { dialog, map } = await openMap(page);
	await setYear(dialog, '1118');
	await dialog.getByText('Map and borders').click();
	await changes(map, () => dialog.getByRole('checkbox', { name: 'Names' }).uncheck());
	// Nor the borders of the year: the Tibetans' is there.
	await changes(map, () => dialog.getByRole('checkbox', { name: 'Borders in 1118' }).uncheck());
	await still(map);
	// Where Sichuan's paper money reaches into the Tibetans' area: nothing else is dark there.
	const from = await placeOf(map, [97.5, 33.5]);
	const to = await placeOf(map, [101, 30.5]);
	const dark = await map.evaluate(
		(c: HTMLCanvasElement, { from, to }) => {
			const ratio = c.width / c.clientWidth;
			const [x, y, w, h] = [from.x, from.y, to.x - from.x, to.y - from.y].map((v) =>
				Math.round(v * ratio)
			) as [number, number, number, number];
			const { data } = c.getContext('2d')!.getImageData(x, y, w, h);
			let count = 0;
			for (let i = 0; i < data.length; i += 4)
				if (Math.max(data[i]!, data[i + 1]!, data[i + 2]!) < 100) count++;
			return count / w;
		},
		{ from, to }
	);
	expect(dark).toBeGreaterThan(0.5);
});

test('the map turns as a globe, and remembers its projection', async ({ page }) => {
	const { dialog, map } = await openMap(page);
	await dialog.getByText('Map and borders').click();
	const projection = dialog.getByRole('combobox', { name: /Projection/ });
	await changes(map, () => projection.selectOption('Globe'));
	await changes(map, () => drag(page, map));

	await page.reload();
	await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
	await page.getByRole('button', { name: 'Map of currencies' }).click();
	await dialog.getByText('Map and borders').click();
	await expect(projection).toHaveValue('globe');
});

test('zoomed out quickly, the globe is whole at once, with no stripes at the edges', async ({
	page
}) => {
	const { dialog, map } = await openMap(page);
	await dialog.getByText('Map and borders').click();
	await dialog.getByRole('combobox', { name: 'Projection' }).selectOption('globe');
	await dialog.getByText('Map and borders').click();
	await still(map);
	const wheel = (deltaY: number, times: number) =>
		map.evaluate(
			async (c: HTMLCanvasElement, [deltaY, times]) => {
				const { left, top, width, height } = c.getBoundingClientRect();
				const [clientX, clientY] = [left + width / 2, top + height / 2];
				for (let i = 0; i < times!; i++)
					c.dispatchEvent(
						new WheelEvent('wheel', { deltaY: deltaY!, clientX, clientY, cancelable: true })
					);
				// The next frame, as it is drawn.
				await new Promise(requestAnimationFrame);
				await new Promise((done) => setTimeout(done));
				const { data } = c.getContext('2d')!.getImageData(0, 0, c.width, c.height);
				(c as unknown as { first: Uint8ClampedArray }).first = data;
			},
			[deltaY, times]
		);
	await wheel(-100, 14);
	await still(map);
	await wheel(100, 6);
	await still(map);
	/** Squares of that first frame that were wholly another colour: outlines are a little softer at first. */
	const wrong = await map.evaluate((c: HTMLCanvasElement) => {
		const { first } = c as unknown as { first: Uint8ClampedArray };
		const { data } = c.getContext('2d')!.getImageData(0, 0, c.width, c.height);
		const off = (x: number, y: number) => {
			const i = 4 * (y * c.width + x);
			return [0, 1, 2].reduce((sum, k) => sum + Math.abs(data[i + k]! - first[i + k]!), 0) > 30;
		};
		const SIDE = 8;
		let squares = 0;
		for (let x = 0; x + SIDE <= c.width; x += SIDE)
			for (let y = 0; y + SIDE <= c.height; y += SIDE) {
				let all = true;
				for (let i = 0; all && i < SIDE * SIDE; i++) all = off(x + (i % SIDE), y + (i >> 3));
				if (all) squares++;
			}
		return squares;
	});
	expect(wrong).toBeLessThan(5);
});

test('the globe can be dragged as far at the pole as anywhere', async ({ page }) => {
	const { dialog, map } = await openMap(page);
	await dialog.getByText('Map and borders').click();
	await dialog.getByRole('combobox', { name: /Projection/ }).selectOption('Globe');
	const names = dialog.getByRole('status');
	const { width, height } = (await map.boundingBox())!;
	const middle = { position: { x: width / 2, y: height / 2 } };
	const box = (await map.boundingBox())!;
	const pull = async (dx: number, dy: number) => {
		const [x, y] = [box.x + width / 2, box.y + height / 2];
		await page.mouse.move(x, y);
		await page.mouse.down();
		// Each step draws the globe, which takes a fifth of a second without a graphics chip.
		await page.mouse.move(x + dx, y + dy, { steps: 2 });
		await page.mouse.up();
	};
	// Down past the South Pole, whose middle is Antarctica, and up the other side of the world.
	for (let i = 0; i < 12; i++) {
		await pull(0, -150);
		await map.click(middle);
		if (/Antarctica/.test((await names.allTextContents()).join())) break;
	}
	await expect(names).toContainText('Antarctica');
	for (let i = 0; i < 6; i++) await pull(150, 0);
	await map.click(middle);
	await expect(names.filter({ hasText: 'Antarctica' })).toHaveCount(0);
});

test('a pencil that trembles still selects, and a drag does not', async ({ page }) => {
	const { dialog, map } = await openMap(page);
	const here = dialog.getByRole('status');
	/** As Safari has it: pointer events, and no click once d3-zoom has stopped the touch. */
	const stroke = (dx: number) =>
		map.evaluate((c, dx) => {
			const { left, top, width, height } = c.getBoundingClientRect();
			const [x, y] = [left + width * 0.56, top + height * 0.45];
			const send = (type: string, by: number) =>
				c.dispatchEvent(
					new PointerEvent(type, {
						pointerId: 7,
						pointerType: 'pen',
						isPrimary: true,
						bubbles: true,
						clientX: x + by,
						clientY: y
					})
				);
			send('pointerdown', 0);
			send('pointermove', dx);
			send('pointerup', dx);
		}, dx);
	await stroke(60);
	await expect(here).toHaveCount(0);
	await stroke(3);
	await expect(here).toBeVisible();
});

test('two taps that are not quite at one place zoom in', async ({ page }) => {
	const { map } = await openMap(page);
	const scale = () => map.evaluate((c) => (c as unknown as { __zoom: { k: number } }).__zoom.k);
	/** Taps by finger, each this far to the right and moving a little: as pointers and as touches. */
	const taps = (...at: number[]) =>
		map.evaluate((c, at) => {
			const { left, top, width, height } = c.getBoundingClientRect();
			const clientY = top + height * 0.45;
			for (const by of at) {
				const send = (type: 'start' | 'move' | 'end', clientX: number) => {
					const pointer = { start: 'pointerdown', move: 'pointermove', end: 'pointerup' }[type];
					const of = { pointerId: 7, pointerType: 'touch', isPrimary: true, bubbles: true };
					c.dispatchEvent(new PointerEvent(pointer, { ...of, clientX, clientY }));
				};
				const x = left + width * 0.5 + by;
				send('start', x);
				send('move', x + 6);
				send('end', x + 6);
			}
		}, at);
	await taps(0, 120);
	await page.waitForTimeout(700);
	expect(await scale()).toBe(1);
	await taps(0, 25);
	await expect.poll(scale).toBeCloseTo(2, 5);
});

test('the sidebar folds away, the map has its width, and it is so the next time', async ({
	page
}) => {
	let { dialog, map } = await openMap(page);
	const settings = () => dialog.getByText('Map and borders');
	const list = () => dialog.getByRole('heading', { name: /^\d+ currencies in/ });
	const fold = () => dialog.getByRole('button', { name: /^(Settings and c|C)urrencies$/ });
	await expect(fold()).toHaveAttribute('aria-expanded', 'true');
	const before = (await map.boundingBox())!;
	const side = (await dialog.getByRole('complementary').boundingBox())!;
	const wide = side.width;
	// It has the whole of its side: the legend ends where the map does.
	const [legend, whole] = [
		(await dialog.locator('footer').boundingBox())!,
		(await dialog.boundingBox())!
	];
	expect(side.y + side.height).toBeGreaterThan(whole.y + whole.height - 6);
	expect(side.x + side.width).toBeGreaterThan(whole.x + whole.width - 6);
	expect(legend.x + legend.width).toBeCloseTo(before.x + before.width, -1);

	await changes(map, () => fold().click());
	await expect(fold()).toHaveAttribute('aria-expanded', 'false');
	await expect(settings()).toBeHidden();
	await expect(list()).toBeHidden();
	const after = (await map.boundingBox())!;
	expect(after.width).toBeGreaterThan(before.width + wide - 20);
	// The legend, as wide as the map, needs fewer lines.
	expect(after.height).toBeGreaterThan(before.height - 1);
	// The tab is at the dialog's own edge, to open it again.
	const tab = (await fold().boundingBox())!;
	expect(tab.x + tab.width).toBeGreaterThan(whole.x + whole.width - 6);

	// In the other views too, and after the page is opened anew.
	await dialog.getByRole('button', { name: 'List', exact: true }).click();
	await expect(list()).toBeHidden();
	({ dialog, map } = await openMap(page));
	await expect(list()).toBeHidden();
	await changes(map, () => fold().press('Enter'));
	await expect(settings()).toBeVisible();
	await expect(list()).toBeVisible();
	expect((await map.boundingBox())!.width).toBeCloseTo(before.width, 0);

	// A phone has no side: what the sidebar has is under the map, folded or not.
	await fold().click();
	await page.setViewportSize({ width: 390, height: 780 });
	await expect(fold()).toBeHidden();
	await expect(settings()).toBeVisible();
	await expect(list()).toBeVisible();
});

test('the map has most of a tablet’s screen', async ({ page }) => {
	for (const [width, height] of [
		[1180, 820],
		[820, 1180]
	] as const) {
		await page.setViewportSize({ width, height });
		const { dialog, map } = await openMap(page);
		const box = (await map.boundingBox())!;
		expect((box.width * box.height) / (width * height)).toBeGreaterThan(0.5);
		// The notes don't take its room.
		await dialog.getByText('Sources and notes').click();
		await expect(dialog.getByRole('link', { name: /Cliopatria/ })).toBeVisible();
		expect((await map.boundingBox())!.height).toBeCloseTo(box.height, 0);
	}
});

test('every projection draws the world', async ({ page }) => {
	const { dialog, map } = await openMap(page);
	await dialog.getByText('Map and borders').click();
	const projection = dialog.getByRole('combobox', { name: /Projection/ });
	for (const name of ['Natural Earth', 'Winkel Tripel', 'Mollweide', 'Gall–Peters', 'Plate carrée'])
		await changes(map, () => projection.selectOption(name));
});

test('the map is as it was left when it is opened again', async ({ page }) => {
	const { dialog, map } = await openMap(page);
	await setYear(dialog, '1929');
	await dialog.getByText('Map and borders').click();
	await map.focus();
	for (const key of ['+', '+', '+', 'ArrowLeft', 'ArrowUp']) await page.keyboard.press(key);
	const { width, height } = (await map.boundingBox())!;
	await map.click({ position: { x: width / 2, y: height / 2 } });
	await page.mouse.move(0, 0);
	const names = await dialog.getByRole('status').allTextContents();
	const before = await still(map);

	await page.keyboard.press('Escape');
	await expect(dialog).toBeHidden();
	await page.getByRole('button', { name: 'Map of currencies' }).click();
	await map.waitFor();
	await page.mouse.move(0, 0);
	await expect(dialog.getByRole('textbox', { name: 'Year' })).toHaveValue('1929');
	await expect(dialog.getByRole('checkbox', { name: 'Names' })).toBeVisible();
	await expect.poll(() => drawn(map)).toBe(before);
	expect(await dialog.getByRole('status').allTextContents()).toEqual(names);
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
	await expect(map).toHaveAccessibleName(
		/denarius was used in 100 CE: Caucasian Albania, Caucasian Iberia, Kingdom of Armenia, Roman Empire/
	);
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
	await expect(place('Cyprus (northern part)')).toContainText(
		/Cypriot Pound\s*CYP\s*Turkish Lira\s*TRY/
	);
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
	await expect(map).toHaveAccessibleName(
		/denarius was used in 100 CE: Caucasian Albania, Caucasian Iberia, Kingdom of Armenia, Roman Empire/
	);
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

test('the map keeps its size from year to year, and is never blank', async ({ page }) => {
	const { dialog, map } = await openMap(page);
	const height = (await map.boundingBox())!.height;
	// Each side of every change of border file, the war years, and the first disputes.
	for (const year of ['2011', '2012', '2011', '1945', '1942', '1886', '1885', '1700', '1499']) {
		await setYear(dialog, year);
		expect((await map.boundingBox())!.height, year).toBe(height);
	}
	await setYear(dialog, '1499');
	await still(map);
});

test('the list has the money of the place tapped, and leads to its details @mobile', async ({
	page
}) => {
	const { dialog, map } = await openMap(page);
	const rows = dialog.getByRole('button', { name: /^Details of / });
	await expect(rows.nth(5)).toBeVisible();
	await tap(map, [134, -25]);
	await expect(
		dialog.getByRole('heading', { name: `Australia in ${new Date().getUTCFullYear()}` })
	).toBeVisible();
	await expect(rows).toHaveCount(1);
	await dialog.getByRole('button', { name: /^All \d+ currencies/ }).click();
	await expect(rows.nth(5)).toBeVisible();
	await tap(map, [134, -25]);
	await dialog.getByRole('button', { name: 'Details of Australian Dollar' }).click();
	const details = page.getByRole('dialog', { name: /Browse/ });
	await expect(details.getByRole('heading', { name: 'Australian Dollar' }).first()).toBeVisible();
	await details.getByRole('button', { name: 'Close' }).click();
	await expect(details).toBeHidden();
	await expect(dialog.getByRole('button', { name: 'Details of Australian Dollar' })).toBeVisible();
});

test('what the view shows is all there in large text on a small phone', async ({ page }) => {
	await page.setViewportSize({ width: 360, height: 780 });
	const { dialog } = await openMap(page);
	await page.addStyleTag({ content: 'html { font-size: 150% !important }' });
	const views = dialog.getByRole('group', { name: 'View' });
	const hint = views.getByText('Where currencies were used in one year');
	const [box, whole] = [(await hint.boundingBox())!, (await views.boundingBox())!];
	expect(box.x + box.width).toBeLessThanOrEqual(whole.x + whole.width + 1);
	// Beside the buttons there was room for a word to a line, and not for all of it.
	expect(await hint.evaluate((e) => e.scrollWidth <= e.clientWidth || !e.clientWidth)).toBe(true);
	expect(box.width).toBeGreaterThan(whole.width / 2);
});
