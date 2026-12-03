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
 * differs. Sources of imagery rather than data (flags) have no tier.
 */
export const CONTEXT: Record<
	SourceId,
	{ group: SourceGroup; context: string; tier?: Tier; tierNote?: string }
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
	'flag-icons': {
		group: 'catalog',
		context:
			'Flags of current currencies whose code names their issuer (JPY: Japan). Unions without a single issuer (XOF) show the glyph badge alone.'
	},
	wikidata: {
		group: 'catalog',
		context:
			'Which Wikipedia article covers each currency (by its ISO 4217 code), symbols that CLDR lacks, and the dates of historical flags: a historical currency shows its issuer’s flag of the time only when Wikidata dates one to the currency’s last year.'
	},
	'wikimedia-commons': {
		group: 'catalog',
		context:
			'Banknote and coin pictures, and historical flags. Only freely licensed files are used; each is credited in the currency’s details.'
	},
	'wikipedia-infobox': {
		group: 'catalog',
		context:
			'Symbols that CLDR and Wikidata lack, and banknote and coin pictures, from the infobox of an article about that currency alone.'
	},
	'wb-fx': {
		group: 'fx',
		tier: 'A',
		tierNote:
			'C for official rates under exchange controls (the market rate differed); D in years when prices more than doubled.',
		context: 'First choice for annual exchange rates from 1960.'
	},
	'wb-dec-fx': {
		group: 'fx',
		tier: 'C',
		context:
			'Venezuela 2012–2019 and 2021, and Zimbabwe 2024, where the official average was nominal, covered part of the year or mixed two units. The World Bank’s own estimate of the rate in use, without a published method. In 2016 and 2017 the parallel rate was several times higher still.'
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
	'fed-bms-1914-1941': {
		group: 'fx',
		tier: 'B',
		context:
			'The Reichsmark’s New York rate for 1924 (paper-mark quotations restated at 10¹² to the reichsmark, joined to the new reichsmark’s from October 29) and 1941 (quotations through June 14), where Clio Infra’s figures are wrong; transcribed from the printed table.'
	},
	'un-ama': {
		group: 'fx',
		tier: 'B',
		context:
			'Average official exchange rates for Yugoslavia 1970–1989, which the other databases used here leave out. Given in the 1990 dinar and returned to the dinar of the time; they agree with the National Bank’s own Deutsche Mark lists within 2% in most years.'
	},
	'oenb-dinar': {
		group: 'fx',
		tier: 'B',
		context:
			'The Yugoslav dinar’s legal parity against the dollar for 1961–1969, from a study published by the Austrian central bank. Rated C before 1966, when taxes and subsidies on trade made the rates actually paid differ from it.'
	},
	'wb-yugoslavia-1961': {
		group: 'fx',
		tier: 'C',
		context:
			'The rate of 632 dinars per dollar that most Yugoslav trade was based on in the late 1950s, and that the World Bank used itself. Each good had its own multiplier, so it is the middle of a wide range.'
	},
	'nby-lists': {
		group: 'fx',
		tier: 'C',
		context:
			'The new dinar’s official peg to the Deutsche Mark, 1994–2000, turned into yearly averages. Used instead of the World Bank’s figures, which are year-end rates. Black-market rates were often weaker.'
	},
	'oecd-yugoslavia': {
		group: 'prices',
		tier: 'B',
		context:
			'Yugoslavia’s official cost-of-living index for 1956–1989, transcribed from four surveys. Those from 1972 on share a base year and agree where they overlap, apart from a provisional 1971 figure; the 1965 one is joined to them at 1963–64, where both rise 11%.'
	},
	'panic-2023': {
		group: 'prices',
		tier: 'D',
		context:
			'Yugoslavia’s monthly retail price index for 1990 and 1991, averaged by year. It reprints official figures from Bukvić and Ilić (1996); the rise between the two years matches the one in Petrović, Bogetić and Vujošević (1999). Its link to 1989 is our estimate, from monthly changes in the OECD’s 1990 survey.'
	},
	'reichsamt-1925': {
		group: 'fx',
		tier: 'B',
		tierNote: 'D in 1920 and 1922, when prices more than doubled.',
		context:
			'Germany’s statistical office on the inflation it had just lived through: the dollar’s average price in Berlin for 1914–1922, and the national cost-of-living index for 1920–1922. Transcribed from the printed tables.'
	},
	'destatis-1972': {
		group: 'prices',
		tier: 'C',
		context:
			'German food prices for 1881–1913 (no wider index exists), and the official comparison of 1913/14 with 1924 that carries prices across the hyperinflation.'
	},
	'marton-2012': {
		group: 'prices',
		tier: 'B',
		context:
			'Official Hungarian consumer prices for 1953–71, and the comparison of 1938 with the forint’s opening prices in 1946 that carries prices across the hyperinflation.'
	},
	'bundesbank-ppe': {
		group: 'prices',
		tier: 'C',
		context:
			'What a mark would buy, for 1873–1880 (prices in Nuremberg) and 1914–1919, which the Bundesbank marks as highly uncertain. Printed to one decimal, so levels are rounded by up to 4%.'
	},
	'pwt-xr': {
		group: 'fx',
		tier: 'C',
		context:
			'Exchange rates for Iraq 1991–2002, when the official rate (0.31 dinars per dollar) was nominal and the market paid hundreds to thousands. The Table’s “market+estimated” series doesn’t document how Iraq’s figures were made, so they are rated C as estimates.'
	},
	'reinhart-parallel': {
		group: 'fx',
		context:
			'Rates the reliability of official exchange rates for 1946–1998: where the parallel (black) market priced the dollar more than 10% above the official rate on average in a year, and the value shown is that official rate, it is rated C (Uncertain). Not a source of the rates themselves.'
	},
	'irr-unified': {
		group: 'fx',
		context:
			'Confirms a dual, multiple or parallel exchange market in a year before an official rate is rated C for a parallel premium (Reinhart and Rogoff).'
	},
	'fed-bms-1941-1970': {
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
			'Fills gaps inside other price indices (Barbados 2020–21, Suriname 2018, Djibouti 1991–99), chained to them at both ends, or at the one end it reaches; bridges Lesotho 1997–98, where the World Bank index changes base (the earlier years are moved to join it), and replaces the World Bank’s 2001 for Lesotho. Actual years only, never projections; rated secondary because the IMF attributes the series to its staff’s calculations.'
	},
	'escwa-sa-1989': {
		group: 'prices',
		tier: 'A',
		context:
			'Iraq’s official consumer price index for 1979–1987 (Central Statistical Organization), which no database carries; transcribed from the printed table and chained to the World Bank series at 1978. Iraq published nothing for 1988–1989, and the World Bank series restarts in 1990 on a different base, so conversions across those years are unavailable.'
	},
	'lon-syb-1931-32': {
		group: 'prices',
		tier: 'B',
		context:
			'Cost of living for Egypt 1921–1928 (Cairo), Colombia 1924–1931 (16 towns) and Italy 1929 (Milan), replacing Clio Infra’s figures, which diverge from these indices, and Hungary 1925–1928 (Budapest); transcribed from the printed table. Egypt is chained to the 1938/39 yearbook at 1929, Colombia at 1923, Italy at 1928 and 1930, Hungary to the 1942/44 yearbook at 1929.'
	},
	'lon-syb-1938-39': {
		group: 'prices',
		tier: 'B',
		context:
			'Egypt’s cost of living for 1929–1938 (Cairo), replacing Clio Infra’s figures, which fall far below the index after 1920; transcribed from the printed table and chained at 1939, where Clio Infra rejoins it. Egypt’s earlier years are moved to join the index at 1920.'
	},
	'lon-syb-1942-44': {
		group: 'prices',
		tier: 'B',
		context:
			'Cost of living for Southern Rhodesia 1929–1944 (six towns), the base of Rhodesian prices before 1980, which Clio Infra’s rates extend; Hungary 1929–1943 (Budapest), the pengő-era index; Colombia 1938–1943 (Bogotá), replacing Clio Infra’s figures, which leave 1941 blank, chained at 1937 and 1944; and the link between Egypt’s 1938 and 1939. Transcribed from the printed table.'
	},
	'un-syb-1961': {
		group: 'prices',
		tier: 'B',
		context:
			'Consumer prices for Greece 1955–1957 (Athens) and South Korea 1952–1959 (Seoul), replacing Clio Infra’s figures for those years, which are out of line with the indices around them; transcribed from the printed table and chained to the neighbouring years (Greece at 1954 and 1958, Korea to the World Bank series at 1960).'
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
	'imf-cr-96-104': {
		group: 'prices',
		tier: 'D',
		context:
			'Bosnian retail prices for 1992–94, from the yearly changes the statistical office in Sarajevo gave the IMF, chained to the IMF World Economic Outlook at 1995. They cover the government-held area in wartime, so they show orders of magnitude only.'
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
