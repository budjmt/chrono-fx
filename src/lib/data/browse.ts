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
import { LOWEST_TIER } from '#lib/domain/reliability.js';
import { bestTier, meetsTier } from '#lib/format/coverage.js';
import { displayCode, firstYear, listName, type CurrencyIndex } from './catalog.js';

export type SortKey =
	'match' | 'name' | 'code' | 'start' | 'end' | 'countries' | 'region' | 'country';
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
	/** Data at least this reliable (within the era, when one is set); the lowest tier, E, = any. */
	minTier: Tier;
	/** Issued or used in this territory (ISO 3166 code). */
	issuer?: string;
	favoritesOnly: boolean;
	sort: SortKey;
	/** Reversed (not for 'match'). */
	desc: boolean;
}

export const DEFAULT_FILTERS: BrowseFilters = {
	query: '',
	region: 'all',
	status: 'all',
	kind: 'all',
	minTier: LOWEST_TIER,
	favoritesOnly: false,
	sort: 'match',
	desc: false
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
/** What each order sorts by; undefined (an unknown year) goes last either way. */
type Keyed = (c: Currency, names: SortNames) => string | number | undefined;
const SORTS: Record<Exclude<SortKey, 'match' | 'name'>, Keyed> = {
	code: (c) => displayCode(c.id),
	start: (c) => firstYear(c),
	// Still in use: later than any end.
	end: (c) => c.validTo ?? Infinity,
	countries: (c) => c.issuers.length,
	region: (c, n) => `${n.region(c.region)} ${c.subregion?.name ?? ''}`,
	country: (c, n) => {
		const t = mainIssuer(c);
		return t && n.territory(t);
	}
};

/** The issuer a currency is named after (US of USD), else the first listed. */
const mainIssuer = (c: Currency) => c.issuers.find((t) => t === c.id.slice(0, 2)) ?? c.issuers[0];

export interface SortNames {
	region: (r: Region) => string;
	territory: (code: string) => string;
}

export interface BrowseOptions {
	summary?: Summary;
	favorites?: ReadonlySet<CurrencyId>;
	/** First in 'match' order without a query, as in the picker: favourites, recent, common. */
	first?: readonly CurrencyId[];
	names?: SortNames;
}

/**
 * Currencies matching `f`. 'match' is the picker's order: the search ranking, or without a
 * query `first`, then current before historical, by name. The tier filter needs `summary`; without it, nothing is filtered out.
 */
export function browse(
	index: CurrencyIndex,
	f: BrowseFilters,
	opts: BrowseOptions = {}
): Currency[] {
	const test = (c: Currency) =>
		(f.region === 'all' || c.region === f.region || c.subregion?.code === f.region) &&
		(f.status === 'all' || (f.status === 'current') === (c.validTo === undefined)) &&
		(f.kind === 'all' || c.kind === f.kind) &&
		inEra(c, f.from, f.to) &&
		(!f.issuer || c.issuers.includes(f.issuer)) &&
		(!f.favoritesOnly || !!opts.favorites?.has(c.id)) &&
		(f.minTier === LOWEST_TIER ||
			!opts.summary ||
			((t) => !!t && meetsTier(t, f.minTier))(
				bestTierIn(opts.summary.currencies[c.id], f.from, f.to)
			));
	const found = index.search(f.query, test);
	if (f.sort === 'match') {
		if (f.query.trim() || !opts.first?.length) return found;
		const rank = new Map([...new Set(opts.first)].map((id, i) => [id, i]));
		// A stable sort: the rest keep their order.
		return found.sort((a, b) => (rank.get(a.id) ?? Infinity) - (rank.get(b.id) ?? Infinity) || 0);
	}
	const dir = f.desc ? -1 : 1;
	if (f.sort === 'name') return found.sort((a, b) => dir * byName(a, b));
	const names = opts.names ?? { region: (r) => r, territory: (t) => t };
	const key = SORTS[f.sort];
	return found
		.map((c) => ({ c, k: key(c, names) }))
		.sort((a, b) => {
			if (a.k === undefined || b.k === undefined)
				return Number(a.k === undefined) - Number(b.k === undefined) || byName(a.c, b.c);
			const order =
				typeof a.k === 'string'
					? a.k.localeCompare(String(b.k), 'en')
					: a.k < Number(b.k)
						? -1
						: Number(a.k > Number(b.k));
			return dir * order || byName(a.c, b.c);
		})
		.map((x) => x.c);
}
