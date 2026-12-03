import { notesFor, pointAt, type SeriesPoint } from './history.js';
import { worstTier } from './reliability.js';
import type { CurrencyId, History, RateSnapshot, Step, StepBasis, Year } from './types.js';

const pointBasis = (h: History, key: CurrencyId, year: Year, p: SeriesPoint): StepBasis => {
	const note = p.note !== undefined ? h.notes?.[p.note] : undefined;
	return {
		series: 'fx',
		key,
		from: year,
		to: year,
		source: h.sources[p.source]!.id,
		tier: p.tier,
		...(note ? { note } : {})
	};
};

export type CrossRate = { ok: true; rate: number; step: Step } | { ok: false; missing: CurrencyId };

/**
 * Current cross rate between two currencies, via the snapshot's USD base.
 * Returns units of `to` per 1 unit of `from`.
 */
export function currentCrossRate(
	snapshot: RateSnapshot,
	from: CurrencyId,
	to: CurrencyId
): CrossRate {
	if (from === to) {
		return { ok: true, rate: 1, step: { operation: 'identity', currency: from, tier: 'A' } };
	}
	const a = snapshot.rates[from];
	if (!a) return { ok: false, missing: from };
	const b = snapshot.rates[to];
	if (!b) return { ok: false, missing: to };

	const rate = b.perUsd / a.perUsd;
	const involvesHub = from !== snapshot.base && to !== snapshot.base;
	const sources = [...new Set([a.source, b.source])];
	const dates = [a.date, b.date].sort();

	return {
		ok: true,
		rate,
		step: {
			operation: 'fx',
			from,
			to,
			rate,
			via: involvesHub ? snapshot.base : undefined,
			period: 'current',
			// Report the older observation date: the result is only as fresh as its stalest input.
			date: dates[0],
			sources,
			basis: [
				{ series: 'fx', key: from, source: a.source, tier: a.tier },
				{ series: 'fx', key: to, source: b.source, tier: b.tier }
			],
			tier: worstTier([a.tier, b.tier])
		}
	};
}

/**
 * Annual-average cross rate between two currencies in `year`, via USD (README §4.2).
 * Each currency must have a value for that year in the currency actually in use then.
 */
export function annualCrossRate(
	history: History,
	from: CurrencyId,
	to: CurrencyId,
	year: Year
): CrossRate {
	if (from === to) {
		return { ok: true, rate: 1, step: { operation: 'identity', currency: from, tier: 'A' } };
	}
	const a = pointAt(history.fx[from], year);
	if (!a) return { ok: false, missing: from };
	const b = pointAt(history.fx[to], year);
	if (!b) return { ok: false, missing: to };
	const rate = b.value / a.value;
	const sources = [...new Set([a.source, b.source])].map((i) => history.sources[i]!.id);
	const notes = notesFor(history, [a.note, b.note]);
	return {
		ok: true,
		rate,
		step: {
			operation: 'fx',
			from,
			to,
			rate,
			via: from !== 'USD' && to !== 'USD' ? 'USD' : undefined,
			period: { year },
			sources: sources.filter((s) => s !== 'definition'),
			...(notes.length ? { notes } : {}),
			basis: [
				[from, a],
				[to, b]
			].map(([key, p]) => pointBasis(history, key as CurrencyId, year, p as SeriesPoint)),
			tier: worstTier([a.tier, b.tier])
		}
	};
}
