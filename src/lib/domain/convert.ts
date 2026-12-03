import { annualCrossRate, currentCrossRate } from './fx.js';
import { latestYear, priceRatio } from './inflation.js';
import { invertSteps, linkYear, redenominate, inUseAt, type Lineage } from './lineage.js';
import { yearOf as isoYear, yearOfWhen, type When } from './period.js';
import { worstTier } from './reliability.js';
import type {
	ConversionFailure,
	ConversionRequest,
	ConversionResult,
	ConversionSideInput,
	CurrencyId,
	EconomyId,
	History,
	LineageLink,
	RateSnapshot,
	SourceId,
	Step,
	Tier,
	Year
} from './types.js';

export interface ConversionContext {
	snapshot: RateSnapshot;
	/** Needed once a year is pinned or a historical currency is involved; undefined while loading. */
	history?: History;
	lineage?: Lineage;
}

type Fail = { ok: false } & ConversionFailure;
type Leg = { ok: true; id: CurrencyId; steps: Step[] } | Fail;

const nowYear = (ctx: ConversionContext): Year => isoYear(ctx.snapshot.date);

/** A pin in the current year (or later) means "now": current rates, latest price data. */
export function whenOf(side: ConversionSideInput, ctx: ConversionContext): When {
	const y = side.pin?.year;
	return y === undefined || y >= nowYear(ctx) ? 'now' : y;
}

const yearOf = (w: When, ctx: ConversionContext): Year => yearOfWhen(w, nowYear(ctx));

function factorOf(steps: Step[]): number {
	let f = 1;
	for (const s of steps) {
		if (s.operation === 'fx' || s.operation === 'redenominate') f *= s.rate;
		else if (s.operation === 'inflate') f *= s.factor;
	}
	return f;
}

function deferredReason(ctx: ConversionContext, id: CurrencyId): Fail | undefined {
	const c = ctx.lineage?.currency(id);
	const economy = c?.economy;
	const message = economy && ctx.history?.deferred[economy];
	if (!message) return undefined;
	// A deferral can cover only some years (Zimbabwe 2008–2018): currencies outside them are fine.
	const from = ctx.history?.deferredFrom?.[economy];
	if (from !== undefined && (c?.validTo ?? Infinity) <= from) return undefined;
	const until = ctx.history?.deferredUntil?.[economy];
	if (until !== undefined && (c?.validFrom ?? -Infinity) > until) return undefined;
	return { ok: false, reason: 'deferred', currency: id, message };
}

/**
 * Why the lineage stops at `id`: a link from here that isn't for converting may lead into a
 * deferred currency (YUN onwards from YUD; the 1994 dinar back from YUM).
 */
function blockedBy(
	ctx: ConversionContext,
	id: CurrencyId,
	direction: 'forward' | 'back'
): Fail | undefined {
	const own = deferredReason(ctx, id);
	if (own) return own;
	for (const l of ctx.lineage?.links ?? []) {
		if (!l.informational || (direction === 'forward' ? l.from : l.to) !== id) continue;
		const d = deferredReason(ctx, direction === 'forward' ? l.to : l.from);
		if (d) return d;
	}
	return undefined;
}

/** The currency in use at `when` that `id` turns into (or came from), with unit steps. */
function resolveAt(
	ctx: ConversionContext,
	id: CurrencyId,
	when: When,
	prefer?: ReadonlySet<CurrencyId>
): Leg {
	const c = ctx.lineage?.currency(id);
	if (when === 'now' && (!ctx.lineage || c?.validTo === undefined)) {
		return { ok: true, id, steps: [] };
	}
	if (!ctx.lineage || !ctx.history) return { ok: false, reason: 'history-loading' };
	if (!c) return { ok: false, reason: 'unknown-currency', currency: id };
	const r = ctx.lineage.resolve(id, when, prefer);
	if (!r.ok) {
		const year = yearOf(when, ctx);
		const direction = year > (c.validTo ?? Infinity) ? 'forward' : 'back';
		let end = id;
		for (let guard = 0; guard < 50; guard++) {
			const link = ctx.lineage.next(end, direction, prefer);
			if (!link) break;
			end = direction === 'forward' ? link.to : link.from;
		}
		return (
			blockedBy(ctx, end, direction) ?? { ok: false, reason: 'not-in-use', currency: id, year }
		);
	}
	return { ok: true, id: r.id, steps: r.steps };
}

/** Exchange rate step between two currencies in use at `when`. */
function fxAt(ctx: ConversionContext, a: CurrencyId, b: CurrencyId, when: When): Leg {
	// Currencies joined by fixed ratios (DEM and FRF after 1999) convert exactly.
	const fixed = a !== b ? ctx.lineage?.fixedPath(a, b, when) : undefined;
	if (fixed?.length) return { ok: true, id: b, steps: fixed };
	if (when === 'now') {
		const cross = currentCrossRate(ctx.snapshot, a, b);
		if (!cross.ok) return { ok: false, reason: 'no-rate', currency: cross.missing };
		return { ok: true, id: b, steps: [cross.step] };
	}
	if (!ctx.history) return { ok: false, reason: 'history-loading' };
	for (const id of [a, b]) {
		const d = deferredReason(ctx, id);
		if (d) return d;
	}
	const cross = annualCrossRate(ctx.history, a, b, when);
	if (!cross.ok)
		return { ok: false, reason: 'no-history-rate', currency: cross.missing, year: when };
	return { ok: true, id: b, steps: [cross.step] };
}

interface Segment {
	currency: CurrencyId;
	economy: EconomyId;
	proxy: boolean;
	from: Year;
	to: Year;
	/** Unit changes at the end of this segment. */
	links: { link: LineageLink; direction: 'forward' | 'back' }[];
}

/**
 * Move an amount held in `start` (in use at `from`) through time to `to`, following the
 * lineage across redenominations and switching price index whenever the economy changes
 * (README §4.2; F5's "German CPI 1975→1998 → 1.95583 DEM/EUR → euro-area HICP 1999→…").
 */
function travel(
	ctx: ConversionContext,
	start: CurrencyId,
	from: When,
	to: When,
	prefer?: ReadonlySet<CurrencyId>
): Leg {
	const y1 = yearOf(from, ctx);
	const y2 = yearOf(to, ctx);
	if (y1 === y2 && from === to) return { ok: true, id: start, steps: [] };
	if (!ctx.lineage || !ctx.history) return { ok: false, reason: 'history-loading' };
	const { lineage, history } = ctx;
	const direction = y2 >= y1 ? 'forward' : 'back';
	const lo = Math.min(y1, y2);
	const hi = Math.max(y1, y2);

	// 1. Walk the lineage, cutting the span into segments at each changeover.
	const segments: Segment[] = [];
	let cur = start;
	let y = y1;
	for (let guard = 0; guard < 50; guard++) {
		const c = lineage.currency(cur);
		if (!c) return { ok: false, reason: 'unknown-currency', currency: cur };
		if (!c.economy)
			return { ok: false, reason: 'no-price-index', economy: cur, from: y1, to: y2, missing: [] };
		const seg: Segment = {
			currency: cur,
			economy: c.economy,
			proxy: !!c.economyProxy,
			from: y,
			to: y2,
			links: []
		};
		if (inUseAt(c, to)) {
			segments.push(seg);
			break;
		}
		const link = lineage.next(cur, direction, prefer);
		if (!link)
			return (
				blockedBy(ctx, cur, direction) ?? {
					ok: false,
					reason: 'not-in-use',
					currency: start,
					year: y2
				}
			);
		const at = Math.min(hi, Math.max(lo, linkYear(link)));
		seg.to = at;
		seg.links.push({ link, direction });
		segments.push(seg);
		cur = direction === 'forward' ? link.to : link.from;
		y = at;
	}

	// 2. Merge neighbouring segments in the same economy (ARL→ARP→ARA→ARS is all Argentina).
	const merged: Segment[] = [];
	for (const s of segments) {
		const last = merged.at(-1);
		if (last && last.economy === s.economy) {
			last.to = s.to;
			last.links.push(...s.links);
		} else merged.push({ ...s, links: [...s.links] });
	}

	// 3. Price-level ratio per segment, then that segment's unit changes.
	const steps: Step[] = [];
	for (const [i, s] of merged.entries()) {
		const isLast = i === merged.length - 1;
		const isFirst = i === 0;
		let a = s.from;
		let b = s.to;
		let latest = false;
		// "Now" means the latest year the economy has data for.
		const newest = latestYear(history, s.economy);
		if (newest !== undefined) {
			if (isLast && to === 'now' && b > newest) [b, latest] = [newest, true];
			if (isFirst && from === 'now' && a > newest) [a, latest] = [newest, true];
		}
		if (a !== b) {
			const deferred = history.deferred[s.economy];
			const deferredFrom = history.deferredFrom?.[s.economy] ?? -Infinity;
			const deferredUntil = history.deferredUntil?.[s.economy] ?? Infinity;
			if (deferred && Math.max(a, b) >= deferredFrom && Math.min(a, b) <= deferredUntil)
				return { ok: false, reason: 'deferred', currency: s.currency, message: deferred };
			const r = priceRatio(history, s.economy, a, b);
			if (!r.ok)
				return {
					ok: false,
					reason: 'no-price-index',
					economy: s.economy,
					from: a,
					to: b,
					missing: r.missing
				};
			steps.push({
				operation: 'inflate',
				currency: s.currency,
				economy: s.economy,
				fromYear: a,
				toYear: b,
				factor: r.factor,
				sources: r.sources as SourceId[],
				interpolated: r.interpolated,
				...(r.notes.length ? { notes: r.notes } : {}),
				basis: r.basis,
				...(latest ? { latest } : {}),
				...(s.proxy ? { proxy: true } : {}),
				tier: s.proxy ? worstTier([r.tier, 'C']) : r.tier
			});
		}
		for (const { link, direction: d } of s.links) steps.push(redenominate(link, d));
	}
	return { ok: true, id: cur, steps };
}

/**
 * Orchestrates a conversion (README §4.2), in either order:
 * - "inflate then convert" (itc): move the amount through time in the source's own economy
 *   (following its lineage), then convert at the target period's rate.
 * - "convert then inflate" (cti): convert at the source period's rate, then move the result
 *   through time in the target's economy.
 */
export function convert(req: ConversionRequest, ctx: ConversionContext): ConversionResult {
	if (!Number.isFinite(req.amount)) return { ok: false, reason: 'invalid-amount' };
	const w1 = whenOf(req.from, ctx);
	const w2 = whenOf(req.to, ctx);
	const X = req.from.currency;
	const Z = req.to.currency;
	const family = (id: CurrencyId) => ctx.lineage?.family(id);

	// Deferred economies (M6) are refused up front rather than failing somewhere in the lineage.
	if (ctx.history && (w1 !== 'now' || w2 !== 'now')) {
		for (const id of [X, Z]) {
			const d = deferredReason(ctx, id);
			if (d) return d;
		}
	}

	const steps: Step[] = [];
	const take = (leg: Leg) => {
		if (!leg.ok) return leg;
		steps.push(...leg.steps);
		return undefined;
	};

	// The source amount, in the currency in use at its period.
	const src = resolveAt(ctx, X, w1, family(Z));
	if (!src.ok) return src;
	steps.push(...src.steps);

	if (req.method === 'itc') {
		const moved = travel(ctx, src.id, w1, w2, family(Z));
		if (!moved.ok) return moved;
		steps.push(...moved.steps);
		// D9: when the target didn't exist yet, prefer the predecessor in the source's own
		// lineage (DEM for EUR), else the primary one (ECU).
		const tgt = resolveAt(ctx, Z, w2, family(moved.id));
		if (!tgt.ok) return tgt;
		const f = take(fxAt(ctx, moved.id, tgt.id, w2));
		if (f) return f;
		steps.push(...invertSteps(tgt.steps));
	} else {
		const tgt = resolveAt(ctx, Z, w1, family(src.id));
		if (!tgt.ok) return tgt;
		const f = take(fxAt(ctx, src.id, tgt.id, w1));
		if (f) return f;
		const moved = travel(ctx, tgt.id, w1, w2, family(Z));
		if (!moved.ok) return moved;
		steps.push(...moved.steps);
		if (moved.id !== Z) {
			const back = resolveAt(ctx, Z, w2, family(moved.id));
			if (!back.ok) return back;
			steps.push(...invertSteps(back.steps));
		}
	}

	const shown = steps.filter((s) => s.operation !== 'identity');
	const final: Step[] = shown.length ? shown : [{ operation: 'identity', currency: X, tier: 'A' }];
	const factor = factorOf(final);
	return {
		ok: true,
		amount: req.amount * factor,
		factor,
		steps: final,
		tier: worstTier(final.map((s) => s.tier)) as Tier
	};
}

/**
 * Solve for the source amount that yields `targetAmount` (bidirectional entry, F3).
 */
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
