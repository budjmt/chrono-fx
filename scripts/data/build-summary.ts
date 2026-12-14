/**
 * Per-currency summary for browsing (docs/spec.md S4–S5): which years have data, at what reliability,
 * and each currency's predecessors and successors. Derived from the committed catalog, history
 * and rate snapshot by running the app's own conversion code, so a card shows exactly what a
 * conversion would get. Small (a few KB gzipped), so the browse dialog needn't load the history.
 *
 * Run after build-catalog and build-history: `pnpm data:summary`.
 */
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { convert, type ConversionContext } from '../../src/lib/domain/convert.js';
import { Lineage } from '../../src/lib/domain/lineage.js';
import { SLIDER_FIRST_YEAR, yearOf } from '../../src/lib/domain/period.js';
import type {
	Catalog,
	CoverageSpan,
	CurrencySummary,
	GoodsMethod,
	History,
	LineageLink,
	RateSnapshot,
	Summary,
	Tier,
	Year
} from '../../src/lib/domain/types.js';
import { eraAt, firstYear } from '../../src/lib/data/catalog.js';
import { writeDataFile } from './write.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const read = <T>(p: string) => JSON.parse(readFileSync(resolve(root, p), 'utf8')) as T;

/** Runs of equal tiers, as [from, to, tier]; years without data are left out. */
export function spans(tiers: (Tier | null)[], start: Year): CoverageSpan[] {
	const out: CoverageSpan[] = [];
	tiers.forEach((t, i) => {
		if (t === null) return;
		const y = start + i;
		const last = out.at(-1);
		if (last && last[2] === t && last[1] === y - 1) last[1] = y;
		else out.push([y, y, t]);
	});
	return out;
}

/**
 * Most relevant first: the main link (as a predecessor, the euro's ECU, which it replaced at 1:1,
 * before the eleven national currencies; as a successor, the peseta's euro before Equatorial
 * Guinea's ekwele), then the earliest, then by code.
 */
export const byRelevance =
	(main: 'primary' | 'primarySuccessor' = 'primary') =>
	(a: LineageLink, b: LineageLink) =>
		Number(!!b[main]) - Number(!!a[main]) ||
		a.date.localeCompare(b.date) ||
		a.from.localeCompare(b.from) ||
		a.to.localeCompare(b.to);

export function buildSummary(
	catalog: Catalog,
	history: History,
	snapshot: RateSnapshot
): Omit<Summary, 'version' | 'generatedAt'> {
	const byId = new Map(catalog.currencies.map((c) => [c.id, c]));
	const lineage = new Lineage(history.lineage, (id) => byId.get(id));
	const ctx: ConversionContext = { snapshot, history, lineage };
	const now = yearOf(snapshot.date);

	// A currency known by several codes converts with each year's (AFA in 1990, AFN today).
	type Target = { currency: string; pin?: { year: Year } };
	/** Each year's tier: the first of `to`'s targets that year that converts. */
	const sweep = (id: string, to: (y: Year) => Target[]) => {
		const c = byId.get(id)!;
		const tiers: (Tier | null)[] = [];
		for (let y = SLIDER_FIRST_YEAR; y < now; y++) {
			let tier: Tier | null = null;
			for (const target of to(y)) {
				const r = convert(
					{
						amount: 1,
						from: { currency: eraAt(c, y), pin: { year: y } },
						to: target,
						method: 'itc'
					},
					ctx
				);
				if (r.ok) {
					tier = r.tier;
					break;
				}
			}
			tiers.push(tier);
		}
		return spans(tiers, SLIDER_FIRST_YEAR);
	};

	/**
	 * Each of a currency's own years by `method`, valued today in US dollars: the methods of the
	 * years before price indices (convert.ts), for a card that would otherwise show none.
	 */
	const byGoods = (c: (typeof catalog.currencies)[number]) => {
		const from = firstYear(c);
		if (from === undefined) return undefined;
		const to = Math.min(c.validTo ?? now - 1, now - 1);
		const out: Partial<Record<GoodsMethod, CoverageSpan[]>> = {};
		for (const method of ['metal', 'wheat', 'barley', 'labour'] as const) {
			const tiers: (Tier | null)[] = [];
			for (let y = from; y <= to; y++) {
				const r = convert(
					{
						amount: 1,
						from: { currency: eraAt(c, y), pin: { year: y } },
						to: { currency: 'USD' },
						method
					},
					ctx
				);
				tiers.push(r.ok ? r.tier : null);
			}
			const s = spans(tiers, from);
			if (s.length) out[method] = s;
		}
		return Object.keys(out).length ? out : undefined;
	};

	const lastYears = (c: (typeof catalog.currencies)[number]): Year[] => {
		if (c.validTo === undefined) return [];
		const cpi = c.economy ? history.cpi[c.economy] : undefined;
		let priced = c.validTo;
		while (cpi && priced > cpi.start && cpi.values[priced - cpi.start] == null) priced--;
		return [...new Set([c.validTo, c.validTo - 1, priced])];
	};

	const currencies: Record<string, CurrencySummary> = {};
	// Its own codes, for one known by several; their changeovers aren't other currencies.
	const codesOf = (c: (typeof catalog.currencies)[number]) =>
		new Set(c.eras ? c.eras.map((e) => e.id) : [c.id]);
	// Another currency as listed: an earlier code by its currency's entry.
	const entryOf = (id: string) => byId.get(id)?.familyOf ?? id;
	for (const c of catalog.currencies) {
		const own = codesOf(c);
		const links = (
			f: (id: string) => Iterable<LineageLink>,
			main: 'primary' | 'primarySuccessor'
		) => [...own].flatMap((id) => [...f(id)]).sort(byRelevance(main));
		// Every link, informational ones included (Venezuela's): what a card lists, not what
		// conversions follow.
		const predecessors = [
			...new Set(
				links((id) => history.lineage.filter((l) => l.to === id), 'primary')
					.filter((l) => !own.has(l.from))
					.map((l) => entryOf(l.from))
			)
		];
		// For a currency still in use, the ones that took its place in part of where it was used
		// (the rand's Namibian dollar, sterling's Ceylon rupee): its splits, apart from what it
		// became, which it has none of. The cards list only what it became; the details, both.
		const splits =
			c.validTo !== undefined
				? []
				: [
						...new Set(
							links((id) => history.lineage.filter((l) => l.from === id), 'primarySuccessor')
								.filter((l) => !own.has(l.to))
								.map((l) => entryOf(l.to))
						)
					];
		const successors = [
			...new Set(
				links(
					(id) => history.lineage.filter((l) => l.from === id && c.validTo !== undefined),
					'primarySuccessor'
				)
					.filter((l) => !own.has(l.to))
					.map((l) => entryOf(l.to))
			)
		];
		// An amount of that year, valued today (in the currency's successor if it has ended);
		// failing that, for a currency that has ended, in its own last year: the Rhodesian
		// pound's prices are known though Zimbabwe's after 1980 aren't yet.
		const prices = sweep(c.id, () => [
			{ currency: c.id },
			// Its last year, the one before, or the last with prices (a last year can fall in a
			// gap: Zimbabwe's dollars ended in 2009, their prices in 2007).
			...lastYears(c).map((y) => ({ currency: eraAt(c, y), pin: { year: y } }))
		]);
		// Its exchange rate that year, against the US dollar.
		const fx = c.id === 'USD' ? [] : sweep(c.id, (y) => [{ currency: 'USD', pin: { year: y } }]);
		// With neither, what it can be valued by instead (the ancient currencies).
		const goods = !prices.length && !fx.length ? byGoods(c) : undefined;
		currencies[c.id] = {
			prices,
			fx,
			...(goods ? { goods } : {}),
			...(predecessors.length ? { predecessors } : {}),
			...(successors.length ? { successors } : {}),
			...(splits.length ? { splits } : {})
		};
	}
	return { currencies };
}

if (import.meta.url === `file://${process.argv[1]}`) {
	const summary = buildSummary(
		read<Catalog>('static/data/core/catalog.json'),
		read<History>('static/data/core/history.json'),
		read<RateSnapshot>('static/data/rates/latest.json')
	);
	const out = resolve(root, 'static/data/core/summary.json');
	const { changed } = writeDataFile<Summary>(out, 'summary', summary);
	const n = Object.values(summary.currencies);
	console.log(
		`${changed ? 'Wrote' : 'Unchanged:'} summary for ${n.length} currencies ` +
			`(${n.filter((s) => s.prices.length).length} with price data, ` +
			`${n.filter((s) => s.fx.length).length} with exchange rates) → static/data/core/summary.json`
	);
}
