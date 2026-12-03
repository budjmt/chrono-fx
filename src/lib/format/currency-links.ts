/**
 * Finds the currencies named in running text, so each can open its details: codes ("GHS"), full
 * names ("Swiss francs", "US dollar"), and the few words and abbreviations that can only mean
 * one currency ("forint", "DM"). A name several currencies share ("Argentine peso", "Brazilian
 * cruzeiro") is left alone, unless the text is known to be about one of them.
 */
import { displayCode, normalize, type CurrencyIndex } from '#lib/data/catalog.js';
import type { CurrencyId } from '#lib/domain/types.js';

export interface TextPart {
	text: string;
	/** The currency this part names. */
	id?: CurrencyId;
}

/** Names in common use that the catalog doesn't have as a currency's name or article title. */
const NAMES: Record<CurrencyId, string[]> = {
	USD: ['American dollar'],
	CNY: ['renminbi'],
	DEM: ['Deutsche Mark', 'Deutschmark', 'D-Mark'],
	XEU: ['European Currency Unit'],
	'X-GM': ['goldmark'],
	'X-RM': ['Reichsmark']
};

/** Written in capitals, and read as nothing else here. */
const ABBREVIATIONS: Record<string, CurrencyId> = {
	DM: 'DEM',
	ECU: 'XEU',
	RMB: 'CNY'
};

/**
 * Units only one currency ever had, as single words. Left out: those with another sense in
 * English or as a name (real, won, gold, sucre, córdoba, balboa, quetzal, guaraní, dram, zaire)
 * and those of several currencies (cedi, yuan, kwacha).
 */
const UNITS: Record<string, CurrencyId> = {
	afghani: 'AFN',
	ariary: 'MGA',
	baht: 'THB',
	birr: 'ETB',
	dalasi: 'GMD',
	denar: 'MKD',
	dobra: 'STN',
	ekwele: 'GQE',
	euro: 'EUR',
	forint: 'HUF',
	hryvnia: 'UAH',
	hwan: 'KRH',
	inti: 'PEI',
	karbovanets: 'UAK',
	kina: 'PGK',
	kroon: 'EEK',
	kuna: 'HRK',
	lari: 'GEL',
	lats: 'LVL',
	lek: 'ALL',
	lempira: 'HNL',
	lilangeni: 'SZL',
	litas: 'LTL',
	loti: 'LSL',
	metical: 'MZN',
	naira: 'NGN',
	nakfa: 'ERN',
	ngultrum: 'BTN',
	ouguiya: 'MRU',
	papiermark: 'X-PM',
	pataca: 'MOP',
	pengo: 'X-HUP',
	pula: 'BWP',
	rand: 'ZAR',
	ringgit: 'MYR',
	schilling: 'ATS',
	somoni: 'TJS',
	syli: 'GNS',
	taka: 'BDT',
	talonas: 'LTT',
	tenge: 'KZT',
	tolar: 'SIT',
	vatu: 'VUV',
	yen: 'JPY',
	zloty: 'PLN'
};

/** Codes of this app's own that also stand for something else (the Philippines' central bank). */
const NOT_CODES = new Set(['BSP']);

/** "Brazilian Cruzeiro (1990–1993)" → "Brazilian Cruzeiro". */
const YEARS = /\s*\(\d{4}[–—-]\d{4}\)$/;
const WORD = /(?:\p{Lu}\.){2,}|\bSt\.|[\p{L}\p{M}\p{N}_]+(?:[.'’ʻ][\p{L}\p{M}\p{N}_]+)*/gu;

interface Word {
	raw: string;
	key: string;
	start: number;
	end: number;
}

const wordsOf = (text: string): Word[] =>
	[...text.matchAll(WORD)].map((m) => ({
		raw: m[0],
		// "U.S." and "US" are one word.
		key: normalize(m[0]).replace(/[.ʻ]/g, ''),
		start: m.index,
		end: m.index + m[0].length
	}));

const keyOf = (name: string) =>
	wordsOf(name)
		.map((w) => w.key)
		.join(' ');

export class CurrencyNames {
	readonly #names = new Map<string, Set<CurrencyId>>();
	readonly #codes = new Map<string, CurrencyId>();
	readonly #entry: (id: CurrencyId) => CurrencyId;
	#longest = 1;

	constructor(index: CurrencyIndex) {
		this.#entry = (id) => index.entry(id)?.id ?? id;
		const all = index.all;
		const add = (name: string, id: CurrencyId) => {
			const key = keyOf(name);
			const ids = this.#names.get(key);
			if (ids) ids.add(id);
			else this.#names.set(key, new Set([id]));
			this.#longest = Math.max(this.#longest, key.split(' ').length);
		};
		const own = new Set<string>();
		for (const c of all) {
			add(c.name, c.id);
			if (!YEARS.test(c.name)) own.add(keyOf(c.name));
			else add(c.name.replace(YEARS, ''), c.id);
			// An earlier code's own name ("Indonesian rupiah (1946–1965)") is its currency's too.
			for (const e of c.eras ?? []) add(index.get(e.id)?.name ?? c.name, c.id);
		}
		// An article's title also names its currency, unless it is another's own name (the Mexican
		// silver peso is told in "Mexican peso").
		for (const c of all) {
			if (!c.wiki || own.has(keyOf(c.wiki))) continue;
			add(c.wiki, c.id);
		}
		const known = (id: CurrencyId) => index.get(id) !== undefined;
		for (const [id, names] of Object.entries(NAMES))
			if (known(id)) for (const n of names) this.#names.set(keyOf(n), new Set([id]));
		for (const [unit, id] of Object.entries(UNITS)) if (known(id)) add(unit, id);
		for (const c of all)
			for (const id of [c.id, ...(c.eras ?? []).map((e) => e.id)]) {
				const code = displayCode(id);
				// Two letters of this app's own (RM, PM) mean other things in a text.
				if (/^[A-Z]{3,}$/.test(code) && !NOT_CODES.has(code)) this.#codes.set(code, id);
			}
		for (const [a, id] of Object.entries(ABBREVIATIONS)) if (known(id)) this.#codes.set(a, id);
	}

	/**
	 * `text` in parts, each currency named in it apart. `near`: the currencies it is about, to
	 * settle a shared name. `except`: one not to mark (its own details).
	 */
	split(text: string, near: readonly CurrencyId[] = [], except?: CurrencyId): TextPart[] {
		const words = wordsOf(text);
		const out: TextPart[] = [];
		let done = 0;
		for (let i = 0; i < words.length;) {
			const hit = this.#at(text, words, i, near);
			if (!hit) {
				i++;
				continue;
			}
			i += hit.count;
			if (except !== undefined && this.#entry(hit.id) === this.#entry(except)) continue;
			const start = words[i - hit.count]!.start;
			let end = words[i - 1]!.end;
			// Not the possessive of "the Deutsche Mark’s rate".
			if (/['’]s$/.test(words[i - 1]!.raw)) end -= 2;
			// The bracket that closes "(1990–1993)".
			if (text[end] === ')' && text.slice(start, end).includes('(')) end++;
			if (start > done) out.push({ text: text.slice(done, start) });
			out.push({ text: text.slice(start, end), id: hit.id });
			done = end;
		}
		if (done < text.length) out.push({ text: text.slice(done) });
		return out;
	}

	#at(
		text: string,
		words: Word[],
		i: number,
		near: readonly CurrencyId[]
	): { id: CurrencyId; count: number } | undefined {
		// The longest name that starts here.
		let last = i;
		while (
			last + 1 < words.length &&
			last + 1 - i < this.#longest &&
			/^(?:[\s-]|\s?[(–]|\s&\s)$/u.test(text.slice(words[last]!.end, words[last + 1]!.start))
		)
			last++;
		for (let end = last; end >= i; end--) {
			const key = words
				.slice(i, end + 1)
				.map((w) => w.key)
				.join(' ');
			const ids =
				this.#names.get(key) ??
				(key.endsWith('s') ? this.#names.get(key.slice(0, -1)) : undefined) ??
				(key.endsWith('es') ? this.#names.get(key.slice(0, -2)) : undefined);
			if (!ids) continue;
			const count = end + 1 - i;
			if (ids.size === 1) return { id: [...ids][0]!, count };
			const about = new Set(near.map(this.#entry));
			const [one, ...more] = [...ids].filter((id) => about.has(id));
			if (one && !more.length) return { id: one, count };
			// Shared: nothing shorter inside it is meant either.
			return undefined;
		}
		const w = words[i]!;
		const code = this.#codes.get(w.raw);
		// Part of a longer term ("EUR-Lex") is not a code.
		const joined = /^-\p{L}/u.test(text.slice(w.end)) || /\p{L}-$/u.test(text.slice(0, w.start));
		return code && !joined ? { id: code, count: 1 } : undefined;
	}
}
