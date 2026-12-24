import { createContext } from 'svelte';
import type { CurrencyId } from '#lib/domain/types.js';
import type { CurrencyNames } from '#lib/format/currency-links.js';

/**
 * What a currency named anywhere on the page opens: its details. Set by the page, and again by
 * the browse dialog, whose links change what it shows.
 */
export interface CurrencyLinks {
	/** Undefined until its script is in (N1): names are plain text until then. */
	readonly names: CurrencyNames | undefined;
	/** "Ghanaian Cedi", for the tooltip over a code. */
	nameOf: (id: CurrencyId) => string;
	open: (id: CurrencyId) => void;
}

const [get, set] = createContext<CurrencyLinks>();
export const setCurrencyLinks = set;

/** Undefined where nothing sets it (a component on its own in a test): names stay plain text. */
export function currencyLinks(): CurrencyLinks | undefined {
	try {
		return get();
	} catch {
		return undefined;
	}
}
