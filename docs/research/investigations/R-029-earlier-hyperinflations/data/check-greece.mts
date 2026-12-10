// Run audit-greek-months.py first. This uses only the local cache and shipped data.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { peakOf, scalePrices, yearMean } from '../../../../../scripts/data/monthly.ts';
import { convert } from '../../../../../src/lib/domain/convert.ts';
import { pointAt } from '../../../../../src/lib/domain/history.ts';
import { Lineage } from '../../../../../src/lib/domain/lineage.ts';
import { monthNumber, periodOf } from '../../../../../src/lib/domain/period.ts';
import type {
	Catalog,
	History,
	Monthly,
	RateSnapshot
} from '../../../../../src/lib/domain/types.ts';

const read = <T,>(file: string) => JSON.parse(readFileSync(file, 'utf8')) as T;
const catalog = read<Catalog>('static/data/core/catalog.json');
const history = read<History>('static/data/core/history.json');
const monthly = read<Monthly>('static/data/core/monthly.json');
const snapshot = read<RateSnapshot>('static/data/rates/latest.json');
const lineage = new Lineage(history.lineage, (id) => catalog.currencies.find((c) => c.id === id));
const csv = readFileSync('.cache/research/R-029/greece-table-ii.csv', 'utf8').trim().split(/\r?\n/);
const rows = csv.slice(1).map((row) => {
	const [date, , index, circulation] = row.split(',');
	const { year, month } = periodOf(date!);
	return { date, year, month: monthNumber(year, month!), index: Number(index), circulation };
});
assert.equal(rows.length, 48);
assert.equal(rows.filter((row) => row.circulation).length, 46);
assert.equal(monthly.cpi.GR, undefined);
const series = history.cpi.GR!;
const yearly = new Map(
	[1940, 1941, 1944, 1945].map((year) => {
		const point = pointAt(series, year)!;
		return [
			year,
			{ value: point.value, tier: point.tier, source: history.sources[point.source]!.id }
		];
	})
);
const values = new Map(rows.map((row) => [row.month, row.index]));
const candidate = { source: 'agapitides-trial', values, tier: () => 'C' as const };
const scale41 = yearly.get(1941)!.value / yearMean(values, 1941)!;
const scale44 = yearly.get(1944)!.value / yearMean(values, 1944)!;
console.log('1941 and 1944 scales', scale41, scale44, 'ratio', scale41 / scale44);
const combined = scalePrices({ economy: 'GR', from: 1941, to: 1944 }, yearly, [candidate]);
assert.equal(combined, undefined);
console.log('Automatic full-period scale rejected');

// In-year arithmetic only. The 1944 annual index cannot link the two series.
const check = scalePrices({ economy: 'GR', from: 1944, to: 1944 }, yearly, [candidate])!;
console.log('1944 price peak', peakOf(check.points));
const trial = structuredClone(monthly);
const source =
	trial.sources.push({ id: candidate.source, name: 'Agapitides Table II (trial)' }) - 1;
const points = [...check.points.values()];
trial.cpi.GR = {
	start: '1944-01',
	values: points.map((point) => point.value),
	segments: points.map((point, i) => [i, i, source, point.tier])
};
const seemhn = readFileSync(new URL('greece-seemhn-months.csv', import.meta.url), 'utf8')
	.trim()
	.split(/\r?\n/)
	.slice(1, 13);
const officialRates = seemhn.map((row) => Number(row.split(',')[8]) || null);
assert.equal(officialRates.filter((rate) => rate !== null).length, 9);
const officialSource =
	trial.sources.push({
		id: 'seemhn-1941-official-trial',
		name: 'SEEMHN GR3C_M (trial)'
	}) - 1;
trial.fx['X-GRR'] = {
	start: '1941-01',
	values: officialRates,
	segments: officialRates.flatMap((rate, i) => (rate === null ? [] : [[i, i, officialSource, 'C']]))
};
function run(data: Monthly, from: string, start: string, to: string, end: string) {
	const result = convert(
		{
			amount: 100,
			from: { currency: from, pin: periodOf(start) },
			to: { currency: to, pin: periodOf(end) },
			method: 'cti'
		},
		{ history, monthly: data, snapshot, lineage }
	);
	return result.ok ? { amount: result.amount, tier: result.tier } : result.reason;
}
const examples = [
	['X-GRR', '1944-09', 'X-GRR', '1944-10'],
	['X-GRR', '1944-10', 'X-GRC', '1944-12'],
	['X-GRR', '1941', 'X-GRC', '1945'],
	['USD', '1941-01', 'X-GRR', '1941-01'],
	['USD', '1941-05', 'X-GRR', '1941-05'],
	['USD', '1941-07', 'X-GRR', '1941-07'],
	['USD', '1944-10', 'X-GRR', '1944-10'],
	['USD', '1944-12', 'X-GRC', '1944-12']
] as const;
for (const [from, start, to, end] of examples) {
	console.log(
		from,
		start,
		to,
		end,
		run(monthly, from, start, to, end),
		run(trial, from, start, to, end)
	);
}
