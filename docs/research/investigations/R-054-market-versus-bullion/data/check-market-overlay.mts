// Replay the existing 1600 comparison and a single market anchor in memory only.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { convert } from '../../../../../src/lib/domain/convert.ts';
import { Lineage } from '../../../../../src/lib/domain/lineage.ts';
import type { Catalog, History, RateSnapshot } from '../../../../../src/lib/domain/types.ts';

const read = <T,>(file: string) => JSON.parse(readFileSync(file, 'utf8')) as T;
const catalog = read<Catalog>('static/data/core/catalog.json');
const history = read<History>('static/data/core/history.json');
const snapshot = read<RateSnapshot>('static/data/rates/latest.json');
const lineage = new Lineage(history.lineage, (id) => catalog.currencies.find((c) => c.id === id));
const trial = structuredClone(history);
const quote = 10.4025798398; // R-037, Clio GBP v3 Data!DC723.
const source =
	trial.sources.push({ id: 'clio-market-1600-trial', name: 'Clio GBP v3 (trial)' }) - 1;
const series = trial.fx.NLG!;
const existing = series.anchors ?? [];
series.anchors = [
	{ year: 1600, span: 0, hub: 'GBP', value: quote, source, tier: 'C' as const },
	...existing
].sort((a, b) => a.year - b.year);

function run(data: History, year: number, from: string, to: string, method: 'itc' | 'metal') {
	const pin = { year };
	const result = convert(
		{ amount: 100, from: { currency: from, pin }, to: { currency: to, pin }, method },
		{ history: data, snapshot, lineage }
	);
	if (!result.ok) return result.reason;
	return {
		amount: result.amount,
		tier: result.tier,
		usedTrial: result.steps.some(
			(step) => step.operation === 'fx' && step.sources.includes('clio-market-1600-trial')
		)
	};
}

for (const [year, from, to] of [
	[1599, 'NLG', 'GBP'],
	[1600, 'NLG', 'GBP'],
	[1601, 'NLG', 'GBP'],
	[1600, 'NLG', 'XAG'],
	[1700, 'X-XLT', 'GBP'],
	[1772, 'X-XSD', 'GBP']
] as const) {
	for (const method of ['itc', 'metal'] as const) {
		const original = run(history, year, from, to, method);
		const candidate = run(trial, year, from, to, method);
		if (year !== 1600) assert.deepEqual(candidate, original);
		console.log(year, from, to, method, original, candidate);
	}
}
