/**
 * Year-slider helpers (U2). Per-year tiers come from ConverterState.tiersByYear, which runs
 * the actual conversion for each year.
 */
import type { Year } from './types.js';

/** First and last years with any coverage, for bounding the slider. */
export function coveredRange(
	tiers: readonly (string | null)[],
	start: Year
): [Year, Year] | undefined {
	const first = tiers.findIndex((t) => t !== null);
	if (first < 0) return undefined;
	let last = tiers.length - 1;
	while (tiers[last] === null) last--;
	return [start + first, start + last];
}
