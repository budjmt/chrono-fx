/**
 * The conversions behind a currency's coverage lines (S5): one a year, a series at a time. The
 * summary build (scripts/data/build-summary.ts) runs them over every year for the lines' tiers,
 * and the browser over a stretch of one line to say why it has its tier, so both tell the same.
 */
import { convert, type ConversionContext } from '#lib/domain/convert.js';
import { priceRatio } from '#lib/domain/inflation.js';
import { worstTier } from '#lib/domain/reliability.js';
import type {
	ConversionResult,
	Currency,
	CurrencyId,
	GoodsMethod,
	History,
	Step,
	Year
} from '#lib/domain/types.js';
import { eraAt } from './catalog.js';

/** Prices (valued today), the rate to the US dollar, or what an ancient currency is valued by. */
export type CoverageSeries = 'prices' | 'fx' | GoodsMethod;

export const GOODS_METHODS: readonly GoodsMethod[] = ['metal', 'wheat', 'barley', 'labour'];

/**
 * A currency no longer in use is valued in its own last years too, the last with prices among
 * them: a conversion into it, where one to today's money has none (it ended without a successor).
 */
export function lastYears(c: Currency, history: History | undefined): Year[] {
	if (c.validTo === undefined) return [];
	const cpi = c.economy ? history?.cpi[c.economy] : undefined;
	let priced = c.validTo;
	while (cpi && priced > cpi.start && cpi.values[priced - cpi.start] == null) priced--;
	return [...new Set([c.validTo, c.validTo - 1, priced])];
}

/**
 * A year valued in itself (a currency's last, or the latest its prices reach, which stands for
 * today) takes no price index: 1 is 1, rated A, with prices or without. So it counts only where the
 * index of the money `id` was that year has the year, and by that figure's own tier.
 */
function pricedIn(
	r: ConversionResult,
	id: CurrencyId,
	to: CurrencyId,
	y: Year,
	{ history, lineage }: ConversionContext
): ConversionResult {
	if (!r.ok || r.steps.some((s) => s.operation === 'inflate')) return r;
	const held = lineage?.resolve(id, { year: y }, lineage.family(to));
	const c = held?.ok ? lineage?.currency(held.id) : undefined;
	const economy = c?.economy;
	const p = history && economy ? priceRatio(history, economy, { year: y }, { year: y }) : undefined;
	if (!c || !economy || !p?.ok)
		return {
			ok: false,
			reason: 'no-price-index',
			economy: economy ?? c?.id ?? id,
			from: y,
			to: y,
			missing: [y]
		};
	const own: Step = {
		operation: 'inflate',
		currency: c.id,
		economy,
		fromYear: y,
		toYear: y,
		factor: 1,
		sources: p.sources,
		interpolated: p.interpolated,
		...(p.notes.length ? { notes: p.notes } : {}),
		basis: p.basis,
		...(c.economyProxy ? { proxy: true } : {}),
		tier: c.economyProxy ? worstTier([p.tier, 'C']) : p.tier
	};
	const steps = [...r.steps.filter((s) => s.operation !== 'identity'), own];
	return { ...r, steps, tier: worstTier(steps.map((s) => s.tier)) };
}

/**
 * Year `y` of currency `c` by `series`: a unit of its money that year, valued (prices) in the
 * currency today or in its last years, if its prices that year are known (pricedIn), exchanged for
 * US dollars that year (fx), or valued today in US dollars by weight of metal, wheat, barley or
 * days of work. The first that converts, else the last failure.
 */
export function seriesResult(
	series: CoverageSeries,
	c: Currency,
	y: Year,
	context: ConversionContext
): ConversionResult {
	// A line shows the years with figures: not last year by today's (R-183).
	const ctx = { ...context, ownFiguresOnly: true };
	const from = { currency: eraAt(c, y), pin: { year: y } };
	// The US dollar itself: before 1792 a conversion into it goes through the Spanish dollar it was
	// defined by (R-093), a silver value, not a rate to the dollar.
	if (series === 'fx' && !ctx.lineage?.inUse('USD', { year: y }))
		return { ok: false, reason: 'not-in-use', currency: 'USD', year: y };
	if (series === 'fx')
		return convert(
			{ amount: 1, from, to: { currency: 'USD', pin: { year: y } }, method: 'itc' },
			ctx
		);
	if (series !== 'prices')
		return convert({ amount: 1, from, to: { currency: 'USD' }, method: series }, ctx);
	const targets = [
		{ currency: c.id },
		...lastYears(c, ctx.history).map((t) => ({ currency: eraAt(c, t), pin: { year: t } }))
	];
	let r: ConversionResult | undefined;
	for (const to of targets) {
		const valued = convert({ amount: 1, from, to, method: 'itc' }, ctx);
		r = pricedIn(valued, from.currency, to.currency, y, ctx);
		if (r.ok) return r;
	}
	return r!;
}
