import { assetPrice, isAsset, isPriced, pricedDays, type AssetPack } from './assets.js';
import { METALS } from './convert-now.js';
import { currentCrossRate, pastCrossRate } from './fx.js';
import { atNearbyPrice, BRITISH, GRAINS, HANDOVER, handoverStep, reversed } from './handover.js';
import { hubAt, seriesRange } from './history.js';
import type { HouseholdKit } from './household.js';
import { latestYear, pricePeriod, priceRatio } from './inflation.js';
import { invertSteps, linkYear, redenominate, type Lineage } from './lineage.js';
import { yearOf as isoYear, periodText, sameWhen, yearOfWhen, type When } from './period.js';
import { isQuantity, lastPriced, priceIn, quantityPrices } from './quantity.js';
import { worstTier } from './reliability.js';
import type {
	ConversionFailure,
	ConversionMethod,
	ConversionRequest,
	ConversionResult,
	ConversionSideInput,
	CurrencyId,
	EconomyId,
	History,
	LineageLink,
	Monthly,
	Period,
	QuantityMeasure,
	RateSnapshot,
	SourceId,
	Step,
	StepBasis,
	Tier,
	Year
} from './types.js';

export interface ConversionContext {
	snapshot: RateSnapshot;
	/** Needed once a year is pinned or a historical currency is involved; undefined while loading. */
	history?: History;
	lineage?: Lineage;
	/** Needed once a month is pinned. */
	monthly?: Monthly;
	/** Needed once a side is a digital asset (R-148). */
	assets?: AssetPack;
	/** Needed for method 'household' only, with its code (N1). */
	household?: HouseholdKit;
	/**
	 * Only years with figures of their own: the year just ended has no result until they are out
	 * (`convert`). For saying which years have data.
	 */
	ownFiguresOnly?: boolean;
	/**
	 * Set by `convert` for a year just ended taken as now, the other side being now: prices from one
	 * to the other rest on the index's latest year (`travel`), where now to now would need none.
	 */
	endedAsNow?: boolean;
}

type Fail = { ok: false } & ConversionFailure;
type Leg = { ok: true; id: CurrencyId; steps: Step[] } | Fail;

const nowYear = (ctx: ConversionContext): Year => isoYear(ctx.snapshot.date);

/**
 * A pin in the current year (or later) means "now": current rates, latest price data. With `dated`
 * (a digital asset's conversions), a month or day of the current year is itself: it has a price.
 */
export function whenOf(side: ConversionSideInput, ctx: ConversionContext, dated = false): When {
	if (dated && side.pin?.month) return side.pin;
	return !side.pin || side.pin.year >= nowYear(ctx) ? 'now' : side.pin;
}

/**
 * A whole year just ended: its yearly rates and prices come out in the months after it, and until
 * then it stands for the latest ones, as it did while it was the current year (R-183).
 */
const justEnded = (side: ConversionSideInput, ctx: ConversionContext): boolean =>
	!!side.pin && !side.pin.month && side.pin.year === nowYear(ctx) - 1;

/** `whenOf` for household purchasing power, whose factors end in a year of their own. */
export function householdWhen(side: ConversionSideInput, ctx: ConversionContext): When {
	const last = ctx.household?.data.last;
	const early = last !== undefined && justEnded(side, ctx) && nowYear(ctx) - 1 > last;
	return early && !ctx.ownFiguresOnly ? 'now' : whenOf(side, ctx);
}

/** Where a failure is about a period: its year, and its month and day if it has them. */
const at = (w: When, ctx: ConversionContext): Period => (w === 'now' ? { year: nowYear(ctx) } : w);

const yearOf = (w: When, ctx: ConversionContext): Year => yearOfWhen(w, nowYear(ctx));

function factorOf(steps: Step[]): number {
	let f = 1;
	for (const s of steps) {
		if (s.operation === 'fx' || s.operation === 'redenominate') f *= s.rate;
		else if (s.operation === 'inflate' || s.operation === 'reprice') f *= s.factor;
	}
	return f;
}

/** The currency in use at `when` that `id` turns into (or came from), with unit steps. */
function resolveAt(
	ctx: ConversionContext,
	id: CurrencyId,
	when: When,
	prefer?: ReadonlySet<CurrencyId>
): Leg {
	// No lineage: a digital asset is itself at any time.
	if (isAsset(id)) return { ok: true, id, steps: [] };
	const c = ctx.lineage?.currency(id);
	if (when === 'now' && (!ctx.lineage || c?.validTo === undefined)) {
		return { ok: true, id, steps: [] };
	}
	if (!ctx.lineage || !ctx.history) return { ok: false, reason: 'history-loading' };
	if (!c) return { ok: false, reason: 'unknown-currency', currency: id };
	const r = ctx.lineage.resolve(id, when, prefer);
	if (!r.ok) {
		return { ok: false, reason: 'not-in-use', currency: id, ...at(when, ctx) };
	}
	return { ok: true, id: r.id, steps: r.steps };
}

/** Exchange rate step between two currencies in use at `when`. */
function fxAt(
	ctx: ConversionContext,
	a: CurrencyId,
	b: CurrencyId,
	when: When,
	market = false
): Leg {
	if (a !== b && (isAsset(a) || isAsset(b))) return assetRateAt(ctx, a, b, when);
	// Currencies joined by fixed ratios (DEM and FRF after 1999) convert exactly.
	const fixed = a !== b ? ctx.lineage?.fixedPath(a, b, when) : undefined;
	if (fixed?.length) return { ok: true, id: b, steps: fixed };
	if (when === 'now') {
		const cross = currentCrossRate(ctx.snapshot, a, b);
		if (!cross.ok) return { ok: false, reason: 'no-rate', currency: cross.missing };
		return { ok: true, id: b, steps: [cross.step] };
	}
	if (!ctx.history) return { ok: false, reason: 'history-loading' };
	const cross = pastCrossRate(ctx.history, a, b, when, ctx.monthly, market);
	if (!cross.ok)
		return { ok: false, reason: 'no-history-rate', currency: cross.missing, ...at(when, ctx) };
	return { ok: true, id: b, steps: [cross.step] };
}

/** No price of a digital asset at `when`, with the days it has prices for. */
function noAssetPrice(ctx: ConversionContext, id: CurrencyId, when: When): Leg {
	const s = ctx.assets?.assets[id];
	if (!s) return { ok: false, reason: 'history-loading' };
	return { ok: false, reason: 'no-asset-price', currency: id, ...at(when, ctx), ...pricedDays(s) };
}

/**
 * Exchange a digital asset at its price in US dollars at `when` (R-148), and those dollars for the
 * other side's money at a rate of the same day, month or year. Two assets go by their two prices. A
 * stablecoin's is its own observed price, like any other's. A yearly rate never stands in for a day.
 */
function assetRateAt(ctx: ConversionContext, a: CurrencyId, b: CurrencyId, when: When): Leg {
	if (!ctx.assets) return { ok: false, reason: 'history-loading' };
	const pack = ctx.assets;
	const source = pack.sources[0]!.id;
	const price = (id: CurrencyId) => assetPrice(pack.assets[id], when, ctx.snapshot.date);
	const [pa, pb] = [isAsset(a) ? price(a) : undefined, isAsset(b) ? price(b) : undefined];
	if (isAsset(a) && !pa) return noAssetPrice(ctx, a, when);
	if (isAsset(b) && !pb) return noAssetPrice(ctx, b, when);
	const used = [...(pa ? [{ id: a, p: pa }] : []), ...(pb ? [{ id: b, p: pb }] : [])];
	const [from, to] = [pa ? a : REFERENCE, pb ? b : REFERENCE];
	// The staler of two last closes, as for current rates.
	const dates = used.flatMap(({ p }) => p.date ?? []).sort();
	const quoted: Step = {
		operation: 'fx',
		from,
		to,
		rate: (pa?.usd ?? 1) / (pb?.usd ?? 1),
		...(pa && pb ? { via: REFERENCE } : {}),
		period: when === 'now' ? 'current' : when,
		...(dates[0] ? { date: dates[0] } : {}),
		sources: [source],
		basis: used.map(({ id, p }) => ({
			series: 'fx' as const,
			key: id,
			...(when === 'now' ? {} : { from: when.year, to: when.year }),
			...(when !== 'now' && when.month ? { month: periodText(when) } : {}),
			source,
			tier: p.tier,
			...(p.note ? { note: p.note } : {})
		})),
		quote: used.reduce((x, y) => ((y.p.quote.stale ?? 0) > (x.p.quote.stale ?? 0) ? y : x)).p.quote,
		tier: worstTier(used.map(({ p }) => p.tier))
	};
	const money = pa ? b : a;
	if ((pa && pb) || money === REFERENCE) return { ok: true, id: b, steps: [quoted] };

	if (when !== 'now' && when.month && !ctx.monthly) return { ok: false, reason: 'history-loading' };
	const rate = pa ? fxAt(ctx, REFERENCE, b, when, true) : fxAt(ctx, a, REFERENCE, when, true);
	if (!rate.ok) return rate;
	const coarser = (s: Step) =>
		s.operation === 'fx' &&
		(!!s.yearly?.length ||
			!!s.wholeMonth?.length ||
			(s.period !== 'current' && when !== 'now' && !sameWhen(s.period, when)));
	if (rate.steps.some(coarser))
		return { ok: false, reason: 'no-history-rate', currency: money, ...at(when, ctx) };
	return { ok: true, id: b, steps: pa ? [quoted, ...rate.steps] : [...rate.steps, quoted] };
}

/** Keep a digital asset from one time to another: one bitcoin stays one bitcoin. */
function holdAsset(ctx: ConversionContext, id: CurrencyId, from: When, to: When): Leg {
	const s = ctx.assets?.assets[id];
	if (!s) return { ok: false, reason: 'history-loading' };
	for (const w of [from, to]) if (!isPriced(s, w)) return noAssetPrice(ctx, id, w);
	const held = {
		...(from === 'now' ? {} : { from }),
		...(to === 'now' ? {} : { to })
	};
	const [fromYear, toYear] = [yearOf(from, ctx), yearOf(to, ctx)];
	return {
		ok: true,
		id,
		steps: [{ operation: 'hold', good: id, fromYear, toYear, tier: 'A', held }]
	};
}

/**
 * The currency whose economy stands in when neither side's prices can be followed (method 'ref'):
 * rates are quoted in it, and its own price index has no gaps.
 */
export const REFERENCE: CurrencyId = 'USD';

/** An index that ends this many years before now is no longer a fair stand-in for today's prices. */
const STALE_AFTER = 2;

interface Segment {
	currency: CurrencyId;
	economy: EconomyId;
	proxy: boolean;
	/** Valued with another's prices (LineageLink.pricesForward). */
	standIn?: CurrencyId;
	from: Period;
	to: Period;
	/** What happened to the coin's own silver meanwhile, where prices are in silver. */
	silver?: SilverChange;
	/** Unit changes at the end of this segment. */
	links: { link: LineageLink; direction: 'forward' | 'back' }[];
}

interface SilverChange {
	/** Coins per ounce of silver at the end, over those at the start. */
	factor: number;
	basis: StepBasis[];
}

/** A coin without a weight of silver in the year it ended takes its last known one, this near. */
const SILVER_WITHIN = 5;

/**
 * Where an economy's prices are in silver (History.silverPrices), how the silver in `id` changed between two
 * years: a price in coins moves by both. Undefined where the prices aren't in silver; a failure
 * where the coin's silver isn't known, since prices in silver then say nothing of prices in it.
 */
function silverChange(
	ctx: ConversionContext,
	id: CurrencyId,
	economy: EconomyId,
	from: Year,
	to: Year
): SilverChange | Fail | undefined {
	const span = ctx.history?.silverPrices?.[economy];
	if (!span || Math.min(from, to) < span[0]) return undefined;
	const [a, b] = [from, to].map((y) => Math.min(y, span[1] + 1)) as [Year, Year];
	if (a === b) return undefined;
	const perOunce = (y: Year, other: Year) => {
		for (let d = 0; d <= SILVER_WITHIN; d++) {
			const leg = fxAt(ctx, 'XAG', id, { year: y + Math.sign(other - y) * d });
			const step = leg.ok ? leg.steps[0] : undefined;
			if (step?.operation === 'fx') return step;
		}
		return undefined;
	};
	const [p, q] = [perOunce(a, b), perOunce(b, a)];
	if (!p || !q)
		return { ok: false, reason: 'no-history-rate', currency: id, ...at({ year: p ? b : a }, ctx) };
	return { factor: q.rate / p.rate, basis: [...(p.basis ?? []), ...(q.basis ?? [])] };
}

const silverNote = (factor: number, until: Year) =>
	`Prices before ${until + 1} are counted in silver here, and the silver in the coins ${
		Math.abs(factor - 1) < 0.005
			? 'hardly changed'
			: `changed too (× ${factor.toPrecision(3)}), which is included`
	}.`;

/**
 * Move an amount held in `start` (in use at `from`) through time to `to`, following the
 * lineage across redenominations and switching price index whenever the economy changes
 * (docs/spec.md §4.2; F5's "German CPI 1975→1998 → 1.95583 DEM/EUR → euro-area HICP 1999→…").
 */
function travel(
	ctx: ConversionContext,
	start: CurrencyId,
	from: When,
	to: When,
	prefer?: ReadonlySet<CurrencyId>
): Leg {
	if (isAsset(start) && !sameWhen(from, to)) return holdAsset(ctx, start, from, to);
	// Prices of the current year aren't out: a day in it (whenOf's `dated`) is priced as now.
	const settled = (w: When): When => (w !== 'now' && w.year >= nowYear(ctx) ? 'now' : w);
	[from, to] = [settled(from), settled(to)];
	const y1 = yearOf(from, ctx);
	const y2 = yearOf(to, ctx);
	if (sameWhen(from, to) && !(ctx.endedAsNow && from === 'now'))
		return { ok: true, id: start, steps: [] };
	if (!ctx.lineage || !ctx.history) return { ok: false, reason: 'history-loading' };
	const { lineage, history } = ctx;
	// Within a year, two months (or a month and the year) are told apart by the currency.
	const direction =
		y1 === y2 ? (lineage.place(start, to) < 0 ? 'back' : 'forward') : y2 > y1 ? 'forward' : 'back';
	const lo = Math.min(y1, y2);
	const hi = Math.max(y1, y2);

	// 1. Walk the lineage, cutting the span into segments at each changeover.
	const segments: Segment[] = [];
	let cur = start;
	const end: Period = to === 'now' ? { year: y2 } : to;
	let y: Period = from === 'now' ? { year: y1 } : from;
	let arrived: LineageLink | undefined;
	for (let guard = 0; guard < 50; guard++) {
		const c = lineage.currency(cur);
		if (!c) return { ok: false, reason: 'unknown-currency', currency: cur };
		const done = lineage.inUse(cur, to);
		const link = done ? undefined : lineage.next(cur, direction, prefer, true);
		// No prices of its own, on its way into (or back from) the currency it defined: that one's
		// (the Spanish dollar with US prices, R-093).
		const via = [link, arrived].find((l) => l?.pricesForward && l.from === cur);
		const economy = c.economy ?? (via ? lineage.currency(via.to)?.economy : undefined);
		if (!economy)
			return { ok: false, reason: 'no-price-index', economy: cur, from: y1, to: y2, missing: [] };
		const seg: Segment = {
			currency: cur,
			economy,
			proxy: !!c.economyProxy,
			...(c.economy ? {} : { standIn: cur }),
			from: y,
			to: end,
			links: []
		};
		/** The coin's own silver over the segment, once its end is known. */
		const weigh = (): Fail | undefined => {
			const change = silverChange(ctx, cur, economy, seg.from.year, seg.to.year);
			if (change && 'ok' in change) return change;
			seg.silver = change;
			return undefined;
		};
		if (done) {
			const unknown = weigh();
			if (unknown) return unknown;
			segments.push(seg);
			break;
		}
		if (!link) return { ok: false, reason: 'not-in-use', currency: start, ...at(to, ctx) };
		const year = Math.min(hi, Math.max(lo, linkYear(link)));
		seg.to = { year };
		const unknown = weigh();
		if (unknown) return unknown;
		seg.links.push({ link, direction });
		segments.push(seg);
		cur = direction === 'forward' ? link.to : link.from;
		y = { year };
		arrived = link;
	}

	// 2. Merge neighbouring segments in the same economy (ARL→ARP→ARA→ARS is all Argentina).
	const merged: Segment[] = [];
	for (const s of segments) {
		const last = merged.at(-1);
		if (last && last.economy === s.economy) {
			last.to = s.to;
			last.links.push(...s.links);
			last.standIn ??= s.standIn;
			if (s.silver)
				last.silver = {
					factor: (last.silver?.factor ?? 1) * s.silver.factor,
					basis: [...(last.silver?.basis ?? []), ...s.silver.basis]
				};
		} else merged.push({ ...s, links: [...s.links] });
	}

	// 3. Price-level ratio per segment, then that segment's unit changes.
	const steps: Step[] = [];
	/** Where "now" is the very year asked for, the latest with prices: the step, and its place. */
	let level: { at: number; step: Step } | undefined;
	for (const [i, s] of merged.entries()) {
		const isLast = i === merged.length - 1;
		const isFirst = i === 0;
		let a = s.from;
		let b = s.to;
		let latest = false;
		/** Years of price changes left out, when the index ended long before now. */
		let stale = 0;
		// "Now" means the latest year the economy has data for.
		const newest = latestYear(history, s.economy);
		if (newest !== undefined) {
			if (isLast && to === 'now' && b.year > newest) [b, latest] = [{ year: newest }, true];
			if (isFirst && from === 'now' && a.year > newest) [a, latest] = [{ year: newest }, true];
		}
		if (latest && nowYear(ctx) - newest! > STALE_AFTER) stale = nowYear(ctx) - newest!;
		// Without a monthly index here, a month is as good as its year.
		a = pricePeriod(ctx.monthly, s.economy, a);
		b = pricePeriod(ctx.monthly, s.economy, b);
		const same = sameWhen(a, b);
		if (!same || latest) {
			const r = priceRatio(history, s.economy, a, b, ctx.monthly);
			if (!r.ok)
				return {
					ok: false,
					reason: 'no-price-index',
					economy: s.economy,
					from: a.year,
					to: b.year,
					missing: r.missing
				};
			const silver = s.silver?.basis ?? [];
			const step: Step = {
				operation: 'inflate',
				currency: s.currency,
				economy: s.economy,
				fromYear: a.year,
				toYear: b.year,
				...(a.month ? { fromMonth: a.month } : {}),
				...(b.month ? { toMonth: b.month } : {}),
				...(a.day ? { fromDay: a.day } : {}),
				...(b.day ? { toDay: b.day } : {}),
				...(r.measures ? { measures: r.measures } : {}),
				factor: r.factor * (s.silver?.factor ?? 1),
				sources: [...new Set([...r.sources, ...silver.map((b) => b.source)])] as SourceId[],
				interpolated: r.interpolated,
				...(r.notes.length || s.silver
					? {
							notes: [
								...r.notes,
								...(s.silver
									? [silverNote(s.silver.factor, history.silverPrices![s.economy]![1])]
									: [])
							]
						}
					: {}),
				basis: [...r.basis, ...silver],
				...(latest ? { latest } : {}),
				...(s.proxy ? { proxy: true } : {}),
				...(s.standIn ? { standIn: s.standIn } : {}),
				...(stale ? { stale } : {}),
				...placesIn(history, s.economy, a.year, b.year),
				tier: stale
					? 'D'
					: worstTier([
							r.tier,
							...silver.map((b) => b.tier),
							...(s.proxy || s.standIn ? ['C' as const] : [])
						])
			};
			if (!same || stale) steps.push(step);
			else level = { at: steps.length, step };
		}
		for (const { link, direction: d } of s.links) steps.push(redenominate(link, d));
	}
	// Money of the latest year with prices, taken as today's: nothing is moved, but that rests on the
	// index too, and leaves out what prices did since. Said where no other step says what prices did.
	if (level && !steps.some((s) => s.operation === 'inflate')) steps.splice(level.at, 0, level.step);
	return { ok: true, id: cur, steps };
}

/** Money still in use at `w2`, carried on into `id`'s line where that left it first (leftEarly). */
function passOn(ctx: ConversionContext, cur: CurrencyId, id: CurrencyId, w1: When, w2: When) {
	const on =
		cur !== id && w1 !== 'now' && w2 !== 'now' && w2.year > w1.year
			? ctx.lineage?.passedOn(cur, id, w1.year, w2)
			: undefined;
	return on ?? { id: cur, steps: [] };
}

/**
 * The good that each of these methods keeps, and what it is rated at best: a hectolitre of wheat, or
 * of barley (Babylon's staple), a day's unskilled work, or a head of livestock. One good stands for all prices or incomes: C.
 * An animal's price differed several times over between places: D.
 */
export const KEPT: Partial<Record<ConversionMethod, [CurrencyId, Tier]>> = {
	wheat: ['X-XWT', 'C'],
	barley: ['X-XBL', 'C'],
	labour: ['X-XWG', 'C'],
	sheep: ['X-XOV', 'D'],
	cattle: ['X-XCT', 'D'],
	horses: ['X-XHO', 'D']
};

/** The places standing in for an economy's prices within a step's years (History.places). */
function placesIn(history: History, economy: EconomyId, x: Year, y: Year) {
	const [lo, hi] = x < y ? [x, y] : [y, x];
	const places = (history.places?.[economy] ?? [])
		.filter((p) => p.from <= hi && p.to >= lo)
		.map((p) => ({ ...p, from: Math.max(p.from, lo), to: Math.min(p.to, hi) }));
	return places.length ? { places } : {};
}

/** Why a rate through the metal is C in the methods that want a market rate. */
export const BULLION_NOTE =
	'A rate from the two coins’ weights of silver or gold, not one traders quoted, which could differ.';

/**
 * The metal a currency was money of: its own (Currency.metal), or itself for gold and silver; or,
 * at `when`, the metal its history is quoted in then (the pound before 1789, in silver).
 * Undefined for paper money.
 */
export function metalOf(
	ctx: ConversionContext,
	id: CurrencyId,
	when?: When
): CurrencyId | undefined {
	if (METALS.has(id)) return id;
	const c = ctx.lineage?.currency(id);
	const own = c?.metal ?? (c?.familyOf ? ctx.lineage?.currency(c.familyOf)?.metal : undefined);
	if (own || !when || when === 'now') return own;
	// As fx.ts follows a hub, but only before the series' yearly values: a point filling a year
	// they leave empty (the pound in 1790) doesn't make the money silver for that year alone.
	const s = ctx.history?.fx[id];
	if (s && s.values.length && when.year >= s.start) return undefined;
	// Quoted in silver, but gold in practice (the pound, 1717–1788): gold. Only here, so a pound
	// of 1900 stays paper and the method isn't offered for it.
	if (goldNote(ctx, id, when)) return 'XAU';
	const hub = hubAt(s, when.year);
	return METALS.has(hub) ? hub : undefined;
}

/** The note for valuing `id` by gold at `when` under its gold standard, if that applies. */
function goldNote(ctx: ConversionContext, id: CurrencyId, when?: When): string | undefined {
	const c = ctx.lineage?.currency(id);
	const g = c?.goldStandard;
	if (!g || c.metal || !when || when === 'now') return undefined;
	return g.from <= when.year && when.year <= g.to ? g.note : undefined;
}

/**
 * The metal for method 'metal': the source's, else the target's, else gold (paper money of the
 * gold-standard era is the usual comparison).
 */
export function metalFor(
	ctx: ConversionContext,
	from: CurrencyId,
	to: CurrencyId,
	w1?: When,
	w2?: When
): CurrencyId {
	return metalOf(ctx, from, w1) ?? metalOf(ctx, to, w2) ?? 'XAU';
}

/** No live rate quotes wheat or wages: "now" is their latest year. */
function pricedAt(ctx: ConversionContext, good: CurrencyId, w: When): When {
	if (w !== 'now' || ctx.snapshot.rates[good]) return w;
	const s = ctx.history?.fx[good];
	return s?.values.length ? { year: s.start + s.values.length - 1 } : w;
}

/**
 * Through British prices (R-179), from `a` in use at `w1` to `b` in use at `w2`: pounds at the
 * earlier year's rate, moved with British prices, and exchanged at the later year's. Before that
 * index begins, wheat carries the amount to it, or barley in a year without a price of wheat
 * (handover.ts), at its average price around that year. Where both years are that old, there
 * is no index to hand over to.
 */
function throughBritain(
	ctx: ConversionContext,
	a: CurrencyId,
	b: CurrencyId,
	w1: When,
	w2: When
): Leg {
	if (!ctx.history) return { ok: false, reason: 'history-loading' };
	const { currency: pound, economy } = BRITISH;
	const goods = new Set(Object.values(KEPT).map(([good]) => good));
	if (goods.has(a)) w1 = pricedAt(ctx, a, w1);
	if (goods.has(b)) w2 = pricedAt(ctx, b, w2);
	const [y1, y2] = [yearOf(w1, ctx), yearOf(w2, ctx)];
	const starts = seriesRange(ctx.history.cpi[economy])?.[0];
	const none: Fail = {
		ok: false,
		reason: 'no-price-index',
		economy,
		from: y1,
		to: y2,
		missing: []
	};
	if (starts === undefined) return none;
	const old = (y: Year) => y < starts;
	if ((old(y1) || old(y2)) && Math.max(y1, y2) <= HANDOVER.to) return none;

	const steps: Step[] = [];
	const history = ctx.history;
	/** The grain with a price in `id` then, and the exchange into or out of it. */
	const grainAt = (id: CurrencyId, w: When, out = false) => {
		let failed: Fail | undefined;
		for (const good of GRAINS) {
			const leg = out ? fxAt(ctx, good, id, w, true) : fxAt(ctx, id, good, w, true);
			const hand = leg.ok ? handoverStep(history, good) : undefined;
			if (leg.ok && hand)
				return { ok: true as const, good, steps: atNearbyPrice(history, good, leg.steps), hand };
			if (!leg.ok) failed ??= leg;
		}
		return failed ?? none;
	};
	/** One good for all prices, and England for the rest of the world: rough (D). */
	const keep = (good: CurrencyId, from: Year, to: Year): Step => ({
		operation: 'hold',
		good,
		fromYear: from,
		toYear: to,
		handover: true,
		tier: 'D'
	});
	if (old(y1)) {
		const grain = grainAt(a, w1);
		if (!grain.ok) return grain;
		steps.push(...grain.steps, keep(grain.good, y1, HANDOVER.year), grain.hand);
	} else {
		const there = fxAt(ctx, a, pound, w1, true);
		if (!there.ok) return there;
		steps.push(...there.steps);
	}
	const turn: When = { year: HANDOVER.year };
	const moved = travel(ctx, pound, old(y1) ? turn : w1, old(y2) ? turn : w2);
	if (!moved.ok) return moved;
	// As with US prices: an estimate, unless they are one side's own.
	const own = [a, b].some((id) => ctx.lineage?.currency(id)?.economy === economy);
	steps.push(
		...moved.steps.map((s) =>
			s.operation === 'inflate' && !own
				? { ...s, reference: true, tier: worstTier([s.tier, 'C']) }
				: s
		)
	);
	if (old(y2)) {
		const grain = grainAt(b, w2, true);
		if (!grain.ok) return grain;
		steps.push(reversed(grain.hand), keep(grain.good, HANDOVER.year, y2), ...grain.steps);
	} else {
		const back = fxAt(ctx, pound, b, w2, true);
		if (!back.ok) return back;
		steps.push(...back.steps);
	}
	return { ok: true, id: b, steps };
}

/**
 * By the price of one product (R-149): both sides in the money it is priced in, each in a year with
 * a complete average. "Now" is the last such year, which the step names. C at best: the average's
 * mix of brands and sizes changes.
 */
function reprice(
	req: ConversionRequest,
	ctx: ConversionContext,
	measure: QuantityMeasure,
	w1: When,
	w2: When
): ConversionResult {
	if (!ctx.history) return { ok: false, reason: 'history-loading' };
	const q = quantityPrices(ctx.history, measure, req.from.currency, req.to.currency);
	if (!q) return { ok: false, reason: 'no-quantity-price', measure };
	if (w1 === 'now' && w2 === 'now')
		return {
			ok: true,
			amount: req.amount,
			factor: 1,
			steps: [{ operation: 'identity', currency: q.currency, tier: 'A' }],
			tier: 'A'
		};
	const last = lastPriced(q);
	// Prices that ended long ago say nothing of now.
	if (!q.current && (w1 === 'now' || w2 === 'now'))
		return { ok: false, reason: 'no-quantity-price', measure, year: nowYear(ctx) };
	const [fromYear, toYear] = [w1, w2].map((w) => (w === 'now' ? last : w.year)) as [Year, Year];
	// A year's average isn't a month's price.
	const priceAt = (w: When, year: Year) => (w !== 'now' && w.month ? undefined : priceIn(q, year));
	const fromPrice = priceAt(w1, fromYear);
	if (fromPrice === undefined)
		return { ok: false, reason: 'no-quantity-price', measure, year: fromYear };
	const toPrice = priceAt(w2, toYear);
	if (toPrice === undefined)
		return { ok: false, reason: 'no-quantity-price', measure, year: toYear };
	const factor = toPrice / fromPrice;
	const { currency, place, product, unit, source, basis, digits } = q;
	const tier = q.roughTo !== undefined && Math.min(fromYear, toYear) <= q.roughTo ? 'D' : 'C';
	return {
		ok: true,
		amount: req.amount * factor,
		factor,
		steps: [
			{
				operation: 'reprice',
				measure,
				currency,
				place,
				product,
				unit,
				fromYear,
				toYear,
				fromPrice,
				toPrice,
				factor,
				...(w1 === 'now' || w2 === 'now' ? { latest: last } : {}),
				basis,
				digits,
				sources: [source],
				tier
			}
		],
		tier
	};
}

/**
 * Orchestrates a conversion (docs/spec.md §4.2), in either order:
 * - "inflate then convert" (itc): move the amount through time in the source's own economy
 *   (following its lineage), then convert at the target period's rate.
 * - "convert then inflate" (cti): convert at the source period's rate, then move the result
 *   through time in the target's economy.
 * Or through the reference economy ("ref"): convert to dollars at the source period's rate, move
 * them through time with US prices, then convert at the target period's rate.
 * Or through British prices ("gb"): the same with pounds, with wheat or barley before England's price index
 * begins (throughBritain).
 * Or by weight of metal ("metal"): buy the metal at the source period's rate, keep the ounces,
 * and sell them at the target period's (the bullion bridge, for money older than any price index).
 * Or in wheat ("wheat"): the same with hectolitres of wheat, which says what the money would buy;
 * or in barley ("barley"), where barley was the staple (Babylon).
 * Or in days of work ("labour"): the same with days of unskilled work, which says what it was
 * worth to the people who earned it.
 * Or in sheep, cattle or horses: the same, from the few places and years with a price (scripts/data/sources/livestock.ts).
 * Or by one product ("bread", "rice", "electricity"): see `reprice`.
 * Or by household purchasing power ("household"), between two places: see household.ts.
 * A digital asset has no prices of its own to move with: it is kept (`holdAsset`), and exchanged at
 * its price of a day, month or year (`assetRateAt`).
 *
 * A side in the year just ended, where a figure of that year is needed and isn't out, goes by the
 * latest rates and prices, and the result says so (`latestFor`). Not with a digital asset or one
 * product's price, where nothing is filled in.
 */
export function convert(req: ConversionRequest, ctx: ConversionContext): ConversionResult {
	const result = convertDated(req, ctx);
	if (result.ok || ctx.ownFiguresOnly || !ctx.history) return result;
	const kind = YEARLY[result.reason];
	if (!kind || isOut(ctx.history, kind, nowYear(ctx) - 1)) return result;
	const sides = [req.from, req.to];
	if (sides.some((s) => isAsset(s.currency)) || !sides.some((s) => justEnded(s, ctx)))
		return result;
	const asNow = (s: ConversionSideInput): ConversionSideInput => {
		if (!justEnded(s, ctx)) return s;
		const { pin, ...rest } = s;
		return pin ? rest : s;
	};
	const taken = { ...req, from: asNow(req.from), to: asNow(req.to) };
	// The same year on both sides needs no prices, and money without an index has none to rest on.
	const apart = !sides.every((s) => justEnded(s, ctx));
	const priced = apart ? convertDated(taken, { ...ctx, endedAsNow: true }) : undefined;
	const latest = priced?.ok ? priced : convertDated(taken, ctx);
	return latest.ok ? { ...latest, latestFor: nowYear(ctx) - 1 } : result;
}

/** The yearly figures each of these failures is for want of. */
const YEARLY: Partial<Record<ConversionFailure['reason'], 'fx' | 'cpi'>> = {
	'no-history-rate': 'fx',
	'no-price-index': 'cpi'
};

const outIn = new WeakMap<History, Map<string, boolean>>();

/**
 * Whether the rates or prices of `year` are out: at least half the series with a figure for the year
 * before have one. A series without one then has a gap (left out for cause, or ended), which the
 * latest figures don't fill.
 */
function isOut(history: History, kind: 'fx' | 'cpi', year: Year): boolean {
	const known = outIn.get(history) ?? new Map<string, boolean>();
	outIn.set(history, known);
	const key = `${kind}${year}`;
	let out = known.get(key);
	if (out === undefined) {
		const has = (y: Year) =>
			Object.values(history[kind]).filter((s) => s.values[y - s.start] != null).length;
		known.set(key, (out = has(year) * 2 >= has(year - 1)));
	}
	return out;
}

/** `convert`, each side at its own time. */
function convertDated(req: ConversionRequest, ctx: ConversionContext): ConversionResult {
	if (!Number.isFinite(req.amount)) return { ok: false, reason: 'invalid-amount' };
	// Digital assets have their own dated prices, and only the two price methods say anything of them:
	// "inflate then convert" keeps the asset and sells it later, "convert then inflate" sells it at
	// once and moves the proceeds through time with the prices of the money they are in (R-148).
	const asset = [req.from.currency, req.to.currency].find(isAsset);
	if (asset && req.method !== 'itc' && req.method !== 'cti')
		return { ok: false, reason: 'asset-method', currency: asset };
	const w1 = whenOf(req.from, ctx, !!asset);
	const w2 = whenOf(req.to, ctx, !!asset);
	const unvalued = [req.from.currency, req.to.currency].find(
		(id) => ctx.lineage?.currency(id)?.unvalued
	);
	if (unvalued && !(req.from.currency === req.to.currency && sameWhen(w1, w2)))
		return { ok: false, reason: 'no-value', currency: unvalued };
	// Before anything that takes one currency on both sides for the same money: €100 in Germany
	// isn't €100 in Portugal.
	if (req.method === 'household') {
		const [h1, h2] = [householdWhen(req.from, ctx), householdWhen(req.to, ctx)];
		const r = ctx.household?.convert(req, ctx, h1, h2);
		if (!r) return { ok: false, reason: 'history-loading' };
		const early = !sameWhen(w1, h1) || !sameWhen(w2, h2);
		return r.ok && early ? { ...r, latestFor: nowYear(ctx) - 1 } : r;
	}
	if (!asset && !ctx.monthly && [w1, w2].some((w) => w !== 'now' && w.month))
		return { ok: false, reason: 'history-loading' };
	if (isQuantity(req.method)) return reprice(req, ctx, req.method, w1, w2);
	const X = req.from.currency;
	const Z = req.to.currency;
	const family = (id: CurrencyId) => ctx.lineage?.family(id);
	/** Prices in `id` can't tell the month `w` from its year. */
	const priceless = (id: CurrencyId, w: When) => {
		const economy = ctx.lineage?.currency(id)?.economy;
		return w !== 'now' && !!w.month && !!economy && !pricePeriod(ctx.monthly, economy, w).month;
	};
	let monthLost = false;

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
		const travelled = travel(ctx, src.id, w1, w2, family(Z));
		if (!travelled.ok) return travelled;
		monthLost = !sameWhen(w1, w2) && priceless(src.id, w1);
		steps.push(...travelled.steps);
		// The source's own country may have left this money; failing that, the target's.
		const moved = passOn(ctx, travelled.id, X === src.id ? Z : X, w1, w2);
		steps.push(...moved.steps);
		// D9: when the target didn't exist yet, prefer the predecessor in the source's own
		// lineage (DEM for EUR), else the primary one (ECU).
		const tgt = resolveAt(ctx, Z, w2, family(moved.id));
		if (!tgt.ok) return tgt;
		const f = take(fxAt(ctx, moved.id, tgt.id, w2, true));
		if (f) return f;
		steps.push(...invertSteps(tgt.steps));
	} else if (req.method === 'metal' || KEPT[req.method]) {
		// Buy the good then, keep it, sell it later.
		const [good, tier] = KEPT[req.method] ?? [
			// The money actually in use then (MXP of 1800 is the Spanish dollar), else as asked.
			metalOf(ctx, src.id, w1) ?? metalFor(ctx, X, Z, w1, w2),
			'A' as const
		];
		const at = (w: When) => pricedAt(ctx, good, w);
		const bought = take(fxAt(ctx, src.id, good, at(w1)));
		if (bought) return bought;
		const note =
			req.method === 'metal'
				? (goldNote(ctx, X, w1) ?? (metalOf(ctx, X, w1) ? undefined : goldNote(ctx, Z, w2)))
				: undefined;
		if (!sameWhen(w1, w2))
			steps.push({
				operation: 'hold',
				good,
				// The years of the prices used: wheat's and wages' "now" is their latest year.
				fromYear: yearOf(at(w1), ctx),
				toYear: yearOf(at(w2), ctx),
				tier,
				...(note ? { note } : {})
			});
		const tgt = resolveAt(ctx, Z, w2, family(src.id));
		if (!tgt.ok) return tgt;
		const sold = take(fxAt(ctx, good, tgt.id, at(w2)));
		if (sold) return sold;
		steps.push(...invertSteps(tgt.steps));
	} else if (req.method === 'ref') {
		const there = take(fxAt(ctx, src.id, REFERENCE, w1, true));
		if (there) return there;
		const moved = travel(ctx, REFERENCE, w1, w2);
		if (!moved.ok) return moved;
		// Prices of a country that is neither side's: an estimate, however good the index.
		steps.push(
			...moved.steps.map((s) =>
				s.operation === 'inflate' ? { ...s, reference: true, tier: worstTier([s.tier, 'C']) } : s
			)
		);
		const tgt = resolveAt(ctx, Z, w2, family(src.id));
		if (!tgt.ok) return tgt;
		const back = take(fxAt(ctx, REFERENCE, tgt.id, w2, true));
		if (back) return back;
		steps.push(...invertSteps(tgt.steps));
	} else if (req.method === 'gb') {
		const tgt = resolveAt(ctx, Z, w2, family(src.id));
		if (!tgt.ok) return tgt;
		const f = take(throughBritain(ctx, src.id, tgt.id, w1, w2));
		if (f) return f;
		steps.push(...invertSteps(tgt.steps));
	} else {
		const tgt = resolveAt(ctx, Z, w1, family(src.id));
		if (!tgt.ok) return tgt;
		const f = take(fxAt(ctx, src.id, tgt.id, w1, true));
		if (f) return f;
		const travelled = travel(ctx, tgt.id, w1, w2, family(Z));
		if (!travelled.ok) return travelled;
		monthLost =
			!sameWhen(w1, w2) &&
			(priceless(travelled.id, w2) || (src.id === tgt.id && priceless(src.id, w1)));
		steps.push(...travelled.steps);
		const moved = passOn(ctx, travelled.id, Z, w1, w2);
		steps.push(...moved.steps);
		if (moved.id !== Z) {
			const back = resolveAt(ctx, Z, w2, family(moved.id));
			if (!back.ok) return back;
			// Both can be in use in the year of a changeover (the dinars of 1989 and 1990).
			const f = take(fxAt(ctx, moved.id, back.id, w2, true));
			if (f) return f;
			steps.push(...invertSteps(back.steps));
		}
	}

	// spec §4.2: a rate through two coins' weights of metal stands in for a market rate there, so it is
	// C at best. By weight of metal (R-031, R-054) it is what was asked for, and keeps its own tier.
	// Also where one side only reaches the dollar through its metal (a ducat of 1795, through gold's
	// price): a metal parity all the same (R-054). Not the metal itself, whose price is a market one.
	const throughMetal = (s: Step) =>
		s.operation === 'fx' &&
		// What grain cost isn't a rate between two coins.
		!(req.method === 'gb' && GRAINS.some((g) => g === s.from || g === s.to)) &&
		((s.via && METALS.has(s.via)) ||
			(s.basis ?? []).some(
				(b) => b.series === 'fx' && METALS.has(b.key) && b.key !== s.from && b.key !== s.to
			));
	if (['itc', 'cti', 'ref', 'gb'].includes(req.method))
		for (const [i, s] of steps.entries())
			if (s.operation === 'fx' && throughMetal(s) && s.tier < 'C')
				steps[i] = { ...s, tier: 'C', notes: [...(s.notes ?? []), BULLION_NOTE] };
	const shown = steps.filter((s) => s.operation !== 'identity');
	const final: Step[] = shown.length ? shown : [{ operation: 'identity', currency: X, tier: 'A' }];
	const factor = factorOf(final);
	return {
		ok: true,
		amount: req.amount * factor,
		factor,
		steps: final,
		tier: worstTier(final.map((s) => s.tier)) as Tier,
		...(monthLost ? { monthLost } : {})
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

export { isOneToOne } from './convert-now.js';
