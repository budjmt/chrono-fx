/**
 * How currencies are labelled next to amounts: symbol, code, and caveats about the units.
 */
import { displayCode } from '#lib/data/catalog.js';
import type { Currency, Year } from '#lib/domain/types.js';
import type { MoneyCurrency } from './number.js';

/** A short symbol worth showing next to amounts ($, €, ₺), or undefined. */
export function currencySymbol(c: Currency | undefined): string | undefined {
	const s = c?.symbol;
	if (!s || s === c.iso || s === c.id) return undefined;
	return [...new Intl.Segmenter().segment(s)].length <= 3 ? s : undefined;
}

/** What `formatMoney` needs to place this currency's symbol. */
export function moneyOf(c: Currency): MoneyCurrency {
	return { iso: c.iso, symbol: currencySymbol(c), minorUnits: c.minorUnits };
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
