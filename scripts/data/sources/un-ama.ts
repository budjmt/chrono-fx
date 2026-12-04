/**
 * Exchange rates from the UN's National Accounts Main Aggregates ("IMF based exchange rate"), for
 * years the databases leave out. Where they overlap it repeats the IMF's yearly averages; what it adds
 * is the UN's own operational rates, for countries that weren't IMF members or stopped reporting.
 * Rates are in each country's latest unit, whatever it used at the time.
 */
import type { CurrencyId, Tier } from '../../../src/lib/domain/types.js';
import { cached } from './fetch.js';
import { readSheets } from './xlsx.js';

const URL = 'https://unstats.un.org/unsd/amaapi/api/file/30';

/** The official rate of a currency that couldn't be freely exchanged. */
const CONTROLLED =
	'The official rate. The currency couldn’t be freely exchanged, so it says little about what money was worth.';
const RECENT = 'The rate the UN uses for its own operations, close to the official average.';

export const UN_FILLS: {
	country: string;
	id: CurrencyId;
	/** The unit the UN's figures are in, if not `id` itself. */
	unit?: CurrencyId;
	years: [from: number, to: number];
	tier: Tier;
	note: string;
}[] = [
	{ country: 'USSR (Former)', id: 'SUR', years: [1970, 1990], tier: 'C', note: CONTROLLED },
	{
		country: 'Czechoslovakia (Former)',
		id: 'CSK',
		years: [1970, 1990],
		tier: 'C',
		note: CONTROLLED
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
	{ country: 'D.P.R. of Korea', id: 'KPW', years: [1970, 2001], tier: 'C', note: CONTROLLED },
	{
		country: 'D.P.R. of Korea',
		id: 'KPW',
		years: [2002, 2024],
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
	const sheets = readSheets(await cached('un-ama-rates.xlsx', URL));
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
