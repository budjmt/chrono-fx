/**
 * A conversion at today's rates: all that the first page computes before anything is pinned
 * (docs/spec.md N1). `convert` (convert.ts) gives the same for it, and does everything else; it
 * comes with the history, which everything else needs. Until then those say 'history-loading'.
 */
import type { ConversionContext } from './convert.js';
import { currentCrossRate } from './fx-now.js';
import { isAsset } from './assets.js';
import { yearOf } from './period.js';
import type {
	ConversionRequest,
	ConversionResult,
	ConversionSideInput,
	CurrencyId
} from './types.js';

/** The metals, which are their own (XAU, XAG). */
export const METALS: ReadonlySet<CurrencyId> = new Set(['XAU', 'XAG']);

export function convert(req: ConversionRequest, ctx: ConversionContext): ConversionResult {
	if (!Number.isFinite(req.amount)) return { ok: false, reason: 'invalid-amount' };
	const past = (s: ConversionSideInput) => s.pin && s.pin.year < yearOf(ctx.snapshot.date);
	const [from, to] = [req.from.currency, req.to.currency];
	if (
		(req.method !== 'itc' && req.method !== 'cti') ||
		past(req.from) ||
		past(req.to) ||
		isAsset(from) ||
		isAsset(to)
	)
		return { ok: false, reason: 'history-loading' };
	const cross = currentCrossRate(ctx.snapshot, from, to);
	if (!cross.ok) return { ok: false, reason: 'no-rate', currency: cross.missing };
	return {
		ok: true,
		amount: req.amount * cross.rate,
		factor: cross.rate,
		steps: [cross.step],
		tier: cross.step.tier
	};
}

export function convertInverse(
	targetAmount: number,
	req: Omit<ConversionRequest, 'amount'>,
	ctx: ConversionContext
): ConversionResult {
	const unit = convert({ ...req, amount: 1 }, ctx);
	if (!unit.ok) return unit;
	if (!Number.isFinite(targetAmount)) return { ok: false, reason: 'invalid-amount' };
	return { ...unit, amount: targetAmount / unit.factor };
}

/**
 * Whether both sides are the same money: one currency, or two exchanged 1:1, with no price change
 * between them. Anything moved through time is an estimate, even where prices came out level.
 */
export function isOneToOne(r: ConversionResult): boolean {
	// The factor of rates that cancel out (1.95583 ÷ 1.95583) can be off by a rounding error.
	// A stablecoin quoted at one dollar is still a price observed, not the same money.
	return (
		r.ok &&
		// The latest figures standing in for another year's are an estimate of it.
		r.latestFor === undefined &&
		Math.abs(r.factor - 1) < 1e-9 &&
		r.steps.every((s) => s.operation !== 'inflate' && !(s.operation === 'fx' && s.quote))
	);
}
