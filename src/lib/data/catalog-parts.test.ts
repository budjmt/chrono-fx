import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import type { Catalog } from '#lib/domain/types.js';
import { catalogCore, catalogPictures } from './catalog-parts.server.js';
import { DIGITAL_ASSETS } from './assets.js';
import { loadCatalog, loadPictures } from './loader.js';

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

	it('puts the digital assets’ pictures on their own entries', async () => {
		const catalog = await loadCatalog(sent(catalogCore()) as typeof fetch);
		const btc = DIGITAL_ASSETS.find((c) => c.id === 'BTC')!;
		expect(btc.icon).toEqual(whole.assets!.BTC!.icon);
		await loadPictures(sent(catalogPictures()), catalog);
		expect(btc.images).toEqual(whole.assets!.BTC!.images);
		expect(catalog).toEqual(whole);
	});

	it('refuses the pictures of another catalog', async () => {
		const catalog = catalogCore();
		const other = { ...catalogPictures(), version: 'another' };
		await expect(loadPictures(sent(other), catalog)).rejects.toThrow('another version');
		expect(catalog.imageCredits).toBeUndefined();
	});
});
