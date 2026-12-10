# R-051 · Suzhou Prefecture rice verification, 1742–1754

Checked 2026-12-09 against revision `844ba8c` and history `history-eadc6b0213b9`.
[Filed Deep Research report](sources/deep-research-2026-12-09.md).

## Evidence and limits

Wang (1992), Table 1.1 printed p. 42, was retrieved from the UC Press electronic
edition through its chapter link. I parsed the HTML cells and matched all 13
annual values and 13 counts to the filed report. This was a check of the
publisher's electronic table. Its underlying original print scan and the
individual Qing archival reports were not inspected. The rows are from the
Suzhou Prefecture series, after the start in 1741 and before the separate
Shanghai substitutions for 1862–64. The filed values include three years
(1743, 1750 and 1751) with 11 reports and ten with 12, totalling 153.
None is marked as fully extrapolated. These are counts of available official
reports. Intercalary month handling and weighting remain unresolved.
[Wang Table 1.1 and notes](https://publishing.cdlib.org/ucpressebooks/view?docId=ft6489p0n6&chunk.id=d0e2119&doc.view=content)

Wang p. 47 identifies the official `kuping` silver tael and a `cangshi` of
“1.035 hectoliters”. Use 103.5 litres per official shi and prices in taels
per shi. This supports a capacity calculation. It supplies no transaction-specific
fineness, rice density or retail premium. Wang's note says “second-grade rice”.
Liu Working Paper 339 printed p. 28 n. 57 (PDF p. 29, image checked) instead
finds consistency with the digitised database's top-grade prices. That is a
source-comparability problem. Liu's numerical agreement does not identify the
grade in the original reports. Keep the two descriptions visible and the grade
unresolved. [Wang unit and grade notes](https://publishing.cdlib.org/ucpressebooks/view?docId=ft6489p0n6&chunk.id=d0e2119&doc.view=content)
[Liu WP 339 p. 28 n. 57](https://www.lse.ac.uk/Economic-History/Assets/Documents/WorkingPapers/Economic-History/2022/WP-339.pdf#page=29)

Roehner and Shiue's Table A1, arXiv PDF pp. 17–18, was downloaded and image
checked. The 26 cells match the incoming Suzhou column. Its nominal header
1756–1785 conflicts with rows starting at 1742. The notes define .2 and .7 as
the second and eighth lunar months, respectively. The same prefecture and shared administrative sources make this a consistency check. Across 13 years
the absolute two-month-mean difference averages 3.45% relative to Wang.
In 1751 the two entries, 1.66 and 2.51, differ by 51.20% relative to the
first, and their mean differs by +8.03% from Wang's annual value.
There is no basis to infer a complete annual estimator or a confidence
interval from two months. [Roehner and Shiue, Table A1 and notes](https://arxiv.org/pdf/cond-mat/0011418#page=17)

## Additional workbook recovered

The GPIH legacy XLS download succeeded and was parsed with `xlrd`. The
`Kishmoto rice series` worksheet, rows 164–176, has only two non-empty
Suzhou-area values in the selected period (column B, 1748 B170 = 3.0,
1751 B173 = 3.1 taels per shi). These are about 47% and 61% above Wang,
respectively. The workbook notes identify Kishimoto p. 115 via a
dissertation transcription. Temporal basis and quote type are unresolved.
Those rows are contextual comparisons, with no direct join to Wang.
The `Peng rice series` sheet contains aggregated Ming periods, for example
A6/B6 1368–1398 at 0.461 tael/shi. Its notes cite Peng Xinwei p. 459 and
traditional-unit choices. These are longer-period aggregates and a
separate source route. Check the original definitions and rights before
using them to extend Ming coverage. [GPIH workbook](https://gpih.ucdavis.edu/files/China_rice_prices_%20961-1910.xls)

## Quantitative impact

The built conversion engine offers wheat, barley, labour and metal
among its historical methods. The catalog has no `kuping` or rice unit.
The Shanghai tael `X-CNT` is valid from 1843 and has its FX from 1857.
The 1746 and 1752 Shanghai tael replays return `not-in-use`, and the
built China CPI also starts in 1857. This is a new local comparison,
with no existing value or tier to improve numerically.

- At Wang's 1746 price (1.37 taels/shi), one official tael implies
  `103.5 / 1.37 = 75.547445 L`.
- At the 1752 price (2.31 taels/shi), one official tael implies
  44.805195 L, a difference of −30.742250 L (−40.69% relative to 1746).
  The same volume in 1752 costs `2.31 / 1.37 = 1.686131` taels per
  1746 tael's quantity.
- Potential coverage is 13 annual local amounts or 78 distinct unordered
  cross-year pairs, calculated as `13 × 12 / 2`. No rows are cleared
  for production. No modern purchasing-power result, kilogram estimate
  or national CPI effect follows. Importing the quotations as Shanghai
  tael rates or an economy-wide CPI would misrepresent the units and scope.

## Open gates and tool results

The Academia Sinica database endpoint returned HTTP 403 to direct retrieval.
Its institutional project description was available. The National Palace
Museum usage page was available, but no corresponding Suzhou document
IDs or scans were recovered. Access to eighteenth-century official records
is a lawful acquisition path. The original archival evidence, monthly
coverage and grade remain open, and the UC Press edition and source
compilations are check-only pending a reuse decision. No redistribution
permission or account was requested. The other R-051 scopes (Japan,
Mesopotamian legal and administrative barley, and a broader Ming series)
remain open. [Academia Sinica project overview](https://ccts.sinica.edu.tw/integration_e.html)
[Palace Museum usage page](https://qingarchives.npm.edu.tw/index.php?act=Landing/information)
[UC Press permissions](https://www.ucpress.edu/contact/rights-permissions)
