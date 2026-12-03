/**
 * How currencies are labelled next to amounts: symbol, code, and caveats about the units.
 */
import { displayCode } from '#lib/data/catalog.js';
import type { Currency, Year } from '#lib/domain/types.js';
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

/** Next to amounts a symbol may be a character longer than on the badge (the pataca's MOP$). */
const AMOUNT_SYMBOL_MAX = 4;

/**
 * A short symbol worth showing next to amounts ($, €, ₺, ر.ق.), as the currency writes it, or
 * undefined: the same symbol as the glyph badge shows.
 */
export function currencySymbol(c: Currency | undefined, year?: Year): string | undefined {
	if (!c) return undefined;
	// The one in daily use in `year` (undefined: today): the lira was YTL in 2006, TL in 2010.
	if (year !== undefined) {
		const then = c.symbolsBefore?.find((e) => year <= e.until);
		if (then)
			return then.symbol && shortSymbol(then.symbol, AMOUNT_SYMBOL_MAX) ? then.symbol : undefined;
	}
	// A sign too new for common fonts (the Saudi riyal's ⃁): the app's own font draws it, from
	// the year it came into use.
	if (c.sign && (year === undefined || c.sign.since === undefined || year >= c.sign.since))
		return c.sign.char;
	const s = c.symbol;
	if (!s || s === c.iso || s === c.id) return undefined;
	return shortSymbol(s, AMOUNT_SYMBOL_MAX) ? s : undefined;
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

/** Whether the amount style can change how `c` is written, in some year. */
export function hasOwnStyle(c: Currency, locale?: string): boolean {
	if (c.preDecimal) return true;
	const sample = (style: AmountStyle) => formatMoney(1234.5, moneyOf(c, undefined, style), locale);
	return sample('currency') !== sample('standard');
}

/** What `formatMoney` needs to write this currency's amounts. */
export function moneyOf(c: Currency, year?: Year, style: AmountStyle = 'currency'): MoneyCurrency {
	const plain = style === 'standard';
	const subunits = plain ? undefined : subunitsOf(c, year);
	return {
		symbol: currencySymbol(c, year),
		minorUnits: c.minorUnits,
		...(c.notation && !plain ? { notation: c.notation } : {}),
		...(subunits ? { subunits } : {})
	};
}

/**
 * Codes shown for pre-ISO currencies ("AUP", "RM", "FRF-1795") are this app's own, not
 * ISO 4217 codes, and the UI marks them so nobody takes them for official ones.
 */
export function isIsoCode(c: Currency): boolean {
	return c.iso !== undefined && displayCode(c.id) === c.iso;
}

export const NON_ISO_NOTE = 'Not an ISO 4217 code: this converter’s own label for the currency.';

/** "Until 1970, £1 = 20 shillings = 240 pence", with its source. */
export function subdivisionNote(
	c: Currency
): { text: string; citation: string; url: string } | undefined {
	const p = c.preDecimal;
	if (!p) return undefined;
	const when = p.until === undefined ? '' : `Until ${p.until}, `;
	return { text: `${when}${p.subdivision}.`, citation: p.citation, url: p.url };
}

/**
 * How an amount of `c` in `year` breaks down into its sub-units, and what they add up to in
 * decimals, with the source; undefined when it had none.
 */
export function subunitNote(
	c: Currency,
	year: Year | undefined,
	value: number | undefined,
	locale?: string
): { text: string; citation: string; url: string } | undefined {
	const s = subunitsOf(c, year);
	const p = c.preDecimal;
	if (!s || !p) return undefined;
	const source = { citation: p.citation, url: p.url };
	const units = `${year === undefined ? 'Then' : `In ${year}`} ${p.subdivision}`;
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
