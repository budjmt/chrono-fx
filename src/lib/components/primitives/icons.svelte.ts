/**
 * The icon sprite (scripts/data/icons.ts): one image holding every coin, note and flag, instead of a
 * request per icon. Its layout comes from the catalog. It is 2.5 MB, so it loads after the page: when
 * an icon needs it (`loadSprite`), or once the browser is idle. The most common currencies' icons
 * come with the page, in a small sheet of their own (docs/spec.md N1). Until its image has decoded,
 * each icon shows its dominant colour, then fades to the picture.
 */
import firstUrl from '#lib/assets/first-icons.webp';
import spriteUrl from '#lib/assets/icons.webp';
import { firstCells } from '#lib/data/first-icons.js';
import { spriteInFile } from '#lib/data/in-file.js';
import { COMMON, type CurrencyIndex } from '#lib/data/catalog.js';
import type { Catalog } from '#lib/domain/types.js';

export const FIRST_ICONS_URL: string = firstUrl;

export const sprite = $state({
	columns: 16,
	rows: 1,
	cell: [80, 60] as [number, number],
	gutter: 0,
	ready: false,
	/** The cells the small sheet repeats, in its order. */
	first: [] as number[],
	firstReady: false
});

/**
 * CSS background size and position that show cell `cell` of a sheet (the sprite, unless said)
 * filling its element: the sheet scaled so one cell is the element's size, offset past the cells
 * before it and their gutters.
 */
export function cellBackground(
	cell: number,
	{ columns, rows }: { columns: number; rows: number } = sprite
): { size: string; position: string } {
	const [W, H] = sprite.cell;
	const g = sprite.gutter;
	const [pw, ph] = [W + 2 * g, H + 2 * g];
	const [sheetW, sheetH] = [columns * pw, rows * ph];
	const col = cell % columns;
	const row = Math.floor(cell / columns);
	// A percentage position p puts the sheet at p × (element − sheet), all in element units.
	const at = (offset: number, sheet: number, size: number) =>
		sheet === size ? 0 : (offset / (sheet - size)) * 100;
	return {
		size: `${(sheetW / W) * 100}% ${(sheetH / H) * 100}%`,
		position: `${at(col * pw + g, sheetW, W)}% ${at(row * ph + g, sheetH, H)}%`
	};
}

/** An icon's own sheet, and its place there. */
export function iconArt(cell: number) {
	const at = sprite.first.indexOf(cell);
	return at < 0
		? { first: false, ready: sprite.ready, ...cellBackground(cell) }
		: {
				first: true,
				ready: sprite.firstReady,
				...cellBackground(at, { columns: sprite.first.length, rows: 1 })
			};
}

/** Missing (e.g. a copied single-file build without it): colours stay as placeholders. */
async function decoded(url: string, then: () => void): Promise<void> {
	try {
		const img = new Image();
		img.src = url;
		await img.decode();
		then();
	} catch {
		// As above.
	}
}

/**
 * The sprite as the background of every icon outside the small sheet: in one rule, so the browser
 * reads the URL once. In the single-file build it is the whole image inline, 4 MB; set on each icon,
 * or in a custom property each icon substitutes, it was read again for every icon styled. The rule is
 * added here, not in app.css, where that build would have the image a second time.
 */
function paintSprite(url: string): void {
	const style = document.createElement('style');
	style.textContent = `.sprite-art.ready:not(.first)::after,.sprite-cell{background-image:url("${url}")}`;
	document.head.append(style);
	sprite.ready = true;
}

let after: () => Promise<void> = async () => {};
let loading: Promise<void> | undefined;

/** Load the sprite, once what the page is for is shown (browser only). */
export async function loadSprite(): Promise<void> {
	if (typeof Image === 'undefined') return;
	loading ??= after().then(async () => {
		const url = import.meta.env.MODE === 'file' ? await spriteInFile() : spriteUrl;
		await decoded(url, () => paintSprite(url));
	});
	await loading;
}

/** Once the sprite is in, if an icon on the page has asked for it. */
export const spriteSettled = async (): Promise<void> => loading;

/**
 * Take the sprite's layout from the catalog, and start on the small sheet. `shown` says when the
 * sprite itself may load.
 */
export function useSprite(
	layout: Catalog['sprite'],
	index: CurrencyIndex,
	shown: () => Promise<void>
): void {
	after = shown;
	if (layout) {
		sprite.columns = layout.columns;
		sprite.rows = Math.ceil(layout.count / layout.columns);
		sprite.cell = layout.cell;
		sprite.gutter = layout.gutter ?? 0;
		sprite.first = firstCells(COMMON, (id) => index.get(id)?.icon);
	}
	if (typeof Image !== 'undefined') void decoded(firstUrl, () => (sprite.firstReady = true));
}
