/**
 * Checks the app's yearly prices against the Jordà–Schularick–Taylor Macrohistory database (R-102).
 * Its licence (CC BY-NC-SA 4.0) keeps it out of the shipped data (m0-data-sources.md), so it is used
 * only here: downloaded to the gitignored .cache/sources, never committed.
 *
 * For each of its 18 economies, the change in the app's price level over each span is compared with
 * the database's; a drift of more than 25% fails, unless ACCEPTED explains it.
 * `pnpm data:macrohistory` (after `pnpm data:history`).
 */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { cached } from './sources/fetch.js';
import { readFirstSheet } from './sources/xlsx.js';

const URL = 'https://www.macrohistory.net/app/download/9834512569/JSTdatasetR6.xlsx';
const LIMIT = 0.25;
const SPANS: [number, number][] = [
	[1870, 1900],
	[1900, 1913],
	[1913, 1929],
	[1929, 1950],
	[1950, 1990],
	[1990, 2020],
	[1870, 1950]
];
const ECONOMIES: Record<string, string> = {
	AUS: 'AU',
	BEL: 'BE',
	CAN: 'CA',
	CHE: 'CH',
	DEU: 'DE',
	DNK: 'DK',
	ESP: 'ES',
	FIN: 'FI',
	FRA: 'FR',
	GBR: 'GB',
	IRL: 'IE',
	ITA: 'IT',
	JPN: 'JP',
	NLD: 'NL',
	NOR: 'NO',
	PRT: 'PT',
	SWE: 'SE',
	USA: 'US'
};
/** Drifts over the limit that are known, with the task that deals with them. */
const ACCEPTED: Record<string, { span: [number, number]; reason: string }[]> = {
	ES: [
		{
			span: [1870, 1950],
			reason: 'Clio Infra and Macrohistory follow different Spanish series; R-103'
		}
	]
};

const history = JSON.parse(
	readFileSync(resolve(import.meta.dirname, '../../static/data/core/history.json'), 'utf8')
) as { cpi: Record<string, { start: number; values: (number | null)[] }> };

const rows = readFirstSheet(await cached('jst-r6.xlsx', URL));
const header = rows[0]!;
const col = (name: string) => Object.entries(header).find(([, v]) => v === name)?.[0];
const [yc, ic, cc] = [col('year'), col('iso'), col('cpi')];
if (!yc || !ic || !cc) throw new Error('Macrohistory: year, iso or cpi column not found');
const jst = new Map<string, Map<number, number>>();
for (const r of rows.slice(1)) {
	const v = Number(r[cc]);
	if (!r[cc] || !Number.isFinite(v) || v <= 0) continue;
	const m = jst.get(r[ic]!) ?? new Map<number, number>();
	m.set(Math.round(Number(r[yc])), v);
	jst.set(r[ic]!, m);
}

const failures: string[] = [];
let compared = 0;
for (const [iso, e] of Object.entries(ECONOMIES)) {
	const s = history.cpi[e];
	const theirs = jst.get(iso);
	if (!s || !theirs) continue;
	const ours = (y: number) => s.values[y - s.start] ?? undefined;
	for (const [a, b] of SPANS) {
		const [o0, o1, t0, t1] = [ours(a), ours(b), theirs.get(a), theirs.get(b)];
		if (!o0 || !o1 || !t0 || !t1) continue;
		compared++;
		const drift = o1 / o0 / (t1 / t0) - 1;
		if (Math.abs(drift) <= LIMIT) continue;
		const known = ACCEPTED[e]?.find((x) => x.span[0] === a && x.span[1] === b);
		const line = `${e} ${a}–${b}: ${(drift * 100).toFixed(0)}%`;
		if (known) console.log(`  accepted ${line} (${known.reason})`);
		else failures.push(line);
	}
}
console.log(`Macrohistory: ${compared} spans compared, limit ${LIMIT * 100}%`);
if (failures.length) {
	console.error(`✗ ${failures.length} over the limit:\n  ${failures.join('\n  ')}`);
	process.exit(1);
}
console.log('✓ Prices agree with Macrohistory');
