# R-022: IMF WEO prices left out for disagreement (research report, 2026-12-17)

For ChronoFX, task R-022 from `BACKLOG.md`. Builds on: data-backlog §5 ("More prices from the IMF World Economic
Outlook") and the 2026-11-30 pass in m0-data-sources.md.
Researched by: Claude Code (Opus 5.5), as a research agent.

Conventions: tiers as the app's (A Official, B Secondary, C Uncertain, D Rough, E Order of magnitude). **Derived**
marks arithmetic of mine, with the formula. "Image-checked" means read from the page image, not the text layer.
"WB" is the World Bank's FP.CPI.TOTL, which the app uses. "WEO" is the IMF's PCPI.
Downloads: `.cache/research/R-022/` (gitignored), one folder per source.

Baseline: revision `1aac62f5`, history `history-b6709f643017`. The WEO file is `IMF.RES:WEO(9.0.0)`, published
2026-10-13; only years up to each country's "latest actual" year are used. WB: cached file of 2026-11-29.

## Headline findings

1. **Neither index is right throughout in most of the nine.** Two kinds of fault explain most of the disagreements:
   a WB first year that averages only a few months, and a break of base inside one series.
2. **Mongolia's index in the app is 57% too high before 1995, at tier A for 1994.** WB shows +0.04% for 1995. The
   statistics office's months give +56.8%. So amounts of 1992–94 are carried forward 36% too low. WEO is wrong too (in 1994).
3. **Armenia 1993, Cambodia 1994 and São Tomé 1996 are wrong in WB.** Cambodia's is the mean of October to December, São
   Tomé's is December alone. Armenia's isn't the mean of its own months.
4. **Mozambique 1985–86 is wrong in the app**, from Clio Infra: +91.05% in both 1986 and 1987, where the government's index
   has +12.3% and +175.7%.
5. **WEO can be joined** for Kazakhstan 1992, Laos 1981–87, Mongolia 1990–91 and São Tomé 1986–96. It is not used for
   Armenia, Mozambique or Cambodia, where a national index printed by the World Bank is better.
6. **South Sudan: WB is right to 2024**; it follows the statistics office's releases and WEO doesn't. No 2025 join.
7. **Yemen: neither can be shown right after 2014.** Two IMF-based versions differ by 56% by 2024. The series keeps its end.
8. Tested in a scratch copy: 31 new economy-years, 6 replaced, 2 moved. The data validates and all 409 golden tests pass.

## Sources found

| Key    | Source (author, year, title, edition, table/page)                                                                                             | Licence or terms                                     | Shippable or check only | URL                                                                 |
| ------ | --------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- | ----------------------- | ------------------------------------------------------------------- |
| WEO    | IMF, _World Economic Outlook_ database, PCPI, 9.0.0, 2026-10-13                                                                               | IMF terms: non-commercial reuse with attribution     | Shippable (in the app)  | https://data.imf.org/en/datasets/IMF.RES:WEO                        |
| WB     | World Bank, FP.CPI.TOTL                                                                                                                       | CC BY 4.0                                            | Shippable (in the app)  | https://data.worldbank.org/indicator/FP.CPI.TOTL                    |
| IMF-M  | IMF, CPI, monthly (`IMF.STA:CPI(5.0.0)`)                                                                                                      | IMF terms, as above                                  | Shippable (in the app)  | https://data.imf.org/en/datasets/IMF.STA:CPI                        |
| ARM96  | World Bank (1996), _Armenia: Confronting poverty issues_, Report 15693-AM, annex, table 2                                                     | Disclosed document; no licence stated                | Figures shippable (decision 1) | https://documents.worldbank.org/curated/en/954471468768598640 |
| MNG97  | World Bank (1997), _Mongolia: Country economic memorandum: Policies for faster growth_, annex 3, table 27, pp. 86–89                          | As ARM96                                             | As ARM96                | https://documents.worldbank.org/curated/en/732251468758143721       |
| MNG92  | World Bank (1992), _Mongolia: Toward a market economy_, tables 2.10 (p. 19) and 4.1 (p. 49)                                                   | As ARM96                                             | Check only              | https://documents.worldbank.org/curated/en/741131468761413734       |
| MNG01  | World Bank (2001), _Mongolia_ project performance assessment, p. 23                                                                           | As ARM96                                             | Check only              | https://documents.worldbank.org/curated/en/158311511185850609       |
| KHM99  | World Bank (1999), _Cambodia: Public expenditure review_, vol. 2, table 6, p. 109                                                             | As ARM96                                             | As ARM96                | https://documents.worldbank.org/curated/en/857481468020056187       |
| MOZ90  | World Bank (1990), _Mozambique: Restoring rural production and trade_, vol. 2, table 4.c, p. 25                                               | As ARM96                                             | As ARM96                | https://documents.worldbank.org/curated/en/291761468287750919       |
| MOZ92  | World Bank (1992), _Mozambique: Economic Recovery Program Project_, annex III, p. 58                                                          | As ARM96                                             | Check only              | https://documents.worldbank.org/curated/en/542531468059082770       |
| LAO88  | World Bank (1988), _Laos: Country economic memorandum_, table 8.4, p. 178; table 4.2, p. 54                                                   | As ARM96                                             | Check only              | https://documents.worldbank.org/curated/en/691341468300562662       |
| LAO94  | World Bank (1994), _Laos: Country economic memorandum_, table 8.1, p. 152                                                                     | As ARM96                                             | Check only              | https://documents.worldbank.org/curated/en/409701468772488038       |
| STP00  | São Tomé authorities and IMF staff (2000), interim poverty reduction strategy paper, appendix table 2, p. 42                                  | As ARM96                                             | Check only              | https://documents.worldbank.org/curated/en/134751468105842150       |
| STP04  | World Bank (2004), _Sao Tome and Principe: A country economic memorandum_, tables AI.2 and AI.8 (p. 70)                                       | As ARM96                                             | Check only              | https://documents.worldbank.org/curated/en/253291468304804871       |
| STP90  | World Bank (1990), _Second phase of the structural adjustment program_, President's report, para. 12                                          | As ARM96                                             | Check only              | https://documents.worldbank.org/curated/en/324991468304806290       |
| EBRD01 | EBRD, _Transition Report 2001_, pp. 113 (Armenia) and 161 (Kazakhstan)                                                                        | EBRD copyright; no open licence found                | Check only              | https://www.ebrd.com/ (transition report archive)                   |
| NBS    | South Sudan National Bureau of Statistics, CPI press releases, December 2022 to May 2025                                                      | "please state National Bureau of Statistics as the source" | Check only         | https://nbs.gov.ss/statistics/Consumer_Price_Index.php              |
| YEM26  | World Bank, _Yemen Economic Monitor_, December 2026, table 1.2, p. 17                                                                         | Not checked                                          | Check only              | https://documents.worldbank.org/curated/en/099845012092620806       |
| STP91  | World Bank (1991), _Second Multisector Project_, staff appraisal report ("to 34 percent in 1990")                                              | As ARM96 | Check only | https://documents.worldbank.org/curated/en/584111468105841891 |
| STPCAS | World Bank (2000), _Sao Tome and Principe: Country assistance strategy_, annex B6                                                              | As ARM96 | Check only | https://documents.worldbank.org/curated/en/830521468781528277 |
| MOZPER | World Bank (1992), _Mozambique: Second public expenditure review_, executive summary, table of percent changes                                | As ARM96 | Check only | https://documents.worldbank.org/curated/en/960221468111540949 |
| MOZCEM | World Bank (1990), _Mozambique: Country economic memorandum: Main report_, para. 57                                                            | As ARM96 | Check only | https://documents.worldbank.org/curated/en/522231584653155851 |
| HKO    | Ha, Kose and Ohnsorge, _A Cross-Country Database of Inflation_ (World Bank), April 2025, sheet `hcpi_a`                                       | Not checked; citation requested                      | Check only              | https://thedocs.worldbank.org/en/doc/1ad246272dbbc437c74323719506aa0c-0350012021/original/Inflation-data.xlsx |

## Main tables

Yearly percent changes at each join. All years are in [`data/weo-cpi-joins.csv`](data/weo-cpi-joins.csv), made by
[`data/compare.py`](data/compare.py).

### Armenia: WB's 1993 is wrong

| Change  | App (WB) | WEO    | IMF's own months | Statistics office (ARM96) | EBRD01  |
| ------- | -------- | ------ | ---------------- | ------------------------- | ------- |
| 1992→93 | –        | 3731.5 | –                | 3732.0 (derived)          | 3,731.8 |
| 1993→94 | 3373.8   | 5273.5 | 4966             | 4939.6 (derived)          | 5,273.4 |
| 1994→95 | 176.0    | 176.7  | 176              | 174.1 (derived)           | 176.7   |

- WB's 1993 is 0.462. The mean of the IMF's twelve months for that year is 0.317, on the same base. So WB's annual figure
  isn't the mean of its months, and the error sits in 1993 alone.
- **Derived:** each year is the mean of ARM96's twelve months (January 1993 = 100): 33.34, 1,277.67, 64,389.77, 176,523.40.
  The record for December 1993 is "Dec 8238.9 106.3". The figures printed as "Avg for the Year" for 1993 and 1994 (14935.9
  and 949.3) are January on January, so they aren't used. The one for 1995, "174%", equals my derived figure.
- ARM96 was read from the text layer: the PDF served is 13 pages and lacks the annex. I recomputed all 49 monthly
  changes from the index, and each matches the printed change within 0.6 points or 2% of it.
- WEO and the EBRD have 5,273% for 1994. The months don't give it, in either source. I prefer the months (WEO is 6.6% higher).

### Kazakhstan: WEO's 1994 is wrong, its 1993 is supported

| Change  | App (WB) | WEO    | EBRD01  |
| ------- | -------- | ------ | ------- |
| 1992→93 | –        | 1662.2 | 1,662.3 |
| 1993→94 | 1877.4   | 1402.0 | 1,892.0 |
| 1994→95 | 176.2    | 176.4  | 176.3   |

- The WEO file says: "Data prior to 1996 cannot be confirmed by national sources at this time."
- The April 2025 HKO file, which takes WEO, still had 1,863.3 for 1994. So the 1,402 is recent.
- Only 1992 is gained. WEO's change for 1993 doesn't depend on its 1994.

### Laos: WEO has breaks in 1990 and 2000; its 1982–87 is documented

| Change  | App (WB) | WEO   | Independent               |
| ------- | -------- | ----- | ------------------------- |
| 1982    | –        | 70.4  | 70.4 (LAO88)              |
| 1983    | –        | 62.5  | 62.5                      |
| 1984    | –        | 27.2  | 27.2                      |
| 1985    | –        | 114.7 | 114.7                     |
| 1986    | –        | 35.0  | 35.0                      |
| 1987    | –        | 6.1   | 6.1                       |
| 1988→89 | 61.3     | 59.7  | 59.5 (LAO94)              |
| 1989→90 | 35.6     | −26.3 | 35.7                      |
| 1990→91 | 13.4     | 13.4  | 13.4                      |
| 1999→00 | 25.1     | 8.4   | 24.8 (WB GDP deflator)    |

- LAO88's table 8.4 is headed "PRICE INCREASE, 1982-88 (Percentage change over previous period)", "Source: IMF estimates."
  It is therefore the origin of WEO's figures, not a second opinion. It shows they were made at the time.
- 1980 is left out: WEO has +33.7% for 1981, LAO88's table 4.2 has 21 (end of period).
- The join is at 1988. WEO's +14.8% for 1988 stands beside LAO94's 13.0% for December 1988.

### Mongolia: WB breaks at January 1995, WEO misplaces the same rise

| Change  | App (WB) | WEO   | Statistics office (MNG97, derived) | MNG01 |
| ------- | -------- | ----- | ---------------------------------- | ----- |
| 1990→91 | –        | 120.2 | –                                  | –     |
| 1991→92 | –        | 202.9 | about 190                          | –     |
| 1992→93 | 268.2    | 268.4 | –                                  | 268   |
| 1993→94 | 87.6     | 193.4 | –                                  | 88    |
| 1994→95 | 0.04     | 0.2   | 56.8                               | 57    |
| 1995→96 | 46.9     | 46.8  | 49.3                               | 49    |

- The IMF's months, which WB averages, fall from 19.18 in December 1994 to 12.68 in January 1995 (−34%). MNG97
  (image-checked) has 3,058 then 3,167, "3.6%".
- The scale between the two is constant on each side: 0.006273 in January and December 1994, 0.00400 in January and
  December 1995. That is a change of base, 1.568 to 1, and not a fall in prices.
- **Derived:** 1994 = 30,157 / 12 = 2,513.08. 1995 = 47,277 / 12 = 3,939.75. 1995 over 1994 = 1.5677.
- WEO's 1993→95 ratio (2.9406) equals WB's 1994 change times the true 1995 change (1.8758 × 1.5677 = 2.9407). WEO has put
  1995's rise into 1994.
- 1991→92 is a rough check: I averaged MNG97's few quoted dates, weighted by time (about 120 and 346).
- 1990→91: MNG92's table 4.1 gives consumer prices "120.0" for 1991. Its table 2.10 gives 102.1 for 1990 and 220.1 for 1991,
  with a footnote that the base is the January level "after the doubling of most consumer prices". The two sit badly
  together, so this year is C.

### Mozambique: Clio smooths 1986–87; WEO isn't confirmed

| Change | App (Clio) | WEO   | Government (MOZ90) | MOZ92 |
| ------ | ---------- | ----- | ------------------ | ----- |
| 1981   | –          | 4.2   | 3.8                | –     |
| 1982   | –          | 17.7  | 17.9               | –     |
| 1983   | –          | 28.2  | 11.8               | –     |
| 1984   | –          | 30.0  | 14.8               | –     |
| 1985   | –          | 30.8  | 47.7               | –     |
| 1986   | 91.05      | 40.5  | 12.3               | 32.5  |
| 1987   | 91.05      | 164.1 | 175.7              | 163.3 |
| 1988   | 50.1       | 58.5  | 55.0               | 50.1  |
| 1989   | 40.2       | 42.1  | 40.0               | 42.1  |

- MOZ90 (image-checked) reads "Consumer Price Index 100.0 103.8 122.4 136.8 157.1 232.1 260.6 718.6 1113.8 1559.4",
  "Source: Government of Mozambique. August 1990."
- MOZPER (text layer) has almost the same profile for 1982–87: 18.6, 12.0,
  14.8, 46.1, 8.2, 163.5.
- WEO agrees on 1981, 1982 and 1987 but differs in between. Its 1980–87 rise is ×9.92, the government's ×7.19.
- MOZCEM: "The official CPI is largely Maputo based".

### Cambodia: WB's 1994 is three months; WEO's 1994 is contradicted

| Change | App (WB) | WEO   | National Bank (KHM99, derived) |
| ------ | -------- | ----- | ------------------------------ |
| 1990   | –        | 141.8 | 145.7                          |
| 1991   | –        | 191.0 | 170.6                          |
| 1992   | –        | 75.0  | 95.3                           |
| 1993   | –        | 114.3 | 112.4                          |
| 1994   | –        | 10.4  | −7.1                           |
| 1995   | −0.8     | 10.1  | 7.0                            |
| 1996   | 7.2      | 7.1   | –                              |

- IMF-M has only October to December for 1994 (44.76, 44.87, 44.90). WB's 44.868 is their average. Tier A isn't earned.
- **Derived:** yearly averages of the four printed quarter-end months (image-checked), for 1990–95: 458.8, 1,241.5, 2,424.8,
  5,151.1, 4,785.8, 5,121.0. 1989 (186.7) is each 1990 value over one plus its printed yearly change.
- WEO's 1986–88 (−31% in 1987) has no second source and is left out.

### São Tomé and Príncipe: WB's 1996 is December alone

| Change | App (WB) | WEO  | STP00 | STP04 | STP90 |
| ------ | -------- | ---- | ----- | ----- | ----- |
| 1987   | –        | 25.0 | –     | –     | 25    |
| 1988   | –        | 44.3 | –     | –     | 40    |
| 1989   | –        | 42.9 | –     | –     | 36    |
| 1995   | –        | 36.8 | –     | 37.2  | –     |
| 1996   | –        | 42.1 | 42.0  | 37.5  | –     |
| 1997   | 35.8     | 69.0 | 69.0  | 67.7  | –     |
| 1998   | 50.5     | 42.1 | 42.1  | 50.9  | –     |
| 1999   | 12.7     | 11.0 | 16.3  | 16.3  | –     |

- IMF-M has one month for 1996: December, 8.6446. WB gives 8.6446 as the year.
- WB's 1997 on is kept; STP04 agrees with it for 1998. WEO is joined at 1997, below the years where the two part.
- STP90 warns: "there is no reliable price index for STP". 1994 conflicts too: WEO has +51.2%, STPCAS has 26.6% in the column
  I read as 1994 (its heading isn't in the text). So C, and 1980–85, without any second source, is left out.

### South Sudan: WB follows the statistics office

| Change | App (WB) | WEO  | NBS release, December or June, year on year          |
| ------ | -------- | ---- | ---------------------------------------------------- |
| 2019   | 87.2     | 49.3 | –                                                    |
| 2021   | 10.5     | 30.2 | –                                                    |
| 2022   | −6.7     | −3.2 | December −11.6; IMF-M −11.6                           |
| 2023   | 2.4      | 39.7 | December 5.8; IMF-M 5.8                              |
| 2024   | 91.4     | 99.8 | June 97.3; IMF-M 97.3                                |
| 2025   | –        | 97.6 | January to May only                                  |

- WEO's +39.7% for 2023 can't be squared with any monthly release: the IMF's own months range from −6.2% to +14.4%.
- The NBS index rebased to August 2024 (151.59 in December, 189.24 in May 2025) matches IMF-M (×1.511 and ×1.892).
- A 2025 value chained from WEO at 2024 would be 81,566. January to May 2025 alone averages 82,339, and May is 86,510. WEO
  would need prices to fall after May. No release after May 2025 was found, so this is left out.

### Yemen: neither can be shown right

| Period        | WEO 9.0.0 | HKO (April 2025) | YEM26              |
| ------------- | --------- | ---------------- | ------------------ |
| 2015          | 22.0      | 39.4             | –                  |
| 2016          | 21.3      | 5.0              | –                  |
| 2017          | 30.4      | 30.4             | –                  |
| 2021          | 59.8      | 45.7             | 31.5               |
| 2022          | 36.4      | 29.1             | 29.8               |
| 2023          | 17.6      | 0.9              | 0.9                |
| 2024          | 26.6      | 33.9             | 33.9               |
| 2025          | 20.2      | –                | 20.0 (estimate)    |
| 2014→24 total | ×13.4     | ×8.6             | –                  |
| 2020→24 total | ×3.25     | –                | ×2.31 (derived)    |

- WB and WEO share only 2014, so the pipeline has no shared change to test. It was left out for that reason, not for a
  measured disagreement.
- WEO now says its indices "for the internationally Recognized Government are provided by the Central Statistical office in
  Aden". They cover one of two currency areas. YEM26 gives 1,842 rials per dollar in Aden in 2024 and 533 in Sana'a.
- The app's rial follows Aden (1,819.62 in 2024). It fell ×8.5 from 2014, close to the older version's price rise.
- IMF-M has a single month for 2015 (206.5, 31% above the 2014 mean), which settles nothing.

A third version, the World Bank's April 2018 outlook for Yemen, had 61.4, −20.3 and 4.9 for 2015–17.

## Comparison with the app

| Economy    | Years   | App now (tier)                    | Proposed (tier)                             | Difference       |
| ---------- | ------- | --------------------------------- | ------------------------------------------- | ---------------- |
| Armenia    | 1993    | 0.46203 (D)                       | 0.318472 (D, from C)                        | −31.1%           |
| Armenia    | 1992    | none                              | 0.00831077 (C)                              | new              |
| Kazakhstan | 1992    | none                              | 0.0212041 (C)                               | new              |
| Laos       | 1981–87 | none                              | 0.134892 … 1.46091 (C; 1985 D)              | new              |
| Mongolia   | 1992–94 | 2.28866, 8.42572 (D), 15.805 (A)  | 1.46052, 5.3769 (D), 10.086 (B)             | −36.2%           |
| Mongolia   | 1990–91 | none                              | 0.21899 (C), 0.48222 (D)                    | new              |
| Mozambique | 1985–86 | 0.23962, 0.457794 (B)             | 0.282491, 0.317179 (C)                      | +17.9%, −30.7%   |
| Mozambique | 1980–84 | none                              | 0.121711 … 0.191208 (C)                     | new              |
| Cambodia   | 1994    | 44.8684 (A)                       | 41.5961 (C)                                 | −7.3%            |
| Cambodia   | 1989–93 | none                              | 1.62282 … 44.7715 (C; 1990, 1991, 1993 D)   | new              |
| São Tomé   | 1996    | 8.6446 (A)                        | 6.94525 (C)                                 | −19.7%           |
| São Tomé   | 1986–95 | none                              | 0.262449 … 4.88939 (C)                      | new              |
| S. Sudan   | 2025    | none                              | none                                        | –                |
| Yemen      | 2015 on | none                              | none                                        | –                |

The build sets D itself where prices more than doubled in a year.

## Quantitative impact

Measured by building a scratch copy of the pipeline with [`data/proposed.patch`](data/proposed.patch). The unpatched copy
reproduced the committed `history.json` byte for byte. Conversions: [`data/conversion-effects.csv`](data/conversion-effects.csv).

| Conversion (inflation, then currency) | App now    | Proposed   | Change |
| ------------------------------------- | ---------- | ---------- | ------ |
| 1,000 MNT of 1994 in 2025             | 20,213 (A) | 31,675 (B) | +56.7% |
| 100 AMD of 1993 in 2025               | 34,808 (D) | 50,499 (D) | +45.1% |
| 1,000 MZM of 1986 in 2025 MZN         | 563 (B)    | 812 (C)    | +44.3% |
| 1,000 MZM of 1985 in 2025 MZN         | 1,075 (B)  | 912 (C)    | −15.2% |
| 1,000 STD of 1996 in 2025 STN         | 49.77 (A)  | 61.95 (C)  | +24.5% |
| 1,000 KHR of 1994 in 2025             | 3,410 (A)  | 3,679 (C)  | +7.9%  |
| 1,000 LAK of 1985 in 2025             | none       | 311,000 (D) | new   |
| 1,000 STD of 1990 in 2025 STN         | none       | 447.2 (C)  | new    |

- **New:** 31 economy-years (Armenia 1, Kazakhstan 1, Laos 7, Mongolia 2, Mozambique 5, Cambodia 5, São Tomé 10).
- **Replaced:** Armenia 1993, Mongolia 1994, Mozambique 1985–86, Cambodia 1994, São Tomé 1996. **Moved:** Mongolia 1992–93.
- **Kind of change:** accuracy for the replaced years, coverage for the rest, and reliability (three A ratings not earned).
- **Exchange rates:** none change. Conversions by currency first are affected only where they use these price years.
- **Side effects:** 1,000 Soviet/Russian roubles of 1992 in 2025 dram goes from 16,956 to 24,599 (D), through dram prices of 1993.
  Armenia's 24 months of 1993–94 now pass the pipeline's own check (drift 0.5%) and appear as monthly data.
- **Regression risk:** low. No other economy's index changes.

## Cross-checks done

- Year-on-year: every figure above against at least one source outside WB and WEO, except as listed under Gaps.
- WB annual values against the IMF's months, all economies: at least 13 WB years average fewer than 12 months, leaving
  out countries with quarterly data. Cambodia 1994 and São Tomé 1996 are two. The others are Costa Rica 1973–74, Dominica
  1964, Myanmar 2003, Rwanda 1995 and 1997, Saudi Arabia 1980 and Chad 1983–86.
- Read from the text layer only, not the image: ARM96, MNG92, STP90, STP91, STPCAS, MOZPER, MOZCEM, LAO88's table 4.2 and
  STP04's table AI.2 (its table AI.8, with the same figures from 1997, was image-checked). The other printed tables were
  image-checked.
- WB's live yearly changes on 2026-12-17 (database updated 2026-12-16) are the same as the cached file's.
- Neighbours on an anchor: none of the nine was pegged to a neighbour with a usable index in these years. GDP deflators (WB)
  were used in their place. They support Mongolia 1995 (+60.3%) and Laos 2000 (+24.8%).

## Problems found in sources

- WEO: base breaks in Laos (1990, 2000); Mongolia 1994; Kazakhstan 1994. São Tomé 2025 reads +0.9% against WB's +11.0%.
- WB: see Armenia, Mongolia, Cambodia, São Tomé.
- MOZ90's text layer reads "176.7" for 1987; the image has 175.7. LAO94 prints its November and December 1989 columns swapped.
- HKO takes WEO, so it repeats WEO's breaks and is not a second source. It was used only as an older vintage.

## Unverified leads

- IMF Recent Economic Developments reports for Cambodia, São Tomé, Laos and Armenia: imf.org and elibrary.imf.org refuse automated
  requests (HTTP 403). A person could download them.
- WB country memoranda for Laos (1986) and São Tomé (1993): the text files are empty. The PDFs weren't read.

## Gaps

- Kazakhstan 1992–95: no national source read. The statistics agency's yearbooks would settle it.
- Laos 1981–87 rests on one origin, IMF staff estimates.
- São Tomé 1990–94 (STP91's "34 percent in 1990" aside) and 1994's conflict.
- Cambodia and Mozambique: whether the index is the capital only. KHM99 doesn't say.
- South Sudan after May 2025; Yemen after 2014 (R-009).

## Searched without result

- IMF: country report PDFs, eLibrary, older WEO databases (2005): HTTP 403. Not retried.
- NBS South Sudan: December 2024 release (HTTP 404); nothing after May 2025 on its CPI page or in two web searches.
- World Bank document search for each country with "statistical annex", "prices" and "economic memorandum": only the
  documents above had yearly or monthly consumer prices for the disputed years.
- Web searches for national CPI tables of Cambodia 1993–95, Laos 1985–91 and Aden's statistics office: only copies of WB and
  WEO series.
