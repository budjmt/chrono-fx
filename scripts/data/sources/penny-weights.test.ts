import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parseCsv } from './csv.js';

const FILE =
	'docs/research/investigations/R-044-english-penny-evidence/data/bmc-1893-eadred-eadwig-weights.csv';

/** The median, and the value a quarter and three quarters of the way through the sorted weights. */
function summary(reign: string) {
	const grains = parseCsv(readFileSync(FILE, 'utf8'))
		.filter((r) => r.reign === reign && r.weight_grains !== '')
		.map((r) => Number(r.weight_grains))
		.sort((a, b) => a - b);
	const n = grains.length;
	return {
		n,
		median: (grains[Math.floor((n - 1) / 2)]! + grains[Math.ceil((n - 1) / 2)]!) / 2,
		quartiles: [grains[Math.floor(n / 4)], grains[Math.floor((3 * n) / 4)]]
	};
}

describe('the British Museum’s pennies of Eadred and Eadwig (R-044)', () => {
	it('gives the medians and quartiles that PENNY_STANDARDS uses', () => {
		expect(summary('Eadred')).toEqual({ n: 107, median: 21.5, quartiles: [20.3, 23.0] });
		expect(summary('Eadwig')).toEqual({ n: 32, median: 20.3, quartiles: [18.0, 22.2] });
	});
});
