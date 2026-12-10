// Reads shipped data and prints source-specific scenario amounts without changing the app.
import { readFileSync } from 'node:fs';
import { convert } from '../../../../../src/lib/domain/convert.ts';
import { Lineage } from '../../../../../src/lib/domain/lineage.ts';
import type {
	Catalog,
	History,
	Monthly,
	RateSnapshot
} from '../../../../../src/lib/domain/types.ts';

const read = <T,>(path: string) => JSON.parse(readFileSync(path, 'utf8')) as T;
const catalog = read<Catalog>('static/data/core/catalog.json');
const history = read<History>('static/data/core/history.json');
const monthly = read<Monthly>('static/data/core/monthly.json');
const snapshot = read<RateSnapshot>('static/data/rates/latest.json');
const lineage = new Lineage(history.lineage, (id) => catalog.currencies.find((c) => c.id === id));

for (const year of [1342, 1347, 1350, 1351, 1352, 1482, 1677, 1700, 1748, 1780, 1903, 1914]) {
	const pin = { year };
	const result = convert(
		{ amount: 1, from: { currency: 'GBP', pin }, to: { currency: 'X-XWG', pin }, method: 'labour' },
		{ history, monthly, snapshot, lineage }
	);
	console.log(year, result.ok ? { workdays: result.amount, tier: result.tier } : result.reason);
}

for (const [comparison, pence] of [
	['Westminster 1347–48 seasonal rates', [3, 2.5]],
	['Westminster 1351–52 rate', [3]],
	["St Paul's observed seasonal schedule", [16, 18]]
] as const) {
	console.log(
		comparison,
		pence.map((dayRate) => 240 / dayRate)
	);
}
