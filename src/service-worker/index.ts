/**
 * The service worker (docs/spec.md U7, U8): the site works offline after the first visit, and data
 * fetched once is kept. SvelteKit builds it and lists the build's files (`$app/manifest`); the page
 * registers it (src/lib/offline/update.svelte.ts). The single-file build has none.
 *
 * An update never mixes builds:
 *  - The pages, scripts and styles of a build are stored together before it is used, and a page is
 *    always served from the same store as its scripts.
 *  - A new build waits until no page of the old one is open, or the reader asks for it.
 *  - Data is checked against the digest its build recorded (store.ts). A page of an older build is
 *    given that build's data from the store, or told it is out of date, never the newer data.
 */
import { version } from '$app/env';
import { assets, immutable, prerendered } from '$app/manifest';
import { self } from '$app/service-worker';
import { packs } from 'virtual:packs';
import {
	DATA_CACHE,
	DOWNLOAD_HEADER,
	fetchFile,
	fileFor,
	fileUrl,
	SHELL_PREFIX,
	type PackFile
} from '#lib/offline/store.js';
import { OUTDATED_STATUS, OutdatedError } from '#lib/offline/outdated.js';

const SHELL = `${SHELL_PREFIX}${version}`;
/** The site's root, ending in a slash: GitHub Pages serves it from a folder. */
const BASE = new URL('./', self.location.href).href;
const url = (path: string) => new URL(path.replace(/^\//, ''), BASE).href;

const files = packs.flatMap((p) => p.files);
/** The pages, and the pictures' credits. The other data made with them is in the pages. */
const PAGES = new Set(
	prerendered.map((p) => url(p.path)).filter((u) => !/\.[a-z]+$/.test(new URL(u).pathname))
);
const PRERENDERED = new Set([...PAGES, url('catalog/pictures.json')]);
/** How a page, and a data file made with it, say which build they are of. */
const APP_VERSION = `<meta name="app-version" content="${version}"`;
const BUILD = `"build":"${version}"`;
/** Files outside the build's hashed ones that the pages use. The data is in the pages or packs. */
const EXTRAS = assets.map((a) => url(a.path)).filter((u) => !/\/(data|pictures)\//.test(u));
const IMMUTABLE = new Set(immutable.map((f) => url(f.path)));

async function storeShell() {
	const shell = await caches.open(SHELL);
	const add = async (u: string, init?: RequestInit) => {
		const res = await fetch(u, init);
		if (!res.ok) throw new Error(`${u}: HTTP ${res.status}`);
		await shell.put(u, res);
	};
	await Promise.all([
		// Their names are hashes of their content: one an earlier build stored is the same.
		...[...IMMUTABLE].map(async (u) => {
			const had = await caches.match(u);
			await (had ? shell.put(u, had) : add(u));
		}),
		...EXTRAS.map((u) => add(u, { cache: 'no-cache' })),
		...[...PRERENDERED].map(async (u) => {
			const res = await fetch(u, { cache: 'no-cache' });
			const body = await res.text();
			// While a new build is going up, the server can still send the old one's page.
			if (!res.ok || !(body.includes(APP_VERSION) || body.includes(BUILD)))
				throw new Error(`${u} is not of build ${version}`);
			const type = u.endsWith('.json') ? 'application/json' : 'text/html; charset=utf-8';
			await shell.put(u, new Response(body, { headers: { 'content-type': type } }));
		})
	]);
}

/** Data the reader had offline stays so: fetch this build's version of what changed. */
async function renewData() {
	const data = await caches.open(DATA_CACHE);
	const had = new Set((await data.keys()).map((r) => r.url));
	const stale = new Set(
		[...had].flatMap((u) => {
			const file = fileFor(u, BASE, files);
			return file && !had.has(fileUrl(file, BASE)) ? [file] : [];
		})
	);
	for (const file of stale) {
		const res = await fetchFile(file, BASE);
		// No room for both versions: the update matters more.
		await data.put(fileUrl(file, BASE), res).catch(() => {});
	}
}

self.addEventListener('install', (event) => {
	event.waitUntil(storeShell().then(renewData));
});

/** Drop earlier builds' shells, and data no longer used. */
async function tidy() {
	for (const name of await caches.keys())
		if (name.startsWith(SHELL_PREFIX) && name !== SHELL) await caches.delete(name);
	const data = await caches.open(DATA_CACHE);
	const current = new Set(files.map((f) => fileUrl(f, BASE)));
	for (const request of await data.keys())
		if (!current.has(request.url)) await data.delete(request);
}

self.addEventListener('activate', (event) => {
	// The page that registered the first worker gets it too, so it can go offline at once.
	event.waitUntil(tidy().then(() => self.clients.claim()));
});

self.addEventListener('message', (event) => {
	if ((event.data as { type?: string } | null)?.type === 'activate') void self.skipWaiting();
});

/** A file of a pack: from the store, or fetched, checked and stored. */
async function pack(file: PackFile, request: Request): Promise<Response> {
	const data = await caches.open(DATA_CACHE);
	const asked = new URL(request.url).searchParams.get('v');
	const key = fileUrl(file, BASE);
	const stored = await data.match(asked && asked !== file.version ? request.url : key);
	if (stored) return stored;
	const outdated = () => new Response('Another version of the site', { status: OUTDATED_STATUS });
	// Another build's page: only this build's file can be fetched now.
	if (asked && asked !== file.version) return outdated();
	try {
		const res = await fetchFile(file, BASE);
		// No room, or storage refused: it still works, online.
		await data.put(key, res.clone()).catch(() => {});
		return res;
	} catch (e) {
		if (!(e instanceof OutdatedError)) throw e;
		// The server has a newer build: find it. A picture (no version asked) is harmless as it is.
		self.registration.update().catch(() => {});
		return asked ? outdated() : fetch(request);
	}
}

/**
 * Sent in place of a page when a new build is waiting: asks its worker to take over, and loads the
 * page again only once it has. Loaded again any sooner, the page could be asked of this worker while
 * it was being stopped, and the browser then never answered: a blank page. The ten seconds are for
 * a worker that never says.
 */
const TAKE_OVER = `<!doctype html><script>
const again = () => location.reload();
setTimeout(again, 10000);
navigator.serviceWorker.getRegistration().then((r) => {
	const next = r && (r.waiting || r.active);
	if (!next) return again();
	const step = () => {
		if (next.state === 'installed') next.postMessage({ type: 'activate' });
		else if (next.state !== 'activating') again();
	};
	next.addEventListener('statechange', step);
	step();
}, again);
</script>`;

/** A page of the site, from the store with its scripts; the newest build if one is waiting. */
async function page(event: FetchEvent, at: string): Promise<Response> {
	const { waiting } = self.registration;
	if (waiting) {
		const open = await self.clients.matchAll({ type: 'window' });
		// The tab being loaded again is the only one: nothing else is using this build.
		if (open.length < 2)
			return new Response(TAKE_OVER, {
				headers: { 'content-type': 'text/html; charset=utf-8' }
			});
	}
	return (await (await caches.open(SHELL)).match(at)) ?? fetch(event.request);
}

self.addEventListener('fetch', (event) => {
	const { request } = event;
	if (request.method !== 'GET' || !request.url.startsWith(BASE)) return;
	const { origin, pathname } = new URL(request.url);
	// Links name the conversion after the path, which is all that tells pages apart.
	const at = (origin + pathname).replace(/(index)?\.html$/, '');
	if (request.mode === 'navigate') {
		if (PAGES.has(at)) event.respondWith(page(event, at));
		else if (EXTRAS.includes(origin + pathname))
			event.respondWith(caches.match(origin + pathname).then((r) => r ?? fetch(request)));
		return;
	}
	if (request.headers.has(DOWNLOAD_HEADER)) return;
	const file = fileFor(request.url, BASE, files);
	if (file) event.respondWith(pack(file, request));
	else if (
		IMMUTABLE.has(origin + pathname) ||
		PRERENDERED.has(origin + pathname) ||
		EXTRAS.includes(origin + pathname)
	)
		event.respondWith(caches.match(origin + pathname).then((r) => r ?? fetch(request)));
});
