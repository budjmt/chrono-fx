// Compare the dated letter candidate with the shipped engine without inserting observations.
import { readFileSync } from 'node:fs';
import { convert } from '../../../../../src/lib/domain/convert.ts';
import { Lineage } from '../../../../../src/lib/domain/lineage.ts';
import type { Catalog, History, RateSnapshot } from '../../../../../src/lib/domain/types.ts';

const read = <T,>(path: string) => JSON.parse(readFileSync(path, 'utf8')) as T;
const catalog = read<Catalog>('static/data/core/catalog.json');
const history = read<History>('static/data/core/history.json');
const snapshot = read<RateSnapshot>('static/data/rates/latest.json');
const lineage = new Lineage(history.lineage, (id) => catalog.currencies.find((c) => c.id === id));
const letter = (28 * 160) / 240 / 120;

for (const year of [1300, 1302, 1305, 1306, 1310]) {
	const pin = { year };
	for (const method of ['itc', 'metal'] as const) {
		const result = convert(
			{ amount: 1, from: { currency: 'X-XFF', pin }, to: { currency: 'GBP', pin }, method },
			{ snapshot, history, lineage }
		);
		if (!result.ok) throw new Error(`No ${method} value for ${year}`);
		console.log(
			year,
			method,
			result.amount,
			result.tier,
			'letter pence',
			240 * letter,
			'letter minus app',
			letter - result.amount,
			'percentage',
			100 * (letter / result.amount - 1)
		);
	}
}
