import type { Currency } from '#lib/domain/types.js';
import { isIcon, picturesOf } from '#lib/components/CurrencyBrowser/pictures.svelte.js';

/** The one lightbox, for any currency's pictures: opened from its icon, wherever that is. */
export const lightbox = $state<{ currency: Currency | undefined; index: number; open: boolean }>({
	currency: undefined,
	index: 0,
	open: false
});

/** Shows the currency's pictures large, from the `index`th; by default, its icon. */
export function showPictures(currency: Currency, index?: number) {
	lightbox.currency = currency;
	lightbox.index =
		index ??
		Math.max(
			0,
			picturesOf(currency).findIndex((p) => isIcon(currency, p))
		);
	lightbox.open = true;
}
