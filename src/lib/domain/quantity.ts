/**
 * Comparing amounts by the price of one product (R-149): what a quantity of bread cost then, and
 * what the same quantity cost later. Prices of one product in one place, so it says nothing of
 * prices in general, and never goes through an exchange rate.
 */
import type { CurrencyId, History, QuantityMeasure, QuantityPrices, Year } from './types.js';

export const QUANTITY_MEASURES: readonly QuantityMeasure[] = ['bread', 'rice', 'electricity'];

export const isQuantity = (method: string): method is QuantityMeasure =>
	(QUANTITY_MEASURES as readonly string[]).includes(method);

/** The product's prices, where both sides are the money it is priced in. */
export const quantityPrices = (
	history: History,
	measure: QuantityMeasure,
	from: CurrencyId,
	to: CurrencyId
): QuantityPrices | undefined =>
	history.quantities?.find((q) => q.measure === measure && q.currency === from && from === to);

/** A complete year's average price; undefined where there is none. */
export const priceIn = (q: QuantityPrices, year: Year): number | undefined =>
	q.values[year - q.start] ?? undefined;

/** Whether there is a comparison to offer: a series that ended serves only the years it covers. */
export const servesYears = (q: QuantityPrices, years: (Year | undefined)[]): boolean =>
	!!q.current || years.some((y) => y !== undefined && y >= q.start && y <= lastPriced(q));

/** The last year with a price. */
export const lastPriced = (q: QuantityPrices): Year =>
	q.start + q.values.findLastIndex((v) => v !== null);
