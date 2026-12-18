# R-009: Price indices that stopped (research report, 2026-12-17)

For ChronoFX, task R-009 from [BACKLOG.md](../../BACKLOG.md#r-009). Builds on: data-backlog §5, "Indexes that
stopped"; the World Economic Outlook passes in [m0-data-sources.md](../../m0-data-sources.md).
Researched by: Claude Code (Opus 5.5), acting as a research agent.

Conventions: tiers as the app's (A Official, B Secondary, C Uncertain, D Rough). **Derived** marks arithmetic of mine,
with the formula. "Image-checked" means read from the page image. Compared with revision `1aac62f5` and history
`history-b6709f643017`. Downloads, retrieved 2026-12-17: `.cache/research/R-009/`, one folder per source.

## Headline findings

1. **Six of the seven can run to 2025.** Curaçao, the Cayman Islands, New Caledonia, Burma, Syria and Eritrea get 42 new
   annual values between them. Yemen can't be extended from the sources found here.
2. **FAOSTAT's general consumer price index is the best single source** for Curaçao, the Cayman Islands, New Caledonia and
   Burma. It is CC BY 4.0. Over every year it shares with the app it has the same year-on-year changes, to 0.01 points,
   because both carry the IMF's collection. Its new years match each statistics office's own figures.
3. **Two of those offices don't allow reuse** (New Caledonia forbids electronic reproduction; the Cayman Islands reserve
   all rights), so their tables are used here to check, and FAOSTAT is the one to ship.
4. **Syria's statistics commission published its whole index for 2011–2025 in 2026.** The World Bank's outlook of October
   2026 has the same changes. FAOSTAT's figures from 2022 come from elsewhere (apparently a private research centre) and
   differ by up to 39% in level in 2024, but by only 10% in 2025.
5. **That study also contradicts the app's Syrian index in 2013 and 2014.** It has prices rising 82% and 23% where the app
   has 40% and 11%. From 2010 to 2019 that is a factor of 8.96 against the app's 6.15. This is reported, not resolved.
6. **Eritrea has only World Bank estimates,** for Asmara, as rates to one decimal. They join the app's last year exactly, but
   the rates for 2022–2024 are the bank's forecasts of October 2022, never replaced by observations. Those years are D.
7. **The app's World Economic Outlook loader drops Burma and 15 other countries without saying so.** It compares a year with
   text such as `FY2023/24`, which is not a number. That is outside this task; see "Problems found".

## Where each series ends now

Read from `static/data/core/history.json`.

| Economy        | Code | Last year | Value (2010 = 100) | Source in the app      | Tier then | Used for today |
| -------------- | ---- | --------- | ------------------ | ---------------------- | --------- | -------------- |
| Syria          | SY   | 2019      | 614.947            | World Bank             | A         | D, stale       |
| Curaçao        | CW   | 2019      | 115.533            | World Bank             | A         | D, stale       |
| Burma          | MM   | 2019      | 168.183            | World Bank             | A         | D, stale       |
| Eritrea        | ER   | 2019      | 250.622            | IMF WEO                | B         | D, stale       |
| Cayman Islands | KY   | 2016      | 102.942            | World Bank             | A         | D, stale       |
| New Caledonia  | NC   | 2016      | 106.960            | World Bank             | A         | D, stale       |
| Yemen          | YE   | 2014      | 157.583            | World Bank             | A         | D, stale       |

The World Bank's API (`FP.CPI.TOTL`, updated 2026-12-16) still ends in the same years and has no data for Eritrea. ILOSTAT
(`CPI_XCPI_COI_RT_A`, `_M`) adds nothing: it repeats the IMF's months.

## Sources found

| Key    | Source                                                                                                                                                                                  | Licence or terms                                                                                                                                                                                                                                                  | Use                                                    | URL                                                                                                                                                                                                      |
| ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| FAO    | FAO, FAOSTAT, Consumer Price Indices (CP), item "Consumer Prices, General Indices (2015 = 100)", monthly; release 2026-10-20                                                            | "licensed under the Creative Commons Attribution-4.0 International licence (CC BY 4.0)". The terms also warn that databases "may include data provided by third parties"; the CP metadata gives no such restriction                                               | Ship                                                   | https://bulks-faostat.fao.org/production/ConsumerPriceIndices_E_All_Data_(Normalized).zip ; terms: https://www.fao.org/contact-us/terms/db-terms-of-use/en/                                              |
| CBS    | Central Bureau of Statistics Curaçao, "Annual consumer price index and inflation rates for Curaçao since 1970", dated 1/29/2026                                                         | No reuse terms found: the disclaimer covers liability only                                                                                                                                                                                                        | Check                                                  | https://cuatro.sim-cdn.nl/cbscuracao/uploads/annual1_0.pdf                                                                                                                                               |
| ESO    | Economics and Statistics Office, Cayman Islands, "Consumer Price Index Report: October to December 2025", table 2, p. 13                                                                | "COPYRIGHT © 2026 ESO … ALL RIGHTS RESERVED"                                                                                                                                                                                                                      | Check                                                  | https://eso.ky/storage/page_docums/uploadFilePdf/941/The%20Cayman%20Islands'%20Consumer%20Price%20Index%20Report%20Q4%202025%20Final.pdf                                                                 |
| ISEE   | Institut de la statistique et des études économiques, New Caledonia, `indiceprix-annee.xls`, sheet "Indices agrégés", row 8; updated 15/01/2026                                         | "La reproduction de tout ou partie de ce site sur un support électronique quel qu'il soit est formellement interdite, sauf autorisation expresse du directeur de la publication"                                                                                  | Check                                                  | https://www.isee.nc/sites/default/files/2026-09/indiceprix-annee.xls ; terms: https://www.isee.nc/mentions-legales                                                                                       |
| CSO    | Central Statistical Organization, Myanmar: monthly index to June 2022 (`CPI_Myanmar.xml`, `p3.1MA02.xlsx`, 2012 = 100); _Myanmar Statistical Yearbook 2024_, table 15.04, p. 574         | "all statistical data and metadata published on this website are licensed under a Creative Commons Attribution 4.0 International (CC BY 4.0) license"                                                                                                             | Check (may be shipped)                                 | https://www.csostat.gov.mm/Laws/TermsOfUse ; https://www.csostat.gov.mm/Home/NSDP ; https://mmsis.gov.mm/sub_menu/statistics/fileDb.jsp                                                                  |
| PSC    | Syrian Planning and Statistics Commission, study of inflation in Syria 2010–2025 (in Arabic, 2026), table 3, p. 12, and tables 33–36, pp. 45–48                                         | No terms in the study; the site's footer reads "جميع الحقوق محفوظة" (all rights reserved)                                                                                                                                                                         | Ship with attribution (user's decision, 2026-12-17)                                    | https://psc.gov.sy/EG8/Studies/inflation-2010-2025.pdf                                                                                                                                                   |
| MPO    | World Bank, _Macro Poverty Outlook_: Eritrea, October 2022, April 2023, April 2024, October 2024, October 2025, October 2026; Syria, April 2023, October 2026; Yemen, April 2018, October 2026 | "this work may be reproduced, in whole or in part, for noncommercial purposes as long as full attribution to this work is given"                                                                                                                                  | Ship (the app is non-commercial; Eritrea's use decided by the user, 2026-12-17)                       | Eritrea 10/2026: https://thedocs.worldbank.org/en/doc/bae48ff2fefc5a869546775b3f010735-0500062021/related/mpo-eri.pdf ; Syria: https://thedocs.worldbank.org/en/doc/65cf93926fdb3ea23b72f277fc249a72-0500042021/related/mpo-syr.pdf |
| SEM    | World Bank, _Syria Economic Monitor_, Winter 2022/23, table 2, PDF p. 42                                                                                                                | As MPO (the same sentence is printed in it)                                                                                                                                                                                                                       | Check                                                  | https://documents1.worldbank.org/curated/en/099720503172334463/pdf/IDU08b76f71b0bfa8045db09e8007c3df330e5fe.pdf                                                                                          |
| SCPR   | Syrian Center for Policy Research, Monthly Bulletin for CPI and Inflation, issue 10, October 2025, table 1, p. 7 (2021 = 100)                                                           | None found                                                                                                                                                                                                                                                        | Check                                                  | https://scpr-syria.org/wp-content/uploads/2026/01/Monthly-Bulletin-Issue-10-2025-En-1.pdf                                                                                                                |
| YEM    | World Bank, _Yemen Economic Monitor_, Fall 2024, table 1.1, p. 13; Spring 2025, p. 16; Spring 2026, p. 9                                                                                | "available under the Creative Commons Attribution 3.0 IGO license (CC BY 3.0 IGO)"                                                                                                                                                                                | Evidence only                                          | https://documents1.worldbank.org/curated/en/099630405192627146/pdf/IDU-915b334e-33e9-407b-b634-2ee6167b4790.pdf (Spring 2026)                                                                           |

The other Eritrea editions: October 2022, PDF p. 33 of
`…/curated/en/099540210142261870/pdf/IDU039868f2d05b5d04b080a77c0f63417ee241a.pdf`; April 2023,
`…/099621204122312420/…`; April 2024, `…/099500004052435073/…`; October 2024, `…/099550410142414589/…`; October 2025,
PDF p. 33 of `…/099746010032519147/pdf/IDU-a40d865c-cdbc-4bef-b176-b97561a7ac76.pdf` (all on documents1.worldbank.org).

FAOSTAT flags each month: A official, X from an international organisation, I "Value imputed by a receiving agency".

## Main tables

All values are in [data/stale-cpi-extensions.csv](data/stale-cpi-extensions.csv), with the joined level (2010 = 100).
**Join, every case, derived:** new value × (the app's last value ÷ the new source's value in that year).

### Curaçao, 2020–2025: tier A

Annual mean of FAOSTAT's 12 months, 2015 = 100; every month is flagged X. Households of Curaçao, all items.

| Year | FAOSTAT | Change | CBS's index (2023 = 100), image-checked | CBS's inflation, printed |
| ---- | ------- | ------ | --------------------------------------- | ------------------------ |
| 2019 | 106.895 | 2.62%  | 84.8                                    | 2.6                      |
| 2020 | 109.237 | 2.19%  | 86.7                                    | 2.2                      |
| 2021 | 113.295 | 3.71%  | 90.0                                    | 3.8                      |
| 2022 | 121.683 | 7.40%  | 96.6                                    | 7.4                      |
| 2023 | 125.978 | 3.53%  | 100.0                                   | 3.5                      |
| 2024 | 129.309 | 2.64%  | 102.6                                   | 2.6                      |
| 2025 | 131.895 | 2.00%  | 104.7                                   | 2.0                      |

The office's monthly table notes "New CPI Calcuation Method from Jan 2024" (its spelling) and marks January–April 2022 as
"Estimated values". Neither shows as a break in the annual changes.

### Cayman Islands, 2017–2025: tier A, 2025 B

The index is quarterly. FAOSTAT fills the months between by interpolation, so the annual value here is the **mean of March,
June, September and December** (derived), which is how the office makes its own: "Four quarter Average".

| Year | FAOSTAT, four quarters | Change | ESO's annual average (September 2016 = 100), image-checked | ESO's change, printed |
| ---- | ---------------------- | ------ | ---------------------------------------------------------- | --------------------- |
| 2016 | 99.176                 | −0.63% | 99.1                                                       | −0.7                  |
| 2017 | 101.105                | 1.95%  | 101.1                                                      | 2.0                   |
| 2018 | 104.452                | 3.31%  | 104.2                                                      | 3.0                   |
| 2019 | 110.377                | 5.67%  | 110.4                                                      | 6.0                   |
| 2020 | 111.509                | 1.03%  | 111.5                                                      | 1.0                   |
| 2021 | 115.218                | 3.33%  | 115.2                                                      | 3.3                   |
| 2022 | 126.128                | 9.47%  | 126.1                                                      | 9.5                   |
| 2023 | 130.969                | 3.84%  | 131.0                                                      | 3.8                   |
| 2024 | 134.316                | 2.56%  | 134.2                                                      | 2.5                   |
| 2025 | 136.658                | 1.74%  | 136.0                                                      | 1.3                   |

2025 is B because FAOSTAT is 0.5% above the office, which marks December 2024 and the first three quarters of 2025 as
revised. The plain mean of FAOSTAT's 12 months would be up to 0.7% out in 2019 and 2021.

### New Caledonia, 2017–2025: tier A

Annual mean of FAOSTAT's 12 months; every month flagged X.

| Year | FAOSTAT | Change | ISEE's annual mean (December 2021 = 100), workbook | Change |
| ---- | ------- | ------ | -------------------------------------------------- | ------ |
| 2016 | 100.579 | 0.58%  | 96.535                                             | 0.58%  |
| 2017 | 101.958 | 1.37%  | 97.868                                             | 1.38%  |
| 2018 | 103.329 | 1.34%  | 99.165                                             | 1.33%  |
| 2019 | 103.587 | 0.25%  | 99.415                                             | 0.25%  |
| 2020 | 103.031 | −0.54% | 98.894                                             | −0.52% |
| 2021 | 103.689 | 0.64%  | 99.509                                             | 0.62%  |
| 2022 | 107.513 | 3.69%  | 103.181                                            | 3.69%  |
| 2023 | 109.363 | 1.72%  | 104.969                                            | 1.73%  |
| 2024 | 110.428 | 0.97%  | 105.987                                            | 0.97%  |
| 2025 | 111.555 | 1.02%  | 107.070                                            | 1.02%  |

### Burma, 2020–2025: tier A (2020–21), B (2022–23), C (2024–25)

| Year | FAOSTAT, 12 months | Change | Months imputed | Tier and reason                                                            |
| ---- | ------------------ | ------ | -------------- | -------------------------------------------------------------------------- |
| 2020 | 135.098            | 3.79%  | 0              | A: the official index                                                      |
| 2021 | 143.521            | 6.23%  | 0              | A: the official index                                                      |
| 2022 | 178.583            | 24.43% | 5              | B: part imputed, but checked against the official fiscal-year means        |
| 2023 | 228.557            | 27.98% | 12             | B: all imputed, but checked against the official fiscal-year means         |
| 2024 | 294.168            | 28.71% | 12             | C: imputed; official check only for January–March                          |
| 2025 | 356.550            | 21.21% | 12             | C: imputed; no official check                                              |

- **January 2019 to June 2022.** The ratio of FAOSTAT to the CSO's own monthly index (2012 = 100) is 0.8361–0.8362 in every
  month. The CSO's 2020 mean is 161.570 and its 2021 mean 171.646: up 6.24% (derived). May 2021 isn't printed and is derived as
  199.307 ÷ 1.181520, from May 2022 and its year-on-year rate.
- **To March 2024.** The yearbook gives means for fiscal years on a new base (2017 = 100), image-checked:

  | Period               | CSO, all items | FAOSTAT, same months | Months imputed | Ratio, against 2019/20 |
  | -------------------- | -------------- | -------------------- | -------------- | ---------------------- |
  | Oct 2019 – Sep 2020  | 117.40         | 134.736              | 0              | 1.000                  |
  | Oct 2020 – Sep 2021  | 121.51         | 139.642              | 0              | 1.001                  |
  | Oct 2021 – Mar 2022  | 135.88         | 154.528              | 0              | 0.991                  |
  | Apr 2022 – Mar 2023  | 162.11         | 189.397              | 8              | 1.018                  |
  | Apr 2023 – Mar 2024  | 206.53         | 241.293              | 12             | 1.018                  |

  Over the last row both rise 27.40%. The level is within 2% throughout ([data/burma-check.csv](data/burma-check.csv)).
- **2024 and 2025.** The World Bank's outlook of October 2026 gives 29.6 and 21.1 ("2025e"), against 28.7 and 21.2 here. It
  doesn't say there whether its years are calendar or fiscal.

### Syria, 2020–2025: tier C (2022, 2025), D (2020, 2021, 2023, 2024)

The commission's annual average of the general index, 2010 = 100: 570 items, weights from the 2008–2009 household survey. Table
3, p. 12, image-checked. The quarters in tables 35 and 36 (pp. 47–48, image-checked) average to the annual figures within 0.02%.

| Year | Commission | Change  | World Bank        | FAOSTAT (2015 = 100) | Change  | Commission ÷ 2019 | FAOSTAT ÷ 2019 |
| ---- | ---------- | ------- | ----------------- | -------------------- | ------- | ----------------- | -------------- |
| 2019 | 896.16     | 13.4%   | 13.4 (SEM)        | 200.57               | 13.4%   | 1.000             | 1.000          |
| 2020 | 1,919.67   | 114.2%  | 114.2 (SEM)       | 429.64               | 114.2%  | 2.142             | 2.142          |
| 2021 | 4,201.13   | 118.8%  | 118.8 (SEM, est.) | none                 |         | 4.688             |                |
| 2022 | 6,876.54   | 63.7%   | none final        | 1,423.63             |         | 7.673             | 7.098          |
| 2023 | 15,811.56  | 129.9%  | 130.0 (MPO)       | 3,079.06             | 116.3%  | 17.644            | 15.351         |
| 2024 | 32,879.23  | 107.9%  | 108.0 (MPO)       | 5,282.50             | 71.6%   | 36.689            | 26.337         |
| 2025 | 24,138.64  | −26.6%  | −27.0 (MPO)       | 5,964.48             | 12.9%   | 26.936            | 29.737         |

**Why the commission:** it is the official index, it is complete, and it has no change of source. The World Bank printed 129.9,
72.1 and 11.5 for 2023–2025 in April 2026, and replaced them with 130.0, 108.0 and −27.0 in October 2026.

**Tiers.** By source alone the figures would be B for 2020–21, where FAOSTAT or the World Bank has the same change, and C from 2022.
Prices more than doubled in 2020, 2021, 2023 and 2024, and the app rates every such year D (spec §6.3). So the result is C for
2022 and 2025 and D for the rest. A conversion from 2019 to 2025 uses only those two years' figures, so prices make it C.

**Why only C from 2022:**

- The two lines disagree by 39% in 2024. They are within 10% again in 2025, so a conversion to today hardly depends on the choice.
- FAOSTAT flags its months from 2022 as official, but they move with SCPR's survey. September and October 2025 are 6,273.7 and
  6,350.9 in FAOSTAT and 813 and 823 in SCPR: the ratio is 7.717 both times. **Inference:** FAOSTAT joins SCPR's index there.
  It has no figures for 2021.
- The commission's groups jump in ways a price survey seldom does. Transport (2010 = 100) goes from 108,053 in the first quarter of
  2025 to 18,613 in the third; restaurants from 77,994 to 32,186 between the first two quarters of 2024. The study puts the
  falls of 2025 down to a stronger pound and reopened trade.
- The study's printed quarterly rates divide by the later quarter, not the earlier (fourth quarter of 2024: "14.8%", where
  34,450.5 to 40,451.0 is 17.4%). Use its index numbers, not those rates.

### Eritrea, 2020–2025: tier C (2020–21), D (2022–25)

World Bank annual CPI inflation, image-checked. The index (2019 = 100) is derived: each year's value is the last × (1 + rate).

| Year | Rate | Edition showing it as history, not a forecast | Other editions           | Index   |
| ---- | ---- | --------------------------------------------- | ------------------------ | ------- |
| 2019 | 1.3  | October 2022                                  | −16.4 in an earlier one  | 100     |
| 2020 | 5.6  | October 2022                                  | 5.6 (April 2023)         | 105.600 |
| 2021 | 6.6  | October 2022                                  | 6.6 (2023, 2024)         | 112.570 |
| 2022 | 7.4  | April 2024                                    | 7.4 (all)                | 120.900 |
| 2023 | 6.4  | October 2024                                  | 6.4 (all)                | 128.637 |
| 2024 | 4.1  | October 2025                                  | 4.1 forecast in 2022; 5.1 in 2024 | 133.911 |
| 2025 | 3.9  | October 2026                                  | 3.9 estimate in 2025     | 139.134 |

The app's own change for 2019 is +1.30% (247.405 to 250.622), so the rates continue the same series. They cover one city: "inflation
data cover only Asmara". **2020–21 are C:** staff estimates, with no published index behind them that I could find. **2022–25 are D:** the October 2022
edition already forecast 7.4, 6.4 and 4.1 for 2022, 2023 and 2024 (PDF p. 33, image-checked), and later editions print the same
three figures as history. **Inference:** they were carried over, not measured. 2025 is chained on them. One-decimal rates add
a rounding error of up to about 0.3% by 2025. The African Development Bank
gives other figures (see "Unverified leads").

### Yemen: nothing to add

Every figure found is in [data/yemen-evidence.csv](data/yemen-evidence.csv). None makes a series from 2014:

- **The official index breaks off.** The IMF's monthly data have December 2014, then December 2015 alone (up 23.9%, derived).
  FAOSTAT adds October 2016 to June 2017 and stops. Its annual means for 2015 and 2016 are mostly straight-line
  interpolation: 11 and 9 months of 12.
- **The World Bank contradicts itself.** For 2015 it gives 61.4% (April 2018) and 12.0% (Fall 2018); for 2016, −20.3% and
  −12.6%, though the official months of late 2016 are 8–12% above December 2015; for 2018, 41.8% (Fall 2018) and 27.6% (2021).
- **Its later rates aren't one measure.** For 2019–2023 the country figure is a "simple average" of Aden and Sana'a, which moved
  apart (2021: 59.8% and 9.4%). The October 2026 outlook says its rates are "end-of-period" and "for IRG-controlled areas only"
  (the internationally recognised government's).
- The country has two statistics offices and two values of the rial, so one national index may mislead.

[R-022](../R-022-weo-cpi-joins/REPORT.md) judged the IMF's World Economic Outlook index and found that it can't be shown right after
2014 either; its handoff left Yemen open until this report. **Both tasks now agree: keep the end at 2014.** The official months fit
neither IMF version decisively: they give +23.9% from December 2014 to December 2015, and October–December 2016 stand 8–12% above
December 2015.

## Comparison with the app

New source against the app in the years they share ([data/overlap-check.csv](data/overlap-check.csv)):

| Economy        | Years compared | Largest difference in annual change | Independent check                                         |
| -------------- | -------------- | ----------------------------------- | --------------------------------------------------------- |
| Curaçao        | 2001–2019      | 0.00 points                         | CBS: within 0.13 points (rounding)                        |
| Cayman Islands | 2010–2016      | 0.00 points                         | ESO: within 0.09 points (rounding)                        |
| New Caledonia  | 2011–2016      | 0.00 points                         | ISEE: 0.00 points from 2012                               |
| Burma          | 2001–2019      | 0.01 points                         | CSO: the same monthly index                               |
| Syria          | 2015–2019      | 0.00 points                         | FAOSTAT: 0.00 points                                      |
| Syria          | 2011–2014      | 42.32 points (2013)                 | FAOSTAT sides with the app, from the same IMF data        |
| Eritrea        | 2019 only      | 0.00 points                         | None: the bank's editions seen don't go further back      |

The first four agree because they share a source, so the overlap proves the join and not the figures. The statistics offices'
tables are the independent evidence.

**Syria, 2013–2014.** The gap opens during 2013: the commission's quarters are 191.2, 230.0, 309.3, 327.7, and the IMF's,
averaged from its months, 178.1, 188.9, 210.3, 224.8 (derived). Before 2013 the two are within 2%; from the end of 2013 the
ratio is steady at 1.457. Nothing found says which is right. The commission's path rises with the pound's fall in mid-2013.

## Quantitative impact

- **Coverage:** 42 new annual values: CW 6, KY 9, NC 9, MM 6, SY 6, ER 6. No existing value
  changes. The old Syrian pound's exchange rates for 2020, 2021, 2023 and 2024 would go from C to D, by the same rule.
- **Existing result:** a conversion through prices to today stops at the last index year and is rated D.

| Economy | Prices, last year to 2025 (derived) | Today, through local prices: 100 units of the last year are worth | Now in the app    |
| ------- | ----------------------------------- | ----------------------------------------------------------------- | ----------------- |
| CW      | × 1.234 (2019)                      | 123.4                                                             | 100, D            |
| KY      | × 1.378 (2016)                      | 137.8                                                             | 100, D            |
| NC      | × 1.109 (2016)                      | 110.9                                                             | 100, D            |
| MM      | × 2.739 (2019)                      | 273.9                                                             | 100, D            |
| SY      | × 26.94 (2019)                      | 2,694 old pounds, or 26.94 new                                    | 100 old, D        |
| ER      | × 1.391 (2019)                      | 139.1 (still D)                                                   | 100, D            |

- **Against the dollar** (derived, with the app's rates): a dollar's worth of old Syrian pounds of 2019, carried by Syrian prices to
  2025 and changed back, gives $1.06; with prices stopped at 2019 it gives $0.04. US prices alone give $1.26. For the kyat the figures
  are $1.98, $0.72 and $1.26.
- **The stale tag:** with 2025 as the last year it lifts, and returns in 2028 if nothing is added (`STALE_AFTER` is 2).
- **Kind of change:** coverage and accuracy. **Risk:** low for CW, KY, NC; moderate for Burma 2024–25, Syria 2022–24 and Eritrea from 2022.
- Apart from those Syrian rates, results wholly before the last shipped year don't change.

I didn't run a builder, so these are computed from the series, not read from a build.

## Problems found

1. **World Economic Outlook loader.** `imfWeoCpi()` in `scripts/data/sources/index.ts` keeps rows where
   `Number(r.TIME_PERIOD) <= Number(r.LATEST_ACTUAL_ANNUAL_DATA)`. For 16 countries that field is a fiscal year ("FY2023/24"),
   so the comparison is always false and every year is dropped: Afghanistan, Bangladesh, Bhutan, Egypt, Ethiopia, Haiti, India,
   Iran, the Marshall Islands, Micronesia, Myanmar, Nauru, Nepal, Pakistan, Samoa and Tonga. If it is fixed, take care: the
   WEO's notes for Burma say "Data refer to fiscal years", so its years don't line up with the World Bank's calendar years.
2. **Curaçao's web page mixes two bases** in one column (113.8 for 2022 and 117.9 for 2023, then 102.6 for 2024). The PDF has one base.
3. **An older World Bank sheet for Eritrea** has −16.4 for 2019 and 4.8, 4.5 and 6.2 after it. It belongs to an earlier vintage
   that doesn't match the app's 2019, and isn't used.

## Unverified leads

- CEIC's pages (a commercial aggregator) show Burmese inflation at about 10% over the year to December 2025; FAOSTAT's imputed months give 18.8%.
  Seen in a search result only. If right, 2025 here is too high.
- The African Development Bank is quoted by aggregators with 7.5% for Eritrea in 2024 and 5.3% in 2025. Its page refused access (403).
- Trading Economics is quoted with a Syrian index of 5,141.19 for December 2021, near the commission's fourth quarter (4,987.7).
- _Myanmar Statistical Yearbook 2025_ is announced on the office's site as available. It should give 2024/25.

## Gaps

| Economy | Open point                                              | What would settle it                                                                               |
| ------- | ------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| SY      | 2022–2024: commission or SCPR; 2013: commission or IMF  | The statistics bureau's monthly bulletins for 2013 and 2022–24, or the commission's note on method |
| MM      | 2024–2025 rest on imputed months                        | The CSO's monthly index on the 2017 base, or the 2025 yearbook                                     |
| ER      | No published index after 2019                           | Asmara's index from the National Statistics Office, through the World Bank or the IMF              |
| YE      | 2015 on                                                 | The Aden and Sana'a offices' annual averages from 2014, and a choice of which area to show         |

## Searched without result

- **Yemen:** the statistics office's site (`cso-ye.org`) answers with a bot check, which I left alone. The Aden central bank's
  "Research and Statistics" page has no price file linked. The IMF's 2025 Article IV report (Country Report 2026/001)
  answered 403.
- **Syria:** `cbssyr.sy` now serves an unrelated parked page. The central bank's inflation reports listed stop at 2021 by their file
  dates; one weekly report was opened for its terms only. Enab Baladi's article on the study is behind a Cloudflare block; the study itself was reached directly.
- **Burma:** the CSO's website tables stop at June 2022 and its data page at April 2021. The central bank's `/content/CPI` page
  is gone (404).
- **Eritrea:** no statistics office site or publication turned up in three searches. The WEO's last actual year is 2019.
- **Cayman Islands:** the office's terms page is missing (404), so only the footer's notice could be quoted.
