// Run with pnpm exec tsx from the repository root. The diagnostic variants are in memory.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { convert } from '../../../../../src/lib/domain/convert.ts';
import { Lineage } from '../../../../../src/lib/domain/lineage.ts';
import type {
	Catalog,
	ConversionMethod,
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

type Example = [from: string, start: number, to: string, end: number, method: ConversionMethod];
function run(input: Example, data = history) {
	const [from, start, to, end, method] = input;
	const result = convert(
		{
			amount: 100,
			from: { currency: from, pin: { year: start } },
			to: { currency: to, pin: { year: end } },
			method
		},
		{ snapshot, history: data, monthly, lineage }
	);
	return result.ok
		? {
				amount: result.amount,
				tier: result.tier,
				prices: result.steps.flatMap((s) => (s.operation === 'inflate' ? [s.economy] : []))
			}
		: { reason: result.reason, ...('missing' in result ? { missing: result.missing } : {}) };
}

const examples: Example[] = [
	['THB', 1938, 'THB', 1941, 'itc'],
	['THB', 1940, 'THB', 1941, 'itc'],
	['THB', 1941, 'THB', 1940, 'cti'],
	['THB', 1941, 'THB', 1942, 'itc'],
	['THB', 1942, 'THB', 1943, 'itc'],
	['THB', 1941, 'THB', 1943, 'itc'],
	['THB', 1943, 'THB', 1941, 'cti'],
	['THB', 1944, 'THB', 1945, 'itc'],
	['THB', 1944, 'THB', 1949, 'itc'],
	['COP', 1931, 'COP', 1932, 'itc'],
	['COP', 1932, 'COP', 1931, 'cti'],
	['COP', 1931, 'COP', 1937, 'itc'],
	['COP', 1932, 'COP', 1937, 'itc'],
	['COP', 1933, 'COP', 1937, 'itc'],
	['COP', 1934, 'COP', 1937, 'itc'],
	['COP', 1935, 'COP', 1937, 'itc'],
	['COP', 1936, 'COP', 1937, 'itc'],
	['COP', 1937, 'COP', 1938, 'itc'],
	['COP', 1931, 'USD', 1932, 'itc'],
	['COP', 1931, 'USD', 1932, 'cti'],
	['COP', 1931, 'USD', 1932, 'ref'],
	['COP', 1931, 'USD', 1931, 'itc']
];

console.log(history.version, catalog.version, monthly.version);
for (const input of examples) console.log('shipped', input.join(' '), run(input));

const withBreak = structuredClone(history);
withBreak.cpi.CO!.breaks = [1932];
const forward: Example = ['COP', 1931, 'COP', 1932, 'itc'];
const reverse: Example = ['COP', 1932, 'COP', 1931, 'cti'];
const later: Example = ['COP', 1931, 'COP', 1933, 'itc'];
assert.deepEqual(run(forward, withBreak), run(forward));
assert.deepEqual(run(reverse, withBreak), run(reverse));
assert.deepEqual(run(later, withBreak), { reason: 'no-price-index', missing: [1932] });
for (const input of [forward, reverse, later])
	console.log('CO break at 1932', input.join(' '), run(input, withBreak));

const co = history.cpi.CO!;
const coFood = structuredClone(history);
const temporary = coFood.cpi.CO!;
temporary.values[1932 - co.start] = co.values[1931 - co.start]! * (57 / 70);
for (const input of [forward, reverse, examples.at(-4)!, examples.at(-3)!, examples.at(-1)!]) {
	console.log('CO single-year sensitivity', input.join(' '), run(input, coFood));
}

// Restore the deposited Clio growth for this interval with the shipped later scale fixed.
const coClio = structuredClone(history);
const clioGrowthFactor = 1 - 18.5840707965 / 100;
const scale = co.values[1932 - co.start]! / (clioGrowthFactor * co.values[1931 - co.start]!);
coClio.cpi.CO!.values = co.values.map((value, index) =>
	value !== null && co.start + index < 1932 ? value * scale : value
);
for (const input of [forward, reverse, examples.at(-4)!, examples.at(-3)!, examples.at(-1)!]) {
	console.log('CO explicit Clio seam', input.join(' '), run(input, coClio));
}
const beforeSeam: Example = ['COP', 1930, 'COP', 1931, 'itc'];
const afterSeam: Example = ['COP', 1937, 'COP', 1938, 'itc'];
assert.deepEqual(run(afterSeam, coClio), run(afterSeam));
assert.ok(Math.abs(run(beforeSeam, coClio).amount! - run(beforeSeam).amount!) < 1e-12);
console.log('CO earlier scale factor for the Clio seam', scale);
