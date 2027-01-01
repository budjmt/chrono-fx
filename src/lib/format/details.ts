/**
 * What the detail view cites for one currency (S5): its changeovers with their sources, and
 * which sources supply its exchange rates and its economy's prices, year by year.
 */
import { yearOf } from '#lib/domain/period.js';
import type {
	AnnualSeries,
	CurrencyId,
	History,
	LineageLink,
	Source,
	Tier,
	Year
} from '#lib/domain/types.js';

/** Changeovers into or out of `id`, oldest first. */
export function lineageOf(history: History, id: CurrencyId | CurrencyId[]): LineageLink[] {
	const ids = new Set(Array.isArray(id) ? id : [id]);
	return history.lineage
		.filter((l) => ids.has(l.from) || ids.has(l.to))
		.sort((a, b) => yearOf(a.date) - yearOf(b.date) || a.date.localeCompare(b.date));
}

export interface SourceRun {
	from: Year;
	to: Year;
	source: Source;
	tier: Tier;
}

/**
 * A series' segments and anchors by source and tier, in order of their first year, merging
 * adjacent or overlapping runs of the same pair. An anchor stands for the years its span covers;
 * the years interpolated between anchors (rated E) are not listed.
 */
export function sourceRuns(history: History, s: AnnualSeries | undefined): SourceRun[] {
	const pieces: [Year, Year, number, Tier][] = [
		...(s?.segments ?? []).map(([from, to, src, tier]): [Year, Year, number, Tier] => [
			from,
			to,
			src,
			tier
		]),
		...(s?.anchors ?? []).map((a): [Year, Year, number, Tier] => [
			a.year - a.span,
			a.year + a.span,
			a.source,
			a.tier
		])
	].sort((a, b) => a[0] - b[0]);
	const out: SourceRun[] = [];
	for (const [from, to, src, tier] of pieces) {
		const source = history.sources[src];
		if (!source) continue;
		const last = out.at(-1);
		if (last && last.source.id === source.id && last.tier === tier && last.to + 1 >= from)
			last.to = Math.max(last.to, to);
		else out.push({ from, to, source, tier });
	}
	return out;
}
