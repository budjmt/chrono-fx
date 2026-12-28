import type { Plugin } from 'vite';

/**
 * What the libraries bring into the browser's scripts that never runs there (docs/spec.md N1), by
 * file, and what it exports:
 *  - `uneval` writes data as JavaScript, into a page: the server's work. SvelteKit sets it up in one
 *    function with the reading and writing that the browser does.
 *  - Custom elements, which no component here is. Svelte keeps the class for them in any case.
 */
const UNUSED: [RegExp, string][] = [
	[/\/devalue\/src\/uneval\.js$/, 'uneval'],
	[/\/svelte\/src\/internal\/client\/dom\/elements\/custom-element\.js$/, 'create_custom_element']
];

/** Leaves them out, for a function that says so if it is ever called. */
export const leaveOut: Plugin = {
	name: 'leave-out',
	enforce: 'pre',
	apply: 'build',
	applyToEnvironment: (environment) => environment.name === 'client',
	transform: {
		filter: { id: UNUSED.map(([file]) => file) },
		handler(_code, id) {
			const name = UNUSED.find(([file]) => file.test(id))?.[1];
			if (!name) return;
			const message = `${name} is left out of this build (scripts/build/leave-out.ts)`;
			return { code: `export function ${name}() { throw new Error('${message}'); }`, map: null };
		}
	}
};
