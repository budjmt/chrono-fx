/**
 * The digital assets' daily closes (R-148), in a pack of their own: Coin Metrics Community Data,
 * CC BY-NC 4.0, kept apart from the other data (docs/spec.md D8).
 *
 * Each run reads every asset's whole history through the last UTC day that has ended, and compares
 * it with the committed pack. An asset whose answer has a fault (another name, a day missing or
 * twice, a price that isn't positive, an earlier price changed) keeps its committed prices and their
 * last day, and the fault is reported. Corrections are taken with --accept-corrections, once read.
 *
 * Run: pnpm data:assets [--through YYYY-MM-DD] [--accept-corrections]
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ASSET_LICENCE, ASSET_SOURCE, DIGITAL_ASSETS } from '../../src/lib/data/assets.js';
import {
	daysApart,
	pricedDays,
	type AssetPack,
	type AssetSeries
} from '../../src/lib/domain/assets.js';
import { utcStamp } from '../../src/lib/domain/period.js';
import type { Currency } from '../../src/lib/domain/types.js';
import { writeDataFile } from './write.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const PACK = resolve(root, 'static/data/packs/digital-assets.json');
const RAW = resolve(root, '.cache/assets');
const API = 'https://community-api.coinmetrics.io/v4';
const USER_AGENT = 'chrono-fx (data pipeline)';

export interface PriceRow {
	asset: string;
	time: string;
	PriceUSD?: string | null;
}

/**
 * An asset's series from the API's rows, or the faults that keep it from being used. `before` is the
 * committed series: every day of it must be there, at the same price.
 */
export function seriesFrom(
	rows: readonly PriceRow[],
	c: Currency,
	through: string,
	before?: AssetSeries,
	acceptCorrections = false
): { series: AssetSeries; corrections: string[] } | { faults: string[] } {
	const { key, pricesFrom } = c.asset!;
	const faults: string[] = [];
	const corrections: string[] = [];
	const values: number[] = [];
	for (const [i, r] of rows.entries()) {
		const day = r.time.slice(0, 10);
		if (r.asset !== key) faults.push(`${day}: a price of ${r.asset}, not ${key}`);
		if (!/T00:00:00(\.0+)?Z$/.test(r.time)) faults.push(`${r.time}: not a UTC day`);
		if (daysApart(day, through) < 0) faults.push(`${day}: after ${through}, not yet closed`);
		if (daysApart(pricesFrom, day) !== i)
			faults.push(`${day}: a day missing, twice or out of order`);
		const v = Number(r.PriceUSD);
		if (!r.PriceUSD || !Number.isFinite(v) || v <= 0) faults.push(`${day}: price ${r.PriceUSD}`);
		values.push(v);
		if (faults.length) break;
	}
	const series = { key, start: pricesFrom, values };
	if (!rows.length) faults.push('no prices');
	else if (!faults.length) {
		const { last } = pricedDays(series);
		if (last !== through) faults.push(`ends on ${last}, not ${through}`);
		if (before && before.start !== pricesFrom)
			faults.push(`the committed prices start on ${before.start}, not ${pricesFrom}`);
		if (before && before.values.length > values.length)
			faults.push(`fewer days than the ${before.values.length} committed`);
		before?.values.forEach((v, i) => {
			if (i < values.length && v !== values[i])
				corrections.push(`day ${i + 1}: ${v} is now ${values[i]}`);
		});
	}
	if (corrections.length && !acceptCorrections)
		faults.push(`${corrections.length} prices changed at the source`, ...corrections.slice(0, 5));
	return faults.length ? { faults } : { series, corrections };
}

async function get<T>(url: string): Promise<T> {
	const res = await fetch(url, {
		headers: { 'user-agent': USER_AGENT },
		signal: AbortSignal.timeout(120_000)
	});
	if (!res.ok) throw new Error(`${url} → HTTP ${res.status}`);
	return (await res.json()) as T;
}

/** Every page of an asset's closes, also kept as answered (its prices are strings) in .cache/assets. */
async function closes(key: string, through: string): Promise<PriceRow[]> {
	const rows: PriceRow[] = [];
	let url: string | undefined =
		`${API}/timeseries/asset-metrics?assets=${key}&metrics=PriceUSD&frequency=1d&end_time=${through}&page_size=10000&paging_from=start`;
	while (url) {
		const page: { data: PriceRow[]; next_page_url?: string } = await get(url);
		rows.push(...page.data);
		url = page.next_page_url;
	}
	mkdirSync(RAW, { recursive: true });
	writeFileSync(resolve(RAW, `${key}-${through}.json`), JSON.stringify(rows));
	return rows;
}

const yesterday = () =>
	new Date(Date.parse(`${utcStamp().today}T00:00:00Z`) - 86_400_000).toISOString().slice(0, 10);

async function main() {
	const at = process.argv.indexOf('--through');
	const through = at > 0 ? process.argv[at + 1]! : yesterday();
	const accept = process.argv.includes('--accept-corrections');
	const old = existsSync(PACK) ? (JSON.parse(readFileSync(PACK, 'utf8')) as AssetPack) : undefined;

	const assets: AssetPack['assets'] = {};
	let updated = 0;
	try {
		const keys = DIGITAL_ASSETS.map((c) => c.asset!.key);
		const { data: names } = await get<{ data: { asset: string; full_name: string }[] }>(
			`${API}/reference-data/assets?assets=${keys.join(',')}`
		);
		for (const c of DIGITAL_ASSETS) {
			const { key, sourceName } = c.asset!;
			const before = old?.assets[c.id];
			const name = names.find((n) => n.asset === key)?.full_name;
			const r =
				name === sourceName
					? seriesFrom(await closes(key, through), c, through, before, accept)
					: { faults: [`${key} is now “${name}”, not “${sourceName}”`] };
			if ('faults' in r) {
				console.warn(`⚠ ${c.id}: not updated. ${r.faults.join('; ')}`);
				if (before) assets[c.id] = before;
				continue;
			}
			if (r.corrections.length) console.log(`${c.id}: ${r.corrections.length} corrections taken`);
			assets[c.id] = r.series;
			updated++;
		}
	} catch (e) {
		// As with the rates, an unreachable source leaves what there is.
		console.warn(`⚠ Coin Metrics: ${(e as Error).message}`);
		if (old) return console.log('Keeping the committed prices.');
		process.exitCode = 1;
		return;
	}
	if (Object.keys(assets).length !== DIGITAL_ASSETS.length) {
		console.error('✗ An asset has no prices at all; nothing written.');
		process.exitCode = 1;
		return;
	}
	const same = !!old && JSON.stringify(old.assets) === JSON.stringify(assets);
	const { changed, json } = writeDataFile<AssetPack>(PACK, 'digital-assets', {
		sources: [ASSET_SOURCE],
		licence: ASSET_LICENCE,
		through: updated ? through : old!.through,
		retrieved: same ? old.retrieved : utcStamp().today,
		assets
	});
	const days = Object.values(assets).reduce((n, s) => n + s.values.length, 0);
	console.log(
		`${changed ? 'Wrote' : 'Unchanged:'} ${days} closes of ${DIGITAL_ASSETS.length} assets through ${through} (${(json.length / 1024).toFixed(0)} KB)`
	);
}

if (import.meta.url === `file://${process.argv[1]}`) await main();
