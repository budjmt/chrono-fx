/**
 * The page's side of the service worker (src/service-worker): registering it, and moving to a new
 * build of the site when this page can no longer go on with its own.
 */
import { DATA_CACHE, fetchFile, fileFor, fileUrl, storedFiles, type PackFile } from './store.js';

class Update {
	/** The site has been updated, and this page can't load the data that goes with its code. */
	outdated = $state(false);
	#registration: ServiceWorkerRegistration | undefined;

	/**
	 * Register the service worker, once the page has loaded, so it doesn't compete with it. `base`
	 * is the site's root, ending in a slash.
	 */
	start(base: string): void {
		// Not in development, where the files aren't built; nor in the single-file build.
		if (!import.meta.env.PROD || import.meta.env.MODE === 'file') return;
		if (!('serviceWorker' in navigator)) return;
		const go = () => void this.#register(base);
		if (document.readyState === 'complete') go();
		else addEventListener('load', go, { once: true });
	}

	async #register(base: string): Promise<void> {
		const { serviceWorker } = navigator;
		let controlled = !!serviceWorker.controller;
		serviceWorker.addEventListener('controllerchange', () => {
			// The first worker taking on its page is no update. Later, another tab asked for one.
			if (controlled) this.outdated = true;
			controlled = true;
		});
		try {
			this.#registration = await serviceWorker.register(`${base}service-worker.js`);
			await serviceWorker.ready;
			await keepLoaded(base);
		} catch {
			// Refused (a private window, storage blocked): the site works, online only.
		}
	}

	/** Load the page again, in the newest build. */
	async reload(): Promise<void> {
		const r = this.#registration;
		try {
			if (r) {
				await r.update();
				const next = r.installing ?? r.waiting;
				if (next) await activate(next);
			}
		} catch {
			// Offline, or the new build isn't all there yet.
		}
		location.reload();
	}
}

/** Wait until a new worker is in, and has taken over; or ten seconds, on a slow connection. */
function activate(worker: ServiceWorker): Promise<void> {
	return new Promise((resolve) => {
		const step = () => {
			if (worker.state === 'installed') worker.postMessage({ type: 'activate' });
			if (worker.state === 'activated' || worker.state === 'redundant') resolve();
		};
		worker.addEventListener('statechange', step);
		step();
		setTimeout(resolve, 10_000);
	});
}

/** On a first visit, data can be fetched before the worker is there to keep it: keep it now. */
async function keepLoaded(base: string): Promise<void> {
	const { packs } = await import('virtual:packs');
	const root = new URL(base, location.href).href;
	const files = packs.flatMap((p) => p.files);
	// A local, not shown anywhere.
	// eslint-disable-next-line svelte/prefer-svelte-reactivity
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

export const update = new Update();
