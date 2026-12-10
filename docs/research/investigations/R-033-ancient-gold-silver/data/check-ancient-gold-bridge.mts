// Replay both time windows and a single treaty point in memory.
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
const source =
	trial.sources.push({ id: 'aetolian-treaty-trial', name: 'Polybius, treaty payment (trial)' }) - 1;
const series = trial.fx.XAU!;
series.anchors = [
	...(series.anchors ?? []),
	{ year: -188, span: 0, tier: 'D' as const, value: 0.1, source }
].sort((a, b) => a.year - b.year);

function run(data: History, year: number, currency: string) {
	const pin = { year };
	const result = convert(
		{ amount: 1, from: { currency: 'XAU', pin }, to: { currency, pin }, method: 'metal' },
		{ history: data, snapshot, lineage }
	);
	return result.ok ? { amount: result.amount, tier: result.tier } : result.reason;
}

for (const [start, end] of [
	[-199, -46],
	[100, 300]
] as const) {
	const years = Array.from({ length: end - start + 1 }, (_, i) => start + i);
	for (const currency of ['XAG', 'X-XRD', 'X-XAR']) {
		const before = years.filter((y) => typeof run(history, y, currency) !== 'string');
		const after = years.filter((y) => typeof run(trial, y, currency) !== 'string');
		console.log(
			start,
			end,
			currency,
			'available',
			before.length,
			'trial',
			after.length,
			after[0],
			after.at(-1)
		);
	}
}
for (const year of [-201, -200, -199, -189, -188, -187, -46, -45, 99, 100, 300, 301]) {
	console.log(year, run(history, year, 'XAG'), run(trial, year, 'XAG'));
}
for (const currency of ['X-XRD', 'X-XAR']) console.log(-188, currency, run(trial, -188, currency));
