// See https://svelte.dev/docs/kit/types#app.d.ts
declare global {
	/** Content hash of static/data/core/history.json (see vite.config.ts). */
	const __HISTORY_VERSION__: string;
	namespace App {
		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};
