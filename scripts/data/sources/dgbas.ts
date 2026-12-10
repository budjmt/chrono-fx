/**
 * Taiwan's consumer price index, 1959–2025, 2021 = 100: the Directorate-General of Budget, Accounting
 * and Statistics' linked series (Time Series of Consumer Price Indices, cpiidx.xls / .ods, column N, the
 * yearly index; read 2026-12-09, R-023). Urban prices to 1980; to 1970 from Taiwan Province alone
 * (the table's note 2). Open Government Data License, version 1.0: attribution required. 2026 is
 * partial and left out.
 */
export const DGBAS_CPI: Record<number, number> = {
	1959: 10.57,
	1960: 12.53,
	1961: 13.51,
	1962: 13.83,
	1963: 14.13,
	1964: 14.11,
	1965: 14.1,
	1966: 14.38,
	1967: 14.87,
	1968: 16.04,
	1969: 16.86,
	1970: 17.46,
	1971: 17.94,
	1972: 18.48,
	1973: 19.99,
	1974: 29.48,
	1975: 31.02,
	1976: 31.8,
	1977: 34.03,
	1978: 36,
	1979: 39.51,
	1980: 47.02,
	1981: 54.7,
	1982: 56.32,
	1983: 57.09,
	1984: 57.07,
	1985: 56.98,
	1986: 57.38,
	1987: 57.67,
	1988: 58.41,
	1989: 60.99,
	1990: 63.51,
	1991: 65.81,
	1992: 68.75,
	1993: 70.77,
	1994: 73.67,
	1995: 76.37,
	1996: 78.72,
	1997: 79.43,
	1998: 80.77,
	1999: 80.91,
	2000: 81.92,
	2001: 81.92,
	2002: 81.76,
	2003: 81.53,
	2004: 82.84,
	2005: 84.75,
	2006: 85.26,
	2007: 86.79,
	2008: 89.86,
	2009: 89.07,
	2010: 89.93,
	2011: 91.21,
	2012: 92.97,
	2013: 93.71,
	2014: 94.83,
	2015: 94.54,
	2016: 95.86,
	2017: 96.45,
	2018: 97.76,
	2019: 98.3,
	2020: 98.07,
	2021: 100,
	2022: 102.95,
	2023: 105.51,
	2024: 107.81,
	2025: 109.6
};

/** Through this year the index is the urban one, linked by the publisher: rated B. */
export const DGBAS_URBAN_TO = 1980;

export const DGBAS_URBAN_NOTE =
	'Urban consumer prices, linked by the statistics office to its later all-territory index; to 1970 from Taiwan Province alone.';
