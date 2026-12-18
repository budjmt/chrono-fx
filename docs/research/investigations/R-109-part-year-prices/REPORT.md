# R-109: Annual prices averaged from part of a year, and breaks of base in IMF months (research report, 2026-12-17)

For ChronoFX, task [R-109](TASK.md). Builds on [R-022](../R-022-weo-cpi-joins/REPORT.md), which settled nine economies that are not
repeated here. Researched by: Claude Code (Opus 5.5), as a research agent.

Conventions: tiers as the app's (A Official, B Secondary, C Uncertain, D Rough). **Derived** marks arithmetic of mine.
"Image-checked" means read from the page image. WEO is the IMF's World Economic Outlook. Downloads are in `.cache/research/R-109/`,
not kept. Baseline: commit `1dc25318`, `history-793a2fcedad2`, `monthly-288d136a9cb2`; World Bank file last updated 2026-11-11; IMF
monthly file cached 2026-12-03; WEO 9.0.0 (2026-10-13).

## Headline findings

1. **Fourteen economies in the app have a real fault.** Four come from a hidden change of base or weights: DR Congo (January 2010),
   Lesotho (March 2009), Djibouti (January 2013) and Iraq (2007). Every earlier year is then wrong by the same factor, at tier A.
2. **The largest error is Romania before 1990:** amounts of 1989 and before come out 2.7 times too high in today's lei. The World
   Bank's 1990 is not a full year's average, and Clio Infra's change for 1990 (+127.9%) is wrong. The right figure is +5.1%.
3. **Belize 1998–2005 repeats the yearly changes of 2002–09**, four years early.
4. **Of the cases R-022 named, only Rwanda 1995 is a real fault.** Costa Rica, Burma, Saudi Arabia, Chad, Dominica and Rwanda 1997
   are harmless.
5. **The World Bank is not a second source for the IMF.** Its yearly index is the IMF's own yearly series, almost everywhere. Where
   the two differ from the IMF's months, the IMF's yearly and monthly files disagree with each other.
6. **No change of base falls inside a year the app shows by month.** The app scales months to its yearly figures, so wrong years
   reach the monthly figures of DR Congo, Croatia, Ghana, Georgia (1994) and Romania (1991).
7. **Afghanistan's prices have no constant factor.** The app has them only from 2004, after the exchange-rate fault ended.
8. **The WEO loader does drop 16 economies.** Thirteen are in the app. Fixing it carelessly would add years that have not ended.

## Sources found

| Key       | Source                                                                                                                   | Licence or terms                 | Use        | URL                                                                                                                                                 |
| --------- | ------------------------------------------------------------------------------------------------------------------------ | -------------------------------- | ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| IMF-M     | IMF, Consumer Price Index, monthly and yearly (SRP_IX)                                                                   | IMF: non-commercial, attribution | ships now  | <https://data.imf.org/en/datasets/IMF.STA:CPI>                                                                                                      |
| WEO       | IMF, World Economic Outlook, October 2026, PCPI                                                                          | IMF: non-commercial, attribution | ships now  | <https://data.imf.org/>                                                                                                                             |
| CBL 2009  | Central Bank of Lesotho, _Annual Report 2009_, §3.2.3, p. 16                                                             | none stated                      | to ship    | <https://centralbank.org.ls/wp-content/uploads/2009_CBL_Annual_Report.pdf>                                                                          |
| CBN 2002  | Central Bank of Nigeria, _Statistical Bulletin_ vol. 13 (2002), table C.3.1a, p. 147                                     | none stated                      | to ship    | <https://www.cbn.gov.ng/OUT/PUBLICATIONS/STATBULLETIN/RD/2003/STATISTICAL%20BULLETIN%20_VOLUME%2013%2C%202002_PRICE%20STATISTICS.PDF>                  |
| WB RO 91  | World Bank, _Romania: The challenge of transition_, Report 9497-RO (3 December 1991), vol. 1, p. 33                      | disclosed; none stated           | to ship    | <https://documents.worldbank.org/curated/en/707811468294348121>                                                                                     |
| WB RO 94  | World Bank, _Romania: Restructuring to face the world economy_ (1994), table 1.1, p. 14                                  | disclosed; none stated           | check only | <https://documents.worldbank.org/curated/en/150741468915280048>                                                                                     |
| EBRD 99   | EBRD, _Transition Report 1999_, Romania table, p. 257                                                                    | copyright                        | check only | R-022's copy                                                                                                                                        |
| WB CD 11  | World Bank, DR Congo bi-annual economic report (March 2011), appendix 1, table 1, p. 11                                  | disclosed; none stated           | check only | <https://documents.worldbank.org/curated/en/290971468246354747>                                                                                     |
| WB DJ 15  | World Bank, Djibouti poverty and social impact analysis (February 2015), p. 1                                            | disclosed; none stated           | check only | <https://documents.worldbank.org/curated/en/680191468026444264>                                                                                     |
| ECLAC 07  | ECLAC, _Preliminary Overview of the Economies of Latin America and the Caribbean 2007_, Belize, pp. 132–133              | UN copyright                     | check only | <https://repositorio.cepal.org/server/api/core/bitstreams/2559d7e6-efcf-428f-ac9b-996c3549904e/content>                                             |
| US IQ 09  | US embassy cable on Iraq's new index, December 2009, as posted by Scoop                                                  | US government text               | check only | <https://www.scoop.co.nz/stories/WL0912/S00524.htm>                                                                                                 |
| WB IQ 09  | World Bank, Iraq interim strategy note (2009), country table                                                             | disclosed; none stated           | check only | <https://documents.worldbank.org/curated/en/925011468263097274>                                                                                     |
| WB KE 09  | World Bank, _Kenya Economic Update_ no. 1 (December 2009), p. 6                                                          | disclosed; none stated           | check only | <https://documents.worldbank.org/curated/en/736461468048841145>                                                                                     |
| WB KE 13  | World Bank, _Kenya Economic Update_ no. 8 (June 2013), annex 1, p. 58                                                    | disclosed; none stated           | check only | <https://documents.worldbank.org/curated/en/454141468047100033>                                                                                     |
| WB GH 04  | World Bank, Ghana programme document, Report 29177-GH (2004), appendix 3, table 1                                        | disclosed; none stated           | check only | <https://documents.worldbank.org/curated/en/152501468749347821>                                                                                     |
| WB MV 07  | World Bank, Maldives country assistance strategy, Report 41400-MV (2007), annex B6, p. 2                                 | disclosed; none stated           | check only | <https://documents.worldbank.org/curated/en/163091468282290024>                                                                                     |
| WB AL 04  | Government of Albania, poverty strategy progress report, in World Bank Report 29285-ALB (2004), p. 19                    | disclosed; none stated           | check only | <https://documents.worldbank.org/curated/en/468031468203363554>                                                                                     |
| WB HR 97  | World Bank, _Croatia: Beyond stabilization_ (1997), table 1.1, p. 6                                                      | disclosed; none stated           | check only | <https://documents.worldbank.org/curated/en/537421468746754080>                                                                                     |
| WB CR 77  | World Bank, Costa Rica, Report 1666-CR (1977), table 8.1 ("Source: Central Bank.")                                       | disclosed; none stated           | check only | <https://documents.worldbank.org/curated/en/253101468261584533>                                                                                     |
| WB FSU 95 | World Bank, _Statistical Handbook 1995: States of the Former USSR_, table 8-1, Moldova                                   | disclosed; none stated           | check only | <https://documents.worldbank.org/curated/en/271611468757191932>                                                                                     |

The user decided on 2026-12-17 (R-022) that figures from disclosed World Bank reports may ship with the source named. On the same day (R-109) they decided the same for the two central
bank reports, CBL 2009 and CBN 2002. Image-checked:
CBL 2009, CBN 2002, WB RO 91, RO 94, CD 11, DJ 15, KE 09, KE 13, GH 04, MV 07, AL 04, HR 97 and CR 77. The rest were read from the text.

## Main tables

### The fourteen faults

Yearly changes in percent. The app's are the World Bank's unless said otherwise.

| Economy  | Years     | App now                     | Right                      | Evidence beyond the WEO                                                                                                                                                                                             | Tier |
| -------- | --------- | --------------------------- | -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---- |
| DR Congo | 2009–10   | 2.8, 7.1                    | 46.1, 23.5                 | WB CD 11: "Consumer prices, period average 46.2 … 23.5". IMF-M falls from 127.4 in December 2009 to 97.3 in January 2010                                                                                            | B    |
| Romania  | 1990–91   | 127.9 (Clio), 230.6         | 5.1, 161.1                 | WB RO 91: "an average rise of 5.1 percent in consumer prices". EBRD 99: 161.1 for 1991                                                                                                                             | B    |
| Lesotho  | 2009–10   | −16.9, −2.4                 | 7.3, 3.4                   | CBL 2009: the CPI "slowed to 7.3 per cent on average in 2009 from 10.7 per cent recorded in 2008". IMF-M falls from 129.7 to 95.7 in March 2009                                                                      | B    |
| Djibouti | 2013      | −12.6                       | 1.1                        | WB DJ 15: "des taux d’inflation de 2,5 et 2,9 pour, respectivement, 2013 et 2014". IMF-M falls from 110.2 to 93.5 in January 2013                                                                                    | B    |
| Iraq     | 2007      | −10.1                       | 30.8                       | US IQ 09: the 2007 weights "vary considerably from those of the current CPI basket". WB IQ 09 has the index rising, by 64.8% and then 4.7%                                                                          | B    |
| Belize   | 1998–2006 | 2.2, 2.6, 3.1, 3.7, 4.2 …   | −0.8, −1.2, 0.6, 1.1, 2.2 … | ECLAC 07: 3.7 (2005) and 4.3 (2006); the app has −1.1 and −7.1                                                                                                                                                      | B    |
| Kenya    | 2006–08   | 14.5, 9.8, 26.2             | 6.0, 4.3, 15.1             | WB KE 09: the old method "demonstrates a particularly strong upward bias during periods of high and volatile inflation". WB KE 13: 16.2 for 2008                                                                     | B    |
| Ghana    | 1999–2004 | 4.9, 40.2, 41.5, 9.4, 29.8, 18.0 | 12.5, 25.1, 32.9, 14.8, 26.6, 12.7 | WB GH 04: "Consumer Price Index (annual average) 25.2 32.9 14.8 26.7" for 2000–03                                                                                                                              | B    |
| Nigeria  | 1984–87   | 17.8, 7.4, 5.7, 11.3        | 39.6, 5.5, 5.4, 10.2       | CBN 2002: all items 67.9, 94.8, 100, 105.4, 116.1 for 1983–87. The means of IMF-M give the same changes                                                                                                             | B    |
| Maldives | 2002–05   | 4.2, −1.3, −1.7, 1.3        | 0.9, −2.8, 6.3, 2.5        | WB MV 07: −2.9, 6.4 and 3.3 for 2003–05                                                                                                                                                                             | B    |
| Croatia  | 1986–92   | one or two digits           | mean of IMF-M              | The World Bank's years are 1.5, 3.5, 10, 150, 900, 2,000 and 14,500 times 1985. WB HR 97: 122.6% for 1991, retail prices                                                                                             | B, D |
| Georgia  | 2003      | 0.8                         | 4.8                        | The means of IMF-M give 4.8. No source outside the IMF was found                                                                                                                                                    | B    |
| Rwanda   | 1994–95   | 41.0 (Clio) and 41.0        | 21.0, 56.0                 | The 1995 value is the mean of April to December. No source outside the IMF was found for the two years                                                                                                              | C    |
| Albania  | 2002–03   | 7.8, 0.5                    | 5.2, 2.4                   | WB AL 04: "a level of 2.37% in 2003, as compared to 5.3% in the previous year"                                                                                                                                      | B    |

Derived figures:

- **Lesotho.** December 2009 was 4.2% above December 2008 (CBL 2009), so the link factor is 1.042 × Dec 2008 ÷ Dec 2009 = 1.367. Dividing
  January and February 2009 by it gives a 2009 mean of 96.668 (2010 = 100). 2008 is 96.668 ÷ 1.073 = 90.09. The yearly averages alone imply 1.368.
- **Romania.** The twelve monthly price levels of 1991 in WB RO 94 average 274.4 (December 1989 = 100). Over 105.1 that is 2.611, the EBRD's 161.1%.
  The "127.9%" the WEO and Clio Infra give for 1990 can't be squared with December 1990 at 137.7 in the same table.
- **Croatia.** The twelve-month means are written out in `proposed.patch`. 1986 is unchanged but its source changes. 1985 has no months and
  stays rounded: the change to 1986 reads 50% and was probably about 91%.

### The cases R-022 named

| Case               | Months held | Result                                                                                                                                        |
| ------------------ | ----------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Costa Rica 1973–74 | 2 and 5     | Harmless. The app's changes for 1973–75 (15.2, 30.1, 17.4) are those of the central bank's "Period Average": 121.4, 139.9, 182.0, 213.6       |
| Dominica 1964      | 5           | Harmless: prices flat, and Dominica's prices are not in the app                                                                               |
| Burma 2003         | 11          | Harmless: the missing month changes the mean by 0.02%                                                                                         |
| Rwanda 1995        | 9           | **Fault**, about 5% too high; 1994, from Clio Infra, is about 17% too high                                                                    |
| Rwanda 1997        | 10          | Harmless: 0.6%                                                                                                                                |
| Saudi Arabia 1980  | 11          | Harmless                                                                                                                                      |
| Chad 1983–86       | 9, 11, 11, 11 | Harmless: at most 1.2%, and Chad's prices are not in the app                                                                                |

### The yearly screen

8,459 economy-years have both a World Bank value and IMF months. 85 have fewer than twelve months. 837 others differ by more than 0.1%, nearly
all by a constant amount, which changes no conversion. [annual-screen.csv](data/annual-screen.csv) lists them all with a verdict. Twelve economies have no IMF
months and can be checked against the WEO only: Australia, Belize, Bhutan, the Cayman Islands, Kosovo, Micronesia, New Zealand, Palau,
Palestine, Papua New Guinea, Tuvalu and Vanuatu.

### Breaks inside the IMF's months

[monthly-jumps.csv](data/monthly-jumps.csv) lists 471 jumps. Most are real shocks or seasonal noise (Sudan, the Maldives, Guinea-Bissau). The changes of base are:

| Economy    | Month                  | Jump           | In the app                                                          |
| ---------- | ---------------------- | -------------- | ------------------------------------------------------------------- |
| DR Congo   | 2010-01                | −23.6%         | Yearly figures                                                      |
| Lesotho    | 2009-03                | −26.2%         | Yearly figures                                                      |
| Djibouti   | 2013-01                | −15.2%         | Yearly figures                                                      |
| Mongolia   | 1995-01                | −33.9%         | Yearly figures; R-022 has the fix                                   |
| Guinea     | 2007-01                | one wrong month | None: already in `CPI_MONTH_FIXES`                                 |
| Burma      | 1973-01                | −25.0%         | None: the yearly figures do not copy it                             |
| Seychelles | 1985-09 to 1991-04     | +18.7%, −16.7% | None: the yearly figures do not copy it                             |
| Libya      | 1978-01 to 1979-04     | +21.5%, −19.6% | Yearly figures for 1978–79 copy it. **Unsettled**: no second source |

### Afghanistan

The app's prices start in 2004. The IMF's yearly and monthly files also start there, and the WEO in 2002. The exchange-rate
fault covered 1955–94, so it has no counterpart. A constant factor would not change an index's conversions in any case. 2004 has ten months;
its change to 2005 is 12.7% against the WEO's 10.6%, about 2% and minor.

### The WEO loader

Confirmed. `imfWeoCpi()` in `scripts/data/sources/index.ts` keeps rows where `Number(r.TIME_PERIOD) <= Number(r.LATEST_ACTUAL_ANNUAL_DATA)`.
`Number('FY2025/26')` is not a number, so every row is dropped.

| Last actual year | Economies                                                                                  |
| ---------------- | ------------------------------------------------------------------------------------------ |
| FY2025/26        | Afghanistan, Bangladesh, Bhutan, Egypt, India, Iran, Nepal, Pakistan, Samoa                |
| FY2024/25        | Ethiopia, Haiti, Tonga; Micronesia and the Marshall Islands (not in the app)               |
| FY2023/24        | Burma; Nauru (not in the app)                                                              |

I built a copy with the second half of the label read as the last year. It added Burma 2020–24, Bangladesh 1980–85, Afghanistan 2002–03 and 2025, and
2026 for Bangladesh, Bhutan, India, Nepal and Samoa. The 2026 figures are wrong to show: for India and Bhutan the label means 2025, and for the
others the fiscal year ends in mid-2026. The notes in the dataset say which: "FY(t-1/t) = CY(t)" or "FY(t/t+1) = CY(t)".

## Comparison with the app

[proposed-values.csv](data/proposed-values.csv) has every year: 41 replaced and 351 moved by a constant factor. The factors are:

| Economy  | Years changed         | Factor on earlier years | Effect on amounts of those years in today's money |
| -------- | --------------------- | ----------------------- | ------------------------------------------------- |
| Romania  | 1921–1990 (42 years)  | 2.746                   | −63.6%                                            |
| DR Congo | 1963–2009             | 0.610                   | +63.8%                                            |
| Iraq     | 1948–2006             | 0.687                   | +45.5%                                            |
| Lesotho  | 1973–2009             | 0.731                   | +36.8%                                            |
| Kenya    | 1947–2008             | 1.231                   | −18.8%                                            |
| Djibouti | 1979–2012             | 0.861                   | +16.1%                                            |
| Ghana    | 1948–2004             | 1.141                   | −12.4%                                            |
| Maldives | 1980–2005             | 0.951                   | +5.1%                                             |
| Georgia  | 1994–2002             | 0.962                   | +3.9%                                             |
| Others   | Belize 1998–2005, Nigeria 1984–87, Croatia 1986–92, Rwanda 1994–95, Albania 2002 | none | up to +17.7% (Belize 2004) |

Iraq's years before 1990 are a separate run, so their factor changes nothing.

## Quantitative impact

I built a scratch copy twice. Unpatched, it gave the committed `history.json` exactly. Patched, 392 economy-years changed in 14 economies; no year was
gained or lost, and no exchange rate changed. Samples from [conversion-effects.csv](data/conversion-effects.csv), through prices to 2025:

| Conversion             | App now     | Proposed    | Change |
| ---------------------- | ----------- | ----------- | ------ |
| 100 lei of 1989        | 185.13 (B)  | 67.42 (B)   | −63.6% |
| 100 Congolese francs of 2005 | 843.65 (B) | 1,382.17 (B) | +63.8% |
| 1,000 Iraqi dinars of 2000 | 7,873.78 (A) | 11,454.90 (B) | +45.5% |
| 100 maloti of 2008     | 179.34 (A)  | 245.34 (B)  | +36.8% |
| 100 Kenya shillings of 2005 | 482.34 (A) | 391.71 (B) | −18.8% |
| 100 Belize dollars of 2004 | 126.83 (A) | 149.28 (B) | +17.7% |
| 1,000 Rwanda francs of 1994 | 9,828.12 (B) | 11,455.0 (C) | +16.6% |
| 100 naira of 1985      | 104,670 (A) | 89,962.5 (B) | −14.1% |

Risk: for DR Congo, Iraq, Georgia and Rwanda the replacement figure is still the IMF's. It is a different IMF series from the faulty one, and the World
Bank table for DR Congo credits "Congolese authorities; and IMF staff estimates".

## Cross-checks done

- The unpatched scratch build matches the committed file byte for byte.
- On the patched copy `data:validate` passes, as do all 1,198 tests, including the new golden block, and ESLint on the four changed files. `validate.test.ts` timed out once at its 5-second limit
  while other jobs ran, and passed alone.
- Lesotho's link factor agrees two ways: 1.367 from December, 1.368 from the yearly averages.
- Romania 1990: 105.1 in print. If prices stayed at their December 1989 level until October, the table's November (123.4) and December (137.7) also give a mean of 105.1 (derived).
- Nigeria 1976–78: the World Bank and the IMF's months disagree by up to 5%; CBN 2002 supports the World Bank.
- Moldova 1993–94: the official monthly rates multiply to ×28.06 and ×2.046, the IMF's months exactly. The app is right and the WEO uses another method.
- Suriname 1991–2000 and Sudan 1990 and 1996: the WEO is the odd one out.
- DR Congo 2012: the app's +9.7% follows from prices rising 16.2% through 2011. The WEO's 0.9 repeats its 2013 figure.

## Problems found in sources

- The IMF's yearly CPI file disagrees with the mean of its own monthly file in the cases above.
- Nigeria's table starts a new index in 1988 (181.2), so 1987–88 reads +56% there, against +34.6% in the IMF's months. The patch uses the table to 1987 only.
- Ghana 2009–12: the World Bank is higher than the WEO (19.2 against 13.1 for 2009). This may be a later official revision. I did not confirm it, so it is unsettled.
- Croatia 1994: +107.3% in the app, +97.5% in WB HR 97 and the WEO. The latter is retail prices. Left as it is.
- The World Bank has revised Brunei, Equatorial Guinea and Luxembourg since the cached file. A refresh picks these up.

## Unverified leads

- Romania's statistics office gives 105.1 for 1990 and 270.2 for 1991, and Ghana's 12.5, 24.9, 33.6 and 14.9 for 1999–2002. Seen in search results only.
- Croatia 1986: +91.2% in the World Bank's cross-country inflation database. Its origin was not traced.

## Gaps

Unsettled, and left unchanged in the app:

- **The WEO differs and no third source was found:** Haiti 1993–97, Ethiopia 1996–97, Sierra Leone 2007, Liberia 2004–05, Comoros 2013–14, DR Congo 1986–88 and 1996–97.
- **Perhaps a later revision in the WEO:** Ghana 2009–12.
- **No second source:** Libya 1978–79, Bolivia 1967, Paraguay 1961–64, Macau 1998, Kuwait 1990–91, Serbia 1994–95, Syria 1975–76 and 1988–90, Iran 1986–90.
- **An index that starts in mid-year**, so its first year covers the later months only: Bahrain 1975, Botswana 1975, Panama 1974, the Bahamas 1972, Mauritania 1985.
  The first year is too high by about a quarter of a year's inflation, 1 to 5% (an estimate).
- 82 rows of [weo-screen.csv](data/weo-screen.csv) are marked "not examined".

## Searched without result

- Statistics offices: Romania (certificate chain can't be verified), Kenya (certificate expired), Ghana (404, and a web page in place of the bulletin), Iraq (404). No check was bypassed.
- Lesotho's central bank reports for 2010 and 2011 (404). IMF country reports: 403, not retried.
- World Bank document search: nothing usable for Comoros, Haiti 1993, Sierra Leone 2007 (a 2010 review has only a 2003–07 average) or Georgia 2003.
