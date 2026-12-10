// Run with pnpm exec tsx from the repository root after capturing the two public responses.
// Arguments default to the research cache filenames. Changes exist only in memory.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { mergeRates, type ProviderRates } from '../../../../../src/lib/data/rates/merge.ts';
import { FRANKFURTER } from '../../../../../src/lib/data/rates/providers.ts';
import { convert } from '../../../../../src/lib/domain/convert.ts';
import { Lineage } from '../../../../../src/lib/domain/lineage.ts';
import type {
	Catalog,
	ConversionRequest,
	ConversionResult,
	History,
	RateSnapshot
} from '../../../../../src/lib/domain/types.ts';

const read = <T,>(path: string) => JSON.parse(readFileSync(path, 'utf8')) as T;
const openSource = {
	id: 'rate-sudan-trial',
	name: 'Rate Sudan parallel USD, research replay',
	url: 'https://www.ratesudan.com/en/data',
	license: 'CC BY 4.0'
};
interface SudanRecord {
	date: string;
	buy: number;
	sell: number;
}
const [
	frankfurterFile = '.cache/research/R-008/frankfurter.body',
	sudanFile = '.cache/research/R-008/sdg-api.body'
] = process.argv.slice(2);
const frankfurter = read<{ date: string; quote: string; rate: number }[]>(frankfurterFile);
const sudan = read<{ unit: string; license: string; rates: { parallel: { USD: SudanRecord } } }>(
	sudanFile
);
const quote = sudan.rates.parallel.USD;
assert.equal(sudan.license, 'https://creativecommons.org/licenses/by/4.0/');
assert.equal(sudan.unit, 'SDG per 1 unit of currency');
assert.ok(
	Number.isFinite(quote.buy) &&
		Number.isFinite(quote.sell) &&
		quote.buy > 0 &&
		quote.sell >= quote.buy
);
const midpoint = (quote.buy + quote.sell) / 2;
const catalog = read<Catalog>('static/data/core/catalog.json');
const history = read<History>('static/data/core/history.json');
const bundled = read<RateSnapshot>('static/data/rates/latest.json');
const lineage = new Lineage(history.lineage, (id) => catalog.currencies.find((c) => c.id === id));
const wanted = new Set(
	catalog.currencies.filter((c) => c.validTo === undefined && c.kind !== 'account').map((c) => c.id)
);
const primary: ProviderRates = {
	source: FRANKFURTER,
	tier: 'A',
	rates: new Map(frankfurter.map((r) => [r.quote, { perUsd: r.rate, date: r.date }]))
};
const candidate: ProviderRates = {
	source: openSource,
	tier: 'C',
	rates: new Map([['SDG', { perUsd: midpoint, date: quote.date }]])
};
const opts = { wanted, previous: bundled, today: quote.date, now: quote.date + 'T12:42:20Z' };
const base = mergeRates({ ...opts, providers: [primary] }).snapshot;
const reordered = mergeRates({ ...opts, providers: [candidate, primary] });
const sdg = reordered.snapshot.rates.SDG!;
assert.match(sdg.note!, /official rate/);
console.log(
	'Unchanged merge logic mislabels the proposed provider',
	sdg,
	reordered.warnings.filter((w) => w.startsWith('SDG'))
);
for (const id of Object.keys(base.rates)) {
	if (id !== 'SDG') assert.deepEqual(reordered.snapshot.rates[id], base.rates[id], id);
}
assert.equal(Object.keys(reordered.snapshot.rates).length, Object.keys(base.rates).length);
const trial = {
	...reordered.snapshot,
	rates: {
		...reordered.snapshot.rates,
		SDG: {
			...sdg,
			tier: 'C' as const,
			note: 'Indicative parallel-market midpoint, derived from the published buy and sell quotes.'
		}
	}
};
const run = (s: RateSnapshot, input: ConversionRequest) =>
	convert(input, { history, lineage, snapshot: s });
const concise = (r: ConversionResult) => (r.ok ? [r.amount, r.tier] : [r.reason]);
const pin = { year: 2025 };
for (const input of [
	{ amount: 100, from: { currency: 'USD' }, to: { currency: 'SDG' }, method: 'cti' },
	{ amount: 10000, from: { currency: 'SDG' }, to: { currency: 'USD' }, method: 'cti' },
	{ amount: 100, from: { currency: 'GBP' }, to: { currency: 'SDG' }, method: 'itc' },
	{ amount: 100, from: { currency: 'USD', pin }, to: { currency: 'SDG', pin }, method: 'cti' }
] as const) {
	const before = run(base, input);
	const after = run(trial, input);
	console.log(JSON.stringify(input), concise(before), concise(after));
	if ('pin' in input.from) assert.deepEqual(before, after);
}
console.log(
	'Snapshot count',
	Object.keys(base.rates).length,
	'history',
	history.version,
	'bundled',
	bundled.date
);
