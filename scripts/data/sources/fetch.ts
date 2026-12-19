/**
 * Download helper for the history pipeline. Raw downloads are cached under .cache/sources so
 * rebuilds are repeatable and offline-friendly; pass --refresh to re-download.
 */
import { createHash } from 'node:crypto';
import {
	existsSync,
	mkdirSync,
	readdirSync,
	readFileSync,
	renameSync,
	statSync,
	writeFileSync
} from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { utcDateOf } from '../../../src/lib/domain/period.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../../..');
const CACHE = resolve(root, '.cache/sources');
const PARSED = resolve(root, '.cache/build-state/parsed');
const USER_AGENT = 'chrono-fx (data pipeline)';
const refresh = process.argv.includes('--refresh');

export async function cached(
	name: string,
	url: string,
	headers: Record<string, string> = {}
): Promise<Buffer> {
	const file = resolve(CACHE, name);
	if (!refresh && existsSync(file) && statSync(file).size > 0) return readFileSync(file);
	return download(name, url, headers);
}

async function download(
	name: string,
	url: string,
	headers: Record<string, string>
): Promise<Buffer> {
	const file = resolve(CACHE, name);
	const res = await fetch(url, {
		headers: { 'user-agent': USER_AGENT, ...headers },
		signal: AbortSignal.timeout(120_000)
	});
	if (!res.ok) throw new Error(`${url} → HTTP ${res.status}`);
	const buf = Buffer.from(await res.arrayBuffer());
	mkdirSync(dirname(file), { recursive: true });
	writeFileSync(file, buf);
	console.log(`  ↓ ${name} (${(buf.length / 1024).toFixed(0)} KB)`);
	return buf;
}

/** What `cachedParsed` has read in this run, by the name it is kept under. */
const parsed = new Map<string, Promise<unknown>>();

/**
 * What `parse` makes of a cached download, kept beside the build's records (.cache/build-state), so
 * that a source that hasn't changed isn't read through again. `parser` is the module whose code does
 * the parsing, `how` anything else it depends on. The result must be plain JSON, and is shared: not
 * to be changed.
 */
export function cachedParsed<T>(
	name: string,
	url: string,
	parser: string,
	how: string,
	parse: (file: Buffer) => T,
	headers: Record<string, string> = {}
): Promise<T> {
	const file = resolve(CACHE, name);
	const id = createHash('sha256').update(`${name}\n${parser}\n${how}`).digest('hex').slice(0, 12);
	const read = async (): Promise<T> => {
		if (refresh || !existsSync(file) || statSync(file).size === 0)
			return parse(await download(name, url, headers));
		// The file's content decides the result, though it may not be read here: tell build-trace.mjs.
		(globalThis as { noteRead?: (path: string) => void }).noteRead?.(file);
		const { size, mtimeNs } = statSync(file, { bigint: true });
		const key = `${size} ${mtimeNs} ${createHash('sha256').update(readFileSync(parser)).digest('hex')}`;
		const kept = resolve(PARSED, `${name.replace(/[^\w.-]/g, '_')}-${id}.json`);
		if (existsSync(kept)) {
			const text = readFileSync(kept, 'utf8');
			const end = text.indexOf('\n');
			if (text.slice(0, end) === key) return JSON.parse(text.slice(end + 1)) as T;
		}
		const made = parse(readFileSync(file));
		mkdirSync(PARSED, { recursive: true });
		// Renamed into place, so a build beside this one never reads half a file.
		writeFileSync(`${kept}.${process.pid}`, `${key}\n${JSON.stringify(made)}`);
		renameSync(`${kept}.${process.pid}`, kept);
		return made;
	};
	let result = parsed.get(id) as Promise<T> | undefined;
	if (!result) parsed.set(id, (result = read()));
	return result;
}

export const cachedText = async (name: string, url: string, headers?: Record<string, string>) =>
	(await cached(name, url, headers)).toString('utf8');

export const cachedJson = async <T>(name: string, url: string) =>
	JSON.parse(await cachedText(name, url)) as T;

/**
 * When the cached sources were last downloaded (UTC date of the newest file), or undefined
 * with an empty cache. References cite this as their retrieval date, so rebuilding from the
 * same cache produces identical output (docs/spec.md N5).
 */
export function cacheRetrievalDate(): string | undefined {
	if (!existsSync(CACHE)) return undefined;
	const times = readdirSync(CACHE)
		.filter((f) => !f.includes(':')) // skip Windows Zone.Identifier streams copied into WSL
		.map((f) => statSync(resolve(CACHE, f)).mtimeMs);
	return times.length ? utcDateOf(Math.max(...times)) : undefined;
}
