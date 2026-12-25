import type { CurrencyId, Year } from '#lib/domain/types.js';

/** The one map, opened from the tools or a currency's details. Without a currency: all of them. */
export const currencyMap = $state<{ open: boolean; id: CurrencyId | undefined; year?: Year }>({
	open: false,
	id: undefined
});

/** Loads the map's script, then shows it: set by the page. */
export const mapScript = { load: async (): Promise<void> => {} };

export async function showMap(id?: CurrencyId, year?: Year) {
	await mapScript.load();
	currencyMap.id = id;
	currencyMap.year = year;
	currencyMap.open = true;
}
