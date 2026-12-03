// Polite, cached MediaWiki API client: one request at a time, >=1.1 s apart, maxlag, Retry-After.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const CACHE = join(dirname(fileURLToPath(import.meta.url)), '../../.cache/pictures/api-cache');
mkdirSync(CACHE, { recursive: true });
// A contact for Wikimedia's bot policy, from the environment (set by the user), if given.
const UA = process.env.CRAWL_CONTACT
	? `chrono-fx (research; ${process.env.CRAWL_CONTACT})`
	: 'chrono-fx (research)';
let last = 0;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export let calls = 0;
let netFails = 0;
export async function api(host, params) {
	const qs = new URLSearchParams({ format: 'json', formatversion: '2', maxlag: '5', ...params });
	const url = `https://${host}/w/api.php?${qs}`;
	const key = createHash('sha1').update(url).digest('hex');
	const f = join(CACHE, key + '.json');
	if (existsSync(f)) return JSON.parse(readFileSync(f, 'utf8'));
	for (let attempt = 0; attempt < 6; attempt++) {
		const wait = last + 2000 - Date.now();
		if (wait > 0) await sleep(wait);
		last = Date.now();
		calls++;
		const long = url.length > 1800;
		let r;
		try {
			r = long
				? await fetch(`https://${host}/w/api.php`, {
						method: 'POST',
						headers: { 'User-Agent': UA, 'Content-Type': 'application/x-www-form-urlencoded' },
						body: qs.toString()
					})
				: await fetch(url, { headers: { 'User-Agent': UA } });
		} catch (e) {
			// Network trouble (timeouts, resets): wait and try again rather than crash.
			// No retry limit: an outage (sleep, lost DNS) just pauses the crawl.
			const wait = Math.min(300, 60 * (attempt + 1));
			process.stderr.write(`  network error (${e.cause?.code ?? e.message}); waiting ${wait}s\n`);
			await sleep(wait * 1000);
			attempt--;
			netFails++;
			if (netFails > 500) throw new Error(`network down too long: ${url}`, { cause: e });
			continue;
		}
		if (r.status === 429 || r.status >= 500) {
			const ra = Number(r.headers.get('retry-after')) || 30 * (attempt + 1);
			process.stderr.write(`  ${r.status}; waiting ${ra}s\n`);
			await sleep(ra * 1000);
			continue;
		}
		const body = await r.text();
		let j;
		try {
			j = JSON.parse(body);
		} catch {
			process.stderr.write(`  ${r.status} non-JSON (${url.length} chars); retrying\n`);
			await sleep(20000 * (attempt + 1));
			continue;
		}
		if (j.error?.code === 'maxlag') {
			await sleep(5000 * (attempt + 1));
			continue;
		}
		if (j.error) throw new Error(`${url}: ${JSON.stringify(j.error)}`);
		writeFileSync(f, JSON.stringify(j));
		return j;
	}
	throw new Error(`gave up: ${url}`);
}
export const commons = (p) => api('commons.wikimedia.org', p);
export const wikidata = (p) => api('www.wikidata.org', p);
export const enwiki = (p) => api('en.wikipedia.org', p);

/** All members of a category (files and subcats), following continuation. */
export async function members(cat, type = 'file|subcat') {
	const out = [];
	let cont = {};
	do {
		const j = await commons({
			action: 'query',
			list: 'categorymembers',
			cmtitle: cat,
			cmtype: type,
			cmlimit: '500',
			...cont
		});
		out.push(...j.query.categorymembers);
		cont = j.continue ?? null;
	} while (cont);
	return out;
}
