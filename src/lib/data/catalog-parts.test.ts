import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import type { Catalog } from '#lib/domain/types.js';
import { catalogCore, catalogPictures } from './catalog-parts.server.js';
import { DIGITAL_ASSETS } from './assets.js';
import { joinGalleries, loadCatalog, loadPictures } from './loader.js';

const whole = JSON.parse(readFileSync('static/data/core/catalog.json', 'utf8')) as Catalog;
/** As the page has it, each currency with its earlier codes' pictures too. */
const joined = structuredClone(whole);
joinGalleries(joined.currencies);
const sent = (pictures: object) => async () => Response.json(pictures);

describe('the catalog in two parts', () => {
	it('is the whole catalog again once the pictures are in', async () => {
		const catalog = catalogCore();
		expect(catalog.imageCredits).toBeUndefined();
		expect(catalog.currencies.some((c) => c.images ?? c.symbolCite ?? c.symbolNote)).toBe(false);
		await loadPictures(sent(catalogPictures()), catalog);
		expect(catalog).toEqual(joined);
	});

	it('puts the digital assets’ pictures on their own entries', async () => {
		const catalog = await loadCatalog(sent(catalogCore()) as typeof fetch);
		const btc = DIGITAL_ASSETS.find((c) => c.id === 'BTC')!;
		expect(btc.icon).toEqual(whole.assets!.BTC!.icon);
		await loadPictures(sent(catalogPictures()), catalog);
		expect(btc.images).toEqual(whole.assets!.BTC!.images);
		expect(catalog).toEqual(joined);
	});

	it('refuses the pictures of another catalog', async () => {
		const catalog = catalogCore();
		const other = { ...catalogPictures(), version: 'another' };
		await expect(loadPictures(sent(other), catalog)).rejects.toThrow('another version');
		expect(catalog.imageCredits).toBeUndefined();
	});
});

describe('the pictures of a currency with several codes over time', () => {
	const of = (id: string) => joined.currencies.find((c) => c.id === id)!;

	it('include every earlier code’s, the latest code’s first', () => {
		const files = of('X-MDR').gallery!.map((i) => i.credit);
		const own = (id: string) => of(id).images!.map((i) => i.credit);
		expect(files).toEqual([...own('X-MDR'), ...own('X-MDK')]);
	});

	it('leave none out, and show none twice', () => {
		const entries = joined.currencies.filter((c) => c.eras);
		expect(entries.length).toBeGreaterThan(30);
		for (const c of entries) {
			const files = c.gallery!.map((i) => i.credit ?? i.fallback ?? i.flag);
			expect(new Set(files).size, c.id).toBe(files.length);
			for (const e of c.eras!)
				for (const i of of(e.id).images ?? [])
					expect(files, `${e.id}: ${i.alt}`).toContain(i.credit ?? i.fallback ?? i.flag);
		}
	});

	it('leave a currency with one code as it was', () => {
		expect(of('CHF').gallery).toBeUndefined();
	});
});
