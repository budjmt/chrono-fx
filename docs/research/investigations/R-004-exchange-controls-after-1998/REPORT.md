# R-004 · Nigeria and Argentina exchange-control verification

I preserved the [incoming report](2026-12-08-R-004-nigeria-argentina.md). The eleven annual
rates in revision `844ba8c`, `history-eadc6b0213b9`, have source `wb-fx` and grade A.
Both previously unavailable World Bank WDI requests returned HTTP 200. The release header
says `lastupdated=2026-11-11`. All eleven official period averages agree with the shipped
values to the shipped rounding. The largest absolute difference is about 0.000312
local units per US dollar, for Nigeria 2018. The [CSV](data/official-rate-check.csv) records
each comparison and the proposed disposition. WDI uses official/legally sanctioned
rates and its series metadata credits IMF IFS, so agreement checks the published values.
[WDI indicator](https://data.worldbank.org/indicator/PA.NUS.FCRF) · [Nigeria extract](https://api.worldbank.org/v2/country/NGA/indicator/PA.NUS.FCRF?date=2016:2023&format=json) · [Argentina extract](https://api.worldbank.org/v2/country/ARG/indicator/PA.NUS.FCRF?date=2019:2021&format=json)

## Control evidence for review

| Key | Scope for the annual grade | Source locator and verification |
| --- | --- | --- |
| N17 | NGN 2016 | IMF 2017 Article IV, CR17/80, printed pp. 6–7 / PDF pp. 11–12, describes the June regime change, continued restrictions and a period when the “parallel-interbank exchange rate premium has averaged about 50 percent”. Text checked. [IMF report](https://www.imf.org/-/media/files/publications/cr/2017/cr1780.pdf#page=12) |
| N19C | NGN 2017–19 | CBN *2019 Annual Report*, table 63, printed p. 334 / PDF p. 390. The image has separate “Interbank Rate”, “Bureaux de Change” and “I&E (NAFEX)” columns. The table covers each year and specifies April 2017 as the I&E fixing start. It is watermarked draft. IMF 2019 Article IV corroborates restrictions and multiple currency practices, including the pricing windows. [CBN table](https://www.cbn.gov.ng/Out/2020/RSD/CBN%202019%20ANNUAL%20REPORT-FINAL.pdf#page=390) · [IMF report](https://www.imf.org/-/media/files/publications/cr/2019/1ngaea2019001.pdf#page=12) |
| N21 | NGN 2020 | IMF 2020 Article IV, CR21/33, printed p. 8 / PDF p. 12, reports parallel premiums “between 13-31 percent since April”. Text checked. The chapter establishes a period with rationing and divergence within the year. [IMF report](https://www.imf.org/-/media/files/publications/cr/2021/english/1ngaea2021001.pdf#page=12) |
| N22 | NGN 2021 | IMF 2021 Article IV, CR22/33, PDF p. 11, says the parallel and BDC premiums “widened further” after the authorities stopped supplying BDCs in July 2021. Text checked. [IMF report](https://www.imf.org/-/media/files/publications/cr/2022/english/1ngaea2022001.pdf#page=11) |
| N23 | NGN 2022 | IMF 2022 Article IV, CR23/93, PDF p. 54, discusses the “complex exchange rate policy and multiple exchange rates”. The market chart and text on PDF p. 13 substantiate divergence. The sentence on p. 13 says “above 50 percent of the rate”, which is ambiguous as written. Prefer the chart and corroboration for magnitude. [IMF report](https://www.imf.org/-/media/files/publications/cr/2023/english/1ngaea2023001.pdf#page=54) |
| NW23, NC23 | NGN 2023 | World Bank June 2023 *Nigeria Development Update*, printed p. xii / PDF p. 13, image checked. It gives 465 (NAFEX) and 763 (parallel) NGN/USD in May. CBN *2023 Annual Activity Report*, printed p. 25 / PDF p. 35, confirms operational changes on 14 June and lifting restricted access to 43 items in the same reporting year. Its text was checked. The annual result includes the pre-reform period. [World Bank](https://documents1.worldbank.org/curated/en/099062623065078024/pdf/P17990608d087c05f0868f041fca331108b.pdf#page=13) · [CBN](https://www.cbn.gov.ng/out/2024/fmd/2023%20fmd%20annual%20activity%20report%20.pdf#page=35) |
| A19 | ARS 2019 | BCRA's 1 September A 6770 notice says approval is needed above “USD 10.000 por mes” for individuals. The 27 October A 6815 notice tightened access. Both HTML pages downloaded. The affected part of the annual period starts in September. [September notice](https://www.bcra.gob.ar/noticias/medidas-para-proteger-la-estabilidad-cambiaria-y-al-ahorrista/) · [October notice](https://www.bcra.gob.ar/noticias/adecuaciones-para-proteger-la-estabilidad-cambiaria/) |
| A20 | ARS 2020 | BCRA's 15 September release confirms the existing “cupo de 200 dólares mensuales vigente” and an additional tax prepayment. HTML downloaded and text checked. [BCRA notice](https://www.bcra.gob.ar/noticias/medidas-que-garantizan-divisas-para-la-recuperacion-economica/) |
| A22 | ARS 2021 | IMF Argentina CR22/92, printed p. 10 / PDF p. 15, refers to “strict capital controls” in its 2021 discussion, with further tightening described on PDF p. 10. Text checked. [IMF report](https://www.imf.org/-/media/files/publications/cr/2022/english/1argea2022001.pdf#page=15) |

Use the table to justify a conservative grade for each affected annual observation. The CBN draft
is evidence of the table and rate definitions. Treat its observed BDC benchmarks and the report's
press/fund-market examples as diagnostic. Check exact date and reuse rights before publishing
alternate series. Official IMF terms and restrictions are documented in the incoming report.
The original final CBN 2019 table, a redistribution licence for market data, and a complete
matched annual market series remain outstanding.

## Quantitative impact

Proposal: A → C for eight NGN (2016–23) and three ARS (2019–21) annual official rates. The
numeric change is zero and no new annual or market observations are proposed. For example the
2023 annual NGN benchmark gives USD 1.55 for NGN 1,000 and the 2019 annual ARS benchmark
gives USD 20.77 for ARS 1,000, both before and after the proposed rating change (**derived**).
The May 2023 matched NAFEX and parallel figures give USD 2.15 and USD 1.31 per NGN 1,000
(**derived**, `1000 / rate`). The derived premium from the rounded pair is 64.09%. The
World Bank prints 63%, an unresolved difference. Report the two clearly and omit an annual
band. Restrictions that only affected part of a year must be described as such, particularly
ARS 2019 and NGN 2023. The change improves reliability labelling while preserving the
official series; an overbroad note would imply controls were uniform across reforms and
transaction types.
