/**
 * Exchange rates from the UN's National Accounts Main Aggregates ("IMF based exchange rate"), for
 * years the databases leave out. Where they overlap it repeats the IMF's yearly averages; what it adds
 * is the UN's own operational rates, for countries that weren't IMF members or stopped reporting.
 * Rates are in each country's latest unit, whatever it used at the time.
 */
import type { CurrencyId, Tier } from '../../../src/lib/domain/types.js';
import { book, doc, type Citation } from '../cite.js';
import { cachedSheets } from './xlsx.js';

const URL = 'https://unstats.un.org/unsd/amaapi/api/file/30';

/** The official rate of a currency that couldn't be freely exchanged. */
const CONTROLLED =
	'The official rate. The currency couldn’t be freely exchanged, so it says little about what money was worth.';
const FULL_YEAR =
	'The UN’s average for the whole year. The IMF’s monthly rates, which the other databases use, cover only part of it.';
const RECENT = 'The rate the UN uses for its own operations, close to the official average.';

export const UN_FILLS: {
	country: string;
	id: CurrencyId;
	/** The unit the UN's figures are in, if not `id` itself. */
	unit?: CurrencyId;
	years: [from: number, to: number];
	tier: Tier;
	note: string;
	/** The note's sources, cited after it and checked by `pnpm data:citations`. */
	cites?: Citation[];
}[] = [
	{ country: 'USSR (Former)', id: 'SUR', years: [1970, 1990], tier: 'C', note: CONTROLLED },
	// R-171: the north, whose rial went on through the union.
	{
		country: 'Yemen Arab Republic (Former)',
		id: 'YER',
		years: [1973, 1989],
		tier: 'B',
		note: 'The rate in the Yemen Arab Republic, or North Yemen, whose rial it was until 1990.'
	},
	// R-010: the UN's figures are the commercial rate in every year (World Bank table 3.5).
	{
		country: 'Czechoslovakia (Former)',
		id: 'CSK',
		years: [1970, 1989],
		tier: 'C',
		note: 'The commercial rate, used for trade; the official rate, used for statistics, was about 5 to 7 koruny to the dollar. The koruna couldn’t be freely exchanged, so it says little about what money was worth.',
		cites: [
			book(
				'wb-czechoslovakia-1991',
				54,
				'An official exchange rate was used for statistical purposes; a commercial exchange rate was used for all merchandise and many services transactions'
			),
			book('wb-czechoslovakia-1991', 151, [
				'Official rate 1/ 7.20 7.20 6.61 5.86 5.86 5.58 5.77 5.67 5.43 5.32',
				'Commercial rate 2/ 7/ 27.00 27.00 24.79 21.98 21.98 20.93 21.64 15.03 14.39 14.10'
			])
		]
	},
	{
		country: 'Czechoslovakia (Former)',
		id: 'CSK',
		years: [1990, 1990],
		tier: 'C',
		note: 'A single rate from 8 January, 17 koruny to the dollar, devalued to 24 in October.',
		cites: [
			book(
				'wb-czechoslovakia-1991',
				54,
				'On January 8, 1990, they were unified at the level of US$1 - Kcs 17'
			)
		]
	},
	{
		country: 'Czechia',
		id: 'CSK',
		years: [1991, 1992],
		tier: 'B',
		note: 'From the Czech koruna’s figures: it replaced the Czechoslovak one at par in 1993.'
	},
	{ country: 'Bulgaria', id: 'BGL', unit: 'BGN', years: [1976, 1984], tier: 'C', note: CONTROLLED },
	{ country: 'Albania', id: 'ALL', years: [1970, 1991], tier: 'C', note: CONTROLLED },
	{ country: 'Mongolia', id: 'MNT', years: [1970, 1989], tier: 'C', note: CONTROLLED },
	// R-111: years for which the other databases average only some of the months (FX_EXCLUDE).
	{
		country: 'Mongolia',
		id: 'MNT',
		years: [1990, 1990],
		tier: 'C',
		note: 'The official average; the rate rose to 5.63 in July 1990. The currency couldn’t be freely exchanged, so it says little about what money was worth.'
	},
	{
		country: 'Sao Tome and Principe',
		id: 'STD',
		unit: 'STN',
		years: [1991, 1991],
		tier: 'B',
		note: FULL_YEAR
	},
	{ country: 'Republic of Moldova', id: 'MDL', years: [1994, 1994], tier: 'D', note: FULL_YEAR },
	{
		country: 'Russian Federation',
		id: 'RUR',
		unit: 'RUB',
		years: [1992, 1992],
		tier: 'D',
		note: FULL_YEAR
	},
	{
		country: 'Russian Federation',
		id: 'SUR',
		unit: 'RUB',
		years: [1992, 1992],
		tier: 'D',
		note: FULL_YEAR
	},
	{ country: 'Ukraine', id: 'UAK', unit: 'UAH', years: [1992, 1992], tier: 'D', note: FULL_YEAR },
	{ country: 'Cambodia', id: 'KHR', years: [1980, 1989], tier: 'C', note: CONTROLLED },
	{
		country: 'Yemen Democratic (Former)',
		id: 'YDD',
		years: [1970, 1989],
		tier: 'C',
		note: CONTROLLED
	},
	{ country: 'Cuba', id: 'CUP', years: [1975, 1993], tier: 'C', note: CONTROLLED },
	{
		country: 'Cuba',
		id: 'CUP',
		years: [1994, 2020],
		tier: 'D',
		note: 'The official rate for companies, 1 peso to the dollar. People paid about 24 pesos, the state exchange offices’ price, for a convertible peso worth about a dollar.'
	},
	// R-010: the UN's first figure is the noncommercial rate, not the nominal one before it.
	{
		country: 'D.P.R. of Korea',
		id: 'X-KPL',
		years: [1970, 1970],
		tier: 'C',
		note: 'The UN’s figures start here, at the noncommercial rate for dealings with capitalist countries; the nominal rate of the years before was 1.20 won to the dollar. The won couldn’t be freely exchanged, so it says little about what money was worth.',
		cites: [
			doc('nautilus-dprk-monetary', [
				'The nominal cross rate against the US dollar remained 1.20 North Korean won = US$1.',
				'another noncommercial rate of 2.57 North Korean won = US$1 for transactions with capitalist countries'
			])
		]
	},
	{ country: 'D.P.R. of Korea', id: 'X-KPL', years: [1971, 2001], tier: 'C', note: CONTROLLED },
	{
		country: 'D.P.R. of Korea',
		id: 'X-KPL',
		years: [2002, 2002],
		tier: 'D',
		note: 'The official rate. It was raised to the market’s level in the summer, but by April 2003 a dollar cost 670 won on the market.'
	},
	{
		// The market's rates take these years (market-years.ts).
		country: 'D.P.R. of Korea',
		id: 'X-KPL',
		years: [2003, 2009],
		tier: 'D',
		note: 'The official rate. Markets in North Korea quote a dollar at many times this price.'
	},
	{
		country: 'D.P.R. of Korea',
		id: 'KPW',
		years: [2010, 2024],
		tier: 'D',
		note: 'The official rate. Markets in North Korea quote a dollar at many times this price.'
	},
	{
		country: 'Somalia',
		id: 'SOS',
		years: [1990, 2008],
		tier: 'C',
		note: 'The rate the UN used for its own operations: Somalia had no working central bank.'
	},
	{
		country: 'Iraq',
		id: 'IQD',
		years: [1971, 1971],
		tier: 'B',
		note: 'The IMF’s official average in the dinar of the time; the other databases change unit during the year.'
	},
	{
		country: 'Djibouti',
		id: 'DJF',
		years: [1970, 1976],
		tier: 'B',
		note: 'The IMF’s official average. The franc was fixed to the US dollar.'
	},
	{ country: 'Afghanistan', id: 'AFN', years: [2021, 2024], tier: 'B', note: RECENT },
	{ country: 'Guinea', id: 'GNF', years: [2021, 2024], tier: 'B', note: RECENT },
	{ country: 'Malawi', id: 'MWK', years: [2024, 2024], tier: 'B', note: RECENT },
	{ country: 'Mauritania', id: 'MRU', years: [2024, 2024], tier: 'B', note: RECENT },
	{ country: 'Sierra Leone', id: 'SLE', years: [2024, 2024], tier: 'B', note: RECENT },
	{ country: 'Sudan', id: 'SDG', years: [2023, 2024], tier: 'C', note: RECENT }
];

/** Every fill, in the UN's unit. */
export async function unAmaFx() {
	const sheets = await cachedSheets('un-ama-rates.xlsx', URL);
	const rows = sheets.find((s) => s.some((r) => r.D === 'IMF based exchange rate'));
	const years = rows?.find((r) => r.A === 'CountryID');
	if (!rows || !years) throw new Error('UN exchange rates: unexpected layout');
	const columns = new Map(Object.entries(years).map(([c, v]) => [Math.round(Number(v)), c]));
	return UN_FILLS.flatMap((f) => {
		const row = rows.find((r) => r.B === f.country && r.D === 'IMF based exchange rate');
		if (!row) throw new Error(`UN exchange rates: no ${f.country}`);
		return Array.from({ length: f.years[1] - f.years[0] + 1 }, (_, i) => {
			const year = f.years[0] + i;
			const value = Number(row[columns.get(year) ?? '']);
			if (!(value > 0)) throw new Error(`UN exchange rates: no ${f.country} ${year}`);
			return { ...f, year, value };
		});
	});
}
