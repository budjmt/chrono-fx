import type { CurrencyId, Year } from '#lib/domain/types.js';

/** The one map, opened from the tools or a currency's details. Without a currency: all of them. */
export const currencyMap = $state<{
	open: boolean;
	id: CurrencyId | undefined;
	year?: Year;
	/** How often a currency was asked for: its area is brought into view each time. */
	asked: number;
}>({
	open: false,
	id: undefined,
	asked: 0
});
let opened = false;

/** Loads the map's script, then shows it: set by the page. */
export const mapScript = { load: async (): Promise<void> => {} };

/** Without a currency, the map is as it was left; the first time, all currencies in `year`. */
export async function showMap(id?: CurrencyId, year?: Year) {
	await mapScript.load();
	if (id || !opened) {
		currencyMap.id = id;
		currencyMap.year = year;
		if (id) currencyMap.asked++;
	}
	opened = true;
	currencyMap.open = true;
}
