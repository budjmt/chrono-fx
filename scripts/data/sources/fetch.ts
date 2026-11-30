/**
 * Download helper for the history pipeline. Raw downloads are cached under .cache/sources so
 * rebuilds are repeatable and offline-friendly; pass --refresh to re-download.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { utcDateOf } from '../../../src/lib/domain/period.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../../..');
const CACHE = resolve(root, '.cache/sources');
const USER_AGENT = 'temporal-currency-converter (data pipeline)';
const refresh = process.argv.includes('--refresh');

export async function cached(
	name: string,
	url: string,
	headers: Record<string, string> = {}
): Promise<Buffer> {
	const file = resolve(CACHE, name);
	if (!refresh && existsSync(file) && statSync(file).size > 0) return readFileSync(file);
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

export const cachedText = async (name: string, url: string, headers?: Record<string, string>) =>
	(await cached(name, url, headers)).toString('utf8');

export const cachedJson = async <T>(name: string, url: string) =>
	JSON.parse(await cachedText(name, url)) as T;

/**
 * When the cached sources were last downloaded (UTC date of the newest file), or undefined
 * with an empty cache. References cite this as their retrieval date, so rebuilding from the
 * same cache produces identical output (README N5).
 */
export function cacheRetrievalDate(): string | undefined {
	if (!existsSync(CACHE)) return undefined;
	const times = readdirSync(CACHE)
		.filter((f) => !f.includes(':')) // skip Windows Zone.Identifier streams copied into WSL
		.map((f) => statSync(resolve(CACHE, f)).mtimeMs);
	return times.length ? utcDateOf(Math.max(...times)) : undefined;
}
