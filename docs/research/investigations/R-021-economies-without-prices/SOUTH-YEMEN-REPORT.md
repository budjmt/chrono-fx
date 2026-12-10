# R-021 · Aden price series source check

2026-12-09. At `844ba8c`, history `history-eadc6b0213b9` has annual YDD FX from 1965 through 1996 and no `YD` CPI key. The current `YE` price series starts in 1990. I downloaded and visually inspected three printed Aden tables, giving 22 published values over 15 distinct years, 1975–1989. The [candidate CSV](data/aden-price-candidates.csv) retains the source scales and duplicates by vintage.

## Evidence

| Publication and exact locator | Read from the image | Scope |
| --- | --- | --- |
| World Bank, *People's Democratic Republic of Yemen Agricultural Sector Memorandum*, annex 1, table 13, printed p. 47, PDF p. 57 | General Index 187 in 1975 and 274 in 1981, 1969 = 100. The source line credits the IMF and Central Statistical Organization. | Aden cost of living. A separate wholesale table appears immediately below. |
| ESCWA, statistical abstract E/ESCWA/STAT/87/27, table VIII-5, printed p. 68, PDF p. 100 | “Consumer's prices (Aden)”, General Index Number 73.8 in 1976 and 134.2 in 1985, 1980 = 100. | Aden consumer prices, distinct from the adjacent wholesale index. |
| ESCWA, E/ESCWA/ED/1999/3, annex table 21, printed p. 134, PDF p. 140 | Former PDRY (Aden) index 40.4 in 1985 and 41.9 in 1989. The heading gives 1992 = 100. The Aden row has no value for 1990–1996. | Historical city index. The same table has separate Sana'a and former North Yemen rows. The two original Statistical Abstract issues are identified in the footnote. |

[World Bank table](https://documents1.worldbank.org/curated/en/689531468340266401/pdf/multi-page.pdf#page=57) · [ESCWA 1987 table](https://digitallibrary.un.org/nanna/record/196973/files/E_ESCWA_STAT_87_27-AR.pdf?registerDownload=1&version=1&withMetadata=0&withWatermark=0#page=100) · [ESCWA 1999 table](https://digitallibrary.un.org/record/407749/files/E_ESCWA_ED_1999_3-EN.pdf#page=140)

The ILO's methods record gives the official title *Retail Price Index*, states coverage is households in Aden, identifies a government-employee household expenditure survey as the source of the weights, and says the weights were revised. Its base is 1969 and its collection is local to Aden. This is compatible with the World Bank title and original base. The record does not give a date for the weight revision or establish which published vintages it affects. [ILO methods and publication record](https://webapps.ilo.org/ilostat-files/SSM/SSM1/E/YE.html)

## Quantitative impact

Every tested same-currency inflation request for 100 YDD (1975→1981, 1976→1978, 1980→1985, 1985→1989, 1989→1990) currently returns `no-price-index`. Potentially, 15 distinct pre-unification city years could gain price evidence. Zero national observations or production years are proposed at this stage. Because the baseline requests returned no amounts, differences against the existing app are undefined. Within a source the illustrative calculation is `100 × later index / earlier index`.

| Years | Candidate equivalent for 100 YDD | Basis |
| --- | ---: | --- |
| 1975→1981 | 146.52 YDD | World Bank, 274 ÷ 187 |
| 1976→1978 | 111.86 YDD | World Bank, 217 ÷ 194 |
| 1976→1978 | 108.13 YDD | ESCWA 1987, 79.8 ÷ 73.8 |
| 1980→1985 | 134.20 YDD | ESCWA 1987, 134.2 ÷ 100 |
| 1985→1989 | 103.71 YDD | ESCWA 1999, 41.9 ÷ 40.4 |

Rebased to 1980 = 100 by dividing the published World Bank levels by 264 and multiplying by 100, the overlap differs by up to 2.40 index points in 1978. The 1976→1978 purchasing-power estimates differ by 3.73 YDD, or 3.34% relative to the World Bank result. The six shared years therefore warrant a vintage or methodology check before joining. The two ESCWA sources share only 1985. Their 1985 levels permit arithmetic rescaling but do not demonstrate continuity. In the 1999 table's own Aden row the 1986 percentage change is 0.8%. The displayed index levels imply about 1.0% from 40.4 to 40.8. Keep the released levels and growth row separate pending the original tables. A national join based on city values alone could erase geographic or price-basket differences.

## Disposition

Keep the three panels for local review at provisional tier B for historical transcriptions, with the geography stated. Any application as a national proxy would require a separate methodology and weaker grade. Check source and third-party data reuse terms before publication. The [external follow-up](DEEP-RESEARCH-PROMPT-SOUTH-YEMEN.md) asks for original Aden yearbooks, the weight or vintage change, missing early dates and the evidence for a regional scope. This task does not settle YDD→YER lineage.
