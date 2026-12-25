/**
 * Build-time fallback rate snapshot (docs/spec.md §6.5). The app fetches live rates in the
 * browser; this snapshot is prerendered into the page and used only when every live
 * provider fails. Refresh it before building a release. There is no scheduled job.
 *
 * Primary: Frankfurter (central-bank blend, tier A).
 * Fallback: fawazahmed0/exchange-api (CC0, CDN-served, tier B), gap-fill only.
 * Sudanese pound: Rate Sudan's parallel market (CC BY 4.0, tier C) before either.
 * Malawi, Yemen, South Sudan, and Sudan if Rate Sudan fails: the World Food Programme's monthly
 * market rates (CC BY 3.0 IGO, tier C), while no more than 100 days old, before the official ones.
 * The rouble used in Transnistria: the Transnistrian Republican Bank (tier A), which alone has it.
 *
 * Writes static/data/rates/latest.json. Exits non-zero (leaving the existing
 * snapshot untouched) if coverage falls below MIN_COVERAGE.
 *
 * Run: pnpm data:rates
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { Catalog, RateSnapshot } from '../../src/lib/domain/types.js';
import { mergeRates, type ProviderRates } from '../../src/lib/data/rates/merge.js';
import { fromPrb, PRB_CURRENCY, previousPrb } from '../../src/lib/data/rates/prb.js';
import { addMonthly } from './monthly.js';
import {
	addSomaliland,
	SOMALILAND_RATE_SOURCE,
	SOMALILAND_SHILLING
} from '../../src/lib/data/rates/somaliland.js';
import { utcStamp } from '../../src/lib/domain/period.js';
import {
	fromFawazahmed0,
	fromFrankfurter,
	fromRateSudan
} from '../../src/lib/data/rates/providers.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const OUT = resolve(root, 'static/data/rates/latest.json');
const CATALOG = resolve(root, 'static/data/core/catalog.json');
const MIN_COVERAGE = 0.8;
const opts = {
	headers: { 'user-agent': 'chrono-fx (rates snapshot script)' },
	timeoutMs: 30_000
};

async function main() {
	const catalog = JSON.parse(readFileSync(CATALOG, 'utf8')) as Catalog;
	const wanted = new Set(
		catalog.currencies
			.filter((c) => c.validTo === undefined && c.kind !== 'account')
			.map((c) => c.id)
	);
	const previous = existsSync(OUT)
		? (JSON.parse(readFileSync(OUT, 'utf8')) as RateSnapshot)
		: undefined;

	const stamp = utcStamp();
	const providers: ProviderRates[] = [];
	try {
		providers.push(await fromRateSudan(fetch, stamp.today, opts));
	} catch (e) {
		console.warn(`⚠ Rate Sudan failed: ${(e as Error).message}`);
	}
	for (const [name, fetcher] of [
		['Frankfurter', fromFrankfurter],
		['fawazahmed0', fromFawazahmed0]
	] as const) {
		try {
			providers.push(await fetcher(fetch, opts));
		} catch (e) {
			console.warn(`⚠ ${name} failed: ${(e as Error).message}`);
		}
	}
	if (!providers.some((p) => !p.market)) {
		console.error('✗ All providers failed; keeping existing snapshot.');
		process.exit(1);
	}

	try {
		providers.push(await fromPrb(fetch, stamp.today, opts));
	} catch (e) {
		console.warn(`⚠ ${(e as Error).message}`);
		const kept = previousPrb(previous?.rates[PRB_CURRENCY], stamp.today);
		if (kept) providers.push(kept);
	}

	const { snapshot, missing, warnings } = mergeRates({
		wanted,
		providers,
		previous,
		...stamp
	});

	// The official rate first; the survey's replaces it.
	const old = addSomaliland(snapshot, stamp.today);
	for (const w of await addMonthly(fetch, snapshot, previous, stamp.today, {
		...opts,
		timeoutMs: 60_000
	}))
		console.warn(`⚠ Market rate of ${w}`);
	if (snapshot.rates[SOMALILAND_SHILLING]?.source === SOMALILAND_RATE_SOURCE.id) {
		if (old) console.warn(`⚠ ${old}`);
	} else snapshot.sources = snapshot.sources.filter((s) => s.id !== SOMALILAND_RATE_SOURCE.id);

	const covered = Object.keys(snapshot.rates).length;
	const coverage = covered / wanted.size;
	const bySource = Object.values(snapshot.rates).reduce<Record<string, number>>((acc, r) => {
		acc[r.source] = (acc[r.source] ?? 0) + 1;
		return acc;
	}, {});

	console.log(`Coverage: ${covered}/${wanted.size} (${(coverage * 100).toFixed(1)}%)`, bySource);
	const none = missing.filter((c) => c !== SOMALILAND_SHILLING);
	if (none.length) console.log(`Missing: ${none.join(' ')}`);
	for (const w of warnings) console.warn(`⚠ ${w}`);

	if (coverage < MIN_COVERAGE) {
		console.error(`✗ Coverage below ${MIN_COVERAGE * 100}%; keeping existing snapshot.`);
		process.exit(1);
	}

	mkdirSync(dirname(OUT), { recursive: true });
	writeFileSync(OUT, JSON.stringify(snapshot) + '\n');
	console.log(`Wrote ${OUT.replace(root + '/', '')}`);
}

await main();
