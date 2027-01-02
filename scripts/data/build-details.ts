/**
 * Longer context for each currency's detail view (docs/spec.md S5): the lead section of its English
 * Wikipedia article (catalog `wiki`, chosen in build-catalog), credited and licensed as
 * Wikipedia requires (CC BY-SA 4.0). Loaded only when someone opens a currency's details.
 *
 * Run after build-catalog: `pnpm data:details`.
 */
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { Catalog, Details, Summary } from '../../src/lib/domain/types.js';
import { scoreDoc } from './doc-score.js';
import {
	catalogRetrievalDate,
	fullText,
	infoboxes,
	intros,
	isDisambiguation
} from './sources/wikimedia.js';
import { subunitsByCurrency } from './subunits.js';
import { denominationsByCurrency } from './denominations.js';
import { notesByCurrency } from './sources/notes.js';
import { beginningsByCurrency } from './sources/beginnings.js';
import { endingsByCurrency } from './sources/endings.js';
import { historiesByCurrency, repeats, sentencesOf } from './sources/histories.js';
import { unusedByCurrency } from './sources/unused.js';
import { ASSET_SECTIONS, factsByAsset } from './sources/asset-facts.js';
import { DIGITAL_ASSETS } from '../../src/lib/data/assets.js';
import { writeDataFile } from './write.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');

/** Up to `max` characters of whole paragraphs (at least the first). */
export function leadParagraphs(extract: string, max = 1400): string[] {
	// The API's plain text breaks lines where templates were (pronunciations), even mid-sentence;
	// a line that doesn't end a sentence continues on the next.
	const paras: string[] = [];
	for (const line of extract
		.replace(/\[\d+\] Archived \d{4}-\d\d-\d\d at the Wayback Machine\.?\s*/g, '')
		.split(/\n+/)
		.map((l) => l.trim())) {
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
	// A last line that ends no sentence led to a list or a heading, which the text doesn't have.
	while (out.length > 1 && !/[.!?;)"”’]$/.test(out.at(-1)!)) out.pop();
	return out;
}

/**
 * Sentences of articles left out where they are quoted, marked "[…]", for making no sense as written.
 * - The kuna's: lire and Reichsmarks were not "printed parallel to the kuna" (R-163).
 */
export const LEFT_OUT: Record<string, string> = {
	'Independent State of Croatia kuna':
		'Italian lira and German Reichsmark were printed parallel to the kuna and in occupied countries, but were not legal tender in Nazi Germany.'
};

/**
 * What the API's plain text garbles, put right as the article's page has it (superscripts, set
 * fractions, and places where an image or template left only its commas). The Portuguese escudo's
 * paragraph on writing amounts loses every "$" ("2500 means 25.00 escudos") and is left out.
 * Also statements other sources show to be wrong, marked […].
 */
const GARBLED: Record<string, [garbled: string | RegExp, right: string][]> = {
	'Portuguese escudo': [[/^Amounts in escudos were written as .*$/m, '']],
	'Ceylonese rixdollar': [
		['= 11⁄2 shillings', '= 1½ shillings'],
		['about 111⁄12 shillings', 'about 1 11⁄12 shillings']
	],
	// Wrong by other sources (docs/research/m0-data-sources.md, 2026-12-28), so left out: the phoenix
	// was a sixth of the Spanish dollar; the sum of 1994 was 1,000 sum-coupons; Germany took Albania's
	// gold, from Rome in 1943.
	'Phoenix (currency)': [[' at a rate of 6 phoenixes = 1 kuruş.', ' […].']],
	'Uzbekistani sum': [
		[' The Government replaced the Soviet Ruble with the Sum at par on 16 July 1994.', ' […]']
	],
	// Liberia went to sterling itself; West African coins came only after 1912 (Gardner 2014; R-203).
	'Liberian dollar': [
		[
			', when Liberia adopted the British West African pound, which was pegged to sterling.',
			' […].'
		],
		[' United States currency replaced the British West African pound in Liberia in 1935.', ' […]']
	],
	// R-206 (docs/research/SOURCE-ERRATA.md has the evidence for each). Newfoundland's £120 currency was £100
	// sterling, and its 4s. 2d. to the dollar is sterling too.
	'Newfoundland pound': [
		['The Newfoundland pound was equal to sterling and sterling coin', '[…] Sterling coin'],
		[' at a rate of 1 dollar = 4s.2d., or 1 dollar = 50d.', ' […].']
	],
	// 6.25 escudos to the pataca, from 2 January 1960.
	'Portuguese Timorese escudo': [
		[' between 1959 and 1976.', ' […].'],
		[' at a rate of 5.6 escudos = 1 pataca', ' […]']
	],
	// The new sheqel came on 4 September 1985, and the old notes were cancelled a year later.
	'Israeli new shekel': [
		[' has been in use since 1 January 1986, when it replaced', ' […] replaced']
	],
	'Old Israeli shekel': [
		[' and 31 December 1985.', ' and […].'],
		[' on 1 January 1986.', ' […].']
	],
	// 11.62 to the Reichsmark from April 1939, never 10.
	'Slovak koruna (1939–1945)': [
		[/^Initially, the Slovak koruna was at par with the Bohemian and Moravian koruna.*$/m, '']
	],
	// Khiva struck silver until 1892, and its tenga still passed in 1913.
	'Khwarazmi tenga': [
		[' issued until 1873 and between 1918 and 1924.', ' […].'],
		[/ The tenga was replaced in 1873 by the Russian ruble and in 1924 by.*$/m, ' […]']
	],
	// Ten to one in 1951, by decree 20/SL.
	'North Vietnamese đồng': [
		[/ at a rate of 1 1951 đồng = 100 1946 đồng\. However, some sources say[^.]*\./, ' […].']
	],
	// The denier parisis was struck after Louis IX, by Philip IV and Charles V among others (2026-12-29).
	'Livre parisis': [
		[/ Louis IX ceased minting the Paris livre but it continued[^.]*\./, ' […]'],
		[' Louis IX ceased minting it and it was finally', ' […] it was finally']
	],
	'Albanian lek': [
		[
			/ Following the Italian invasion of Albania, the entire gold reserves.*?devaluation of the leke\./,
			' […]'
		]
	],
	// Its coins were legal tender in Monaco alone, by the EU's summary of the agreements (2027-01-01).
	'Monégasque franc': [
		[/^The Monégasque franc was legal tender in Monaco, France and Andorra\.$/m, '']
	],
	'Hungarian pengő': [['2×1021', '2×10²¹']],
	'United Arab Emirates dirham': [
		['code: AED; ;)', 'code: AED)'],
		['currency symbol, , derived', 'currency symbol, derived']
	]
};
/** Ten colonies' articles have 1,000 to 1; the Funding Act of 1790 took the bills at 100 to 1. */
const CONTINENTAL =
	/ The continental currency was replaced by the (?:U\.S\.|United States) dollar at (?:the|a) rate of 1,?000 continental dollars = 1 U\.S\. dollar(?: in 1793)?\./gi;
export const ungarbled = (title: string, text: string): string =>
	(GARBLED[title] ?? [])
		.reduce((t, [from, to]) => t.replace(from, to), text)
		.replace(CONTINENTAL, ' […]');

/** The sections of an article's full text: heading and body, after the lead. */
export function sections(text: string): { heading: string; body: string }[] {
	const out: { heading: string; body: string }[] = [];
	const parts = text.split(/^(={2,})\s*(.+?)\s*\1\s*$/m);
	for (let i = 1; i + 2 < parts.length + 1; i += 3)
		out.push({ heading: parts[i + 1]!.trim(), body: (parts[i + 2] ?? '').trim() });
	return out;
}

const SKIP =
	/^(see also|references|notes|sources|external links|further reading|bibliography|gallery)$/i;

/** The years a heading names ("Novo kwanza, AON, 1990–1995", "1920–41: dinars"), if any. */
export function headingYears(heading: string): [number, number] | undefined {
	const m = /(\d{4})\s*[–—-]\s*(\d{2,4}|present)/.exec(heading);
	if (m) {
		const from = Number(m[1]);
		const to =
			m[2] === 'present'
				? 9999
				: m[2]!.length === 2
					? Number(m[1]!.slice(0, 2) + m[2])
					: Number(m[2]);
		return [from, to];
	}
	const y = /\b(1[6-9]\d\d|20\d\d)\b/.exec(heading);
	return y ? [Number(y[1]), Number(y[1])] : undefined;
}

/**
 * The section to take, by heading, where the article covers several currencies and its lead is
 * another's: the Irish pound of 1460–1826 is the "First pound" of the modern one's. Added however
 * full the page is otherwise.
 */
export const SECTION_FOR: Partial<Record<string, string>> = {
	'X-XLP': 'History',
	// Chosen, since their pages are no longer short enough to get a section unasked (R-128).
	'X-TZZ': 'History',
	'X-NOR': 'Norwegian speciedaler',
	'X-CWP': 'History',
	'X-ITQ': 'History',
	'X-SVR': 'History',
	'X-IDJ': '1944 (ND) Roepiah Issue',
	'X-HUT': 'Adópengő', // R-141: in the pengő's article
	'X-IEO': 'First pound',
	// The article covers all early American money; its own section (R-093).
	'X-USC': 'Continental currency',
	'X-USN': 'Continental currency',
	'X-UAN': 'First karbovanets (1917–1920)', // R-096
	// Not its list of coins.
	'X-GBS': 'Medieval development',
	'X-AUC': 'British colony of New South Wales (Australia)', // R-129
	// Currencies an article covers in one section only (ARTICLES): the heading's year is the
	// article's, which pickSection would read as another period.
	'X-LRK': 'Royal Kip (1953)',
	'X-DOR': 'First peso, 1844–1905', // R-136
	'X-ARF': 'Peso fuerte, 1826–1881',
	'X-PLF': 'Danzig', // the Danzig mark, in the Papiermark's article
	'X-DOT': 'First peso, 1844–1905',
	'X-DOS': 'First peso, 1844–1905',
	'X-LAL': 'Pathet Lao Kip (1976)',
	'X-CNG': 'Gold yuan',
	// "1975 to 1978" reads as 1975, the year the currency begins.
	'X-VNL': 'Second đồng, 1975 to 1978',
	'X-LRL': 'First use', // R-140
	'X-RSM': 'Medieval Serbian dinar',
	'X-VNO': 'History', // R-024
	'X-VNH': 'History',
	// Sections of the currency's own period, where pickSection takes another's: the Qing tael's,
	// not the Republic's; 1926–39, not the medieval coins; the mandate's pound, not Ba'athist Syria's.
	'X-CNL': 'Qing',
	'X-ALF': 'Gold standard',
	'X-LSP': 'French mandate',
	'X-PLO': 'First złoty',
	'X-XVD': 'Gold ducat of Venice',
	'X-XAR': 'Athenian coinage',
	'X-UYN': 'Introduction',
	'X-THS': 'Photduang coinage',
	// Kept whatever the length of the passages: sycee behind the customs tael, and how Burma came to the note.
	'X-CNK': 'Imperial China',
	'X-MMJ': 'History',
	// Articles whose lead is one sentence, which says little alone.
	BAD: 'History',
	GRD: 'Third modern drachma',
	'X-GRC': 'Second modern drachma',
	'X-GRR': 'First modern drachma',
	KGS: 'Coins',
	KRO: 'History',
	LVR: 'Second Latvian ruble (LVR)',
	'X-LVU': 'First Latvian ruble (no currency code)',
	'X-AFR': 'Afghan rupee',
	'X-CNZ': 'Yuan dynasty',
	'X-ECP': 'History',
	'X-EGB': 'Protocurrency',
	'X-EGG': 'Old and Middle Kingdom',
	'X-ESE': 'Silver escudo',
	'X-FRA': 'France',
	'X-GTP': 'History',
	'X-HNP': 'History',
	'X-ITA': 'Second lira',
	'X-ITD': 'History',
	'X-ITS': 'History',
	'X-LTA': 'Second auksinas (1919–22)',
	'X-MMR': 'History',
	'X-NGB': 'Context',
	'X-PLD': 'History',
	'X-SVO': 'History',
	'X-TZR': 'History',
	'X-VID': 'History',
	'X-XAK': 'Description',
	'X-XBT': 'History'
};

/** Characters of text below which a page gets a section whatever its grade: a lead of one sentence says little. */
const SHORT_PAGE = 400;

/**
 * The section to add for a currency whose page is thin: the one naming its code, else one
 * whose years fall in its own, else one about its country, else the history. A section about
 * another period (the Kingdom's dinars for the 1990s dinar) is never chosen.
 */
export function pickSection(
	all: { heading: string; body: string }[],
	c: { code: string; from?: number; to?: number; words: string[] }
): { heading: string; body: string } | undefined {
	const from = c.from ?? -Infinity;
	const to = c.to ?? Infinity;
	const scored = all
		.filter((s) => !SKIP.test(s.heading))
		.map((s) => {
			const h = s.heading.toLowerCase();
			const named = new RegExp(`\\b${c.code.toLowerCase()}\\b`).test(h);
			// Long enough to add something; shorter is fine for its own section.
			if (s.body.length < (named ? 80 : 200)) return { s, score: -1 };
			const years = headingYears(s.heading);
			// Another period: one that ends as this currency begins, or begins as it ends, too.
			const span = to - from;
			// Its own code settles it: "July 1992 – September 1993: Reformed dinar (YUR)" reads as 1992.
			if (!named && years && (years[1] <= from || years[0] >= to) && span > 0)
				return { s, score: -1 };
			let score = 0;
			if (named) score += 8;
			if (years) score += 4;
			if (c.words.some((w) => w && h.includes(w))) score += 2;
			if (/histor/.test(h)) score += 1;
			if (/etymolog|exchange rate|current/.test(h)) score -= 2;
			return { s, score };
		})
		.filter((x) => x.score > 0)
		.sort((a, b) => b.score - a.score);
	return scored[0]?.s;
}

export async function buildDetails(
	catalog: Catalog,
	summary?: Summary
): Promise<Omit<Details, 'version' | 'generatedAt'>> {
	const titles = [...new Set(catalog.currencies.flatMap((c) => (c.wiki ? [c.wiki] : [])))];
	// Apart from the rest: titles are asked for twenty at a time, and one more moves every batch.
	const assetTitles = DIGITAL_ASSETS.flatMap((c) => (c.wiki ? [c.wiki] : []));
	const found = new Map([...(await intros(titles)), ...(await intros(assetTitles))]);
	const articles: Details['articles'] = {};
	// Signs too new for fonts, by article: Wikipedia draws them as images (BYN's lead shows
	// [[File:BYN symbol.svg]], the drawing the app's sign font is made from), which the plain-text
	// lead loses, leaving "symbol: ,".
	const signOf = new Map(
		catalog.currencies.flatMap((c) => (c.wiki && c.sign ? [[c.wiki, c.sign.char] as const] : []))
	);
	for (const t of [...titles, ...assetTitles].sort()) {
		const page = found.get(t);
		if (!page) {
			console.warn(`  ${t}: no lead section`);
			continue;
		}
		// A title that has become a disambiguation page ("Denier may refer to:") says nothing.
		if (isDisambiguation(page.extract)) {
			console.warn(`  ${t}: a disambiguation page, left out`);
			continue;
		}
		const sign = signOf.get(t);
		const extract = sign
			? page.extract.replace(/\b((?:symbol|sign):)\s*(?=[,;)])/i, `$1 ${sign}`)
			: page.extract;
		articles[t] = { lead: leadParagraphs(ungarbled(t, extract)) };
	}
	// What a currency's page shows of its article: a passage quoted above it doesn't say it again.
	const extra: NonNullable<Details['extra']> = {};
	const wikiOf = new Map(catalog.currencies.map((c) => [c.id, c.wiki]));
	const shown = (id: string): string[] => [
		...(articles[wikiOf.get(id) ?? '']?.lead ?? []),
		...(extra[id]?.paragraphs ?? [])
	];
	// Short pages (SHORT_PAGE), and those short of an A (docs/doc-scoring.md): add a further section of the article to one graded C or D,
	// and to one graded B if the section makes it an A.
	if (summary) {
		const names = new Intl.DisplayNames(['en'], { type: 'region' });
		const issuerName = (t: string) => catalog.territoryNames?.[t] ?? names.of(t) ?? t;
		const base: Details = {
			version: '',
			generatedAt: '',
			license: { name: '', url: '' },
			retrieved: '',
			articles,
			beginnings: beginningsByCurrency(),
			endings: endingsByCurrency(),
			histories: historiesByCurrency(shown, catalog.currencies)
		};
		for (const c of catalog.currencies) {
			if (c.familyOf || !c.wiki || !articles[c.wiki]) continue;
			const heading = SECTION_FOR[c.id];
			const { grade } = scoreDoc(c, catalog, base, summary, issuerName);
			const length = shown(c.id)
				.concat(base.histories?.[c.id]?.quotes.flatMap((q) => q.paragraphs) ?? [])
				.join('').length;
			const short = length < SHORT_PAGE;
			if (!heading && !short && grade === 'A') continue;
			const whole = await fullText(c.wiki);
			if (!whole) continue;
			const leftOut = LEFT_OUT[c.wiki];
			if (leftOut && !whole.includes(leftOut))
				throw new Error(`${c.wiki}: the sentence left out has changed (LEFT_OUT)`);
			const text = ungarbled(c.wiki, leftOut ? whole.replace(leftOut, '[…]') : whole);
			const words = [
				...c.issuers.map((t) => issuerName(t).toLowerCase()),
				c.name.replace(/\s*\(.*\)$/, '').toLowerCase()
			];
			const pick = heading
				? sections(text).find((s) => s.heading === heading)
				: pickSection(sections(text), {
						code: c.iso ?? c.id.replace(/^X-/, ''),
						...(c.validFrom !== undefined ? { from: c.validFrom } : {}),
						...(c.validTo !== undefined ? { to: c.validTo } : {}),
						words
					});
			if (!pick) continue;
			// Less the paragraphs the lead or a passage has: those passages were chosen for this
			// currency, and are shown first.
			const before = [
				...articles[c.wiki]!.lead,
				...(base.histories?.[c.id]?.quotes.flatMap((q) => q.paragraphs) ?? [])
			];
			const paragraphs = leadParagraphs(pick.body, 1100).filter(
				(p) => !sentencesOf(p).every((s) => repeats(s, before))
			);
			if (!paragraphs.length) continue;
			const section = { section: pick.heading, paragraphs };
			if (!heading && !short && grade === 'B') {
				const withIt = { ...base, extra: { [c.id]: section } };
				if (scoreDoc(c, catalog, withIt, summary, issuerName).grade !== 'A') continue;
			}
			extra[c.id] = section;
		}
		console.log(`Added a section to ${Object.keys(extra).length} pages`);
	}
	for (const { id, wiki } of DIGITAL_ASSETS) {
		const heading = ASSET_SECTIONS[id];
		if (!heading || !wiki || !articles[wiki]) continue;
		const pick = sections((await fullText(wiki)) ?? '').find((s) => s.heading === heading);
		if (!pick) throw new Error(`${wiki}: no section “${heading}” (ASSET_SECTIONS)`);
		extra[id] = { section: heading, paragraphs: leadParagraphs(pick.body, 1100) };
	}
	const boxes = await infoboxes(titles);
	const subunits = subunitsByCurrency(catalog.currencies, boxes);
	console.log(`Sub-units of ${Object.keys(subunits).length} currencies`);
	const denominations = denominationsByCurrency(catalog.currencies, boxes);
	console.log(`Coins and banknotes of ${Object.keys(denominations).length} currencies`);
	return {
		license: { name: 'CC BY-SA 4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0/' },
		...(Object.keys(extra).length ? { extra } : {}),
		retrieved: catalogRetrievalDate() ?? '',
		articles,
		subunits,
		denominations,
		unused: unusedByCurrency(),
		notes: notesByCurrency(),
		beginnings: beginningsByCurrency(),
		endings: endingsByCurrency(),
		histories: historiesByCurrency(shown, catalog.currencies),
		facts: factsByAsset()
	};
}

if (import.meta.url === `file://${process.argv[1]}`) {
	const catalog = JSON.parse(
		readFileSync(resolve(root, 'static/data/core/catalog.json'), 'utf8')
	) as Catalog;
	const summary = JSON.parse(
		readFileSync(resolve(root, 'static/data/core/summary.json'), 'utf8')
	) as Summary;
	const details = await buildDetails(catalog, summary);
	const out = resolve(root, 'static/data/core/details.json');
	const { changed, json } = writeDataFile<Details>(out, 'details', details);
	console.log(
		`${changed ? 'Wrote' : 'Unchanged:'} ${Object.keys(details.articles).length} articles ` +
			`(${(json.length / 1024).toFixed(0)} KB) → static/data/core/details.json`
	);
}
