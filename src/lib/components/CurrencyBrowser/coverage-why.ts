import { createContext } from 'svelte';
import type { CoverageSeries } from '#lib/data/coverage-series.js';
import type { Currency, Tier, Year } from '#lib/domain/types.js';
import type { TierRange } from '#lib/format/why.js';

/**
 * Why a stretch of a coverage line has its tier: set by the page, which has the history and the
 * conversion code, for the flyouts on the lines of the cards and the details.
 */
export interface CoverageWhy {
	/**
	 * The years from `from` to `to` that `series` gives at `tier`, grouped by the inputs that set
	 * it; undefined until the history is in.
	 */
	explain: (
		c: Currency,
		series: CoverageSeries,
		from: Year,
		to: Year,
		tier: Tier
	) => TierRange[] | undefined;
	/** A flyout opened: load the history, if it isn't already. */
	want: () => void;
}

const [get, set] = createContext<CoverageWhy>();
export const setCoverageWhy = set;

/** Undefined where nothing sets it: the flyouts then say only what each tier means. */
export function coverageWhy(): CoverageWhy | undefined {
	try {
		return get();
	} catch {
		return undefined;
	}
}
