import type { Tier } from '../../../src/lib/domain/types.js';
import { book, doc, read } from '../cite.js';
import {
	AU_NOTE,
	AU_PRICES,
	NSW_NOTE,
	NSW_PRICES,
	SYDNEY_NOTE,
	SYDNEY_PRICES
} from './clio-redated.js';
import { NORWAY_NOTE, NORWAY_PRICES } from './norway-prices.js';

type TailSource =
	| 'faostat-cp'
	| 'sy-psc-2026'
	| 'wb-mpo-er'
	| 'gbos-cpi-2025'
	| 'snbs-cpi-2025'
	| 'reach-jmmi-ssd'
	| 'onei-hogares-2024'
	| 'onei-ipc-2025'
	| 'onei-series-1996'
	| 'onei-hogares-2008'
	| 'mods-cpi-2026'
	| 'surs-cpi-2026'
	| 'ubos-cpi-2026'
	| 'statbel-cpi-2026'
	| 'knbs-cpi-2026'
	| 'inei-cpi-2026'
	| 'zamstats-cpi-2026';

/** Indices that stop early in the World Bank's data, carried on from another source (R-009). Each starts at the join year. */
export interface CpiTail {
	source: TailSource;
	/** A year taken from another source than the rest. */
	sourceOf?: (y: number) => TailSource | undefined;
	values: Record<number, number>;
	tier: (y: number) => Tier;
	note: (y: number) => string | undefined;
	/** Replaces the note's first sentence, where the tail corrects years as well as adding them. */
	lead?: string;
}
/** 2026 with 2025 as 100, for an index that is out before the databases have it. */
const year2026 = (source: TailSource, value: number, tier: Tier, note: string): CpiTail => ({
	source,
	values: { 2025: 100, 2026: value },
	tier: () => tier,
	note: () => note
});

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
	// The next four: R-183, the user's decision of 2027-01-01. Drop each once its database has 2025.
	GM: {
		source: 'gbos-cpi-2025',
		values: { 2024: 100, 2025: 107.82 },
		tier: () => 'B',
		lead: 'The World Bank’s index stops in 2024.',
		note: () =>
			'2025 is the average of its months: the IMF’s to October, then the statistics office’s for November and December.'
	},
	SO: {
		source: 'snbs-cpi-2025',
		values: { 2024: 100, 2025: 103.7 },
		tier: () => 'B',
		lead: 'The IMF’s index stops in 2024.',
		note: () => 'Prices rose 3.7% on average in 2025, by Somalia’s statistics office.'
	},
	// 2025 and 2026: the official index to May 2025, then REACH's basket (m0-data-sources.md, R-183).
	SS: {
		source: 'reach-jmmi-ssd',
		values: { 2024: 100, 2025: 207.1, 2026: 242.44 },
		tier: () => 'D',
		lead: 'South Sudan’s official index stops in May 2025, for lack of funds.',
		note: (y) =>
			y < 2026
				? 'The later months follow the cost of a basic household basket, mostly food, in REACH’s monthly market survey. Other estimates for 2025 run from 98% to 114%; this is about 107%.'
				: '2026 follows the cost of a basic household basket, mostly food, in REACH’s monthly market survey: about 17% more than in 2025. The World Food Programme’s prices, to November, rose by 34%.'
	},
	// Household spending at current prices over the same at 1997 prices; 2025 by the consumer index's yearly average.
	CU: {
		source: 'onei-hogares-2024',
		sourceOf: (y) =>
			y === 2025
				? 'onei-ipc-2025'
				: y < 2008
					? 'onei-series-1996'
					: y < 2020
						? 'onei-hogares-2008'
						: undefined,
		values: {
			1996: 98.31,
			1997: 100,
			1998: 102.86,
			1999: 105.95,
			2000: 109.49,
			2001: 109,
			2002: 109.1,
			2003: 109.94,
			2004: 108.4,
			2005: 115.97,
			2006: 127.44,
			2007: 129.25,
			2008: 129.53,
			2009: 128.51,
			2010: 129.16,
			2011: 143.51,
			2012: 151.51,
			2013: 151.77,
			2014: 153.97,
			2015: 156.73,
			2016: 158.17,
			2017: 165.29,
			2018: 166.93,
			2019: 170.03,
			2020: 178.98,
			2021: 970.3,
			2022: 1298.95,
			2023: 2164.59,
			2024: 3167.43,
			2025: 3709.06
		},
		tier: (y) => (y < 2025 ? 'C' : 'D'),
		lead: 'From 1997, the prices of what households buy in every market, from Cuba’s national accounts.',
		note: (y) =>
			y < 2021
				? undefined
				: y < 2025
					? 'The official consumer index rises far less: it mostly measures state shops.'
					: 'The accounts for 2025 aren’t out, so 2025 takes the official consumer index’s rise, 17%. It mostly measures state shops: one economist puts the real rise at about 70%.'
	},
	// The next seven: 2026 from the statistics offices that had all its months out by 1 January 2027 (R-183).
	// The sums are in m0-data-sources.md. Drop each once its database has 2026.
	KR: year2026('mods-cpi-2026', 102.74, 'A', 'The office’s own average for 2026.'),
	SI: year2026('surs-cpi-2026', 103.1, 'A', 'The office’s own average inflation for 2026, 3.1%.'),
	// 142.54 against 136.60.
	UG: year2026('ubos-cpi-2026', 104.348, 'A', 'The office’s own average for 2026.'),
	BE: year2026(
		'statbel-cpi-2026',
		103.617,
		'B',
		'2026 is the average of its months: the IMF’s to November, then December by the office’s yearly rate, 5.15%.'
	),
	KE: year2026(
		'knbs-cpi-2026',
		106.198,
		'B',
		'2026 is the average of its months: the IMF’s to September, then the office’s for October to December.'
	),
	PE: year2026(
		'inei-cpi-2026',
		103.96,
		'A',
		'2026 is the average of the office’s twelve months, for the whole country.'
	),
	ZM: year2026(
		'zamstats-cpi-2026',
		106.846,
		'B',
		'2026 is the average of its months: the IMF’s to October, then November and December by the office’s yearly rates, 6.4% and 6.9%.'
	),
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
 * (percent), the UN's, or the growth of the IMF's own months. The years before and after keep the World Bank's
 * growth. Rates that start before the World Bank does (Poland) give the earlier years too.
 */
export interface CpiRates {
	source:
		| 'statssa-cpi'
		| 'cbsl-2025'
		| 'wb-mwi-2020'
		| 'wb-gha-2019'
		| 'imf-cpi'
		| 'gus-cpi'
		| 'un-syb-1979'
		| 'un-syb-53'
		| 'bsl-2023'
		| 'ins-gn-2015'
		| 'cso-lc'
		| 'bceao-prix-2019'
		| 'imf-weo'
		| 'bcn-50-anios'
		| 'wb-uga-1995';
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
	LY: [
		// The UN has 6.0.
		{
			source: 'imf-cpi',
			rates: { 1965: 6.46 },
			tier: 'C',
			note: 'The average of the IMF’s monthly index, as the World Bank’s yearly index, 11.4% in 1965, does not match its own months.'
		},
		{
			source: 'imf-cpi',
			rates: { 1978: 6.5, 1979: 8.2 },
			tier: 'C',
			note: 'Estimated. Libya’s published index stands about 20% too high from January 1978 to March 1979, while its food prices show no such jump; the jump is taken out here. As published, prices rose 29% in 1978 and fell 6% in 1979.'
		}
	],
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
	],
	// R-115, the user's decision of 2026-12-18, as are the rest. The office's whole table, from 1951: 1950 spans the currency reform.
	PL: [
		{
			source: 'gus-cpi',
			rates: {
				1951: 9.6,
				1952: 14.4,
				1953: 41.9,
				1954: -6.3,
				1955: -2.4,
				1956: -1,
				1957: 5.4,
				1958: 2.7,
				1959: 1.1,
				1960: 1.8,
				1961: 0.7,
				1962: 2.5,
				1963: 0.8,
				1964: 1.2,
				1965: 0.9,
				1966: 1.2,
				1967: 1.5,
				1968: 1.6,
				1969: 1.4,
				1970: 1.1,
				1971: -0.1,
				1972: 0,
				1973: 2.8,
				1974: 7.1,
				1975: 3,
				1976: 4.4,
				1977: 4.9,
				1978: 8.1,
				1979: 7,
				1980: 9.4,
				1981: 21.2,
				1982: 100.8,
				1983: 22.1,
				1984: 15,
				1985: 15.1,
				1986: 17.7,
				1987: 25.2,
				1988: 60.2,
				1989: 251.1
			},
			tier: 'A',
			note: 'Poland’s official yearly inflation, from its statistics office. Prices were mostly set by the state, and shortages hid part of the rise.'
		},
		{
			source: 'gus-cpi',
			rates: {
				1990: 585.8,
				1991: 70.3,
				1992: 43,
				1993: 35.3,
				1994: 32.2,
				1995: 27.8,
				1996: 19.9,
				1997: 14.9,
				1998: 11.8,
				1999: 7.3,
				2000: 10.1,
				2001: 5.5,
				2002: 1.9,
				2003: 0.8,
				2004: 3.5,
				2005: 2.1,
				2006: 1,
				2007: 2.5,
				2008: 4.2,
				2009: 3.5,
				2010: 2.6,
				2011: 4.3,
				2012: 3.7,
				2013: 0.9,
				2014: 0,
				2015: -0.9,
				2016: -0.6,
				2017: 2,
				2018: 1.6,
				2019: 2.3,
				2020: 3.4,
				2021: 5.1,
				2022: 14.4,
				2023: 11.4,
				2024: 3.6,
				2025: 3.6
			},
			tier: 'A',
			note: 'Poland’s official yearly inflation, from its statistics office. The World Bank’s index differs from it up to 1994.'
		}
	],
	// The bank's own yearly averages; the UN's index is within 2.5 points a year (R-115).
	SL: [
		{
			source: 'bsl-2023',
			rates: {
				2008: 14.84,
				2009: 9.25,
				2010: 17.76,
				2011: 18.53,
				2012: 13.34,
				2013: 10.43,
				2014: 7.15
			},
			tier: 'A',
			note: 'Sierra Leone’s yearly inflation as its central bank gives it. World Bank reports of the time agree. The World Bank’s index now has 4.6 to 8.2% a year for 2008–14, for a reason not found.'
		},
		{
			// Table 6: each 2015 month and its change on the year; 2014's months are worked out from them.
			source: 'bsl-2023',
			rates: { 2015: 8.08 },
			tier: 'B',
			note: 'Worked out from the monthly index in the Bank of Sierra Leone’s annual report for 2015. The World Bank’s 6.7% rests on months of 2014 that rise too little.'
		}
	],
	// 146, 170, 195, 218.
	SY: {
		source: 'un-syb-1979',
		rates: { 1975: 16.44, 1976: 14.71, 1977: 11.79 },
		tier: 'B',
		note: 'Consumer prices in Damascus, from the UN yearbook. The World Bank’s index has 11.5 and 11.4% for 1975 and 1976, below its own months.'
	},
	// 123.2, 132.6, 140.5, 156.9.
	NP: {
		source: 'un-syb-53',
		rates: { 2006: 7.63, 2007: 5.96, 2008: 11.67 },
		tier: 'B',
		note: 'From the UN yearbook. The IMF’s months, which the World Bank’s yearly index follows, repeat the same figures in two years running.'
	},
	// 249.6, 306.6, 362.9.
	GN: [
		{
			source: 'un-syb-53',
			rates: { 2007: 22.84, 2008: 18.36 },
			tier: 'B',
			note: 'Consumer prices in Conakry, from the UN yearbook; the IMF’s yearly figures agree. The World Bank’s index has 18.2%, then 23.1%.'
		},
		{
			source: 'ins-gn-2015',
			rates: { 2014: 9.7, 2015: 8.2 },
			tier: 'A',
			note: 'Average inflation in Conakry from Guinea’s statistics office: 9.7% in 2014 and 8.2% in 2015. The World Bank’s index has 6.2%, then 11.8%: in the IMF’s months, June to December 2014 repeat earlier months in reverse order.'
		}
	],
	// The office's revised table. 2019 is 0.5 in its older one, as in the World Bank's index.
	LC: {
		source: 'cso-lc',
		rates: { 2020: 0.1, 2021: 3.8, 2022: 9.7, 2023: 3.9, 2024: -0.8, 2025: 0.7 },
		tier: 'A',
		note: 'St Lucia’s yearly inflation as its statistics office revised it. The World Bank’s index has −1.8% in 2020, 2.4% in 2021 and 2.0% in 2025.'
	},
	ML: {
		source: 'bceao-prix-2019',
		rates: { 2018: 1.9, 2019: -3 },
		tier: 'B',
		note: 'Mali’s average inflation as the region’s central bank reports it, from the statistics office. The World Bank’s index has 0.3%, then −1.7%, for a reason not found.'
	},
	// ZIMSTAT's index and monthly rates of January 2023 give 193.5; 2021 is the same in both series (ZW_MONTHS).
	ZW: {
		source: 'imf-weo',
		rates: { 2022: 193.4 },
		tier: 'D',
		note: 'Prices in Zimbabwe dollars rose 193% in 2022, by the IMF’s yearly figures and the statistics office’s monthly ones. The World Bank’s index has 105%: from February 2022 it mixes in prices in US dollars.'
	},
	// R-115, the user's decision of 2026-12-19. Clio Infra, used before, has 25-29% a year in 1964-72, and 1987-91 a year early.
	// From 2000 the World Bank has the national index; the bank's 11.55% for 2000 is Managua's.
	NI: {
		source: 'bcn-50-anios',
		rates: {
			1961: 0.3,
			1962: 0.5,
			1963: 0.8,
			1964: 4.7,
			1965: 2.9,
			1966: 3.3,
			1967: 2.1,
			1968: 6.1,
			1969: 1.5,
			1970: 3.1,
			1971: 1.9,
			1972: 1.3,
			1973: 27,
			1974: 13.3,
			1975: 7.54,
			1976: 2.81,
			1977: 11.4,
			1978: 4.57,
			1979: 48.18,
			1980: 35.3,
			1981: 23.41,
			1982: 25.26,
			1983: 31.07,
			1984: 35.45,
			1985: 219.46,
			1986: 681.63,
			1987: 911.22,
			1988: 14315.78,
			1989: 4708.99,
			1990: 7485.24,
			1991: 2945.02,
			1992: 23.67,
			1993: 20.39,
			1994: 7.77,
			1995: 10.94,
			1996: 11.62,
			1997: 9.22,
			1998: 13.05,
			1999: 11.21
		},
		tier: 'A',
		note: 'Average yearly inflation in Managua, from Nicaragua’s central bank.'
	},
	// R-115, the user's decision of 2026-12-19. The World Bank's index starts with 1993; Clio Infra has 30.8% and 0.2%.
	UG: {
		source: 'wb-uga-1995',
		rates: { 1992: 54.7, 1993: 5.2 },
		tier: 'A',
		note: 'Uganda’s average inflation by its statistics department’s index for the whole country: 54.7% in 1992 and 5.2% in 1993, printed by the World Bank in 1995. The UN’s yearbook agrees. Clio Infra has 30.8%, then 0.2%.'
	},
	// The UN's two indices have 3.0 and 4.0.
	MM: {
		source: 'imf-cpi',
		rates: { 1961: 3.16 },
		tier: 'A',
		note: 'The average of the IMF’s monthly index; the UN yearbooks agree. The World Bank’s yearly index, −0.1%, does not match its own months.'
	}
};
/**
 * Zimbabwe's index in its own dollars, February 2019 = 100. The IMF's months change to one that mixes in US-dollar prices from
 * February 2022 on. January and December 2022 and January 2023 are printed; the months between follow from the printed monthly rates.
 */
export const ZW_MONTHS = {
	from: '2022-01',
	first: 4189.97,
	/** Percent on the month before, February to November 2022. */
	rates: [7, 6.3, 15.5, 21, 30.7, 25.6, 12.4, 3.5, 3.2, 1.8],
	last: [13672.91, 13819.67],
	note: 'From February 2022, the statistics office’s index of prices in Zimbabwe dollars, worked out from its monthly rates. The IMF’s months change then to an index that mixes in US-dollar prices.'
};
/**
 * Years in which Clio Infra's yearly inflation is wrong and a UN yearbook's printed index takes its place (R-135, the user's
 * decision of 2026-12-20). Each run holds the index as printed: the rates are worked out from it, and years it skips stay blank.
 */
export interface ClioReplaced {
	source:
		| 'un-syb-1955'
		| 'un-syb-1962'
		| 'un-syb-1970'
		| 'abs-retail-prices'
		| 'butlin-1986'
		| 'norges-bank-cpi';
	index: Record<number, number>;
	note: string;
	/** The run's own tier, where Clio Infra's for those years doesn't suit it. */
	tier?: Tier;
}
export const CLIO_REPLACED: Record<string, ClioReplaced[]> = {
	// R-193: the central bank's own, where Clio Infra has an estimate that falls to a third in 1813, as prices rose.
	NO: [{ source: 'norges-bank-cpi', index: NORWAY_PRICES, note: NORWAY_NOTE, tier: 'C' }],
	// R-156: the last of the Dominican years that Clio Infra has a year late (clio-redated.ts).
	DO: [
		{
			source: 'un-syb-1955',
			index: { 1947: 95, 1948: 96 },
			note: 'From the UN’s index for Santo Domingo. Clio Infra has 1947’s rise in 1948.'
		}
	],
	// R-156: by calendar year, joined to the BIS index at 1922.
	// Before 1901 it is Sydney's alone (R-159), and before 1851 foods in New South Wales (R-161).
	AU: [
		{ source: 'butlin-1986', index: NSW_PRICES, note: NSW_NOTE, tier: 'D' },
		{ source: 'abs-retail-prices', index: SYDNEY_PRICES, note: SYDNEY_NOTE, tier: 'C' },
		{ source: 'abs-retail-prices', index: AU_PRICES, note: AU_NOTE }
	],
	// Mauritius: blank in Clio Infra for 1958 and 1959, so the UN's index joins its two runs (R-135, R-156).
	MU: [
		{
			source: 'un-syb-1962',
			index: { 1958: 100, 1959: 99, 1960: 101 },
			note: 'From the UN’s index for Mauritius, manual workers. Clio Infra has no prices for 1959 and 1960 once its years are put right.'
		}
	],
	// R-156.
	EC: [
		{
			source: 'un-syb-1955',
			index: { 1951: 97, 1952: 99, 1953: 100 },
			note: 'From the UN’s index for Quito. Clio Infra is blank for 1952 and 1953, and its rates to 1959 don’t follow it.'
		},
		{
			source: 'un-syb-1962',
			index: {
				1953: 98,
				1954: 101,
				1955: 103,
				1956: 98,
				1957: 99,
				1958: 100,
				1959: 100,
				1960: 102
			},
			note: 'From the UN’s index for Quito. Clio Infra’s rates for 1954–59 don’t follow it: they rise and fall by the same 6% in turn.'
		}
	],
	BO: [
		{
			source: 'un-syb-1962',
			index: { 1959: 120, 1960: 134 },
			note: 'Joined to the World Bank’s index for 1960 by the UN’s index for La Paz, up 12% that year. Clio Infra’s rate has prices almost tripling.'
		}
	],
	HT: [
		{
			source: 'un-syb-1955',
			index: { 1948: 99, 1951: 101, 1952: 108, 1953: 100 },
			note: 'From the UN’s index for Port-au-Prince, which is blank for 1949 and 1950; its 1951 covers part of the year. Clio Infra has prices halving between 1948 and 1953.'
		}
	],
	UY: [
		{
			source: 'un-syb-1955',
			index: { 1950: 72, 1951: 82, 1952: 94, 1953: 100 },
			note: 'From the UN’s index for Montevideo. Clio Infra’s rates for 1951–59 miss much of the rise.'
		},
		{
			source: 'un-syb-1962',
			index: { 1953: 57, 1954: 64, 1955: 69, 1956: 74, 1957: 85, 1958: 100, 1959: 140 },
			note: 'From the UN’s index for Montevideo. Clio Infra’s rates for 1951–59 miss much of the rise.'
		}
	],
	NG: [
		{
			source: 'un-syb-1962',
			index: { 1957: 100, 1958: 100, 1959: 104 },
			note: 'From the UN’s index for Lagos. Clio Infra has prices falling 7% in 1958.'
		}
	],
	HN: [
		{
			source: 'un-syb-1955',
			index: { 1950: 91, 1951: 100, 1952: 98, 1953: 100 },
			note: 'From the UN’s index for Tegucigalpa. Clio Infra’s rates for 1951–59 differ from it in most years.'
		},
		{
			source: 'un-syb-1962',
			index: { 1953: 90, 1954: 95, 1955: 103, 1956: 99, 1957: 97, 1958: 100, 1959: 101 },
			note: 'From the UN’s index for Tegucigalpa. Clio Infra’s rates for 1951–59 differ from it in most years.'
		}
	],
	IR: [
		{
			source: 'un-syb-1955',
			index: { 1952: 94, 1953: 100 },
			note: 'From the UN’s index for seven towns. Clio Infra has the large rise in 1953, not 1954.'
		},
		{
			source: 'un-syb-1962',
			index: { 1953: 72, 1954: 85 },
			note: 'From the UN’s index. Clio Infra has the large rise in 1953, not 1954.'
		}
	],
	GH: [
		{
			source: 'un-syb-1970',
			index: { 1961: 88, 1962: 96, 1963: 100 },
			note: 'From the UN’s index for Accra. Clio Infra has the large rise in 1963, not 1962.'
		}
	],
	VE: [
		{
			source: 'un-syb-1955',
			index: { 1945: 68, 1946: 71, 1947: 78, 1948: 85, 1949: 92, 1950: 93, 1951: 100 },
			note: 'From the UN’s index for Caracas. Clio Infra has prices rising faster to 1948, then falling.'
		},
		{
			source: 'un-syb-1970',
			index: { 1963: 100, 1964: 102 },
			note: 'From the UN’s index for Caracas. Clio Infra has a rise of 10.5%.'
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
	},
	{ label: 'CPI PL 1951–2025 (GUS)', cite: doc('gus-cpi', '1959 101,1 1974 107,1 1989 351,1') },
	{
		label: 'CPI SL 2008–2014 (Bank of Sierra Leone)',
		cite: book('bsl-2023', 7, ['11.65 14.84 9.25 17.76 18.53 13.34', '10.43 7.15 6.68 10.83'])
	},
	{
		label: 'CPI SL 2015 (Bank of Sierra Leone)',
		cite: book('bsl-ar-2015', 11, ['239.05 7.60 0.29', '259.47 8.85 0.54'])
	},
	// Rows read in the page images (state-prices.ts): the scans' text layers split them into columns.
	{
		label: 'CPI RU 1953–1989 (UN)',
		cite: book('un-syb-14', 485, 'of State retail prices')
	},
	{
		label: 'CPI RU 1960–1969 (UN)',
		cite: book('un-syb-22', 570, '104 98 97 99 100 99 98 98 98 98')
	},
	{
		label: 'CPI RU 1981–1989 (UN)',
		cite: book('un-syb-37', 354, ['USSR-URSS', '101 105 105'])
	},
	{ label: 'CPI BG 1954–1960 (UN)', cite: book('un-syb-14', 480, ['Bulgaria- Bulgarie', '115']) },
	{
		label: 'CPI BG 1953–1967 (UN)',
		cite: book('un-syb-20', 542, '124 96 94 94 95 98 100 100 100 100')
	},
	{ label: 'CPI BG 1963–1973 (UN)', cite: book('un-syb-26', 612, '97 97 97 96 97 100 100') },
	{
		label: 'CPI BG 1974–1982 (UN)',
		cite: book('un-syb-33', 237, ['102', '103', '108', '123', '124'])
	},
	{
		label: 'CPI RO 1961–1970 (UN)',
		cite: book('un-syb-23', 574, ['Romania - Roumanie', '99 98 101 101 101 101'])
	},
	{ label: 'CPI RO 1963–1973 (UN)', cite: book('un-syb-26', 616, 'Romania - Roumanie') },
	{ label: 'CPI DD 1955–1958 (UN)', cite: book('un-syb-14', 482, 'Germany, Eastern') },
	{ label: 'CPI DD 1958–1963 (UN)', cite: book('un-syb-20', 543, '102 100 99 99 100 100') },
	{
		label: 'CPI DD 1963–1973 (UN)',
		cite: book('un-syb-26', 613, '101 100 100 100 100 100 100 100 99 99')
	},
	{ label: 'CPI DD 1974–1982 (UN)', cite: book('un-syb-33', 239, '98 98 98 98 98 98') },
	{ label: 'CPI DD 1977–1986 (UN)', cite: book('un-syb-35', 142, '99 99 100 100 100') },
	{
		label: 'CPI DD 1985–1989 (Statistisches Bundesamt)',
		cite: book('destatis-yb-1990', 667, ['107,1', '106,9', '107,4', '109,8', '112,3'])
	},
	{
		label: 'CPI DD May–December 1990 (Statistisches Bundesamt)',
		cite: book('destatis-fs17-1991-12', 66, [
			'1990 Mai 98,9',
			'Juni 90,2',
			'Juli 98,0',
			'August 97,8',
			'September 99,0',
			'Oktober 100,6',
			'November 100,7',
			'Dezember 101,9'
		])
	},
	{
		label: 'CPI DD 1970–1980, a later reckoning',
		cite: read(
			'Heske, G. (2005). Bruttoinlandsprodukt, Verbrauch und Erwerbstätigkeit in Ostdeutschland 1970–2000. Historical Social Research, Supplement 17, p. 185',
			'https://www.ssoar.info/ssoar/bitstream/document/28588/1/ssoar-hsrsupp-2005-no_17-heske-bruttoinlandsprodukt.pdf',
			'Private Haushalte 100 105,6 107,0 114,7 125,4'
		)
	},
	{
		label: 'CPI DD 1970–1983, another reckoning',
		cite: read(
			'Keren, M. (1987). Consumer Prices in the GDR since 1950: The Construction of Price Indices from Purchasing Power Parities. Soviet Studies, 39(2), 247–268, p. 263, table 6',
			'https://www.econbiz.de/Record/consumer-prices-in-the-gdr-since-1950-the-construction-of-price-indices-from-purchasing-power-parities-qeren-m%C3%AE%E1%B8%B5%C4%81/10001070582',
			'1973–1977 –0·1 –0·2 –0·1 1·3 2·8 2·9'
		)
	},
	{
		label: 'CPI DD, indices not comparable (Statistisches Bundesamt)',
		cite: book(
			'destatis-fs17-1992',
			13,
			'können daher zu einer durchgehend langen Reihe nicht verkettet werden'
		)
	},
	// Seen in the page image: its text layer has gaps.
	{ label: 'CPI SY 1974–1977 (UN)', cite: book('un-syb-1979', 748, ['146', '170', '195', '218']) },
	{ label: 'CPI NP 2005–2008 (UN)', cite: book('un-syb-53', 333, '123.2 132.6 140.5 156.9') },
	{ label: 'CPI GN 2006–2008 (UN)', cite: book('un-syb-53', 330, '249.6 306.6 362.9') },
	{
		label: 'CPI GN 2014–2015 (Institut National de la Statistique)',
		cite: book('gn-ihpc-2015', 2, 'En moyenne annuelle, la variation est de 8,2% contre 9,7%')
	},
	{
		label: 'CPI LC 2020–2025 (Central Statistical Office of Saint Lucia)',
		cite: doc('cso-lc', '2025 0.7% 2024 -0.8% 2023 3.9% 2022 9.7% 2021 3.8% 2020 0.1%')
	},
	{
		label: 'CPI ML 2018–2019 (BCEAO)',
		cite: book('bceao-prix-2019', 7, ['Pays 2017 2018 2019', 'Mali 2,4 1,9 -3,0'])
	},
	{
		label: 'CPI ZW 2022, months (ZIMSTAT)',
		cite: book('zimstat-2023-01', 1, '13,672.91 in December 2022 and 4,189.97 in January 2022')
	},
	{
		label: 'CPI ZW 2022, monthly rates (ZIMSTAT)',
		cite: book('zimstat-2023-01', 2, '5.3 7.0 6.3 15.5 21.0 30.7 25.6 12.4 3.5 3.2 1.8 2.4 1.1')
	},
	{
		label: 'CPI ZW 2022, the mixed index (ZIMSTAT)',
		cite: book(
			'zimstat-2023-02',
			2,
			'The index measures the combined price changes of goods and services in both the USD and ZWL'
		)
	},
	{
		label: 'CPI NI 1961–1999 (Banco Central de Nicaragua)',
		cite: book('bcn-50-anios', 42, [
			'1964 4.70 5.02',
			'1979 48.18 63.43',
			'1987 911.22 993.77',
			'1988 14,315.78',
			'1989 4,708.99 4,334.94',
			'1990 7,485.24 6,499.01',
			'1991 2,945.02 2,636.87',
			'1999 11.21 5.45'
		])
	},
	{
		label: 'CPI NI 1961–1999, yearly averages (Banco Central de Nicaragua)',
		cite: book(
			'bcn-50-anios',
			43,
			'la promedio recoge la evolución de los precios en todo el período analizado y no solo en los extremos del período'
		)
	},
	{
		label: 'CPI UG 1992–1993 (Statistics Department, in World Bank 1995)',
		cite: doc('wb-uga-1995', [
			'1992 223.6 248.4 226.2 294.7 221.1 272.5 300.1 241.6 54.7',
			'1993 214.8 285.3 238.2 338.9 233.5 288.4 375.2 254.1 5.2'
		])
	},
	// R-135. Read in the page images; the text layers split the rows or columns, so these are pieces of them.
	{
		label: 'CPI HT 1948–1953, HN 1950–1953 (UN)',
		cite: book('un-syb-1955', 446, ['96 67 83 99 83 72 71', '91 79 79 93', '101 94 97 108 98 99'])
	},
	{
		label: 'CPI UY 1950–1953, VE 1945–1951 (UN)',
		cite: book('un-syb-1955', 448, [
			'4 33 55 68',
			'36 61 71',
			'46 70 78 104 88',
			'60 71 85 96 91',
			'69 75 92',
			'78 72 93 110 95',
			'86 82 100 108 99',
			'92 94 101 103 98'
		])
	},
	{ label: 'CPI IR 1952–1953 (UN)', cite: book('un-syb-1955', 449, '94 115 78 94 69 74') },
	{
		label: 'CPI BO 1959–1960 (UN)',
		cite: book('un-syb-14', 480, '16 45 197 100 120 134 144')
	},
	{
		label: 'CPI IR 1953–1954, HN 1953–1959 (UN)',
		cite: book('un-syb-14', 482, ['39 72 83 92 90', '41 85 95 90 88', '103 99 97 100'])
	},
	{
		label: 'CPI MU 1957–1960 (UN)',
		cite: book('un-syb-14', 483, ['101 100 99 100 102 100 99 100', '99 101 100 99 99 98'])
	},
	{
		label: 'CPI NG 1957–1959 (UN)',
		cite: book('un-syb-14', 484, ['91 98 100 100 93 100 102 100', '104 111'])
	},
	{
		label: 'CPI UY 1953–1959 (UN)',
		cite: book('un-syb-14', 486, ['41 57 37 51', '64 69 74 85 100', '140 194 237'])
	},
	{
		label: 'CPI EC 1951–1954 (UN)',
		cite: book('un-syb-1955', 448, ['95 97 26', '93 99 59', '109 104 120'])
	},
	{ label: 'CPI EC 1955–1960 (UN)', cite: book('un-syb-14', 481, '103 98 99 100 100 102') },
	{ label: 'CPI GH 1961–1963 (UN)', cite: book('un-syb-22', 566, '82 88 96') },
	{ label: 'CPI VE 1963–1964 (UN)', cite: book('un-syb-22', 570, '102 104 106 106 107 110') }
];
