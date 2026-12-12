/**
 * China's retail prices, 1951–1958, from the State Statistical Bureau's _Ten Great Years_ (Foreign
 * Languages Press, 1960; reprinted by the Center for East Asian Studies, Western Washington
 * University, 1974), "Commodity price index numbers", pp. 122–123: nation-wide retail prices on
 * the year before (table I) and on 1952 (table II). Official figures, of prices the state set.
 * Clio Infra has nothing for China from 1942 to 1961, so these years are a run of their own, compared
 * only with each other (breaks at 1951 and 1962).
 */
import { book } from '../cite.js';

/** Retail prices, 1952 = 100 (table II); 1951 from 1952's 99.9 on the year before (table I). */
export const TGY_RETAIL: Record<number, number> = {
	1951: 100 / 0.999,
	1952: 100,
	1953: 103.2,
	1954: 105.5,
	1955: 106.3,
	1956: 106.3,
	1957: 108.6,
	1958: 108.3
};

export const TGY_NOTE =
	'Nation-wide retail prices, 1952 = 100, from the State Statistical Bureau’s Ten Great Years (1960), p. 122; 1951 from 1952’s 99.9 on the year before (derived). Official figures, of prices the state set. No source here links them to the years before 1942 or after 1961, so they can only be compared with each other.';

/** The tables' rows as the text layer reads them, checked by `pnpm data:citations`. */
export const TGY_CITES = [
	{
		label: 'CN retail prices 1951–1952 (Ten Great Years, table I)',
		cite: book('ten-great-years', 122, [
			'(Nation-wide. Average prices of the preceding year=100)',
			'1952 100.1 99.9'
		])
	},
	{
		label: 'CN retail prices 1953–1958 (Ten Great Years, table II)',
		cite: book('ten-great-years', 122, [
			'Average 1952 prices=100)',
			'1953 98.7 103.2',
			'1954 99.1 105.5',
			'1955 99.7 106.3',
			'106.3 116.6 100.4',
			'1957 100.1 108.6',
			'1958 100.1 108.3'
		])
	}
];
