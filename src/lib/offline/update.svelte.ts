/**
 * The page's side of the service worker (src/service-worker): registering it, and moving to a new
 * build of the site when this page can no longer go on with its own.
 */
class Update {
	/** The site has been updated, and this page can't load the data that goes with its code. */
	outdated = $state(false);
	/** A newer build is here: this page works, in the old one. */
	ready = $state(false);
	#worker: Promise<typeof import('./register.js')> | undefined;

	/**
	 * Register the service worker, once the page has loaded and its content is `shown`: it stores the whole
	 * build, which would compete with them. `base` is the site's root, ending in a slash.
	 */
	start(base: string, shown: Promise<void>): void {
		// Not in development, where the files aren't built; nor in the single-file build.
		if (!import.meta.env.PROD || import.meta.env.MODE === 'file') return;
		// A script that is no longer on the server: another build has replaced this one.
		addEventListener('vite:preloadError', () => {
			if (navigator.onLine) this.outdated = true;
		});
		if (!('serviceWorker' in navigator)) return;
		let controlled = !!navigator.serviceWorker.controller;
		navigator.serviceWorker.addEventListener('controllerchange', () => {
			// The first worker taking on its page is no update. Later, another tab asked for one.
			if (controlled) this.outdated = true;
			controlled = true;
		});
		const go = async () => {
			await shown;
			this.#worker = import('./register.js');
			// Refused (a private window, storage blocked): the site works, online only.
			this.#worker.then((w) => w.register(base, () => (this.ready = true))).catch(() => {});
		};
		if (document.readyState === 'complete') go();
		else addEventListener('load', go, { once: true });
	}

	/** Load the page again, in the newest build. */
	async reload(): Promise<void> {
		try {
			await (await this.#worker)?.renew();
		} catch {
			// Offline, or the new build isn't all there yet.
		}
		location.reload();
	}
}

export const update = new Update();
