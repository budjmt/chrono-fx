# R-115: the rows R-109 left unexamined

**Claude Code, 2026-12-19.** R-109's [`weo-screen.csv`](../R-109-part-year-prices/data/weo-screen.csv) marks 82 years "not examined", where the World
Bank's index and the IMF's outlook (WEO) differ by over 4%. Checked against the app's data of 2026-12-19:

| Rows | Result                                                                                                   |
| ---- | -------------------------------------------------------------------------------------------------------- |
| 14   | No price in the app for that economy (Central African Republic, Congo, Gabon, Niger, Chad, Dominica, St Vincent) |
| 25   | Already settled, corrected or rated C in earlier notes                                                   |
| 35   | The UN's yearbook or a ministry agrees with the app, or is nearer to it: keep                            |
| 3    | Kept, not confirmed: Bulgaria 1992, Peru 1982 and 1983                                                   |
| 5    | Open: Malawi 1991, Libya 1990 and 1994, DR Congo 2000 and 2002                                           |

Following Nicaragua's and Uganda's rows into the neighbouring years found two faults that the screen could not see. Both come from Clio Infra's
rates, which the app uses before the World Bank's index starts. Both are corrected, by the user's decision of 2026-12-19.

## Corrections (done)

In the tables below, "app" is the figure before the correction.

### Nicaragua 1961–1999: the central bank's yearly averages

Banco Central de Nicaragua, _50 años de Estadísticas Macroeconómicas 1960–2009_, table II-3, "Tasas de inflación Managua según capítulos (promedio
anual)", p. 42 (PDF page 51), <https://www.bcn.gob.ni/sites/default/files/documentos/informe_50_anios.pdf>. Its note: "Es la tasa de variación del IPC
promedio del año corriente respecto al IPC promedio del año anterior." Read from the page image.

| Year | App      | Central bank | Year | App   | Central bank |
| ---- | -------- | ------------ | ---- | ----- | ------------ |
| 1964 | 25.0     | 4.70         | 1988 | 4,775 | 14,315.78    |
| 1968 | 26.9     | 6.10         | 1989 | 7,429 | 4,708.99     |
| 1972 | 26.9     | 1.30         | 1990 | 3,004 | 7,485.24     |
| 1979 | 75.7     | 48.18        | 1991 | 116.6 | 2,945.02     |
| 1984 | 141.3    | 35.45        | 1992 | 21.9  | 23.67        |
| 1985 | 571.4    | 219.46       | 1993 | 13.5  | 20.39        |
| 1986 | 885.2    | 681.63       | 1997 | 7.3   | 9.22         |
| 1987 | 13,109.5 | 911.22       | 1998 | 18.5  | 13.05        |

All the bank's rates, 1961–1999: 0.30, 0.50, 0.80, 4.70, 2.90, 3.30, 2.10, 6.10, 1.50, 3.10, 1.90, 1.30, 27.00, 13.30, 7.54, 2.81, 11.40, 4.57, 48.18,
35.30, 23.41, 25.26, 31.07, 35.45, 219.46, 681.63, 911.22, 14,315.78, 4,708.99, 7,485.24, 2,945.02, 23.67, 20.39, 7.77, 10.94, 11.62, 9.22, 13.05, 11.21.

- **1984–91:** the app has about the right rates one year early (an inference from the pattern: 4,775 and 4,709, 7,429 and 7,485, 3,004 and 2,945). The WEO has
  the same figures as the app for 1988–91, so it can't confirm them, and the two agree, so the screen passed them.
- **1964–72:** the app has 25–29% every year. The bank has 1.3–6.1%.
- **1996–98:** the app's 12.1, 7.3 and 18.5% differ from the bank's averages. Its table II-1 has rates to December.
- **Second source:** the UN's _Statistical Yearbook_ 46, PDF page 335, has 1990–99 as 100, 2,842, 3,767, 4,534, 4,886, 5,421, 6,050, 6,608, 7,470 and 8,308:
  11.6, 9.2, 13.0 and 11.2% for 1996–99 (derived), as the bank has. For 1991 it has 2,742%.
- **Effect (derived, holding 1999):** the app's price level is 73 times too high in 1987, 25 times in 1988, 38 times in 1989 and 16 times in 1990. In 1960 it
  is 6.7 times too low.
- **Tier:** A, as for other official indices of a capital; D in the years over 100%, by the existing rule.
- **2000:** keep the app's 7.1%. It is the national index of base 1999; the bank's 11.55% is Managua's.
- **Before 1961:** no change. The bank's table starts in 1961.

### Uganda 1992–93: 54.7% and 5.2%

World Bank, _Uganda: The challenge of growth and poverty reduction_ (30 June 1995), table VIII.2, "New consumer price index: composite", p. 134, source
"Statistics Department, MFEP", <http://documents.worldbank.org/curated/en/262601468760239747/text/multi0page.txt>. Annual averages 1990–94: 122.3, 156.2, 241.6, 254.1
and 279.8; changes 27.7, **54.7**, **5.2** and 10.1%. The app has 28.1, 30.8, 0.2 and 10.0%.

- **Cause (inference):** the IMF's months start in March 1992, after the year's lower months, so the first year's average is too high. The app joins Clio Infra to it.
- **Second source:** the UN's yearbook (1997 data, PDF page 337) has 100, 128, 197, 207, 228 and 243 for 1990–95: 53.9% and 5.1% (derived).
- **Effect (derived):** the app's price level before 1992 is 24% too high, so amounts from then come out 19% too low today.
- **Tier:** A for both years.
- **1982–91:** no change. The Kampala cost of living indices (World Bank, _Uganda: Agricultural sector memorandum_, vol. 3, 1993, tables 27 and 28) give
  yearly averages (derived) of 24.1 and 40.4% for 1983–84 (middle incomes), and 198 and 193% for 1987–88 (low incomes). The app has 24.1, 42.7, 200 and 196%. For 1985
  and 1986 the app's 158 and 161% differ from the middle-income index's 125 and 182%, but over the two years together they are within 7%. For 1989 the app has 61% and both
  old indices about 92%; the statistics department's new index starts that year, which may be why. That year stays open.

## Checked against the UN's yearbooks: keep

Growth of the yearly average, percent. The UN's is derived from indices that are often rounded to whole numbers. SYB 37 covers 1981–89, the 1997 issue
1988–97, SYB 46 1990–99, SYB 49 1996–2003 and SYB 53 2001–08.

| Economy, year                | App              | WEO              | UN               |
| ---------------------------- | ---------------- | ---------------- | ---------------- |
| Angola 1994                  | 949.8            | 1,050            | 949.8            |
| Algeria 1990                 | 16.7             | 9.3              | 20               |
| Azerbaijan 2001              | 1.5              | −6.0             | 1.5              |
| Brunei 1982                  | 6.4              | 0.0              | 6.4              |
| Cameroon 1985                | 8.5              | 4.2              | 11.7             |
| Cape Verde 1992              | 3.1              | 13.4             | 5.7              |
| Côte d'Ivoire 2008           | 6.3              | 1.7              | 6.4              |
| Croatia 1994                 | 107.3            | 97.5             | 107.2            |
| Guatemala 1982               | 0.3              | 4.9              | 0.9              |
| Iceland 1989                 | 20.8             | 14.5             | 20.6             |
| Jamaica 1983, 1986, 1987     | 11.6, 15.1, 6.7  | 16.7, 24.4, 11.2 | 10.8, 15.0, 6.5  |
| Mauritania 1991, 1993        | 5.6, 9.4         | 11.3, 4.3        | 6, 9.5           |
| Mauritania 2003, 2005        | 5.2, 12.1        | 11.6, 6.7        | 5.1, 12.2        |
| Mauritius 1981, 1988         | 14.5, 9.2        | 26.4, 3.6        | 15, 9            |
| Mauritius 1991, 1993         | 7.0, 10.5        | 12.8, 15.3       | 7, 10.7          |
| Philippines 1983             | 10.0             | 5.3              | 9.6              |
| Serbia 2001, 2002, 2003      | 95.0, 19.5, 9.9  | 80.7, 8.9, 2.9   | 95.0, 19.5, 9.9  |
| Uganda 1998                  | 0.1              | 5.8              | 0.8              |
| Zambia 1986, 1989            | 55.8, 123.4      | 48.0, 113.2      | 51.8, 125        |
| Zambia 1990–94, whole period | 23.0 times       | 17.3 times       | 25.2 times       |

- **Zambia 1990** itself is 107.0% in the app, 93.9% in the WEO and 113% in the UN's yearbook.
- **United Arab Emirates 2009:** the app's 1.56% is the Ministry of Economy's, as Emirates 24/7 reported in February 2010 (seen in a search extract only). The WEO has −4.7%.
- **Nicaragua 2000:** see above.

## Kept, not confirmed

- **Bulgaria 1992:** 91.3% in the app, which equals the average of its own months; 82% in the WEO; 79% in the UN's yearbook.
- **Peru 1982–83:** 64.4 and 111.2%, the average of its own months. The WEO has round numbers, 50 and 100. No second source found.

## Open

- **Malawi 1991:** 12.6% in the app, equal to its own months; 8.2% in the WEO and 8% in the UN's yearbook (100 to 108). Two against one, but the neighbouring years
  agree everywhere, so the question is a 4% step in all earlier years. The statistics office's bulletin for 1991 would settle it. Four World Bank reports have no yearly figure.
- **Libya 1990 and 1994:** 8.5 and 5.1% in the app; 0.7 and 10.7% in the WEO. The UN's yearbooks have no Libya. The World Bank's 2006 report starts in 1997.
- **DR Congo 2000 and 2002:** 513.9 and 31.5% in the app, equal to its own months; 550 and 25.3% in the WEO. The UN's yearbooks 49 and 53 have no row for it.
