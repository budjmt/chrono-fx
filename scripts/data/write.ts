/**
 * Writes pipeline output idempotently (docs/spec.md N5): `version` is a hash of the content, and a file
 * whose content hasn't changed is left untouched, `generatedAt` included. Each write also
 * records the file in `static/data/index.json`, the manifest of data files with their versions
 * and sizes (for cache-busting, and later for data packs and "download everything").
 */
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { utcStamp } from '../../src/lib/domain/period.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const DATA = resolve(root, 'static/data');
export const MANIFEST = resolve(DATA, 'index.json');

export interface ManifestEntry {
	version: string;
	bytes: number;
}
export interface Manifest {
	files: Record<string, ManifestEntry>;
}

type Stamps = { version: string; generatedAt: string };

/** `data` without its stamps, whatever it carries. */
function content(data: object): Record<string, unknown> {
	return Object.fromEntries(
		Object.entries(data).filter(([k]) => k !== 'version' && k !== 'generatedAt')
	);
}

/** A stable hash of everything but the stamps. */
function contentHash(data: object): string {
	return createHash('sha256')
		.update(JSON.stringify(content(data)))
		.digest('hex')
		.slice(0, 12);
}

function readManifest(): Manifest {
	return existsSync(MANIFEST)
		? (JSON.parse(readFileSync(MANIFEST, 'utf8')) as Manifest)
		: { files: {} };
}

/** The stamps of a data file's text: none if it isn't there or can't be read. */
function stampsOf(text: string | undefined): Partial<Stamps> {
	try {
		return text ? (JSON.parse(text) as Partial<Stamps>) : {};
	} catch {
		return {};
	}
}

/**
 * Write `data` to `path` with `version: "<prefix>-<hash>"` and a `generatedAt` that only moves
 * when the content does. Returns whether the file changed.
 */
export function writeDataFile<T extends Stamps>(
	path: string,
	prefix: string,
	data: Omit<T, keyof Stamps> | T
): { changed: boolean; json: string } {
	const body = content(data);
	const version = `${prefix}-${contentHash(body)}`;
	const before = existsSync(path) ? readFileSync(path, 'utf8') : undefined;
	const old = stampsOf(before);
	const same = old.version === version;
	const out = {
		version,
		generatedAt: (same ? old.generatedAt : undefined) ?? utcStamp().now,
		...body
	};
	const json = JSON.stringify(out);
	// By the whole text: a file edited or damaged under its old version is put right.
	const changed = before !== json + '\n';
	if (changed) {
		mkdirSync(dirname(path), { recursive: true });
		writeFileSync(path, json + '\n');
	}
	const manifest = readManifest();
	const key = relative(DATA, path).split('\\').join('/');
	const entry = { version, bytes: Buffer.byteLength(json + '\n') };
	if (JSON.stringify(manifest.files[key]) !== JSON.stringify(entry)) {
		manifest.files = Object.fromEntries(
			Object.entries({ ...manifest.files, [key]: entry }).sort(([a], [b]) => a.localeCompare(b))
		);
		writeFileSync(MANIFEST, JSON.stringify(manifest, null, '\t') + '\n');
	}
	return { changed, json };
}
