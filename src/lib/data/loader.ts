import { asset, resolve } from '$app/paths';
import type { BorderFile } from '#lib/components/CurrencyMap/borders.js';
import type { AssetMapData } from '#lib/domain/asset-map.js';
import type { AssetPack } from '#lib/domain/assets.js';
import type { Household, HouseholdKit } from '#lib/domain/household.js';
import type { MapData } from '#lib/domain/map.js';
import type { PlacesData } from '#lib/domain/place-timeline.js';
import type {
	Catalog,
	CatalogPictures,
	Currency,
	Details,
	History,
	ImageCredit,
	Monthly,
	RateSnapshot,
	Summary
} from '#lib/domain/types.js';

import { DIGITAL_ASSETS } from './assets.js';
import { dataInFile } from './in-file.js';
import { OUTDATED_STATUS, OutdatedError } from '#lib/offline/outdated.js';
import { update } from '#lib/offline/update.svelte.js';

type Fetch = typeof fetch;

export const RATES_PATH = 'data/rates/latest.json' as const;
export const HISTORY_PATH = 'data/core/history.json' as const;
export const MONTHLY_PATH = 'data/core/monthly.json' as const;
export const SUMMARY_PATH = 'data/core/summary.json' as const;
export const DETAILS_PATH = 'data/core/details.json' as const;
export const ASSETS_PATH = 'data/packs/digital-assets.json' as const;
export const ASSET_MAP_PATH = 'data/packs/asset-map.json' as const;
export const HOUSEHOLD_PATH = 'data/core/household.json' as const;
export const MAP_PATH = 'data/map/use.json' as const;
export const PLACES_PATH = 'data/map/places.json' as const;
/** The map's borders, by the first year of each era (docs/spec.md §4.6). */
const BORDERS = {
	'before-500': 'data/map/before-500.json',
	'500': 'data/map/500.json',
	'1500': 'data/map/1500.json',
	'1800': 'data/map/1800.json',
	'1886': 'data/map/1886.json',
	today: 'data/map/today.json'
} as const;

type DataPath =
	| typeof RATES_PATH
	| typeof HISTORY_PATH
	| typeof MONTHLY_PATH
	| typeof SUMMARY_PATH
	| typeof DETAILS_PATH
	| typeof ASSETS_PATH
	| typeof ASSET_MAP_PATH
	| typeof HOUSEHOLD_PATH
	| typeof MAP_PATH
	| typeof PLACES_PATH
	| (typeof BORDERS)[keyof typeof BORDERS];

/** `?v=<content hash>` for a lazily loaded file, from the data manifest (vite.config.ts). */
const versioned = (path: DataPath) => `?v=${__DATA_VERSIONS__[path.replace(/^data\//, '')]}`;

/**
 * The single-file build (`--mode file`) can't fetch its own files over file://, so the page has its
 * data inside (in-file.ts); what is prerendered reads it from disk. Vite replaces
 * `import.meta.env.MODE` and `SSR` statically, so other builds drop these branches.
 */
export const BUNDLED_DATA = import.meta.env.MODE === 'file';

async function getJson<T>(fetch: Fetch, path: DataPath, query = ''): Promise<T> {
	if (BUNDLED_DATA) return dataInFile<T>(path);
	const res = await fetch(asset(path) + query);
	const outdated = () => {
		update.outdated = true;
		return new OutdatedError(path);
	};
	if (res.status === OUTDATED_STATUS) throw outdated();
	if (!res.ok) throw new Error(`Failed to load ${path}: HTTP ${res.status}`);
	const data = (await res.json()) as T;
	// The site was updated since this page was loaded: its code may not suit the newer data (U7).
	// (The service worker checks too, but a first visit has none yet.)
	if (import.meta.env.PROD && query && query !== `?v=${(data as { version?: string }).version}`)
		throw outdated();
	return data;
}

export async function loadCatalog(fetch: Fetch): Promise<Catalog> {
	if (BUNDLED_DATA) {
		return withAssetIcons(
			import.meta.env.SSR
				? ((await import('../../../static/data/core/catalog.json')).default as unknown as Catalog)
				: await dataInFile<Catalog>('data/core/catalog.json')
		);
	}
	// Without its pictures, which `loadPictures` fetches.
	const res = await fetch(resolve('/catalog/core.json'));
	if (!res.ok) throw new Error(`Failed to load the catalog: HTTP ${res.status}`);
	return withAssetIcons((await res.json()) as Catalog);
}

/** Puts the digital assets' icons, whose places in the sprite the catalog gives, on their entries. */
function withAssetIcons(catalog: Catalog): Catalog {
	for (const c of DIGITAL_ASSETS) Object.assign(c, catalog.assets?.[c.id]);
	return catalog;
}

/**
 * Gives each currency with several codes over time (`eras`) the pictures of all of them, since the
 * earlier codes have no page of their own (the user, 2027-01-02). The codes follow one another and
 * each one's pictures are newest first, so the latest code's come first, then those of the one
 * before. A flag that two codes share is shown once.
 */
export function joinGalleries(currencies: readonly Currency[]): void {
	const byId = new Map(currencies.map((c) => [c.id, c]));
	for (const c of currencies) {
		if (!c.eras || c.gallery) continue;
		const seen = new Set<string | number>();
		c.gallery = c.eras
			.toReversed()
			.flatMap((e) => byId.get(e.id)?.images ?? [])
			.filter((i) => {
				const file = i.credit ?? i.fallback ?? i.flag;
				if (file === undefined) return true;
				if (seen.has(file)) return false;
				seen.add(file);
				return true;
			});
	}
}

/**
 * The currencies' pictures and their credits, and the sources of their signs, put into `catalog`, which the page has without them
 * (the single-file build has them already). Returns the credits.
 */
export async function loadPictures(fetch: Fetch, catalog: Catalog): Promise<ImageCredit[]> {
	const { ASSET_SIGNS } = await import('./asset-signs.js');
	for (const c of DIGITAL_ASSETS) Object.assign(c, ASSET_SIGNS[c.id]);
	if (BUNDLED_DATA || catalog.imageCredits) {
		joinGalleries(catalog.currencies);
		return catalog.imageCredits ?? [];
	}
	const res = await fetch(resolve('/catalog/pictures.json'));
	if (!res.ok) throw new Error(`Failed to load the pictures: HTTP ${res.status}`);
	const pictures = (await res.json()) as CatalogPictures;
	if (pictures.version !== catalog.version) {
		update.outdated = true;
		throw new OutdatedError('catalog/pictures.json');
	}
	for (const c of catalog.currencies) {
		if (pictures.images[c.id]) c.images = pictures.images[c.id];
		Object.assign(c, pictures.signs[c.id]);
	}
	for (const c of DIGITAL_ASSETS) {
		const images = pictures.images[c.id];
		if (!images) continue;
		c.images = images;
		Object.assign(catalog.assets?.[c.id] ?? {}, { images });
	}
	joinGalleries(catalog.currencies);
	catalog.imageCredits = pictures.imageCredits;
	return pictures.imageCredits;
}

/** The build-time fallback snapshot. Live rates come from `rates/live.ts`. */
export async function loadRates(fetch: Fetch): Promise<RateSnapshot> {
	if (BUNDLED_DATA && import.meta.env.SSR) {
		return (await import('../../../static/data/rates/latest.json')).default as RateSnapshot;
	}
	return getJson<RateSnapshot>(fetch, RATES_PATH);
}

/**
 * Historical FX, price indices and lineage (docs/spec.md §5.3). Loaded on demand, the first time a
 * year is pinned or a historical currency is chosen, so it stays out of the initial page.
 */
export async function loadHistory(fetch: Fetch): Promise<History> {
	return getJson<History>(fetch, HISTORY_PATH, versioned(HISTORY_PATH));
}

/** Monthly prices and exchange rates for periods of high inflation (docs/m6-spec.md). */
export async function loadMonthly(fetch: Fetch): Promise<Monthly> {
	return getJson<Monthly>(fetch, MONTHLY_PATH, versioned(MONTHLY_PATH));
}

/** Household purchasing-power factors, with the code that reads them, once that is chosen (R-063). */
export async function loadHousehold(fetch: Fetch): Promise<HouseholdKit> {
	const [data, { kitOf }] = await Promise.all([
		getJson<Household>(fetch, HOUSEHOLD_PATH, versioned(HOUSEHOLD_PATH)),
		import('#lib/domain/household.js')
	]);
	return kitOf(data);
}

/** Per-currency coverage and lineage for the browse dialog (scripts/data/build-summary.ts). */
export async function loadSummary(fetch: Fetch): Promise<Summary> {
	return getJson<Summary>(fetch, SUMMARY_PATH, versioned(SUMMARY_PATH));
}

/** Wikipedia lead sections for the detail view (scripts/data/build-details.ts). */
export async function loadDetails(fetch: Fetch): Promise<Details> {
	return getJson<Details>(fetch, DETAILS_PATH, versioned(DETAILS_PATH));
}

/** Daily closes of digital assets, once one is chosen (scripts/data/build-assets.ts; CC BY-NC 4.0). */
export async function loadAssets(fetch: Fetch): Promise<AssetPack> {
	return getJson<AssetPack>(fetch, ASSETS_PATH, versioned(ASSETS_PATH));
}

/** Where digital assets were allowed, and seizures (scripts/data/build-asset-map.ts). */
export async function loadAssetMap(fetch: Fetch): Promise<AssetMapData> {
	return getJson<AssetMapData>(fetch, ASSET_MAP_PATH, versioned(ASSET_MAP_PATH));
}

/** One of the map's files. */
const getMapFile = <T>(fetch: Fetch, path: DataPath) => getJson<T>(fetch, path, versioned(path));

/** Where each currency was used, and when. */
export const loadMap = (fetch: Fetch) => getMapFile<MapData>(fetch, MAP_PATH);

/** The rows of the map's timeline. */
export const loadPlaces = (fetch: Fetch) => getMapFile<PlacesData>(fetch, PLACES_PATH);

/** One of the map's border files, by the name `MapData.borders` gives it. */
export const loadBorders = (fetch: Fetch, file: string) =>
	getMapFile<BorderFile>(fetch, BORDERS[file as keyof typeof BORDERS]);
