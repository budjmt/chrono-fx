/**
 * Each currency's coins and banknotes, current and past, for its details: read from the
 * {{Infobox currency}} of its Wikipedia article (frequently_used_coins, rarely_used_banknotes…).
 * Infoboxes write them loosely: "1, 10, 50 tyiyn, 1, 5, 10 som", links, fractions, digit-group
 * templates, and lines such as "'''Discontinued, but still legal tender''': $500, $1,000".
 */
import type {
	Currency,
	CurrencyDenominations,
	DenominationGroup,
	Details
} from '../../src/lib/domain/types.js';
import { formatYears } from '../../src/lib/domain/period.js';
import { isInfoboxAbout } from './subunits.js';
import {
	COINS_AND_NOTES,
	COMMEMORATIVES,
	type CommemorativeList,
	type CuratedList
} from './sources/coins-and-notes.js';
import { ENDED_PIECES, type EndedPieces } from './sources/ended-coins-and-notes.js';
import { plainWikitext, type Infobox } from './sources/wikimedia.js';

/** No longer issued or no longer legal tender. */
const WITHDRAWN =
	/withdrawn|discontinued|demoneti[sz]ed|obsolete|no longer|out of circulation|not in circulation|former|historical|defunct/i;

const FRACTIONS: Record<string, string> = { '1/2': '½', '1/4': '¼', '3/4': '¾', '1/3': '⅓' };

/** Templates that write a currency's sign: {{INR}}10 is ₹10, 20{{Cifrão}} is 20$. */
const SIGN_TEMPLATES: Record<string, string> = { inr: '₹', cifrão: '$', cifrao: '$' };

/** Templates that write an amount, as Wikipedia shows them: {{KRW|1,000}} is ₩1,000. */
const AMOUNT_TEMPLATES: Record<string, (n: string) => string> = {
	krw: (n) => `₩${n}`,
	rub: (n) => `₽${n}`,
	shilingi: (n) => `${n}/=`
};

/** {{val|p=$|1000}} is $1000, {{val|10000|u=pesos}} 10,000 pesos: it groups five digits or more. */
function val(params: string): string {
	const parts = params.split('|').map((x) => x.trim());
	const named = (k: string) => parts.find((x) => x.startsWith(`${k}=`))?.slice(k.length + 1) ?? '';
	const n = parts.find((x) => /^[\d.,]+$/.test(x)) ?? '';
	const unit = named('u');
	return `${named('p')}${/^\d{5,}$/.test(n) ? n.replace(/\B(?=(?:\d{3})+$)/g, ',') : n}${unit ? ` ${unit}` : ''}`;
}

/**
 * List templates as plain lists: {{cslist | £5 | £10}} is "£5, £10". Their items are split at
 * the template's own pipes, not those inside links or other templates.
 */
function unlisted(s: string): string {
	const open = /\{\{\s*(?:cslist|hlist|flatlist|plainlist|ubl|unbulleted list|bulleted list)\s*/i;
	for (let m = open.exec(s); m; m = open.exec(s)) {
		let depth = 1;
		let j = m.index + m[0].length;
		const parts: string[] = [];
		let start = j;
		for (; j < s.length && depth > 0; j++) {
			const two = s.slice(j, j + 2);
			if (two === '{{' || two === '[[') {
				depth++;
				j++;
			} else if (two === '}}' || two === ']]') {
				depth--;
				if (depth === 0) break;
				j++;
			} else if (s[j] === '|' && depth === 1) {
				parts.push(s.slice(start, j));
				start = j + 1;
			}
		}
		parts.push(s.slice(start, j));
		const items = parts.map((x) => x.trim()).filter((x) => x && !/^\w+\s*=/.test(x));
		s = s.slice(0, m.index) + items.join(', ') + s.slice(j + 2);
	}
	return s;
}

/** Templates that stand for numbers, as text: {{frac|1|2}} ½, {{gaps|1|000}} 1,000. */
function numbers(s: string): string {
	return (
		s
			.replace(
				/\{\{\s*([^{}|]+?)\s*\}\}/g,
				(all, name: string) => SIGN_TEMPLATES[name.toLowerCase()] ?? FRACTIONS[name] ?? all
			)
			.replace(/\{\{\s*val\s*\|([^{}]*)\}\}/gi, (_, params: string) => val(params))
			.replace(
				/\{\{\s*(\w+)\s*\|\s*([\d.,]+)\s*\}\}/g,
				(all, name: string, n: string) => AMOUNT_TEMPLATES[name.toLowerCase()]?.(n) ?? all
			)
			// 10&nbsp;000 is ten thousand.
			.replace(/(\d)&nbsp;(?=\d{3}(?!\d))/g, '$1,')
			// {{Currency|10|RSD|linked=no}}: the code; the symbol is withSymbol's to add.
			.replace(/\{\{\s*currency\s*\|\s*([\d.,]+)\s*\|[^{}]*\}\}/gi, '$1')
			.replace(/\{\{\s*frac(?:tion)?\s*\|\s*(\d+)\s*\|\s*(\d+)\s*\|\s*(\d+)\s*\}\}/gi, '$1 $2/$3')
			.replace(/\{\{\s*frac(?:tion)?\s*\|\s*(\d+)\s*\|\s*(\d+)\s*\}\}/gi, (_, a, b) => {
				const f = `${a}/${b}`;
				return FRACTIONS[f] ?? f;
			})
			.replace(
				/\{\{\s*frac(?:tion)?\s*\|\s*(\d+)\s*\}\}/gi,
				(_, b) => FRACTIONS[`1/${b}`] ?? `1/${b}`
			)
			.replace(/\{\{\s*gaps\s*\|([^{}]*)\}\}/gi, (_, g: string) => g.split('|').join(','))
			.replace(
				/<sup>(\d+)<\/sup>\s*⁄\s*<sub>(\d+)<\/sub>/g,
				(_, a, b) => FRACTIONS[`${a}/${b}`] ?? `${a}/${b}`
			)
	);
}

/** Notes, references and footnotes, which aren't denominations. */
const unnoted = (s: string) =>
	s
		.replace(/<!--[\s\S]*?-->/g, '')
		.replace(/<ref[^>]*\/>/g, '')
		.replace(/<ref[\s\S]*?<\/ref>/g, '')
		.replace(
			/\{\{\s*(?:efn|refn|sfn|citation needed|cn|ref label|note)\b(?:[^{}]|\{\{[^{}]*\}\})*\}\}/gi,
			''
		);

/** Split at commas and semicolons outside brackets; a comma inside a number ("1,000") stays. */
function split(line: string): string[] {
	// A comma left out: "1, 2, 20 25 dirams" (not "2 1/2c", two and a half).
	line = line.replace(/(\d) (?=\d+\s*[^\d\s/,.])/g, '$1, ');
	const out: string[] = [];
	let depth = 0;
	let start = 0;
	for (let i = 0; i < line.length; i++) {
		const ch = line[i]!;
		if (ch === '(') depth++;
		else if (ch === ')') depth = Math.max(0, depth - 1);
		else if (depth === 0 && (ch === ';' || (ch === ',' && !/\d/.test(line[i + 1] ?? '')))) {
			out.push(line.slice(start, i));
			start = i + 1;
		}
	}
	out.push(line.slice(start));
	return out
		.flatMap((s) => s.split(/\s+(?:and|&)\s+|^(?:and|&)\s+/))
		.map((s) =>
			s
				.trim()
				.replace(/^[|&\s]+/, '')
				.replace(/[.,;:]+$/, '')
		)
		.filter(Boolean);
}

const BARE = /^[\d.,½¼¾⅓/ ]+$/;

/** Plurals that end in a plain "s" whose word isn't itself singular (fils, khoums). */
const NOT_PLURAL = /^(?:fils|khoums|pesewas?|\p{L}+ais)$/iu;
/** Plurals not made with an "s". */
const IRREGULAR: Record<string, string> = {
	meticais: 'metical',
	reais: 'real',
	leva: 'lev',
	lei: 'leu',
	bani: 'ban',
	kroner: 'krone',
	kronor: 'krona',
	lire: 'lira',
	stotinki: 'stotinka',
	lisente: 'sente',
	pence: 'penny',
	quetzales: 'quetzal',
	agorot: 'agora',
	baiocchi: 'baiocco',
	colones: 'colón',
	cólon: 'colón', // the Salvadoran colón's infobox misspells it
	dinara: 'dinar',
	grani: 'grano',
	karbovantsiv: 'karbovanets',
	korun: 'koruna',
	perpera: 'perper',
	scudi: 'scudo',
	reales: 'real',
	Rupien: 'Rupie',
	soles: 'sol',
	tolarjev: 'tolar',
	'piastres/qirsh': 'piastre/qirsh'
};

/** "1 rials" is 1 rial, "½ dinars" ½ dinar; "1 pesos dominicanos" 1 peso dominicano. */
export function singular(item: string): string {
	const m = /^(1|½|¼|¾|⅓|1\/\d+|0\.\d+)\s+(.+)$/.exec(item);
	if (!m) return item;
	const words = m[2]!.split(' ');
	const out: string[] = [];
	for (const w of words) {
		if (IRREGULAR[w]) {
			out.push(IRREGULAR[w]);
			break;
		}
		if (!/^\p{Ll}+s$/u.test(w) || /ss$/.test(w) || NOT_PLURAL.test(w)) {
			out.push(w);
			break;
		}
		out.push(w.replace(/(?<=[^aeiou])es$/.test(w) && /(?:ch|sh|x)es$/.test(w) ? /es$/ : /s$/, ''));
	}
	return [m[1], ...out, ...words.slice(out.length)].join(' ');
}
const SCALE = /^(?:thousand|million|milliard|billion|trillion|quadrillion|quintillion)\s+/i;

/**
 * Bare numbers take the unit of the next item that has one: "1, 10, 50 tyiyn, 1, 5 som" is 1
 * tyiyn, 10 tyiyn, 50 tyiyn, 1 som, 5 som. A scale word ("1 million b.-P") isn't the unit.
 * With none to come, they take the sign before them: "c.10, 20, 50; Bs1, 2, 5" is c.10, c.20,
 * c.50, Bs1, Bs2, Bs5.
 */
function withUnits(items: string[]): string[] {
	const out = [...items];
	let unit: string | undefined;
	for (let i = out.length - 1; i >= 0; i--) {
		const item = out[i]!;
		if (BARE.test(item)) {
			if (unit) out[i] = `${item.trim()} ${unit}`;
			continue;
		}
		const m = /^[\d.,½¼¾⅓/]+\s+(\D.*)$/.exec(item);
		unit = m ? m[1]!.replace(SCALE, '').replace(/\s*\(.*\)$/, '') : undefined;
	}
	let sign = '';
	for (const [i, item] of out.entries()) {
		if (BARE.test(item)) out[i] = `${sign}${item.trim()}`;
		else sign = /^([^\d½¼¾⅓]+)[\d.,½¼¾⅓/]+$/.exec(item)?.[1] ?? '';
	}
	return out;
}

/** The groups of one infobox field: a line each, with its own heading where it has one. */
export function denominationGroups(
	raw: string | undefined,
	use: 'common' | 'rare' | 'current'
): DenominationGroup[] {
	if (!raw?.trim()) return [];
	const groups: DenominationGroup[] = [];
	// A line broken after a comma runs on: "5, 10,⏎20, 50 francs".
	const lines = numbers(unlisted(unnoted(raw)))
		.replace(/,[ \t]*\n\s*(?![*:\s])/g, ', ')
		.split(/<br\s*\/?>|\n\s*[*:]?/i);
	for (const line of lines) {
		let text = plainWikitext(line)
			.replace(/\s+/g, ' ')
			.replace(/‑/g, '-')
			// "2 1/2c": 2½c.
			.replace(/(\d) ([13]\/[24])(?!\d)/g, (all, n: string, f: string) =>
				FRACTIONS[f] ? `${n}${FRACTIONS[f]}` : all
			)
			.trim();
		if (!text) continue;
		// "Discontinued, but still legal tender: $500, $1,000"; "Withdrawn: 1, 2 cents".
		let note: string | undefined;
		const head = /^([^\d$€£¥:]{3,}?)\s*:\s*(.*)$/.exec(text);
		if (head && !/\d/.test(head[1]!)) {
			note = head[1]!.trim();
			text = head[2]!;
		}
		const items = withUnits(split(text))
			.filter((i) => /[\d½¼¾⅓]/.test(i))
			// "1.000 ouguiya": a thousand.
			.map((i) => i.replace(/^(\d{1,3})\.000(?=\s)/, '$1,000'))
			.map(singular);
		if (!items.length) continue;
		const past = note ? WITHDRAWN.test(note) : false;
		const group: DenominationGroup = {
			use: past ? 'past' : use,
			...(note && !(use === 'rare' && /^rarely used$/i.test(note)) ? { note: tidy(note) } : {}),
			items
		};
		const same = groups.find((g) => g.use === group.use && g.note === group.note);
		if (same) same.items.push(...items);
		else groups.push(group);
	}
	return groups;
}

/** "Discontinued, but still legal tender" as a sentence fragment's start. */
const tidy = (note: string) => note[0]!.toUpperCase() + note.slice(1).replace(/[.:]+$/, '');

const articleOf = (raw: string | undefined) => {
	// Without a section: "Zimbabwean bond coins#Banknotes".
	const t = raw && plainWikitext(raw).replace(/#.*/, '').trim();
	return t && !/\s{2,}|[|{}[\]]/.test(t) ? t : undefined;
};

/**
 * One infobox's coins and banknotes; undefined when it lists none. With `withUsed`, also those it
 * gives as used without saying how commonly (used_coins, used_banknotes): a currency in use's, or an
 * ended one's that ENDED_PIECES has looked at, since there the field may mean any of its history.
 */
export function infoboxDenominations(
	box: Infobox | undefined,
	withUsed = false
): CurrencyDenominations | undefined {
	if (!box) return undefined;
	const kind = (name: 'coins' | 'banknotes') => [
		...(withUsed ? denominationGroups(box[`used_${name}`], 'current') : []),
		...denominationGroups(box[`frequently_used_${name}`], 'common'),
		...denominationGroups(box[`rarely_used_${name}`], 'rare')
	];
	const banknotes = kind('banknotes');
	const coins = kind('coins');
	if (!banknotes.length && !coins.length) return undefined;
	const banknoteArticle = articleOf(box.banknote_article);
	const coinArticle = articleOf(box.coin_article);
	return {
		...(banknotes.length ? { banknotes } : {}),
		...(coins.length ? { coins } : {}),
		...(banknoteArticle ? { banknoteArticle } : {}),
		...(coinArticle ? { coinArticle } : {})
	};
}

/** "$70 (commemorative)", "HK$150 (Commemorative note)". */
const COMMEMORATIVE = /\s*\(commemorative(?: note| coin)?\)$/i;

/**
 * Commemoratives in a group of their own, last: those a list marks, and those `named` for the
 * currency, taken out of the group they were in if it has them.
 */
export function withCommemoratives(
	d: CurrencyDenominations | undefined,
	named: Partial<Record<'banknotes' | 'coins', CommemorativeList>> | undefined
): CurrencyDenominations | undefined {
	if (!d) return d;
	const out: CurrencyDenominations = { ...d };
	const sources = [...(d.sources ?? [])];
	for (const of of ['banknotes', 'coins'] as const) {
		const extra = named?.[of];
		const groups = d[of] ?? [];
		const marked = groups.flatMap((g) => g.items.filter((i) => COMMEMORATIVE.test(i)));
		const items = [
			...new Set([...(extra?.items ?? []), ...marked.map((i) => i.replace(COMMEMORATIVE, ''))])
		];
		if (!items.length) continue;
		const others = groups
			.map((g) => ({
				...g,
				items: g.items.filter((i) => !marked.includes(i) && !extra?.items.includes(i))
			}))
			.filter((g) => g.items.length);
		const note = extra?.note ? { note: extra.note } : {};
		out[of] = [...others, { use: 'commemorative', ...note, items }];
		for (const { citation, url } of extra?.cites ?? [])
			sources.push({ of, citation, url, read: extra!.read, commemorative: true });
	}
	return sources.length ? { ...out, sources } : out;
}

/** The infobox's lists, with those read from another source in place of its own. */
export function withCurated(
	found: CurrencyDenominations | undefined,
	curated: Partial<Record<'banknotes' | 'coins', CuratedList>> | undefined
): CurrencyDenominations | undefined {
	if (!curated) return found;
	const out: CurrencyDenominations = { ...found };
	const sources: NonNullable<CurrencyDenominations['sources']> = [];
	for (const of of ['banknotes', 'coins'] as const) {
		const list = curated[of];
		if (!list) continue;
		out[of] = list.groups;
		for (const { citation, url } of list.cites)
			sources.push({ of, citation, url, read: list.read });
	}
	return { ...out, sources };
}

/**
 * An ended currency's lists as ENDED_PIECES has them: those it names, each with the years the pieces
 * were used, by default the currency's own (`life`).
 */
export function withEnded(
	found: CurrencyDenominations | undefined,
	ended: EndedPieces,
	life: string
): CurrencyDenominations | undefined {
	if ('not' in ended) return undefined;
	const out: CurrencyDenominations = { ...found };
	for (const of of ['banknotes', 'coins'] as const) {
		const list = ended[of];
		const groups = list?.groups ?? found?.[of];
		if (!list || !groups?.length) {
			delete out[of];
			continue;
		}
		const years = list.years === undefined ? life : list.years;
		out[of] = groups.map((g) => ({ ...(years ? { years } : {}), ...g }));
	}
	return out.banknotes || out.coins ? out : undefined;
}

/** Numbers with no unit at all ("10, 20, 50"), written with the currency's symbol: ₹10. */
function withSymbol(d: CurrencyDenominations, c: Currency): CurrencyDenominations {
	const sym = c.symbol;
	if (!sym) return d;
	const after = c.notation?.position === 'after';
	const space = c.notation?.space ?? sym.length > 1;
	const write = (n: string) =>
		after ? `${n}${space ? ' ' : ''}${sym}` : `${sym}${space ? ' ' : ''}${n}`;
	const fix = (groups?: DenominationGroup[]) =>
		groups?.map((g) => ({
			...g,
			// Not 2/6, two shillings and sixpence.
			items: g.items.map((i) => (BARE.test(i) && i !== '2/6' ? write(i.trim()) : i))
		}));
	const banknotes = fix(d.banknotes);
	const coins = fix(d.coins);
	return { ...d, ...(banknotes ? { banknotes } : {}), ...(coins ? { coins } : {}) };
}

/**
 * Every currency's coins and banknotes, for `Details.denominations`: only where its article is
 * its own, or its infobox speaks of it (as for sub-units). An infobox shared with older
 * currencies (the złoty's, with those of 1832 and 1919) speaks of the one in use whose code it gives.
 * Lists in COINS_AND_NOTES replace the infobox's. An ended currency's are in ENDED_PIECES.
 */
export function denominationsByCurrency(
	currencies: readonly Currency[],
	boxes: ReadonlyMap<string, Infobox | undefined>
): NonNullable<Details['denominations']> {
	const entries = currencies.filter((c) => !c.familyOf);
	const readers = Map.groupBy(entries, (c) => c.wiki);
	const out: NonNullable<Details['denominations']> = {};
	for (const c of entries) {
		const curated = COINS_AND_NOTES[c.id];
		if (!c.wiki && !curated) continue;
		const box = c.wiki ? boxes.get(c.wiki) : undefined;
		const inUse = c.validTo === undefined;
		const own = !!c.wiki && (readers.get(c.wiki)!.length === 1 || isInfoboxAbout(c, box));
		const ended = inUse ? undefined : ENDED_PIECES[c.id];
		const read = ended
			? withEnded(
					infoboxDenominations(box, true),
					ended,
					formatYears(c.eras?.[0]?.from ?? c.validFrom, c.validTo!)
				)
			: own
				? infoboxDenominations(box, inUse)
				: undefined;
		const found = withCommemoratives(withCurated(read, curated), COMMEMORATIVES[c.id]);
		if (!found) continue;
		// A section of the article the page already links says nothing more.
		if (found.banknoteArticle === c.wiki) delete found.banknoteArticle;
		if (found.coinArticle === c.wiki) delete found.coinArticle;
		out[c.id] = withSymbol(found, c);
	}
	return out;
}
