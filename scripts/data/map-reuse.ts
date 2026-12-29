/**
 * What the map's build worked out before, while the code and the shapes it came from are the same:
 * most changes are to which money a state used, not to its borders, and a changed border is one of
 * thousands. Kept beside the other steps' (build-state.ts), and worked out again with --force.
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
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { gunzipSync, gzip } from 'node:zlib';
import type { MultiPolygon, Polygon } from 'geojson';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');

/** Files kept of each name: worktrees at different commits share them. */
const KEEP = 4;

export function sha(...parts: (string | NodeJS.ArrayBufferView)[]): string {
	const hash = createHash('sha256');
	for (const part of parts) hash.update(part).update('\n');
	return hash.digest('hex').slice(0, 24);
}

const hashes = new WeakMap<Polygon | MultiPolygon, string>();
/** A shape's points and rings, as a hash. Shapes aren't changed once made. */
export function shapeHash(shape: Polygon | MultiPolygon): string {
	let hash = hashes.get(shape);
	if (hash) return hash;
	const polygons = shape.type === 'Polygon' ? [shape.coordinates] : shape.coordinates;
	const numbers = [polygons.length];
	for (const rings of polygons) {
		numbers.push(rings.length);
		for (const ring of rings) {
			numbers.push(ring.length);
			for (const [x, y] of ring) numbers.push(x!, y!);
		}
	}
	hashes.set(shape, (hash = sha(shape.type, new Float64Array(numbers))));
	return hash;
}

/** The files that a script's result can depend on, itself first, and the packages, with their versions. */
export function codeOf(entry: string): { files: string[]; packages: string[] } {
	const files = [resolve(root, entry)];
	const packages = new Set<string>();
	for (const file of files)
		for (const [, from] of readFileSync(file, 'utf8').matchAll(
			/^(?:import|export)\s+(?!type\b)(?:[^'";]*?\sfrom\s+)?'([^']+)'/gm
		)) {
			if (from!.startsWith('node:')) continue;
			if (!/^(\.|#lib\/)/.test(from!)) {
				const name = from!.split('/', from!.startsWith('@') ? 2 : 1).join('/');
				const { version } = JSON.parse(
					readFileSync(resolve(root, 'node_modules', name, 'package.json'), 'utf8')
				) as { version: string };
				packages.add(`${name} ${version}`);
				continue;
			}
			const path = from!.startsWith('#lib/')
				? resolve(root, 'src/lib', from!.slice('#lib/'.length))
				: join(dirname(file), from!);
			const found = [path.replace(/\.js$/, '.ts'), path].find(existsSync);
			if (!found) throw new Error(`${file}: no ${from}`);
			if (!files.includes(found)) files.push(found);
		}
	return { files, packages: [...packages].sort() };
}

const codes = new Map<string, string>();
function codeHash(entry: string): string {
	let hash = codes.get(entry);
	if (!hash) {
		const { files, packages } = codeOf(entry);
		hash = sha(process.version, ...packages, ...files.map((f) => readFileSync(f)));
		codes.set(entry, hash);
	}
	return hash;
}

export interface Store {
	dir: string;
	/** Work everything out again. */
	fresh?: boolean;
}

function read<T>(path: string, { fresh }: Store): T | undefined {
	if (fresh || !existsSync(path)) return undefined;
	return JSON.parse(gunzipSync(readFileSync(path)).toString()) as T;
}

async function write({ dir }: Store, name: string, hash: string, value: unknown): Promise<void> {
	mkdirSync(dir, { recursive: true });
	const path = resolve(dir, `${name}-${hash}.json.gz`);
	// On another thread: this one may have others to keep busy.
	const packed = await promisify(gzip)(JSON.stringify(value), { level: 1 });
	writeFileSync(`${path}.${process.pid}`, packed);
	renameSync(`${path}.${process.pid}`, path);
	const files = readdirSync(dir)
		.filter((f) => /^[\da-f]{24}\.json\.gz$/.test(f.slice(name.length + 1)) && f.startsWith(name))
		.map((f) => resolve(dir, f))
		.map((f) => [statSync(f, { throwIfNoEntry: false })?.mtimeMs ?? 0, f] as const)
		.sort(([a], [b]) => b - a);
	for (const [, f] of files.slice(KEEP)) rmSync(f, { force: true });
}

/** What `work`, whose code is in `entries`, makes of `inputs`, or made of the same ones before. */
export async function kept<T>(
	store: Store,
	name: string,
	entries: string[],
	inputs: string[],
	work: () => T | Promise<T>
): Promise<T> {
	const hash = sha(...entries.map(codeHash), ...inputs);
	const before = read<T>(resolve(store.dir, `${name}-${hash}.json.gz`), store);
	if (before !== undefined) return before;
	const result = await work();
	await write(store, name, hash, result);
	return result;
}

/** Many small results of one script, each under a hash of what it was made from. */
export class Results<T> {
	private before: Record<string, T>;
	/** Whether there were none before. */
	readonly empty: boolean;
	private now: Record<string, T> = {};
	private added = false;
	private hash: string;

	constructor(
		private store: Store,
		private name: string,
		entry: string
	) {
		this.hash = codeHash(entry);
		this.before = read(resolve(store.dir, `${name}-${this.hash}.json.gz`), store) ?? {};
		this.empty = !Object.keys(this.before).length;
	}

	get(key: string): T | undefined {
		const found = this.now[key] ?? this.before[key];
		if (found !== undefined) this.now[key] = found;
		return found;
	}

	set(key: string, result: T): void {
		this.now[key] = result;
		this.added = true;
	}

	/** To the disk, if there are new ones: with some that weren't asked for, which another commit may. */
	async save(): Promise<void> {
		if (!this.added) return;
		const used = Object.keys(this.now).length;
		const others = Object.entries(this.before).filter(([key]) => !(key in this.now));
		const all = { ...this.now, ...Object.fromEntries(others.slice(0, Math.ceil(used / 2))) };
		await write(this.store, this.name, this.hash, all);
	}
}
