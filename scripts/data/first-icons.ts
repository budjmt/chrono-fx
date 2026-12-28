/**
 * The icons of the currencies the first page lists (COMMON), in a small sheet of their own
 * (src/lib/assets/first-icons.webp): the sprite holds every currency's, and is too large to come
 * with the page (docs/spec.md N1). Cut from the sprite, so the two always agree.
 */
import { resolve } from 'node:path';
import sharp from 'sharp';
import { COMMON } from '../../src/lib/data/catalog.js';
import { firstCells } from '../../src/lib/data/first-icons.js';
import type { Catalog, CurrencyIcon, CurrencyId } from '../../src/lib/domain/types.js';

export const FIRST_ICONS_PATH = resolve(
	import.meta.dirname,
	'../../src/lib/assets/first-icons.webp'
);

/** The sheet, one row in the order of `firstCells`. Lossless: the same pixels as the sprite's. */
export async function firstIcons(
	image: Buffer,
	layout: NonNullable<Catalog['sprite']>,
	iconOf: (id: CurrencyId) => CurrencyIcon | undefined
): Promise<Buffer> {
	const gutter = layout.gutter ?? 0;
	const [width, height] = [layout.cell[0] + 2 * gutter, layout.cell[1] + 2 * gutter];
	const cells = firstCells(COMMON, iconOf);
	const composite = await Promise.all(
		cells.map(async (cell, i) => ({
			input: await sharp(image)
				.extract({
					left: (cell % layout.columns) * width,
					top: Math.floor(cell / layout.columns) * height,
					width,
					height
				})
				.png()
				.toBuffer(),
			left: i * width,
			top: 0
		}))
	);
	return sharp({
		create: {
			width: width * cells.length,
			height,
			channels: 4,
			background: { r: 0, g: 0, b: 0, alpha: 0 }
		}
	})
		.composite(composite)
		.webp({ lossless: true, effort: 6 })
		.toBuffer();
}
