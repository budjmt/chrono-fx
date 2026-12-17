/**
 * The Japanese military peso of the occupied Philippines, 1942–1945 (R-095): an economy of its own
 * ('PH-OCC'), like the Confederacy's, with Manila's cost of living in the notes and the Ballantyne
 * scale of their value in Philippine pesos.
 *
 * - Prices: Bureau of the Census and Statistics, Bulletin of Philippine Statistics I (1) (September
 *   1945), Table A, p. 9: the cost of living of wage earners and low-salaried workers in Manila,
 *   1941 = 100, by month to January 1945. Read from the page image (the text layer is unreadable);
 *   every figure agrees with the table's purchasing power of a peso (100 over the index).
 * - Rates: the Ballantyne scale, "Value in military notes of one Philippine Peso", by month, prepared
 *   for the Philippine Government by a United States Government expert and recognised by the
 *   Philippine courts (Gibbs, American Chamber of Commerce Journal, October 1949, p. 431). Read from
 *   the page image; the type's 5s look like 6s (June 1944 is 15.00 in the scale's steps, so March
 *   1943 is 1.15). Times the peso's par of two to the US dollar.
 */
import { monthNumber } from '../../../src/lib/domain/period.js';
import type { Tier, Year } from '../../../src/lib/domain/types.js';
import { book, citeText, read, wiki } from '../cite.js';
import type { MonthlyPrices, Months } from '../monthly.js';
import type { CuratedRates } from './hyperinflations.js';

export const PH_OCC = 'PH-OCC';

/** Manila's cost of living, 1941 = 100, January 1942 – January 1945. */
const MANILA: Record<number, number[]> = {
	1942: [107.7, 115.5, 129.4, 134.7, 143.3, 157.4, 169.6, 181.7, 186.2, 198.5, 208.6, 200.7],
	1943: [207.5, 221.2, 245.9, 271.8, 263.3, 247.1, 267.4, 384.8, 437.6, 503.9, 724.2, 1196.8],
	1944: [
		1608.6, 1890.8, 1975.1, 2367.2, 3363.3, 4966.1, 7085.9, 8155.1, 15387.0, 21570.8, 45227.3,
		64883.8
	],
	1945: [87318.6]
};

/** The Ballantyne scale: military pesos for one Philippine peso, 1942 – January 1945. */
const BALLANTYNE: Record<number, number[]> = {
	1942: Array(12).fill(1) as number[],
	1943: [1.05, 1.1, 1.15, 1.2, 1.25, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 2.5],
	1944: [4, 5, 6, 9, 12, 15, 20, 25, 30, 40, 60, 90],
	1945: [120]
};

/** Pesos to the US dollar, the peso's par throughout. */
const PESO_PAR = 2;

const months = (table: Record<number, number[]>, times = 1): Months =>
	new Map(
		Object.entries(table).flatMap(([y, ms]) =>
			ms.map((v, i): [number, number] => [monthNumber(Number(y), i + 1), v * times])
		)
	);
const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;

const TABLE_A = read(
	'Bureau of the Census and Statistics, Bulletin of Philippine Statistics, vol. I, no. 1 (Manila, September 1945), Table A, p. 9',
	'https://seadelt.net/Asset/Source/Document_ID-424_No-01.pdf',
	'Index numbers of the cost of living of wage earners and low-salaried workers and the purchasing power of a peso in Manila: 1935-1945'
);
const SCALE = book('gibbs-1949', 431, [
	'as the Ballantyne Scale, is as follows',
	'United States Government expert for the Philippine Govern'
]);
const AT_PAR = book(
	'gibbs-1949',
	431,
	'ordered that these military notes be accepted at par with Philippine pesos'
);
const PAR = wiki(
	'Philippine peso',
	'Its peg of ₱2 to the U.S. dollar was maintained until independence in 1946.'
);

const PRICE_NOTE = `The cost of living of wage earners and low-salaried workers in Manila, 1941 = 100, in the money in use: the military notes. ${citeText(TABLE_A)}`;
const RATE_NOTE = `The Ballantyne scale: the value in military notes of one Philippine peso, month by month, prepared for the Philippine Government by a United States Government expert and recognised by the Philippine courts, times the peso's par of two to the US dollar. The notes were issued at par with the peso in January 1942. ${citeText(SCALE)} ${citeText(PAR)}`;

/** The occupation's prices by year, the mean of its months (derived). */
export const PH_OCC_PRICES: { year: Year; value: number; tier: Tier; note: string }[] =
	Object.entries(MANILA).map(([y, ms]) => ({
		year: Number(y),
		value: mean(ms),
		tier: ms.length === 12 ? 'B' : 'C',
		note:
			ms.length === 12
				? `${PRICE_NOTE} The year's figure is the mean of its twelve months.`
				: `${PRICE_NOTE} January only, the table's last month and the scale's.`
	}));

/** Military pesos per US dollar by year, the mean of the scale's months (derived). */
export const PH_OCC_FX = Object.entries(BALLANTYNE).map(([y, ms]) => ({
	id: 'X-PHJ',
	to: 'USD',
	year: Number(y),
	ratio: mean(ms) * PESO_PAR,
	source: 'gibbs-1949' as const,
	tier: 'C' as Tier,
	note: `${RATE_NOTE} The year's mean of ${ms.length === 1 ? 'January, the last month the scale values' : 'its months'}.`
}));

/**
 * The peso's own prices in 1943–1944 (R-101), Manila's index in military notes divided month by
 * month by the Ballantyne scale, so in Philippine pesos (derived), as an index on 1941 = 100.
 * Clio Infra's figures follow the notes in 1943 (389 against 414) and something near pesos from
 * 1944, so they mix the two moneys. 1942 is left to Clio (the scale is 1, and the figures agree);
 * 1945 too (the notes were void after liberation).
 */
export const PH_PESO_PRICES: { year: Year; index: number; tier: Tier; note: string }[] = [
	1943, 1944
].map((year) => ({
	year,
	index: mean(MANILA[year]!.map((v, i) => v / BALLANTYNE[year]![i]!)),
	tier: 'D',
	note: `Manila's cost of living in military notes divided month by month by the Ballantyne scale, so in Philippine pesos, joined to the peso's 1941 (derived; R-101). Clio Infra's figure for this year mixes the notes' prices with the peso's. ${citeText(TABLE_A)} ${citeText(SCALE)}`
}));

export const PH_OCC_MONTHLY_PRICES: MonthlyPrices = {
	source: 'bps-1945',
	values: months(MANILA),
	tier: () => 'B',
	note: () => PRICE_NOTE
};

export const PH_OCC_MONTHLY_RATES: CuratedRates[] = [
	{
		currency: 'X-PHJ',
		source: 'gibbs-1949',
		values: months(BALLANTYNE, PESO_PAR),
		tier: 'C',
		note: RATE_NOTE
	}
];

export const PH_OCC_CITES = [TABLE_A, SCALE, AT_PAR, PAR].map((cite, i) => ({
	label: `Philippine occupation ${i}`,
	cite
}));
