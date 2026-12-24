# R-063 · Household purchasing power across countries

Codex, 2026-12-22. Local main `848b4769`, catalogue `cldr-49.0.0-b6bcdb7e9236`, history
`history-5f955500625e`. [Brief](TASK.md) · [Evidence, terms and matched alternatives](data/alternative-deflators-review.md)

## Recommendation

Offer **Household purchasing power** beside exchange when both economies have observations in the
same year. The [original lead](../../data-backlog.md#5-coverage-gaps) was the GDP factor.
The [ICP methodology](https://www.worldbank.org/en/programs/icp/methodology), price coverage section,
includes “government consumption expenditures, and gross capital formation expenditures” in GDP.
Use the narrower household and non-profit consumption measure for the spending question.

For amount A, economy s to t, year y, let H be PA.NUS.PRVT.PP in each year's verified currency.
**Derived** result = A / H(s,y) × H(t,y). The intermediate amount is in that year's international dollars.
No extra exchange or CPI step. Match release and measure at both ends. An international dollar is a
statistical unit here. Do not list it as cash or attach it to USD lineage.

## Evidence and impact

[Exact inputs](data/example.csv) for US$100 in 2021, rounded here. The FX column is **derived** from
history.fx[code].values[2021 − start] × 100, all tier A. Differences are household minus FX,
with percentage relative to FX. None of these comparisons replaces a rate.

| Place | Unit | FX | Household | GDP PPP | Difference | % |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| UK | GBP | 72.71 | 73.55 | 66.89 | +0.85 | +1.17 |
| India | INR | 7,391.80 | 1,946.90 | 2,072.79 | −5,444.90 | −73.66 |
| Japan | JPY | 10,975.40 | 10,944.44 | 9,921.13 | −30.96 | −0.28 |
| Germany | EUR | 84.55 | 74.27 | 70.67 | −10.29 | −12.17 |
| Portugal | EUR | 84.55 | 61.25 | 54.05 | −23.30 | −27.56 |

Rounding is after subtraction. **Derived** €100 in Germany corresponds to €82.47 in Portugal
(100 × 0.61248 / 0.742662). A currency-only lookup or the same-currency shortcut would return €100.
Require a place on both sides of a union, dollarised economy or other ambiguous currency. Never guess from
an issuer list. Preserve the usual exchange result. No current PPP route or tier exists.

[Annual counts](data/coverage.csv) are **derived** by counting distinct positive, non-aggregate
economy-year records. Household observations cover 207 economies in 2021 and 167 in 2025.
The 6,356 raw observations are an upper bound before matching units and flagging imputations.
Actual usable coverage requires a country-year audit. Missing household rates stay unavailable.

## Time and reliability

The [World Bank extrapolation note](https://datahelpdesk.worldbank.org/knowledgebase/articles/665452-how-do-you-extrapolate-the-ppp-conversion-factors),
opening paragraphs, identifies “2011, 2017 and 2021” as benchmarks and says “Extrapolation for private
consumption uses the change in the consumer price index (CPI).” Its published intermediate periods are
2012–2016 and 2018–2020. Earlier and later observations in this release are extrapolated. ICP methodology,
section on nonparticipating economies, describes “three regression models”. A benchmark year alone
cannot establish participation. Both methodology pages are references only, no republication proposed.

Proposed tiers for the comparison, subject to the weaker input, are B for verified participating
benchmark pairs with documented units, C for intermediate, extrapolated or imputed values with a note.
See the [reviewed subset](#reviewed-benchmark-subset) for the six verified participants. Block unknown units. Do not extrapolate locally.
No live, monthly or daily PPP. Label the actual calendar year even when it is the latest full year.

For different years, a later optional method could move A through the source economy's CPI and
reviewed lineage first and then apply both H factors at the target year. Label the order. Require an
unbroken source path, the source unit after redenomination and both factors in that year. Never divide
amounts by factors from different years and treat the result as constant purchasing power.
A historical input outside WDI can reach a later comparison only through a defensible local price path.

## Checks and remaining gaps

- [Reproduction script](data/compare.py) checks unique keys, complete API pagination, positive inputs,
  the US normalisation, reversal and a third-country route. [Wage comparison](data/wages.csv) follows
  [R-035](../R-035-modern-day-wage/REPORT.md). **Derived** implicit factor = local hourly earnings /
  published PPP hourly earnings. Maximum absolute relative deviation across seven matched rows is
  0.015433% (Nigeria, 2024). Consistent with rounding, no proof of vintage or independent ICP evidence.
  The 2025 US row has a break flag. Use 2024 for matched hours.
- A unit trap in WDI TUR, PA.NUS.PRVT.PP, 2004 and 2005 gives 0.906943 and 0.966777. Committed
  history.fx.TRL in 2004 gives 1,425,540 per USD and history.lineage TRL → TRY gives 1,000,000
  old per new on 2005-01-01. The WDI figures suggest a restatement (inference). Withhold 2004
  until the series basis is established. Audit pre-euro years and other reforms the same way.
- The ILO table-of-contents paths under /data/indicator/ and /data/bulk/indicator/ returned 404.
  The bulk landing page returned 403 to the download client. Used the already held R-035 public extract.
  The earlier World Bank outage did not recur. No survey comparability audit or new wage default.

## Reproduction

Downloaded on 2026-12-22 to `.cache/research/R-063/wdi/`. For each of the three WDI series codes
in the review, save `https://api.worldbank.org/v2/country/all/indicator/{code}?format=json&per_page=30000&date=1960:2030`
as `{code}.json`. Source 2, lastupdated 2026-12-16. Save
[the country list](https://api.worldbank.org/v2/country?format=json&per_page=400) as `countries.json`,
excluding region.id NA (“Aggregates”) in the script. The matched ILO file is R-035's
`.cache/r035/EAR_EHRA_SEX_OCU_CUR_NB_A.csv.gz` downloaded 2026-12-14, SEX_T, OCU_ISCO08_9,
CUR_TYPE_LCU and CUR_TYPE_PPP, source and status as recorded in the CSV. From the repository root run
`python3 -I docs/research/investigations/R-063-alternative-purchasing-power-measures/data/compare.py`.
The WDI release check deliberately fails after revisions. Rebaseline before regenerating.

## Reviewed benchmark subset

The [World Bank ICP 2021 regional roster](https://www.worldbank.org/en/brief/2025/02/27/icp2021-governance),
Asia and the Pacific list (“India”) and Europe and OECD list (“Germany”, “Japan”,
“Portugal”, “United Kingdom” and “United States”), confirms participation for all six
example economies. [WDI country metadata](https://api.worldbank.org/v2/sources/2/country/USA;IND;GBR;DEU;PRT;JPN/metadata?format=json&per_page=1000)
field CurrencyUnit gives the names in [benchmark.csv](data/benchmark.csv). Match the period
units against the existing 2021 currency histories and the factor magnitudes in example.csv.
Country metadata alone cannot date a historical unit. Keep the match restricted to this year.

Each WDI obs_status is empty. This check confirms participation, with no specific status
flag reported. It cannot establish which individual prices were observed or modelled.
Propose B for this published benchmark subset only. Exclude other years, imputed economy
totals, mixed vintages, missing places and any unreviewed unit. No international dollar FX node.
Derived 6 × 6 = 36 ordered pairs including six identities. Both orientations of the euro
example are enabled. The same place and currency must still pass the factor checks.

Save the metadata as units.json in the WDI cache. After compare.py run
`python3 -I docs/research/investigations/R-063-alternative-purchasing-power-measures/data/benchmark.py`.
It reproduces the coefficients from the pinned release, compares exact rational amounts
through every third place and rejects altered keys. Use the WDI attribution in the review.
The ICP roster is a reference, no republication of its lists.
