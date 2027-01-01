import { readFileSync } from 'node:fs';
import { ASSET_SOURCE } from '#lib/data/assets.js';
import { attributions, pictureLicences } from '#lib/data/attributions.js';
import { glossaryParts } from '#lib/components/primitives/glossary.svelte.js';
import { FAWAZAHMED0, FRANKFURTER, RATE_SUDAN } from '#lib/data/rates/providers.js';
import { territoryName } from '#lib/format/coverage.js';
import type { AssetMapData } from '#lib/domain/asset-map.js';
import type { MapData } from '#lib/domain/map.js';
import type { Household } from '#lib/domain/household.js';
import type { Catalog, Details, History, Monthly, RateSnapshot } from '#lib/domain/types.js';
import type { PageServerLoad } from './$types';

// Text alone, made when the site is built: it needs no script, and works offline once stored.
export const prerender = true;
export const csr = false;

const read = <T>(path: string) => JSON.parse(readFileSync(`static/data/${path}`, 'utf8')) as T;

/** The digital assets' map's sources by country, each once (R-176). */
function assetMapSources(data: AssetMapData, names: Record<string, string> | undefined) {
	const all = [...data.rules, ...data.seizures, ...data.named];
	return [...Map.groupBy(all, (r) => r.place)]
		.map(([code, rows]) => ({
			place: data.unions[code]?.name ?? territoryName(code, names),
			sources: [...new Map(rows.map((r) => [r.source + r.url, r])).values()].map(
				({ source, url, tier }) => ({ source, url, tier })
			)
		}))
		.sort((a, b) => a.place.localeCompare(b.place, 'en'));
}

export const load: PageServerLoad = async () => {
	await glossaryParts.load();
	const catalog = read<Catalog>('core/catalog.json');
	const history = read<History>('core/history.json');
	const monthly = read<Monthly>('core/monthly.json');
	const details = read<Details>('core/details.json');
	const household = read<Household>('core/household.json');
	const map = read<MapData>('map/use.json');
	const assetMap = read<AssetMapData>('packs/asset-map.json');
	const rates = read<RateSnapshot>('rates/latest.json');
	return {
		groups: attributions({
			catalog,
			rates,
			live: [FRANKFURTER, FAWAZAHMED0, RATE_SUDAN, ASSET_SOURCE, household.source, ...map.sources],
			history,
			monthly
		}),
		names: Object.fromEntries(catalog.currencies.map((c) => [c.id, c.name])),
		pictures: pictureLicences(catalog.imageCredits ?? []),
		assetMap: assetMapSources(assetMap, catalog.territoryNames),
		articles: { license: details.license, retrieved: details.retrieved },
		datasets: [
			{ name: 'Currency catalog', date: catalog.generatedAt, version: catalog.version },
			{ name: 'Historical data', date: history.generatedAt, version: history.version },
			{ name: 'Monthly and daily data', date: monthly.generatedAt, version: monthly.version },
			{
				name: 'Household purchasing power',
				date: household.generatedAt,
				version: household.version
			},
			{ name: 'Map', date: map.generatedAt, version: map.version },
			{ name: 'Map of digital assets', date: assetMap.generatedAt, version: assetMap.version },
			{ name: 'Articles and notes', date: details.generatedAt, version: details.version }
		]
	};
};
