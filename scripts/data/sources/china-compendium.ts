/**
 * China's consumer prices, 1950–1977, from the National Bureau of Statistics' _China Compendium of
 * Statistics 1949–2008_ (_Xin Zhongguo liushi nian tongji ziliao huibian_, China Statistics Press,
 * 2010), table 1-22, "Fixed-base Price Indices", p. 24: the consumer price index, 1950 = 100
 * (R-019). From 1978 to 1990 its year-on-year changes match BIS's and the World Bank's within 0.2
 * points, so it is joined to BIS at 1978. It replaces Ten Great Years' retail index for 1951–58
 * (which it agrees with in direction, kept as a check in the research notes) and Clio Infra's
 * 1962–77, which rises about 1% every year where the official index falls.
 */
import { book } from '../cite.js';

/** Consumer price index, 1950 = 100 (table 1-22). */
export const CC_CPI: Record<number, number> = {
	1950: 100,
	1951: 112.5,
	1952: 115.5,
	1953: 121.4,
	1954: 123.1,
	1955: 123.5,
	1956: 123.4,
	1957: 126.6,
	1958: 125.2,
	1959: 125.6,
	1960: 128.8,
	1961: 149.6,
	1962: 155.3,
	1963: 146.1,
	1964: 140.7,
	1965: 139.0,
	1966: 137.3,
	1967: 136.4,
	1968: 136.5,
	1969: 137.8,
	1970: 137.8,
	1971: 137.7,
	1972: 137.9,
	1973: 138.0,
	1974: 138.9,
	1975: 139.5,
	1976: 139.9,
	1977: 143.7,
	1978: 144.7
};
/** The year the index is joined to the series after it. */
export const CC_JOIN = 1978;

export const CC_NOTE =
	'The national consumer price index, 1950 = 100, from the National Bureau of Statistics’ China Compendium of Statistics 1949–2008 (2010), table 1-22, p. 24, joined to BIS’s index at 1978. Official figures, of prices the state set for most of these years.';

/** The table's rows as OCR reads them, checked by `pnpm data:citations`. */
export const CC_CITES = [
	{
		label: 'CN consumer prices 1950–1978 (China Compendium of Statistics, table 1-22)',
		cite: book('china-compendium', 24, [
			'Fixed-base Price Indices',
			'1951 112.5 112.2',
			'1958 125.2 121.6',
			'1961 149.6 147.0',
			'1963 146.1 143.6',
			'1977 143.7 135.0',
			'1978 144.7 100.0 135.9'
		])
	}
];
