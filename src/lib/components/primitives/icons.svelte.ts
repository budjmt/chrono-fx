/**
 * The icon sprite (scripts/data/icons.ts): one image holding every coin, note and flag, so the
 * page loads one small file instead of a request per icon. Its layout comes from the catalog.
 * Until the sprite has decoded, each icon shows its dominant colour, then fades to the picture.
 */
import spriteUrl from '#lib/assets/icons.webp';
import type { Catalog } from '#lib/domain/types.js';

export const SPRITE_URL: string = spriteUrl;

export const sprite = $state({
	columns: 16,
	rows: 1,
	cell: [80, 60] as [number, number],
	gutter: 0,
	ready: false
});

/**
 * CSS background size and position that show sprite cell `cell` filling its element: the sheet
 * scaled so one cell is the element's size, offset past the cells before it and their gutters.
 */
export function cellBackground(cell: number): { size: string; position: string } {
	const [W, H] = sprite.cell;
	const g = sprite.gutter;
	const [pw, ph] = [W + 2 * g, H + 2 * g];
	const [sheetW, sheetH] = [sprite.columns * pw, sprite.rows * ph];
	const col = cell % sprite.columns;
	const row = Math.floor(cell / sprite.columns);
	// A percentage position p puts the sheet at p × (element − sheet), all in element units.
	const at = (offset: number, sheet: number, size: number) =>
		sheet === size ? 0 : (offset / (sheet - size)) * 100;
	return {
		size: `${(sheetW / W) * 100}% ${(sheetH / H) * 100}%`,
		position: `${at(col * pw + g, sheetW, W)}% ${at(row * ph + g, sheetH, H)}%`
	};
}

let started = false;

/** Take the sprite's layout from the catalog and start loading it (browser only). */
export function useSprite(layout: Catalog['sprite']): void {
	if (layout) {
		sprite.columns = layout.columns;
		sprite.rows = Math.ceil(layout.count / layout.columns);
		sprite.cell = layout.cell;
		sprite.gutter = layout.gutter ?? 0;
	}
	if (started || typeof Image === 'undefined') return;
	started = true;
	const img = new Image();
	img.src = SPRITE_URL;
	img
		.decode()
		.then(() => (sprite.ready = true))
		.catch(() => {
			// Missing (e.g. a copied single-file build without it): colours stay as placeholders.
		});
}
