/**
 * What the single-file build carries besides its scripts: the data files and the icon sprite, each
 * in an element of its own that the browser doesn't run (src/lib/data/in-file.ts reads them).
 *
 * They aren't imported, as that puts them in the script: 20 MB that was bundled, minified and then
 * parsed each time the file was opened, and parsed again whenever anything made an `Error`, whose
 * place in the script the browser looks up by reading the script once more.
 */
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import type { Adapter } from '@sveltejs/kit';
import { SPRITE } from '../../src/lib/data/in-file.js';

/** The page is drawn from these, so they come before its script; the others come after it. */
const FIRST = ['data/core/catalog.json', 'data/rates/latest.json'];
const FOLDERS = ['data/rates', 'data/core', 'data/packs', 'data/map'];

const element = (path: string, base64: string) =>
	`<script type="text/plain" data-file="${path}">${base64}</script>\n`;

const packed = (root: string, path: string) =>
	element(path, gzipSync(readFileSync(join(root, 'static', path))).toString('base64'));

/** The page with its files in it. */
export function withFiles(html: string, root = '.'): string {
	const rest = FOLDERS.flatMap((folder) =>
		readdirSync(join(root, 'static', folder))
			.filter((name) => name.endsWith('.json'))
			.sort()
			.map((name) => `${folder}/${name}`)
	).filter((path) => !FIRST.includes(path));
	const sprite = readFileSync(join(root, 'src/lib/assets/icons.webp')).toString('base64');

	// SvelteKit's script is the body's first; the page ends after it. The script itself may hold
	// either text, so each is looked for from its own side.
	const script = html.indexOf('<script>', html.indexOf('<body'));
	const end = html.lastIndexOf('</body>');
	if (script < 0 || end < script) throw new Error('No place for the files in the page');
	return [
		html.slice(0, script),
		...FIRST.map((path) => packed(root, path)),
		html.slice(script, end),
		element(SPRITE, sprite),
		...rest.map((path) => packed(root, path)),
		html.slice(end)
	].join('');
}

/** `adapter`, then the files put into the page it wrote in `folder`. */
export const inFile = (adapter: Adapter, folder: string): Adapter => ({
	...adapter,
	async adapt(builder) {
		await adapter.adapt(builder);
		const page = join(folder, 'index.html');
		writeFileSync(page, withFiles(readFileSync(page, 'utf8')));
	}
});
