/**
 * Per-currency summary for browsing (docs/spec.md S4–S5): which years have data, at what reliability,
 * and each currency's predecessors and successors. Derived from the committed catalog, history
 * and rate snapshot by running the app's own conversion code, so a card shows exactly what a
 * conversion would get. Small (a few KB gzipped), so the browse dialog needn't load the history.
 *
 * Run after build-catalog and build-history: `pnpm data:summary`.
 */
import { readFileSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { Worker, parentPort, workerData } from 'node:worker_threads';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { type ConversionContext, convert } from '../../src/lib/domain/convert.js';
import { Lineage } from '../../src/lib/domain/lineage.js';
import { SLIDER_FIRST_YEAR, yearOf } from '../../src/lib/domain/period.js';
import type {
	Catalog,
	CoverageSpan,
	Currency,
	CurrencySummary,
	GoodsMethod,
	History,
	LineageLink,
	RateSnapshot,
	Summary,
	Tier,
	Year
} from '../../src/lib/domain/types.js';
import { firstYear } from '../../src/lib/data/catalog.js';
import {
	type CoverageSeries,
	GOODS_METHODS,
	seriesResult
} from '../../src/lib/data/coverage-series.js';
import { KEYED, KeptResults, Reads, summaryInputs, type Worked } from './summary-reuse.js';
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
	snapshot: RateSnapshot,
	/** Only these currencies (the others still take part in their conversions). */
	only?: ReadonlySet<string>,
	/** Told each currency before it is worked out. */
	onStart?: (id: string) => void
): Omit<Summary, 'version' | 'generatedAt'> {
	const byId = new Map(catalog.currencies.map((c) => [c.id, c]));
	const lineage = new Lineage(history.lineage, (id) => byId.get(id));
	const ctx: ConversionContext = { snapshot, history, lineage, ownFiguresOnly: true };
	const now = yearOf(snapshot.date);

	// A currency known by several codes converts with each year's (AFA in 1990, AFN today).
	/** Each year's tier by `series`, from the first year the slider shows up to last year. */
	const sweep = (c: Currency, series: CoverageSeries) => {
		const tiers: (Tier | null)[] = [];
		for (let y = SLIDER_FIRST_YEAR; y < now; y++) {
			const r = seriesResult(series, c, y, ctx);
			tiers.push(r.ok ? r.tier : null);
		}
		return spans(tiers, SLIDER_FIRST_YEAR);
	};

	/**
	 * Each of a currency's own years by a method of the years before price indices (convert.ts),
	 * valued today in US dollars, in the years its prices and rate to the dollar leave empty: all of
	 * them for the denarius, the florin's before 1532.
	 */
	const byGoods = (c: Currency, covered: Set<number>) => {
		const from = firstYear(c);
		if (from === undefined) return undefined;
		const to = Math.min(c.validTo ?? now - 1, now - 1);
		const out: Partial<Record<GoodsMethod, CoverageSpan[]>> = {};
		for (const method of GOODS_METHODS) {
			const tiers: (Tier | null)[] = [];
			for (let y = from; y <= to; y++) {
				if (covered.has(y)) {
					tiers.push(null);
					continue;
				}
				const r = seriesResult(method, c, y, ctx);
				tiers.push(r.ok ? r.tier : null);
			}
			const s = spans(tiers, from);
			if (s.length) out[method] = s;
		}
		return Object.keys(out).length ? out : undefined;
	};

	/**
	 * A commodity's first year with figures: the first in which it converts, by any method, to
	 * another commodity or a currency then in use. From 5000 BCE (astronomical -4999).
	 */
	const firstFigures = (c: Currency): Year | undefined => {
		const others = catalog.currencies.filter((o) => o.id !== c.id);
		for (let y = -4999; y < now; y++) {
			const then = others.filter(
				(o) =>
					(o.validFrom === undefined || o.validFrom <= y) &&
					(o.validTo === undefined || y <= o.validTo)
			);
			for (const o of then)
				for (const method of ['cti', 'itc'] as const) {
					const r = convert(
						{
							amount: 1,
							from: { currency: c.id, pin: { year: y } },
							to: { currency: o.id, pin: { year: y } },
							method
						},
						ctx
					);
					if (r.ok) return y;
				}
		}
		return undefined;
	};

	const currencies: Record<string, CurrencySummary> = {};
	// Its own codes, for one known by several; their changeovers aren't other currencies.
	const codesOf = (c: (typeof catalog.currencies)[number]) =>
		new Set(c.eras ? c.eras.map((e) => e.id) : [c.id]);
	// Another currency as listed: an earlier code by its currency's entry.
	const entryOf = (id: string) => byId.get(id)?.familyOf ?? id;
	for (const c of catalog.currencies) {
		if (only && !only.has(c.id)) continue;
		onStart?.(c.id);
		const own = codesOf(c);
		const links = (
			f: (id: string) => Iterable<LineageLink>,
			main: 'primary' | 'primarySuccessor'
		) =>
			[...own]
				.flatMap((id) => [...f(id)])
				// Both stayed in use: neither replaced the other.
				.filter((l) => !l.alongside)
				.sort(byRelevance(main));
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
		// failing that, for a currency that has ended, in its own last years: the Confederate
		// dollar's prices are known though nothing replaced it. Only years its index has.
		const prices = sweep(c, 'prices');
		const fx = c.id === 'USD' ? [] : sweep(c, 'fx');
		const covered = new Set(
			[...prices, ...fx].flatMap(([a, b]) => Array.from({ length: b - a + 1 }, (_, i) => a + i))
		);
		const goods = byGoods(c, covered);
		const first =
			c.validFrom === undefined && c.validTo === undefined ? firstFigures(c) : undefined;
		currencies[c.id] = {
			prices,
			fx,
			...(goods ? { goods } : {}),
			...(predecessors.length ? { predecessors } : {}),
			...(successors.length ? { successors } : {}),
			...(splits.length ? { splits } : {}),
			...(first !== undefined ? { firstFigures: first } : {})
		};
	}
	return { currencies };
}

/** Below this many currencies, starting workers takes longer than they save. */
const FEW = 60;

/**
 * Those `ids` worked out, across worker threads if there are many: every currency is converted in
 * every year, which takes a while on one thread.
 */
async function workOut(ids: string[]): Promise<Record<string, Worked>> {
	if (ids.length <= FEW) return workOutHere(ids);
	// Eight take about as long as four, competing with each other, and use 70% more processor time.
	const n = Math.max(1, Math.min(availableParallelism(), 4));
	// Dealt out in turn, so slow currencies (the oldest, converted over the most years) spread.
	const shares = Array.from({ length: n }, (_, i) => ids.filter((_, j) => j % n === i));
	const parts = await Promise.all(
		shares.map(
			(share) =>
				new Promise<Record<string, Worked>>((done, fail) => {
					const w = new Worker(new URL(import.meta.url), { workerData: { summaryShare: share } });
					w.once('message', done);
					w.once('error', fail);
					w.once('exit', (code) => code && fail(new Error(`summary worker exited with ${code}`)));
				})
		)
	);
	return Object.assign({}, ...parts) as Record<string, Worked>;
}

function workOutHere(ids: string[]): Record<string, Worked> {
	const { catalog, history, snapshot } = summaryInputs(read);
	const reads = new Reads();
	const { currencies } = buildSummary(
		catalog,
		reads.watch('history', history, KEYED),
		reads.watch('snapshot', snapshot, ['rates']),
		new Set(ids),
		(id) => reads.start(id)
	);
	return Object.fromEntries(
		ids.map((id) => [id, { result: currencies[id]!, reads: reads.of(id) }])
	);
}

/** In a worker of workOut: its share. Not any worker thread: tests run in them too. */
const share = (workerData as { summaryShare?: string[] } | null)?.summaryShare;

async function main() {
	const inputs = summaryInputs(read);
	const kept = new KeptResults(
		resolve(root, '.cache/build-state/summary'),
		inputs,
		process.argv.includes('--force')
	);
	const ids = inputs.catalog.currencies.map((c) => c.id);
	const stale = ids.filter((id) => !kept.get(id));
	if (stale.length) kept.add(await workOut(stale));
	const summary = { currencies: Object.fromEntries(ids.map((id) => [id, kept.get(id)!])) };
	const out = resolve(root, 'static/data/core/summary.json');
	const { changed } = writeDataFile<Summary>(out, 'summary', summary);
	const n = Object.values(summary.currencies);
	console.log(
		`${changed ? 'Wrote' : 'Unchanged:'} summary for ${n.length} currencies, ${stale.length} worked out again ` +
			`(${n.filter((s) => s.prices.length).length} with price data, ` +
			`${n.filter((s) => s.fx.length).length} with exchange rates) → static/data/core/summary.json`
	);
}

if (share) parentPort!.postMessage(workOutHere(share));
else if (import.meta.url === `file://${process.argv[1]}`) await main();
