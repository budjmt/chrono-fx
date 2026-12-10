# R-001 · US and Canadian national CPI pilot, 1960–2025

Compared the United States and Canada in shipped `history-eadc6b0213b9` (revision
`844ba8c`) with annual-average all-items national series and current World Bank
`FP.CPI.TOTL`. The [CSV](data/cpi-comparison.csv) accounts for all 132 country-years
and identifies the shipped source and tier. The [script](data/compare-national-cpi.py)
rebases national levels to 2010 = 100 and computes annual growth as
`100 × (index(year) / index(previous year) − 1)`. Source values are kept in their
native units in a separate field. The growth and rebase calculations are **derived**.

## Sources and checks

| Series | Location, scope and reuse |
| --- | --- |
| US BLS, CPI-U | `CUUR0000SA0`, period `M13`, US city average, all urban consumers, all items, not seasonally adjusted, 1982–84 = 100. Seven public API batches supplied all annual entries through 2025. 2010 is 218.056, 2024 is 313.689, and 2025 is 321.943. Published BLS data are public domain with attribution requested. [Series definition](https://www.bls.gov/cpi/factsheets/cpi-series-ids.htm) · [API](https://api.bls.gov/publicAPI/v2/timeseries/data/) · [Rights](https://www.bls.gov/bls/linksite.htm) |
| Statistics Canada | Annual, not seasonally adjusted, Canada All-items, table `18-10-0005-01`, vector `v41693271`, coordinate `2.2`, 2002 = 100. The 2026-01-19 release gives 116.5 in 2010, 160.9 in 2024 and 164.2 in 2025. Bulk ZIP SHA-256 `9b52900a2fc26b7e11ac22d819b3164678fe9a2a5ff241c5db085816a5fe8e0a`. Statistics Canada Open Licence requires accurate reproduction and acknowledgement. [Table](https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1810000501) · [ZIP](https://www150.statcan.gc.ca/n1/tbl/csv/18100005-eng.zip) · [Licence](https://www.statcan.gc.ca/en/terms-conditions/open-licence) |
| World Bank WDI | `FP.CPI.TOTL`, 2010 = 100, annual, from IMF IFS. Both country downloads report a revision of 2026-11-11 and reproduce the shipped WDI values to shipped precision. The US 2025 observation is null in the public API. Canada has 140.970234688036 in 2025. No 1959 observation is available from this indicator in either country. [Metadata](https://databank.worldbank.org/metadataglossary/world-development-indicators/series/FP.CPI.TOTL) · [US API](https://api.worldbank.org/v2/country/USA/indicator/FP.CPI.TOTL?date=1960:2025&format=json&per_page=100) · [Canada API](https://api.worldbank.org/v2/country/CAN/indicator/FP.CPI.TOTL?date=1960:2025&format=json&per_page=100) |

The BLS bulk file and the regional HTML page returned HTTP 403 to a direct command-line
download. The public BLS API succeeded. The BLS published 2025 annual table confirms
321.943 and the methodology states the annual calculation uses the 11 available
months when October is missing. The app already takes the US 2025 observation from
BIS, with an annual ratio nearly equal to the BLS result. Canada 2025 has a complete
published annual series. [BLS annual table](https://www.bls.gov/regions/mid-atlantic/data/ConsumerPriceIndexAnnualandSemiAnnual_Table.htm) · [BLS 2025 missing-month FAQ](https://www.bls.gov/cpi/additional-resources/2025-federal-government-shutdown-impact-cpi-faq.htm?output=1) · [Statistics Canada annual review](https://www150.statcan.gc.ca/n1/daily-quotidien/260119/dq260119b-eng.pdf#page=1)

## Findings and quantitative impact

There are zero absolute annual growth differences above 0.5 percentage points in
the 64 comparable US year changes (1961–2024) and 65 Canadian changes
(1961–2025), hence zero three-year runs. The largest are US 1967, −0.3136 points
(WDI 2.7728%, BLS 3.0864%) and Canada 1963, +0.3703 points (WDI 1.6282%,
Statistics Canada 1.2579%). The early levels are published with limited decimal
precision. Precision, vintage and a possible reconstruction in the international
series still need to be separated before asserting an exact cause for either
individual discrepancy. The observed gaps do not support an accuracy correction
like the UK case. These comparisons can share national inputs.

A 100-unit same-currency comparison from 1960 to 2025 gives USD 1,088.56 shipped
and USD 1,087.65 from BLS (−0.92, −0.084%). Canada gives CAD 1,056.41 shipped and
CAD 1,059.35 from Statistics Canada (+2.95, +0.279%). These values are derived
from the annual index ratio. The current grades are A. Keeping the current series
adds zero points and avoids changing compatible long-horizon results for a change
of source alone. Mention the US 2025 11-month calculation in provenance if the
BIS feed's exact upstream treatment can be established. No change is proposed
to the CPI values or grades.
