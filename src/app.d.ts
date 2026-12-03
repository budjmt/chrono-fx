// See https://svelte.dev/docs/kit/types#app.d.ts
declare global {
	/** Content hash of each lazily loaded file under static/data/ (see vite.config.ts). */
	const __DATA_VERSIONS__: Record<string, string>;
	namespace App {
		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		interface PageState {
			/** The conversion (link parameters) a history entry shows. */
			conversion?: string;
		}
		// interface Platform {}
	}
}

export {};
