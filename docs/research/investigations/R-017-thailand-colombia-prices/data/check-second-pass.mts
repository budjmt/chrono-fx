// Recomputes every derived figure of R-017's second pass from second-pass-observations.csv, builds the
// proposed runs the way build-history.ts would, and replays conversions in memory on the baseline data.
// Run from the repository root with pnpm exec tsx; add --write to write second-pass-proposed.csv.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { convert } from '../../../../../src/lib/domain/convert.ts';
import { Lineage } from '../../../../../src/lib/domain/lineage.ts';
import type {
	Catalog,
	ConversionMethod,
	History,
	Monthly,
	RateSnapshot
} from '../../../../../src/lib/domain/types.ts';

const BASE = '1dc25318e08e814bb7fdbe156ea898e642c76e68';
const DIR = 'docs/research/investigations/R-017-thailand-colombia-prices/data';
const atBase = <T,>(file: string) =>
	JSON.parse(
		execFileSync('git', ['show', `${BASE}:static/data/${file}`], { maxBuffer: 1 << 28 }).toString()
	) as T;
const catalog = atBase<Catalog>('core/catalog.json');
const history = atBase<History>('core/history.json');
const monthly = atBase<Monthly>('core/monthly.json');
const snapshot = atBase<RateSnapshot>('rates/latest.json');
const lineage = new Lineage(history.lineage, (id) => catalog.currencies.find((c) => c.id === id));
assert.equal(history.version, 'history-793a2fcedad2');

const fields = (line: string) =>
	[...line.matchAll(/"([^"]*)"(?:,|$)|([^,]*)(?:,|$)/g)].map((m) => m[1] ?? m[2] ?? '');
const rows = readFileSync(`${DIR}/second-pass-observations.csv`, 'utf8')
	.trim()
	.split('\n')
	.slice(1)
	.map((line) => {
		const [economy, source, series, , year, period, value] = fields(line);
		return { economy, source, series: series!, year: Number(year), period, value: Number(value) };
	});
const MONTHS = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
const PART = new Set([...MONTHS, 'H1', 'H2']);
/** A source's yearly values for a series. */
const annual = (source: string, series: string) =>
	new Map(
		rows
			.filter((r) => r.source === source && r.series === series && !PART.has(r.period!))
			.map((r) => [r.year, r.value])
	);
const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
const monthlyMean = (source: string, series: string) => {
	const by = new Map<number, number[]>();
	for (const r of rows)
		if (r.source === source && r.series === series && MONTHS.includes(r.period!))
			by.set(r.year, [...(by.get(r.year) ?? []), r.value]);
	return new Map([...by].map(([y, v]) => [y, mean(v)]));
};
const show = (title: string, m: Map<number, number>, d = 2) =>
	console.log(title, [...m].map(([y, v]) => `${y} ${v.toFixed(d)}`).join(', '));
const pct = (a: number, b: number) => `${((b / a - 1) * 100).toFixed(2)}%`;
const changes = (m: Map<number, number>) =>
	[...m].filter(([y]) => m.has(y - 1)).map(([y, v]) => `${y} ${pct(m.get(y - 1)!, v)}`);

console.log('== Colombia');
const league = annual('LON1931', 'League cost of living, 16 towns');
for (const [y, period] of [
	...[1924, 1925, 1926, 1927, 1928, 1929, 1930].map((y) => [y, 'year'] as const),
	[1931, 'Oct'] as const
]) {
	const v = rows.filter(
		(r) => r.series.startsWith('town food cost') && r.year === y && r.period === period
	);
	const printed = period === 'Oct' ? 69 : league.get(y);
	console.log(
		`town mean ${y} ${period}: ${mean(v.map((r) => r.value)).toFixed(2)} (${v.length} towns), League ${printed}`
	);
}
const food = new Map([
	...annual('BR98', '15 foods'),
	...annual('BR110', '15 foods'),
	...annual('BR1939', '15 foods')
]);
show('Banco food', food, 0);
console.log(changes(food).join('; '));
show('Banco food, monthly means', monthlyMean('BR110', '15 foods'));
const bogota = monthlyMean('CON1937', 'Bogotá market food');
show('Contraloría monthly means', bogota);
const bogotaPrinted = annual('CON1939', 'Bogotá market food, annual');
// The printed 1933 mean is 0.2 above the mean of the printed months; the others agree.
for (const [y, v] of bogotaPrinted)
	if (y < 1937)
		assert.ok(Math.abs(bogota.get(y)! - v) < (y === 1933 ? 0.2 : 0.06), `Contraloría ${y}: ${bogota.get(y)} vs ${v}`);
const linked = (bogotaPrinted.get(1937)! * 87.4) / 91.6;
const bogotaRun = new Map([...bogota].filter(([y]) => y < 1937));
bogotaRun.set(1937, linked);
console.log(`Contraloría 1937 on the old basis ${linked.toFixed(2)}`, changes(bogotaRun).join('; '));
const workers = annual('BR1939', "Bogotá workers' cost of living: all items");
console.log('1937→38 workers', changes(workers).join(), 'food', pct(food.get(1937)!, food.get(1938)!));
const co = history.cpi.CO!;
const appCo = new Map(
	[1931, 1932, 1933, 1934, 1935, 1936, 1937, 1938].map((y) => [y, co.values[y - co.start]!])
);
console.log('app', changes(appCo).join('; '));
for (const [name, m] of [
	['Banco', food],
	['Contraloría', bogotaRun],
	['app', appCo]
] as const)
	console.log(`1931→37 ${name} ${pct(m.get(1931)!, m.get(1937)!)}`);
// Sensitivity: food, rents and common goods at the 1936 survey's shares, December 1933 to 1937.
const rents = annual('BR123', 'Bogotá rents').get(1937)! / 104.09;
const goods = annual('BR123', 'Bogotá common goods').get(1937)! / 112.9;
const foodMove = linked / 64.6;
const share = { food: 65.7, rent: 16.2, goods: 5.4 };
const total = share.food + share.rent + share.goods;
const composite = (share.food * foodMove + share.rent * rents + share.goods * goods) / total;
console.log(
	`Dec 1933→1937: food ×${foodMove.toFixed(3)}, rents ×${rents.toFixed(3)}, goods ×${goods.toFixed(3)}, weighted ×${composite.toFixed(3)}`
);

console.log('== Thailand');
const ibrd = annual('IBRD1950', 'Bangkok cost of living');
const huff = annual('HUFF2020', 'Bangkok prices, from Ingram p. 164');
const ALL = 'Bangkok clerical workers, all items';
const un52 = annual('UN1952', ALL);
const un51 = annual('UN1951', ALL);
const un58 = annual('UN1958', ALL);
const un61 = annual('UN1961', ALL);
// The scales that let UN whole numbers be roundings of the IBRD index.
const scale = (un: Map<number, number>) => {
	let [lo, hi] = [0, Infinity];
	for (const [y, v] of ibrd)
		if (un.has(y) && y >= 1944) {
			lo = Math.max(lo, (un.get(y)! - 0.5) / v);
			hi = Math.min(hi, (un.get(y)! + 0.5) / v);
		}
	return [lo, hi] as const;
};
for (const [name, un] of [
	['UN1952', un52],
	['UN1951', un51],
	['UN1958', un58]
] as const) {
	const [lo, hi] = scale(un);
	if (lo > hi) {
		console.log(`${name}: no one scale fits (${lo.toFixed(5)} above ${hi.toFixed(5)})`);
		continue;
	}
	console.log(
		`${name} scale ${lo.toFixed(5)}–${hi.toFixed(5)}`,
		[1938, 1939, 1940, 1941, 1942, 1943]
			.filter((y) => un.has(y))
			.map((y) => `${y} ${((un.get(y)! - 0.5) / hi).toFixed(1)}–${((un.get(y)! + 0.5) / lo).toFixed(1)}`)
			.join(', ')
	);
}
const thaiMonthly = monthlyMean('TSY1955', 'Bangkok low-salaried workman, all items');
show('Thai yearbook means', thaiMonthly);
console.log(changes(thaiMonthly).join('; '));
console.log(
	'Thai yearbook on 1953 = 100:',
	[...thaiMonthly].map(([y, v]) => `${y} ${((v / thaiMonthly.get(1953)!) * 100).toFixed(1)}`).join(', ')
);
const contract = rows.filter((r) => r.source === 'TSY1945' && r.series.startsWith('contract food'));
const item = (y: number) =>
	new Map(contract.filter((r) => r.year === y && !r.series.includes('Total')).map((r) => [r.series, r.value]));
for (const y of [1915, 1937, 1938, 1939, 1940, 1941, 1942, 1943, 1944, 1945]) {
	const printed = contract.find((r) => r.year === y && r.series.includes('Total'))!.value;
	const m = mean([...item(y).values()]);
	console.log(`contract foods ${y}: ${m.toFixed(1)} of ${item(y).size}, printed ${printed}`);
}
const matched = (a: number, b: number) => {
	const common = [...item(a)].filter(([k]) => item(b).has(k));
	const ratios = common.map(([k, v]) => item(b).get(k)! / v);
	const level = mean(common.map(([k]) => item(b).get(k)!)) / mean(common.map(([, v]) => v));
	const geo = Math.exp(mean(ratios.map(Math.log)));
	return `${a}→${b} ${common.length} foods: ratio of means ×${level.toFixed(3)}, geometric ×${geo.toFixed(3)}`;
};
for (const [a, b] of [
	[1938, 1942],
	[1941, 1942],
	[1942, 1943],
	[1943, 1944],
	[1915, 1938]
] as const)
	console.log(matched(a, b));
const th = history.cpi.TH!;
const appTh = (y: number) => th.values[y - th.start]!;
console.log(
	`1915→1938 proxy ×${(appTh(1938) / appTh(1915)).toFixed(3)}, foods ×${(99 / 131).toFixed(3)}`,
	`1931→1938 proxy ×${(appTh(1938) / appTh(1931)).toFixed(3)}, foods ×${(101 / 107).toFixed(3)}`,
	`1938→1941 proxy ×${(appTh(1941) / appTh(1938)).toFixed(3)}, cost of living ×1.310`
);

// The proposed runs, chained as build-history.ts does with chain: 'end'.
const proposed = new Map<string, Map<number, number>>();
const coNew = new Map<number, number>();
for (let y = co.start; y < co.start + co.values.length; y++)
	if (co.values[y - co.start] != null) coNew.set(y, co.values[y - co.start]!);
const k = coNew.get(1937)! / food.get(1937)!;
const move = (food.get(1931)! * k) / coNew.get(1931)!;
for (const y of coNew.keys()) {
	if (y <= 1931) coNew.set(y, coNew.get(y)! * move);
	else if (y <= 1936) coNew.set(y, food.get(y)! * k);
}
console.log(`CO levels to 1931 move ×${move.toFixed(4)}`);
proposed.set('CO', coNew);
const thNew = new Map<number, number>();
for (let y = 1960; y < th.start + th.values.length; y++) thNew.set(y, appTh(y));
for (let y = 1953; y < 1960; y++) thNew.set(y, (appTh(1960) * un61.get(y)!) / un61.get(1960)!);
for (let y = 1948; y < 1953; y++)
	thNew.set(y, (thNew.get(1953)! * thaiMonthly.get(y)!) / thaiMonthly.get(1953)!);
const war = new Map([...ibrd, [1939, 100], [1942, huff.get(1942)!], [1943, 225]]);
for (let y = 1938; y < 1948; y++) thNew.set(y, (thNew.get(1948)! * war.get(y)!) / war.get(1948)!);
for (let y = 1937; y >= 1902; y--) thNew.set(y, (thNew.get(1938)! * appTh(y)) / appTh(1938));
proposed.set('TH', thNew);

const tiers = {
	CO: (y: number) => (y >= 1932 && y <= 1936 ? 'C' : undefined),
	TH: (y: number) => (y < 1938 || y >= 1960 ? undefined : y === 1939 || y === 1943 ? 'D' : y < 1946 ? 'C' : 'B')
};
const SOURCES: Record<string, (y: number) => string> = {
	CO: () => 'banrep-revista',
	TH: (y) => (y < 1948 ? 'ibrd-thailand-1950' : y < 1953 ? 'th-syb-1945-55' : 'un-syb-1961')
};
const tierNow = (e: string, y: number) =>
	history.cpi[e]!.segments.find(([a, b]) => y >= a && y <= b)?.[3] ?? '';
const lines = ['economy,year,app_value,app_tier,proposed_value,proposed_tier,proposed_source,app_change_pct,proposed_change_pct'];
for (const e of ['CO', 'TH'] as const) {
	const now = history.cpi[e]!;
	const next = proposed.get(e)!;
	const old = (y: number) => now.values[y - now.start] ?? undefined;
	const change = (a?: number, b?: number) => (a && b ? ((b / a - 1) * 100).toFixed(2) : '');
	for (const y of e === 'CO' ? [1931, 1932, 1933, 1934, 1935, 1936, 1937, 1938] : Array.from({ length: 24 }, (_, i) => 1937 + i)) {
		const t = tiers[e](y);
		const broken = now.breaks?.includes(y);
		lines.push(
			[e, y, old(y) ?? '', tierNow(e, y), next.get(y)!.toPrecision(6), t ?? tierNow(e, y), t ? SOURCES[e]!(y) : 'unchanged', broken ? '' : change(old(y - 1), old(y)), change(next.get(y - 1), next.get(y))].join(',')
		);
	}
}
const out = `${lines.join('\n')}\n`;
if (process.argv.includes('--write')) writeFileSync(`${DIR}/second-pass-proposed.csv`, out);
assert.equal(readFileSync(`${DIR}/second-pass-proposed.csv`, 'utf8'), out);
console.log(out);

// Replay conversions with the proposed values and tiers.
const changed = structuredClone(history);
for (const e of ['CO', 'TH'] as const) {
	const s = changed.cpi[e]!;
	const next = proposed.get(e)!;
	const seg = s.segments;
	const source = seg[0]!;
	s.values = s.values.map((v, i) => next.get(s.start + i) ?? v);
	s.segments = s.values.map((_, i) => {
		const y = s.start + i;
		const now = seg.find(([a, b]) => y >= a && y <= b) ?? source;
		return [y, y, now[2], tiers[e](y) ?? now[3], now[4]] as (typeof seg)[number];
	});
	if (e === 'TH') delete s.breaks;
}
const run = (from: string, start: number, to: string, end: number, method: ConversionMethod, data: History) => {
	const r = convert(
		{ amount: 100, from: { currency: from, pin: { year: start } }, to: { currency: to, pin: { year: end } }, method },
		{ snapshot, history: data, monthly, lineage }
	);
	return r.ok ? `${r.amount.toPrecision(6)} ${r.tier}` : r.reason;
};
const examples: [string, number, string, number, ConversionMethod][] = [
	['COP', 1931, 'COP', 1932, 'itc'],
	['COP', 1932, 'COP', 1933, 'itc'],
	['COP', 1931, 'COP', 1937, 'itc'],
	['COP', 1929, 'COP', 1938, 'itc'],
	['COP', 1932, 'COP', 2025, 'itc'],
	['COP', 1929, 'COP', 2025, 'itc'],
	['COP', 1932, 'USD', 2025, 'itc'],
	['COP', 1932, 'USD', 2025, 'cti'],
	['THB', 1940, 'THB', 1941, 'itc'],
	['THB', 1941, 'THB', 1942, 'itc'],
	['THB', 1942, 'THB', 1943, 'itc'],
	['THB', 1944, 'THB', 1945, 'itc'],
	['THB', 1944, 'THB', 1949, 'itc'],
	['THB', 1938, 'THB', 2025, 'itc'],
	['THB', 1948, 'THB', 2025, 'itc'],
	['THB', 1953, 'THB', 2025, 'itc'],
	['THB', 1925, 'THB', 2025, 'itc'],
	['THB', 1938, 'USD', 2025, 'itc'],
	['THB', 1938, 'USD', 2025, 'cti']
];
for (const [a, b, c, d, m] of examples)
	console.log(`100 ${a} ${b} → ${c} ${d} ${m}: ${run(a, b, c, d, m, history)} | ${run(a, b, c, d, m, changed)}`);
