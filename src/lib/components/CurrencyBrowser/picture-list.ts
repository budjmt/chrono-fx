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

/** The picture's other side as a picture itself, if it has one. */
export const otherSide = (i: CurrencyImage | undefined): CurrencyImage | undefined =>
	i?.other && { kind: i.kind, alt: i.other.alt ?? 'The other side', credit: i.other.credit };

/** The picture's caption, with what its other side shows. */
export const captionOf = (i: CurrencyImage): string =>
	i.other?.alt ? `${i.alt.replace(/\.$/, '')}. ${i.other.alt}` : i.alt;

/**
 * Every picture of the currency, newest first (the build sorts them), its earlier codes' included:
 * the lei of 1867 to 2006 with today's.
 */
export const picturesOf = (c: Currency): CurrencyImage[] =>
	c.gallery ??
	c.images ??
	(c.icon
		? [{ kind: c.icon.kind, alt: c.icon.alt, credit: c.icon.credit, flag: c.icon.flag }]
		: []);
