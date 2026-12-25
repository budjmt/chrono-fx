/**
 * Official rates of the Eastern bloc, 1946–69, and of Ecuador in 1950, from the parity tables of the
 * two Germanies' statistical yearbooks, read from the page scans (Mannheim University Library). They agree with each other:
 *   - West, 1955, pp. 368–369: US cents at the end of 1948 and of 1952–54, and the dates parities changed.
 *   - West, 1967, p. 385: parities at the end of 1966 and the dates they began.
 *   - East, 1957, p. 531 (as of 1 February 1958): parities and the periods they were in force from 1949, in East German
 *     marks (3.33 to the dollar until October 1953, 2.22 after) and roubles (4 to the dollar).
 *   - East, 1970, p. 86* (January 1970): the same for that month.
 * The East's editions of 1959 and 1962 (December 1959 and 1961) have the same parities as 1957's.
 *
 * Nobody could freely change the Eastern bloc's currencies, so all are rated C. They go before the
 * databases, which have the same figures for Poland, Hungary and Romania without saying so. A year
 * with a change is weighted by days.
 */
import type { CurrencyId } from '../../../src/lib/domain/types.js';

export type GermanSource = 'stjb-1955' | 'stjb-1967' | 'stjb-ddr-1957' | 'stjb-ddr-1970';

const CONTROLLED =
	'The currency couldn’t be freely exchanged, so it says little about what money was worth.';

/** Not one of the controlled currencies. */
const ECUADOR = 'ECS';

const RATES: {
	id: CurrencyId;
	years: [from: number, to: number];
	perUsd: number;
	source: GermanSource;
	what: string;
}[] = [
	{
		id: 'BGO',
		years: [1948, 1948],
		perUsd: 286.5,
		source: 'stjb-1955',
		what: 'The official rate at the end of the year, 0.349 US cents (286.50 leva to the dollar; p. 368).'
	},
	{
		id: 'BGO',
		years: [1949, 1952],
		perUsd: 286.5,
		source: 'stjb-ddr-1957',
		what: 'The official rate, derived: 1.17 marks to 100 leva from March 1949 (p. 531), at 3.33 marks to the dollar (p. 532), is about 285 leva, so the 286.50 of 1946–48 is kept until the reform of May 1952.'
	},
	{
		id: 'BGM',
		years: [1952, 1954],
		perUsd: 6.8,
		source: 'stjb-1955',
		what: 'The official rate, 6.80 leva to the dollar from May 1952 (pp. 368–369).'
	},
	{
		id: 'BGM',
		years: [1955, 1961],
		perUsd: 6.8,
		source: 'stjb-ddr-1957',
		what: 'The official rate, 6.80 leva to the dollar until the end of 1961 (p. 531, and the same in the editions of 1959 and 1962).'
	},
	{
		id: 'ROL',
		years: [1952, 1953],
		perUsd: 11.2,
		source: 'stjb-1955',
		what: 'The official rate, 11.20 lei to the dollar from January 1952 (pp. 368–369).'
	},
	{
		id: 'ROL',
		years: [1954, 1954],
		perUsd: (31 * 11.2 + 334 * 6) / 365,
		source: 'stjb-1967',
		what: 'The official rate, 11.20 lei to the dollar until February 1954, then 6.00: weighted by days (p. 385).'
	},
	{
		id: 'ROL',
		years: [1955, 1956],
		perUsd: 6,
		source: 'stjb-1967',
		what: 'The official rate, 6.00 lei to the dollar from February 1954 (p. 385).'
	},
	{
		id: 'ROL',
		years: [1957, 1966],
		perUsd: 6,
		source: 'stjb-1967',
		what: 'The official rate, 6.00 lei to the dollar from February 1954 (p. 385).'
	},
	{
		id: 'ROL',
		years: [1967, 1969],
		perUsd: 6,
		source: 'stjb-ddr-1970',
		what: 'The official rate, 6.00 lei to the dollar (p. 86*).'
	},
	{
		id: 'X-ROU',
		years: [1948, 1948],
		perUsd: 150,
		source: 'stjb-1955',
		what: 'The official rate at the end of the year, 0.667 US cents (150 lei to the dollar; p. 368).'
	},
	{
		id: 'X-ROU',
		years: [1949, 1951],
		perUsd: 150,
		source: 'stjb-ddr-1957',
		what: 'The official rate, about 150 lei to the dollar until the reform of January 1952 (p. 531).'
	},
	{
		id: 'PLZ',
		years: [1951, 1966],
		perUsd: 4,
		source: 'stjb-1967',
		what: 'The official rate, 4.00 złotys to the dollar from 30 October 1950 (p. 385).'
	},
	{
		id: 'PLZ',
		years: [1967, 1969],
		perUsd: 4,
		source: 'stjb-ddr-1970',
		what: 'The official rate, 4.00 złotys to the dollar (p. 86*).'
	},
	{
		id: 'X-CSR',
		years: [1947, 1952],
		perUsd: 50,
		source: 'stjb-1955',
		what: 'The official rate, 50 korunas to the dollar from 18 December 1946 until the reform of June 1953 (pp. 368–369).'
	},
	{
		id: 'X-CSR',
		years: [1953, 1953],
		perUsd: 50,
		source: 'stjb-1955',
		what: 'The official rate until the reform of 1 June, 50 korunas to the dollar (pp. 368–369).'
	},
	{
		id: 'CSK',
		years: [1953, 1966],
		perUsd: 7.2,
		source: 'stjb-1967',
		what: 'The official rate, 7.20 korunas to the dollar from June 1953 (p. 385). From 1970 we have the UN’s rate, which is nearly four times as many.'
	},
	{
		id: 'CSK',
		years: [1967, 1969],
		perUsd: 7.2,
		source: 'stjb-ddr-1970',
		what: 'The official rate, 7.20 korunas to the dollar (p. 86*). From 1970 we have the UN’s rate, which is nearly four times as many.'
	},
	{
		id: 'HUF',
		years: [1946, 1966],
		perUsd: 11.74,
		source: 'stjb-1967',
		what: 'The official rate, 11.74 forints to the dollar from August 1946 (p. 385).'
	},
	{
		id: 'HUF',
		years: [1967, 1967],
		perUsd: 11.74,
		source: 'stjb-ddr-1970',
		what: 'The official rate, 11.74 forints to the dollar (p. 86*). From 1968 we have the World Bank’s, the rate for trade, which is five times as many.'
	},
	{
		// Parities as printed, in US cents: 7.407 at the end of 1948 and 6.667 from 2 December 1950.
		id: ECUADOR,
		years: [1950, 1950],
		perUsd: (335 * 13.5 + 30 * 15) / 365,
		source: 'stjb-1955',
		what: 'The official rate, 13.50 sucres to the dollar until 2 December, then 15.00: weighted by days (pp. 368–369). Several rates applied.'
	},
	{
		id: 'ALK',
		years: [1949, 1965],
		perUsd: 50,
		source: 'stjb-ddr-1957',
		what: 'The official rate, 50 lekë to the dollar as fixed in July 1947, derived: 6.67 marks to 100 lekë from March 1949 and 4.44 from November 1953 (p. 531), at 3.33 and then 2.22 marks to the dollar (p. 532). The same in the editions of 1959 and 1962.'
	},
	{
		id: 'ALL',
		years: [1965, 1966],
		perUsd: 5,
		source: 'stjb-1967',
		what: 'The official rate, 5 lekë to the dollar from August 1965 (p. 385).'
	},
	{
		id: 'ALL',
		years: [1967, 1969],
		perUsd: 5,
		source: 'stjb-ddr-1970',
		what: 'The official rate, 5 lekë to the dollar (p. 86*).'
	},
	{
		id: 'MNT',
		years: [1955, 1961],
		perUsd: 4,
		source: 'stjb-ddr-1957',
		what: 'The official rate, one Soviet rouble, or 4 tögrögs to the dollar, from January 1955 (p. 531, and the same in the editions of 1959 and 1962).'
	},
	{
		id: 'MNT',
		years: [1962, 1969],
		perUsd: 4,
		source: 'stjb-ddr-1970',
		what: 'The official rate, 4 tögrögs to the dollar (p. 86*).'
	},
	{
		id: 'X-KPL',
		years: [1959, 1969],
		perUsd: 400 / 333,
		source: 'stjb-ddr-1970',
		what: 'The official rate, 1.20 won to the dollar through the Soviet rouble (p. 86*, and the same in the editions of 1959 and 1962). From 1970 we have the UN’s rate, 2.57.'
	},
	{
		id: 'X-KPA',
		years: [1958, 1958],
		perUsd: (100 / 3.33) * 4,
		source: 'stjb-ddr-1957',
		what: 'The official rate, 100 won to 3.33 Soviet roubles from 1 December 1957 (p. 531): 120 to the dollar at 4 roubles (derived).'
	},
	{
		id: 'X-VNO',
		years: [1958, 1958],
		perUsd: (1000 / 1.36) * 4,
		source: 'stjb-ddr-1957',
		what: 'North Vietnam’s official rate, 1,000 đồng to 1.36 Soviet roubles from 1 September 1957 (p. 531): 2,941 to the dollar at 4 roubles (derived).'
	},
	{
		id: 'X-VNH',
		years: [1959, 1969],
		perUsd: 100 / 30.6 / 1.11,
		source: 'stjb-ddr-1970',
		what: 'North Vietnam’s official rate, 100 đồng to 30.60 Soviet roubles (p. 86*, and the same in the edition of 1962, p. 60*): 2.94 to the dollar at 1.11 dollars to the rouble (derived).'
	}
];

export function germanYearbookFx() {
	return RATES.flatMap(({ id, years: [from, to], perUsd, source, what }) =>
		Array.from({ length: to - from + 1 }, (_, i) => ({
			id,
			year: from + i,
			value: perUsd,
			source,
			tier: 'C' as const,
			note: id === ECUADOR ? what : `${what} ${CONTROLLED}`
		}))
	);
}
