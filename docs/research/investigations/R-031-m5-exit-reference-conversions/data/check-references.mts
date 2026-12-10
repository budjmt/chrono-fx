// Run with pnpm exec tsx from the repository root. This reads the shipped history and catalog.
import { readFileSync } from 'node:fs';
import { convert } from '../../../../../src/lib/domain/convert.ts';
import { pointAt } from '../../../../../src/lib/domain/history.ts';
import { Lineage } from '../../../../../src/lib/domain/lineage.ts';
import type {
	Catalog,
	ConversionMethod,
	History,
	RateSnapshot
} from '../../../../../src/lib/domain/types.ts';

const read = <T,>(path: string) => JSON.parse(readFileSync(path, 'utf8')) as T;
const catalog = read<Catalog>('static/data/core/catalog.json');
const history = read<History>('static/data/core/history.json');
const lineage = new Lineage(history.lineage, (id) => catalog.currencies.find((c) => c.id === id));
const snapshot: RateSnapshot = {
	date: '2026-12-07',
	generatedAt: '',
	base: 'USD',
	rates: {},
	sources: []
};

function run(from: string, start: number, to: string, end: number, method: ConversionMethod) {
	const result = convert(
		{
			amount: 1,
			from: { currency: from, pin: { year: start } },
			to: { currency: to, pin: { year: end } },
			method
		},
		{ snapshot, history, lineage }
	);
	return result.ok
		? {
				amount: result.amount,
				tier: result.tier,
				sources: result.steps.flatMap((step) => ('sources' in step ? step.sources : []))
			}
		: { unavailable: result.reason };
}

const references = [
	[1300, 666.48],
	[1400, 660.43],
	[1500, 729.97],
	[1600, 182.99],
	[1700, 129.94],
	[1750, 157.3],
	[1800, 59.7],
	[1900, 89.03]
] as const;
for (const [year, reference] of references) {
	const result = run('GBP', year, 'GBP', 2016, 'itc');
	if (!('amount' in result)) throw new Error('Missing price conversion');
	console.log(year, result, 100 * (result.amount / reference - 1));
}

for (const [f, y, t, z] of [
	['GBP', 1700, 'GBP', 2016],
	['NLG', 1600, 'GBP', 1600],
	['GBP', 1600, 'NLG', 1600],
	['X-XLT', 1700, 'GBP', 1700],
	['X-XFF', 1300, 'GBP', 1300]
] as const) {
	for (const method of ['itc', 'cti', 'metal'] as const)
		console.log(f, y, t, z, method, run(f, y, t, z, method));
}
for (const id of ['GBP', 'NLG']) {
	for (const year of [1583, 1596, 1597, 1599, 1600, 1601, 1603, 1604, 1618, 1619]) {
		const point = pointAt(history.fx[id], year);
		if (!point) throw new Error(`Missing silver point ${id} ${year}`);
		console.log(id, year, 31.1034768 / point.value, history.sources[point.source]!.id, point.tier);
	}
}
console.log(history.version, catalog.version);
