// Run with pnpm exec tsx at the repository root. Changes in the trial are in memory only.
import { readFileSync } from 'node:fs';
import { convert } from '../../../../../src/lib/domain/convert.ts';
import { Lineage } from '../../../../../src/lib/domain/lineage.ts';
import type { Catalog, History, RateSnapshot } from '../../../../../src/lib/domain/types.ts';

const read = <T,>(file: string) => JSON.parse(readFileSync(file, 'utf8')) as T;
const catalog = read<Catalog>('static/data/core/catalog.json');
const history = read<History>('static/data/core/history.json');
const snapshot = read<RateSnapshot>('static/data/rates/latest.json');
const lineage = new Lineage(history.lineage, (id) => catalog.currencies.find((c) => c.id === id));

function measure(data: History, year: number, from: string, to: 'X-XWG' | 'X-XWT') {
	const pin = { year };
	const result = convert(
		{
			amount: 10,
			from: { currency: from, pin },
			to: { currency: to, pin },
			method: to === 'X-XWG' ? 'labour' : 'wheat'
		},
		{ history: data, snapshot, lineage }
	);
	return result.ok
		? { amount: to === 'X-XWT' ? result.amount * 100 : result.amount, tier: result.tier }
		: result.reason;
}

for (const year of [-440, -430, -414, -413, -408, -407, -404, -394, -392, -328]) {
	console.log(
		year,
		'wheat litres',
		measure(history, year, 'X-XAR', 'X-XWT'),
		'workdays',
		measure(history, year, 'X-XAR', 'X-XWG')
	);
}

const trial = structuredClone(history);
const labour = trial.fx['X-XWG']!;
const source =
	trial.sources.push({ id: 'trial-ig-i3-475', name: 'IG I³ 475 (research trial)' }) - 1;
labour.anchors = [
	...(labour.anchors ?? []),
	{ year: -408, value: 1, span: 0, tier: 'C', source, hub: 'X-XAR' }
].sort((a, b) => a.year - b.year);
const opened = [];
for (let year = -499; year <= -300; year += 1) {
	const original = measure(history, year, 'X-XAR', 'X-XWG');
	const candidate = measure(trial, year, 'X-XAR', 'X-XWG');
	if (typeof original === 'string' && typeof candidate !== 'string') opened.push(year);
}
console.log(
	'Carpentry trial newly covered annual labels',
	opened.length,
	opened.at(0),
	opened.at(-1)
);
for (const year of [-440, -430, -429, -420, -409, -408, -407]) {
	console.log(year, 'carpentry trial workdays', measure(trial, year, 'X-XAR', 'X-XWG'));
}
