/**
 * The catalog in two parts (docs/spec.md N1): what the page needs from the start, and what only the
 * dialogs show: the lists of pictures with their credits, half of it, and the documents behind the signs. Split when the site is
 * built, so the pipeline and its checks keep one catalog.
 */
import { readFileSync } from 'node:fs';
import type { Catalog, CatalogPictures, Currency, SignSources } from '#lib/domain/types.js';

const catalog = () => JSON.parse(readFileSync('static/data/core/catalog.json', 'utf8')) as Catalog;

export function catalogCore(): Catalog {
	const core = catalog();
	delete core.imageCredits;
	for (const c of core.currencies) {
		delete c.images;
		delete c.symbolCite;
		delete c.symbolAlso;
		delete c.symbolNote;
	}
	for (const a of Object.values(core.assets ?? {})) delete a.images;
	return core;
}

const signSources = ({ symbolCite, symbolAlso, symbolNote }: Currency): SignSources => ({
	...(symbolCite ? { symbolCite } : {}),
	...(symbolAlso ? { symbolAlso } : {}),
	...(symbolNote ? { symbolNote } : {})
});

export function catalogPictures(): CatalogPictures {
	const { version, currencies, imageCredits = [], assets = {} } = catalog();
	const pictured = [
		...currencies,
		...Object.entries(assets).map(([id, { images }]) => ({ id, images }))
	];
	return {
		version,
		images: Object.fromEntries(pictured.flatMap((c) => (c.images ? [[c.id, c.images]] : []))),
		imageCredits,
		signs: Object.fromEntries(
			currencies.flatMap((c) => {
				const s = signSources(c);
				return Object.keys(s).length ? [[c.id, s]] : [];
			})
		)
	};
}
