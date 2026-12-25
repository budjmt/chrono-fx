/**
 * Household purchasing power (R-063): which of the World Bank's factors (PA.NUS.PRVT.PP) can be used,
 * in what money each is, and how far to trust it. Pure, so the rules can be tested; the download
 * and the writing are in build-household.ts.
 *
 * The World Bank gives local currency per international dollar without naming the currency of each
 * year. It states a whole series in one unit, usually today's (Germany's 1990 is in euros), so the
 * unit is found from its own figures: household spending in local currency over the same spending in
 * US dollars is the rate it used, which must be this app's rate for the money in use that year, in
 * that money or in one it became at a fixed ratio.
 */
import type { HouseholdPlace } from '../../src/lib/domain/household.js';
import type { CurrencyId, EconomyId, Tier, Year } from '../../src/lib/domain/types.js';

/** A figure and its footnote, by "DE:2021". */
export type WdiSeries = ReadonlyMap<string, { value: number; footnote: string }>;

export interface HouseholdInputs {
	/** The factor itself. */
	factor: WdiSeries;
	/** GDP's factor: only to check the household one. Never a stand-in for it. */
	gdpFactor: WdiSeries;
	/** Household spending in local currency, US dollars and international dollars. */
	spendingLocal: WdiSeries;
	spendingUsd: WdiSeries;
	spendingPpp: WdiSeries;
	/** GDP in local currency and US dollars, where spending isn't given. */
	gdpLocal: WdiSeries;
	gdpUsd: WdiSeries;
	places: { code: string; name: string }[];
	/** The money in use in a place in a year. */
	moneyIn: (place: string, year: Year) => CurrencyId | undefined;
	/** A currency and those it became, with old units per unit of each. */
	unitsOf: (id: CurrencyId) => { id: CurrencyId; ratio: number }[];
	/** This app's average market rate, units per US dollar. */
	rate: (id: CurrencyId, year: Year) => number | undefined;
	/** Whether that rate is what people paid, where the World Bank's may be the official one (R-008). */
	isMarket?: (id: CurrencyId, year: Year) => boolean;
	/** This app's own consumer prices for a place, where it has them (never a neighbour's). */
	prices: (place: string, year: Year) => number | undefined;
	/** The place's price index has a break in (from, to]. */
	priceBreak: (place: string, from: Year, to: Year) => boolean;
}

/** How a factor came about, by the World Bank's footnote. */
export const BASES = {
	benchmark: 'measured in an International Comparison Program round',
	annual:
		'from Eurostat and the OECD’s yearly comparison, in a round of the International Comparison Program',
	yearly:
		'from Eurostat and the OECD’s yearly comparison, outside a round of the International Comparison Program',
	between: 'estimated by the International Comparison Program between its rounds',
	extrapolated: 'extrapolated by the World Bank from the nearest round with consumer prices',
	far: 'extrapolated by the World Bank with consumer prices, more than ten years from a round',
	imputed: 'imputed: the economy’s own prices were not collected',
	unnoted: 'published without a note of its method; the economy took part in the 2021 round',
	unstated: 'from the World Bank, which doesn’t say how it was estimated'
} as const;
export type Basis = keyof typeof BASES;

export const REASONS = {
	unpublished: 'the World Bank gives none',
	money: 'no record of which money was in use',
	unit: 'the World Bank’s figure can’t be matched to the money in use then',
	dollars: 'the World Bank’s figure is in US dollars, not in the money in use then',
	unchecked: 'there is nothing to check the World Bank’s unit of money against',
	level:
		'the price level it implies is out of range, so it is likely an error or a rate nobody could get',
	gdp: 'it is more than three times out of line with the World Bank’s factor for the whole economy',
	jump: 'it rests on a year in which it jumped out of line with consumer prices'
} as const;
export type Reason = keyof typeof REASONS;

/** The rounds the World Bank's series is tied to (its footnotes: "ICP benchmark PPP"). */
const ROUNDS: readonly Year[] = [2011, 2017, 2021];
/** Beyond this many years from a round, an extrapolation is rated D. */
const FAR = 10;
/** The World Bank's rate and this app's are the same money within this. */
const SAME_RATE = 1.1;
/** Official and market rates can differ this much where no other unit is anywhere near. */
const SAME_MONEY = 2;
/** The same, where this app's rate is known to be the market's (Libya 2017: 7.91 against 1.39). */
const SAME_MONEY_MARKET = 10;
/** The price level against the United States (factor over market rate). */
const LEVEL = [0.15, 2.2] as const;
const GDP_RANGE = 3;
/** A year's move that differs from consumer prices' by more than this is a break, not a price change. */
const JUMP = 1.25;
/** Prices that doubled in a year: an average over it is rough (spec §6.3). */
const DOUBLED = 2;

const off = (a: number, b: number) => Math.exp(Math.abs(Math.log(a / b)));

const measured = (footnote: string, year: Year) =>
	/^ICP benchmark/.test(footnote) || (/^Eurostat-OECD/.test(footnote) && ROUNDS.includes(year));

/**
 * Economies on the 2021 round's list of participants (World Bank, "ICP 2021 governance", Europe and
 * OECD: https://www.worldbank.org/en/brief/2025/02/27/icp2021-governance, read 2026-12-24) whose
 * figures carry no footnote in the World Development Indicators.
 */
const UNNOTED = new Set(['RO', 'XK']);

/** What a footnote says of a factor. Blank ones are the World Bank's extrapolations from a round. */
export function basisOf(
	place: string,
	footnote: string,
	year: Year,
	anchors: readonly Year[]
): Basis {
	if (/^ICP benchmark/.test(footnote)) return 'benchmark';
	if (/^Eurostat-OECD/.test(footnote)) return ROUNDS.includes(year) ? 'annual' : 'yearly';
	if (/imputed/i.test(footnote)) return 'imputed';
	if (/^ICP time series|^Interpolated PPP$|experimental/.test(footnote)) return 'between';
	if (!anchors.length && UNNOTED.has(place)) return Math.abs(year - 2021) > FAR ? 'far' : 'unnoted';
	const nearest = Math.min(...anchors.map((y) => Math.abs(y - year)));
	if (!Number.isFinite(nearest)) return 'unstated';
	return nearest > FAR ? 'far' : 'extrapolated';
}

const TIERS: Record<Basis, Tier> = {
	benchmark: 'B',
	annual: 'B',
	yearly: 'C',
	between: 'C',
	extrapolated: 'C',
	far: 'D',
	unnoted: 'C',
	imputed: 'D',
	unstated: 'D'
};

type Unit = { ok: true; ratio: number; id: CurrencyId } | { ok: false; reason: Reason };

/** The unit a year's factor is in, and old units per unit of it. */
function unitOf(x: HouseholdInputs, place: string, year: Year, factor: number): Unit {
	const k = `${place}:${year}`;
	const money = x.moneyIn(place, year);
	if (!money) return { ok: false, reason: 'money' };
	const rate = x.rate(money, year);
	const [local, usd] =
		x.spendingLocal.has(k) && x.spendingUsd.has(k)
			? [x.spendingLocal, x.spendingUsd]
			: [x.gdpLocal, x.gdpUsd];
	const [l, u] = [local.get(k)?.value, usd.get(k)?.value];
	if (!rate || !l || !u) return { ok: false, reason: 'unchecked' };
	const used = l / u;
	// One entry per ratio: at par, either name is the same amount.
	const units = x
		.unitsOf(money)
		.filter((a, i, all) => all.findIndex((b) => Math.abs(b.ratio / a.ratio - 1) < 1e-9) === i)
		.map((c) => ({ ...c, off: off(used * c.ratio, rate) }))
		.sort((a, b) => a.off - b.off);
	const [best, next] = units;
	if (!best) return { ok: false, reason: 'unit' };
	if (off(used, 1) < 1.01 && off(rate, 1) > 1.01 && best.off > SAME_RATE)
		return { ok: false, reason: 'dollars' };
	const alone = !next || next.off > best.off * 3;
	const wide = x.isMarket?.(money, year) ? SAME_MONEY_MARKET : SAME_MONEY;
	if (best.off > (alone ? wide : SAME_RATE)) return { ok: false, reason: 'unit' };
	if (next && next.off <= SAME_RATE) return { ok: false, reason: 'unit' };
	// The factor must be in the unit of that spending: exactly, where another unit is close to it.
	const ppp = x.spendingPpp.get(k)?.value;
	const near = units.some((c) => c !== best && off(c.ratio, best.ratio) < 4);
	if (local === x.spendingLocal && ppp) {
		if (off(l / ppp, factor) > (near ? 1.05 : 2.5)) return { ok: false, reason: 'unit' };
	} else if (near) {
		const g = x.gdpFactor.get(k)?.value;
		if (!g || off(g, factor) > 1.4) return { ok: false, reason: 'unit' };
	}
	return { ok: true, ratio: best.ratio, id: best.id };
}

interface Row {
	year: Year;
	value: number;
	basis: Basis;
	tier: Tier;
	/** The later money the World Bank states it in. */
	restated?: CurrencyId;
}

export interface Audited {
	kept: Row[];
	excluded: { year: Year; reason: Reason }[];
}

/** A place's usable factors, and why the others aren't. */
export function auditPlace(x: HouseholdInputs, code: string, first: Year, last: Year): Audited {
	const years = Array.from({ length: last - first + 1 }, (_, i) => first + i);
	const at = (y: Year) => x.factor.get(`${code}:${y}`);
	const anchors = years.filter((y) => at(y) && measured(at(y)!.footnote, y));
	const excluded = new Map<Year, Reason>();
	const rows = new Map<Year, Row>();
	const level = new Map<Year, number>();

	for (const year of years) {
		const f = at(year);
		if (!f) continue;
		const u = unitOf(x, code, year, f.value);
		if (!u.ok) {
			excluded.set(year, u.reason);
			continue;
		}
		const money = x.moneyIn(code, year)!;
		const value = u.ratio === 1 ? f.value : Number((f.value * u.ratio).toPrecision(12));
		const pl = value / x.rate(money, year)!;
		const g = x.gdpFactor.get(`${code}:${year}`)?.value;
		if (pl < LEVEL[0] || pl > LEVEL[1]) excluded.set(year, 'level');
		else if (g && off(f.value, g) > GDP_RANGE) excluded.set(year, 'gdp');
		else {
			const basis = basisOf(code, f.footnote, year, anchors);
			const [a, b] = [x.prices(code, year - 1), x.prices(code, year)];
			const wild = !!a && !!b && b / a > DOUBLED;
			level.set(year, pl);
			rows.set(year, {
				year,
				value,
				basis,
				tier: wild ? 'D' : TIERS[basis],
				...(u.ratio === 1 ? {} : { restated: u.id })
			});
		}
	}

	// A figure with no local series of its own to check, beside one that has (San Marino 2024): kept
	// where the price level carries on.
	for (const year of years) {
		if (excluded.get(year) !== 'unchecked' || !rows.has(year - 1)) continue;
		const [money, before] = [x.moneyIn(code, year), x.moneyIn(code, year - 1)];
		const rate = money && x.rate(money, year);
		const was = rows.get(year - 1)!;
		if (!rate || money !== before || was.restated) continue;
		const f = at(year)!;
		if (off(f.value / rate, level.get(year - 1)!) > JUMP) continue;
		const basis = basisOf(code, f.footnote, year, anchors);
		excluded.delete(year);
		level.set(year, f.value / rate);
		rows.set(year, { year, value: f.value, basis, tier: TIERS[basis] });
	}

	// The World Bank carries a round to other years with consumer prices, against the United States'.
	// Where a year's step disagrees with them, the years that rest on it go: back to the first, on to
	// the last, or to the next round, whichever way they were carried.
	for (const year of years) {
		const [a, b] = [at(year - 1), at(year)];
		const p = [x.prices(code, year - 1), x.prices(code, year)];
		const us = [x.prices('US', year - 1), x.prices('US', year)];
		if (!a || !b || !p[0] || !p[1] || !us[0] || !us[1] || x.priceBreak(code, year - 1, year))
			continue;
		if (off(b.value / a.value, p[1] / p[0] / (us[1] / us[0])) <= JUMP) continue;
		const before = anchors.filter((y) => y < year).at(-1);
		const after = anchors.find((y) => y >= year);
		const drop = years.filter((y) => {
			if (anchors.includes(y)) return false;
			// With no round to go by, the later years are the ones nearest what is published now.
			if (before === undefined) return y < year;
			if (after === undefined) return y >= year;
			return before < y && y < after;
		});
		for (const y of drop) if (rows.delete(y)) excluded.set(y, 'jump');
	}

	return {
		kept: [...rows.values()].sort((a, b) => a.year - b.year),
		excluded: [...excluded]
			.map(([year, reason]) => ({ year, reason }))
			.sort((a, b) => a.year - b.year)
	};
}

/** Runs of consecutive years with the same key. */
export function runs<T>(items: readonly { year: Year; key: T }[]): [Year, Year, T][] {
	const out: [Year, Year, T][] = [];
	for (const { year, key } of items) {
		const last = out.at(-1);
		if (last && last[1] === year - 1 && last[2] === key) last[1] = year;
		else out.push([year, year, key]);
	}
	return out;
}

const BASIS_IDS = Object.keys(BASES) as Basis[];
const REASON_IDS = Object.keys(REASONS) as Reason[];

/** A place as the app reads it. */
export function packPlace(
	name: string,
	a: Audited,
	money: HouseholdPlace['money'],
	prices: EconomyId | undefined
): HouseholdPlace {
	const start = a.kept[0]?.year;
	const end = a.kept.at(-1)?.year;
	const by = new Map(a.kept.map((r) => [r.year, r.value]));
	const rated = a.kept.map((r) => ({
		year: r.year,
		key: `${BASIS_IDS.indexOf(r.basis)}:${r.tier}`
	}));
	const restated = a.kept.flatMap((r) => (r.restated ? [{ year: r.year, key: r.restated }] : []));
	const left = a.excluded.map((e) => ({ year: e.year, key: REASON_IDS.indexOf(e.reason) }));
	return {
		name,
		...(prices ? { prices } : {}),
		money,
		start: start ?? 0,
		values:
			start === undefined
				? []
				: Array.from({ length: end! - start + 1 }, (_, i) => by.get(start + i) ?? null),
		rated: runs(rated).map(([from, to, key]) => {
			const [basis, tier] = key.split(':') as [string, Tier];
			return [from, to, Number(basis), tier];
		}),
		...(restated.length ? { restated: runs(restated) } : {}),
		...(left.length ? { excluded: runs(left) } : {})
	};
}
