/**
 * Household purchasing power (docs/spec.md §4.2, R-063): the amount that buys, in another place, the
 * same household goods and services, from the World Bank's factors (local money per international
 * dollar of household spending). It compares places, not currencies, so each side needs one: a
 * euro buys less in Germany than in Portugal. No exchange rate is used, and nothing stands in for a
 * factor that is missing.
 */
import { priceRatio } from './inflation.js';
import { invertSteps, redenominate, type Lineage } from './lineage.js';
import type { When } from './period.js';
import { worstTier } from './reliability.js';
import type {
	ConversionRequest,
	ConversionResult,
	ConversionSideInput,
	CurrencyId,
	EconomyId,
	History,
	Source,
	Step,
	Tier,
	Year
} from './types.js';

export interface HouseholdPlace {
	name: string;
	/** Its own consumer price index (History.cpi); absent where the app has only a neighbour's. */
	prices?: EconomyId;
	/** The money in use, by year: [from, to, currency]. */
	money: [Year, Year, CurrencyId][];
	/** Units of that year's money per international dollar, from `start`; null: none usable. */
	start: Year;
	values: (number | null)[];
	/** How each came about: [from, to, index in `bases`, tier]. */
	rated: [Year, Year, number, Tier][];
	/** Years the World Bank states in a later money, turned back at the fixed ratio. */
	restated?: [Year, Year, CurrencyId][];
	/** Years left out: [from, to, index in `reasons`]. */
	excluded?: [Year, Year, number][];
}

/** static/data/core/household.json, built by scripts/data/build-household.ts. */
export interface Household {
	version: string;
	generatedAt: string;
	/** The World Bank's release (its "last updated" date). */
	release: string;
	indicator: string;
	/** First and last year with factors; the last stands for now. */
	first: Year;
	last: Year;
	source: Source;
	bases: string[];
	reasons: string[];
	places: Record<string, HouseholdPlace>;
}

export interface HouseholdContext {
	household?: HouseholdKit;
	history?: History;
	lineage?: Lineage;
}

const during = <T extends readonly [Year, Year, ...unknown[]]>(
	spans: readonly T[] | undefined,
	year: Year
): T | undefined => spans?.find(([from, to]) => from <= year && year <= to);

/** The money in use in a place in a year. */
export const moneyIn = (p: HouseholdPlace, year: Year): CurrencyId | undefined =>
	during(p.money, year)?.[2];

/** The year a side stands for: "now" is the latest year with factors. */
export const yearFor = (h: Household, when: When): Year => (when === 'now' ? h.last : when.year);

/**
 * Unit steps from `id`, as asked for at `when`, to the money in use in a place that year; undefined
 * where they aren't one money at a fixed ratio (euros of 2021 in Croatia, which used the kuna).
 */
function toMoneyOf(
	lineage: Lineage,
	id: CurrencyId,
	when: When,
	p: HouseholdPlace,
	year: Year
): { id: CurrencyId; steps: Step[] } | undefined {
	const used = moneyIn(p, year);
	if (used === id) return { id, steps: [] };
	if (used) {
		// Today's euro and the lev of the latest factors, or the mark and the euro of 2000.
		const fixed = lineage.fixedPath(id, used, when);
		if (fixed) return { id: used, steps: fixed };
	}
	const r = lineage.resolve(id, { year }, used ? lineage.family(used) : undefined);
	if (!r.ok) return undefined;
	if (used) return r.id === used ? r : undefined;
	// Before the record of the place's money begins: money it issued, which leads into that.
	const first = p.money[0];
	return first && year < first[0] && lineage.currency(r.id)?.issuers.includes(codeOf.get(p) ?? '')
		? r
		: undefined;
}

/** Each place's code, for checking old money against its issuer. */
const codeOf = new WeakMap<HouseholdPlace, string>();
const known = new WeakSet<Household>();
function learn(h: Household) {
	if (known.has(h)) return;
	for (const [code, p] of Object.entries(h.places)) codeOf.set(p, code);
	known.add(h);
}

/** The places where a side's money was in use, by name: the choice to offer. */
export function placesFor(
	ctx: HouseholdContext,
	side: ConversionSideInput,
	when: When
): { code: string; name: string }[] {
	const { lineage } = ctx;
	const h = ctx.household?.data;
	if (!h || !lineage) return [];
	learn(h);
	const year = yearFor(h, when);
	return Object.entries(h.places)
		.filter(([, p]) => toMoneyOf(lineage, side.currency, when, p, year))
		.map(([code, p]) => ({ code, name: p.name }))
		.sort((a, b) => a.name.localeCompare(b.name));
}

type Fail = Extract<ConversionResult, { ok: false }>;

/** A place's factor for a year, or why there is none. */
function factorIn(
	h: Household,
	p: HouseholdPlace,
	year: Year
): { ok: true; value: number; tier: Tier; text: string } | { ok: false; detail: string } {
	const value = p.values[year - p.start];
	if (year >= p.start && value != null) {
		const [, , basis, tier] = during(p.rated, year)!;
		const later = during(p.restated, year)?.[2];
		return {
			ok: true,
			value,
			tier,
			text: `${h.bases[basis]}${later ? `; published in ${later}, and turned back into the money of the time at the fixed ratio` : ''}`
		};
	}
	const left = during(p.excluded, year);
	const last = p.start + p.values.length - 1;
	return {
		ok: false,
		detail:
			year < h.first
				? `the World Bank’s figures begin in ${h.first}`
				: left
					? `${h.reasons[left[2]]!}${year > last ? ` (its last year with figures here is ${last})` : ''}`
					: year > last
						? `the World Bank’s figures for it end in ${last}`
						: 'the World Bank gives none'
	};
}

/** Follow a place's money forward from `a` to `b`, at the fixed ratios of its changes. */
function changes(lineage: Lineage, a: CurrencyId, b: CurrencyId): Step[] | undefined {
	const steps: Step[] = [];
	const family = lineage.family(b);
	const seen = new Set<CurrencyId>();
	for (let cur = a; cur !== b;) {
		if (seen.has(cur)) return undefined;
		seen.add(cur);
		const link = lineage.next(cur, 'forward', family);
		if (!link) return undefined;
		steps.push(redenominate(link, 'forward'));
		cur = link.to;
	}
	return steps;
}

/** The product of the steps' rates. */
const product = (steps: readonly Step[]) =>
	steps.reduce(
		(f, s) => f * (s.operation === 'redenominate' ? s.rate : 'factor' in s ? s.factor : 1),
		1
	);

/**
 * A ÷ the source place's factor × the target place's, both of one year. Where the sides are in
 * different years, that year is the later one, and the earlier side's amount goes to it (or comes
 * back from it) with its own place's consumer prices: the way the World Bank itself carries a
 * comparison from one year to another. The same year either way, so the reverse gives the amount back.
 */
export function convertHousehold(
	req: ConversionRequest,
	ctx: HouseholdContext,
	w1: When,
	w2: When
): ConversionResult {
	const { history, lineage } = ctx;
	const h = ctx.household?.data;
	if (!h || !history || !lineage) return { ok: false, reason: 'history-loading' };
	learn(h);

	const no = (
		side: 'from' | 'to',
		why: Extract<Fail, { reason: 'no-household' }>['why'],
		more: { place?: string; year?: Year; used?: CurrencyId; detail?: string } = {}
	): Fail => ({
		ok: false,
		reason: 'no-household',
		why,
		side,
		currency: req[side].currency,
		...more
	});

	const read = (side: 'from' | 'to', when: When) => {
		const { place: code, currency } = req[side];
		const year = yearFor(h, when);
		if (when !== 'now' && when.month) return no(side, 'month', { year });
		if (!code)
			return no(side, placesFor(ctx, req[side], when).length ? 'place' : 'no-place', { year });
		const p = h.places[code];
		if (!p) return no(side, 'unknown-place', { place: code });
		const unit = toMoneyOf(lineage, currency, when, p, year);
		if (!unit) {
			const used = moneyIn(p, year);
			return no(side, 'money', { place: p.name, year, ...(used ? { used } : {}) });
		}
		return { ok: true as const, side, code, p, year, unit };
	};
	const from = read('from', w1);
	if (!from.ok) return from;
	const to = read('to', w2);
	if (!to.ok) return to;

	const year = Math.max(from.year, to.year);
	const factors = [];
	for (const s of [from, to]) {
		const f = factorIn(h, s.p, year);
		if (!f.ok) return no(s.side, 'factor', { place: s.p.name, year, detail: f.detail });
		factors.push({ ...f, money: moneyIn(s.p, year)! });
	}
	const [a, b] = factors as [(typeof factors)[0], (typeof factors)[0]];

	/** From a side's own year to the comparison's, in the money of each. */
	const ahead = (s: typeof from, money: CurrencyId): { ok: true; steps: Step[] } | Fail => {
		if (s.year === year) return { ok: true, steps: [] };
		if (!s.p.prices) return no(s.side, 'path', { place: s.p.name, year: s.year, detail: 'prices' });
		const r = priceRatio(history, s.p.prices, { year: s.year }, { year });
		if (!r.ok)
			return {
				ok: false,
				reason: 'no-price-index',
				economy: s.p.prices,
				from: s.year,
				to: year,
				missing: r.missing
			};
		const units = changes(lineage, s.unit.id, money);
		if (!units) return no(s.side, 'path', { place: s.p.name, year: s.year, detail: 'money' });
		return {
			ok: true,
			steps: [
				{
					operation: 'inflate',
					currency: s.unit.id,
					economy: s.p.prices,
					fromYear: s.year,
					toYear: year,
					factor: r.factor,
					sources: r.sources,
					interpolated: r.interpolated,
					...(r.notes.length ? { notes: r.notes } : {}),
					basis: r.basis,
					tier: r.tier
				},
				...units
			]
		};
	};
	const there = ahead(from, a.money);
	if (!there.ok) return there;
	const onward = ahead(to, b.money);
	if (!onward.ok) return onward;
	// The target's way ahead, walked back.
	const back: Step[] = invertSteps(onward.steps).map((s) => {
		if (s.operation !== 'inflate') return s;
		return {
			...s,
			fromYear: s.toYear,
			toYear: s.fromYear,
			factor: 1 / s.factor
		};
	});

	const across = from.year !== to.year;
	const factor = b.value / a.value;
	const tier = worstTier([a.tier, b.tier, ...(across ? (['C'] as Tier[]) : [])]);
	const steps: Step[] = [
		...from.unit.steps,
		...there.steps,
		{
			operation: 'household',
			from: a.money,
			to: b.money,
			fromPlace: from.p.name,
			toPlace: to.p.name,
			year,
			fromFactor: a.value,
			toFactor: b.value,
			factor,
			...(w1 === 'now' || w2 === 'now' ? { latest: true } : {}),
			...(across ? { acrossYears: true } : {}),
			basis: [
				{ place: from.p.name, text: a.text, tier: a.tier },
				...(from.code === to.code ? [] : [{ place: to.p.name, text: b.text, tier: b.tier }])
			],
			sources: [h.source.id],
			tier
		},
		...back,
		...invertSteps(to.unit.steps)
	];
	const total = product(steps);
	return {
		ok: true,
		amount: req.amount * total,
		factor: total,
		steps,
		tier: worstTier(steps.map((s) => s.tier))
	};
}

/** The factors with the code that reads them, loaded together once chosen (docs/spec.md N1). */
export interface HouseholdKit {
	data: Household;
	convert: typeof convertHousehold;
	placesFor: typeof placesFor;
	yearFor: (when: When) => Year;
}
export const kitOf = (data: Household): HouseholdKit => ({
	data,
	convert: convertHousehold,
	placesFor,
	yearFor: (when) => yearFor(data, when)
});
