/**
 * The performance budget (docs/spec.md N1), measured on the last `pnpm build`: the scripts and the
 * data the first page needs before anything is asked of it, compressed as the host sends them.
 * Fails when either is over. Run by CI after the build.
 *
 *   pnpm build && pnpm perf:budget
 *
 * The limits are the spec's. Don't raise them here: load what grew after the page instead
 * (`whenIdle`, src/lib/stores/idle.ts), or change N1 first.
 */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';

const BUILD = 'build';
const KB = 1000;
const LIMITS = { scripts: 100 * KB, data: 150 * KB };

const page = join(BUILD, 'index.html');
if (!existsSync(page)) {
	console.error(`${page} is missing: run pnpm build first.`);
	process.exit(1);
}
const html = readFileSync(page, 'utf8');
const gzip = (body: string | Buffer) => gzipSync(body).length;
const kb = (n: number) => `${(n / KB).toFixed(1)} KB`;

/** Every script the page names: those it starts, and those it preloads for them. */
const scripts = [...new Set([...html.matchAll(/_app\/immutable\/[\w./-]+?\.js/g)].map((m) => m[0]))]
	.map((path) => ({ path, size: gzip(readFileSync(join(BUILD, path))) }))
	.sort((a, b) => b.size - a.size);

/** What the page's `load` fetched, written into the page (SvelteKit), by address. */
const data = [
	...html.matchAll(
		/<script type="application\/json" data-sveltekit-fetched[^>]*?data-url="([^"]*)"[^>]*>([\s\S]*?)<\/script>/g
	)
].map(([, path, body]) => ({ path: path!, size: gzip(body!) }));

if (!scripts.length || !data.length) {
	console.error(
		'Found no scripts or no data in the page: has SvelteKit changed how it writes them?'
	);
	process.exit(1);
}

let over = false;
for (const [name, parts, limit] of [
	['Scripts', scripts, LIMITS.scripts],
	['Data', data, LIMITS.data]
] as const) {
	const total = parts.reduce((n, p) => n + p.size, 0);
	const bad = total > limit;
	over ||= bad;
	console.log(`${bad ? 'OVER' : 'ok  '} ${name}: ${kb(total)} of ${kb(limit)} (gzip)`);
	for (const p of parts.slice(0, 6)) console.log(`       ${kb(p.size).padStart(9)}  ${p.path}`);
}
console.log(`     The page itself, with its data: ${kb(gzip(html))}`);
if (over) {
	console.error('Over the budget of docs/spec.md N1.');
	process.exit(1);
}
