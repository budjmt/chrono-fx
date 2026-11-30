import type { Currency, CurrencyId, Year } from '#lib/domain/types.js';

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
 * Search key: compatibility-decomposed (₨ → "Rs"), without diacritics, folded (złoty → zloty),
 * lower-case, and without apostrophes (Côte d’Ivoire = Cote d'Ivoire = cote divoire).
 */
export function normalize(s: string): string {
	return s
		.normalize('NFKD')
		.replace(/\p{Diacritic}/gu, '')
		.toLowerCase()
		.replace(/[łđðøßæœþıħ]/g, (ch) => FOLD[ch] ?? ch)
		.replace(/['’ʼ‘`´]/g, '')
		.trim();
}

/** Code to show: namespaced pre-ISO ids lose their "X-" prefix (X-RM → RM). */
export function displayCode(id: CurrencyId): string {
	return id.startsWith('X-') ? id.slice(2) : id;
}

/**
 * Name for lists that show validity years next to it: CLDR names some historical currencies
 * with a year range ("Zairean Zaire (1971–1993)") that can disagree with the catalog's own
 * years, so drop it there.
 */
export function listName(c: Currency): string {
	return c.validTo === undefined ? c.name : c.name.replace(/\s*\(\d{4}[–-]\d{4}\)$/, '');
}

export function isCurrent(c: Currency): boolean {
	return c.validTo === undefined;
}

export function isValidIn(c: Currency, year: Year): boolean {
	return (
		(c.validFrom === undefined || c.validFrom <= year) &&
		(c.validTo === undefined || year <= c.validTo)
	);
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
	symbol?: string;
}

/** Score a single currency against a normalized query. 0 = no match; higher is better. */
function score(entry: Indexed, q: string, raw: string): number {
	if (entry.code === q || entry.id === q) return 100;
	if (entry.symbol && (entry.symbol === raw.trim() || entry.symbol === q)) return 90;
	if (entry.name === q) return 85;
	if (entry.code.startsWith(q)) return 80;
	if (entry.name.startsWith(q)) return 70;
	if (entry.words.some((w) => w.startsWith(q))) return 60;
	if (entry.aliases.some((a) => a === q)) return 55;
	if (entry.aliases.some((a) => a.startsWith(q) || a.split(/\s+/).some((w) => w.startsWith(q))))
		return 45;
	if (entry.name.includes(q)) return 30;
	if (entry.aliases.some((a) => a.includes(q))) return 20;
	return 0;
}

export class CurrencyIndex {
	readonly #entries: Indexed[];
	readonly #byId: Map<CurrencyId, Currency>;

	constructor(currencies: readonly Currency[]) {
		this.#byId = new Map(currencies.map((c) => [c.id, c]));
		this.#entries = currencies.map((c) => {
			const name = normalize(c.name);
			const code = normalize(displayCode(c.id));
			const id = normalize(c.id);
			return {
				currency: c,
				code,
				...(id !== code ? { id } : {}),
				name,
				words: name.split(/[\s()–-]+/).filter(Boolean),
				aliases: c.aliases.map(normalize),
				symbol: c.symbol && normalize(c.symbol)
			};
		});
	}

	get(id: CurrencyId): Currency | undefined {
		return this.#byId.get(id);
	}

	get all(): Currency[] {
		return this.#entries.map((e) => e.currency);
	}

	/**
	 * Search by code, name, issuer/country or symbol (S1).
	 * Ties are broken by current-before-historical, then name.
	 */
	search(query: string, filter?: (c: Currency) => boolean): Currency[] {
		const q = normalize(query);
		const candidates = filter ? this.#entries.filter((e) => filter(e.currency)) : this.#entries;
		if (!q) return candidates.map((e) => e.currency).sort(byStatusThenName);

		return candidates
			.map((e) => ({ e, s: score(e, q, query) }))
			.filter((x) => x.s > 0)
			.sort((a, b) => b.s - a.s || byStatusThenName(a.e.currency, b.e.currency))
			.map((x) => x.e.currency);
	}
}

export function byStatusThenName(a: Currency, b: Currency): number {
	const sa = isCurrent(a) ? 0 : 1;
	const sb = isCurrent(b) ? 0 : 1;
	return sa - sb || a.name.localeCompare(b.name);
}
