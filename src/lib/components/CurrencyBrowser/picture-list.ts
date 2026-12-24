/**
 * A currency's pictures (I4), without where they come from (pictures.svelte.ts, which lists every
 * flag file): all that the page itself needs.
 */
import type { Currency, CurrencyImage } from '#lib/domain/types.js';

/** Whether the picture is the currency's icon, of which the sprite holds a small copy. */
export const isIcon = (c: Currency, i: CurrencyImage | undefined): boolean =>
	!!c.icon &&
	!!i &&
	i.kind === c.icon.kind &&
	(i.credit !== undefined ? i.credit === c.icon.credit : i.flag === c.icon.flag);

/** Every picture of the currency, newest first (the build sorts them). */
export const picturesOf = (c: Currency): CurrencyImage[] =>
	c.images ??
	(c.icon
		? [{ kind: c.icon.kind, alt: c.icon.alt, credit: c.icon.credit, flag: c.icon.flag }]
		: []);
