/** Which of the currencies in one place stands for it, where the map has room for one. */
import type { Currency, Year } from './types.js';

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

/** Older years have one colour to a place, the currency most its own: the rest are named. */
export const PLAIN_TO: Year = 1885;

/**
 * Contested places whose currencies were each used in a part of them. It is known what was used
 * there, and by whom: they aren't shown like a place where only the wider borders are known.
 */
export const DIVIDED: ReadonlySet<string> = new Set([
	'r:UA-09',
	'r:UA-14',
	'r:UA-23',
	'r:UA-65',
	'r:X-OSSETIA-S',
	't:EH'
]);

/**
 * The currencies a place is coloured by, the most telling first. `approximate`: used somewhere
 * within it, and where isn't known, so it has one colour, hatched.
 */
export function shownIn<T extends User>(
	ref: string,
	users: readonly T[],
	year: Year,
	places: (currency: T['currency']) => number
): { shown: T[]; approximate: boolean } {
	const list = leading(users, places);
	const divided = DIVIDED.has(ref) && list.length > 1;
	const approximate = !divided && list.every((u) => u.approximate);
	return { shown: list.slice(0, approximate || year <= PLAIN_TO ? 1 : 3), approximate };
}
