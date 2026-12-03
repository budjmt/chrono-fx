/**
 * Longer context for each currency's detail view (README S5): the lead section of its English
 * Wikipedia article (catalog `wiki`, chosen in build-catalog), credited and licensed as
 * Wikipedia requires (CC BY-SA 4.0). Loaded only when someone opens a currency's details.
 *
 * Run after build-catalog: `pnpm data:details`.
 */
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { Catalog, Details } from '../../src/lib/domain/types.js';
import { catalogRetrievalDate, intros } from './sources/wikimedia.js';
import { writeDataFile } from './write.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');

/** Up to `max` characters of whole paragraphs (at least the first). */
export function leadParagraphs(extract: string, max = 1400): string[] {
	// The API's plain text breaks lines where templates were (pronunciations), even mid-sentence;
	// a line that doesn't end a sentence continues on the next.
	const paras: string[] = [];
	for (const line of extract.split(/\n+/).map((l) => l.trim())) {
		if (!line || /^==/.test(line)) continue;
		const prev = paras.at(-1);
		if (prev !== undefined && !/[.!?:;)"”’]$/.test(prev))
			paras[paras.length - 1] = `${prev} ${line}`;
		else paras.push(line);
	}
	const out: string[] = [];
	let n = 0;
	for (const p of paras) {
		if (out.length && n + p.length > max) break;
		out.push(p);
		n += p.length;
	}
	return out;
}

export async function buildDetails(
	catalog: Catalog
): Promise<Omit<Details, 'version' | 'generatedAt'>> {
	const titles = [...new Set(catalog.currencies.flatMap((c) => (c.wiki ? [c.wiki] : [])))];
	const found = await intros(titles);
	const articles: Details['articles'] = {};
	// Signs too new for fonts, by article: Wikipedia draws them as images (BYN's lead shows
	// [[File:BYN symbol.svg]], the drawing the app's sign font is made from), which the plain-text
	// lead loses, leaving "symbol: ,".
	const signOf = new Map(
		catalog.currencies.flatMap((c) => (c.wiki && c.sign ? [[c.wiki, c.sign.char] as const] : []))
	);
	for (const t of titles.sort()) {
		const page = found.get(t);
		if (!page) {
			console.warn(`  ${t}: no lead section`);
			continue;
		}
		const sign = signOf.get(t);
		const extract = sign
			? page.extract.replace(/\b((?:symbol|sign):)\s*(?=[,;)])/i, `$1 ${sign}`)
			: page.extract;
		articles[t] = { lead: leadParagraphs(extract) };
	}
	return {
		license: { name: 'CC BY-SA 4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0/' },
		retrieved: catalogRetrievalDate() ?? '',
		articles
	};
}

if (import.meta.url === `file://${process.argv[1]}`) {
	const catalog = JSON.parse(
		readFileSync(resolve(root, 'static/data/core/catalog.json'), 'utf8')
	) as Catalog;
	const details = await buildDetails(catalog);
	const out = resolve(root, 'static/data/core/details.json');
	const { changed, json } = writeDataFile<Details>(out, 'details', details);
	console.log(
		`${changed ? 'Wrote' : 'Unchanged:'} ${Object.keys(details.articles).length} articles ` +
			`(${(json.length / 1024).toFixed(0)} KB) → static/data/core/details.json`
	);
}
