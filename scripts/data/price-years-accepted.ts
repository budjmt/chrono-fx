/**
 * Years that suspectPriceYears flags and the app keeps, each with its reason. "Settled" and "Harmless" were looked into;
 * "Unsettled" years may still be wrong and are listed in R-115. A range covers only its flagged years. To correct a
 * year instead, use CPI_RATES (stale-cpi.ts) or YEARBOOK_CPI, and remove it here.
 */
export const PRICE_YEARS_ACCEPTED: { area: string; years: [number, number]; why: string }[] = [
	{ area: 'AF', years: [2005, 2005], why: 'Harmless: ten months in 2004, about 2% (R-109).' },
	{
		area: 'BD',
		years: [1993, 1993],
		why: 'Settled: the outlook agrees within 0.3 points (R-115).'
	},
	{
		area: 'BE',
		years: [2023, 2023],
		why: 'Settled: the World Bank has the national index; the outlook has the harmonised one.'
	},
	{
		area: 'BG',
		years: [2022, 2022],
		why: 'Settled: the World Bank has the national index; the outlook has the harmonised one.'
	},
	{
		area: 'BH',
		years: [1975, 1976],
		why: 'Harmless: the IMF’s months start part-way through the first year; the yearly index covers all of it (R-115).'
	},
	{
		area: 'BH',
		years: [2001, 2007],
		why: 'Harmless: some months are missing from the IMF’s file, and its outlook agrees.'
	},
	{
		area: 'BN',
		years: [1998, 1998],
		why: 'Harmless: some months are missing from the IMF’s file, and its outlook agrees.'
	},
	{
		area: 'BO',
		years: [1967, 1968],
		why: 'Settled: the UN’s yearbook agrees; the months are the odd ones (R-115).'
	},
	{
		area: 'BS',
		years: [1972, 1972],
		why: 'Harmless: the IMF’s months start part-way through the first year; the yearly index covers all of it (R-115).'
	},
	{ area: 'BW', years: [1975, 1975], why: 'Settled: the UN’s yearbook agrees (R-115).' },
	{
		area: 'BZ',
		years: [2008, 2009],
		why: 'Settled: these are the true years; the app corrects the early copy of them, 1998–2005 (R-109).'
	},
	{
		area: 'CD',
		years: [1993, 1995],
		why: 'Settled: equals its own months, and the outlook is close; rated D (R-115).'
	},
	{ area: 'CM', years: [1987, 1987], why: 'Settled: the UN’s yearbook agrees (R-115).' },
	{
		area: 'CM',
		years: [1994, 1995],
		why: 'Settled: the outlook has fiscal years, and the same rise over the two (R-115).'
	},
	{
		area: 'CR',
		years: [1973, 1974],
		why: 'Settled: equals the central bank’s period average (R-109).'
	},
	{ area: 'CR', years: [1991, 1991], why: 'Settled: the UN’s yearbook agrees (R-115).' },
	{
		area: 'CY',
		years: [1968, 1968],
		why: 'Settled: the UN’s yearbook agrees; the months of 1967 are the odd ones (R-115).'
	},
	{
		area: 'DE',
		years: [2022, 2022],
		why: 'Settled: the World Bank has the national index; the outlook has the harmonised one.'
	},
	{
		area: 'FI',
		years: [2023, 2023],
		why: 'Settled: the World Bank has the national index; the outlook has the harmonised one.'
	},
	{
		area: 'GN',
		years: [2015, 2015],
		why: 'Unsettled: the IMF’s months run backwards in late 2014; a correction is proposed (R-115).'
	},
	{
		area: 'GN',
		years: [2023, 2024],
		why: 'Settled: the app has Conakry’s index, as the statistics office does; the outlook has the national one (R-115).'
	},
	{
		area: 'GW',
		years: [2017, 2017],
		why: 'Settled: the BCEAO’s 1.0% is nearer the app than the outlook (R-115).'
	},
	{
		area: 'HT',
		years: [1993, 1994],
		why: 'Unsettled: the sources disagree; 1993–97 are rated C (R-115).'
	},
	{ area: 'IE', years: [1961, 1975], why: 'Settled: quarterly figures, four months a year.' },
	{
		area: 'IR',
		years: [1986, 1986],
		why: 'Settled: the outlook has the Iranian year, from March; the central bank’s rates agree (R-115).'
	},
	{ area: 'IR', years: [1987, 1989], why: 'Settled: the UN’s yearbook agrees (R-115).' },
	{ area: 'JO', years: [1977, 1977], why: 'Settled: the UN’s yearbook agrees (R-115).' },
	{
		area: 'KW',
		years: [1990, 1991],
		why: 'Settled: the UN has the same, as averages of part of each year; rated C (R-115).'
	},
	{ area: 'KZ', years: [1994, 1994], why: 'Settled: the UN’s yearbook agrees (R-115).' },
	{
		area: 'LA',
		years: [1990, 1990],
		why: 'Settled: the outlook has breaks in 1990 and 2000 (R-022).'
	},
	{
		area: 'LA',
		years: [1993, 1993],
		why: 'Harmless: some months are missing from the IMF’s file, and its outlook agrees.'
	},
	{
		area: 'LA',
		years: [2000, 2000],
		why: 'Settled: the outlook has breaks in 1990 and 2000 (R-022).'
	},
	{
		area: 'LC',
		years: [2020, 2020],
		why: 'Unsettled: the statistics office’s revised rates differ; a correction is proposed (R-115).'
	},
	{
		area: 'LK',
		years: [2015, 2015],
		why: 'Settled: the World Bank has the national index; the outlook’s changes match Colombo’s.'
	},
	{
		area: 'LK',
		years: [2018, 2018],
		why: 'Settled: the World Bank has the national index; the outlook’s changes match Colombo’s.'
	},
	{
		area: 'LK',
		years: [2020, 2020],
		why: 'Settled: the World Bank has the national index; the outlook’s changes match Colombo’s.'
	},
	{
		area: 'LK',
		years: [2022, 2022],
		why: 'Settled: the World Bank has the national index; the outlook’s changes match Colombo’s.'
	},
	{
		area: 'LU',
		years: [2022, 2022],
		why: 'Settled: the World Bank has the national index; the outlook has the harmonised one.'
	},
	{
		area: 'MD',
		years: [1993, 1994],
		why: 'Settled: equals the official monthly rates; the outlook uses another method (R-109).'
	},
	{
		area: 'ML',
		years: [1994, 1994],
		why: 'Harmless: some months are missing from the IMF’s file, and its outlook agrees.'
	},
	{
		area: 'ML',
		years: [2018, 2018],
		why: 'Unsettled: the BCEAO’s rates differ; a correction is proposed (R-115).'
	},
	{
		area: 'MM',
		years: [1973, 1973],
		why: 'Settled: the months of 1970–72 are on another base; the yearly figures are right (R-109).'
	},
	{ area: 'MN', years: [1994, 1994], why: 'Settled in R-022.' },
	{ area: 'MO', years: [1998, 1998], why: 'Settled: the UN’s yearbook agrees (R-115).' },
	{
		area: 'MR',
		years: [1986, 1986],
		why: 'Harmless: the IMF’s months start part-way through the first year; the yearly index covers all of it (R-115).'
	},
	{ area: 'MV', years: [1990, 1990], why: 'Settled: the UN’s yearbook agrees (R-115).' },
	{
		area: 'MZ',
		years: [2019, 2020],
		why: 'Settled: the central bank and a commercial bank are within 0.4 points of the app (R-115).'
	},
	{
		area: 'NG',
		years: [1976, 1978],
		why: 'Settled: the central bank’s table agrees with the World Bank (R-109).'
	},
	{
		area: 'NP',
		years: [2009, 2017],
		why: 'Settled: the months, averaged by fiscal year, give the central bank’s rates (R-115).'
	},
	{ area: 'PA', years: [1974, 1975], why: 'Settled: the UN’s yearbook agrees (R-115).' },
	{
		area: 'PE',
		years: [1981, 1981],
		why: 'Harmless: the outlook’s figures for these years are round numbers (100, 50, 100).'
	},
	{ area: 'PY', years: [1964, 1964], why: 'Settled: the UN’s yearbook agrees (R-115).' },
	{
		area: 'QA',
		years: [2002, 2004],
		why: 'Harmless: some months are missing from the IMF’s file, and its outlook agrees.'
	},
	{
		area: 'RS',
		years: [1995, 1995],
		why: 'Harmless: the IMF’s months lack January 1994, the last of the hyperinflation; the yearly index has it (R-115).'
	},
	{ area: 'RW', years: [1997, 1997], why: 'Harmless: two months missing, 0.6% (R-109).' },
	{
		area: 'RW',
		years: [2017, 2018],
		why: 'Settled: the app has the whole country’s index; the outlook has the urban one (R-115).'
	},
	{
		area: 'RW',
		years: [2020, 2020],
		why: 'Settled: the app has the whole country’s index; the outlook has the urban one (R-115).'
	},
	{
		area: 'RW',
		years: [2022, 2024],
		why: 'Settled: the app has the whole country’s index; the outlook has the urban one (R-115).'
	},
	{
		area: 'SC',
		years: [1986, 1992],
		why: 'Settled: the months to March 1991 are on another base (R-109).'
	},
	{
		area: 'SD',
		years: [1986, 1986],
		why: 'Unsettled: the sources disagree; 1986–89 are rated C (R-115).'
	},
	{ area: 'SD', years: [1990, 1996], why: 'Settled: the outlook is the odd one out (R-109).' },
	{
		area: 'SE',
		years: [2023, 2023],
		why: 'Settled: the World Bank has the national index; the outlook has the harmonised one.'
	},
	{
		area: 'SE',
		years: [2025, 2025],
		why: 'Settled: the World Bank has the national index; the outlook has the harmonised one.'
	},
	{
		area: 'SL',
		years: [2007, 2007],
		why: 'Settled: World Bank reports of the time have 11.7% (R-115).'
	},
	{ area: 'SR', years: [1991, 2000], why: 'Settled: the outlook is the odd one out (R-109).' },
	{
		area: 'SS',
		years: [2016, 2017],
		why: 'Settled: the World Bank follows the statistics office (R-022).'
	},
	{
		area: 'SS',
		years: [2019, 2024],
		why: 'Settled: the World Bank follows the statistics office (R-022).'
	},
	{
		area: 'ST',
		years: [2025, 2025],
		why: 'Harmless: the months rise smoothly, so the outlook looks like the odd one (R-115).'
	},
	{ area: 'SY', years: [1978, 1991], why: 'Settled: the UN’s yearbook agrees (R-115).' },
	{
		area: 'SY',
		years: [1994, 1995],
		why: 'Harmless: some months are missing from the IMF’s file, and its outlook agrees.'
	},
	{
		area: 'TN',
		years: [1987, 1987],
		why: 'Harmless: some months are missing from the IMF’s file, and its outlook agrees.'
	},
	{ area: 'TZ', years: [1978, 1995], why: 'Settled: quarterly figures, four months a year.' },
	{
		area: 'UG',
		years: [2015, 2015],
		why: 'Settled: the statistics office’s own index agrees (R-115).'
	},
	{ area: 'YE', years: [1997, 1997], why: 'Settled: the UN’s yearbook agrees (R-115).' },
	{
		area: 'ZW',
		years: [2022, 2022],
		why: 'Unsettled: the IMF joins two indices in February 2022; a correction is proposed (R-115).'
	}
];
