/**
 * Citations for hand-curated data (curation.ts, overrides.ts): every entry names its source and
 * quotes the passage that supports it, and `checkCitations` confirms each quote appears in the
 * cited text. Nothing curated rests on unstated knowledge.
 *
 * Wikipedia articles are cached as API extracts under .cache/sources/wiki/ (`pnpm
 * data:citations` fetches missing ones); the check runs against that cache.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
export const WIKI_CACHE = resolve(root, '.cache/sources/wiki');

export interface Citation {
	/** Human-readable reference, e.g. Wikipedia, “Sri Lanka”. */
	citation: string;
	url: string;
	/** Verbatim passage(s) from the source that support the entry. */
	quote: string | string[];
	/** Wikipedia article title, when the source is Wikipedia (checked against the cache). */
	article?: string;
}

export const wiki = (article: string, quote: string | string[]): Citation => ({
	citation: `Wikipedia, “${article}”`,
	url: `https://en.wikipedia.org/wiki/${encodeURIComponent(article.replaceAll(' ', '_'))}`,
	quote,
	article
});

/** A citation as text for a note shown to users: Source: Wikipedia, “X”: “quote”. */
export const citeText = (c: Citation) =>
	`Source: ${c.citation}: ${quotes(c)
		.map((q) => `“${q}”`)
		.join(' … ')}`;

export const quotes = (c: Citation): string[] => (Array.isArray(c.quote) ? c.quote : [c.quote]);

const cacheFile = (article: string) => resolve(WIKI_CACHE, `${article.replace(/[ /]/g, '_')}.json`);

/** Whitespace, quotes and dashes vary between renderings; compare without them. */
const norm = (s: string) =>
	s
		.normalize('NFC')
		.replace(/[‘’ʼ']/g, "'")
		.replace(/[“”"]/g, '"')
		.replace(/[‐-―−]/g, '-')
		.replace(/\s+/g, ' ')
		.toLowerCase();

function articleText(article: string): string | undefined {
	const f = cacheFile(article);
	if (!existsSync(f)) return undefined;
	const d = JSON.parse(readFileSync(f, 'utf8')) as {
		query: { pages: Record<string, { extract?: string; missing?: string }> };
	};
	const page = Object.values(d.query.pages)[0];
	return page && !('missing' in page) ? page.extract : undefined;
}

/** Problems with `cites`: a quote not found in its article, or an article not cached. */
export function checkCitations(cites: { label: string; cite: Citation }[]): string[] {
	const problems: string[] = [];
	for (const { label, cite } of cites) {
		const qs = quotes(cite);
		if (!qs.length || qs.some((q) => !q.trim())) problems.push(`${label}: citation has no quote`);
		if (!cite.article) continue;
		const text = articleText(cite.article);
		if (text === undefined) {
			problems.push(`${label}: ${cite.citation} not cached (pnpm data:citations)`);
			continue;
		}
		for (const q of qs)
			if (!norm(text).includes(norm(q)))
				problems.push(`${label}: quote not found in ${cite.citation}: “${q}”`);
	}
	return problems;
}

/** Fetch the articles `cites` refer to that aren't cached yet, politely (one every 2 s). */
export async function fetchMissing(cites: Citation[]): Promise<void> {
	mkdirSync(WIKI_CACHE, { recursive: true });
	const titles = [...new Set(cites.map((c) => c.article).filter((a): a is string => !!a))];
	for (const t of titles) {
		if (existsSync(cacheFile(t))) continue;
		const url = new URL('https://en.wikipedia.org/w/api.php');
		for (const [k, v] of Object.entries({
			action: 'query',
			prop: 'extracts',
			explaintext: '1',
			redirects: '1',
			format: 'json',
			maxlag: '5',
			titles: t
		}))
			url.searchParams.set(k, v);
		const res = await fetch(url, {
			headers: { 'user-agent': 'temporal-currency-converter (citation check)' }
		});
		if (!res.ok) throw new Error(`${t}: HTTP ${res.status}`);
		writeFileSync(cacheFile(t), await res.text());
		console.log(`  ↓ ${t}`);
		await new Promise((r) => setTimeout(r, 2000));
	}
}
