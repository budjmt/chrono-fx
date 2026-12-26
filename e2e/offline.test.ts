import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { expect, test as base, type BrowserContext, type Page } from '@playwright/test';
import { servePages, type PagesServer } from '../scripts/dev/pages-server.js';
import { PACKS } from '../src/lib/data/packs.js';
import { bundled, PROVIDERS } from './helpers.js';

/**
 * Offline use (docs/spec.md U7, U8), with the service worker the other tests go without. Each test
 * has a server of its own, to go down or to have a new build put on it.
 */
const test = base.extend<{ site: PagesServer }>({
	// eslint-disable-next-line no-empty-pattern
	site: async ({}, use) => {
		const site = await servePages('build');
		await use(site);
		await site.close();
	}
});
test.use({
	serviceWorkers: 'allow',
	// No site but the test's own: refused by the browser, as a route for them would also pass every
	// request of the service worker's through the test, which more than doubled these tests' time.
	launchOptions: { args: ['--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE localhost'] }
});

/**
 * Offline, without what the browser itself has cached: what the page has then is what the service
 * worker kept.
 */
async function goOffline(page: Page) {
	const browser = await page.context().newCDPSession(page);
	await browser.send('Network.clearBrowserCache');
	await browser.detach();
	await page.context().setOffline(true);
}

/** The service worker has stored the site and has this page. */
async function offlineReady(page: Page) {
	await page.waitForFunction(() => !!navigator.serviceWorker.controller, null, { timeout: 30_000 });
}

/** A data file is in the store. */
const stored = (page: Page, name: string) =>
	expect
		.poll(() =>
			page.evaluate(async (name) => {
				const keys = await (await caches.open('chronofx-data-v1')).keys();
				return keys.some((r) => r.url.includes(name));
			}, name)
		)
		.toBe(true);

const PINNED = '?from=DEM&fromYear=1975&to=USD&amount=50';

test('works offline after the first visit, and says how old the rates are', async ({
	page,
	site
}) => {
	const errors: string[] = [];
	page.on('pageerror', (e) => errors.push(String(e)));
	await page.goto(site.url);
	await offlineReady(page);
	await goOffline(page);
	await page.reload();
	await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
	await expect(page.locator('.summary')).toContainText('EUR');
	await expect(page.locator('.result')).toContainText(`Rates from ${bundled.date} (offline).`);
	// SvelteKit's version reaches the page's code (scripts/build/first-page.ts).
	expect(await build(page)).toMatch(/^\d+$/);
	// The parts of the page that load late, and the icons.
	await page.getByRole('button', { name: 'Settings' }).click();
	await expect(page.getByRole('dialog', { name: 'Settings' })).toBeVisible();
	expect(errors).toEqual([]);
});

test('data fetched on the first visit is there offline, and what was not says so', async ({
	page,
	site
}) => {
	// Asked for before the service worker is there to keep it.
	await page.goto(site.url + PINNED);
	await expect(page.locator('.summary')).toContainText('USD at today’s prices');
	await offlineReady(page);
	await stored(page, 'history.json');
	// Read once the page has settled: it is empty for a moment while the page is drawn again.
	const summary = () => page.locator('.summary').innerText();
	await expect.poll(summary).toContain('USD at today’s prices');
	const online = await summary();
	await goOffline(page);
	await page.reload();
	await expect.poll(summary).toBe(online);

	await page.getByRole('button', { name: 'Browse currencies' }).click();
	const dialog = page.getByRole('dialog', { name: 'Browse currencies' });
	await expect(dialog).toContainText('Couldn’t load data coverage');
});

test('fetches today’s rates once the connection is back', async ({ page, context, site }) => {
	await page.goto(site.url);
	await offlineReady(page);
	await goOffline(page);
	await page.reload();
	await expect(page.locator('.result')).toContainText('(offline)');
	await context.route(PROVIDERS, (route) =>
		route.request().url().includes('frankfurter')
			? route.fulfill({
					json: Object.entries(bundled.rates)
						.filter(([quote]) => quote !== 'USD')
						.map(([quote, r]) => ({
							date: '2026-12-23',
							base: 'USD',
							quote,
							rate: quote === 'EUR' ? 0.5 : r.perUsd
						}))
				})
			: route.abort()
	);
	await context.setOffline(false);
	await expect(page.getByLabel('Amount in Euro')).toHaveValue('50.00');
	await expect(page.locator('.result')).not.toContainText('(offline)');
});

/**
 * Put a new build on the server: another version, other history data, and other names for the
 * scripts, as a real one has.
 */
function newBuild(site: PagesServer) {
	const old = /<meta name="app-version" content="([^"]+)"/.exec(
		readFileSync('build/index.html', 'utf8')
	)![1]!;
	const history = readFileSync('build/data/core/history.json');
	const { version } = JSON.parse(history.toString()) as { version: string };
	const next = Buffer.from(history.toString().replace(version, 'history-newer'));
	const digest = (b: Buffer) => createHash('sha256').update(b).digest('hex');
	const [was, now] = [digest(history), digest(next)];
	const text = (body: Buffer) =>
		Buffer.from(
			body
				.toString()
				.replaceAll(old, `${old}-newer`)
				.replaceAll(version, 'history-newer')
				.replaceAll(was, now)
				.replaceAll('_app/immutable/', '_app/immutable-newer/')
		);
	site.deploy((path) => {
		if (path.endsWith('/history.json')) return { edit: () => next };
		if (path.startsWith('/_app/immutable/')) return { path: '/gone' };
		return {
			path: path.replace('/_app/immutable-newer/', '/_app/immutable/'),
			...(/^[^.]*$|\.(js|html|css)$|^\/catalog\//.test(path) && { edit: text })
		};
	});
	return `${old}-newer`;
}

const build = (page: Page) =>
	page.locator('meta[name="app-version"]').getAttribute('content') as Promise<string>;

/** A new service worker has stored its build and is waiting for this one's pages to close. */
const updateWaiting = (page: Page) =>
	page.evaluate(async () => {
		const r = await navigator.serviceWorker.ready;
		await r.update();
		while (!r.waiting) await new Promise((f) => setTimeout(f, 50));
	});

test('an open page never gets a newer build’s data', async ({ page, site }) => {
	// Two builds are stored whole, one after the other: long on a busy machine.
	test.slow();
	await page.goto(site.url);
	await offlineReady(page);
	const next = newBuild(site);
	// Needs the history, which only the newer build has now.
	await page.getByRole('button', { name: 'Pin a year for the source amount' }).click();
	const notice = page.getByText('ChronoFX has been updated since you opened this page');
	await expect(notice).toBeVisible();
	await expect(page.locator('.summary')).not.toContainText('1990');
	await page.getByRole('button', { name: 'Load again' }).click();
	// The new build's worker first stores the whole of it.
	await expect.poll(() => build(page), { timeout: 20_000 }).toBe(next);
	await expect(page.locator('.summary')).toContainText('1990');
	await expect(notice).toBeHidden();
});

test('so too on a first visit, with no service worker yet', async ({ browser, site }) => {
	const context: BrowserContext = await browser.newContext({ serviceWorkers: 'block' });
	await context.route(PROVIDERS, (route) => route.abort());
	const page = await context.newPage();
	await page.goto(site.url);
	await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
	newBuild(site);
	await page.getByRole('button', { name: 'Pin a year for the source amount' }).click();
	await expect(page.getByText('ChronoFX has been updated')).toBeVisible();
	await expect(page.locator('.summary')).not.toContainText('1990');
	await context.close();
});

test('a new build is used from the next load, whole, with the data kept offline renewed', async ({
	page,
	site
}) => {
	// Two builds, as above.
	test.slow();
	await page.goto(site.url + PINNED);
	await expect(page.locator('.summary')).toContainText('USD at today’s prices');
	await offlineReady(page);
	await stored(page, 'history.json');
	const old = await build(page);
	const next = newBuild(site);
	await updateWaiting(page);
	expect(await build(page)).toBe(old);
	await expect(page.getByText('A new version of ChronoFX is ready.')).toBeVisible();
	await goOffline(page);
	let loads = 0;
	page.on('framenavigated', () => loads++);
	await page.reload();
	await expect.poll(() => build(page)).toBe(next);
	// The page that waits for the new worker, then the new build's. More would mean it was loaded
	// again before that worker had taken over, which could leave it blank for good.
	expect(loads).toBe(2);
	await expect(page.locator('.summary')).toContainText('USD at today’s prices');
	const kept = await page.evaluate(async () =>
		(await (await caches.open('chronofx-data-v1')).keys()).map((r) => r.url)
	);
	// The map's files are kept too, being read ahead.
	const history = kept.filter((u) => u.includes('history.json'));
	expect(history).toHaveLength(1);
	expect(history[0]).toContain('history-newer');
});

/** Those in "everything": all but the ones to tick. Each is one file. */
const DATA_PACKS = PACKS.filter((p) => !p.optional).length;

const settings = async (page: Page) => {
	await page.getByRole('button', { name: 'Settings' }).click();
	const dialog = page.getByRole('dialog', { name: 'Settings' });
	return dialog.getByRole('group', { name: 'Offline use' });
};

test('downloads everything for offline use, showing the size first, and removes it', async ({
	page,
	site
}) => {
	await page.goto(site.url);
	await offlineReady(page);
	const offline = await settings(page);
	const download = offline.getByRole('button', { name: /^Download everything .*about [\d.]+ MB/ });
	await download.click();
	await expect(offline.getByRole('status')).toContainText('now works offline');
	await expect(download).toBeHidden();
	await expect(offline.getByText('Kept', { exact: true })).toHaveCount(DATA_PACKS);

	await goOffline(page);
	await page.goto(site.url + PINNED);
	await expect(page.locator('.summary')).toContainText('USD at today’s prices');
	await page.goto(`${site.url}?from=USDC&fromYear=2023-03-11&to=USD&toYear=2023-03-11&amount=100`);
	await expect(page.getByLabel('Amount in US Dollar')).toHaveValue('97.06');
	await page.getByRole('button', { name: 'Browse currencies' }).click();
	const dialog = page.getByRole('dialog', { name: 'Browse currencies' });
	await expect(dialog.getByRole('button', { name: /^Details of / }).first()).toBeVisible();
	await expect(dialog).not.toContainText('Couldn’t load');
	await page.keyboard.press('Escape');

	const again = await settings(page);
	await again.getByRole('button', { name: /^Remove offline data/ }).click();
	await expect(again.getByRole('status')).toContainText('Removed');
	expect(await page.evaluate(() => caches.has('chronofx-data-v1'))).toBe(true);
	const left = await page.evaluate(async () =>
		(await (await caches.open('chronofx-data-v1')).keys()).map((r) => r.url)
	);
	expect(left).toEqual([]);
	await page.goto(site.url + PINNED);
	await expect(page.locator('.result')).toContainText('Couldn’t load historical data');
});

test('a download that fails part way keeps what arrived, and can go on', async ({ page, site }) => {
	await page.goto(site.url);
	await offlineReady(page);
	site.deploy((path) => (path.endsWith('/details.json') ? { path: '/gone' } : {}));
	const offline = await settings(page);
	await offline.getByRole('button', { name: /^Download everything/ }).click();
	await expect(offline.getByRole('status')).toContainText(
		`1 of ${DATA_PACKS} files couldn’t be downloaded`
	);
	await expect(offline.getByText('Kept', { exact: true })).toHaveCount(DATA_PACKS - 1);
	site.deploy(() => ({}));
	await offline.getByRole('button', { name: /^Download everything/ }).click();
	await expect(offline.getByRole('status')).toContainText('now works offline');
	await expect(offline.getByText('Kept', { exact: true })).toHaveCount(DATA_PACKS);
});
