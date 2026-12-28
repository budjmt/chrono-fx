import { globSync, readFileSync } from 'node:fs';
import type { Plugin } from 'vite';

/**
 * What the libraries bring into the browser's scripts that never runs there (docs/spec.md N1).
 *
 * By file, what it is replaced with:
 *  - Custom elements, which no component here is. Svelte keeps the class for them in any case.
 *  - `devalue`, with which SvelteKit writes and reads what a history entry keeps (App.PageState) and
 *    what a page's server sends. The state is text and lists of text, which JSON does as well
 *    (devalue-json.js). `needsDevalue` checks that nothing else is asked of it.
 */
const gone = (name: string) =>
	`export function ${name}() { throw new Error('${name} is left out of this build (scripts/build/leave-out.ts)'); }`;
const INSTEAD: [RegExp, string][] = [
	[
		/\/svelte\/src\/internal\/client\/dom\/elements\/custom-element\.js$/,
		gone('create_custom_element')
	],
	[
		/\/devalue\/index\.js$/,
		[
			readFileSync(new URL('./devalue-json.js', import.meta.url), 'utf8'),
			...['uneval', 'stringifyAsync', 'unflatten', 'parseAsync'].map(gone)
		].join('\n')
	]
];

/** SvelteKit's code for data sent by a page's server: only pages without scripts have any. */
const CLIENT = /\/@sveltejs\/kit\/src\/runtime\/client\/client\.js$/;
const SERVER_LOAD = '__SVELTEKIT_HAS_SERVER_LOAD__';

/** Why the site needs what is left out after all; undefined: it doesn't. */
export function needsDevalue(
	files: string[] = globSync('src/{routes/**/+*.server.ts,hooks*.ts}'),
	read = (file: string) => readFileSync(file, 'utf8')
): string | undefined {
	for (const file of files) {
		const code = read(file);
		if (/hooks/.test(file) && /\btransport\b/.test(code)) return `${file} has a transport hook`;
		if (/\+(page|layout)\.server\.ts$/.test(file) && !/export const csr = false\b/.test(code))
			return `${file} sends data to a page with scripts`;
	}
	return undefined;
}

export const leaveOut: Plugin = {
	name: 'leave-out',
	enforce: 'pre',
	apply: 'build',
	applyToEnvironment: (environment) => environment.name === 'client',
	buildStart() {
		const why = needsDevalue();
		if (why) this.error(`${why}, which needs what scripts/build/leave-out.ts leaves out.`);
	},
	transform: {
		filter: { id: [...INSTEAD.map(([file]) => file), CLIENT] },
		handler(code, id) {
			if (CLIENT.test(id)) {
				// SvelteKit has changed: check what it does now, then this.
				if (!code.includes(SERVER_LOAD)) this.error(`No ${SERVER_LOAD} in ${id}.`);
				return { code: code.replaceAll(SERVER_LOAD, 'false'), map: null };
			}
			const instead = INSTEAD.find(([file]) => file.test(id))?.[1];
			return instead === undefined ? undefined : { code: instead, map: null };
		}
	}
};
