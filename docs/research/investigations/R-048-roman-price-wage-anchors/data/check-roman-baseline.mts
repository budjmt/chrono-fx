// Replay pinned Roman grain and labour scenarios against shipped data.
import { readFileSync } from 'node:fs';
import { convert } from '../../../../../src/lib/domain/convert.ts';
import { Lineage } from '../../../../../src/lib/domain/lineage.ts';
import type { Catalog, History, RateSnapshot } from '../../../../../src/lib/domain/types.ts';

const read = <T,>(path: string) => JSON.parse(readFileSync(path, 'utf8')) as T;
const catalog = read<Catalog>('static/data/core/catalog.json');
const history = read<History>('static/data/core/history.json');
const snapshot = read<RateSnapshot>('static/data/rates/latest.json');
const lineage = new Lineage(history.lineage, (id) => catalog.currencies.find((c) => c.id === id));

for (const year of [-71, 49, 50, 74, 75, 79, 92, 93, 100, 164, 174, 197, 202, 212, 215, 301]) {
	const pin = { year };
	for (const currency of ['X-XWT', 'X-XWG'] as const) {
		const result = convert(
			{
				amount: 1,
				from: { currency: 'X-XRD', pin },
				to: { currency, pin },
				method: currency === 'X-XWT' ? 'wheat' : 'labour'
			},
			{ history, snapshot, lineage }
		);
		console.log(
			year,
			currency,
			result.ok ? { amount: result.amount, tier: result.tier } : result.reason
		);
	}
}
