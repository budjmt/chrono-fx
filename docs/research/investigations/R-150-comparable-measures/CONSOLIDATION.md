# One historical series per purchasing-power measure

Research proposal · 2026-12-22 · [R-150 baseline](TASK.md) · [Annual observations](data/benchmarks.csv) · [Offline checks](data/join.py)

**Superseded selection.** The [updated timelines](EXTENSIONS.md) replace the original
bread, rice, electricity and skilled labour choices below. Keep these first results for
comparison and source checks. Land and rent are on hold. The hold
on PPP was lifted on 2026-12-24 (R-063).

Let someone choose **Bread** once. For each date ChronoFX selects the documented market for that
year, shows how much bread the original sum bought and prices that same weight at the other end.
Give each of the six measures one such timeline. Preserve the option to restrict both ends to a
particular series. Keep the existing default conversion unchanged.

## Annual coverage by type and region

The 796 reference observations below are **derived** from 1,001 candidate observations.
The remaining 205 retain overlapping sources for local comparisons and checks. The year is a
lookup key. Modern carpenter pay is a May observation. Other annual levels use a published
annual value or all twelve monthly observations. All spans are inclusive.

| Measure | Proposed reference markets in date order | Years with a value | What stays constant |
| --- | --- | ---: | --- |
| Bread | England 1818–1869 → Sydney, Australia 1870–1912 → US cities 1913–1970 → UK 1971–2024 | 207 | 1 kg of bread. Annual throughout 1818–2024. Loaf type varies. |
| Rice | England 1265–1667 intermittently, then 1670–1869 → San Francisco, US 1870–1900 → Calcutta, India 1901–1914 → Bangkok, Thailand 1960–2025 | 429 | 1 kg of rice. Annual 1670–1914 and 1960–2025. No 1915–1959. Grade and stage of sale vary. |
| Electricity | US residential 1902, 1907, 1912, 1917 and 1920–1970 → US residential, EIA 1971–2009 → US city average, BLS 2010–2024 | 109 | 1 kWh at the average price. Annual throughout 1920–2024. |
| Skilled labour | US manufacturing carpenters 1860–1880 → US carpenter employees each May 2021–2025 | 26 | One day’s pay. A recorded day historically and eight hours at the modern median. No 1881–2020. |
| Land | Spain 2011–2024 | 14 | Purchase price of 1 ha of arable land at the national average. |
| Rent | England 2015–2025 | 11 | One month of private one-bedroom rent at that year's average. The [monthly series](data/levels.csv) continues to 2026-11. |

The first 118 English rice years are observations within 1265–1667. Use the exact
[year list](data/benchmarks.csv) filtered to `rice` and `reference`. Keep missing years blank.
A quoted price can support a comparison in its own currency even if no exchange route exists for
a different input currency. These counts describe the research data. They do not promise every FX pair.

## What changes in a conversion

The precedents are [wheat by era](../../../../scripts/data/sources/ancient.ts#L2840),
[an eight-hour day](../../../../scripts/data/sources/ancient.ts#L3084) and the
[quantity held between dates](../../../../src/lib/domain/convert.ts#L374).
This proposal supersedes the local-only starting point in [R-149](../R-149-rice-bread/HANDOFF.md)
and [R-150](HANDOFF.md) for the six named measures.

1. Select a single reference record by measure and year before looking at either currency.
   In local mode require the exact requested series at both ends. A user in the US choosing
   the reference rice price in 2024 sees Bangkok. A user selecting US retail rice gets US prices.
2. Convert into the first quote currency at the starting date. Divide by the price per unit.
   Carry that quantity unchanged, multiply by the second price and convert from its currency at
   the ending date. Skip identical currency legs. Keep exact ratios until display.
3. Show both places, source periods, definitions and the unit. When the market, survey or pay
   basis changes, label the comparison as approximate and show the change. Limit the comparison
   to tier C within a modern definition and D across these breaks, historical proxies or gaps.
   Take the weakest tier including the FX legs. Source quality alone cannot raise the result.
4. Require two observed endpoints. Permit a gap between them with a warning, in either direction.
   Draw a break at each gap or change of market. Suppress year-on-year growth across breaks.
   Never fill a missing endpoint with a neighbouring price or a different local series.

**Worked example, derived.** In 1913 US cities recorded 5.6 cents per pound of bread.
In 2024 the UK reported £1.40 per 800 g. The original US$0.056 bought 0.45359237 kg.
At £1.75/kg that amount costs £0.7937866475, displayed as **£0.79**. Mark D and identify
both markets. No dollar-to-pound exchange step is needed for that input and output.

**What the user would see for US$10 in 1980 repriced in 2024**, derived using the two prices
in USD per unit. The [local US examples](../R-149-rice-bread/REPORT.md) remain reproducible.

| Measure | Reference market or markets | Reference result | US city average only |
| --- | --- | ---: | ---: |
| Bread | UK sliced white loaf, both years | $23.33 | $38.73 |
| Rice | Bangkok export, both years | $14.33 | $20.22 |
| Electricity | US residential EIA → US city average BLS | $32.53 | $29.28 |

## Why the series keep the observed prices

Wheat uses a measured farm-gate adjustment where adjacent markets support it. Here a scale
factor would change the number of kilograms, kWh or days a sum actually bought. For each pair
below, divide the second price by the first in the same year and unit after converting each
price to dollars. The geometric mean is a diagnostic only. The ranges are **derived** from
[annual FX values](../../../../static/data/core/history.json) at the baseline and
[the reference and local records](data/benchmarks.csv). Annual FX values are units per dollar,
as [the FX resolver explains](../../../../src/lib/domain/fx.ts#L161). Exclude preliminary EIA 2010.

| Measure and markets, second divided by first | Common observations | Minimum | Geometric mean | Maximum |
| --- | --- | ---: | ---: | ---: |
| Bread, Sydney / England | 20 in 1850–1869 | 0.875 | 1.592 | 2.520 |
| Bread, US cities / Sydney | 2 in 1913–1914 | 1.579 | 1.664 | 1.753 |
| Bread, US city average / UK | 45 in 1980–2024 | 1.102 | 1.577 | 2.400 |
| Rice, San Francisco / England | 23 in 1847–1869 | 1.299 | 1.737 | 2.847 |
| Rice, Calcutta / San Francisco | 32 in 1861–1900 | 0.168 | 0.276 | 0.484 |
| Rice, US city average / Bangkok | 41 in 1980–2024 | 2.484 | 3.868 | 5.273 |
| Electricity, EIA / earlier US residential | 11 in 1960–1970 | 1.045 | 1.062 | 1.085 |
| Electricity, BLS / EIA | 30 in 1979–2009 | 1.032 | 1.084 | 1.143 |

US cities to UK bread, Calcutta to Bangkok rice and the two carpenter series have no
usable overlap in this selection. Avoid another switch to US food prices in 1980 because
UK bread and Bangkok rice already cover the full US sample. Use EIA until its last
non-preliminary year here, then BLS. This keeps 1985 without switching twice for one year.
The change from a national residential series to city prices remains visible.

## Evidence and reproducibility

All records were reviewed on 2026-12-22. The linked transcriptions give the quoted cells by
year. In [benchmarks.csv](data/benchmarks.csv) the locator and period identify the source,
`source_price` is either the quoted level or the exact aggregate described below, and
`numerator / divisor` is the **derived** price in quote currency per reference unit.
The tier is a proposed comparison ceiling. [Input digests](data/inputs.sha256) pin the downloaded
editions. Keep the original workbooks and scans outside the repository.

### Historical food prices

[DANS Commodities file 183974](https://ssh.datastations.nl/api/access/datafile/183974?format=original),
CC0 per the [source registry](../../../../scripts/data/sources/allen-unger.ts).
Read the original measure, currency, year and value fields. Count the header as CSV record 1.
These are prices, with no conversion through the standardised silver field.

| Records | Product and market | Quoted units | Derived price per kg |
| --- | --- | --- | --- |
| 26431–26482 | Bread, England 1818–1869 | “English Pence” per “England British Pound” | GBP, divide by 240 and by kg/lb |
| 106558–106622 | Bread, Sydney 1850–1914 | “English Pence” per “Kilogram” | GBP, divide by 240 |
| 44263–44580 | Rice, England 1265–1869 with gaps | “English Pence” per “England British Pound” | GBP, divide by 240 and by kg/lb |
| 97687–97740 | Rice, San Francisco 1847–1900 | “US Penny” per “England British Pound” | USD, divide by 100 and by kg/lb |
| 18902–18947 | Rice, Calcutta 1861–1914 with gaps | “British Rupee” per “British India Maund” | INR, divide by 576/7 and by kg/lb |

Use the [catalogue](../../../../static/data/core/catalog.json) GBP subdivision of 20 × 12, USD
100 cents and the British Indian period of INR. Treat Sydney as quoted in English pence even
in 1910–1912. Check the original accounts before assigning Australian currency or interpreting
a local wage. Historical grades and retail coverage are uncertain. Rate these proxies D.

[National Bureau of Standards, conference report, p. 10](https://nvlpubs.nist.gov/nistpubs/Legacy/MP/nbsmiscellaneouspub228.pdf#page=22)
gives “The value for the pound is defined as equal to 0.45359237 kilogram.”
Apply that value as an approximation to earlier avoirdupois weights.
[Indian Cotton, weights table, PDF p. 17](https://upload.wikimedia.org/wikipedia/commons/6/6d/Indian_cotton_%28IA_indiancotton00inte%29.pdf#page=17),
government and railway row, “1 maund (40 seers)” and “82 2/7 lbs. avoir.” give 576/7 lb
**derived**. Use this assumption only for the specified imperial series. Local maunds vary.

### United States historical tables

US Census, *Historical Statistics of the United States, Colonial Times to 1970*, 1975.
Transcriptions checked against the page images, as was the Indian weight table above.
Credit the federal compilation and underlying sources. Check any third-party rights in S116
before distribution. Only the numeric extracts are included for review.

- [Volume I, p. 213, E187–202](https://fraser.stlouisfed.org/files/docs/publications/histstatus/hstat1970_cen_1975_v1.pdf#page=230),
  [E188](data/bread-e188.csv), “Bread”, “Lb.”, US city retail cents, 1913 “5.6” to 1970
  “24.3”. Divide by 100 and by kg/lb. Earlier blank cells are missing.
- [Volume I, p. 165, D728–734](https://fraser.stlouisfed.org/files/docs/publications/histstatus/hstat1970_cen_1975_v1.pdf#page=182),
  [D730](data/carpenters-d730.csv), “Carpenters”, daily wages in manufacturing establishments,
  1860 “1.65” to 1880 “2.15” USD. Retain the recorded day. Hours, industry mix and statistical
  basis differ from modern employee earnings.
- [Volume II, p. 827, S108–119](https://fraser.stlouisfed.org/files/docs/publications/histstatus/hstat1970_cen_1975_v2.pdf#page=235),
  [S116](data/electricity-s116.csv), residential “All consumption”, 1902 “16.2” to 1970
  “2.10” cents per kWh. Divide by 100. Flag the 1950 rural reallocation in note 1
  (“not strictly comparable with previous years”) and the 1960 Alaska and Hawaii coverage change.

[US EIA, Table 8.10 in the Kentucky commission archive, PDF pp. 197–198](https://psc.ky.gov/PSCSCF/2011%20cases/2011-00401/20120403_Intervenors%20Objections%20and%20Responses%20to%20KY%20Power%201st%20DR.pdf#page=197),
filing of 2012-04-03. Read [residential nominal prices](data/electricity-eia.csv) from both
page images of “Average Retail Prices of Electricity, 1960-2010”. Divide cents per kWh including
taxes by 100. Checks include 1971 “2.3”, 1985 “7.39”, 2009 revised “11.51” and 2010 preliminary
“11.58”. Retain 2010 for audit only. Direct EIA requests returned 403.
[EIA reuse](https://www.eia.gov/about/copyrights_reuse.php) states “U.S. government publications
are in the public domain”. Credit US EIA and exclude other exhibits.

### Modern sources

- [ONS CZOH](https://www.ons.gov.uk/economy/inflationandpriceindices/timeseries/czoh/mm23),
  [CSV](https://www.ons.gov.uk/generator?uri=/economy/inflationandpriceindices/timeseries/czoh/mm23&format=csv)
  in MM23 released 2026-12-16, “white loaf, sliced, 800g”, “Pence”. Annual rows 1971
  “10” to 2024 “140”. Divide by 100 × 0.8 to obtain GBP/kg. Use the decimal convention
  from 1971. Leave 1968–1970 out pending confirmation of how ONS presents earlier pence.
  Credit ONS under the [Open Government Licence](https://www.ons.gov.uk/methodology/geography/licences).
- [World Bank Pink Sheet, 2026-12-02](https://thedocs.worldbank.org/en/doc/74e8be41ceb20fa0da750cda2f6b9e4e-0050012026/related/CMO-Historical-Data-Monthly.xlsx),
  Monthly Prices AG5–6 “Rice, Thai 5%” and “($/mt)”, Description “5% broken, white rice (WR), milled”
  and “f.o.b. Bangkok”. Of 803 monthly values from 1960-01 to 2026-11, use the 66 complete
  years. Average twelve quotes then divide by 1,000 for USD/kg. Check against the
  [annual workbook](https://www.worldbank.org/en/research/commodity-markets) of 2026-09-02,
  nominal sheet AE7 heading and the same years. Largest absolute difference **derived**
  7/120 USD per tonne in 1986. Keep the monthly vintage throughout. Credit World Bank,
  [CC BY 4.0](../../../../scripts/data/sources/index.ts#L1198), annual calculations by ChronoFX.
- [R-149 US retail observations and terms](../R-149-rice-bread/REPORT.md#us-retail-pilot)
  give the original series keys and BLS credit. Take the [exact twelve-month means](../R-149-rice-bread/data/ratios.csv)
  directly for electricity. Divide food prices per pound by kg/lb. The US city average remains
  available locally for bread 1980–2024, rice 1980–1999, 2003–2019 and 2021–2024, electricity
  1979–1984 and 1986–2024.
- [BLS OEWS](https://www.bls.gov/oes/oes_ques.htm) changed estimation method “With the May 2021
  estimates”. Use national occupation 47-2031 median hourly employee pay. See
  [the original checks](REPORT.md) for May 2021 and 2023. Add [May 2022, hourly 50th percentile](https://www.bls.gov/oes/2022/may/oes472031.htm)
  “$ 24.71”, [May 2024 Table 1, Carpenters](https://www.bls.gov/news.release/archives/ocwage_04022025.htm)
  “28.51” and [May 2025 Table 1, Carpenters](https://www.bls.gov/news.release/ocwage.t01.htm)
  “29.12”, also [Quick Facts](https://www.bls.gov/OOH/construction-and-extraction/carpenters.htm)
  “$29.12 per hour”. Bulk access returned 403. Use the cited HTML tables. Credit BLS,
  [public domain](https://www.bls.gov/opub/copyright-information.htm). Eight times the hourly
  median gives a modelled day. Example **derived** US$1.65 in 1860 corresponds to one recorded
  day, compared with 8 × $29.12 = $232.96 in May 2025. State the gap and both pay bases.
- [R-150 market definitions, source links and terms](REPORT.md#pilot-records-and-validation)
  apply to land and rent. Extend Eurostat apri_lprc A.EUR_HA.ARA.ES to all unflagged cells
  0–13 of the same query, 2011 “12325” to 2024 “12778” EUR/ha. Average each complete
  calendar year's twelve England Table 1 column L observations in the ONS 2026-12-16 release.
  For instance 2015 L290–301 sum to £9,451, so the monthly price **derived** is £9,451 / 12.
  Retain the finer dates for an explicit monthly comparison.

## Where to stop

- Keep the [two dated London loaves](../R-149-rice-bread/REPORT.md#historical-checks) at their
  original precision. Keep unweighed loaves out. [Osaka](../R-143-agricultural-accounts/HANDOFF.md)
  remains a Kyoto rice koku series until a documented local weight is available. The DANS rice
  records provide no post-1914 quote. [US milled rice and byproducts](https://fred.stlouisfed.org/data/WPU0213)
  gives “Index 1982=100”. It cannot price a kg in 1947–1959.
- DANS records 44050–44262 give England 1657–1869, “Housing”, “Annual Rent”, “English Pence”.
  The dwelling and tenancy basis are unresolved. Dividing by twelve gives no evidence of a
  one-bedroom property. Keep that series out pending a dwelling definition. Keep purchases
  of land separate from leases, electricity separate from fuel inputs and employee days
  separate from labour notes or contractors' charges.
- [Household PPP](../R-063-alternative-purchasing-power-measures/HANDOFF.md) compares Germany,
  India, Japan, Portugal, the UK and the US in 2021 in the reviewed pilot. It requires two
  economies in one year. Do not use it to join or average these six quantities.
  A pooled cost-of-living index would require basket weights and a common population.

## Implementation handoff

1. Amend [spec F9 and §4.2](../../../spec.md) on review. Add six explicit methods with one
   standard timeline each. Use the market names above in the explanation. Keep the local
   restriction optional and include it in shared links.
2. In [the data builder](../../../../scripts/data/sources/ancient.ts#L2840) follow the wheat
   selection pattern. Use exactly the `reference` rows, retaining original prices and
   locators. Where a quantity is stored as units per currency, invert the recorded price once.
   Add period, unit, source, scope, break flags and definition to the relevant
   [domain types](../../../../src/lib/domain/types.ts#L459). Treat these as comparison methods
   only. Prevent unrelated FX routes from travelling through them.
3. In [validation](../../../../scripts/data/validate.ts) enforce one positive reference price
   per observed measure and year, one unit throughout, fixed market boundaries, no endpoint
   filling and the counts above. Require a review for changes to methodology, historical
   currency mapping, licences or publication flags. Keep preliminary rows out of selection.
4. In [conversion](../../../../src/lib/domain/convert.ts#L374) apply the quantity rule using
   the existing dated exchange paths. Return unavailable if either exchange leg is missing.
   Port the worked cases, reversals, rejection cases and overlap checks to
   [golden tests](../../../../src/lib/domain/golden.test.ts). Use one-cent display tolerance.
   Test the complete FX paths separately. This prototype tests native prices and annual
   overlap diagnostics only.

From the repository root, run the offline checks with the pinned history version.

```sh
d=docs/research/investigations/R-150-comparable-measures/data
python3 -I "$d/review.py"
```

To rebuild the research CSV, use the files named in the digest list, the four transcriptions
and the [R-149 extracts](../R-149-rice-bread/data/ratios.csv). Published links may roll forward.
Review changed inputs before updating any reference years.

```sh
sha256sum -c "$d/inputs.sha256"
python3 -I "$d/levels.py"
python3 -I "$d/consolidate.py"
python3 -I "$d/join.py"
```

[Offline checks](data/join.py) exercised **239,764** ordered within-measure pairs including
identity, **derived** as the sum of the six squared observation counts. Reversals use exact
fractions. The checks also cover gaps, incompatible units, explicit local choices, changes in
US coverage, the recorded day assumption and the benchmark examples. This is a research
handoff. No methods or data have been added to the running app.
