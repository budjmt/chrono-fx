// See https://svelte.dev/docs/kit/types#app.d.ts
declare global {
	/** Content hash of each lazily loaded file under static/data/ (see vite.config.ts). */
	const __DATA_VERSIONS__: Record<string, string>;
	/** The deployed site's address, for the single-file build (see vite.config.ts). */
	const __LIVE_SITE__: string;
	namespace App {
		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		interface PageState {
			/** The conversion (link parameters) a history entry shows. */
			conversion?: string;
			/** Popups open over the page, a step each, for Back to undo (lib/stores/layers). */
			layers?: string[];
		}
		// interface Platform {}
	}
}

// Svelte's list of event attributes leaves this one out.
declare module 'svelte/elements' {
	interface DOMAttributes<T extends EventTarget> {
		onanimationcancel?: AnimationEventHandler<T> | undefined | null;
	}
}

export {};
