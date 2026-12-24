# R-150 · What can a sum buy at each date?

Codex, 2026-12-22. [Task and baseline](TASK.md) · [Executable decision cases](data/check.py)

**Updated recommendation.** Use [one reference timeline per measure](GAPS.md)
for the standard quantity comparison. It extends the coverage below and takes precedence
where the two differ. Keep the original checks for explicitly local comparisons.

## Keep the question stable

Offer a menu of named local measures. Let a person ask “How many months of rent did this cover?”
even when there is no defensible equivalent at the other end. Show the original quantity first,
then the cost of acquiring that quantity at the destination where evidence permits it.
The catalogue and [existing conversion methods](../../../../src/lib/domain/convert.ts#L257)
have no dedicated option for these four questions. The ordinary price result stays available.

| Measure and display | Match within a series | Separate series or a stop |
| --- | --- | --- |
| Hectares of arable land | Sale price, tenure, irrigation, quality, improvements, market, jurisdiction, area definition | Lease, tax assessment, customary rights, a house with land, an acre defined by ploughing time. Keep pasture separate. |
| Months of private rent | Same area boundary, bedrooms, tenancy population, furnished status, services, gross/net payments and statistic | Asking versus achieved, subsidised versus market, whole dwelling versus room, rent in labour. Keep floor area and amenity changes visible. |
| kWh of retail electricity | Same tariff coverage, fees, taxes and consumption basis. Name the energy carrier. | Separate delivered energy, fuel energy and useful heat. Costs for cooking, light or warmth require service-specific evidence. |
| Hours at a carpenter’s wage | Occupation and task, qualification, employee status, cash or in-kind, pay basis, gross/net, statistic and hours | Billable contractor price, apprentices, unknown day length or included board. Keep daily pay in days where hours are unknown. |

For historic fuel, retain the observed local quantity, e.g. a named cord of firewood. **Derived** useful
heat = quantity × measured energy per unit at stated moisture × documented device efficiency.
Only offer a range when the source supports bounds. For a skill series with no defensible task match,
a separate local comparison can report the skilled-to-unskilled pay ratio from matched workers in
the same place, period and pay basis. This describes a premium. It cannot identify equivalent work.

## Scaling the comparison

1. **Register a series once.** Store the economic question, precise product or service, market and
   boundary version, observation frequency, price versus index, payer, population, sale or lease,
   statistic, exact unit and included charges. Version that definition when it changes. Keep a
   short public label and a fuller scope note. Reuse [R-055](../R-055-historical-economy-geography/HANDOFF.md)
   for display. Its place labels alone do not select a market.
2. **Attach observations.** Retain date or interval, amount in currency of the time, priced quantity,
   source key, locator, licence, flags, tier and any normalisation. Reject zero, withheld and absent
   prices. A cost index needs a matching observed level to price a quantity. No arithmetic on
   independently rebased indices. A known historical unit conversion needs dated evidence.
3. **Match explicitly.** Within a reviewed segment permit the same contract. Across segments require
   a documented mapping of definitions, scope, units, allowed dates and direction. A change of
   place requires an explicit choice and matched scope. A change in local currency requires the
   appropriate currency at each endpoint. Two local prices can supply the comparison without
   exchanging the resulting amount again. Convert to or from other user currencies only at the
   corresponding endpoint and show each exchange.
4. **Check breaks.** For changed classifications compare overlapping observations, the ratio of
   levels, growth and dispersion. Publish a splice only if the documentation explains why the
   relationship should hold. Never infer equivalence from similar prices. Do not transitively join
   approximate mappings. Unknown quality, worker role or rights can defeat a link even with a long overlap.
5. **Return a quantity, a range or an explanation.** **Derived** q = A / p₁ and result = q × p₂
   for positive prices per matched unit. With supported price intervals and A ≥ 0 the conservative
   bounds are A × low₂ / high₁ to A × high₂ / low₁. Do not manufacture a central value.
   Unrelated endpoints remain local quantities with a specific reason for stopping. No substitution
   of CPI, PPP, wheat or an unrelated market. An intervention such as free provision needs its own
   eligibility context.
6. **Keep uncertainty visible.** The worst of prices, FX, unit evidence and comparability governs.
   Suggest A for exact official observations, B for well-defined matched summaries, C for a labelled
   proxy or composition risk. Use D/E only for supported rough or scale-only evidence. An incompatibility
   gives no linked figure at any tier. A year-only pin cannot select an arbitrary month's rent.

This lets each new series be reviewed against a named definition, avoiding a separate rate for every
pair. Use stable series and version IDs in links. A revised boundary or methodology starts a new
segment. Retain source vintages and test old links on refresh.

## Worked cases and evidence

These are **derived** examples of the proposed routes. Tier refers to the comparison.
The amounts are test inputs. No equivalent route or tier exists in the baseline, so a percentage
correction is undefined. The [US comparison](../R-149-rice-bread/REPORT.md) also gives a CPI contrast.

- **Land, C.** [Eurostat apri_lprc](https://doi.org/10.2908/apri_lprc), updated 2026-11-24,
  A.EUR_HA.ARA.ES, “Arable land”, “Euro per hectare”, 2023 = 12421 and 2024 = 12778.
  €24,842 / 12,421 = 2 ha, then €25,556. National average composition can change. No individual
  parcel valuation. The equivalent French records carry flag d. Withhold pending definition review.
  [Eurostat reuse §2](https://ec.europa.eu/eurostat/help/copyright-notice) allows reuse “provided the
  source is acknowledged”, subject to listed exceptions. Source Eurostat, calculations by ChronoFX.
  JSON-stat data in `.cache/research/R-150/eurostat/land.json`, [query](https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/apri_lprc?lang=en&unit=EUR_HA&geo=FR&geo=DE&geo=ES&geo=PT&geo=NL),
  cells 12 and 13. DE absent in this response. Do not fill it from neighbours.
- **Rent, C.** ONS, Private rent and house prices, property size paragraph. Great Britain,
  [2024-09](https://www.ons.gov.uk/economy/inflationandpriceindices/bulletins/privaterentandhousepricesuk/october2024)
  “one bedroom (£1,039)” and [2024-11](https://www.ons.gov.uk/economy/inflationandpriceindices/bulletins/privaterentandhousepricesuk/december2024)
  “one bedroom (£1,060)”. £2,078 covers two monthly rents, repriced at £2,120. These are monthly
  equivalents at a point in time. The [2025-11 release](https://www.ons.gov.uk/economy/inflationandpriceindices/bulletins/privaterentandhousepricesuk/december2025)
  says UK, “one bedroom (£1,107)”. Reject that join. [PIPR methods](https://www.ons.gov.uk/economy/inflationandpriceindices/methodologies/priceindexofprivaterentsdetailedmethodology)
  describe Scottish input as “mainly based on advertised new lets”. Prefer an England-only
  fixed geography and a single revised release before shipping. Source ONS,
  [Open Government Licence](https://www.ons.gov.uk/methodology/geography/licences), credit required.
- **Energy, C.** [R-149 exact monthly inputs](../R-149-rice-bread/data/monthly.csv), BLS
  APU000072610, US city average, annual sums 0.720 and 2.108 divided by twelve in 1980 and 2024.
  $10 / $0.060 buys about 166.67 kWh, repriced at $29.28. A price-level comparison across decades
  says little about appliance output. A fuel kWh cannot be substituted.
- **Skilled labour, B.** BLS Occupational Employment and Wage Statistics, US national estimates,
  occupation 47-2031, percentile hourly wage, median, [2021-05](https://www.bls.gov/oes/2021/may/oes472031.htm)
  “$ 23.20” and [2023-05](https://www.bls.gov/oes/2023/may/oes472031.htm) “$ 27.09”.
  $232 covers ten hours, repriced at $270.90. [OEWS FAQ](https://www.bls.gov/oes/oes_ques.htm)
  notes the “three-year pooled sample design”. Overlapping summaries cannot establish independent
  annual wage changes. Both BLS examples are [public domain](https://www.bls.gov/opub/copyright-information.htm),
  credit BLS. No inference about a craftsperson's social rank.

All accessed on 2026-12-22. The checks are consistency and rejection tests. Individual historic
bridges, independent replications of the price levels and a complete product revision history have
not been established. In particular no energy efficiency or historic day-length figures are assumed.

## Pilot records and validation

[192 candidate levels](data/levels.csv) · [Extractor](data/levels.py) · [Decision tests](data/check.py).
Read numerator / divisor in the stated currency per unit. Every row keeps its series,
place, period precision, definition, comparison tier and source locator. Proposed scope
is exactly those keys. Two prices support an endpoint comparison even if intervening
periods are missing, provided the definition is unchanged. Never fill an absent endpoint.

- **Rent update.** Use England in the first implementation. The [ONS release of 2026-12-16](https://www.ons.gov.uk/file?uri=/economy/inflationandpriceindices/datasets/priceindexofprivaterentsukmonthlypricestatistics/16december2026/priceindexofprivaterentsukmonthlypricestatistics.xlsx)
  contains 143 months from 2015-01 through 2026-11 for area E92000001, Table 1 column L
  “Rental price one bed”. Note 6 says “rounded to the nearest £1”. Use these levels,
  never column I, the index. Cells L406 and L408 give £1,089 and £1,112 in September
  and November 2024. Derived £2,178 / 1,089 × 1,112 = £2,224. This is a different market
  from the Great Britain example above. Keep that as a boundary test. [ONS QMI, comparability](https://www.ons.gov.uk/peoplepopulationandcommunity/housing/methodologies/priceindexofprivaterentsqmi)
  describes “both new and existing tenancies” for England and Wales. Describe the stock
  of private rents. Household bills, furnishings and a new lease quote cannot be inferred
  from that average. ONS, Open Government Licence as above.
- **Electricity update.** [BLS household energy, price collection](https://www.bls.gov/cpi/factsheets/household-energy.htm)
  lists “a fixed charge per bill” and “Additional charges and/or credits”. Use the 45 full
  years from [R-149](../R-149-rice-bread/data/ratios.csv). This is an equivalent number of
  average-priced kWh. Do not estimate a specific utility bill by scaling fixed charges.
- **Land and labour.** Keep the two Spain years and the two US wage months above. Validate
  the Eurostat dimension order and status before reading values. Recheck occupation
  definitions and survey method before admitting earlier wages. Keep each observation's
  averaging basis in the explanation.

From the root, save the linked workbook as `.cache/research/R-150/ons/rent.xlsx` and the
linked Eurostat query as `.cache/research/R-150/eurostat/land.json`. Run R-149 first,
then `python3 -I docs/research/investigations/R-150-comparable-measures/data/levels.py`.
Run check.py beside it. Derived 143² + 45² + 2² + 2² = 22,482 reversible same-series
tests and 192² − 22,482 = 14,382 cross-series rejections. These verify arithmetic
and the proposed boundaries. They do not certify the stability of prices or definitions.
Additional tests cover bounds, monthly versus annual inputs, unknown units, index-only
values, currency mismatches and a move between two euro markets.

[Local examples checker](data/local_examples.py) exercises the separate R-142 and
R-144–R-147 rules, deliberately outside the price comparator. It verifies 18 allowed
examples, 36 unavailable operations and 54 additional unknown scopes.
