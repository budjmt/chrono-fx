import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import type { Catalog, Summary } from '../../../src/lib/domain/types.js';
import { ENDINGS } from './endings.js';

const read = <T>(path: string) => JSON.parse(readFileSync(path, 'utf8')) as T;
const catalog = read<Catalog>('static/data/core/catalog.json');
const summary = read<Summary>('static/data/core/summary.json');

describe('ENDINGS', () => {
	it('gives a reason only for a currency that ended with no successor', () => {
		for (const e of ENDINGS) {
			const c = catalog.currencies.find((x) => x.id === e.id);
			expect(c, e.id).toBeDefined();
			expect(c!.validTo, `${e.id} is still current`).toBeDefined();
			expect(summary.currencies[e.id]?.successors ?? [], `${e.id} has a successor`).toEqual([]);
			expect(e.cites.length, `${e.id} cites nothing`).toBeGreaterThan(0);
		}
	});
	it('gives one reason per currency', () => {
		const ids = ENDINGS.map((e) => e.id);
		expect(new Set(ids).size).toBe(ids.length);
	});
});
