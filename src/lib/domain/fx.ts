import { dayPointAt, hubAt, monthPointAt, ownAnchorAt, pointAt } from './history.js';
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

/**
 * A currency's rate for a period: that day's, else that month's, else that year's average. With
 * `market`, a market rate first where the year's value is the coins' metal (History.market),
 * in the currency it is quoted in (the pound).
 */
function rateAt(
	history: History,
	monthly: Monthly | undefined,
	id: CurrencyId,
	when: Period,
	market = false,
	/** The currency on the other side: a point kept for it alone comes first (SeriesAnchor.ownHub). */
	other?: CurrencyId
) {
	const mk = market ? pointAt(history.market?.[id], when.year) : undefined;
	if (mk) {
		const note = mk.note !== undefined ? history.notes?.[mk.note] : undefined;
		const basis: StepBasis = {
			series: 'fx',
			key: id,
			from: when.year,
			to: when.year,
			source: history.sources[mk.source]!.id,
			tier: mk.tier,
			...(note ? { note } : {})
		};
		return {
			value: mk.value,
			basis,
			onDay: false,
			yearly: !!when.month,
			wholeMonth: false,
			hub: hubAt(history.market![id], when.year)
		};
	}
	// The dollar is the unit rates are quoted in, so its yearly value is any month's too.
	const d = id === 'USD' ? undefined : dayPointAt(monthly?.days?.[id], when);
	const m = d ?? (id === 'USD' ? undefined : monthPointAt(monthly?.fx[id], when));
	const own = m || !other ? undefined : ownAnchorAt(history.fx[id], when.year, other);
	const p = m ?? own ?? pointAt(history.fx[id], when.year);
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
		wholeMonth: !!when.day && !!m && !d,
		// Days are always per dollar, and months unless they say otherwise, even where the year's value
		// is quoted in a metal.
		...(m ? { hub: (d ? undefined : monthly?.fx[id]?.hub) ?? 'USD' } : own ? { hub: own.hub } : {})
	};
}

/** Units of a currency per one of `node`, with the data it rests on. */
interface Link {
	node: CurrencyId;
	value: number;
	basis: StepBasis[];
	yearly: boolean;
	onDay: boolean;
	wholeMonth: boolean;
}

/**
 * What `id` is worth in each currency its rates are quoted in, in turn, as far as `when` has
 * data: itself, then its hub (the dollar, unless the series names another: AnnualSeries.hub),
 * then that one's hub, ending at the dollar.
 */
function chainOf(
	history: History,
	monthly: Monthly | undefined,
	id: CurrencyId,
	when: Period,
	market = false,
	other?: CurrencyId
): Link[] {
	const out: Link[] = [
		{ node: id, value: 1, basis: [], yearly: false, onDay: false, wholeMonth: false }
	];
	for (let node = id; node !== 'USD' && out.length < 6;) {
		const r = rateAt(history, monthly, node, when, market, other);
		if (!r) break;
		const prev = out.at(-1)!;
		// A hub is what a series' anchors are quoted in; its yearly values are always per dollar.
		node = r.hub ?? hubAt(history.fx[node], when.year);
		out.push({
			node,
			value: prev.value * r.value,
			basis: [...prev.basis, r.basis],
			yearly: prev.yearly || r.yearly,
			onDay: prev.onDay || r.onDay,
			wholeMonth: prev.wholeMonth || r.wholeMonth
		});
	}
	return out;
}

/**
 * Cross rate between two currencies in `when` (docs/spec.md §4.2), through the first currency
 * both are quoted in: the dollar, or for older money an ounce of silver or gold. The average of a
 * year, or of a month (or a day's rate) where there is data for it. Each currency must have a
 * value for then in the currency actually in use.
 */
export function pastCrossRate(
	history: History,
	from: CurrencyId,
	to: CurrencyId,
	when: Period,
	monthly?: Monthly,
	/** Prefer market rates to the metal where both exist (History.market). */
	market = false
): CrossRate {
	if (from === to) {
		return { ok: true, rate: 1, step: { operation: 'identity', currency: from, tier: 'A' } };
	}
	// A coin's worth in silver or gold is its metal, whatever the market paid for it.
	const mk = market && ![from, to].some((x) => x === 'XAU' || x === 'XAG');
	const as = chainOf(history, monthly, from, when, mk, to);
	const bs = chainOf(history, monthly, to, when, mk, from);
	const a = as.find((x) => bs.some((y) => y.node === x.node));
	if (!a) return { ok: false, missing: as.length === 1 ? from : to };
	const b = bs.find((y) => y.node === a.node)!;
	const rate = b.value / a.value;
	const basis = [...a.basis, ...b.basis];
	const sources = [...new Set(basis.map((x) => x.source))].filter((x) => x !== 'definition');
	const notes = [...new Set(basis.flatMap((x) => x.note ?? []))];
	const yearly = [...(a.yearly ? [from] : []), ...(b.yearly ? [to] : [])];
	const onDay = a.onDay || b.onDay;
	const wholeMonth = onDay ? [...(a.wholeMonth ? [from] : []), ...(b.wholeMonth ? [to] : [])] : [];
	// Neither side has the month: it is simply the year's rate. The same for the day.
	const inMonth = basis.some((x) => x.month);
	const via = a.node !== from && a.node !== to ? a.node : undefined;
	return {
		ok: true,
		rate,
		step: {
			operation: 'fx',
			from,
			to,
			rate,
			...(via ? { via } : {}),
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
