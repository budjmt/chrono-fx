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

const USER_AGENT = 'chrono-fx (citation check)';

export interface Citation {
	/** Human-readable reference, e.g. Wikipedia, “Sri Lanka”. */
	citation: string;
	url: string;
	/** Verbatim passage(s) from the source that support the entry. */
	quote: string | string[];
	/** Wikipedia article title, when the source is Wikipedia (checked against the cache). */
	article?: string;
	/** A plain-text document in DOCS, when the source is one (checked against the cache). */
	doc?: DocId;
}

/**
 * Public-domain plain-text documents cited for curated data, cached under .cache/sources/texts/.
 * `url` is the page cited; `text` the plain-text file fetched (a Project Gutenberg mirror).
 */
export const DOCS = {
	'cia-factbook-1990': {
		citation: 'Central Intelligence Agency, The World Factbook 1990',
		url: 'https://www.gutenberg.org/ebooks/14',
		text: 'https://mirrors.xmission.com/gutenberg/1/14/14-0.txt'
	},
	'cia-factbook-1995': {
		citation: 'Central Intelligence Agency, The World Factbook 1995',
		url: 'https://www.gutenberg.org/ebooks/571',
		text: 'https://mirrors.xmission.com/gutenberg/5/7/571/571-0.txt'
	},
	'cia-factbook-1999': {
		citation: 'Central Intelligence Agency, The World Factbook 1999',
		url: 'https://www.gutenberg.org/ebooks/27676',
		text: 'https://mirrors.xmission.com/gutenberg/2/7/6/7/27676/27676-0.txt'
	}
} as const;
export type DocId = keyof typeof DOCS;
export const TEXT_CACHE = resolve(root, '.cache/sources/texts');

/** The CIA World Factbook of `year` (US Government work, public domain), by country. */
export const factbook = (
	year: 1990 | 1995 | 1999,
	country: string,
	quote: string | string[]
): Citation => {
	const doc = `cia-factbook-${year}` as const;
	return { citation: `${DOCS[doc].citation}, “${country}”`, url: DOCS[doc].url, quote, doc };
};

export const wiki = (article: string, quote: string | string[]): Citation => ({
	citation: `Wikipedia, “${article}”`,
	url: `https://en.wikipedia.org/wiki/${encodeURIComponent(article.replaceAll(' ', '_'))}`,
	quote,
	article
});

/** A document opened and read by hand: its passage isn't checked again when the data is built. */
export const read = (citation: string, url: string, quote: string | string[]): Citation => ({
	citation,
	url,
	quote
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

const docFile = (doc: DocId) => resolve(TEXT_CACHE, `${doc}.txt`);

function docText(doc: DocId): string | undefined {
	const f = docFile(doc);
	return existsSync(f) ? readFileSync(f, 'utf8') : undefined;
}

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
		if (cite.doc) {
			const text = docText(cite.doc);
			if (text === undefined) {
				problems.push(`${label}: ${cite.doc} not cached (pnpm data:citations)`);
				continue;
			}
			for (const q of qs)
				if (!norm(text).includes(norm(q)))
					problems.push(`${label}: quote not found in ${cite.citation}: “${q}”`);
			continue;
		}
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

/** Fetch the articles and documents `cites` refer to that aren't cached yet, politely. */
export async function fetchMissing(cites: Citation[]): Promise<void> {
	mkdirSync(TEXT_CACHE, { recursive: true });
	for (const d of new Set(cites.map((c) => c.doc).filter((d): d is DocId => !!d))) {
		if (existsSync(docFile(d))) continue;
		const res = await fetch(DOCS[d].text, {
			headers: { 'user-agent': USER_AGENT }
		});
		if (!res.ok) throw new Error(`${d}: HTTP ${res.status}`);
		writeFileSync(docFile(d), await res.text());
		console.log(`  ↓ ${d}`);
		await new Promise((r) => setTimeout(r, 2000));
	}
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
		// Wikipedia rate-limits bursts: wait as long as it asks (Retry-After), a few times over.
		let res: Response | undefined;
		for (let attempt = 0; attempt < 5; attempt++) {
			res = await fetch(url, {
				headers: { 'user-agent': USER_AGENT }
			});
			if (res.status !== 429 && res.status < 500) break;
			const wait = Number(res.headers.get('retry-after')) || 30 * (attempt + 1);
			console.log(`  … ${t}: HTTP ${res.status}, waiting ${wait}s`);
			await new Promise((r) => setTimeout(r, wait * 1000));
		}
		if (!res!.ok) throw new Error(`${t}: HTTP ${res!.status}`);
		writeFileSync(cacheFile(t), await res!.text());
		console.log(`  ↓ ${t}`);
		await new Promise((r) => setTimeout(r, 2000));
	}
}
