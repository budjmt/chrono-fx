/**
 * Whether a build step need run again (build.ts): each run leaves a record of every file it touched
 * (build-trace.mjs) and what that file was when it ended, its own output included. While they are all
 * still the same, running it would change nothing.
 */
import { createHash } from 'node:crypto';
import {
	existsSync,
	mkdirSync,
	readFileSync,
	readdirSync,
	realpathSync,
	renameSync,
	statSync,
	writeFileSync
} from 'node:fs';
import { relative, resolve, sep } from 'node:path';
import { utcDateOf } from '../../src/lib/domain/period.js';

export type Use = 'content' | 'exists' | 'stat' | 'list' | 'written';
/** The uses a step made of each file, by absolute path. */
export type Trace = Map<string, Set<Use>>;
/** What a step found: by "use path", a hash or a short description. */
export type StepRecord = Record<string, string>;

const MANIFEST = 'static/data/index.json';
const RATES = 'static/data/rates/latest.json';
/** Records kept for each step: worktrees at different commits share them. */
const KEEP = 12;

const sha = (data: Buffer | string) => createHash('sha256').update(data).digest('hex').slice(0, 24);

export class BuildState {
	/** Hashes of files by their real path, good while size and time of change stay the same. */
	private known: Record<string, [size: number, changed: string, hash: string]>;
	/** Answers already worked out, until `forget`. */
	private seen = new Map<string, string>();

	constructor(
		private root: string,
		private dir: string
	) {
		this.known = this.read('hashes') ?? {};
	}

	private read<T>(name: string): T | undefined {
		try {
			return JSON.parse(readFileSync(resolve(this.dir, `${name}.json`), 'utf8')) as T;
		} catch {
			return undefined; // Not written yet, or not readable: the step runs.
		}
	}

	private write(name: string, value: unknown): void {
		mkdirSync(this.dir, { recursive: true });
		const path = resolve(this.dir, `${name}.json`);
		writeFileSync(`${path}.${process.pid}`, JSON.stringify(value));
		renameSync(`${path}.${process.pid}`, path);
	}

	/** Files may have changed: look at them again. */
	forget(): void {
		this.seen.clear();
	}

	private hash(path: string): string {
		if (!existsSync(path)) return 'missing';
		const st = statSync(path, { bigint: true });
		if (st.isDirectory()) return 'directory';
		// The stamp of the build's time is not part of the rates.
		if (relative(this.root, path) === RATES)
			return sha(readFileSync(path, 'utf8').replace(/"generatedAt":"[^"]*"/, ''));
		const real = realpathSync(path);
		const [size, changed] = [Number(st.size), String(st.mtimeNs)];
		const old = this.known[real];
		if (old && old[0] === size && old[1] === changed) return old[2];
		const hash = sha(readFileSync(path));
		// A file changed this moment could change again within the clock's step: not remembered yet.
		if (Date.now() - Number(st.mtimeMs) > 2000) this.known[real] = [size, changed, hash];
		return hash;
	}

	/** What a file is now, as far as `use` goes. `key` is "use path", the path relative to the root. */
	private now(key: string): string {
		let found = this.seen.get(key);
		if (found !== undefined) return found;
		const at = key.indexOf(' ');
		const use = key.slice(0, at);
		const path = resolve(this.root, key.slice(at + 1));
		if (use === 'content') found = this.hash(path);
		else if (!existsSync(path)) found = 'missing';
		else if (use === 'exists') found = 'there';
		else if (use === 'list') found = sha(readdirSync(path).sort().join('\n'));
		else if (use === 'manifest') found = sha(JSON.stringify(this.manifestEntry(path)));
		else {
			// Sources are dated by the day their files were last written (fetch.ts).
			const st = statSync(path);
			found = `${st.isDirectory() ? 'directory' : st.size} ${utcDateOf(st.mtimeMs)}`;
		}
		this.seen.set(key, found);
		return found;
	}

	private manifestEntry(path: string): unknown {
		const { files } = JSON.parse(readFileSync(resolve(this.root, MANIFEST), 'utf8')) as {
			files: Record<string, unknown>;
		};
		return files[relative(resolve(this.root, 'static/data'), path).split(sep).join('/')] ?? null;
	}

	/** Whether nothing that a past run of `step` with the same `settings` touched has changed since. */
	unchanged(step: string, settings: string): boolean {
		const records = this.read<{ settings: string; files: StepRecord }[]>(step) ?? [];
		return records.some(
			(r) =>
				r.settings === settings &&
				Object.entries(r.files).every(([key, was]) => this.now(key) === was)
		);
	}

	/**
	 * Keep what a run that began at `since` (ms) touched. Not if a file it read was changed by
	 * someone else meanwhile: there is no telling which version it saw. Returns that file, if any.
	 */
	remember(step: string, settings: string, trace: Trace, since: number): string | undefined {
		this.forget();
		const files: StepRecord = {};
		for (const [path, uses] of trace) {
			const rel = relative(this.root, path).split(sep).join('/');
			// Packages are covered by the lockfile (build.ts settings), and the manifest, which every
			// step writes to, by each data file's own entry.
			if (/(^|\/)node_modules(\/|$)/.test(rel) || rel === MANIFEST) continue;
			// What steps keep here is checked against its own sources each time it is used.
			if (rel.startsWith('.cache/build-state/')) continue;
			// Looks outside the project are tsx's own (its cache, whether names here ignore case).
			if (rel.startsWith('../') && !uses.has('content')) continue;
			if (
				uses.has('content') &&
				!uses.has('written') &&
				existsSync(path) &&
				statSync(path).mtimeMs > since
			)
				return rel;
			for (const use of uses) {
				const key = `${use === 'written' ? 'content' : use} ${rel}`;
				files[key] = this.now(key);
			}
			if (
				rel.startsWith('static/data/') &&
				rel !== RATES &&
				(uses.has('content') || uses.has('written'))
			) {
				const key = `manifest ${rel}`;
				files[key] = this.now(key);
			}
		}
		const records = this.read<{ settings: string; files: StepRecord }[]>(step) ?? [];
		const same = JSON.stringify({ settings, files });
		this.write(step, [
			{ settings, files },
			...records.filter((r) => JSON.stringify(r) !== same).slice(0, KEEP - 1)
		]);
		return undefined;
	}

	/** Keep the files' hashes for the next build. */
	save(): void {
		this.write('hashes', this.known);
	}
}

/** The traces a step's process and workers left in `dir`, as one. */
export function readTraces(dir: string): Trace {
	const out: Trace = new Map();
	for (const f of readdirSync(dir))
		for (const [path, uses] of JSON.parse(readFileSync(resolve(dir, f), 'utf8')) as [
			string,
			Use[]
		][])
			out.set(path, new Set([...(out.get(path) ?? []), ...uses]));
	return out;
}

export const hashFiles = (root: string, files: string[]) =>
	sha(files.map((f) => `${f} ${sha(readFileSync(resolve(root, f)))}`).join('\n'));
