/**
 * Valencia's prices, 1413–1785 (R-157): what a year's basket cost there, in Valencian diners a day.
 *
 * From Robert Allen's workbook of Hamilton's prices for Valencia (sheet "Prices", section A4, column "NEW CPI" in local
 * currency). Hamilton's prices are in diners throughout, so the workbook's silver, which it interpolates
 * after 1650, cancels out, but for the gaps it fills at a near-constant price in silver: mutton in 1449–1502, 1651–1702 and
 * 1759–68, and most cheese then. Meat and cheese are a fifth to a third of the basket. The workbook doesn't print the weights it used. Fitted to its own columns (derived, exact in the 368
 * years with every price), they are in the proportions of 182 kg of bread, 52 l of beans, 26 kg of meat, 5.2 kg of cheese, 52 eggs, 68.25 l
 * of wine, 5 m of linen, 5 million BTU of firewood, and small amounts of oil, soap and candles. Sugar and charcoal, which have
 * weights in its headings, aren't in the sum.
 *
 * What is estimated, by the workbook's notes: bread, from wheat and wages; beans, from wheat in 1551–1789; cheese, from meat where it's
 * missing; to 1503, eggs from meat and soap from oil; linen, constant before 1501 and New Castile's to 1551.
 *
 * Valencia had its own pound, sou and diner, and its prices moved apart from New Castile's (sources/castile-prices.ts). So it has
 * an economy of its own, joined to nothing: Spain's prices don't carry it past 1785.
 */
import type { Tier, Year } from '../../../src/lib/domain/types.js';
import { citeText, read } from '../cite.js';

export const VALENCIA = 'ES-VC';
export const VALENCIA_FROM: Year = 1413;
/** To the year before, eggs and soap are worked out from meat and oil. */
const VALENCIA_C_FROM: Year = 1504;

/** Diners a day, 1413–1785. */
const DINERS: number[] = [
	5.095, 4.553, 4.398, 4.344, 4.182, 4.314, 4.267, 4.474, 4.782, 4.677, 4.403, 4.457, 4.564, 4.734,
	4.897, 4.527, 4.228, 4.775, 4.676, 4.983, 4.722, 4.528, 5.293, 5.007, 4.821, 4.869, 5.034, 4.877,
	4.554, 4.978, 4.749, 4.641, 4.787, 4.967, 4.737, 4.281, 4.845, 4.516, 4.449, 4.564, 4.484, 4.258,
	4.462, 4.739, 4.664, 4.363, 4.557, 4.517, 4.355, 4.608, 4.694, 4.721, 4.42, 4.177, 4.604, 4.602,
	4.674, 4.701, 4.535, 4.423, 4.995, 5.467, 4.669, 4.363, 4.368, 4.743, 4.811, 4.436, 4.135, 4.362,
	4.449, 4.595, 4.753, 4.51, 4.418, 4.319, 4.503, 4.499, 4.6, 4.113, 4.272, 4.443, 4.442, 4.578,
	4.576, 4.544, 4.332, 4.25, 4.387, 5.176, 5.667, 5.012, 5.063, 5.338, 5.122, 5.258, 4.826, 4.739,
	4.71, 4.535, 4.773, 4.932, 4.761, 5.034, 4.83, 4.87, 4.929, 4.811, 6.131, 7.685, 5.788, 5.789,
	5.488, 5.489, 5.84, 5.653, 6.527, 6.626, 6.424, 6.183, 6.143, 6.195, 5.952, 5.904, 5.499, 5.695,
	6.292, 6.928, 5.923, 6.479, 6.003, 5.96, 6.687, 7.709, 6.736, 6.678, 7.128, 7.064, 7.539, 7.853,
	7.945, 7.639, 7.968, 7.762, 9.674, 8.755, 8.25, 8.44, 8.855, 9.48, 9.58, 8.835, 8.51, 9.66,
	10.089, 9.597, 9.737, 10.171, 11.536, 11.221, 10.431, 10.815, 10.949, 11.922, 11.204, 12.283,
	12.438, 12.284, 11.579, 13.035, 13.936, 14.428, 12.618, 11.796, 12.149, 12.721, 13.534, 13.428,
	13.198, 14.206, 14.72, 14.265, 13.398, 12.237, 12.633, 14.293, 15.232, 14.87, 15.743, 14.255,
	16.303, 14.468, 15.719, 13.979, 15.051, 13.84, 13.819, 14.377, 13.834, 14.316, 14.346, 15.771,
	13.613, 13.904, 15.211, 14.837, 13.909, 12.43, 13.378, 14.675, 16.008, 13.843, 13.968, 15.274,
	14.635, 16.242, 17.122, 18.176, 19.681, 18.066, 16.631, 16.252, 16.558, 18.564, 19.414, 18.339,
	15.827, 15.461, 16.893, 15.488, 14.986, 18.806, 18.375, 18.401, 20.48, 18.348, 18.051, 18.323,
	17.843, 17.994, 17.52, 17.29, 17.245, 17.856, 16.297, 16.983, 16.277, 16.409, 16.255, 16.359,
	15.442, 15.462, 16.169, 16.548, 15.947, 15.906, 15.744, 15.415, 14.764, 16.127, 14.593, 14.188,
	14.217, 14.919, 16.431, 17.687, 16.198, 16.779, 16.25, 14.384, 15.843, 15.813, 15.51, 14.902,
	14.628, 13.493, 13.103, 14.479, 13.958, 14.407, 14.271, 15.025, 14.975, 15.435, 16.17, 15.965,
	15.428, 16.265, 16, 16.338, 16.001, 15.333, 14.452, 14.478, 15.453, 16.487, 19.324, 19.752,
	18.272, 19.252, 19.494, 15.732, 14.327, 15.624, 14.027, 13.528, 15.35, 14.702, 13.942, 14.822,
	16.125, 14.81, 15.161, 14.975, 13.649, 15.088, 15.57, 15.563, 14.75, 14.675, 15.751, 17.766,
	18.752, 16.788, 17.866, 17.468, 16.643, 16.537, 15.753, 15.719, 14.458, 14.836, 15.014, 14.751,
	15.032, 16.751, 17.495, 18.082, 18.251, 17.41, 17.389, 17.095, 17.452, 15.949, 17.667, 18.103,
	17.884, 17.325, 17.86, 16.808, 18.981, 21.088, 19.598, 21.462, 21.568, 22.231, 21.768, 20.362,
	19.392, 22.421, 22.76, 21.234, 22.76, 20.993, 21.411, 21.081, 22.182, 22.808, 23.61, 20.607,
	20.838, 22.026, 22.534
];

const WORKBOOK = read(
	'Allen, R. C. “Prices and Wages in Valencia, 1392–1812” (workbook, from Hamilton’s prices), sheet “Prices”, section A4, on the page of Nuffield College, Oxford, archived by the Internet Archive',
	'https://web.archive.org/web/20120401231149/http://www.nuffield.ox.ac.uk/users/Allen/studer/valencia.xls',
	'A4) Consumer Price Index for Valencia, 1413-1785'
);
export const VALENCIA_CITES = [{ label: 'Valencia prices 1413–1785', cite: WORKBOOK }];

/** Years without a price of mutton, and hardly any of cheese. */
const NO_MEAT: [Year, Year][] = [
	[1449, 1502],
	[1651, 1702],
	[1759, 1768]
];
const note = (y: Year) =>
	`What a basket of bread, beans, meat, cheese, eggs, wine, oil, fuel, soap, candles and linen cost in Valencia, in diners, from Hamilton’s records (Allen’s workbook). Bread is worked out from wheat and wages${y >= 1551 ? ', and beans from wheat' : ''}.${y < VALENCIA_C_FROM ? ' Before 1504 eggs, soap and some cheese are worked out from meat and oil.' : ''}${NO_MEAT.some(([from, to]) => y >= from && y <= to) ? ' The workbook has no price of mutton for this year: it carries one across the gap, for it and for most of the cheese.' : ''} ${citeText(WORKBOOK)}`;

export const VALENCIA_PRICES: { year: Year; value: number; tier: Tier; note: string }[] =
	DINERS.map((value, i) => {
		const year = VALENCIA_FROM + i;
		return { year, value, tier: year < VALENCIA_C_FROM ? 'D' : 'C', note: note(year) };
	});
