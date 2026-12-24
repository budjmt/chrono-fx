# R-149 · Rice and bread by weight

Codex, 2026-12-22, [baseline](TASK.md). The app has wheat and barley methods, no selectable
rice or bread quantity. The pilot asks how much of a named product the money could buy at local
retail prices. It cannot replace the general price index.

## US retail pilot

[BLS retail table](https://www.bls.gov/regions/mid-atlantic/data/AverageRetailFoodAndEnergyPrices_USandNortheast_Table.htm),
US city average, “Rice, white, long grain, uncooked, per lb.” and “Bread, white, pan, per lb.”
The [average price methodology](https://www.bls.gov/cpi/factsheets/average-prices.htm) describes
“organic and non-organic” rice and several package sizes. The mix can change. These are average
price levels for a quantity comparison. They do not hold quality fixed. See also the price-level
warning for [electricity](https://fred.stlouisfed.org/series/APU000072610) used in R-150.
[BLS copyright](https://www.bls.gov/opub/copyright-information.htm), first paragraph, “in the
public domain”, credit BLS. The observations below come directly from BLS.

[Monthly records](data/monthly.csv) are exact API values and missing flags. Series keys are
[APU0000701312](https://fred.stlouisfed.org/data/APU0000701312) rice,
[APU0000702111](https://fred.stlouisfed.org/data/APU0000702111) bread and APU000072610
electricity in dollars per kWh. FRED links identify series only. [Annual records](data/annual.csv)
are **derived**, sum of twelve monthly prices divided by twelve, only when all are present.
Use unrounded factors for conversions. US city average is a named geography on both sides.

| Series | Positive months | Complete years | 1980 USD/unit | 2024 USD/unit | US$10 in 1980 repriced in 2024 | Difference from CPI |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Rice | 526 | 41 | 0.511583333 | 1.03425 | $20.22 | −$17.85 (−46.89%) |
| Bread | 551 | 45 | 0.50875 | 1.970416667 | $38.73 | +$0.67 (+1.75%) |
| Electricity | 564 | 45 | 0.060 | 0.175666667 | $29.28 | −$8.79 (−23.08%) |

**Derived** counts cover the API queries for 1976–2025. Result = 10 × later price / earlier price.
Baseline **derived** US CPI = 10 × 143.857 / 37.7924 = $38.06506, history.cpi.US at 2024 and
1980, segment [1960, 2024, 5, A]. Differences use unrounded results, divided by CPI for percentages.
This is additional coverage. No change to the existing result. Propose A for direct official month
observations, B for complete annual means, C for long comparisons where composition can change.
Block a known definition break without a defensible link, even if both endpoints exist.

Rice has no complete years in 2000–2002 or 2020. Electricity has partial years in 1978 and 1985.
All three lack 2025-10, API flag X, “Data unavailable due to the 2025 lapse in appropriations”.
Do not impute. A gap removes that endpoint. Two observed endpoints can still give a quantity comparison
when the product definition is stable. The script checks keys, positive values, gaps and reversibility.

## Historical checks

- [DANS Commodities, file 183974](https://ssh.datastations.nl/api/access/datafile/183974?format=original),
  CC0 per [project registry](../../../../scripts/data/sources/allen-unger.ts). [Original cells](data/historical.csv)
  keep the file's record numbers including the header. **Derived** by selecting commodity and market.
  England bread, 1818–1869, 52 observations in “English Pence” per “England British Pound”.
  Variety blank. Keep in this series only, C pending the original retail basis. Massachusetts 1802,
  “Loaf”, “United States Dollar”, 0.125, record 77885, has no weight in that record. No conversion by mass.
- Osaka, table 8 in Source_Raw. Glutinous rice is “Kyoto Rice Koku” in “Osaka Monme”, 54 years
  1818–1871. Records 88494 and 88496 give 75.2 and 67. **Derived** 75.2 monme buys one such
  koku in 1818, repriced at 67 monme in 1819. Provisional C within that market and grade only.
  White rice has 55 records including 1713, but record 88493 calls 1818's 67.4 price per “Unit”.
  Do not borrow the glutinous rice measure. [R-143](../R-143-agricultural-accounts/TASK.md) should check
  table 8 against the published original and confirm the monme basis before joining X-JPM or a stipend.
  [R-051](../R-051-east-asian-rice-mesopotamian-barley/HANDOFF.md) keeps Suzhou in local volume.
- [Commons, Bread and Wheat (Prices), 1929-12-03](https://hansard.parliament.uk/Commons/1929-12-03/debates/10727ba4-7e5b-44bc-8df5-f32b57136697/BreadAndWheat%28Prices%29),
  first ministerial answer, London “four pound loaf” at “5½d. in July, 1914, and 8½d. at 1st November, 1929.”
  **Derived** 1.375d and 2.125d per pound respectively, price / 4. C for the comparison because
  the periods differ in precision. Retain as dated examples only. Contains Parliamentary information
  licensed under the [Open Parliament Licence v3.0](https://www.parliament.uk/site-information/copyright-parliament/open-parliament-licence/).

## Reproduction and limits

Run `python3 -I docs/research/investigations/R-149-rice-bread/data/prices.py` from the root. Files in
`.cache/research/R-149/bls/` were downloaded 2026-12-22 from
`https://api.bls.gov/publicAPI/v2/timeseries/data/{id}?startyear={start}&endyear={start+9}`
for starts 1976, 1986, 1996, 2006, 2016. Name each `{id}-{start}.json`, omitting the suffix for 2016.
Use the project's Latin-1 `.cache/sources/allen-unger-commodities.tab`. No printed tables transcribed.
The definitions over the entire US period, original historic series, current-year updates and non-US
modern comparators still need review. Do not create a continuous route between these markets.

## Exact factors and replication

[Quantity checks](data/quantity.py) reconstruct [exact annual ratios](data/ratios.csv)
from every monthly observation. Derived sum of prices in thousandths of a dollar divided by
12,000 gives the annual mean in dollars. Use this representation to avoid rounding either price
before division. Run `python3 -I docs/research/investigations/R-149-rice-bread/data/quantity.py`
from the root after prices.py. The positive arithmetic tests cover 41² + 45² + 45² = 5,731
same-series ordered pairs. These are mathematical tests, with no claim of constant quality
throughout. All 11,430 cross-product pairs fail. The script rejects incomplete years, wheat,
an unweighed loaf and Osaka volume. It checks both the synthetic weight change in the handoff
and the London case, 11d buying two four-pound loaves, repriced at 17d.

On 2026-12-22 the FRED table records for [rice](https://fred.stlouisfed.org/data/APU0000701312),
[bread](https://fred.stlouisfed.org/data/APU0000702111) and [electricity](https://fred.stlouisfed.org/data/APU000072610)
confirmed respectively 0.484, 0.501, 0.053 for January 1980 and 1.032, 1.912, 0.176 for
December 2024. All three show “.” in October 2025. This is a check of BLS dissemination
through a second channel. FRED bulk CSV requests failed or timed out. The direct BLS series
directory returned 403. No FRED file is redistributed.

[BLS, Average Price Data](https://www.bls.gov/cpi/factsheets/average-prices.htm), interpretation,
warns about “changing product specifications and consumption patterns”. Use the label
“Average price per pound” and show both product descriptions and coverage. Do not describe
these ratios as constant-quality inflation. Default to comparisons of published averages with
a composition warning, C over long spans, subject to a stop at any documented unit change.
For the price of a specific loaf or package require its own price and verified weight.
