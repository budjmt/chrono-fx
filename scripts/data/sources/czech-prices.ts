/**
 * Czechoslovak prices (R-154, 2026-12-24), from the UN's Statistical Yearbooks, read from the page images. Prague's cost
 * of living for 1929–48, and the state's price index from 1953, joined to the Czech Republic's at 1990. Nothing found
 * covers 1949–52, and the money was exchanged in June 1953, so the two stay apart (CPI_BREAKS).
 */
import { joinTables, STATE_PRICES_NOTE } from './state-prices.js';
import { read, type Citation } from '../cite.js';
import type { YearbookCpi } from './un-yearbooks.js';

const CZECHOSLOVAKIA = joinTables([
	{ at: '1961, table 162, PDF p. 485', from: 1953, join: 1954, values: [100, 97] },
	{
		at: 'issue 14, PDF p. 481',
		from: 1954,
		join: 1959,
		values: [108, 105, 102, 100, 100, 98]
	},
	{ at: 'issue 20, PDF p. 543', from: 1959, join: 1965, values: [100, 99, 98, 99, 100, 100, 102] },
	// Issue 26, PDF p. 613, to 1973, then issue 33, PDF p. 238, both on 1970 = 100.
	{
		at: 'issues 26 and 33',
		from: 1965,
		join: 1980,
		values: [91, 92, 93, 94, 98, 100, 100, 100, 100, 100, 101, 102, 103, 105, 109, 112]
	},
	{
		at: 'issue 37, PDF p. 351',
		from: 1980,
		join: 1989,
		values: [100, 101, 106, 107, 108, 110, 111, 111, 111, 113]
	},
	{ at: 'issue 38, p. 349', from: 1989, values: [113, 124] }
]);

export const CZECH_CPI: YearbookCpi[] = [
	{
		area: 'CZ',
		source: 'un-syb-1948',
		where: 'table 138, p. 367 (cost of living, Prague, 1937 = 100)',
		values: Object.fromEntries(
			[
				...[106, 104, 99, 97, 96, 95, 98, 99, 100, 105],
				...[115, 141, 165, 179, 177, 178, 188, 341, 326, 322]
			].map((v, i) => [1929 + i, v])
		),
		separate: [1929, 1948],
		tier: () => 'C',
		scope: (y) =>
			y >= 1939 && y <= 1945
				? 'Prague only. Under the occupation prices were controlled and much was rationed, so people often paid more.'
				: 'Prague only.'
	},
	{
		area: 'CZ',
		source: 'un-state-prices',
		where: 'issues of 1961, 14, 20, 26, 33, 37 and 38 (Czechoslovakia)',
		values: CZECHOSLOVAKIA,
		tier: () => 'C',
		scope: () => `Czechoslovakia as a whole. ${STATE_PRICES_NOTE}`
	}
];

export const CZECH_CITES: { label: string; cite: Citation }[] = [
	{
		label: 'CPI CZ 1989–1990 (UN)',
		cite: read(
			'United Nations, Statistical Yearbook, 38th issue, table 40, p. 349',
			'https://unstats.un.org/UNSDWebsite/Publications/StatisticalYearbook/SYB38.pdf',
			'Czechoslovakia 106 107 108 110 111 111 111 113 124 196'
		)
	}
];
