// R-105: the florin in pence, sous tournois and Florentine soldi, 1320–1380, as the app has it and with the
// proposed points. Changes the committed data in memory only. Run from the repository root:
//   pnpm exec tsx docs/research/investigations/R-105-florin-1324-1374/data/check-florin-lira.mts
// Spufford's quotations (MEMDB, gitignored .cache/research/memdb/spufford/spufford.csv) are a check only.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { convert } from '../../../../../src/lib/domain/convert.ts';
import { Lineage } from '../../../../../src/lib/domain/lineage.ts';
import type { Catalog, History, RateSnapshot } from '../../../../../src/lib/domain/types.ts';

const read = <T,>(path: string) => JSON.parse(readFileSync(path, 'utf8')) as T;
const catalog = read<Catalog>('static/data/core/catalog.json');
const now = read<History>('static/data/core/history.json');
const snapshot = read<RateSnapshot>('static/data/rates/latest.json');
const OZ = 31.1034768;
const FLORIN = 3.499;

const at = (id: string, y: number) => now.fx[id]!.anchors!.find((a) => Math.abs(a.year - y) <= a.span)!.value;
/** The app's ratio as it converts (joined years included): ounces of silver for an ounce of gold. */
const ratioAt = (y: number) => {
	const r = convert(
		{ amount: 1, from: { currency: 'XAU', pin: { year: y } }, to: { currency: 'XAG', pin: { year: y } }, method: 'itc' },
		{ snapshot, history: now, lineage: new Lineage(now.lineage, (id) => catalog.currencies.find((c) => c.id === id)) }
	);
	if (!r.ok) throw new Error(`no ratio for ${y}`);
	return r.amount;
};
const liraAt = (y: number) => OZ / at('X-XFL', y);
/** The gold:silver ratio from the florin's price in soldi and the app's lira. */
const ratioFromSoldi = (y: number, soldi: number) => ((soldi / 20) * liraAt(y)) / FLORIN;
/** The lira's silver from the florin's price in soldi and the app's ratio. */
const liraFromSoldi = (y: number, soldi: number) => (20 * FLORIN * ratioAt(y)) / soldi;

// Proposal A: Florence's ratio for 1350–1374 from the florin's dated price in soldi di piccioli (Zanetti 1775, I,
// pp. 290–291, image-checked: 68 in 1352 and 1353, 69 in 1355, 68¼ in 1370), at the app's lira (Malanima).
// 1356–1369 is joined; Cipolla's 10.7 of 1375 follows. Cipolla's 9.4 is dropped.
const RATIO: [number, number][] = [
	[1352, ratioFromSoldi(1352, 68)],
	[1353, ratioFromSoldi(1353, 68)],
	[1355, ratioFromSoldi(1355, 69)],
	[1370, ratioFromSoldi(1370, 68.25)]
];
// Proposal B: the lira's silver for 1320–1336 from the florin's dated price (Zanetti: 65 7/12 in 1322, 66 1/12 and
// 66 11/12 in 1327, 60 in 1331, 61 and 62 in 1333), at the app's ratio. Malanima's 12.8 g and 14.4 g are dropped
// there. Check: Zanetti's 63¼ of 1319 gives 15.9 g, against Malanima's 16.2 g.
const LIRA: [number, number][] = [
	[1322, liraFromSoldi(1322, 65 + 7 / 12)],
	[1327, liraFromSoldi(1327, 66.5)],
	[1331, liraFromSoldi(1331, 60)],
	[1333, liraFromSoldi(1333, 61.5)]
];
console.log('check 1319', liraFromSoldi(1319, 63.25).toFixed(2), 'g against', liraAt(1319).toFixed(2));

function patched(ratio: boolean, lira: boolean): History {
	const h = structuredClone(now);
	if (ratio) {
		const s = h.fx.XAU!;
		const like = s.anchors!.find((a) => a.year === 1362)!;
		// Joined between the points (the build joins gaps at E; here each year gets its value).
		const pts: [number, number][] = [[1349, ratioAt(1349)], ...RATIO, [1375, ratioAt(1375)]];
		const rAt = (y: number) => {
			const i = pts.findIndex(([py]) => py >= y);
			const [y1, r1] = pts[i];
			if (y1 === y) return r1;
			const [y0, r0] = pts[i - 1];
			return r0 + ((r1 - r0) * (y - y0)) / (y1 - y0);
		};
		s.anchors = [
			...s.anchors!.filter((a) => !(a.year > 1349 && a.year < 1375)),
			...Array.from({ length: 25 }, (_, i) => 1350 + i).map((year) => ({ ...like, year, span: 0, value: 1 / rAt(year) }))
		].sort((a, b) => a.year - b.year);
	}
	if (lira) {
		const s = h.fx['X-XFL']!;
		const like = s.anchors!.find((a) => a.year === 1325)!;
		// The lira has no reach, so every year needs an anchor: 1320–1336 joined between the dated points, from
		// Malanima's 16.2 g of 1319 and held at 1333's figure to 1336.
		const points: [number, number][] = [[1319, liraAt(1319)], ...LIRA, [1336, LIRA[LIRA.length - 1][1]]];
		const gramsIn = (y: number) => {
			const i = points.findIndex(([py]) => py >= y);
			const [y1, g1] = points[i];
			if (y1 === y) return g1;
			const [y0, g0] = points[i - 1];
			return g0 + ((g1 - g0) * (y - y0)) / (y1 - y0);
		};
		s.anchors = [
			...s.anchors!.filter((a) => a.year + a.span < 1320 || a.year - a.span > 1336),
			...Array.from({ length: 17 }, (_, i) => 1320 + i).map((year) => ({ ...like, year, span: 0, value: OZ / gramsIn(year) })),
			// Malanima's anchor for the 1330s spans 1331–1339: his 14.4 g stays for 1337–1339.
			...[1337, 1338, 1339].map((year) => ({ ...like, year, span: 0, value: at('X-XFL', year) }))
		].sort((a, b) => a.year - b.year);
	}
	return h;
}
const versions = { now, ratio: patched(true, false), lira: patched(false, true), both: patched(true, true) };
const rate = (h: History, from: string, to: string, year: number) => {
	const r = convert(
		{ amount: 1, from: { currency: from, pin: { year } }, to: { currency: to, pin: { year } }, method: 'itc' },
		{ snapshot, history: h, lineage: new Lineage(h.lineage, (id) => catalog.currencies.find((c) => c.id === id)) }
	);
	return r.ok ? r.amount : NaN;
};

// Spufford's medians (check only).
const SP = '.cache/research/memdb/spufford/spufford.csv';
const spuff: Record<string, Record<number, number[]>> = { pence: {}, tournois: {}, soldi: {} };
if (existsSync(SP)) {
	const lines = readFileSync(SP, 'utf8').split('\n').slice(1);
	const split = (l: string) => l.match(/("([^"]|"")*"|[^,]*)(,|$)/g)!.map((c) => c.replace(/,$/, '').replace(/^"|"$/g, ''));
	for (const l of lines) {
		const [place, from, , , a, af, b, bf] = split(l);
		const y = Number((from ?? "").slice(0, 4)); // dates may run to the day: "1361.01.12"
		if (!(y >= 1320 && y <= 1380) || a !== 'Florence, florin of') continue;
		const per = Number(bf) / Number(af);
		const key = b === 'England, shilling sterling of' ? 'pence' : b === 'France, tournois, sou of' ? 'tournois' : b === 'Florence, soldo of' && place === 'Florence' ? 'soldi' : '';
		if (key && per > 0) (spuff[key][y] ??= []).push(key === 'pence' ? per * 12 : per);
	}
}
const median = (xs: number[]) => [...xs].sort((a, b) => a - b)[Math.floor((xs.length - 1) / 2)] ?? NaN;
const units = { pence: ['GBP', 240], tournois: ['X-XLT', 20], soldi: ['X-XFL', 20] } as const;
const rows = ['unit,year,spufford_median,app_now,proposal_ratio,proposal_lira,proposal_both'];
const gaps: Record<string, Record<string, number[]>> = {};
for (const [unit, [to, k]] of Object.entries(units))
	for (let y = 1320; y <= 1380; y++) {
		const vals = Object.values(versions).map((h) => rate(h, 'X-XFF', to, y) * k);
		const s = spuff[unit][y] ? median(spuff[unit][y]) : NaN;
		rows.push([unit, y, Number.isNaN(s) ? '' : s.toFixed(2), ...vals.map((v) => v.toFixed(2))].join(','));
		if (!Number.isNaN(s)) {
			const period = y < 1337 ? '1320–1336' : y < 1350 ? '1337–1349' : y < 1375 ? '1350–1374' : '1375–1380';
			Object.keys(versions).forEach((name, i) => ((gaps[`${unit} ${period}`] ??= {})[name] ??= []).push(100 * (vals[i] / s - 1)));
		}
	}
writeFileSync('docs/research/investigations/R-105-florin-1324-1374/data/effect-of-proposal.csv', rows.join('\n') + '\n');
console.log('ratio points', RATIO.map(([y, r]) => `${y}: ${r.toFixed(2)}`).join(', '));
console.log('lira points', LIRA.map(([y, g]) => `${y}: ${g.toFixed(2)} g`).join(', '));
for (const [k, v] of Object.entries(gaps))
	console.log(k.padEnd(22), `n=${v.now.length}`.padEnd(5), Object.entries(v).map(([n, xs]) => `${n} ${median(xs).toFixed(1)}%`).join('  '));
