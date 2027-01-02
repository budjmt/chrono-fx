import type { Currency, CurrencyId, Year } from '#lib/domain/types.js';
import { NAME_YEARS } from '#lib/domain/period.js';

/** The currencies most looked for, first in the picker and the browser (S2). */
export const COMMON: CurrencyId[] = ['USD', 'EUR', 'GBP', 'JPY', 'CNY', 'CHF', 'CAD', 'AUD', 'INR'];

/** Letters that don't decompose under NFKD but that people type without the diacritic. */
const FOLD: Record<string, string> = {
	ł: 'l',
	đ: 'd',
	ð: 'd',
	ø: 'o',
	ß: 'ss',
	æ: 'ae',
	œ: 'oe',
	þ: 'th',
	ı: 'i',
	ħ: 'h'
};

/**
 * Search key: compatibility-decomposed (₨ → "Rs"), without diacritics or the raised letters of old
 * Cyrillic (грⷡн → грн), folded (złoty → zloty), lower-case, and without apostrophes (Côte d’Ivoire =
 * Cote d'Ivoire = cote divoire).
 */
export function normalize(s: string): string {
	return s
		.normalize('NFKD')
		.replace(/[\p{Diacritic}\u2de0-\u2dff]/gu, '')
		.toLowerCase()
		.replace(/[łđðøßæœþıħ]/g, (ch) => FOLD[ch] ?? ch)
		.replace(/['’ʼ‘`´]/g, '')
		.trim();
}

/**
 * Search key of a currency symbol: also without full stops, spaces, the Hebrew and plain double quotes
 * and marks of direction, which people leave out or type differently ("Mk" = "Mk.", "رس" = "ر.س.").
 */
export function symbolKey(s: string): string {
	return normalize(s).replace(/[.\s"״\u200e\u200f\u061c]/g, '');
}

/** Cyrillic letters that look like Latin ones, as small letters or capitals (в as В). */
const LOOKS: Record<string, string> = {
	а: 'a',
	в: 'b',
	с: 'c',
	е: 'e',
	н: 'h',
	і: 'i',
	ј: 'j',
	к: 'k',
	м: 'm',
	о: 'o',
	р: 'p',
	ѕ: 's',
	т: 't',
	х: 'x',
	у: 'y'
};

/** A symbol's key by its looks: the som's Cyrillic "сом" is the same as a Latin "com". */
const looksOf = (key: string) => key.replace(/\p{Script=Cyrillic}/gu, (ch) => LOOKS[ch] ?? ch);

/** Every way a currency's amounts are or were marked: its symbol, a new sign, those before. */
function symbolsOf(c: Currency): string[] {
	return [
		c.symbol,
		c.sign?.char,
		...(c.symbolsBefore ?? []).map((s) => s.symbol),
		c.notation?.plural,
		c.notation?.lead,
		// A badge's letters (the qiran's Kr), not the accountants' strokes.
		c.badge?.drawn ? undefined : c.badge?.text
	].filter((s) => s !== undefined);
}

/** Code to show: namespaced pre-ISO ids lose their "X-" prefix (X-DER → DER). */
export function displayCode(id: CurrencyId): string {
	return id.startsWith('X-') ? id.slice(2) : id;
}

/**
 * Name for lists that show validity years next to it: CLDR names some historical currencies
 * with a year range ("Zairean Zaire (1971–1993)") that can disagree with the catalog's own
 * years, so drop it there.
 */
export function listName(c: Currency): string {
	return c.validTo === undefined ? c.name : c.name.replace(NAME_YEARS, '');
}

export function isCurrent(c: Currency): boolean {
	return c.validTo === undefined;
}

/** The first year in use: of its earliest code, for a currency known by several. */
export function firstYear(c: Currency): Year | undefined {
	return c.eras ? c.eras[0]!.from : c.validFrom;
}

export function isValidIn(c: Currency, year: Year): boolean {
	const from = firstYear(c);
	return (from === undefined || from <= year) && (c.validTo === undefined || year <= c.validTo);
}

/**
 * The code a currency had in `year` (Currency.eras): AFN in 1990 is AFA. Before its first code,
 * the first; otherwise its own.
 */
export function eraAt(c: Currency, year: Year): CurrencyId {
	if (!c.eras) return c.id;
	let id = c.eras[0]!.id;
	for (const e of c.eras) if (e.from === undefined || e.from <= year) id = e.id;
	return id;
}

interface Indexed {
	currency: Currency;
	/** The code as shown (pre-ISO ids lose their "X-"). */
	code: string;
	/** The catalog id, when it differs from the shown code ("x-aup"). */
	id?: string;
	name: string;
	words: string[];
	aliases: string[];
	/** As written: its own and its earlier codes'. */
	symbols: string[];
	/** Their keys; none for an asset's, which is matched exactly. */
	symbolKeys: string[];
	/** Those keys by their looks. */
	looks: string[];
	/** Keys of what is written before its amounts in sub-units ("l." for a pound, "mrk. b."). */
	prefixKeys: string[];
	/** Its subregion's names. */
	regions: string[];
}

/** Subregions' other names, for the search: "Middle Africa" is UN M49's. */
const SUBREGION_ALIASES: Record<string, string[]> = {
	'013': ['Middle America'],
	'017': ['Middle Africa'],
	'143': ['Middle Asia']
};

/** The lowest score of a whole symbol. */
const SYMBOL = 90;

/**
 * Score a single currency against a query: normalized, its key as a symbol, and as typed.
 * 0 = no match; higher is better.
 */
function score(entry: Indexed, q: string, key: string, raw: string): number {
	if (entry.code === q || entry.id === q) return 100;
	// A sign that is only a word of the name ("Mark", "peso") is the word searched for, not a sign.
	const isWord = q.length > 3 && entry.words.includes(q);
	if (!isWord) {
		// As typed first: Ł is Litecoin's before it is an L.
		if (entry.symbols.includes(raw.trim())) return SYMBOL + 1;
		if (entry.symbolKeys.includes(key)) return SYMBOL;
	}
	if (entry.name === q) return 85;
	if (entry.code.startsWith(q)) return 80;
	if (key && !isWord && entry.looks.includes(looksOf(key))) return 75;
	if (entry.name.startsWith(q)) return 70;
	if (entry.words.some((w) => w.startsWith(q))) return 60;
	if (entry.aliases.some((a) => a === q)) return 55;
	if (entry.prefixKeys.includes(key)) return 50;
	if (entry.aliases.some((a) => a.startsWith(q) || a.split(/\s+/).some((w) => w.startsWith(q))))
		return 45;
	if (key && entry.symbolKeys.some((s) => s.startsWith(key))) return 40;
	if (entry.name.includes(q)) return 30;
	if (entry.aliases.some((a) => a.includes(q))) return 20;
	// Only whole, and after everything else: "south" isn't a search for South America.
	if (entry.regions.includes(q)) return 10;
	return 0;
}

export class CurrencyIndex {
	readonly #entries: Indexed[];
	readonly #byId: Map<CurrencyId, Currency>;
	/** In the order of an empty search: sorting by name is slow enough to do once. */
	#sorted: Currency[] | undefined;

	constructor(currencies: readonly Currency[]) {
		this.#byId = new Map(currencies.map((c) => [c.id, c]));
		// An earlier code of a currency known by several is found through its entry: by its code and
		// name (aliases) and its symbols.
		const earlier = new Map<CurrencyId, Currency[]>();
		for (const c of currencies)
			if (c.familyOf) earlier.set(c.familyOf, [...(earlier.get(c.familyOf) ?? []), c]);
		this.#entries = currencies
			.filter((c) => !c.familyOf)
			.map((c) => {
				const name = normalize(c.name);
				const code = normalize(displayCode(c.id));
				const id = normalize(c.id);
				const symbols = [c, ...(earlier.get(c.id) ?? [])].flatMap(symbolsOf);
				// Not an asset's: folded, Litecoin's Ł would put it first for "l".
				const symbolKeys = c.asset ? [] : symbols.map(symbolKey).filter(Boolean);
				return {
					currency: c,
					code,
					...(id !== code ? { id } : {}),
					name,
					words: name.split(/[\s()–-]+/).filter(Boolean),
					aliases: c.aliases.map(normalize),
					symbols,
					symbolKeys,
					looks: symbolKeys.map(looksOf),
					prefixKeys: (c.preDecimal ?? [])
						.flatMap((p) => p.prefixes ?? [])
						.map(symbolKey)
						.filter(Boolean),
					regions: c.subregion
						? [c.subregion.name, ...(SUBREGION_ALIASES[c.subregion.code] ?? [])].map(normalize)
						: []
				};
			});
	}

	get(id: CurrencyId): Currency | undefined {
		return this.#byId.get(id);
	}

	/** The entry a code belongs to: itself, or for an earlier code, its currency's (AFA → AFN). */
	entry(id: CurrencyId): Currency | undefined {
		const c = this.#byId.get(id);
		return c?.familyOf ? this.#byId.get(c.familyOf) : c;
	}

	get all(): Currency[] {
		return this.#entries.map((e) => e.currency);
	}

	/**
	 * Search by code, name, issuer/country or symbol (S1).
	 * Ties are broken by current-before-historical, then name; for a whole symbol, which many
	 * may share ("$"), the most looked for come first.
	 */
	search(query: string, filter?: (c: Currency) => boolean): Currency[] {
		const q = normalize(query);
		const key = symbolKey(query);
		if (!q) {
			this.#sorted ??= this.all.sort(byStatusThenName);
			return filter ? this.#sorted.filter(filter) : [...this.#sorted];
		}
		const candidates = filter ? this.#entries.filter((e) => filter(e.currency)) : this.#entries;

		return candidates
			.map((e) => ({ e, s: score(e, q, key, query) }))
			.filter((x) => x.s > 0)
			.sort(
				(a, b) =>
					b.s - a.s ||
					(a.s >= SYMBOL && a.s < 100 ? commonRank(a.e.currency) - commonRank(b.e.currency) : 0) ||
					byStatusThenName(a.e.currency, b.e.currency)
			)
			.map((x) => x.e.currency);
	}
}

const commonRank = (c: Currency) => COMMON.indexOf(c.id) + 1 || COMMON.length + 1;

export function byStatusThenName(a: Currency, b: Currency): number {
	const sa = isCurrent(a) ? 0 : 1;
	const sb = isCurrent(b) ? 0 : 1;
	return sa - sb || a.name.localeCompare(b.name);
}
