import { readFileSync } from 'node:fs';
import sharp from 'sharp';
import { expect, it } from 'vitest';
import type { Catalog } from '../../src/lib/domain/types.js';
import { FIRST_ICONS_PATH, firstIcons } from './first-icons.js';

it('the first page’s icons are the sprite’s (pnpm data:catalog writes both)', async () => {
	const catalog = JSON.parse(readFileSync('static/data/core/catalog.json', 'utf8')) as Catalog;
	const icons = new Map(catalog.currencies.map((c) => [c.id, c.icon]));
	const made = await firstIcons(readFileSync('src/lib/assets/icons.webp'), catalog.sprite!, (id) =>
		icons.get(id)
	);
	const pixels = (b: Buffer) => sharp(b).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
	const [now, kept] = await Promise.all([pixels(made), pixels(readFileSync(FIRST_ICONS_PATH))]);
	expect(kept.info).toEqual(now.info);
	expect(kept.data.equals(now.data)).toBe(true);
	// It comes with the page, so it stays small (docs/spec.md N1).
	expect(readFileSync(FIRST_ICONS_PATH).length).toBeLessThan(30_000);
});
