/**
 * Venezuela's parallel dollar, 2011 to 2026 (R-025, R-183): means of the daily closes in Parallel_Daily_Full.csv,
 * "Datos del tipo de cambio venezolano" (xjp.cl; CC BY 4.0; read 2026-12-24, SHA-256 f12797ca7eb3…). It is
 * compiled from what DolarToday and EnParaleloVzla published. The file is in bolívares fuertes to 17 August
 * 2018 and in those of 2018 from the 20th, after October 2021 too: divided by 1,000,000 here from then.
 *
 * The yearly means agree with Harvard Growth Lab's (older-inflations.ts), which are kept for 2012–15.
 */
import type { CurrencyId, Year } from '../../../src/lib/domain/types.js';
import { type CuratedRates, run } from './older-inflations.js';

/** Bolívares fuertes, January 2011 to August 2018 (to the 17th). */
const VEF = [
	8.71476, 8.7615, 8.64696, 8.16238, 8.52273, 8.31591, 8.2781, 8.62522, 8.79409, 8.79571, 8.98318,
	9.23364, 8.95955, 8.82571, 9.40136, 9.35238, 9.43565, 9.41619, 9.37364, 10.157, 11.81, 12.8687,
	15.4818, 17.239, 17.8317, 21.3855, 21.74, 22.6464, 26.6165, 30.8205, 31.6665, 34.9341, 41.4257,
	48.003, 60.3286, 64.1518, 71.7704, 85.316, 73.1105, 66.9941, 71.2136, 71.6971, 75.3983, 83.1419,
	94.6932, 100.106, 119.42, 173.98, 180.264, 192.929, 255.638, 266.996, 331.281, 440.937, 614.214,
	695.144, 732.841, 778.875, 853.207, 868.768, 892.208, 1037.35, 1170.53, 1133.21, 1070.8, 1037.29,
	1017.91, 1011.48, 1029.09, 1199.95, 2290.43, 3381.6, 3512.43, 3921.35, 3313.49, 4428.96, 5480.43,
	7536.54, 8589.03, 15426, 22990.5, 33899.4, 66623.7, 106813, 190318, 230934, 223380, 482073,
	792275, 2.47538e6, 3.51988e6, 4.2023e6
];
/** Bolívares of 2018, September 2018 to September 2021. August, the month of the change, is in the old ones. */
const VEL = [
	92.951, 149.848, 290.343, 620.906, 2160.42, 3164.25, 3562.21, 4636.69, 5940.91, 6888.22, 9309.63,
	15301.5, 21920.5, 20707, 31586, 46026.9, 74057.3, 75731.1, 77622.1, 144389, 188043, 205970,
	235671, 298892, 390793, 472320, 727547, 1.09907e6, 1.60454e6, 1.81179e6, 1.89703e6, 2.46678e6,
	3.01055e6, 3.1566e6, 3.65413e6, 4.13253e6, 4.12197e6
];
/** Bolívares of 2021, October 2021 to December 2025. */
const VES = [
	4.25889, 4.7285, 4.74278, 4.81, 4.598, 4.42409, 4.53444, 4.85286, 5.49789, 5.83263, 6.80909,
	8.28455, 8.82667, 11.1219, 17.0525, 21.4505, 24.6644, 24.9217, 25.1411, 26.76, 28.6185, 30.6378,
	33.4845, 35.068, 37.113, 37.2386, 38.1605, 38.5768, 38.2253, 38.4917, 39.2662, 40.2619, 40.4482,
	41.2043, 42.2995, 43.542, 47.3852, 54.4695, 60.3616, 66.475, 76.3785, 86.6139, 102.885, 125.365,
	139.502, 149.295, 191.849, 249.707, 300.536, 336.104, 448.679
];

const NOTE =
	'The parallel market’s rate, from the daily prices DolarToday and EnParaleloVzla published. It is weaker than the official rate.';

export const VE_MONTHLY_RATES: CuratedRates[] = [
	{ currency: 'VEF', source: 'xjp-ve', values: run(2011, 1, VEF), tier: 'C', note: NOTE },
	{ currency: 'X-VEL', source: 'xjp-ve', values: run(2018, 9, VEL), tier: 'C', note: NOTE },
	{ currency: 'VES', source: 'xjp-ve', values: run(2021, 10, VES), tier: 'C', note: NOTE }
];

/** Means of the year's twelve months, in the bolívar of the year's end (2018, 2021). */
const YEARS: [CurrencyId, Year, number][] = [
	['VEF', 2011, 8.65285],
	['VEF', 2016, 1355.99],
	['VEF', 2017, 23544.5],
	['X-VEL', 2018, 107.593],
	['X-VEL', 2019, 14267],
	['X-VEL', 2020, 332509],
	['VES', 2021, 3.29884],
	['VES', 2022, 7.22039],
	['VES', 2023, 30.2716],
	['VES', 2024, 43.711],
	['VES', 2025, 189.449],
	// From the file as it was on 2027-01-01, its last day 30 December.
	['VES', 2026, 805.233]
];

export const VE_PARALLEL_FX = YEARS.map(([id, year, value]) => ({
	id,
	year,
	value,
	source: 'xjp-ve',
	tier: year >= 2017 && year <= 2021 ? ('D' as const) : ('C' as const),
	area: 'VE',
	note: `${NOTE} The average of the year’s months.`
}));
