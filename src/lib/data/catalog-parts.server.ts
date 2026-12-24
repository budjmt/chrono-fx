/**
 * The catalog in two parts (docs/spec.md N1): what the page needs from the start, and the lists of
 * pictures with their credits, half of it, which only the dialogs show. Split when the site is
 * built, so the pipeline and its checks keep one catalog.
 */
import { readFileSync } from 'node:fs';
import type { Catalog, CatalogPictures } from '#lib/domain/types.js';

const catalog = () => JSON.parse(readFileSync('static/data/core/catalog.json', 'utf8')) as Catalog;

export function catalogCore(): Catalog {
	const core = catalog();
	delete core.imageCredits;
	for (const c of core.currencies) delete c.images;
	return core;
}

export function catalogPictures(): CatalogPictures {
	const { version, currencies, imageCredits = [] } = catalog();
	return {
		version,
		images: Object.fromEntries(currencies.flatMap((c) => (c.images ? [[c.id, c.images]] : []))),
		imageCredits
	};
}
