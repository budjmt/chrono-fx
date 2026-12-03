/**
 * Repegs read from the annual exchange-rate series: a rate held fixed against an anchor currency
 * for several years, then set at a new fixed level (the CFA franc's 1994 devaluation against the
 * French franc; sterling's 1949 and 1967 against the dollar). Derived from the data, not a
 * curated list, so they are named for what the series shows: "the fixed rate changed".
 */
import type { AnnualSeries, CurrencyId, History, Year } from './types.js';

/** Anchors a currency might be fixed against, and their series' ids. */
export const ANCHORS: CurrencyId[] = ['USD', 'GBP', 'FRF', 'DEM', 'EUR'];

/**
 * Two annual averages this close (relative) are the same fixed rate: Bretton Woods let rates
 * move 1% either side of parity, which moves an annual average by up to about that.
 */
const SAME = 0.01;
/** A change at least this large (relative) is a repeg, not movement within a band. */
const STEP = 0.03;
/** Years held fixed before a change, for it to count as one (fewer catch floating coincidences). */
const HELD = 4;

export interface Repeg {
	year: Year;
	anchor: CurrencyId;
	/** Units per anchor unit before and after. */
	before: number;
	after: number;
}

const valueAt = (s: AnnualSeries | undefined, y: Year): number | undefined => {
	const v = s?.values[y - s.start];
	return v === null || v === undefined || !(v > 0) ? undefined : v;
};

/**
 * The years `id`'s rate against an anchor changed after being held for at least four years.
 * Annual averages split a midyear change over two years; the change is placed in the first, and
 * the new rate must hold the year after (or the one after that, for a midyear change).
 */
export function repegs(history: History, id: CurrencyId, from: Year, to: Year): Repeg[] {
	const own = history.fx[id];
	if (!own) return [];
	/** Units of `id` per unit of `anchor` in year y, when known. */
	const rate = (anchor: CurrencyId, y: Year) => {
		const v = valueAt(own, y);
		if (v === undefined) return undefined;
		if (anchor === 'USD') return v;
		const b = valueAt(history.fx[anchor], y);
		return b === undefined ? undefined : v / b;
	};
	const same = (a?: number, b?: number) =>
		a !== undefined && b !== undefined && Math.abs(a / b - 1) < SAME;
	const steady = (anchor: CurrencyId, a: Year, b: Year) => {
		for (let y = a + 1; y <= b; y++) if (!same(rate(anchor, y - 1), rate(anchor, y))) return false;
		return true;
	};
	const out: Repeg[] = [];
	// An anchor itself is compared only with those before it (sterling with the dollar, not the
	// dollar with sterling), or each devaluation would show from both sides.
	const ownRank = ANCHORS.indexOf(id);
	ANCHORS.forEach((anchor, rank) => {
		if (anchor === id || (anchor !== 'USD' && !history.fx[anchor])) return;
		if (ownRank >= 0 && rank > ownRank) return;
		for (let y = from + HELD; y <= to; y++) {
			// Held for HELD years up to `last`, then a new level from `y` on: the change falls
			// in one year (last = y − 1), or across two for one made late in a year (last = y − 2).
			for (const last of [y - 1, y - 2]) {
				if (!steady(anchor, last - HELD + 1, last)) continue;
				const before = rate(anchor, last)!;
				const after = rate(anchor, y);
				if (after === undefined || Math.abs(after / before - 1) < STEP) continue;
				// The new level holds two years, as a fixed rate does.
				if (!same(rate(anchor, y + 1), after) || !same(rate(anchor, y + 2), after)) continue;
				const year = last + 1;
				// Steady against another anchor through the change: that anchor is the one that moved
				// (the CFA franc against the dollar in 1969, while it stayed on the French franc).
				if (ANCHORS.some((a) => a !== anchor && a !== id && steady(a, last - 1, y + 1))) continue;
				if (out.some((p) => Math.abs(p.year - year) <= 1)) continue;
				out.push({ year, anchor, before, after });
				break;
			}
		}
	});
	return out.sort((a, b) => a.year - b.year);
}
