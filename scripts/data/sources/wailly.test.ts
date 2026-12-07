import { describe, expect, it } from 'vitest';
import { LIVRE_GRAMS_PIED, livreAnchors, standards } from './wailly.js';

describe('Wailly’s livre tournois (1857)', () => {
	it('reads pieds, Wailly’s C. marks and his “Idem” rows', () => {
		const list = standards(
			[
				'# a comment',
				'1258|11 487/715',
				'1296-05|16 230/1000 C',
				'1360-06-27|61 13/47',
				'1360-06-27b|82 2/7',
				'1361|24'
			].join('\n')
		);
		expect(list).toHaveLength(4);
		expect(list[0]!.pied).toBeCloseTo(11 + 487 / 715, 9);
		expect(list[1]!.calculated).toBe(true);
		// Both standards of 27 June 1360 at once: their average in livres per ounce.
		const [a, b] = [LIVRE_GRAMS_PIED / (61 + 13 / 47), LIVRE_GRAMS_PIED / (82 + 2 / 7)];
		expect(list[2]!.grams).toBeCloseTo(2 / (1 / a + 1 / b), 9);
		expect(() => standards('1300|12\n1299|12')).toThrow(/out of order/);
		expect(() => standards('1300|twelve')).toThrow(/can't read/);
		// Wailly's "C.S." reads as calculated.
		expect(standards('1438-04-30|32 32/59 CS')[0]!.calculated).toBe(true);
	});

	it('puts a month with no day after a dated row of the same month, as Wailly orders them', () => {
		const [a, b] = standards('1704-05-15|10\n1704-05|20');
		expect(b!.from).toBeGreaterThan(a!.from);
		expect(b!.from).toBeLessThan(1704 + 5 / 12);
	});

	it('agrees with Wailly’s own Table IV: pied 11 487/715 is 17.8487 francs a livre', () => {
		// Table IV p. 204, the row for Louis IX to Louis X: "17 84 8738898".
		expect(LIVRE_GRAMS_PIED / (11 + 487 / 715) / 4.5).toBeCloseTo(17.8487, 4);
	});

	it('averages each year over the time each standard held', () => {
		const list = standards('1300|10\n1300-07|20');
		const [a] = livreAnchors(list).filter((x) => x.year === 1300);
		// Half a year at each: the mean of their livres per ounce.
		const perOunce = (pied: number) => 31.1034768 / (LIVRE_GRAMS_PIED / pied);
		expect(a!.value).toBeCloseTo((perOunce(10) + perOunce(20)) / 2, 1);
	});
});
