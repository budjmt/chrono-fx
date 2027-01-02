/**
 * How well a currency's details page is documented (docs/doc-scoring.md): points out of 10 for
 * what a reader looks for, from the catalog, the details (Wikipedia text) and the summary.
 */
import type { Catalog, Currency, Details, Summary } from '../../src/lib/domain/types.js';
import { NAME_YEARS } from '../../src/lib/domain/period.js';
import { PLACES } from './overrides.js';

export interface DocScore {
	id: string;
	name: string;
	score: number;
	grade: 'A' | 'B' | 'C' | 'D';
	/** What it lost points for. */
	missing: string[];
}

/**
 * The name without CLDR's year range or the app's own qualifier ("(to 1975)", "(troy ounce)"),
 * in lower case, for finding it in text: the Uruguayan peso article names "Uruguayan peso".
 */
const ORDINAL = (n: number) =>
	n % 100 >= 11 && n % 100 <= 13 ? `${n}th` : `${n}${['th', 'st', 'nd', 'rd'][n % 10] ?? 'th'}`;

/**
 * Whether lowercased text states an astronomical year: a year of the common era as its digits, one before it
 * (0 is 1 BCE) as "211 BCE", "211 BC" or "211 B.C.", also as the first year of a range ("c. 2700 – c. 2200
 * BC") or an archon year ("42/1 B.C."), or with the era first ("B.C. 431", "B.C. 338-243"). A year of the common era that opens or closes a century (1001, 1399)
 * also counts when the text names that century ("from the 11th century"): a catalog year set from a
 * century.
 */
export function yearInText(year: number, lower: string): boolean {
	if (year > 0) {
		if (lower.includes(String(year))) return true;
		const r = year % 100;
		if (r !== 1 && r !== 99) return false;
		return new RegExp(
			`(?<![0-9])${ORDINAL(Math.ceil((r === 99 ? year + 1 : year) / 100))}[ -]century`
		).test(lower);
	}
	const y = 1 - year;
	return (
		new RegExp(`(?<![0-9])${y}(?:/\\d+)?(?:\\s?[–-]\\s?(?:c\\.\\s?)?\\d+)?\\s?b\\.?\\s?c`).test(
			lower
		) ||
		// Head's form, the era first: "in B.C. 431", "from B.C. 338-243".
		new RegExp(`(?<![0-9] ?)b\\.c\\. (?:\\d+\\s?[–-]\\s?)?${y}(?![0-9])`).test(lower)
	);
}

/**
 * Whether lowercased text states a currency's first or last year, or the year after its last: the year a
 * source gives for its replacement ("until 1932" for a currency whose last year is 1931). One with no
 * years at all (silver, wheat, a day's wage) has none to state, and counts.
 */
export function statesItsYears(
	from: number | undefined,
	to: number | undefined,
	lower: string
): boolean {
	// A commodity or a wage has no years to state (the user's decision, 2026-12-16).
	if (from === undefined && to === undefined) return true;
	const years = [from, to, to === undefined ? undefined : to + 1];
	return years.some((y) => y !== undefined && yearInText(y, lower));
}

export const baseName = (name: string) =>
	name
		.replace(NAME_YEARS, '')
		.replace(/\s*\([^()]*\)\s*$/, '')
		.trim()
		.toLowerCase();

/** The currency's own word ("peseta" in "Andorran Peseta"). */
const unitWord = (name: string) => baseName(name).split(/\s+/).at(-1) ?? '';

export function gradeOf(score: number): DocScore['grade'] {
	return score >= 9 ? 'A' : score >= 7 ? 'B' : score >= 5 ? 'C' : 'D';
}

export function scoreDoc(
	c: Currency,
	catalog: Catalog,
	details: Details,
	summary: Summary,
	issuerName: (territory: string) => string
): DocScore {
	const missing: string[] = [];
	let score = 0;
	const add = (points: number, ok: boolean, why: string) => {
		if (ok) score += points;
		else missing.push(why);
	};
	const lead = c.wiki ? (details.articles[c.wiki]?.lead ?? []) : [];
	const extra = details.extra?.[c.id]?.paragraphs ?? [];
	// Passages quoted about this currency (sources/histories.ts) are about it by construction.
	const history = details.histories?.[c.id]?.quotes.flatMap((q) => q.paragraphs) ?? [];
	const text = [...history, ...lead, ...extra].join(' ');
	const lower = text.toLowerCase();
	const name = baseName(c.name);

	// 2: an article about this currency, not a neighbour's (the Andorran peseta's is Spain's).
	const own =
		!!history.length ||
		(!!c.wiki && (c.wiki.toLowerCase().includes(name) || lower.includes(name)) && !!lead.length);
	add(2, own, 'article about this currency');
	// 2: enough to read: 600+ characters (1 for 250+).
	if (text.length >= 600) score += 2;
	else if (text.length >= 250) {
		score += 1;
		missing.push('600+ characters of text');
	} else missing.push('250+ characters of text');
	// 1: its years.
	add(1, statesItsYears(c.validFrom, c.validTo, lower), 'its years in the text');
	// 1: its country, by name.
	add(
		1,
		c.issuers.some((t) => lower.includes(issuerName(t).toLowerCase())) ||
			(PLACES[c.id] ?? []).some((p) => lower.includes(p.toLowerCase())) ||
			lower.includes(unitWord(c.name)),
		'its country in the text'
	);
	// 1: a symbol.
	add(1, !!c.symbol || !!c.sign, 'a symbol');
	// 1: a banknote or coin, not only a flag.
	add(
		1,
		(c.images ?? []).some((i) => i.kind === 'note' || i.kind === 'coin'),
		'a banknote or coin picture'
	);
	// 1: where it came from or went: a successor if it ended, or a cited reason it had none
	// (sources/endings.ts).
	const s = summary.currencies[c.id];
	add(
		1,
		c.validTo === undefined || !!s?.successors?.length || !!details.endings?.[c.id],
		'what it became'
	);
	// 1: data to convert with: prices, a rate to the dollar, or what older money is valued by (its
	// metal, wheat, barley or days of work).
	add(
		1,
		!!s?.prices.length || !!s?.fx.length || !!Object.keys(s?.goods ?? {}).length,
		'data to convert with'
	);
	void catalog;
	return { id: c.id, name: c.name, score, grade: gradeOf(score), missing };
}
