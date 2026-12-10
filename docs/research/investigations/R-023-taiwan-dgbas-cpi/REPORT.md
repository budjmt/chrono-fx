# R-023 · Taiwan official consumer prices, 1959–2025

The Directorate-General of Budget, Accounting and Statistics (DGBAS) publishes a linked
all-items CPI, 2021 = 100. The English `cpiidx.xls` and Chinese `cpispl.xls` both
downloaded via HTTPS on 2026-12-09 (HTTP 200). The web document viewer could identify
the XLS and ODS URLs but could not open those binaries. I read the XLS cells using
xlrd. The two independently published downloads agree on all twelve months and the
annual mean for each of the 67 complete years, 1959–2025. The 2026 rows are partial
(January–August in the English file, January–November in the Chinese file) and were
excluded. [English tables](https://eng.stat.gov.tw/cp.aspx?n=2327&s=2651) · [Chinese tables](https://www.stat.gov.tw/cp.aspx?n=2665&s=2729)

| Source | Locator and observed evidence |
| --- | --- |
| DGBAS, *Time Series of Consumer Price Indices* | `Sheet1!N2`, “Base Period : 2021=100”. `N5:N71` gives annual indices from 10.57 in 1959 to 109.60 in 2025. `A74` says observations through 1970 came from Taiwan Province. SHA-256 `4995b2b30b0c00c70cd50124e9e6b1bf5385beba3b5f20c90c40ae2c1668980a`. [Workbook](https://ws.dgbas.gov.tw/001/Upload/464/relfile/10320/2701/cpiidx.xls) |
| DGBAS, linked index | `CPI!N4:N70` corresponds to Republic of China years 48–114. Gregorian year = printed year + 1911. `CPI!A73` explains the 1970 source boundary. SHA-256 `d45065de2cb1b5660509fe4bb096ad905494fe47a09d7e4bdc287ee0ec917ee7`. [Workbook](https://ws.dgbas.gov.tw/001/Upload/463/relfile/10315/2729/cpispl.xls) |
| DGBAS, *Annual Change of Consumer Price Indices* | `Sheet1!N5:N70`, 1960–2025. For 1974, `N19=47.47` percent. This checks calculation convention against the level series from the same office. [Growth workbook](https://ws.dgbas.gov.tw/001/Upload/464/relfile/10320/2701/cpiidxc.xls) |
| DGBAS, *Price Statistics Monthly*, issue 663 | Table 1-8, printed p. 29 / PDF p. 51, image checked. The annual all-items column gives 39.51 in 1979, 47.02 in 1980, 54.70 in 1981 and 100.00 in 2021. [Bulletin](https://ws.dgbas.gov.tw/001/Upload/466/ebook/ebook_365188/pdf/full.pdf#page=51) |
| DGBAS, CPI methodology | The release notes distinguish urban index coverage in 1959–80 from expanded locations beginning with the 1981 base. The SDDS page describes the current all-territory Laspeyres series. The office links historical observations across those methods. [Release metadata](https://eng.stat.gov.tw/News_NoticeCalendar_Content_EN_temp.aspx?MetaI_D=166&n=4011&year=2023) · [SDDS methods](https://eng.stat.gov.tw/sdds/cp.aspx?n=4180&s=1802) |
| Reuse | DGBAS applies OGDL-Taiwan-1.0 to public site data, requires acknowledgement and states exceptions. There is no contrary restriction in the CPI workbook notes I read. Use the published values and identify the published scope, vintage and transformations. [Open Data Statement](https://eng.stat.gov.tw/cp.aspx?n=2313) |

## Comparison and splice

In baseline `844ba8c` / `history-eadc6b0213b9`, `cpi.TW` uses a tier-C Penn
World Table 11.0 consumption deflator through 1979 and tier-B IMF WEO CPI from
1980. Both are already on a 2021 = 100 scale. The
[comparison CSV](data/taiwan-cpi.csv) covers every shipped year, identifies workbook
cells and shows the annual levels and growth differences. The two series use
different measures in 1959–79. DGBAS's 1974 rise is 47.47% against 37.65% shipped.
On the other side of the seam, the 1980 IMF WEO index is 49.34 versus 47.02 in both
DGBAS versions. The 1981 levels are both 54.70. From 1981 through 2025 the greatest
absolute level difference is 0.005 index points (1982 and several other years).
The 1980→81 increase is therefore 16.33% from DGBAS, versus 10.86% shipped.
Fractional differences between annual growth calculated from levels and the DGBAS growth
workbook are consistent with its reporting precision.

Use DGBAS's published linked annual levels, B for the narrower 1959–80 urban scope
and A for 1981–2025. Carry the existing tier-C deflator for 1951–58 by multiplying
its shipped levels by `10.57 / 15.0017`. This **derived** scale preserves growth
within 1951–58 and the 1958→1959 change already implied by the deflator. There is
no national CPI observation for 1958 in the acquired files. The candidate uses
one documented source link at 1959 and the publisher's own continuity at 1971
and 1981. Display the earlier geography and measure in the provenance notes.

## Quantitative impact

The current and proposed values below are from a same-currency in-memory replay of
100 TWD using the app's inflation path. Amounts are **derived** as
`100 × index(target year) / index(source year)`.

| Interval | Shipped TWD and tier | Candidate TWD and tier | Amount difference | Difference % |
| --- | ---: | ---: | ---: | ---: |
| 1951→1958 | 200.2305 C | 200.2305 C | 0.0000 | 0.00% |
| 1958→1959 | 108.6009 C | 108.6009 C | 0.0000 | 0.00% |
| 1959→2025 | 730.5905 C | 1,036.8969 B | +306.3064 | +41.93% |
| 1973→1974 | 137.6479 C | 147.4737 B | +9.8258 | +7.14% |
| 1979→1980 | 120.6814 C | 119.0078 B | −1.6736 | −1.39% |
| 1980→1981 | 110.8634 B | 116.3335 B | +5.4701 | +4.93% |
| 1981→2025 | 200.3675 B | 200.3656 A | −0.0019 | −0.0009% |

67 annual inputs would have direct official provenance. This includes 21 replacements
of the consumption-deflator proxy, the 1980 discrepancy and 45 years already broadly
in agreement. Zero previously uncovered annual observations are added. The change
improves accuracy and reliability. Its principal risks are implying that urban prices
represent the broader basket, treating a proxy-linked 1958→59 as measured CPI, or
extending a partial year into an annual figure. Leave FX outside this task.
