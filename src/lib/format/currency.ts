/**
 * How currencies are labelled next to amounts: symbol, code, and caveats about the units.
 */
import { displayCode } from '#lib/data/catalog.js';
import type { Currency, Year } from '#lib/domain/types.js';
import type { MoneyCurrency } from './number.js';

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

/** What `formatMoney` needs to place this currency's symbol. */
export function moneyOf(c: Currency, year?: Year): MoneyCurrency {
	return {
		symbol: currencySymbol(c, year),
		minorUnits: c.minorUnits,
		...(c.notation ? { notation: c.notation } : {})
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

/**
 * A note when `c` in `year` was a pounds-shillings-pence currency, whose amounts this app shows
 * in decimal pounds, with its source. `year` undefined means today.
 */
export function preDecimalNote(
	c: Currency,
	year: Year | undefined
): { text: string; citation: string; url: string } | undefined {
	const p = c.preDecimal;
	if (!p) return undefined;
	const y = year ?? (c.validTo === undefined ? Infinity : c.validTo);
	if (y > (p.until ?? Infinity)) return undefined;
	return {
		text: `${c.name} amounts are shown in decimal pounds. At the time ${p.subdivision}${
			p.subdivision.endsWith('240 pence') ? ', so £12.50 was written £12 10s 0d' : ''
		}.`,
		citation: p.citation,
		url: p.url
	};
}
