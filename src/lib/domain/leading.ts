/** Which of the currencies in one place stands for it, where the map has room for one. */
import type { Currency } from './types.js';

export interface User {
	currency: Pick<Currency, 'id' | 'validFrom'>;
	/** Used only somewhere within the place's borders. */
	approximate: boolean;
}

/**
 * The most telling first: used all over it rather than somewhere in it, then the one with the fewest
 * places (New York's own pound rather than an empire's), then the older. It hangs on nothing that changes from
 * one year to the next without cause, or a place's colour would.
 */
export const leading = <T extends User>(
	users: readonly T[],
	places: (currency: T['currency']) => number
): T[] =>
	users.toSorted(
		(a, b) =>
			+a.approximate - +b.approximate ||
			places(a.currency) - places(b.currency) ||
			(a.currency.validFrom ?? -Infinity) - (b.currency.validFrom ?? -Infinity) ||
			a.currency.id.localeCompare(b.currency.id, 'en')
	);
