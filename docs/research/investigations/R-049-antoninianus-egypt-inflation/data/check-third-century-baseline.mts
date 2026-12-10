// Read the shipped engine and compare a local specimen without adding an anchor.
import { readFileSync } from 'node:fs';
import { convert } from '../../../../../src/lib/domain/convert.ts';
import { Lineage } from '../../../../../src/lib/domain/lineage.ts';
import type { Catalog, History, RateSnapshot } from '../../../../../src/lib/domain/types.ts';

const read = <T,>(file: string) => JSON.parse(readFileSync(file, 'utf8')) as T;
const catalog = read<Catalog>('static/data/core/catalog.json');
const history = read<History>('static/data/core/history.json');
const snapshot = read<RateSnapshot>('static/data/rates/latest.json');
const lineage = new Lineage(history.lineage, (id) => catalog.currencies.find((c) => c.id === id));
const troyGrams = 31.1034768;

for (const year of [238, 244, 248, 252, 253, 260, 263, 264, 266, 268, 270, 274, 276, 294, 301]) {
	const pin = { year };
	for (const to of ['XAG', 'X-XWT'] as const) {
		const result = convert(
			{
				amount: 100,
				from: { currency: 'X-XRD', pin },
				to: { currency: to, pin },
				method: to === 'XAG' ? 'metal' : 'wheat'
			},
			{ history, snapshot, lineage }
		);
		console.log(
			year,
			to,
			result.ok
				? {
						amount: result.amount * (to === 'XAG' ? troyGrams : 1),
						tier: result.tier
					}
				: result.reason
		);
	}
}
console.log(
	'Ancient inflation episodes',
	history.episodes?.filter((episode) => episode.from < 500)
);
console.log(
	'100 coins, if the core spots represent bulk mass',
	[0.4517, 0.4698].map((f) => 100 * 1.86 * f)
);
