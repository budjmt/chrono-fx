import { dayPointAt, monthPointAt, pointAt } from './history.js';
import { periodText } from './period.js';
import { worstTier } from './reliability.js';
import type {
	CurrencyId,
	History,
	Monthly,
	Period,
	RateSnapshot,
	Step,
	StepBasis
} from './types.js';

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
				{
					series: 'fx',
					key: from,
					source: a.source,
					tier: a.tier,
					...(a.note ? { note: a.note } : {})
				},
				{
					series: 'fx',
					key: to,
					source: b.source,
					tier: b.tier,
					...(b.note ? { note: b.note } : {})
				}
			],
			tier: worstTier([a.tier, b.tier])
		}
	};
}

/** A currency's rate for a period: that day's, else that month's, else that year's average. */
function rateAt(history: History, monthly: Monthly | undefined, id: CurrencyId, when: Period) {
	// The dollar is the unit rates are quoted in, so its yearly value is any month's too.
	const d = id === 'USD' ? undefined : dayPointAt(monthly?.days?.[id], when);
	const m = d ?? (id === 'USD' ? undefined : monthPointAt(monthly?.fx[id], when));
	const p = m ?? pointAt(history.fx[id], when.year);
	if (!p) return undefined;
	const data = m ? monthly! : history;
	const note = p.note !== undefined ? data.notes?.[p.note] : undefined;
	const source = data.sources[p.source]!.id;
	const basis: StepBasis = {
		series: 'fx',
		key: id,
		from: when.year,
		to: when.year,
		...(m ? { month: periodText(d ? when : { year: when.year, month: when.month }) } : {}),
		source,
		tier: p.tier,
		...(note ? { note } : {})
	};
	return {
		value: p.value,
		basis,
		onDay: !!d,
		yearly: !!when.month && !m && id !== 'USD',
		wholeMonth: !!when.day && !!m && !d
	};
}

/**
 * Cross rate between two currencies in `when`, via USD (docs/spec.md §4.2): the average of a year, or
 * of a month (or a day's rate) where there is data for it. Each currency must have a value for then in the
 * currency actually in use.
 */
export function pastCrossRate(
	history: History,
	from: CurrencyId,
	to: CurrencyId,
	when: Period,
	monthly?: Monthly
): CrossRate {
	if (from === to) {
		return { ok: true, rate: 1, step: { operation: 'identity', currency: from, tier: 'A' } };
	}
	const a = rateAt(history, monthly, from, when);
	if (!a) return { ok: false, missing: from };
	const b = rateAt(history, monthly, to, when);
	if (!b) return { ok: false, missing: to };
	const rate = b.value / a.value;
	const basis = [a.basis, b.basis];
	const sources = [...new Set(basis.map((x) => x.source))].filter((x) => x !== 'definition');
	const notes = [...new Set(basis.flatMap((x) => x.note ?? []))];
	const yearly = [...(a.yearly ? [from] : []), ...(b.yearly ? [to] : [])];
	const onDay = a.onDay || b.onDay;
	const wholeMonth = onDay ? [...(a.wholeMonth ? [from] : []), ...(b.wholeMonth ? [to] : [])] : [];
	// Neither side has the month: it is simply the year's rate. The same for the day.
	const inMonth = basis.some((x) => x.month);
	return {
		ok: true,
		rate,
		step: {
			operation: 'fx',
			from,
			to,
			rate,
			via: from !== 'USD' && to !== 'USD' ? 'USD' : undefined,
			period: onDay ? when : inMonth ? { year: when.year, month: when.month } : { year: when.year },
			sources,
			...(inMonth && yearly.length ? { yearly } : {}),
			...(wholeMonth.length ? { wholeMonth } : {}),
			...(notes.length ? { notes } : {}),
			basis,
			tier: worstTier(basis.map((x) => x.tier))
		}
	};
}
