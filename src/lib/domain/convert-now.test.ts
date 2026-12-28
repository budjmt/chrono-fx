import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import * as now from './convert-now.js';
import { convert } from './convert.js';
import { Lineage } from './lineage.js';
import type { Catalog, History, RateSnapshot } from './types.js';

const read = <T>(p: string) => JSON.parse(readFileSync(`static/data/${p}`, 'utf8')) as T;

it('converts at today’s rates as the engine does, with and without the history', () => {
	const snapshot = read<RateSnapshot>('rates/latest.json');
	const history = read<History>('core/history.json');
	const catalog = read<Catalog>('core/catalog.json');
	const byId = new Map(catalog.currencies.map((c) => [c.id, c]));
	const lineage = new Lineage(history.lineage, (id) => byId.get(id));
	const live = catalog.currencies.filter((c) => c.validTo === undefined);
	let n = 0;
	for (const method of ['itc', 'cti'] as const)
		for (const a of live)
			for (const b of live) {
				const req = { from: { currency: a.id }, to: { currency: b.id }, method, amount: 7 };
				const quick = now.convert(req, { snapshot });
				if (JSON.stringify(quick) !== JSON.stringify(convert(req, { snapshot })))
					expect(quick).toEqual(convert(req, { snapshot }));
				if (quick.ok && a.issuers.length && b.issuers.length) {
					const full = convert(req, { snapshot, history, lineage });
					if (
						!full.ok ||
						Math.abs(full.factor / quick.factor - 1) > 1e-9 ||
						full.tier !== quick.tier
					)
						expect({ a: a.id, b: b.id, full }).toEqual({ a: a.id, b: b.id, full: quick });
				}
				n++;
			}
	expect(n).toBeGreaterThan(10000);
});
