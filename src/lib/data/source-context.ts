/**
 * Where each source is used, and how much confidence the app gives it, for the Sources panel
 * (README §6.3). Lineage citations get their context from the links themselves.
 */
import type { SourceId, Tier } from '#lib/domain/types.js';

export type SourceGroup = 'rates' | 'catalog' | 'fx' | 'prices' | 'lineage';

export const GROUPS: { id: SourceGroup; title: string; blurb: string }[] = [
	{ id: 'rates', title: 'Current exchange rates', blurb: 'Fetched live when the page opens.' },
	{
		id: 'catalog',
		title: 'Currency catalog',
		blurb: 'Which currencies exist, and where and when.'
	},
	{
		id: 'fx',
		title: 'Historical exchange rates',
		blurb: 'Annual average rates against the US dollar, for pinned years.'
	},
	{
		id: 'prices',
		title: 'Price indices',
		blurb: 'Consumer prices, for moving amounts through time.'
	},
	{
		id: 'lineage',
		title: 'Currency changes',
		blurb: 'Redenominations and replacements, with the ratio each source fixes.'
	}
];

/**
 * `tier` is the confidence values from the source get (TIER_INFO); `tierNote` says where it
 * differs.
 */
export const CONTEXT: Record<
	SourceId,
	{ group: SourceGroup; context: string; tier: Tier; tierNote?: string }
> = {
	frankfurter: {
		group: 'rates',
		tier: 'A',
		context: 'Primary source of current rates: a blend of about 110 central banks’ reference rates.'
	},
	fawazahmed0: {
		group: 'rates',
		tier: 'B',
		context:
			'Fallback for current rates when Frankfurter is unavailable or lacks a currency. Its upstream sources are undocumented.'
	},
	definition: {
		group: 'rates',
		tier: 'A',
		context: 'The US dollar is the base, so its rate is 1 by definition.'
	},
	cldr: {
		group: 'catalog',
		tier: 'A',
		context:
			'Currency names, symbols, decimal places and which territories used which currency when.'
	},
	'wb-fx': {
		group: 'fx',
		tier: 'A',
		tierNote:
			'C for official rates under exchange controls (the market rate differed); D in years when prices more than doubled.',
		context: 'First choice for annual exchange rates from 1960.'
	},
	'bis-fx': {
		group: 'fx',
		tier: 'A',
		tierNote:
			'B before 1960 (back data). C for official rates under exchange controls (the market rate differed); D in years when prices more than doubled.',
		context:
			'Annual exchange rates where the World Bank has none (sterling back to 1791), and a cross-check.'
	},
	'imf-fx': {
		group: 'fx',
		tier: 'A',
		tierNote:
			'C for official rates under exchange controls (the market rate differed); D in years when prices more than doubled.',
		context: 'Annual exchange rates for 1950–1956, returned to the units of the time.'
	},
	'fed-bms': {
		group: 'fx',
		tier: 'A',
		tierNote: 'B for years with a caveat (Italy 1946–47, Mexico 1948).',
		context:
			'Annual New York exchange rates for 1946–1949 (16 countries), transcribed from the printed table and checked against the scans; outranks BIS, the IMF and Clio Infra for those years, so 1949 cross rates use one averaging convention.'
	},
	'imf-par': {
		group: 'fx',
		tier: 'B',
		tierNote: 'C for currencies with multiple exchange rates, where the par may have been nominal.',
		context:
			'Official IMF par values for 1948–1949, filling about 35 currencies no market-rate source covers (Latin America, the Middle East, colonial currencies); 1949 weights the pre- and post-devaluation pars by days in force.'
	},
	'clio-fx': {
		group: 'fx',
		tier: 'B',
		tierNote: 'C before 1900.',
		context:
			'Exchange rates before 1957 (Denzel; Währungen der Welt; IMF), with unit changes undone.'
	},
	'eurostat-ecu': {
		group: 'fx',
		tier: 'A',
		context: 'Rates of the ECU (1979–1998) and the European Unit of Account (1975–1978).'
	},
	'wb-cpi': {
		group: 'prices',
		tier: 'A',
		context: 'First choice for consumer price indices from 1960.'
	},
	'bis-cpi': {
		group: 'prices',
		tier: 'A',
		tierNote: 'B before 1960.',
		context:
			'Long consumer price series (many from the 1900s–1920s), spliced onto the World Bank’s.'
	},
	'clio-cpi': {
		group: 'prices',
		tier: 'B',
		tierNote: 'C before 1900, and where blank years are taken as 0% inflation.',
		context:
			'Annual inflation rates used to extend price indices further back (e.g. the US to 1720).'
	},
	'imf-weo': {
		group: 'prices',
		tier: 'B',
		tierNote: 'C for Djibouti 1991–1999, where the IMF’s figures cover expatriate households only.',
		context:
			'Fills gaps inside other price indices (Barbados 2020–21, Suriname 2018, Djibouti 1991–99), chained to them at both ends, or at the one end it reaches. Actual years only, never projections; rated secondary because the IMF attributes the series to its staff’s calculations.'
	},
	'escwa-sa-1989': {
		group: 'prices',
		tier: 'A',
		context:
			'Iraq’s official consumer price index for 1979–1987 (Central Statistical Organization), which no database carries; transcribed from the printed table and chained to the World Bank series at 1978. Iraq published nothing for 1988–1989, and the World Bank series restarts in 1990 on a different base, so conversions across those years are unavailable.'
	},
	'un-syb-1981': {
		group: 'prices',
		tier: 'B',
		context:
			'Brunei’s consumer price index for 1978–1979 (Bandar Seri Begawan, excluding rent), transcribed from the printed table and chained to the World Bank series at 1977.'
	},
	'un-syb-1985': {
		group: 'prices',
		tier: 'B',
		tierNote: 'C for 1983, when the index covers Curaçao and Bonaire only.',
		context:
			'The Netherlands Antilles consumer price index, standing in for Aruba (then part of the Netherlands Antilles) in 1981–1983, chained to Aruba’s World Bank series at 1980 and 1984; the two agree within half a percent over 1980–84.'
	},
	'imf-cr-96-44': {
		group: 'prices',
		tier: 'C',
		context:
			'Djibouti’s expatriate consumer price index for 1989–1990 (1990 derived from the 1991 change), chained to the IMF World Economic Outlook at 1991. It covers expatriate households only, standing in for national prices; nothing covers 1988, and the World Bank’s 1979–1987 values are on a different base, so conversions across 1988 are unavailable.'
	},
	'eurostat-hicp': {
		group: 'prices',
		tier: 'A',
		context: 'The euro-area price index from 1996.'
	},
	'ea-synthetic': {
		group: 'prices',
		tier: 'C',
		context:
			'No official euro-area price index exists before 1990, so the app builds one: each year’s inflation is the GDP-weighted average of the 11 founding members’ consumer-price inflation (Germany, France, Italy, Spain, the Netherlands, Belgium, Austria, Portugal, Finland, Ireland and Luxembourg; World Bank CPI and GDP), chained onto the BIS euro-area series at 1990. Used for the euro, via the ECU, before 1990.'
	},
	'wb-gdp': {
		group: 'prices',
		tier: 'A',
		context: 'GDP weights for the synthetic euro-area index.'
	}
};

/**
 * Authority of the sources cited for currency changes, by kind: laws, central-bank and ISO
 * notices are official (A, the default); encyclopedias and reference books are secondary.
 * Each change keeps its own level (a C change is usually C because several ratios applied,
 * not because the source is weak).
 */
export const LINEAGE_SOURCE_TIER: Partial<Record<SourceId, Tier>> = {
	wikipedia: 'B',
	cbn: 'A',
	'loc-nicaragua': 'B'
};
