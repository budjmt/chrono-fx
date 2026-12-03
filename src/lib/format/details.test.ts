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
});
