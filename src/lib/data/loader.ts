import { asset } from '$app/paths';
import type { Catalog, History, RateSnapshot } from '#lib/domain/types.js';

type Fetch = typeof fetch;

export const CATALOG_PATH = 'data/core/catalog.json' as const;
export const RATES_PATH = 'data/rates/latest.json' as const;
export const HISTORY_PATH = 'data/core/history.json' as const;

type DataPath = typeof CATALOG_PATH | typeof RATES_PATH | typeof HISTORY_PATH;

/**
 * The single-file build (`--mode file`) can't fetch its own files over file://, so its data is
 * bundled. Vite replaces `import.meta.env.MODE` statically, so other builds drop this branch.
 */
export const BUNDLED_DATA = import.meta.env.MODE === 'file';

async function getJson<T>(fetch: Fetch, path: DataPath, query = ''): Promise<T> {
	const res = await fetch(asset(path) + query);
	if (!res.ok) throw new Error(`Failed to load ${path}: HTTP ${res.status}`);
	return (await res.json()) as T;
}

export async function loadCatalog(fetch: Fetch): Promise<Catalog> {
	if (BUNDLED_DATA) {
		return (await import('../../../static/data/core/catalog.json')).default as Catalog;
	}
	return getJson<Catalog>(fetch, CATALOG_PATH);
}

/** The build-time fallback snapshot. Live rates come from `rates/live.ts`. */
export async function loadRates(fetch: Fetch): Promise<RateSnapshot> {
	if (BUNDLED_DATA) {
		return (await import('../../../static/data/rates/latest.json')).default as RateSnapshot;
	}
	return getJson<RateSnapshot>(fetch, RATES_PATH);
}

/**
 * Historical FX, price indices and lineage (README §5.3). Loaded on demand, the first time a
 * year is pinned or a historical currency is chosen, so it stays out of the initial page.
 */
export async function loadHistory(fetch: Fetch): Promise<History> {
	if (BUNDLED_DATA) {
		return (await import('../../../static/data/core/history.json')).default as unknown as History;
	}
	return getJson<History>(fetch, HISTORY_PATH, `?v=${__HISTORY_VERSION__}`);
}
