# R-004 · South Sudan and Ethiopia exchange-control verification

Checked 2026-12-09 against revision `844ba8c`, `history-eadc6b0213b9`. This is the second R-004
packet. The [Nigeria and Argentina pass](REPORT.md) has its own evidence and disposition.
[Filed Deep Research report](sources/deep-research-2026-12-09.md).

## Baseline and evidence

The shipped source is WDI PA.NUS.FCRF, official local units per US dollar, calendar period average,
tier A for all 31 scoped observations. A live [WDI API download](https://api.worldbank.org/v2/country/SSD;ETH/indicator/PA.NUS.FCRF?date=1999:2023&format=json&per_page=100)
returned 50 records (source 2, updated 2026-11-11). All 31 in-scope values agree to the shipped
precision. The licensed WDI values establish the official amount. The IMF publications below supply
regime evidence and selected comparisons. Use brief attributed facts, with any bulk reuse subject
to separate terms review.

| Years | Disposition | Evidence independently checked |
| --- | --- | --- |
| SSP 2018–2019 | Recommend C | IMF CR 19/153 Annex I §2, PDF p. 36, says the premium “peaked at about 120 percent in mid-2018”. Staff §§6–7 describe parallel-market pressures and allocation rules in 2019. [IMF CR 19/153](https://www.imf.org/-/media/files/publications/cr/2019/1ssdea2019001.pdf#page=36) |
| SSP 2020 | Recommend C | IMF CR 21/246 text fig. 1, printed p. 5, image checked. The parallel trace stays materially above the official trace during 2020. [IMF CR 21/246](https://www.imf.org/-/media/files/publications/cr/2021/english/1ssdea2021002.pdf#page=8) |
| SSP 2021 | Recommend C, transition year | The same page reports approximately 618 parallel and 184 official SSP/USD on 2021-03-30 and “convergence of the different exchange rates in the market since mid-August”. The 2024 retrospective also describes market unification in August. Use the first-hand dated account for the annotation. [IMF CR 21/246](https://www.imf.org/-/media/files/publications/cr/2021/english/1ssdea2021002.pdf#page=8) [IMF CR 24/160, PDF pp. 58–59](https://www.imf.org/-/media/files/publications/cr/2024/english/1ssdea2024001.pdf#page=58) |
| SSP 2022–2023 | Retain A in this packet | IMF CR 24/160 §5, PDF p. 13, reports “an average of below 5 percent during August 2021-December 2023”. Annex IV reports about 2.3% through October 2023. This is evidence for the review boundary. Individual dates can differ. [IMF CR 24/160](https://www.imf.org/-/media/files/publications/cr/2024/english/1ssdea2024001.pdf#page=13) |
| ETB 1999–2007 | Retain current disposition | No continuous annual evidence for regrading. The trade study's retrospective mid-period evidence and the separated legal leads in the incoming register merit review if specific years are reopened. |
| ETB 2008–2010 | Keep as candidates | IMF CR 08/264, PDF p. 10, reports that the premium “widened to 10 percent by mid-March 2008”. CR 10/339 fig. 1, printed p. 4, uses separate official and parallel lines and contains a sharp devaluation. Point and graphical evidence warrant a dated comparison before editing whole calendar years. [IMF CR 08/264](https://www.imf.org/external/pubs/ft/scr/2008/cr08264.pdf#page=10) [IMF CR 10/339](https://www.imf.org/external/pubs/ft/scr/2010/cr10339.pdf#page=5) |
| ETB 2011–2015 | Retain current disposition | The later monthly figure begins in 2010 and shows a smaller, varying early premium. Annual coverage and actual access for the early span still need a source audit. |
| ETB 2016–2017 | Recommend C, less precise boundary | IMF CR 25/189 fig. 1, printed p. 5, image checked. Premium persists through 2016–17 and varies around the 2017 devaluation. This supports a control-period reliability annotation. It supplies monthly premium evidence, with no raw calendar-year alternative rate. [IMF CR 25/189](https://www.imf.org/-/media/files/publications/cr/2025/english/1ethea2025003-source-pdf.pdf#page=6) |
| ETB 2018–2023 | Recommend C | IMF CR 20/29 PDF p. 62 gives “10.5 percent above the official rate in July 2018” and 36.7% in June 2019. IMF CR 25/189 printed pp. 4–5 and fig. 1 show persistent widening and a premium above 100% by November 2023. Calendar data and IMF fiscal averages have distinct periods. [IMF CR 20/29](https://thedocs.worldbank.org/en/doc/e1a54e9dc2dffc967c4dfb8c9096b51e-0630132024/original/Ethiopia-Article-IV-Jan-2020.pdf#page=62) [IMF CR 25/189](https://www.imf.org/-/media/files/publications/cr/2025/english/1ethea2025003-source-pdf.pdf#page=5) |

## Quantitative impact

12 annual grades would change A → C. The rate, numerical result and observation count would
have zero change in every scoped year. For example, 100 SSP in 2021 converts to 0.326419 USD
from the 306.355 annual rate. 100 ETB in 2023 converts to 1.831472 USD from 54.6009. Derived as
100 divided by the exact shipped annual rate. The impact is reliability and explanation.

The matched March 2021 SSP example shows why the label matters. The difference is 434 SSP/USD
or 235.87% of the official rate. Converting 10,000 SSP at those two dated prices gives 54.35
and 16.18 USD, respectively, a fall of 38.17 USD or 70.23%. These are derived point comparisons.
Using them as annual replacement rates would change the reference period and could degrade
accurate official conversions. The full year-by-year baseline and new proposed disposition are
in [the annual ledger](data/ssp-etb-annual-review.csv).

## Boundaries and failures

The local pass confirmed the facts used for the proposed grades. Other archive leads and dated
claims listed in the incoming report retain their recorded access status. Country-level AREAER
editions and matched annual parallel series are still missing. The SSP 2021 source prints
“September 1, 2020” in its later convergence paragraph. That sentence is not used to date the
transition or quantify the low-premium period. The retrospective ETB chart gives the 2016 boundary
less precision than the post-2018 evidence. Separately review 2024 Ethiopia and South Sudan if assigned.
