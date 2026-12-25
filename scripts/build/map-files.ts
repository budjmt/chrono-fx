/**
 * The map's files for the single-file build, gzipped and in base64, as `virtual:map-files`
 * (src/lib/data/virtual-map-files.d.ts): as they are, their 9 MB would make the file half as large
 * again. The other builds fetch them, so for those it is empty.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import type { Plugin } from 'vite';

const ID = 'virtual:map-files';
const FOLDER = 'data/map';

/** Each file by its path, as the loader names it. */
export const packedMapFiles = (root = 'static'): Record<string, string> =>
	Object.fromEntries(
		readdirSync(join(root, FOLDER))
			.filter((name) => name.endsWith('.json'))
			.sort()
			.map((name) => [
				`${FOLDER}/${name}`,
				gzipSync(readFileSync(join(root, FOLDER, name)), { level: 9 }).toString('base64')
			])
	);

export function mapFilesPlugin(include: boolean): Plugin {
	return {
		name: 'chronofx-map-files',
		resolveId: (id) => (id === ID ? `\0${ID}` : undefined),
		load: (id) =>
			id === `\0${ID}`
				? `export const files = ${JSON.stringify(include ? packedMapFiles() : {})};`
				: undefined
	};
}
