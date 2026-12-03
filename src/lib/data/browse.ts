/**
 * Filtering and sorting for the advanced search dialog (S4). Pure, so the component only renders.
 */
import type {
	CoverageSpan,
	Currency,
	CurrencyId,
	CurrencyKind,
	CurrencySummary,
	Region,
	Summary,
	Tier,
	Year
} from '#lib/domain/types.js';
import { bestTier, meetsTier } from '#lib/format/coverage.js';
import { firstYear, listName, type CurrencyIndex } from './catalog.js';

export type SortKey = 'match' | 'name' | 'code' | 'start';
export type Status = 'all' | 'current' | 'historical';

export interface BrowseFilters {
	query: string;
	/** A continent, a UN M49 subregion code ("145": Western Asia), or all. */
	region: Region | string | 'all';
	status: Status;
	kind: CurrencyKind | 'all';
	/** In use at some point in [from, to]; either end may be open. */
	from?: Year;
	to?: Year;
	/** Data at least this reliable (within the era, when one is set); 'D' = any. */
	minTier: Tier;
	/** Issued or used in this territory (ISO 3166 code). */
	issuer?: string;
	favoritesOnly: boolean;
	sort: SortKey;
}

export const DEFAULT_FILTERS: BrowseFilters = {
	query: '',
	region: 'all',
	status: 'all',
	kind: 'all',
	minTier: 'D',
	favoritesOnly: false,
	sort: 'match'
};

export function inEra(c: Currency, from?: Year, to?: Year): boolean {
	return (
		(to === undefined || (firstYear(c) ?? -Infinity) <= to) &&
		(from === undefined || (c.validTo ?? Infinity) >= from)
	);
}

/** Spans cut to [from, to]. */
function clip(spans: readonly CoverageSpan[], from = -Infinity, to = Infinity): CoverageSpan[] {
	return spans.flatMap(([a, b, t]) =>
		b < from || a > to ? [] : [[Math.max(a, from), Math.min(b, to), t] as CoverageSpan]
	);
}

/** The best tier a currency's data reaches (prices or exchange rates), within an era. */
export function bestTierIn(s: CurrencySummary | undefined, from?: Year, to?: Year) {
	if (!s) return undefined;
	return bestTier([...clip(s.prices, from, to), ...clip(s.fx, from, to)]);
}

const byName = (a: Currency, b: Currency) => listName(a).localeCompare(listName(b), 'en');
const SORTS: Record<Exclude<SortKey, 'match'>, (a: Currency, b: Currency) => number> = {
	name: byName,
	code: (a, b) => a.id.replace(/^X-/, '').localeCompare(b.id.replace(/^X-/, '')),
	start: (a, b) => (firstYear(a) ?? -Infinity) - (firstYear(b) ?? -Infinity) || byName(a, b)
};

/**
 * Currencies matching `f`. 'match' keeps the search ranking (current before historical, then
 * name, without a query). The tier filter needs `summary`; without it, nothing is filtered out.
 */
export function browse(
	index: CurrencyIndex,
	f: BrowseFilters,
	opts: { summary?: Summary; favorites?: ReadonlySet<CurrencyId> } = {}
): Currency[] {
	const test = (c: Currency) =>
		(f.region === 'all' || c.region === f.region || c.subregion?.code === f.region) &&
		(f.status === 'all' || (f.status === 'current') === (c.validTo === undefined)) &&
		(f.kind === 'all' || c.kind === f.kind) &&
		inEra(c, f.from, f.to) &&
		(!f.issuer || c.issuers.includes(f.issuer)) &&
		(!f.favoritesOnly || !!opts.favorites?.has(c.id)) &&
		(f.minTier === 'D' ||
			!opts.summary ||
			((t) => !!t && meetsTier(t, f.minTier))(
				bestTierIn(opts.summary.currencies[c.id], f.from, f.to)
			));
	const found = index.search(f.query, test);
	return f.sort === 'match' ? found : found.sort(SORTS[f.sort]);
}
