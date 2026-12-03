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

export function pwtFx(): Obs[] {
	return Object.entries(XR).flatMap(([area, years]) =>
		Object.entries(years).map(([y, value]) => ({
			area,
			year: Number(y),
			value,
			note: 'Penn World Table 11.0 “market+estimated” exchange rate, used because the official rate (0.31 dinars per dollar) was nominal under sanctions. How the Table derives Iraq’s figures isn’t documented, and its series also departs from the official rate before 1991 (1.60 per dollar in 1970, against 0.36), so treat it as an estimate. The change of source between 1990 (official) and 1991 makes that step about 30× in one year. From 1993 the Kurdish north used the older “Swiss” dinar, which this rate doesn’t describe.'
		}))
	);
}
