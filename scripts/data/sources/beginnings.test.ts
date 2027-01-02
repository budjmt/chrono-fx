import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import type { Catalog, Summary } from '../../../src/lib/domain/types.js';
import { BEGINNINGS } from './beginnings.js';
import { ENDINGS } from './endings.js';

const read = <T>(path: string) => JSON.parse(readFileSync(path, 'utf8')) as T;
const { currencies } = read<Catalog>('static/data/core/catalog.json');
const summary = read<Summary>('static/data/core/summary.json');

describe('BEGINNINGS', () => {
	it('gives a cited reason only for a currency with no predecessor', () => {
		for (const b of BEGINNINGS) {
			expect(
				currencies.find((c) => c.id === b.id),
				b.id
			).toBeDefined();
			expect(summary.currencies[b.id]?.predecessors ?? [], `${b.id} has a predecessor`).toEqual([]);
			expect(b.cites.length, `${b.id} cites nothing`).toBeGreaterThan(0);
		}
	});
	it('gives one reason per currency', () => {
		const ids = BEGINNINGS.map((b) => b.id);
		expect(new Set(ids).size).toBe(ids.length);
	});
});

describe('the lineage', () => {
	it('explains every missing predecessor and successor', () => {
		const begun = new Set(BEGINNINGS.map((b) => b.id));
		const ended = new Set(ENDINGS.map((e) => e.id));
		const gaps = currencies.filter((c) => {
			const s = summary.currencies[c.id];
			return (
				(c.validFrom !== undefined && !s?.predecessors?.length && !begun.has(c.id)) ||
				(c.validTo !== undefined && !s?.successors?.length && !ended.has(c.id))
			);
		});
		expect(gaps.map((c) => c.id)).toEqual([]);
	});
});
