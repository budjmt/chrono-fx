/**
 * Market exchange rates from the Penn World Table, for years whose official rate was nominal and
 * no other source gives a market rate. PWT 11.0, variable `xr` ("exchange rate, market+estimated",
 * national currency per US dollar), as published on FRED (series XRNCUSIQA618NRUG, "Public
 * Domain: Citation Requested"). Cite: Feenstra, Inklaar and Timmer (2015), "The Next Generation
 * of the Penn World Table", American Economic Review 105(10), 3150–3182.
 *
 * Iraq 1991–2002: after the Gulf War the official rate stayed at 0.31 dinars per dollar while the
 * market rate ran to thousands (CIA World Factbook 1995: 1,200 on the black market in March 1995).
 * PWT's values are in the dinar of the time. Its Iraq series is "market+estimated" with an
 * undocumented derivation (it gives 1.60 per dollar for 1970, against the official 0.357), so it is
 * rated C and its note says so (financial-history audit, 2026-12-01). Its Liberia series is 1.00 throughout (the parity),
 * so it doesn't help there.
 */
import type { Obs } from './index.js';
import { book, citeText } from '../cite.js';
import { TAIWAN_MULTIPLE_RATES } from '../curation.js';

/**
 * Taiwan 1957–1983, which the World Bank and IMF leave out: PWT's yearly `xr`, in New Taiwan dollars.
 * From 1984 it agrees with the Federal Reserve's and the BIS's rates to within 0.5%.
 */
const TAIWAN_XR: Record<number, number> = {
	1957: 24.78,
	1958: 24.78,
	1959: 36.38,
	1960: 36.38,
	1961: 40,
	1962: 40,
	1963: 40,
	1964: 40,
	1965: 40,
	1966: 40,
	1967: 40,
	1968: 40,
	1969: 40,
	1970: 40,
	1971: 40,
	1972: 40,
	1973: 38.25,
	1974: 38,
	1975: 38,
	1976: 38,
	1977: 38,
	1978: 36.95,
	1979: 36,
	1980: 36,
	1981: 36.79,
	1982: 39.12,
	1983: 40.06 // the BIS has only October to December (R-111)
};

/**
 * Taiwan's household consumption deflator 1951–1980: `v_c` / `q_c` in PWT's national accounts file
 * (pwt110_na_data.xlsx), 2021 = 1. Stands in for consumer prices before the IMF's index (1980).
 */
export const TAIWAN_DEFLATOR: Record<number, number> = {
	1951: 0.07787,
	1952: 0.09495,
	1953: 0.11785,
	1954: 0.11603,
	1955: 0.12661,
	1956: 0.14063,
	1957: 0.15016,
	1958: 0.15592,
	1959: 0.16933,
	1960: 0.19151,
	1961: 0.19114,
	1962: 0.19513,
	1963: 0.19384,
	1964: 0.19382,
	1965: 0.19283,
	1966: 0.19525,
	1967: 0.19994,
	1968: 0.2094,
	1969: 0.2168,
	1970: 0.22055,
	1971: 0.22182,
	1972: 0.22684,
	1973: 0.25194,
	1974: 0.34679,
	1975: 0.37182,
	1976: 0.3693,
	1977: 0.39782,
	1978: 0.41666,
	1979: 0.46148,
	1980: 0.55692
};

const XR: Record<string, Record<number, number>> = {
	IQ: {
		1991: 10,
		1992: 21,
		1993: 74,
		1994: 458,
		1995: 1674,
		1996: 1170,
		1997: 1471,
		1998: 1620,
		1999: 1972,
		2000: 2394.318,
		2001: 1929,
		2002: 1957
	}
};

/** Years whose figure is the mean of the central bank's quarterly market rates: 1797, 1898, 1989, 2031; 1961, 1850, 1930, 2085 (R-111). */
const CENTRAL_BANK = new Set([2001, 2002]);

/** Iraq's estimates are C; the years the central bank's figures confirm are B. */
export const pwtTier = (year: number) => (CENTRAL_BANK.has(year) ? 'B' : 'C');

export function pwtFx(): Obs[] {
	return Object.entries(XR).flatMap(([area, years]) =>
		Object.entries(years).map(([y, value]) => ({
			area,
			year: Number(y),
			value,
			note: CENTRAL_BANK.has(Number(y))
				? `Penn World Table 11.0’s rate, used because the official rate (0.31 dinars per dollar) was nominal under sanctions. It is the average of the quarterly market rates the Central Bank of Iraq gives. ${citeText(book('cbi-bulletin-2003', 35, 'MARKET RATE'))}`
				: 'Penn World Table 11.0 “market+estimated” exchange rate, used because the official rate (0.31 dinars per dollar) was nominal under sanctions. How the Table derives Iraq’s figures isn’t documented, and its series also departs from the official rate before 1991 (1.60 per dollar in 1970, against 0.36), so treat it as an estimate. The change of source between 1990 (official) and 1991 makes that step about 30× in one year. From 1993 the Kurdish north used the older “Swiss” dinar, which this rate doesn’t describe.'
		}))
	);
}

/** Penn World Table years when Taiwan still had several official rates, rated C (R-011). */
export const TAIWAN_MULTIPLE = new Set([1957, 1958]);

export const pwtTaiwanFx = (): Obs[] =>
	Object.entries(TAIWAN_XR).map(([y, value]) => ({
		area: 'TW',
		year: Number(y),
		value,
		note: TAIWAN_MULTIPLE.has(Number(y))
			? `Taiwan’s rate as Penn World Table 11.0 gives it, one of several official rates in use that year, so treat it as a rough guide. ${citeText(TAIWAN_MULTIPLE_RATES)}.`
			: 'Taiwan’s rate as Penn World Table 11.0 gives it. From 1984 it agrees with the Federal Reserve’s to within 0.5%. Until the early 1960s there were several official rates at once.'
	}));
