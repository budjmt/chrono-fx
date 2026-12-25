import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import type { Catalog } from '#lib/domain/types.js';
import { catalogCore, catalogPictures } from './catalog-parts.server.js';
import { loadPictures } from './loader.js';

const whole = JSON.parse(readFileSync('static/data/core/catalog.json', 'utf8')) as Catalog;
const sent = (pictures: object) => async () => Response.json(pictures);

describe('the catalog in two parts', () => {
	it('is the whole catalog again once the pictures are in', async () => {
		const catalog = catalogCore();
		expect(catalog.imageCredits).toBeUndefined();
		expect(catalog.currencies.some((c) => c.images ?? c.symbolCite ?? c.symbolNote)).toBe(false);
		await loadPictures(sent(catalogPictures()), catalog);
		expect(catalog).toEqual(whole);
	});

	it('refuses the pictures of another catalog', async () => {
		const catalog = catalogCore();
		const other = { ...catalogPictures(), version: 'another' };
		await expect(loadPictures(sent(other), catalog)).rejects.toThrow('another version');
		expect(catalog.imageCredits).toBeUndefined();
	});
});
