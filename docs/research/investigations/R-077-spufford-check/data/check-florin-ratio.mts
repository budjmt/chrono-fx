// R-077: the app's florin in sterling, step by step, and with the proposed gold:silver points.
// Reads the committed data and changes it in memory only. Run from the repository root:
//   pnpm exec tsx docs/research/investigations/R-077-spufford-check/data/check-florin-ratio.mts
// It needs the data as it was at 1aac62f5 (history-b6709f643017), before the ratios were adopted.
import { readFileSync, writeFileSync } from 'node:fs';
import { convert } from '../../../../../src/lib/domain/convert.ts';
import { Lineage } from '../../../../../src/lib/domain/lineage.ts';
import type { Catalog, History, RateSnapshot } from '../../../../../src/lib/domain/types.ts';

const read = <T,>(path: string) => JSON.parse(readFileSync(path, 'utf8')) as T;
const BASELINE = 'history-b6709f643017';
const catalog = read<Catalog>('static/data/core/catalog.json');
const now = read<History>('static/data/core/history.json');
if (now.version !== BASELINE) throw new Error(`Needs ${BASELINE}, found ${now.version}`);
const snapshot = read<RateSnapshot>('static/data/rates/latest.json');

const OZ = 31.1034768;
const FLORIN = 3.499; // g fine gold, the app's
const pennyAt = (y: number) => OZ / now.fx.GBP!.anchors!.find((a) => Math.abs(a.year - y) <= a.span)!.value / 240;
/** Pence for a florin to a gold:silver ratio, at the app's penny. Points: year, span, ratio. */
const fromPence = (y: number, d: number) => (d * pennyAt(y)) / FLORIN;
const NOBLE = (80 * pennyAt(1351)) / (120 * 0.9948 * 0.06479891);
const POINTS: [number, number, number][] = [
	[1292, 0, fromPence(1292, 30)],
	[1307, 0, fromPence(1307, 34)],
	[1309, 0, fromPence(1309, (600 * 240) / 4070)],
	[1314, 0, fromPence(1314, 37.5)]
];
// Tested and not proposed: England's noble of 1351 over 1351–1374 (FLORIN-REPORT.md, finding 6).
const LATER: [number, number, number][] = [[1362.5, 11.5, NOBLE]];

// The revised proposal: Venice's grosso (2.1 g, the app's) and the gros tournois (3.93 g, Schäfer 1911, p. 122*)
// in place of England's two weakest points, 1307 and 1309 (FLORIN-REPORT.md, "Evidence from outside England").
const GROSSI_24 = (24 * 2.1) / FLORIN;
const REVISED: [number, number, number][] = [
	[1292, 0, fromPence(1292, 30)],
	[1302, 0, (12 * 3.93) / FLORIN],
	[1309, 0, GROSSI_24],
	[1314, 0, fromPence(1314, 37.5)],
	[1317, 0, GROSSI_24],
	[1322, 1, GROSSI_24]
];

function patched(withLater: boolean, points = POINTS): History {
	const h = structuredClone(now);
	const s = h.fx.XAU!;
	const like = s.anchors!.find((a) => a.year === 1313)!;
	const inRange = (y: number) => (y >= 1285 && y < 1324) || (withLater && y > 1349 && y < 1375);
	s.anchors = [
		...s.anchors!.filter((a) => !inRange(a.year)),
		{ ...like, year: 1287.5, span: 2.5, value: s.anchors!.find((a) => a.year === 1290)!.value },
		...(withLater ? [{ ...like, year: 1350, span: 0, value: s.anchors!.find((a) => a.year === 1362)!.value }] : []),
		...[...points, ...(withLater ? LATER : [])].map(([year, span, r]) => ({ ...like, year, span, value: 1 / r }))
	].sort((a, b) => a.year - b.year);
	return h;
}
const A = patched(false);
const B = patched(true);
const R = patched(false, REVISED);
const rate = (h: History, from: string, to: string, year: number) => {
	const r = convert(
		{ amount: 1, from: { currency: from, pin: { year } }, to: { currency: to, pin: { year } }, method: 'itc' },
		{ snapshot, history: h, lineage: new Lineage(h.lineage, (id) => catalog.currencies.find((c) => c.id === id)) }
	);
	return r.ok ? { v: r.amount, t: r.tier } : undefined;
};
console.log('points', POINTS.map(([y, , r]) => `${y}: ${r.toFixed(2)}`).join(', '), 'noble', NOBLE.toFixed(2));
console.log('revised', REVISED.map(([y, , r]) => `${y}: ${r.toFixed(2)}`).join(', '));
const rows = ['from,to,unit,year,app_now,tier_now,first_proposal,tier_first,change_first_percent,revised,tier_revised,change_revised_percent'];
const pairs: [string, string, string, number][] = [
	['X-XFF', 'GBP', 'pence', 240], ['X-XVD', 'GBP', 'pence', 240], ['X-XBH', 'GBP', 'pence', 240],
	['X-EGM', 'GBP', 'pence', 240], ['X-XVL', 'GBP', 'pence', 240], ['X-XFF', 'X-XLT', 'sous tournois', 20],
	['X-XFF', 'X-XFL', 'soldi', 20], ['X-XFF', 'X-XVD', 'ducats', 1], ['X-XFF', 'X-XVL', 'soldi di piccoli', 20],
	['X-XFF', 'X-XWT', 'hl wheat', 1], ['X-XFF', 'X-XWG', 'days of work', 1], ['X-XLT', 'GBP', 'pence', 240]
];
for (const [f, t, unit, k] of pairs)
	for (const y of [1292, 1296, 1300, 1302, 1305, 1307, 1309, 1314, 1320, 1323, 1325, 1332, 1338, 1344]) {
		const [a, b, c] = [now, A, R].map((h) => rate(h, f, t, y));
		const cell = (x: typeof a) => (x ? [(x.v * k).toFixed(3), x.t] : ['', 'unavailable']);
		const change = (x: typeof a) => (x && a ? (100 * (x.v / a.v - 1)).toFixed(1) : '');
		rows.push([f, t, unit, y, ...cell(a), ...cell(b), change(b), ...cell(c), change(c)].join(','));
	}
const out = 'docs/research/investigations/R-077-spufford-check/data/effect-of-proposal.csv';
writeFileSync(out, rows.join('\n') + '\n');
// Yearly florin in pence, for the checks against quotations.
if (process.argv[2]) writeFileSync(process.argv[2], JSON.stringify(Object.fromEntries(Array.from({ length: 125 }, (_, i) => 1277 + i).map((y) => [y, [now, A, B, R].map((h) => [(rate(h, 'X-XFF', 'GBP', y)?.v ?? NaN) * 240, (rate(h, 'X-XFF', 'X-XLT', y)?.v ?? NaN) * 20])]))));
console.log(rows.join('\n'));
