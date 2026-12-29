/**
 * Wikidata, Wikipedia and Wikimedia Commons, for the catalog's articles, flags and images
 * (docs/spec.md I1, I4). Responses are cached under .cache/catalog (apart from .cache/sources, whose
 * newest file dates the history's references); pass --refresh to re-download. Requests are
 * spaced out and retried on HTTP 429, as Wikimedia asks of bots.
 */
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { utcDateOf } from '../../../src/lib/domain/period.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../../..');
export const CATALOG_CACHE = resolve(root, '.cache/catalog');
const USER_AGENT = 'chrono-fx (data pipeline)';
const refresh = process.argv.includes('--refresh');
const GAP_MS = 1500;

let last = 0;
async function politeFetch(url: string, accept?: string): Promise<Buffer> {
	for (let attempt = 0; ; attempt++) {
		// Each request takes the next free slot, so ones made concurrently still keep the gap.
		const slot = Math.max(Date.now(), last + GAP_MS);
		last = slot;
		const wait = slot - Date.now();
		if (wait > 0) await new Promise((r) => setTimeout(r, wait));
		const res = await fetch(url, {
			headers: { 'user-agent': USER_AGENT, ...(accept ? { accept } : {}) },
			signal: AbortSignal.timeout(120_000)
		});
		if (res.status === 429 && attempt < 5) {
			await new Promise((r) => setTimeout(r, 10_000 * (attempt + 1)));
			continue;
		}
		if (!res.ok) throw new Error(`${url} → HTTP ${res.status}`);
		return Buffer.from(await res.arrayBuffer());
	}
}

/** `url`'s body, cached under .cache/catalog/<kind>/<hash of url>. */
async function cachedGet(kind: string, url: string, accept?: string): Promise<Buffer> {
	const name = createHash('sha256').update(url).digest('hex').slice(0, 20);
	const file = resolve(CATALOG_CACHE, kind, name);
	if (!refresh && existsSync(file) && statSync(file).size > 0) return readFileSync(file);
	const buf = await politeFetch(url, accept);
	mkdirSync(dirname(file), { recursive: true });
	writeFileSync(file, buf);
	console.log(`  ↓ ${kind} (${(buf.length / 1024).toFixed(0)} KB)`);
	return buf;
}

const json = async <T>(kind: string, url: string, accept?: string) =>
	JSON.parse((await cachedGet(kind, url, accept)).toString('utf8')) as T;

/** When the catalog cache was last written, for "retrieved" dates (stable across rebuilds). */
export function catalogRetrievalDate(): string | undefined {
	return existsSync(CATALOG_CACHE) ? utcDateOf(statSync(CATALOG_CACHE).mtimeMs) : undefined;
}

// ── Wikidata ──────────────────────────────────────────────────────────────────

interface SparqlResult {
	results: { bindings: Record<string, { value: string; 'xml:lang'?: string }>[] };
}

async function sparql(kind: string, query: string): Promise<Record<string, string>[]> {
	const url = `https://query.wikidata.org/sparql?query=${encodeURIComponent(query)}`;
	const r = await json<SparqlResult>(kind, url, 'application/sparql-results+json');
	// A literal's language, if any, is under "<name>@lang".
	return r.results.bindings.map((b) =>
		Object.fromEntries(
			Object.entries(b).flatMap(([k, v]) => [
				[k, v.value],
				...(v['xml:lang'] ? [[`${k}@lang`, v['xml:lang']]] : [])
			])
		)
	);
}

const fileOf = (commonsUrl: string) =>
	decodeURIComponent(commonsUrl.split('/Special:FilePath/')[1] ?? '').replaceAll('_', ' ');

/** English Wikipedia articles of items with an ISO 4217 code (Wikidata P498), by code. */
export async function isoArticles(): Promise<Map<string, { item: string; article?: string }[]>> {
	const rows = await sparql(
		'wikidata',
		`SELECT ?item ?code ?article WHERE { ?item wdt:P498 ?code .
		  OPTIONAL { ?article schema:about ?item ; schema:isPartOf <https://en.wikipedia.org/> . } }`
	);
	const out = new Map<string, { item: string; article?: string }[]>();
	for (const r of rows) {
		const article = r.article
			? decodeURIComponent(r.article.split('/wiki/')[1]!).replaceAll('_', ' ')
			: undefined;
		const list = out.get(r.code!) ?? [];
		list.push({ item: r.item!.split('/').pop()!, ...(article ? { article } : {}) });
		out.set(r.code!, list);
	}
	return out;
}

export interface FlagStatement {
	/** ISO 3166 alpha-2 code the item carries (current or former). */
	code: string;
	item: string;
	/** Commons file name. */
	file: string;
	start?: number;
	end?: number;
	rank: 'preferred' | 'normal' | 'deprecated';
}

/** Flag images (P41) of every item with an ISO 3166 code, with their date qualifiers. */
export async function flagStatements(): Promise<FlagStatement[]> {
	const rows = await sparql(
		'wikidata',
		`SELECT ?country ?code ?flag ?start ?end ?rank WHERE {
		  { ?country p:P297/ps:P297 ?code } UNION
		  { ?country wdt:P773 ?c3 . BIND(SUBSTR(?c3, 1, 2) AS ?code) }
		  ?country p:P41 ?st . ?st ps:P41 ?flag ; wikibase:rank ?rank .
		  OPTIONAL { ?st pq:P580 ?start } OPTIONAL { ?st pq:P582 ?end } }`
	);
	return rows.map((r) => ({
		code: r.code!,
		item: r.country!.split('/').pop()!,
		file: fileOf(r.flag!),
		...(r.start ? { start: Number(r.start.slice(0, 4)) } : {}),
		...(r.end ? { end: Number(r.end.slice(0, 4)) } : {}),
		rank: r.rank!.endsWith('PreferredRank')
			? 'preferred'
			: r.rank!.endsWith('DeprecatedRank')
				? 'deprecated'
				: 'normal'
	}));
}

// ── Wikipedia ─────────────────────────────────────────────────────────────────

interface QueryResponse {
	query?: {
		normalized?: { from: string; to: string }[];
		redirects?: { from: string; to: string }[];
		pages: Record<string, { title: string; missing?: string; extract?: string }>;
	};
}

export interface Intro {
	/** The article's title after redirects. */
	title: string;
	/** Plain-text lead section. */
	extract: string;
}

/** Lead sections of English Wikipedia articles, by requested title (redirects followed). */
export async function intros(titles: string[]): Promise<Map<string, Intro | undefined>> {
	const out = new Map<string, Intro | undefined>();
	const unique = [...new Set(titles)].sort();
	for (let i = 0; i < unique.length; i += 20) {
		const batch = unique.slice(i, i + 20);
		const params = new URLSearchParams({
			action: 'query',
			prop: 'extracts',
			exintro: '1',
			explaintext: '1',
			exlimit: '20',
			redirects: '1',
			format: 'json',
			titles: batch.join('|')
		});
		const r = await json<QueryResponse>(
			'wikipedia',
			`https://en.wikipedia.org/w/api.php?${params}`
		);
		const step = (map?: { from: string; to: string }[]) =>
			new Map((map ?? []).map((x) => [x.from, x.to]));
		const norm = step(r.query?.normalized);
		const redirect = step(r.query?.redirects);
		const pages = new Map(Object.values(r.query?.pages ?? {}).map((p) => [p.title, p]));
		for (const t of batch) {
			const n = norm.get(t) ?? t;
			const page = pages.get(redirect.get(n) ?? n);
			out.set(
				t,
				page && !('missing' in page) && page.extract
					? { title: page.title, extract: page.extract.trim() }
					: undefined
			);
		}
	}
	return out;
}

/** The parameters of an article's {{Infobox currency}}, by name (raw wikitext values). */
export type Infobox = Record<string, string>;

/** Split a template body at its top-level pipes (not those inside [[…]] or {{…}}). */
function templateParams(body: string): Infobox {
	const out: Infobox = {};
	let depth = 0;
	let start = 0;
	const parts: string[] = [];
	for (let i = 0; i < body.length; i++) {
		const two = body.slice(i, i + 2);
		if (two === '{{' || two === '[[') {
			depth++;
			i++;
		} else if (two === '}}' || two === ']]') {
			depth--;
			i++;
		} else if (body[i] === '|' && depth === 0) {
			parts.push(body.slice(start, i));
			start = i + 1;
		}
	}
	parts.push(body.slice(start));
	for (const p of parts.slice(1)) {
		const eq = p.indexOf('=');
		if (eq < 0) continue;
		out[p.slice(0, eq).trim()] = p.slice(eq + 1).trim();
	}
	return out;
}

/** The {{Infobox currency}} of each article, by requested title (redirects followed). */
export async function infoboxes(titles: string[]): Promise<Map<string, Infobox | undefined>> {
	const out = new Map<string, Infobox | undefined>();
	const unique = [...new Set(titles)].sort();
	for (let i = 0; i < unique.length; i += 50) {
		const batch = unique.slice(i, i + 50);
		const params = new URLSearchParams({
			action: 'query',
			prop: 'revisions',
			rvprop: 'content',
			rvslots: 'main',
			redirects: '1',
			format: 'json',
			formatversion: '2',
			titles: batch.join('|')
		});
		const r = await json<{
			query?: {
				normalized?: { from: string; to: string }[];
				redirects?: { from: string; to: string }[];
				pages: { title: string; revisions?: { slots: { main: { content: string } } }[] }[];
			};
		}>('wikitext', `https://en.wikipedia.org/w/api.php?${params}`);
		const step = (map?: { from: string; to: string }[]) =>
			new Map((map ?? []).map((x) => [x.from, x.to]));
		const norm = step(r.query?.normalized);
		const redirect = step(r.query?.redirects);
		const pages = new Map((r.query?.pages ?? []).map((p) => [p.title, p]));
		for (const t of batch) {
			const n = norm.get(t) ?? t;
			const text = pages.get(redirect.get(n) ?? n)?.revisions?.[0]?.slots.main.content;
			const at = text?.search(/\{\{\s*Infobox currency/i) ?? -1;
			if (!text || at < 0) {
				out.set(t, undefined);
				continue;
			}
			// The template runs to its matching }}.
			let depth = 0;
			let end = at;
			for (let j = at; j < text.length; j++) {
				if (text.startsWith('{{', j)) {
					depth++;
					j++;
				} else if (text.startsWith('}}', j)) {
					depth--;
					j++;
					if (depth === 0) {
						end = j + 1;
						break;
					}
				}
			}
			out.set(t, templateParams(text.slice(at + 2, end - 2)));
		}
	}
	return out;
}

/** Wikitext as plain text: links, templates, references, comments and markup removed. */
export function plainWikitext(s: string): string {
	return s
		.replace(/<!--[\s\S]*?-->/g, '')
		.replace(/<ref[^>]*\/>/g, '')
		.replace(/<ref[\s\S]*?<\/ref>/g, '')
		.replace(/\[\[(?:File|Image):[^\]]*\]\]/gi, '')
		.replace(/\{\{(?:small|big|nowrap|lang\|[^|}]*)\|([^{}]*)\}\}/gi, '$1')
		.replace(/\{\{[^{}]*\}\}/g, '')
		.replace(/\[\[(?:[^|\]]*\|)?([^\]]*)\]\]/g, '$1')
		.replace(/<[^>]+>/g, '')
		.replace(/'{2,}/g, '')
		.replace(/&nbsp;/g, ' ')
		.replace(/\s+/g, ' ')
		.trim();
}

/**
 * Currency symbols on Wikidata (P5061, unit symbol), by ISO 4217 code: each with its language
 * ("mul" for one shared by every language).
 */
export async function unitSymbols(): Promise<Map<string, { symbol: string; lang: string }[]>> {
	const rows = await sparql(
		'wikidata',
		`SELECT ?code ?sym WHERE { ?i wdt:P498 ?code . ?i p:P5061 ?st . ?st ps:P5061 ?sym .
		  ?st wikibase:rank ?rank . FILTER(?rank != wikibase:DeprecatedRank) }`
	);
	const out = new Map<string, { symbol: string; lang: string }[]>();
	for (const r of rows) {
		const list = out.get(r.code!) ?? [];
		list.push({ symbol: r.sym!, lang: r['sym@lang'] ?? '' });
		out.set(r.code!, list);
	}
	return out;
}

/**
 * Currency signs on Wikidata: each currency (by ISO 4217 code) links its sign (P489), which has
 * its character (P487) and often an image of it (P18) on Commons.
 */
export async function signImages(): Promise<Map<string, { char: string; file?: string }[]>> {
	const rows = await sparql(
		'wikidata',
		`SELECT ?code ?char ?img WHERE { ?i wdt:P498 ?code . ?i wdt:P489 ?sign .
		  ?sign wdt:P487 ?char . OPTIONAL { ?sign wdt:P18 ?img } }`
	);
	const out = new Map<string, { char: string; file?: string }[]>();
	for (const r of rows) {
		const list = out.get(r.code!) ?? [];
		list.push({ char: r.char!, ...(r.img ? { file: fileOf(r.img) } : {}) });
		out.set(r.code!, list);
	}
	return out;
}

/** A Commons file as uploaded (an SVG's source), cached. */
export const commonsOriginal = (file: string) =>
	cachedGet(
		'commons-original',
		`https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file.replaceAll(' ', '_'))}`
	);

/**
 * The whole plain text of an article, with "== Section ==" headings (one request each: the API
 * gives full text for one page at a time), cached.
 */
export async function fullText(title: string): Promise<string | undefined> {
	const params = new URLSearchParams({
		action: 'query',
		prop: 'extracts',
		explaintext: '1',
		exsectionformat: 'wiki',
		redirects: '1',
		format: 'json',
		formatversion: '2',
		titles: title
	});
	const r = await json<{ query?: { pages: { extract?: string }[] } }>(
		'wikipedia-full',
		`https://en.wikipedia.org/w/api.php?${params}`
	);
	return r.query?.pages[0]?.extract;
}

/** A lead section that is a disambiguation page, not an article about one thing. */
export const isDisambiguation = (extract: string) =>
	/\b(may refer to|refers to any of|can refer to)\b/i.test(extract.slice(0, 300));

// ── Commons ───────────────────────────────────────────────────────────────────

export interface CommonsFile {
	file: string;
	/** File description page. */
	url: string;
	license: string;
	licenseUrl?: string;
}

const stripHtml = (s: string) =>
	s
		.replace(/<[^>]+>/g, '')
		.replace(/&amp;/g, '&')
		.replace(/&quot;/g, '"')
		.replace(/&#0?39;/g, "'")
		.replace(/\s+/g, ' ')
		.trim();

/** License of Commons files; undefined for a file not on Commons. */
export async function commonsFiles(files: string[]): Promise<Map<string, CommonsFile | undefined>> {
	const out = new Map<string, CommonsFile | undefined>();
	const unique = [...new Set(files)].sort();
	for (let i = 0; i < unique.length; i += 40) {
		const batch = unique.slice(i, i + 40);
		const params = new URLSearchParams({
			action: 'query',
			prop: 'imageinfo',
			iiprop: 'extmetadata|url',
			iiextmetadatafilter: 'LicenseShortName|LicenseUrl',
			format: 'json',
			titles: batch.map((f) => `File:${f}`).join('|')
		});
		const r = await json<{
			query?: {
				normalized?: { from: string; to: string }[];
				pages: Record<
					string,
					{
						title: string;
						missing?: string;
						imageinfo?: {
							descriptionurl: string;
							extmetadata: Record<string, { value: string } | undefined>;
						}[];
					}
				>;
			};
		}>('commons', `https://commons.wikimedia.org/w/api.php?${params}`);
		const norm = new Map((r.query?.normalized ?? []).map((x) => [x.from, x.to]));
		const pages = new Map(Object.values(r.query?.pages ?? {}).map((p) => [p.title, p]));
		for (const f of batch) {
			const page = pages.get(norm.get(`File:${f}`) ?? `File:${f}`);
			const ii = page?.imageinfo?.[0];
			const md = ii?.extmetadata ?? {};
			out.set(
				f,
				ii && md.LicenseShortName
					? {
							file: f,
							url: ii.descriptionurl,
							license: stripHtml(md.LicenseShortName.value),
							...(md.LicenseUrl ? { licenseUrl: md.LicenseUrl.value } : {})
						}
					: undefined
			);
		}
	}
	return out;
}

/** A Commons file rendered `width` pixels wide (SVGs as PNG). */
export const commonsThumb = (file: string, width: number) =>
	cachedGet(
		'commons-thumb',
		`https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file.replaceAll(' ', '_'))}?width=${width}`
	);

/** An image from outside Commons (OUTSIDE_FILES), as its collection serves it, cached. */
export const outsideImage = (url: string) => cachedGet('outside-image', url);

/**
 * Licenses an image may carry to be shown (D11, D13: the app is non-commercial, attribution given):
 * public domain, CC0 and every CC BY license, the non-commercial and no-derivatives ones included,
 * the UK's Open Government Licence (an attribution licence, as legislation.gov.uk's scans of
 * the Official Journal carry on Commons), and the GNU Free Documentation License (attribution and
 * share-alike, accepted 2026-12-15), and the MIT license, under which the digital assets' projects
 * publish their logos with their software (any use, with the notice linked).
 */
export const isFreeLicense = (license: string) =>
	/^(public domain|pd\b|cc0|cc[ -]by(-nc)?(-sa|-nd)?[ -]\d|ogl[ -]?(v)?\d|gfdl\b|mit\b)/i.test(
		license.trim()
	);

/**
 * Commons's "Attribution" license (Template:Attribution): any use, if the holder is credited as they ask
 * (D13, accepted 2026-12-19). The build shows such a file only when `COMMONS_AUTHORS` names the holder.
 */
export const isAttributionOnly = (license: string) => /^attribution$/i.test(license.trim());

/** A license that allows no derivatives (ND): the picture is shown whole, never cropped or masked (D13). */
export const isNoDerivatives = (license: string) => /^cc[ -]by(-nc)?-nd\b/i.test(license.trim());

/** A license for non-commercial use only (NC), named as such in the credit (D13). */
export const isNonCommercial = (license: string) => /^cc[ -]by-nc\b/i.test(license.trim());
