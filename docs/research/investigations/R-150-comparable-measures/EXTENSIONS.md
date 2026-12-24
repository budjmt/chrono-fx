# Longer series and East Asian rice

Research follow-up to [the first consolidation](CONSOLIDATION.md), 2026-12-22.
Land, rent and household PPP remain on hold. These are research candidates. No production edits.

## Current selection

The [gap review](GAPS.md) supersedes the earlier selections and counts below where they
differ. See the [current coverage table](DECISIONS.md#time-coverage) and [combined
file](data/timeline.csv). Retain the evidence and alternative market series below.

## New source checks

All the workbooks below are available from the [Global Price and Income History Group catalogue](https://gpih.ucdavis.edu/Datafilelist.htm).
Use the linked workbook titles, tabs and cell locators below. Paths and editions are pinned in
[the input list](data/extended-inputs.sha256). Reuse rights for these academic compilations
remain unclear. Keep these extracts in research until reviewed. The numeric cells are
machine-readable. The script reads cached values and checks the formula and style records.
The original DANS source, dates and terms are in [the earlier study](CONSOLIDATION.md#historical-food-prices).

### China

[Reconciliation](data/china-decades.csv). The catalogue workbook “China, rice prices 961-1910”,
Peng rice series, A24 “Decadal average rice prices”, B27–29 “Grams of silver per hectoliter”,
A30:B114. No conversion of the native series to annual prices. The first period “961-70” has
12.39 g per hL. The final “1901-10” has 145.28. Prices are missing in 1261–1360 and for
1411–1420 (B65 “*”). For each reported start year derive the end as start + 9, retaining the
printed label including truncated century endings. Do not assume the whole series is Shanghai
on the strength of a catalogue market field.

**Cross-check, derived.** Select the DANS “Rice”, “Peng”, “Shanghai” records and compare
each price in order with the next numeric workbook cell. All 84 agree exactly. For the first
30 the catalogue year is the decade start plus four. For all 54 after the gap it is the
decade start plus four minus 100. DANS record 99349, 11.12 in “1265”, matches A60:B60,
“1361-70”, 11.12. Record 99428 gives “1805” for the final price. Prefer workbook periods,
pending verification against the original study. This is one compilation reproduced twice.

### Japan

[Japanese Wages workbook](https://gpih.ucdavis.edu/files/Japanese%20Wages.xlsx), Japan A11:D349,
[339 candidate years](data/japan-rice.csv). The first tab A7 gives “silver monme up to 1867,
then yen”, A9 says “Prices are retail prices”, and D9 identifies yellow as imputed.
Japan D6:D8 gives “kilo of” and “rice”. D15 and D17 use style 66 with yellow fill FFFFFF00,
so 1604 and 1606 are imputed. D11:D349 otherwise use style 65. The first tab C23:C27
describes the changing sources, including Osaka and later imperial statistics.
Japan B3 also says “Prices in grams of silver”. That heading conflicts with A7.
The [candidate currency column](data/japan-rice.csv) follows A7 for testing only. The
[catalogue](../../../../static/data/core/catalog.json) starts X-JPM in 1601 and JPY in 1871.
Keep 1600 and 1868–1870 outside those mappings.

### London bread

[London and Southern England workbook](https://gpih.ucdavis.edu/files/Allen_London_South_Eng_1259-1914.xlsx),
Prices sheet, [values and rows](data/london-bread.csv). BF6 “Pence/4 lbs”, BF8 “London”,
BF9 “Bread”. BF297:BF666 contains 370 annual levels in 1545–1914, starting at 1.8d.
Divide by 4 × 0.45359237, then by 240 for GBP/kg. BF contains the compiled price series,
without an assurance that each year is an independent market quote. The source's BS297
formula multiplies the price per pound by BP297 and divides by 0.453592. That is a mass
calculation despite the confusing BS6 litre heading. The implied prices agree to one part
per million wherever BP and BS are present.

For 1264–1544 use the separate “Bread (predicted)” column CO16:CO296 only as an estimate.
The workbook's first formula is `0.063495+(0.016949+0.014096)*Wages!P14+1.22592*BR16`.
It uses a craftsman's wage and wheat price. CQ takes CO before the loaf series and BS at
the switch. **Derived** old pence/kg = CO / BP, using the workbook's silver per penny.
E for the model, D for the compiled loaf series. A comparison against wheat or wages before
1545 shares inputs. Treating it as independent evidence would double count them.

### US electricity

[Truth in Lighting Prices and the Growth in Real Incomes, p. 19, §4.2.2](https://cowles.yale.edu/sites/default/files/2022-08/d1078.pdf#page=21),
page image checked. The 1883 lighting rate works out to “approximately 24 cents per kilowatthour”.
This is a reconstruction of an early lamp tariff, far from a national average. Use the
single reported estimate with attribution, pending rights review. The [early prices](data/early-power.csv)
bridge it to the [US residential table](CONSOLIDATION.md#united-states-historical-tables).
For missing years only, **derived** cents per kWh = left × (right / left)^((year − first) /
(last − first)). No extrapolation. Keep source years at their original values. Store both
bounds and mark all 32 interpolations. Use E before 1902 and D for later interpolations.
The national series begins in 1902 and becomes annual in 1920.

### 2025 checks

The [US BLS monthly records](../R-149-rice-bread/data/monthly.csv) have no October price
in any of the three series. [BLS shutdown FAQ, question 10](https://www.bls.gov/cpi/additional-resources/2025-federal-government-shutdown-impact-cpi-faq.htm)
explains its annual index practice using “11 index values published”. These records are
price levels. [Available-month estimates](data/bls-2025.csv) are ChronoFX calculations,
not official BLS annual prices. Divide the sums in thousandths of USD by 11,000 then
convert pounds to kg for food. Keep the full-year checks in R-149 intact.
[US EIA, prices by type of customer](https://www.eia.gov/energyexplained/electricity/prices-and-factors-affecting-prices.php)
gives 2025 “residential 17.30¢per kWh”. [Electric Power Monthly, Table 5.3](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_03)
showed 17.23 for 2025 in a different edition. Retain the discrepancy and the source vintage.

### English carpenters

[44 period prices](data/english-carpenters.csv). *A History of Agriculture and Prices
in England*, public-domain scans per [R-034](../R-034-english-day-wages/REPORT.md).
Read all three page images. Use the averages, excluding the highest rates.
[Vol. I p. 322, Table IV](https://archive.org/download/historyofagricul01rogeuoft/historyofagricul01rogeuoft.pdf#page=344)
“Carpenter”, 1263–1270 “3⅛” pence per day through 1391–1400.
[Vol. IV p. 524, Table II](https://archive.org/download/historyofagricul04rogeuoft/historyofagricul04rogeuoft.pdf#page=550)
“Carp. average”, 1401–1410 “5½” to 1571–1582 “11½”.
[Vol. V p. 672](https://archive.org/download/historyofagricul05rogeuoft/historyofagricul05rogeuoft.pdf#page=698)
“Carpenter, average”, weekly shillings and pence, 1583–1592 “5 11½” to 1693–1702 “12 8”.
**Derived** daily pence = (12 × shillings + pence) / 6 following the project's six-day
convention for this table. Use D, preserve each span. Pay in kind and hours are uncertain.

## What the rice series represents

The original selection favoured prices already expressed per unit of mass. That put historical
English import prices ahead of better evidence about rice economies. Give East Asian series
priority wherever a dated quantity can be supported. Keep Bengal, California and the longer
English sequence in [the original price file](data/benchmarks.csv) for local comparisons.

The question here is the market cost of rice. For rice as payment, keep the
[grant, assessment, delivery and commutation distinctions in R-143](../R-143-agricultural-accounts/REPORT.md).
In particular, a domain assessed at a given koku yield cannot be converted into a retainer's
income without the entitlement and settlement terms. A general rice quote also cannot establish
the value of a warehouse receipt.

- **China.** Select 53 decadal observations ending by 1600. Keep the full 84 for local
  comparisons. For the E approximation only, assume raw white rice. [FAO/INFOODS Density
  Database v2, PDF p. 17](https://www.fao.org/fileadmin/templates/food_composition/documents/density_DB_v2_0_01.pdf#page=17),
  page image, “Rice, white, raw” 0.82 g/ml and “Rice, rough” 0.58. **Derived** one hL gives
  82 kg under the white-rice convention. Divide grams per hL by 82 and then by the
  [31.1034768 grams per troy ounce](../../../../scripts/data/sources/bullion.ts#L63) for XAG/kg.
  If the quoted grain were rough, the implied price per kg would be 82/58 − 1 = 41.38% higher.
  This is a sensitivity check. The historical grade is unresolved. Offer the original volume
  and skip mass conversions when estimates are disabled. Check FAO reuse before distribution.
- **Japan.** The [market workbook](https://gpih.ucdavis.edu/files/Japan_rice_P_1620-1867.xls),
  “koku of rice”, B6:B8 “Price in Monme (silver currency)”, “Market”, “Osaka”, B90:B256.
  The [1885–1926 workbook](https://gpih.ucdavis.edu/files/Japan_1885-1926.xls), first sheet
  B13, uses “150 kilograms per koku”. [All 167 checks](data/osaka-check.csv) reproduce the
  Osaka quote by multiplying the Japan column D level by 150 to within 0.000051 monme.
  These compilations share inputs. Use the actual monme per koku divided by 150 for this
  particular series, D. In 1818 one koku cost 52.4 monme. At Bangkok's 2025 price the same
  estimated 150 kg costs **derived** 150 × 2447/6000 = US$61.175 before rounding. The
  glutinous grade in [R-143](../R-143-agricultural-accounts/data/osaka.csv) costs 75.2 monme
  in 1818. Different grade and pricing conventions preclude substituting that quote.
  Elsewhere use the first tab's currency note provisionally. Resolve the conflicting heading
  against the earliest original series and post-1871 statistics before shipping.
- **Korea.** [Prices and wages workbook](https://gpih.ucdavis.edu/files/Korea_prices_wages_1696-1910.xls),
  Price summary 1713–1910, A4:A5 “Year” and “(Lunar)”, C4:C5 “Polished Rice” and “g Ag per kg”.
  [195 nonblank observations](data/korea-rice.csv) from C23:C220. The first is 0.79 and the
  last 2.117. Missing 1729, 1737, 1818. Select lunar years 1868–1870 at the Japanese currency
  transition. Divide by the same grams per ounce. Show the lunar year explicitly and block
  a month or day lookup. The market detail tab includes paddy quotes. Review the compilation's
  adjustment for milling before release.
- **Tokyo.** [Municipal history, p. 607, PDF p. 24](https://www.city.soo.kagoshima.jp/kurashi/syougaigakusyu/matinobunnkazai/files/daiyonpen41.3.pdf#page=24),
  “東京における白米10kgの小売価格”, white rice retail per 10 kg.
  [Shōwakan library bulletin 289, p. 1](https://www.showakan.go.jp/main/wp-content/uploads/2025/06/%E3%81%B6%E3%82%89%E3%82%8A%E3%82%89%E3%81%84%E3%81%B6%E3%82%89%E3%82%8A%E3%81%83-No.289.pdf#page=1),
  “精米10kg：3円57銭1厘” gives the 1944 ration price. Both page images checked. The latter
  confirms November 1939 at 3.25 yen and December 1945 at 6 yen. [Transcription](data/tokyo.csv).
  **Derived** Gregorian year = Shōwa year + 1925, price per kg = quote / 10. Use November
  for 1946 and 1947 as the later quoted date in each year. Preserve the earlier observations.
  These are individual prices. A ration price requires entitlement. Do not interpolate across
  controls, postwar disruption or the remaining gaps. Rights review needed for both compilations.

## Full-year endpoints

1. **Electricity.** Keep [S116 and EIA 8.10](CONSOLIDATION.md#united-states-historical-tables)
   as before. Replace preliminary 2010 and the change to urban BLS prices with the residential
   column in [EIA Monthly Energy Review, December 2021, p. 165, Table 9.8](https://tradingwithdavid.b-cdn.net/wp-content/Commodity/Monthly-Energy-Review-December-2021.pdf#page=175),
   page image checked. 2010–2014 in cents per kWh “11.54”, “11.72”, “11.88”, “12.13”, “12.52”.
   [EIA Electric Power Annual Table 2.4](https://www.eia.gov/electricity/annual/html/epa_02_04.html),
   first block, “Residential”, gives 2015–2025 from “12.65” to “17.23”. The overlapping
   2015–2020 annual values agree. Prefer this table over the general overview above.
   Divide cents by 100. Credit US EIA. An 1883 US$0.24 lighting equivalent reprices to
   **derived** US$0.1723 in 2025 per kWh. The amount of light from one kWh has changed.
2. **Bread.** Keep England, Sydney and US cities, then [the UK series](CONSOLIDATION.md#modern-sources)
   until 2016. [Statistics Canada 18-10-0245-01](https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1810024501),
   [CSV](https://www150.statcan.gc.ca/n1/tbl/csv/18100245-eng.zip), Canada v1353834326,
   “White bread, 675 grams”, note 4 “Standardized size”. Available 2017-01 to 2026-10.
   [Annual sums](data/canada-bread.csv) require twelve months. In 2025 **derived** 4,185 cents
   / 1,200 / 0.675 = CAD 31/6 per kg. An originally four-pound loaf now costs CAD 9.37 by
   weight. Keep US bread local. This avoids relying on incomplete 2025 data.
3. **Carpenters.** [Statistics Canada 18-10-0139-01](https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1810013901),
   [CSV](https://www150.statcan.gc.ca/n1/tbl/csv/18100139-eng.zip), Toronto v1014032047,
   “Carpenter”, “Basic construction union wage rates”. Metadata note 1 “straight time hourly
   compensation”. [Annual sums](data/toronto.csv). Use twelve months in 1971–2025. Data end
   2026-06. All 573 overlapping values match [archived v39641](https://www150.statcan.gc.ca/n1/tbl/csv/18100046-eng.zip).
   **Derived** 62,216 cents / 1,200 × 8 = CAD 414.77 per modelled day in 2025. This is basic
   union pay. Keep employee medians separate.
4. **Rice.** Retain the [World Bank 1960–2025 series](CONSOLIDATION.md#modern-sources).
   The 2025 complete monthly mean is **derived** US$407.833333… per tonne. The official
   monthly workbook only includes January–November for 2026.

Source for both Canadian series is Statistics Canada. Adapted from Tables 18-10-0245-01
and 18-10-0139-01 on 2026-12-22 under the [Statistics Canada Open Licence](https://www.statcan.gc.ca/en/reference/licence).
Calculations by ChronoFX. This does not constitute an endorsement by Statistics Canada.

## Other carpenter evidence

[Early cases](data/early-carpenters.csv) have three different meanings.

- Athens, [R-052 evidence](../R-052-athenian-prices-and-wages/data/athenian-price-wage-anchors.csv),
  [IG I³ 475 lines 253–256](https://telota.bbaw.de/ig/digitale-edition/inschrift/IG%20I%C2%B3%20475),
  CC BY 4.0 per that review. The three payments total 6 + 3 + 5 = 14 drachmas for 14 days.
  **Derived** one X-XAR per day, C. Count the 409/408 BCE account as a single period.
- Roman Empire, 301 CE, [Edict on Maximum Prices, p. 17](../../../../scripts/data/sources/ancient.ts#L3064),
  VII.1 row 3a, “Carpenter, with maintenance”, “For a day”, “50”. Image checked against
  the source in the registry. Use X-XRD as the existing method does for row 1a. This is a
  ceiling, including an obligation to provide keep. Only show it on explicit selection.
- Egypt, 709 CE, [Prices and Wages in the Byzantine World, Table 18](../../m5/byzantine-gold.md),
  p. 865, image checked, “carpenter”, “Egypt”, “16 nomismata” annual.
  **Derived** 16 / [250 working days](../../../../scripts/data/sources/ancient.ts#L8375)
  = 0.064 nominal units per day as a scenario. The local account unit needs independent
  confirmation before mapping to a solidus. Retain the annual record. For these two modern
  editions cite the facts only, with quotation rights subject to review.
- Earlier lead withheld. [Law §274, translation](https://ehammurabi.org/law/274) reads
  “or a carpenter ... four (?)”. The broken text lacks a secure amount. The general wage
  timeline includes much earlier occupations. Do not infer a carpenter premium from those.

[Lisbon daily wages](data/lisbon.csv) come from [PWR Portugal, old data files](https://pwr-portugal.iseg.ulisboa.pt/?page_id=99),
[skilled workers](https://pwr-portugal.iseg.ulisboa.pt/wp-content/uploads/2026/04/Skilled-workers-carpinters-masons-painters-pavers-sawyers-stone-masons-unskilled-workers-labourers-farm-workers.xlsx),
Daily wages Lisbon, B4 “Carpenters Lisbon (rs/day)”, A and B. 237 numeric observations within
1509–1910. Use X-PTR, Portuguese réis per day. Selected segment has 181 prices, including
1705 “200” and 1910 “783.3”. For 1703–1704 the surrounding Lisbon prices are 1701 “240”
and 1705 “200”. Complete published run from 1771. Terms for bulk reuse need confirmation.

[Chicago](data/chicago.csv) uses union scales per hour from US BLS bulletins in FRASER.
All the linked page images were read. Take the Chicago carpenter row or column and the ordinary
hourly rate. Omit specialist classifications, overtime and supplements. Early tables sometimes
put the later year first. The extract records successive prices **in chronological order**.
Divide cents by 100 where indicated. Multiply hourly quotes by eight for a modelled day,
as in [the existing method](CONSOLIDATION.md#what-changes-in-a-conversion). Credit BLS,
[public domain terms](https://www.bls.gov/opub/copyright-information.htm). The 1962 bulletin
download was incomplete. The two adjacent editions supply the needed years.

| Years | BLS bulletin and PDF page | First and last quotes in printed units |
| --- | --- | --- |
| 1907–1930 | [No. 540, PDF p. 39](https://fraser.stlouisfed.org/files/docs/publications/bls/bls_0540_1931.pdf#page=39) | 56.3 to 162.5 cents |
| 1932–1933 | [No. 600, PDF p. 49](https://fraser.stlouisfed.org/files/docs/publications/bls/bls_0600_1934.pdf#page=49) | 131.3 to 131.3 cents |
| 1935–1936 | [No. 626, PDF p. 33](https://fraser.stlouisfed.org/files/docs/publications/bls/bls_0626_1937.pdf#page=33) | 1.313 to 1.500 USD |
| 1937 | [No. 657, PDF p. 53](https://fraser.stlouisfed.org/files/docs/publications/bls/bls_0657_1938.pdf#page=53) | 1.500 USD |
| 1938–1939 | [No. 674, PDF p. 65](https://fraser.stlouisfed.org/files/docs/publications/bls/bls_0674_1940.pdf#page=65) | 1.625 to 1.625 USD |
| 1940–1941 | [No. 680, PDF p. 61](https://fraser.stlouisfed.org/files/docs/publications/bls/bls_0680_1942.pdf#page=61) | 1.625 to 1.625 USD |
| 1942–1943 | [No. 767, PDF p. 37](https://fraser.stlouisfed.org/files/docs/publications/bls/bls_0767_1944.pdf#page=37) | 1.700 to 1.700 USD |
| 1944 | [No. 815, PDF p. 34](https://fraser.stlouisfed.org/files/docs/publications/bls/bls_0815_1945.pdf#page=34) | 1.700 USD |
| 1945–1950 | [No. 1016, PDF p. 102](https://fraser.stlouisfed.org/files/docs/publications/bls/bls_1016_1950.pdf#page=102) | 1.775 to 2.550 USD |
| 1951–1952 | [No. 1124, PDF p. 26](https://fraser.stlouisfed.org/files/docs/publications/bls/bls_1124_1953.pdf#page=26) | 2.700 to 2.950 USD |
| 1953–1954 | [No. 1175, PDF p. 27](https://fraser.stlouisfed.org/files/docs/publications/bls/bls_1175_1955.pdf#page=27) | 3.050 to 3.050 USD |
| 1955–1956 | [No. 1205, PDF p. 30](https://fraser.stlouisfed.org/files/docs/publications/bls/bls_1205_1957.pdf#page=30) | 3.200 to 3.350 USD |
| 1957–1958 | [No. 1245, PDF p. 28](https://fraser.stlouisfed.org/files/docs/publications/bls/bls_1245_1959.pdf#page=28) | 3.450 to 3.650 USD |
| 1959–1960 | [No. 1290, PDF p. 28](https://fraser.stlouisfed.org/files/docs/publications/bls/bls_1290_1961.pdf#page=28) | 3.750 to 3.910 USD |
| 1961 | [No. 1316, PDF p. 26](https://fraser.stlouisfed.org/files/docs/publications/bls/bls_1316_1962.pdf#page=26) | 4.080 USD |
| 1962–1963 | [No. 1397, PDF p. 25](https://fraser.stlouisfed.org/files/docs/publications/bls/bls_1397_1964.pdf#page=25) | 4.230 to 4.430 USD |
| 1964 | [No. 1432, PDF p. 28](https://fraser.stlouisfed.org/files/docs/publications/bls/bls_1432_1965.pdf#page=28) | 4.600 USD |
| 1965–1966 | [No. 1547, PDF p. 28](https://fraser.stlouisfed.org/files/docs/publications/bls/bls_1547_1967.pdf#page=28) | 4.850 to 5.200 USD |
| 1967–1968 | [No. 1621, PDF p. 28](https://fraser.stlouisfed.org/files/docs/publications/bls/bls_1621_1969.pdf#page=28) | 5.450 to 5.750 USD |
| 1969 | [No. 1668, PDF p. 29](https://fraser.stlouisfed.org/files/docs/publications/bls/bls_1668_1970.pdf#page=29) | 6.050 USD |
| 1970 | [No. 1709, PDF p. 29](https://fraser.stlouisfed.org/files/docs/publications/bls/bls_1709_1971.pdf#page=29) | 6.650 USD |

The 1910, 1920 and 1930 Chicago rates of 0.60, 1.25 and 1.625 USD/hour agree with
Table C–12 in the 1950 handbook, p. 90. Interpolate 1931 and 1934 only, using 1930 and
1932, then 1933 and 1935. The latter two both report 1.313. Use the same within-market
geometric calculation as electricity, tier E, with no more than six missing years in Lisbon.
Do not interpolate across markets. The [US 1860–1880 daily wages](data/carpenters-d730.csv)
remain an alternative to Lisbon.

[US employee alternative](data/employee-medians.csv). The BLS national Carpenters table
47-2031, “Hourly Wage”, median, gives [May 2016](https://www.bls.gov/oes/2016/may/oes472031.htm)
“20.96”, [2017](https://www.bls.gov/oes/2017/may/oes472031.htm) “21.71”,
[2018](https://www.bls.gov/oes/2018/may/oes472031.htm) “22.40”,
[2019](https://www.bls.gov/oes/2019/may/oes472031.htm) “23.24” and
[2020](https://www.bls.gov/oes/2020/may/oes472031.htm) “23.81”. Direct download returned
403. Read the indexed official tables. Earlier occupation pages were unavailable in this
pass. Flag the [2021 methodology change and 2021–2025 sources](CONSOLIDATION.md#modern-sources).
Prefer Toronto for the reference because it supplies twelve months and preserves a union
basis after Chicago. Keep the change in jurisdiction and working conditions visible.

## Integration and checks

Apply the [original integration sequence](CONSOLIDATION.md#implementation-handoff) with
[timeline.csv](data/timeline.csv) in place of the original annual selection for the four
active measures. Add inclusive start and end, period text, dated observation, market, basis
and tier to the proposed type. Require one eligible interval per endpoint. Give estimated
inputs an explicit label and an exclusion option. With estimates off, reject models, tariff
reconstructions, imputed prices and assumed Chinese mass. Always disclose the koku and
workday conventions. Flag restricted ration prices, survey and currency changes, intervening
gaps and changes of geography in both directions. Preserve the original local series.
The original default conversion remains unchanged.

From the project root the offline check uses only the research extracts and pinned history.
For source replication, obtain the editions listed in [the digest list](data/extended-inputs.sha256)
and the original study's inputs. Use the existing xlrd 2.0.2 wheel in the ignored cache.
The four workbook aliases cn, jr, jt and kr denote the China, Japanese koku, Japan 1885–1926
and Korea files in the GPIH catalogue. The `jp` and `uk` workbooks are the longer series.
The manually transcribed tables are already in the data folder.

```sh
d=docs/research/investigations/R-150-comparable-measures/data
python3 -I "$d/review.py"
sha256sum -c "$d/extended-inputs.sha256"
python3 -I "$d/extend.py"
python3 -I "$d/timeline.py" --write
python3 -I "$d/timeline.py"
```

The [timeline checks](data/timeline.py) verify intervals, gaps, 2025 endpoints, reversals
to 2025 and across adjacent years, rejection of excluded estimates and four worked quantities.
The source rebuild reproduced the extracts. Production FX routes, rights clearance and the
historical unit questions above remain for integration review.
