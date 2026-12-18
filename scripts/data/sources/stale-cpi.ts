import type { Tier } from '../../../src/lib/domain/types.js';

/** Indices that stop early in the World Bank's data, carried on from another source (R-009). Each starts at the join year. */
export interface CpiTail {
	source: 'faostat-cp' | 'sy-psc-2026' | 'wb-mpo-er';
	values: Record<number, number>;
	tier: (y: number) => Tier;
	note: (y: number) => string | undefined;
	/** Replaces the note's first sentence, where the tail corrects years as well as adding them. */
	lead?: string;
}
export const CPI_TAILS: Record<string, CpiTail> = {
	CW: {
		source: 'faostat-cp',
		values: {
			2019: 106.8948,
			2020: 109.2367,
			2021: 113.2945,
			2022: 121.6833,
			2023: 125.978,
			2024: 129.3088,
			2025: 131.895
		},
		tier: () => 'A',
		note: () => undefined
	},
	KY: {
		source: 'faostat-cp',
		values: {
			2016: 99.1757,
			2017: 101.1045,
			2018: 104.4522,
			2019: 110.377,
			2020: 111.5087,
			2021: 115.218,
			2022: 126.1277,
			2023: 130.969,
			2024: 134.3162,
			2025: 136.6583
		},
		tier: (y) => (y < 2025 ? 'A' : 'B'),
		note: (y) =>
			`The mean of the year’s four quarters.${y === 2025 ? ' The statistics office has since revised 2025 down by about 0.5%.' : ''}`
	},
	NC: {
		source: 'faostat-cp',
		values: {
			2016: 100.5794,
			2017: 101.9577,
			2018: 103.3286,
			2019: 103.587,
			2020: 103.0307,
			2021: 103.689,
			2022: 107.5131,
			2023: 109.3626,
			2024: 110.4283,
			2025: 111.5552
		},
		tier: () => 'A',
		note: () => undefined
	},
	MM: {
		source: 'faostat-cp',
		values: {
			2019: 130.168,
			2020: 135.0981,
			2021: 143.5211,
			2022: 178.5829,
			2023: 228.5574,
			2024: 294.1676,
			2025: 356.5501
		},
		tier: (y) => (y < 2022 ? 'A' : y < 2024 ? 'B' : 'C'),
		note: (y) =>
			y < 2022
				? undefined
				: y < 2024
					? 'FAO estimated the months from August 2022; they stay within 2% of the statistics office’s averages to March 2024.'
					: 'FAO estimated these months. The statistics office’s own figures, as found, stop in March 2024.'
	},
	ER: {
		source: 'wb-mpo-er',
		values: {
			2019: 100,
			2020: 105.6,
			2021: 112.5696,
			2022: 120.8998,
			2023: 128.6373,
			2024: 133.9115,
			2025: 139.134
		},
		tier: (y) => (y < 2022 ? 'C' : 'D'),
		note: (y) =>
			`World Bank staff’s inflation rates, to one decimal, for Asmara only.${y < 2022 ? '' : ' From 2022 they repeat or build on its forecasts of October 2022.'}`
	},
	// Shipped with attribution, by the user’s decision of 2026-12-17.
	SY: {
		source: 'sy-psc-2026',
		// From 2011, not 2019: the World Bank's index joins 2005 = 100 to 2010 = 100 without rescaling (R-108).
		lead: 'Syria’s official index. It replaces the World Bank’s from 2011, which joined two bases without rescaling and ran 31% too low from 2014.',
		values: {
			2010: 100,
			2011: 106.3,
			2012: 145.07,
			2013: 264.54,
			2014: 324.17,
			2015: 448.84,
			2016: 662.95,
			2017: 782.78,
			2018: 790.14,
			2019: 896.16,
			2020: 1919.67,
			2021: 4201.13,
			2022: 6876.54,
			2023: 15811.56,
			2024: 32879.23,
			2025: 24138.64
		},
		tier: (y) => (y < 2022 ? 'B' : 'C'),
		note: (y) =>
			y < 2022
				? undefined
				: 'An independent survey of Syrian prices gives a different path: 28% lower in 2024, 10% higher in 2025.'
	}
};
