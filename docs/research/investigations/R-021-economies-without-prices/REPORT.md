# R-021 · Gibraltar and East Germany price verification

The [incoming report](2026-12-08-R-021-gibraltar-east-germany.md) identified both measures. The
shipped baseline is revision `844ba8c`, `history-eadc6b0213b9`. Neither `history.cpi.GI` nor
`history.cpi.DD` exists. The catalog maps `GIP` to Gibraltar and `DDM` to the East German
economy key `DD`, whose current name is “Germany”.

## Gibraltar

On 2026-12-08 a direct GET of the October 2026 workbook succeeded (HTTP 200, 217,088 bytes,
SHA-256 `c66162d10c41fa15515efb151135a220f643ad5dcd4db2572930540c67a81225`). Reading
cached cell values through `xlrd` executes no macros. The only sheet is `IRP Calculator`.
Hidden columns `W7:W220` and `X7:X220` pair the date and “General” index. `AI6` identifies
the group. The series starts at 100 on 1973-07-01 and ends at 1242.358357423584 on
2026-10-01. It contains 214 unique dates, exactly one observation each January, April,
July and October after the partial first year. There are no missing quarters in any
full calendar year. [Official calculator and workbook](https://www.gibraltar.gov.gi/statistics/index-retail-prices-calculator) · [Direct XLS](https://www.gibraltar.gov.gi/uploads/statistics/2026/Index%20of%20Retail%20Prices/October%202026%20Inflation%20Calculator.xls) · [Observation schedule](https://www.gibraltar.gov.gi/statistics/faqs)

I checked images from two independent publication formats of the same office. The July
1973 column in the 2002 *Abstract*, table 47 (printed p. 46 / PDF p. 51), gives July 1992
`540.11`, April 1998 `603.44` and January 2003 `639.63`. The 2013 *Abstract*, table
10.01 (printed p. 95 / PDF p. 103), gives January 2003 `639.63` and January 2014 `870.14`.
All these figures match the workbook. The April 1998 observation is also 100 in the
1998-base column. Both earlier base labels (January 1966 and July 1970) are retrospective
columns in these pages. The workbook does not contain observations for those earlier dates.
[2002 Abstract](https://www.gibraltar.gov.gi/new/sites/default/files/HMGoG_Documents/Statistics/Downloads/Abstract_of_Statistics_2002.pdf#page=51) · [2013 Abstract](https://www.gibraltar.gov.gi/new/images/stories/PDF/statistics/2014/Abstract_of_Statistics_2013.pdf#page=103)

Rebasing the workbook quarters by `100 × X / 603.44` (**derived**) gives 197.3915,
197.6050, 203.0301 and 205.8794 for 2026. The published rebased notice values are
197.40, 197.61, 203.04 and 205.88. The largest absolute difference is under 0.01
index point. Preserve the publisher's linked workbook levels consistently and document the
comparison. These are independent representations from the same statistical office.
[January notice](https://www.gibraltar.gov.gi/press-releases/irp-for-january-2026-11800) · [April notice](https://www.gibraltar.gov.gi/press-releases/index-of-retail-prices-12061) · [July notice](https://www.gibraltar.gov.gi/press-releases/index-retail-prices-for-july-2026-12289) · [October notice](https://www.gibraltar.gov.gi/press-releases/index-of-retail-prices-at-1-october-2026-12618)

The [derived annual CSV](data/gibraltar-annual-irp.csv) uses `(Jan + Apr + Jul + Oct) / 4`
on the July 1973 reference scale. It leaves 1973 blank and exposes the exact input cells.
There are 53 candidate annual values for 1974–2026. This is a sampling-based annual
approximation from official data, which supports a proposed B rating. It measures the
local Gibraltar household basket. Government site terms allow accurate attributed reuse
with Crown Copyright acknowledgement, subject to exceptions and resale conditions.
Confirm that the terms cover the workbook's values and intended distribution before shipping.
[Copyright and disclaimer](https://www.gibraltar.gov.gi/copyright-and-disclaimer)

## East Germany

The 1990 *Statistisches Jahrbuch der DDR*, printed p. 308 (PDF p. 1), was downloaded and
image-checked. Its four-person, middle-income worker/employee household total is 107.1,
106.9, 107.4, 109.8, and 112.3 in 1985–89, respectively, with 1980 = 100 and 1989
weights. The table gives five observations and a base-year reference. The retail prices,
service charges and tariffs index in the 1989 yearbook has a different definition. The
1990 household series describes a specific basket under administered prices and does not
measure access, shortages or the cost of unavailable goods. Preserve it as a bounded
comparison until the full reconstruction, rights and price basis are verified. The
1990 monetary union is an additional seam. [Yearbook p. 308](https://www.gvoon.de/art/dokumente/1990/statistisches-jahrbuch-ddr-1990-1/pdf/statistisches-jahrbuch-ddr-1990-1-seite_308.pdf) · [1989 prices table](https://www.gvoon.de/art/dokumente/1989/statistisches-jahrbuch-ddr-1989-1/pdf/statistisches-jahrbuch-ddr-1989-1-seite_281.pdf) · [Bundesbank chronology](https://www.bundesbank.de/en/tasks/topics/dates-of-the-german-monetary-policy-detailed-version--626908)

## Quantitative impact

An in-memory replay with the annual array rated B returned `no-price-index` on the live
baseline for local conversions. For 100 GIP in 2024, the candidate gives 102.82 GIP in
2025 and 105.80 GIP in 2026, using `100 × target mean / start mean`. The 1974→2025
result is 1,013.30 GIP. The change adds 53 years of price coverage, with no applicable
numeric difference from the previous unavailable result. The 1973→1974 request still
has no price index. Same-year GIP→GBP (100 GBP at tier A) and GBP 2024→2025 (103.36 GBP
at tier A) were unchanged in the replay. Wrongly using UK CPI for local Gibraltar
purchasing power would change the method. Replays used a temporary source index and
the shipped FX data through 2025. East Germany contributes five source benchmarks and
zero proposed production values. Its household series implies 100 DDM in 1985 becomes
104.86 DDM in 1989 (**derived**, `100 × 112.3 / 107.1`).

## Open evidence

Earlier Gibraltar observations, publisher confirmation of data reuse and complete vintage
methodology, and the DDR reconstruction and permissions remain open. The 1957 and 1982
DDR tables and post-union price vintages from the incoming report were outside this
verification pass. Continue the two remaining island cases separately.
