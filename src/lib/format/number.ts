import type { Notation } from '#lib/domain/types.js';
import { abbreviationOf, explainName, nameNumber, splitNamed } from './number-names.js';
import { formatSubunits, type SubunitSystem } from './subunits.js';
/**
 * Locale-aware amount formatting and parsing (U3).
 */

interface Separators {
	group: string;
	decimal: string;
}

const separatorCache = new Map<string, Separators>();

export function separators(locale: string | undefined): Separators {
	const key = locale ?? '';
	let s = separatorCache.get(key);
	if (!s) {
		const parts = new Intl.NumberFormat(locale).formatToParts(12345.6);
		s = {
			group: parts.find((p) => p.type === 'group')?.value ?? ',',
			decimal: parts.find((p) => p.type === 'decimal')?.value ?? '.'
		};
		separatorCache.set(key, s);
	}
	return s;
}

/** Below this, or at or above LARGE, amounts switch to significant figures (never "0.00"). */
const TINY = 1e-6;
/** Below this an input would be a row of zeros too, so it also takes an exponent. */
const MINUTE = 1e-12;
/** From a million, and below a ten-thousandth, amounts take names when those are wanted. */
const NAMED_FROM = 1e6;
const NAMED_BELOW = 1e-4;
/** Beyond 2^53 the trailing digits of a double are noise, so cap at 15 significant figures. */
const LARGE = 1e15;

/** Below this, rounding to whole units would change an amount noticeably (3.25 to 3). */
const WHOLE_FROM = 100;

/**
 * Number of fraction digits to show: the currency's minor units, but enough
 * to keep ~4 significant figures for small values (e.g. 0.002 KWD).
 *
 * A currency without minor units today often had them once, when a unit was worth more (a dollar
 * was 3.25 Lebanese pounds in 1955): its small amounts keep two digits, unless they are whole.
 */
export function fractionDigits(value: number, minorUnits: number): number {
	const abs = Math.abs(value);
	if (minorUnits === 0 && abs >= 1 && abs < WHOLE_FROM)
		return Number.isInteger(Number(abs.toFixed(2))) ? 0 : 2;
	if (abs === 0 || abs >= 1) return minorUnits;
	const magnitude = Math.floor(Math.log10(abs)); // e.g. 0.002 → -3
	return Math.max(minorUnits, -magnitude + 3);
}

export interface FormatOptions {
	/**
	 * Use scientific notation for small values too ("4.95E-11"), for display text. Amount inputs
	 * keep plain digits for those a person could type, and an exponent beyond (`readAmount` takes both).
	 */
	scientific?: boolean;
	/**
	 * Name powers of ten, from a million and below 0.0001: "1.235 M", and "123 Qi" for "1.23E20"
	 * (number-names.ts).
	 */
	names?: boolean;
}

/** Figures shown where an amount needs an exponent or a name. */
const SHORT = 4;

/** "123 Qi"; undefined where there are no names for it. */
function namedAmount(value: number, digits: number, locale?: string): string | undefined {
	const n = nameNumber(value, digits);
	if (!n) return undefined;
	const number = new Intl.NumberFormat(locale, { maximumSignificantDigits: digits }).format(
		n.coefficient
	);
	const text = `${number}\u00a0${abbreviationOf(n)}`;
	return localeDirection(locale) === 'rtl' ? `\u2066${text}\u2069` : text;
}

/** Whether a result this large or small can be shown with a name ("1.235 M", "0.05 Kth"). */
export function takesName(value: number): boolean {
	const abs = Math.abs(value);
	return Number.isFinite(value) && abs !== 0 && (abs < NAMED_BELOW || abs >= NAMED_FROM);
}

/**
 * What the names in an amount shown stand for, and the amount in full where the name's few
 * figures leave some out; undefined if it is shown without any.
 */
export function nameNote(value: number, minorUnits = 2, locale?: string): string | undefined {
	const n = takesName(value) ? nameNumber(value, SHORT) : undefined;
	if (!n) return undefined;
	const cut = !n.fraction && Math.abs(value) < LARGE && Number(value.toPrecision(SHORT)) !== value;
	return explainName(n) + (cut ? `; in full, ${formatAmount(value, minorUnits, locale)}` : '');
}

/** Whether a result this large or small is shown with an exponent, without names. */
function needsExponent(value: number): boolean {
	const abs = Math.abs(value);
	return Number.isFinite(value) && abs !== 0 && (abs < TINY || abs >= LARGE);
}

export function formatAmount(
	value: number,
	minorUnits: number,
	locale?: string,
	opts: FormatOptions = {}
): string {
	if (!Number.isFinite(value)) return '';
	const abs = Math.abs(value);
	if (opts.names && takesName(value)) {
		const named = namedAmount(value, opts.scientific ? SHORT : 6, locale);
		if (named) return named;
	}
	if (needsExponent(value)) {
		const exponent = opts.scientific || abs < MINUTE || abs >= LARGE;
		return new Intl.NumberFormat(locale, {
			maximumSignificantDigits: exponent && !opts.scientific ? 6 : SHORT,
			...(exponent ? { notation: 'scientific' } : {})
		}).format(value);
	}
	const digits = fractionDigits(value, minorUnits);
	return new Intl.NumberFormat(locale, {
		minimumFractionDigits: Math.abs(value) < 1 ? Math.min(minorUnits, digits) : digits,
		maximumFractionDigits: digits
	}).format(value);
}

/** The minimal currency facts needed to format money. */
export interface MoneyCurrency {
	/** Symbol to show, if any; without one the number is shown alone. */
	symbol?: string;
	minorUnits: number;
	/** How the currency's home writes it; what's absent is the reader's locale's way. */
	notation?: Notation;
	/** Written in these rather than decimals ("£2 7s 6d"). */
	subunits?: SubunitSystem;
	/** Large and small amounts with names (FormatOptions). */
	names?: boolean;
}

/** The side the symbol is seen on: as the currency's home has it, else as `locale` does. */
export function symbolSide(notation: Notation | undefined, locale?: string): 'left' | 'right' {
	const before = (notation?.position ?? signPosition(locale).position) === 'before';
	const ltr = !!notation?.position || localeDirection(locale) === 'ltr';
	return before === ltr ? 'left' : 'right';
}

const patternCache = new Map<string, { position: 'before' | 'after'; space: boolean }>();

/** Where `locale` puts a currency sign: "€100" (en) vs "100 €" (de). */
export function signPosition(locale: string | undefined): {
	position: 'before' | 'after';
	space: boolean;
} {
	const key = locale ?? '';
	let p = patternCache.get(key);
	if (!p) {
		const parts = new Intl.NumberFormat(locale, {
			style: 'currency',
			currency: 'EUR',
			currencyDisplay: 'narrowSymbol'
		}).formatToParts(1);
		const c = parts.findIndex((x) => x.type === 'currency');
		const n = parts.findIndex((x) => x.type === 'integer');
		const between = c < n ? parts.slice(c + 1, n) : parts.slice(n + 1, c);
		p = {
			position: c < n ? 'before' : 'after',
			space: between.some((x) => x.type === 'literal' && /\s/u.test(x.value))
		};
		patternCache.set(key, p);
	}
	return p;
}

/**
 * Money for display ("$1,234.50", "1.234,50 €", "4.95E-11 $"): the number the way `locale` writes
 * it, the symbol where the currency's home puts it, or `locale` if it has none. Uses scientific notation for extreme values.
 */
export function formatMoney(value: number, c: MoneyCurrency, locale?: string): string {
	const m = moneyParts(value, c, locale);
	const s =
		m.fraction !== undefined
			? `${m.lead ? `${m.lead}\u00a0` : ''}${m.number}${m.symbol}${m.fraction}`
			: (m.before ? `${m.symbol}${m.gap}${m.number}` : `${m.number}${m.gap}${m.symbol}`) +
				(m.suffix ?? '');
	// Left to right within a right-to-left reader's text (U+2066…U+2069).
	return m.symbol && m.dir !== localeDirection(locale) ? `\u2066${s}\u2069` : s;
}

/** Money's parts, to style the symbol apart from the number: as `formatMoney` joins them. */
export interface MoneyParts {
	number: string;
	/** Empty when the currency has no short symbol. */
	symbol: string;
	gap: string;
	before: boolean;
	/** The cents, when the symbol stands in the decimal separator's place (Notation.decimal). */
	fraction?: string;
	/** Before such an amount (Notation.lead). */
	lead?: string;
	/** After a whole amount (Notation.wholeSuffix). */
	suffix?: string;
	/**
	 * The direction to lay the parts out in: left to right when written the currency's own way, so
	 * its symbol is on the same side for every reader; else the locale's.
	 */
	dir: 'ltr' | 'rtl';
}

export function moneyParts(value: number, c: MoneyCurrency, locale?: string): MoneyParts {
	const named = !!c.names && takesName(value);
	const old = !named && c.subunits && formatSubunits(value, c.subunits, locale);
	if (old) {
		const symbol = old.hasMain ? (c.symbol ?? '') : '';
		const ownWay = c.notation?.position === 'before';
		return {
			number: old.text,
			symbol,
			// The home's own space before the figure (₻ 5), or the one a letter needs.
			gap: symbol && ((ownWay && c.notation!.space) || /\p{L}\.?$/u.test(symbol)) ? '\u00a0' : '',
			before: true,
			dir: 'ltr'
		};
	}
	const number = formatAmount(value, c.minorUnits, locale, {
		scientific: true,
		names: c.names
	});
	if (!number || !c.symbol)
		return { number, symbol: '', gap: '', before: true, dir: localeDirection(locale) };
	const n = c.notation;
	// A sign in the decimal separator's place: whole units, the sign, then the cents ("250$50"),
	// or the thousands, the sign, then the units, for réis ("60$500", Notation.decimalScale).
	if (n?.decimal && !named && Number.isFinite(value) && Math.abs(value) < 1e15) {
		// Réis: whole ones, so many thousands with as many digits after the sign as the scale has.
		const scale = n.decimalScale;
		const digits = scale ? Math.round(Math.log10(scale)) : c.minorUnits;
		const parts = new Intl.NumberFormat(locale, {
			minimumFractionDigits: digits,
			maximumFractionDigits: digits
		}).formatToParts(scale ? Math.round(value) / scale : value);
		const join = (keep: (type: string) => boolean) =>
			parts
				.filter((p) => keep(p.type))
				.map((p) => p.value)
				.join('');
		return {
			number: join((t) => t !== 'decimal' && t !== 'fraction'),
			symbol: n.decimal,
			gap: '',
			before: false,
			fraction: join((t) => t === 'fraction'),
			...(n.lead ? { lead: n.lead } : {}),
			dir: 'ltr'
		};
	}
	const written = n?.plural && Math.abs(value) !== 1 ? n.plural : c.symbol;
	// The home's convention (sv-SE: "100 kr"), else the reader's locale's.
	const { position, space } = n?.position ? { ...n, position: n.position } : signPosition(locale);
	const before = position === 'before';
	// A letter-like symbol beside the digits needs a space even where signs have none ("Rs 5",
	// "руб. 100", but "£14.04"), as in ICU's currency spacing.
	const letters = before ? /\p{L}\.?$/u.test(written) : /^\p{L}/u.test(written);
	const gap = space || (letters && n?.space !== false) ? '\u00a0' : '';
	const suffix =
		n?.wholeSuffix && !named && Number.isInteger(value) ? { suffix: n.wholeSuffix } : {};
	// A symbol in a right-to-left script (؋, د.إ) beside the digits draws them into its run, so
	// "؋100" would show as "100؋". Isolated (U+2068…U+2069), it stays where the locale puts it.
	const symbol = RTL.test(written) ? `\u2068${written}\u2069` : written;
	const dir = n?.position ? 'ltr' : localeDirection(locale);
	return { number, symbol, gap, before, ...suffix, dir };
}

/**
 * The writing direction of `locale` ("rtl" for Arabic, Hebrew, Persian…), for amounts formatted
 * in it. Set explicitly: left to `dir="auto"`, an amount starting with a right-to-left symbol
 * ("؋100.00") would be laid out right to left and read "100.00؋".
 */
export function localeDirection(locale: string | undefined): 'ltr' | 'rtl' {
	try {
		const l = new Intl.Locale(locale ?? navigatorLocale());
		const info =
			(l as { getTextInfo?: () => { direction?: string } }).getTextInfo?.() ??
			(l as { textInfo?: { direction?: string } }).textInfo;
		if (info?.direction) return info.direction === 'rtl' ? 'rtl' : 'ltr';
		return /^(ar|arc|ckb|dv|fa|he|iw|ks|ps|sd|syr|ug|ur|yi)$/.test(l.language) ? 'rtl' : 'ltr';
	} catch {
		return 'ltr';
	}
}

const navigatorLocale = () =>
	typeof navigator === 'undefined' ? 'en' : (navigator.language ?? 'en');

/**
 * Characters of right-to-left scripts: Hebrew, Arabic, Syriac, Thaana, N'Ko and their forms, and the
 * ancient ones, such as Kharosthi, that Unicode keeps at U+10800–U+10FFF.
 */
const RTL = /[\u0590-\u08ff\ufb1d-\ufdff\ufe70-\ufeff\u{10800}-\u{10fff}]/u;

/** A signed percentage in the locale's style: "+27.3%", "−4,1 %". */
export function formatPercentChange(fraction: number, locale?: string): string {
	return new Intl.NumberFormat(locale, {
		style: 'percent',
		signDisplay: 'exceptZero',
		maximumFractionDigits: 1
	}).format(fraction);
}

// ── Parsing ───────────────────────────────────────────────────────────────────

const ND = /\p{Nd}/u;
const isDigitCodePoint = (cp: number) => cp >= 0 && ND.test(String.fromCodePoint(cp));

/**
 * Any Unicode decimal digit (Arabic-Indic ١, Persian ۱, Devanagari १, full-width １…) to ASCII.
 * Unicode allocates decimal digits in contiguous runs of ten starting at zero, so a digit's
 * value is its offset from the start of its run, modulo 10.
 */
export function foldDigits(s: string): string {
	return s.replace(/\p{Nd}/gu, (ch) => {
		const cp = ch.codePointAt(0)!;
		if (cp <= 0x39) return ch;
		let start = cp;
		while (isDigitCodePoint(start - 1)) start--;
		return String((cp - start) % 10);
	});
}

/** Bidi controls that RTL locales put around numbers; never meaningful in an amount. */
const BIDI = new RegExp('[\\u200e\\u200f\\u061c\\u202a-\\u202e\\u2066-\\u2069]', 'g');
const SPACES = new RegExp('[\\s\\u00a0\\u202f\\u2007\\u2009]+', 'g');
const MINUS = new RegExp('^[-\\u2212\\u2012\\u2013\\ufe63\\uff0d]');
const ARABIC_DECIMAL = '٫'; // ٫
const ARABIC_GROUP = '٬'; // ٬

/** A digit run grouped in threes (1,234,567) or the Indian lakh style (12,34,567). */
function validGrouping(groups: string[]): boolean {
	const [first, ...rest] = groups;
	if (!first || !/^[1-9]\d{0,2}$/.test(first) || !rest.length) return false;
	if (rest.every((g) => /^\d{3}$/.test(g))) return true;
	const last = rest.at(-1)!;
	return (
		/^\d{3}$/.test(last) && first.length <= 2 && rest.slice(0, -1).every((g) => /^\d{2}$/.test(g))
	);
}

/** Read `s` with exactly one decimal character and a set of allowed group characters. */
function interpret(s: string, decimal: string, groupChars: string): number {
	const decimals = [...s].filter((ch) => ch === decimal).length;
	if (decimals > 1) return NaN;
	const [int = '', frac = ''] = decimals
		? [s.slice(0, s.indexOf(decimal)), s.slice(s.indexOf(decimal) + 1)]
		: [s];
	if (!/^\d*$/.test(frac) || (!int && !frac)) return NaN;
	if (int && !/^\d+$/.test(int)) {
		const seps = new Set([...int].filter((ch) => !/\d/.test(ch)));
		if (seps.size !== 1) return NaN;
		const sep = [...seps][0]!;
		if (!groupChars.includes(sep) || !validGrouping(int.split(sep))) return NaN;
	}
	return Number(`${int.replace(/\D/g, '') || '0'}.${frac || '0'}`);
}

const exponentCache = new Map<string, string>();
/** What `locale` writes between the digits and the power of ten: "E", "×10^", "أس". */
function exponentSeparator(locale: string | undefined): string {
	const key = locale ?? '';
	let s = exponentCache.get(key);
	if (s === undefined) {
		s =
			new Intl.NumberFormat(locale, { notation: 'scientific' })
				.formatToParts(1e20)
				.find((p) => p.type === 'exponentSeparator')?.value ?? 'E';
		exponentCache.set(key, s);
	}
	return s;
}

function exponentOf(
	input: string,
	locale: string | undefined
): { mantissa: string; power: number } | undefined {
	const clean = (x: string) => foldDigits(x).replace(BIDI, '').trim();
	const s = clean(input)
		.replace(clean(exponentSeparator(locale)), 'e')
		.replace(/\s*[×x*·]\s*10\s*\^?\s*/i, 'e');
	const m = /^(.*\d)\s*[eE]\s*(\S?)(\d{1,3})$/.exec(s);
	if (!m || !(m[2] === '' || m[2] === '+' || /\d/.test(m[2]!) || MINUS.test(m[2]!)))
		return undefined;
	const digits = /\d/.test(m[2]!) ? m[2]! + m[3]! : m[3]!;
	return { mantissa: m[1]!, power: Number(digits) * (MINUS.test(m[2]!) ? -1 : 1) };
}

export interface ParsedAmount {
	/** NaN when the input isn't a valid non-negative amount. */
	value: number;
	/**
	 * The decimal separator was read against the locale's convention ("1.5" typed with a German
	 * locale, "1,5" with an English one). The UI says how it read the amount.
	 */
	guessed: boolean;
}

/**
 * Parse an amount typed in `locale`. Accepts any script's digits, the locale's separators and
 * the common alternatives (spaces, apostrophes, Arabic ٫/٬), but only in valid positions:
 * groups of three or lakh-style 2-2-3. When the input doesn't read in the locale's convention
 * but does with "." and "," swapped, that reading is used and flagged as guessed. Negative
 * amounts are rejected.
 */
export function readAmount(input: string, locale?: string): ParsedAmount {
	const invalid = { value: NaN, guessed: false };
	// "4e29", "4.6×10^30": the amounts of hyperinflations (July 1946 in pengő).
	// "1.5 QaQa", "3 million": the same, named.
	const e = exponentOf(input, locale) ?? splitNamed(foldDigits(input).replace(BIDI, '').trim());
	if (e) {
		const m = readAmount(e.mantissa, locale);
		const [digits, power = '0'] = String(m.value).split('e');
		const value = Number(`${digits}e${Number(power) + e.power}`);
		return Number.isFinite(value) ? { ...m, value } : invalid;
	}
	let s = foldDigits(input).replace(BIDI, '').trim();
	if (MINUS.test(s)) return invalid;
	s = s.replace(/^\+/, '').replace(SPACES, ' ');
	if (!s || !/^[\d.,' ’٫٬]+$/.test(s)) return invalid;
	s = s.replaceAll(ARABIC_DECIMAL, '\u0000').replaceAll(ARABIC_GROUP, ' ');

	const { group, decimal } = separators(locale);
	const dec = decimal === ARABIC_DECIMAL ? '\u0000' : decimal;
	// Locales with ٫ also see ASCII "." typed as the decimal point.
	const primaryDecimal = s.includes('\u0000') || dec === '\u0000' ? '\u0000' : dec;
	const other = dec === '.' ? ',' : '.';
	const groups = ` '’${group === ARABIC_GROUP ? ' ' : group}${primaryDecimal === '\u0000' ? ',' : other}`;

	const primary = interpret(s, primaryDecimal, groups.replace(primaryDecimal, ''));
	if (!Number.isNaN(primary)) return { value: primary, guessed: false };

	// The other convention: "." ↔ ",".
	const altDecimal = primaryDecimal === '.' ? ',' : '.';
	const alt = interpret(s, altDecimal, ` '’${altDecimal === '.' ? ',' : '.'}`);
	return Number.isNaN(alt) ? invalid : { value: alt, guessed: true };
}

/** `readAmount(...).value`: NaN for empty or invalid input. */
export function parseAmount(input: string, locale?: string): number {
	return readAmount(input, locale).value;
}

/**
 * Canonical text for an amount in a URL: plain digits with "." as the decimal point, no
 * grouping, so a link reads the same in every locale.
 */
export function canonicalAmount(value: number): string {
	if (!Number.isFinite(value)) return '';
	// Shortest round-trip digits, never an exponent (String(1e-7) would give "1e-7").
	return value.toLocaleString('en-US', { useGrouping: false, maximumSignificantDigits: 21 });
}

/** Parse a canonical URL amount ("1234.5"); NaN otherwise. */
export function parseCanonicalAmount(s: string): number {
	return /^\d+(\.\d+)?$/.test(s) ? Number(s) : NaN;
}

/** Text for an amount input: the locale's separators, full precision, no forced decimals. */
export function editableAmount(value: number, locale?: string, names = false): string {
	if (!Number.isFinite(value)) return '';
	const abs = Math.abs(value);
	const long = abs !== 0 && (abs >= LARGE || abs < MINUTE);
	const named = names && takesName(value) ? namedAmount(value, 15, locale) : undefined;
	if (named) return named;
	return new Intl.NumberFormat(locale, {
		maximumSignificantDigits: long ? 15 : 21,
		...(long ? { notation: 'scientific' } : {})
	}).format(value);
}
