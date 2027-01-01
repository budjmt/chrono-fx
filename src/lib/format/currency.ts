/**
 * How currencies are labelled next to amounts: symbol, code, and caveats about the units.
 */
import { displayCode } from '#lib/data/catalog.js';
import { formatYear } from '#lib/domain/period.js';
import type { Currency, CurrencySubunit, Year } from '#lib/domain/types.js';
import { formatMoney, type MoneyCurrency } from './number.js';
import { arithmetic, split, subunitsOf } from './subunits.js';

/**
 * A symbol short enough for a badge or an amount: up to three characters once a closing full
 * stop is dropped ($, лв, ر.ق, Kčs); `symbol` without that stop, or undefined.
 */
export function shortSymbol(symbol: string | undefined, max = 3): string | undefined {
	if (!symbol) return undefined;
	const short = symbol.replace(/[.\u200e\u200f]+$/u, '') || symbol;
	return [...new Intl.Segmenter().segment(short)].length <= max ? short : undefined;
}

/** Next to amounts a symbol may be longer than on the badge (the pataca's MOP$, the nakfa's Nakfa). */
const AMOUNT_SYMBOL_MAX = 6;

/**
 * A short symbol worth showing next to amounts ($, €, ₺, ر.ق.), as the currency writes it, or
 * undefined: the same symbol as the glyph badge shows.
 */
export function currencySymbol(c: Currency | undefined, year?: Year): string | undefined {
	return c && symbolInUse(c, year).symbol;
}

/**
 * The language a currency's symbol is marked with (`lang`), where the font has other shapes of its
 * letters for it. Only the lev of 1999–2025 (BGN): Bulgarian print of its time may have лв. with
 * the pointed л and the tall в. The levs before it keep the general shapes: books and the state
 * gazette had those up to 1996 at least (R-057).
 */
export const symbolLang = (c: { id: string } | undefined): string | undefined =>
	c?.id === 'BGN' ? 'bg' : undefined;

/**
 * The symbol written beside amounts in `year`, with its own space rule where it has one: each
 * symbol keeps its own (Dh5 before 2025, the dirham sign's ⃃ 5 after). `space` absent: the
 * currency's notation decides.
 */
function symbolInUse(c: Currency, year?: Year): { symbol?: string; space?: boolean } {
	// The one in daily use in `year` (undefined: today): the lira was YTL in 2006, TL in 2010.
	if (year !== undefined) {
		const then = c.symbolsBefore?.find((e) => year <= e.until);
		if (then) {
			const symbol =
				then.symbol && shortSymbol(then.symbol, AMOUNT_SYMBOL_MAX) ? then.symbol : undefined;
			return { symbol, ...(symbol && then.space !== undefined ? { space: then.space } : {}) };
		}
	}
	// A sign too new for common fonts (the Saudi riyal's ⃁): the app's own font draws it, from
	// the year it came into use.
	if (c.sign && (year === undefined || c.sign.since === undefined || year >= c.sign.since))
		return { symbol: c.sign.char, ...(c.sign.space !== undefined ? { space: c.sign.space } : {}) };
	const s = c.symbol;
	if (!s || s === c.iso || s === c.id) return {};
	const short = shortSymbol(s, AMOUNT_SYMBOL_MAX);
	// Beside an amount, an Arabic abbreviation's last full stop would stand alone at its far left.
	return { symbol: short && /\p{Script=Arabic}/u.test(s) ? short : short && s };
}

/**
 * How amounts are written: as the currency's home did at the time (£2 7s 6d, 250$50, Ks. 100/-),
 * or plain decimals with the sign in the reader's usual place. Digits and separators are the
 * reader's either way.
 */
export type AmountStyle = 'currency' | 'standard';

export const AMOUNT_STYLES = [
	{
		id: 'currency',
		label: 'Currency-specific',
		hint: 'As the currency was written at the time: £2 7s 6d, 250$50'
	},
	{ id: 'standard', label: 'Standard', hint: 'Plain decimals: £2.375, $250.50' }
] as const satisfies readonly { id: AmountStyle; label: string; hint: string }[];

/** How amounts from a million, and below 0.0001, are written (number-names.ts). */
export const EXTREMES = [
	{ id: 'names', label: 'Names', hint: 'With named powers of ten: 1.235 M (million), 123 Qi' },
	{
		id: 'digits',
		label: 'Digits',
		hint: 'In full, with a power of ten beyond 15 digits: 1,234,567.89, 1.23E20'
	}
] as const;

/** Whether the amount style can change how `c` is written, in some year. */
export function hasOwnStyle(c: Currency, locale?: string): boolean {
	if (c.preDecimal?.length) return true;
	const sample = (style: AmountStyle) => formatMoney(1234.5, moneyOf(c, undefined, style), locale);
	return sample('currency') !== sample('standard');
}

/** What `formatMoney` needs to write this currency's amounts. */
export function moneyOf(c: Currency, year?: Year, style: AmountStyle = 'currency'): MoneyCurrency {
	const plain = style === 'standard';
	const subunits = plain ? undefined : subunitsOf(c, year);
	const { symbol, space } = symbolInUse(c, year);
	// The shown symbol's own space rule, where it has one, over the currency's.
	const notation =
		space === undefined ? c.notation : c.notation ? { ...c.notation, space } : { space };
	return {
		symbol,
		minorUnits: c.minorUnits,
		...(notation && !plain ? { notation } : {}),
		...(subunits ? { subunits } : {})
	};
}

/**
 * Codes shown for pre-ISO currencies ("AUP", "DER", "XRD") are this app's own, not
 * ISO 4217 codes, and the UI marks them so nobody takes them for official ones.
 */
export function isIsoCode(c: Currency): boolean {
	return c.iso !== undefined && displayCode(c.id) === c.iso;
}

export const NON_ISO_NOTE = 'Not an ISO 4217 code: this converter’s own label for the currency.';

/** What a code is, where it isn't ISO 4217's: this app's own, or a digital asset's usual ticker. */
export const codeNote = (c: Currency): string | undefined =>
	isIsoCode(c)
		? undefined
		: c.asset
			? 'The asset’s usual ticker, not an ISO 4217 code.'
			: NON_ISO_NOTE;

/** "Until 1970: ", "1821–1873: ", "From 1821: " or nothing, for a period of sub-units. */
function periodLabel(p: { from?: Year; until?: Year }, sep: string): string {
	const from = p.from === undefined ? undefined : formatYear(p.from);
	const until = p.until === undefined ? undefined : formatYear(p.until);
	if (from && until) return `${from}–${until}${sep}`;
	if (until) return `Until ${until}${sep}`;
	return from ? `From ${from}${sep}` : '';
}

/** "Until 1970, £1 = 20 shillings = 240 pence", a line per period, each with its sources. */
export function subdivisionNotes(
	c: Currency
): { text: string; sources: { citation: string; url: string }[] }[] {
	return (c.preDecimal ?? []).map((p) => ({
		text: `${periodLabel(p, ', ')}${p.subdivision}.`,
		sources: [{ citation: p.citation, url: p.url }, ...(p.also ?? [])]
	}));
}

/**
 * What a currency is divided into, a line each: "100 cents (¢)", and for one with other units
 * before it was decimal "Until 1970: 20 shillings (s), each of 12 pence (d), written £2 7s 6d".
 */
export function dividedInto(
	c: Currency,
	units: readonly CurrencySubunit[] = [],
	locale?: string
): string[] {
	const number = new Intl.NumberFormat(locale);
	const named = (n: number, u: { name: string; plural?: string; symbol?: string }) =>
		`${number.format(n)}\u00a0${u.plural ?? u.name}${u.symbol ? ` (${u.symbol})` : ''}`;
	const lines: string[] = [];
	const periods = c.preDecimal ?? [];
	for (const p of periods) {
		const each = p.units.map((u) => named(u.per, { ...u, symbol: u.sign })).join(', each of ');
		const example = formatMoney(
			2.375,
			moneyOf(c, p.until ?? p.from ?? c.validTo),
			locale
		).replaceAll(' ', '\u00a0');
		lines.push(`${periodLabel(p, ': ')}${each}, written ${example}`);
	}
	const p = periods.at(-1);
	// Units the infobox dates as ending by then ("to 1855") are the pre-decimal ones above.
	const ended = (u: CurrencySubunit) => {
		const end = /(?:^to |–)(\d+)$/u.exec(u.years ?? '')?.[1];
		return p?.until !== undefined && end !== undefined && Number(end) <= p.until + 1;
	};
	// One unit under several names (a centime is also a Rappen) is one line.
	const same = Map.groupBy(
		units.filter((u) => !ended(u)),
		(u) => `${u.per} ${u.years ?? ''} ${u.use ?? ''}`
	);
	for (const group of same.values()) {
		const { years, use, per } = group[0]!;
		const note =
			(years === `from ${p?.until === undefined ? '' : p.until + 1}` ? undefined : years) ??
			(use === 'past' ? 'no longer used' : use === 'never' ? 'only on paper' : undefined);
		const names = group.map((u, i) =>
			i ? named(per, u).replace(/^\S+?\u00a0/u, '') : named(per, u)
		);
		const since = p?.until === undefined ? '' : `Since ${p.until + 1}: `;
		lines.push(since + names.join(' or ') + (note ? `, ${note}` : ''));
	}
	return lines;
}

/**
 * How an amount of `c` in `year` breaks down into its sub-units, and what they add up to in
 * decimals, with the source; undefined when it had none. `drawn`: the sign in it that the app draws.
 */
export function subunitNote(
	c: Currency,
	year: Year | undefined,
	value: number | undefined,
	locale?: string
): { text: string; citation: string; url: string; drawn?: string } | undefined {
	const s = subunitsOf(c, year);
	const p = c.preDecimal?.find((x) => x === s);
	if (!s || !p) return undefined;
	const source = {
		citation: p.citation,
		url: p.url,
		...(c.drawn && c.symbol ? { drawn: c.symbol } : {})
	};
	const units = `${year === undefined ? 'Then' : `In ${formatYear(year)}`} ${p.subdivision}`;
	const x = value === undefined ? undefined : split(value, s);
	if (!x || x.value === x.whole) return { text: `${units}.`, ...source };
	const written = formatMoney(x.value, moneyOf(c, year), locale);
	const decimal = new Intl.NumberFormat(locale, { maximumFractionDigits: 6 }).format(value!);
	const equals = Math.abs(value! - x.value) > 1e-5 ? '≈' : '=';
	return {
		text: `${units}: ${written} = ${arithmetic(x, s, locale)} ${equals} ${decimal} ${s.main}.`,
		...source
	};
}
