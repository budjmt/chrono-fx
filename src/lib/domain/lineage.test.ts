import { describe, expect, it } from 'vitest';
import { lineage } from '#lib/test/fixtures.js';
import { Lineage, invertSteps } from './lineage.js';

describe('Lineage.resolve', () => {
	it('keeps a currency that is in use', () => {
		expect(lineage.resolve('DEM', { year: 1990 })).toEqual({ ok: true, id: 'DEM', steps: [] });
	});

	it('follows successors forward at the fixed ratio', () => {
		const r = lineage.resolve('DEM', { year: 2020 });
		expect(r.ok && r.id).toBe('EUR');
		expect(r.ok && r.steps).toMatchObject([
			{ operation: 'redenominate', from: 'DEM', to: 'EUR', rate: 0.5 }
		]);
	});

	it('treats "now" as needing a current currency', () => {
		const r = lineage.resolve('DEM', 'now');
		expect(r.ok && r.id).toBe('EUR');
	});

	it('follows the primary predecessor back (ECU for EUR)', () => {
		const r = lineage.resolve('EUR', { year: 1990 });
		expect(r.ok && r.id).toBe('XEU');
		expect(r.ok && r.steps).toMatchObject([{ from: 'EUR', to: 'XEU', rate: 1 }]);
	});

	it("prefers the other side's own lineage (D9)", () => {
		const r = lineage.resolve('EUR', { year: 1990 }, lineage.family('FRF'));
		expect(r.ok && r.id).toBe('FRF');
		expect(r.ok && r.steps[0]).toMatchObject({ rate: 6.5 });
	});

	it('fails when nothing was in use', () => {
		expect(lineage.resolve('EUR', { year: 1970 })).toEqual({ ok: false, id: 'EUR' });
	});

	it('refuses to guess between several unflagged predecessors', () => {
		const l = new Lineage(
			[
				{ from: 'A', to: 'C', date: '2000', ratio: 1, tier: 'A', source: 's', citation: 'c' },
				{ from: 'B', to: 'C', date: '2000', ratio: 2, tier: 'A', source: 's', citation: 'c' }
			],
			(id) => ({
				id,
				name: id,
				aliases: [],
				minorUnits: 2,
				issuers: [],
				region: 'europe',
				kind: 'national',
				...(id === 'C' ? { validFrom: 2000 } : { validFrom: 1900, validTo: 1999 })
			})
		);
		expect(l.resolve('C', { year: 1950 }).ok).toBe(false);
	});

	it('inverts unit steps', () => {
		const r = lineage.resolve('DEM', { year: 2020 });
		const back = invertSteps(r.ok ? r.steps : []);
		expect(back).toMatchObject([{ from: 'EUR', to: 'DEM', rate: 2 }]);
	});
});

describe('Lineage.family', () => {
	it('includes ancestors and descendants, not siblings', () => {
		expect([...lineage.family('DEM')].sort()).toEqual(['DEM', 'EUR']);
		expect([...lineage.family('EUR')].sort()).toEqual(['DEM', 'EUR', 'FRF', 'XEU']);
	});
});
