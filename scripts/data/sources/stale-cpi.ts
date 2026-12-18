import type { Tier } from '../../../src/lib/domain/types.js';
import { book, doc } from '../cite.js';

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

/**
 * Years whose growth in the World Bank's data is wrong, replaced by the official yearly rates
 * (percent), or by the growth of the IMF's own months. The years before and after keep the World Bank's growth.
 */
export interface CpiRates {
	source: 'statssa-cpi' | 'cbsl-2025' | 'wb-mwi-2020' | 'wb-gha-2019' | 'imf-cpi';
	rates: Record<number, number>;
	tier: Tier;
	note: string;
}
export const CPI_RATES: Record<string, CpiRates | CpiRates[]> = {
	// R-001, the user's decision of 2026-12-18. The World Bank and the OECD have -0.7, 2.1, 3.2, 6.2 and 9.9.
	ZA: {
		source: 'statssa-cpi',
		rates: { 2004: 1.4, 2005: 3.4, 2006: 4.7, 2007: 7.1, 2008: 11.5 },
		tier: 'A',
		note: 'South Africa’s official yearly inflation as its statistics office published it: 1.4% in 2004, 3.4%, 4.7%, 7.1%, and 11.5% in 2008. The World Bank’s index rises 6.8% less over these five years, for a reason not found.'
	},
	// R-115, the user's decision of 2026-12-18. The IMF's months change from the national index to Colombo's in September 2024.
	LK: {
		source: 'cbsl-2025',
		rates: { 2024: 1.6, 2025: 0.2 },
		tier: 'B',
		note: 'Sri Lanka’s average inflation by its national index, as its central bank reports it: 1.6% in 2024 and 0.2% in 2025. The World Bank’s index falls by 0.4% and 4.8%. It appears to join the national index to Colombo’s in September 2024 without rescaling.'
	},
	MW: {
		source: 'wb-mwi-2020',
		rates: { 2018: 9.2 },
		tier: 'B',
		note: 'Malawi’s average inflation in 2018 was 9.2%, from a World Bank report of 2020; the IMF’s yearly figures agree. The World Bank’s index has 12.4%, for a reason not found.'
	},
	GH: {
		source: 'wb-gha-2019',
		rates: { 2018: 9.8 },
		tier: 'B',
		note: 'Ghana’s average inflation in 2018 was 9.8%, from a World Bank report of 2019; the IMF’s yearly figures agree. The World Bank’s index has 7.8%, for a reason not found.'
	},
	// R-115, the user's decision of 2026-12-18, as are the next two. The IMF's months step up by 1.2148 in January 1978 and
	// down by 0.8035 in April 1979. Between the two they are divided by 1.2148, then averaged by year.
	LY: {
		source: 'imf-cpi',
		rates: { 1978: 6.5, 1979: 8.2 },
		tier: 'C',
		note: 'Estimated. Libya’s published index stands about 20% too high from January 1978 to March 1979, while its food prices show no such jump; the jump is taken out here. As published, prices rose 29% in 1978 and fell 6% in 1979.'
	},
	// The World Bank's 1996 is 3.6% below the mean of the IMF's months; every other year from 1990 to 2001 equals it.
	ET: {
		source: 'imf-cpi',
		rates: { 1996: -5.07, 1997: -1.29 },
		tier: 'A',
		note: 'The average of the IMF’s monthly index. World Bank reports on Ethiopia agree with the months. The World Bank’s yearly index, −8.5% in 1996 and 2.4% in 1997, does not match them.'
	},
	// 1985, 1988, 1995 and 1997 equal the mean of the months; only the years between are off.
	CD: [
		{
			source: 'imf-cpi',
			rates: { 1986: 46.73, 1987: 90.37, 1988: 58.03 },
			tier: 'C',
			note: 'The average of the IMF’s monthly index, as the World Bank’s yearly index does not match its own months in 1986 and 1987. World Bank reports of the time conflict: 46% or 38% for 1986, over 90% or 77% for 1987.'
		},
		{
			source: 'imf-cpi',
			rates: { 1996: 658.83, 1997: 133.06 },
			tier: 'D',
			note: 'The average of the IMF’s monthly index. The World Bank’s yearly index is 22% below its own months in 1996; the IMF’s yearly figures show 617%, then 199%.'
		}
	]
};
export const CPI_RATES_CITES = [
	{
		label: 'CPI ZA 2004–2008 (Statistics South Africa)',
		cite: book('statssa-cpi-history', 3, [
			'Rates shown in Table B2 show the official inflation rates as published in the monthly CPI release.',
			'2004 0,2 0,7 0,4 0,2 0,6 1,2 1,6 1,0 1,3 2,4 3,7 3,4 1,4',
			'2005 3,0 2,6 3,0 3,4 3,3 2,8 3,4 3,9 4,4 4,0 3,4 3,6 3,4',
			'2006 4,0 3,9 3,4 3,3 3,9 4,9 5,0 5,4 5,3 5,4 5,4 5,8 4,7',
			'2007 6,0 5,7 6,1 7,0 6,9 7,0 7,0 6,7 7,2 7,9 8,4 9,0 7,1',
			'2008 9,3 9,8 10,6 11,1 11,7 12,2 13,4 13,7 13,1 12,1 11,8 9,5 11,5'
		])
	},
	{
		label: 'CPI LK 2024–2025 (Central Bank of Sri Lanka)',
		cite: book(
			'cbsl-aer-2025',
			2,
			'the annual average NCPI-based headline inflation in 2025 decelerated to 0.2% from 1.6% in 2024'
		)
	},
	{
		label: 'CPI MW 2018 (World Bank)',
		cite: book('wb-mwi-2020', 37, [
			'Macroeconomic Indicators 2016 2017 2018 2019 2020 2021',
			'Consumer prices (annual average) 21.7 11.5 9.2 9.3 10.1 8.4'
		])
	},
	{
		label: 'CPI GH 2018 (World Bank)',
		cite: book(
			'wb-gha-2019',
			6,
			'Ghana’s average inflation rate in 2018 was 9.8 percent, which is lower than the level in 2017 (12.4 percent)'
		)
	},
	// All items, 1976–79, and food (1979 = 100). Table 32.
	{ label: 'CPI LY 1978–1979 (UN)', cite: book('un-syb-1983', 199, '77 82 106 100') },
	{
		label: 'CPI ET 1996–1997, fiscal 1993/94–1996/97 (World Bank)',
		cite: doc('wb-ethiopia-1999', 'Consumer prices (% change) 1.2 13.4 0.9 -6.4')
	},
	{
		label: 'CPI CD 1986 (World Bank)',
		cite: doc('wb-zaire-1987', 'Compared with an annual inflation rate of 46 percent in 1986')
	},
	{
		label: 'CPI CD 1987 (World Bank)',
		cite: doc('wb-zaire-1993', 'Inflation running at over 90%')
	},
	{
		label: 'CPI CD 1986–1987, against (World Bank)',
		cite: doc('wb-zaire-1990', 'After an increase of 38% in 1986, prices rose by 77% in 1987')
	}
];
