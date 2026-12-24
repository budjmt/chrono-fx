/**
 * Works out the packs (src/lib/data/packs.ts) when the site is built: which files each has, their
 * versions, sizes and digests. The app and the service worker import the result as
 * `virtual:packs` (src/lib/offline/virtual-packs.d.ts).
 */
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import type { Plugin } from 'vite';
import { PACKS, type PackDefinition } from '../../src/lib/data/packs.js';
import type { Pack, PackFile } from '../../src/lib/offline/store.js';

const STATIC = 'static';
const MANIFEST = 'data/index.json';

/** Text the host compresses on its way; pictures are compressed already. */
const COMPRESSED = /\.(json|svg|html|txt|css|js)$/;

function pipelineVersions(root: string): Record<string, { version: string }> {
	const path = join(root, STATIC, MANIFEST);
	if (!existsSync(path)) return {};
	return (JSON.parse(readFileSync(path, 'utf8')) as { files: Record<string, { version: string }> })
		.files;
}

/** The version a data file has inside, which the loader checks (`getJson`, loader.ts). */
function ownVersion(path: string, body: Buffer): string | undefined {
	if (!path.startsWith('data/') || !path.endsWith('.json')) return undefined;
	return (JSON.parse(body.toString()) as { version?: string }).version;
}

function describe(root: string, path: string, versions: Record<string, { version: string }>) {
	const body = readFileSync(join(root, STATIC, path));
	const digest = createHash('sha256').update(body).digest('hex');
	return {
		path,
		// The pipeline's version (a hash of the content) where it records one, else the one the file
		// has inside (a pack built apart from the pipeline), else its digest.
		version:
			versions[path.replace(/^data\//, '')]?.version ||
			ownVersion(path, body) ||
			digest.slice(0, 12),
		digest,
		bytes: body.length,
		transfer: COMPRESSED.test(path) ? gzipSync(body).length : body.length
	} satisfies PackFile;
}

/** The packs with their files; a file not built yet is left out (a test checks all are there). */
export function resolvePacks(root = '.', definitions: PackDefinition[] = PACKS): Pack[] {
	const versions = pipelineVersions(root);
	return definitions.map(({ id, label, files = [], folder, optional = false }) => {
		const dir = folder && join(root, STATIC, folder);
		const inFolder =
			dir && existsSync(dir)
				? readdirSync(dir, { withFileTypes: true })
						.filter((e) => e.isFile())
						.map((e) => `${folder}/${e.name}`)
						.sort()
				: [];
		return {
			id,
			label,
			optional,
			files: [...files, ...inFolder]
				.filter((f) => existsSync(join(root, STATIC, f)))
				.map((f) => describe(root, f, versions))
		};
	});
}

/** Versions of the data files, for their addresses (`?v=…`, loader.ts). */
export const dataVersions = (packs: Pack[]): Record<string, string> =>
	Object.fromEntries(
		packs.flatMap((p) =>
			p.files
				.filter((f) => f.path.startsWith('data/'))
				.map((f) => [f.path.replace(/^data\//, ''), f.version])
		)
	);

const ID = 'virtual:packs';

export function packsPlugin(packs: Pack[]): Plugin {
	return {
		name: 'chronofx-packs',
		resolveId: (id) => (id === ID ? `\0${ID}` : undefined),
		load: (id) =>
			id === `\0${ID}` ? `export const packs = ${JSON.stringify(packs)};` : undefined
	};
}
