/**
 * Years that suspectPriceYears flags and the app keeps, each with its reason. "Settled" and "Harmless" were looked into;
 * "Unsettled" years may still be wrong and are listed in R-115. A range covers only its flagged years. To correct a
 * year instead, use CPI_RATES (stale-cpi.ts) or YEARBOOK_CPI, and remove it here.
 */
export const PRICE_YEARS_ACCEPTED: { area: string; years: [number, number]; why: string }[] = [
	{ area: 'AF', years: [2005, 2005], why: 'Harmless: ten months in 2004, about 2% (R-109).' },
	{ area: 'BD', years: [1993, 1993], why: 'Unsettled: no second source found.' },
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
		why: 'Unsettled: the index starts in mid-year, so its first year covers only the later months (R-109). 1 to 5% at most, an estimate.'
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
	{ area: 'BO', years: [1967, 1968], why: 'Unsettled: no second source found.' },
	{
		area: 'BS',
		years: [1972, 1972],
		why: 'Unsettled: the index starts in mid-year, so its first year covers only the later months (R-109). 1 to 5% at most, an estimate.'
	},
	{
		area: 'BW',
		years: [1975, 1975],
		why: 'Unsettled: the index starts in mid-year, so its first year covers only the later months (R-109). 1 to 5% at most, an estimate.'
	},
	{
		area: 'BZ',
		years: [2008, 2009],
		why: 'Settled: these are the true years; the app corrects the early copy of them, 1998–2005 (R-109).'
	},
	{ area: 'CD', years: [1987, 1988], why: 'Unsettled: no second source found.' },
	{
		area: 'CD',
		years: [1993, 1997],
		why: 'Unsettled: the outlook differs and no third source was found.'
	},
	{
		area: 'CM',
		years: [1987, 1987],
		why: 'Unsettled: the outlook differs and no third source was found.'
	},
	{
		area: 'CM',
		years: [1994, 1995],
		why: 'Unsettled: the outlook differs and no third source was found.'
	},
	{
		area: 'CR',
		years: [1973, 1974],
		why: 'Settled: equals the central bank’s period average (R-109).'
	},
	{
		area: 'CR',
		years: [1991, 1991],
		why: 'Unsettled: the outlook differs and no third source was found.'
	},
	{ area: 'CY', years: [1968, 1968], why: 'Unsettled: no second source found.' },
	{
		area: 'DE',
		years: [2022, 2022],
		why: 'Settled: the World Bank has the national index; the outlook has the harmonised one.'
	},
	{
		area: 'ET',
		years: [1996, 1997],
		why: 'Unsettled: the outlook differs and no third source was found.'
	},
	{
		area: 'FI',
		years: [2023, 2023],
		why: 'Settled: the World Bank has the national index; the outlook has the harmonised one.'
	},
	{
		area: 'GN',
		years: [2007, 2007],
		why: 'Unsettled: the outlook differs and no third source was found.'
	},
	{
		area: 'GN',
		years: [2015, 2015],
		why: 'Unsettled: the outlook differs and no third source was found.'
	},
	{
		area: 'GN',
		years: [2023, 2024],
		why: 'Unsettled: the outlook differs and no third source was found.'
	},
	{
		area: 'GW',
		years: [2017, 2017],
		why: 'Unsettled: the outlook differs and no third source was found.'
	},
	{
		area: 'HT',
		years: [1993, 1994],
		why: 'Unsettled: the outlook differs and no third source was found.'
	},
	{ area: 'IE', years: [1961, 1975], why: 'Settled: quarterly figures, four months a year.' },
	{
		area: 'IR',
		years: [1986, 1989],
		why: 'Unsettled: the outlook differs and no third source was found.'
	},
	{ area: 'JO', years: [1977, 1977], why: 'Unsettled: no second source found.' },
	{
		area: 'KW',
		years: [1990, 1991],
		why: 'Unsettled: the war; months are missing and no second source was found.'
	},
	{
		area: 'KZ',
		years: [1994, 1994],
		why: 'Unsettled: the outlook differs and no third source was found.'
	},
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
		why: 'Unsettled: the outlook differs and no third source was found.'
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
	{ area: 'LY', years: [1965, 1965], why: 'Unsettled: no second source found.' },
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
		why: 'Unsettled: the outlook differs and no third source was found.'
	},
	{ area: 'MM', years: [1961, 1961], why: 'Unsettled: no second source found.' },
	{
		area: 'MM',
		years: [1973, 1973],
		why: 'Settled: the months of 1970–72 are on another base; the yearly figures are right (R-109).'
	},
	{ area: 'MN', years: [1994, 1994], why: 'Settled in R-022.' },
	{ area: 'MO', years: [1998, 1998], why: 'Unsettled: no second source found.' },
	{
		area: 'MR',
		years: [1986, 1986],
		why: 'Unsettled: the index starts in mid-year, so its first year covers only the later months (R-109). 1 to 5% at most, an estimate.'
	},
	{
		area: 'MV',
		years: [1990, 1990],
		why: 'Unsettled: the outlook differs and no third source was found.'
	},
	{ area: 'MZ', years: [2019, 2020], why: 'Unsettled: looked at in R-022.' },
	{
		area: 'NG',
		years: [1976, 1978],
		why: 'Settled: the central bank’s table agrees with the World Bank (R-109).'
	},
	{ area: 'NP', years: [2006, 2017], why: 'Unsettled: no second source found.' },
	{
		area: 'PA',
		years: [1974, 1975],
		why: 'Unsettled: the index starts in mid-year, so its first year covers only the later months (R-109). 1 to 5% at most, an estimate.'
	},
	{
		area: 'PE',
		years: [1981, 1981],
		why: 'Harmless: the outlook’s figures for these years are round numbers (100, 50, 100).'
	},
	{
		area: 'PL',
		years: [1984, 1989],
		why: 'Unsettled: the outlook differs and no third source was found.'
	},
	{ area: 'PY', years: [1964, 1964], why: 'Unsettled: no second source found.' },
	{
		area: 'QA',
		years: [2002, 2004],
		why: 'Harmless: some months are missing from the IMF’s file, and its outlook agrees.'
	},
	{ area: 'RS', years: [1995, 1995], why: 'Unsettled: no second source found.' },
	{ area: 'RW', years: [1997, 1997], why: 'Harmless: two months missing, 0.6% (R-109).' },
	{
		area: 'RW',
		years: [2017, 2018],
		why: 'Unsettled: the outlook may have the urban index and the World Bank the whole country’s.'
	},
	{
		area: 'RW',
		years: [2020, 2020],
		why: 'Unsettled: the outlook may have the urban index and the World Bank the whole country’s.'
	},
	{
		area: 'RW',
		years: [2022, 2024],
		why: 'Unsettled: the outlook may have the urban index and the World Bank the whole country’s.'
	},
	{
		area: 'SC',
		years: [1986, 1992],
		why: 'Settled: the months to March 1991 are on another base (R-109).'
	},
	{
		area: 'SD',
		years: [1986, 1986],
		why: 'Unsettled: the outlook differs and no third source was found.'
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
		why: 'Unsettled: the outlook differs and no third source was found.'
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
	{ area: 'SY', years: [1975, 1991], why: 'Unsettled: months are missing and the sources differ.' },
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
		why: 'Unsettled: the outlook differs and no third source was found.'
	},
	{ area: 'YE', years: [1997, 1997], why: 'Unsettled: no second source found.' },
	{
		area: 'ZW',
		years: [2022, 2022],
		why: 'Unsettled: the statistics office changed its method in these years; see R-025.'
	}
];
