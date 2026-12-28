/**
 * The states' coasts (map-coast.ts) as they were worked out before, while the code and the shapes
 * they come from are the same: most changes are to which money a state used, not to its borders,
 * and the coasts take most of the map's build. Kept beside the other steps' (build-state.ts), and
 * worked out again with --force.
 */
import { createHash } from 'node:crypto';
import {
	existsSync,
	mkdirSync,
	readFileSync,
	readdirSync,
	renameSync,
	rmSync,
	statSync,
	writeFileSync
} from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gunzipSync, gzipSync } from 'node:zlib';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');

/** All that the coasts depend on besides the shapes: map-reuse.test.ts checks that it has no more. */
export const CODE = ['scripts/data/map-coast.ts', 'scripts/data/clipper.ts'];

/** Results kept, two to a build: worktrees at different commits share them. */
const KEEP = 8;

/** What `work` makes of `inputs`, or made of the same ones before. */
export function kept<T>(dir: string, inputs: unknown[], work: () => T, fresh = false): T {
	const hash = createHash('sha256').update(process.version);
	for (const file of CODE) hash.update(readFileSync(resolve(root, file)));
	const { version } = JSON.parse(
		readFileSync(resolve(root, 'node_modules/clipper-lib/package.json'), 'utf8')
	) as { version: string };
	hash.update(version);
	// One by one: all the borders there are, as one text, could be longer than a text can be.
	for (const input of inputs) {
		hash.update('\n');
		if (Array.isArray(input)) for (const one of input) hash.update(`${JSON.stringify(one)}\n`);
		else hash.update(JSON.stringify(input));
	}
	const path = resolve(dir, `${hash.digest('hex').slice(0, 24)}.json.gz`);
	if (!fresh && existsSync(path)) return JSON.parse(gunzipSync(readFileSync(path)).toString()) as T;
	const result = work();
	mkdirSync(dir, { recursive: true });
	writeFileSync(`${path}.${process.pid}`, gzipSync(JSON.stringify(result), { level: 1 }));
	renameSync(`${path}.${process.pid}`, path);
	const files = readdirSync(dir)
		.filter((f) => f.endsWith('.json.gz'))
		.map((f) => resolve(dir, f))
		.map((f) => [statSync(f, { throwIfNoEntry: false })?.mtimeMs ?? 0, f] as const)
		.sort(([a], [b]) => b - a);
	for (const [, f] of files.slice(KEEP)) rmSync(f, { force: true });
	return result;
}
