import { describe, expect, it } from 'vitest';
import { history } from '#lib/test/fixtures.js';
import { lineageOf, sourceRuns } from './details.js';

describe('detail citations', () => {
	it('lists a currency’s changeovers, oldest first', () => {
		expect(lineageOf(history, 'EUR').map((l) => l.from)).toEqual(['DEM', 'FRF', 'XEU']);
		expect(lineageOf(history, 'DEM').map((l) => l.to)).toEqual(['EUR']);
	});

	it('merges adjacent segments from one source and tier', () => {
		const runs = sourceRuns(history, {
			start: 1990,
			values: [],
			segments: [
				[1990, 1995, 0, 'B'],
				[1996, 2000, 0, 'B'],
				[2001, 2005, 1, 'A']
			]
		});
		expect(runs.map((r) => [r.from, r.to, r.source.id, r.tier])).toEqual([
			[1990, 2000, 'test-fx', 'B'],
			[2001, 2005, 'test-cpi', 'A']
		]);
	});

	it('lists anchors by the years their spans cover, in order, beside the yearly values', () => {
		const runs = sourceRuns(history, {
			start: 2010,
			values: [1],
			segments: [[2010, 2010, 0, 'B']],
			anchors: [
				{ year: 1405, span: 5, value: 1, tier: 'C', source: 1 },
				{ year: 1415, span: 5, value: 1, tier: 'C', source: 1 },
				{ year: 1346, span: 4, value: 1, tier: 'C', source: 0 },
				{ year: 1697, span: 5, value: 1, tier: 'D', source: 1 }
			]
		});
		expect(runs.map((r) => [r.from, r.to, r.source.id, r.tier])).toEqual([
			[1342, 1350, 'test-fx', 'C'],
			[1400, 1420, 'test-cpi', 'C'],
			[1692, 1702, 'test-cpi', 'D'],
			[2010, 2010, 'test-fx', 'B']
		]);
	});
});
