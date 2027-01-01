/** What a side's year slider shows of its reliability, and what lies below it. */
import type { CoverageWhy } from '#lib/components/CurrencyBrowser/coverage-why.js';
import { ASSET_SOURCE } from '#lib/data/assets.js';
import { firstYear, listName, type CurrencyIndex } from '#lib/data/catalog.js';
import { seriesResult } from '#lib/data/coverage-series.js';
import { CONTEXT } from '#lib/data/source-context.js';
import { coveredRange } from '#lib/domain/coverage.js';
import { SLIDER_FIRST_YEAR } from '#lib/domain/period.js';
import type { ConversionResult, CurrencyId } from '#lib/domain/types.js';
import { rangesAt, ratingKey, type WhyContext } from '#lib/format/why.js';
import type { ConverterState, Side } from '#lib/stores/converter.svelte.js';
import type { AppSession } from '#lib/stores/session.svelte.js';
import type { YearData } from './YearPin.svelte';

/**
 * The result's tier, where it uses a side's whole year: the year has data, even when the other
 * side's money gives it none in the years `coverage` tries.
 */
export function usedTier(side: Side, conv: ConverterState) {
	const pin = conv.pin(side);
	return pin && !pin.month && conv.result.ok ? conv.result.tier : undefined;
}

/**
 * Slider coverage per side (U2), from SLIDER_FIRST_YEAR to the current year. Each side is
 * shaded by its own data alone: its years converted against the other currency today (or, if it
 * has ended, in its last year with data), so moving one slider never reshades the other. A
 * conversion between two pinned years uses only data both sweeps cover, so it is rated at least
 * as well as the weaker side.
 */
export function sideCoverage(
	side: Side,
	conv: ConverterState,
	index: CurrencyIndex,
	why: WhyContext
) {
	const past = conv.past;
	if (!past || !conv.history || !conv.lineage || (conv.needsAssets && !conv.assets))
		return undefined;
	const entry = index.get(conv[side]);
	const first = entry && firstYear(entry);
	// Money older than 1500 (the denarius) starts the track at its own first year. A sweep runs
	// one conversion a year, so one that ended long before 1500 is swept only through its life.
	const base = Math.min(SLIDER_FIRST_YEAR, first ?? SLIDER_FIRST_YEAR);
	const last =
		base < SLIDER_FIRST_YEAR && entry?.validTo !== undefined && entry.validTo < SLIDER_FIRST_YEAR
			? entry.validTo
			: conv.currentYear;
	const swept = past.coverage(side, base, last);
	const pad = Array.from({ length: conv.currentYear - last }, () => null);
	const sweep = {
		tiers: [...swept.tiers, ...pad],
		results: [
			...swept.results,
			...pad.map((): ConversionResult => ({ ok: false, reason: 'history-loading' }))
		]
	};
	/** As shown: a year without a figure of its own can still have its months. */
	const all = sweep.tiers.map(
		(t, i): YearData => t ?? (past.monthsOnly(side, base + i) ? 'months' : null)
	);
	const covered = coveredRange(all, base);
	const range = covered ?? [conv.currentYear, conv.currentYear];
	// The track covers the currency's whole use (the som from 1993), with years before its
	// data shaded "No data", not only the years with data.
	const start = Math.max(base, Math.min(range[0], first ?? range[0]));
	const tiers = sweep.tiers.slice(start - base);
	const shown = all.slice(start - base);
	const results = sweep.results.slice(start - base);
	return {
		tiers,
		shown,
		min: start,
		/** The first year with data, where a year without any is moved to. */
		dataMin: range[0],
		/** Some year has data (otherwise there is nowhere better to move the year to). */
		covered: !!covered,
		/** The year just ended, where the latest figures stand in for its own (R-183). */
		latestFor: sweep.results.flatMap((r) => (r.ok ? (r.latestFor ?? []) : [])).at(-1),
		/** Which years have `tier`, and why (computed when a legend flyout opens). */
		explain: (tier: YearData) => {
			const used = usedTier(side, conv);
			const i = (conv.pin(side)?.year ?? start) - start;
			const patch = used !== undefined && tiers[i] === null;
			return rangesAt(
				tier,
				start,
				patch ? shown.with(i, used) : shown,
				(patch ? results.with(i, conv.result) : results).map((r) =>
					r.ok && r.tier === tier ? ratingKey(r, why) : undefined
				)
			);
		}
	};
}

/** A year with months to choose from: high inflation, or a digital asset's prices. */
export function datedFor(side: Side, conv: ConverterState, cov: ReturnType<typeof sideCoverage>) {
	const year = side === 'from' ? conv.fromYear : conv.toYear;
	if (year === undefined || !conv.past?.monthsOn(side).length) return undefined;
	return { yearTier: cov?.tiers[year - cov.min] ?? usedTier(side, conv) ?? null };
}

/** What the prompt below a side's slider show; undefined in calm years. */
export function inflationFor(
	side: Side,
	conv: ConverterState,
	index: CurrencyIndex,
	cov: ReturnType<typeof sideCoverage>
) {
	const nameOf = (id: CurrencyId) => {
		const c = index.get(id);
		return c ? listName(c) : id;
	};
	const year = side === 'from' ? conv.fromYear : conv.toYear;
	const e = conv.past?.episode(side);
	if (year === undefined || !e) return undefined;
	const s = e.stableYear;
	const then = s === undefined ? undefined : conv.codeIn(side, s);
	return {
		economy: conv.history?.economies[e.economy]?.name ?? e.economy,
		from: e.from,
		to: e.to,
		months: !!conv.past?.monthsOn(side).length,
		ratesOnly: !!e.ratesOnly,
		yearTier: cov?.tiers[year - cov.min] ?? usedTier(side, conv) ?? null,
		// Only a year this side can be converted in; named when its money was another.
		stable:
			s !== undefined && cov?.tiers[s - cov.min]
				? {
						year: s,
						...(then && then !== conv.codeIn(side, year)
							? { currency: { id: then, name: nameOf(then) } }
							: {})
					}
				: undefined
	};
}

/** Why a stretch of a coverage line in the browse dialog has its tier (CoverageLines). */
export const coverageWhyOf = (session: AppSession, why: WhyContext): CoverageWhy => ({
	explain: (c, series, from, to, tier) => {
		// Said without its prices, which load only when it is chosen.
		if (c.asset) return [{ from, to, reasons: [{ text: CONTEXT[ASSET_SOURCE.id]!.context }] }];
		const { history, lineage, snapshot } = session.conv;
		if (!history || !lineage || !snapshot) return undefined;
		const ctx = { snapshot, history, lineage };
		const results = [];
		for (let y = from; y <= to; y++) results.push(seriesResult(series, c, y, ctx));
		return rangesAt(
			tier,
			from,
			results.map((r) => (r.ok ? r.tier : null)),
			results.map((r) => (r.ok && r.tier === tier ? ratingKey(r, why) : undefined))
		);
	},
	want: () => {
		session.wantHistory = true;
	}
});
