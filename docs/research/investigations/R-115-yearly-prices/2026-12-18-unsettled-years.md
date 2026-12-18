# R-115 · Yearly prices: the unsettled years before 2015 (2026-12-18, Claude Code)

Follows [the older years](2026-12-18-older-years.md). It covers the years before 2015 that `price-years-accepted.ts` listed as "Unsettled". The user agreed to the corrections below the same day, and they are made. "The app" figures are those before.
"The app" has the World Bank's yearly index. "Months" are the IMF's monthly index, averaged over the year (**derived**). "UN" is the _United Nations Statistical
Yearbook_, by issue and PDF page, at `https://unstats.un.org/UNSDWebsite/Publications/StatisticalYearbook/SYB<issue>.pdf`. WEO is the IMF's outlook, October 2026. Rates worked out from an index are **derived**.

## Corrections

| Economy      | Years     | App, %                            | Proposed, %                              | Tier | Effect on amounts in today's money         |
| ------------ | --------- | --------------------------------- | ---------------------------------------- | ---- | ------------------------------------------ |
| Poland       | 1951–2025 | World Bank; Clio Infra before 1970 | The statistics office's own rates        | A    | 1960: 21% too high. 1970–88: 2–4%. 1990: 8% |
| Sierra Leone | 2008–14   | 8.2, 7.5, 7.2, 6.8, 6.6, 5.5, 4.6 | 13.6, 9.0, 20.0, 16.1, 12.8, 10.4, 7.2   | B    | 2007 and before: 32% too low               |
| Syria        | 1975–77   | 11.5, 11.4, 12.0                  | 16.4, 14.7, 11.8                         | B    | 1974 and before: 7% too low                |
| Nepal        | 2006–08   | 6.9, 2.3, 9.9                     | 7.6, 6.0, 11.7                           | B    | 2005 and before: 6% too low                |
| Guinea       | 2007–08   | 18.2, 23.1                        | 22.8, 18.4                               | B    | Only 2007 moves, by 4%                     |
| Libya        | 1965      | 11.4                              | 6.5, with 1965–69 at C                   | C    | 1964 only: 4% too high                     |
| Burma        | 1961      | −0.1                              | 3.2                                      | A    | 1960 and before: 3% too low                |
| Sudan        | 1986–89   | 24.5, 20.6, 64.7, 66.7            | Keep the values, lower to C              | C    | None                                       |

### Poland

The statistics office (GUS) publishes the yearly rate for every year from 1950, as the index with the year before = 100
(<https://stat.gov.pl/obszary-tematyczne/ceny-handel/wskazniki-cen/wskazniki-cen-towarow-i-uslug-konsumpcyjnych-pot-inflacja-/roczne-wskazniki-cen-towarow-i-uslug-konsumpcyjnych/>, read
2026-12-18; a CSV is on the page). "1981 121,2", "1982 200,8", "1983 122,1", "1984 115,0", "1985 115,1", "1986 117,7", "1987 125,2", "1988 160,2", "1989 351,1", "1990 685,8", "1991 170,3".

| Year | 1981 | 1982  | 1983 | 1984 | 1985 | 1986 | 1987 | 1988 | 1989  | 1990  | 1991 | 1992 | 1993 | 1994 |
| ---- | ---- | ----- | ---- | ---- | ---- | ---- | ---- | ---- | ----- | ----- | ---- | ---- | ---- | ---- |
| App  | 19.1 | 103.6 | 25.5 | 15.4 | 11.5 | 16.5 | 26.4 | 58.7 | 244.5 | 567.9 | 76.8 | 46.1 | 37.0 | 33.0 |
| GUS  | 21.2 | 100.8 | 22.1 | 15.0 | 15.1 | 17.7 | 25.2 | 60.2 | 251.1 | 585.8 | 70.3 | 43.0 | 35.3 | 32.2 |

- The UN agrees with GUS: issue 36, table 22, PDF p. 145, 1980 = 100: 121, 243, 297, 342, 393, 463, 580, 929 for 1981–88. So does the WEO, except for a slip in 1984 (75.6%).
- The app's years from 1964 to 1970, which follow Clio Infra up to 1969, rise 2.4 to 5.7% a year where GUS has 0.9 to 1.6%. Other years before 1981 differ by 1 point or so; from 1995 they agree.
- 1950 itself (app 21.7%, GUS 7.5%) spans the currency reform of October 1950, which the app treats on its own. Not proposed here.
- These are official prices. Under central planning shortages and queues hid part of the rise. The note should say so.
- GUS allows copying and use in one's own work "pod warunkiem, że będzie podane ich źródło" (on condition that the source is given; <https://stat.gov.pl/copyright>).

### Sierra Leone

| Year | App  | UN   | World Bank reports, average |
| ---- | ---- | ---- | --------------------------- |
| 2007 | 11.6 | 12.8 | 11.7                        |
| 2008 | 8.2  | 13.6 | 14.8                        |
| 2009 | 7.5  | 9.0  | 9.2                         |
| 2010 | 7.2  | 20.0 | 17.8                        |
| 2011 | 6.8  | 16.1 | 18.0 (estimate)             |
| 2012 | 6.6  | 12.8 | 11.0 (forecast)             |
| 2013 | 5.5  | 10.4 |                             |
| 2014 | 4.6  | 7.2  |                             |

- UN, 2003 = 100: issue 53, PDF p. 335: 142.5, 160.8, 182.6 for 2006–08; issue 58, PDF p. 288: 182.6, 199.0, 238.8, 277.2, 312.8, 345.4 for 2008–13, with 2010 marked "Series linked to former series"; issue 59, PDF p. 196: 370.2 for 2014.
- World Bank, _Sierra Leone – Fifth Governance Reform and Growth Credit_ (23 December 2011), "Consumer prices (average) 14.8 9.2 17.8 18.0"; _Public Expenditure Review_ (28 October 2010), "CPI Inflation (period avg.)", 11.7 for 2007 and 14.8 for 2008.
- The World Bank's index and the WEO now both have the low figures from 2008. They share the IMF's file, so that is one source, not two. Why they were changed was not found. The proposal takes the UN's, as one unbroken index, and keeps the app's 2007.
- The app's years from 2015 were not checked here.

### Syria

UN issue 31, table 168, PDF p. 748, Damascus, 1970 = 100, all items: 146, 170, 195, 218, 229 for 1974–78, with 1977 on a new base. Issue 34, PDF p. 201, 1980 = 100: 68, 76, 80, 84 for 1976–79, so 1977 is +11.8% there too.
The months agree for 1975 (15.9) and 1976 (14.9) but give only 4.4 for 1977: they fall 4% in January 1977, at the change of base. From 1978 to 1991 the app agrees with the UN (issues 36, 37 and 42).

### Nepal

The IMF's months for January to July 2006 repeat in 2007, and those for August to December 2005 repeat in 2006, so two years are partly copies. UN issue 53, PDF p. 333, 2000 = 100: 123.2, 132.6, 140.5, 156.9 for 2005–08. The app agrees with the
UN to 2005, and to within 1 point a year from 2009. The central bank's fiscal years (July to July) fit: 6.4% in 2006/07, 7.7% in 2007/08 (World Bank, _Nepal – Interim Strategy Note_, 4 August 2011).

### Guinea

UN issue 53, PDF p. 330, Conakry: 249.6, 306.6, 362.9 for 2006–08. The WEO has the same rates (22.9, 18.4). January 2007 is a known slip in the IMF's months (`CPI_MONTH_FIXES`), which would explain the year.

### Libya 1965

UN issue 22, table 177, PDF p. 568, 1964 = 100: 100, 106, 114, 118, 124, 134 for 1964–69. The months give 6.5% for 1965. For 1965–69 the app rises 48% and the UN 34%, so the two follow different indices; which is better isn't known. Hence C.

### Burma 1961

UN issue 14, PDF p. 480, 1958 = 100: 100 and 103 for 1960 and 1961. Issue 20, PDF p. 542, 1963 = 100: 101 and 105. The months give 3.2%.

### Sudan 1986–89

UN issue 37, PDF p. 354, 1980 = 100: 398, 516, 650, 965, 1,713 for 1985–89, which is 29.6, 26.0, 48.5 and 77.5%. The app equals its months. The WEO has 60.0, 26.5, 62.9 and 65.3. Over the four years together the app is 4% below the UN.

## Confirmed

| Economy    | Years     | App, %             | Second source                                                                     |
| ---------- | --------- | ------------------ | --------------------------------------------------------------------------------- |
| Bangladesh | 1993      | 3.0                | WEO 3.3. The UN shows no rise (112, 112), in whole numbers                        |
| Botswana   | 1975      | 12.0               | UN issue 28, PDF p. 653: 136, 153                                                 |
| Cameroon   | 1987      | 13.1               | UN issue 36, PDF p. 142: 195, 220, 224 for 1986–88                                |
| Cameroon   | 1994–95   | 35.1, 9.1          | The months. By fiscal year (July to June) they rise 44.3% over the two years; the WEO 44.5% |
| Costa Rica | 1991      | 28.7               | UN issue 42, PDF p. 320: 100, 129, 157                                            |
| Cyprus     | 1968      | 3.8                | UN issue 28, PDF p. 654: 92, 95 for 1967–68. The months of 1967 are the odd ones  |
| Jordan     | 1977      | 14.6               | UN issue 34, PDF p. 199: 64, 74                                                   |
| Kazakhstan | 1994      | 1877               | UN issue 46, PDF p. 332: 703, 13,899                                              |
| Macao      | 1998      | 0.2                | UN issue 46, PDF p. 329: 158, 158                                                 |
| Maldives   | 1990      | 3.7                | UN issue 45, PDF p. 308: 97, 100                                                  |
| Panama     | 1974–75   | 16.3, 5.9          | UN issues 28 (PDF p. 657: 115, 135) and 33 (PDF p. 242: 134, 141)                 |
| Syria      | 1978–91   | See above          | UN issues 36, 37, 42                                                              |
| Yemen      | 1997      | 2.2                | UN issue 48, PDF p. 339: 736, 752                                                 |

DR Congo 1993–95 equals its own months, and the WEO is close. It is rated D, as prices more than doubled, so no change.

## Still open

- **Bahrain 1975–76, the Bahamas 1972, Mauritania 1986, Serbia 1995:** the UN issues read have nothing that tests them.
- **Iran 1986, Haiti 1993–97:** see [the older years](2026-12-18-older-years.md).

## For the code (done)

`CPI_RATES` in `stale-cpi.ts` can hold all the corrections. Sources are needed for the UN's issues 31, 53, 58 and 59 and for GUS. Poland before 1970 comes from Clio Infra, which is joined after `CPI_RATES` runs, so its rates from 1951 need a step of their own. `price-years-accepted.ts`: corrected
entries go, confirmed ones become "Settled".
