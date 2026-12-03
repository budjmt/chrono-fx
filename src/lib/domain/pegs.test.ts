import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import type { History } from './types.js';
import { repegs } from './pegs.js';

const history = JSON.parse(
	readFileSync(new URL('../../../static/data/core/history.json', import.meta.url), 'utf8')
) as History;
const years = (id: string) => repegs(history, id, 1900, 2025).map((p) => `${p.year} ${p.anchor}`);

describe('repegs', () => {
	it('finds devaluations of a rate held fixed for years', () => {
		expect(years('GBP')).toEqual(['1949 USD', '1967 USD']);
		expect(years('XOF')).toContain('1994 FRF');
	});

	it('ignores a change that was its anchor’s own move, and floating currencies', () => {
		// The CFA franc stayed on the French franc when the franc fell against the dollar in 1969.
		expect(years('XOF')).not.toContain('1969 USD');
		expect(years('USD')).toEqual([]);
		expect(years('JPY').filter((y) => Number(y.slice(0, 4)) > 1980)).toEqual([]);
	});
});
