/** Registering the service worker and changing to a new one, loaded after the page (N1). */
import { DATA_CACHE, fetchFile, fileFor, fileUrl, storedFiles, type PackFile } from './store.js';

let registration: ServiceWorkerRegistration | undefined;

/** `base` is the site's root, ending in a slash. `ready`: a newer build is here, and waits to be used. */
export async function register(base: string, ready: () => void): Promise<void> {
	registration = await navigator.serviceWorker.register(`${base}service-worker.js`);
	const found = registration;
	// Not the first worker of all, which no page is waiting for.
	const tell = () => {
		if (found.waiting && navigator.serviceWorker.controller) ready();
	};
	tell();
	found.addEventListener('updatefound', () =>
		found.installing?.addEventListener('statechange', tell)
	);
	// A page left open for days looks for one when it is come back to.
	document.addEventListener('visibilitychange', () => {
		if (document.visibilityState === 'visible') found.update().catch(() => {});
	});
	await navigator.serviceWorker.ready;
	await keepLoaded(base);
}

/** Get the newest build's worker, if there is one, and let it take over. */
export async function renew(): Promise<void> {
	if (!registration) return;
	await registration.update();
	const next = registration.installing ?? registration.waiting;
	if (next) await activate(next);
}

/** Wait until a new worker is in, and has taken over; or a minute, on a slow connection. */
function activate(worker: ServiceWorker): Promise<void> {
	return new Promise((resolve) => {
		const step = () => {
			if (worker.state === 'installed') worker.postMessage({ type: 'activate' });
			if (worker.state === 'activated' || worker.state === 'redundant') resolve();
		};
		worker.addEventListener('statechange', step);
		step();
		setTimeout(resolve, 60_000);
	});
}

/** On a first visit, data can be fetched before the worker is there to keep it: keep it now. */
async function keepLoaded(base: string): Promise<void> {
	const { packs } = await import('virtual:packs');
	const root = new URL(base, location.href).href;
	const files = packs.flatMap((p) => p.files);
	const loaded = new Set<PackFile>();
	for (const { name } of performance.getEntriesByType('resource')) {
		const file = fileFor(name, root, files);
		if (file) loaded.add(file);
	}
	if (!loaded.size) return;
	const stored = await storedFiles([...loaded], root);
	const cache = await caches.open(DATA_CACHE);
	for (const file of loaded)
		if (!stored.has(file.path)) await cache.put(fileUrl(file, root), await fetchFile(file, root));
}
