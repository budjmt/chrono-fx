# R-141 · The tax pengő

Codex, 2026-12-22. [Baseline](TASK.md) · [Checked records](data/sample.csv).
Use X-HUT (proposed, available), Hungary, 1946. Separate three operations.

1. **Reckoning.** [Ártörténet, daily indices, 2022-10-04](https://artortenet.hu/a-valos-es-hivatalos-adopengo-index-napi-ertekei-1946-ban/),
   table “Hivatalos API”, ordinary pengő per tax pengő. Use column three including date, never
   the reconstructed second column. The paragraph beginning “1946. július 9-étől” says
   “az adópengő hivatalos, majd kizárólagos valutává vált”. Before 1946-07-09 allow [documented local prices](HANDOFF.md#newspaper-cover-prices-around-the-reform) alongside an
   account or tax claim. After 1946-07-16 treat the official multiplier as accounting only.
   The source's discrepancy table compares seven dates. On 1946-07-13 use its Gazette
   “4500 B.-pengő” over the divergent archive figure. B for the legal unit, no CPI inference.
2. **Market.** [Ártörténet, gold and dollars, 2022-10-05](https://artortenet.hu/a-hiperinflacio-merteke-aranyban-es-dollarban/),
   “DOLLÁR AP-ben” (column five) per USD, private market, C. Keep 27 of July’s 31 figures
   on the existing X-HUP day calendar. Exclude the four Sunday fills as in
   [the daily source reader](../../../../scripts/data/sources/daily.ts#L54). The source prints
   “23.200.000” for 1946-07-14. Treat that as a fill, leaving the app date empty. Earlier business days have
   no direct AP quote in this table. The 12 overlapping ordinary quotes agree exactly with
   the app's raw ordinary series. The two markets are not interchangeable. On 1946-07-02
   the cells “1,0000E+17”, “5.000.000” and official “2,70E+10” give a **derived** 35% difference
   (100 × (5e6 × 2.7e10 / 1e17 − 1)). On 1946-07-13 the same calculation gives zero.
   Existing X-HUP estimates from 1946-07-14 remain D. No AP price comes from those estimates.
3. **Changeover.** [MNB, 70 Years of the Forint, 2016](https://www.mnb.hu/letoltes/mnb-70-years-of-the-forint-road-from-hyperinflation-to-price-stability.pdf#page=24),
   printed p. 22 (PDF 24, image checked), “200 million tax pengős, which then became equivalent to 1 new forint”,
   1946-08-01. [Ártörténet, AP inflation](https://artortenet.hu/az-adopengo-inflacioja/), column 4
   explanation “200 millió adópengőben”, fixing distinguished from implementation.
   [Money Museum, million note, description](https://www.penzmuzeum.hu/fedezd-fel/gyujtemeny/bankjegy-es-ermegyujtemeny/egymillio-adopengo-1946/)
   “1946. szeptember 30-ig használhatták”. Preserve use through 1946-09-30 as a note,
   without assuming unrestricted redemption throughout.

[Hungarian Statistical Review, special 15, 2012](https://www.ksh.hu/statszemle_archive/2012/2012_K15/2012_K15_001.pdf#page=4),
printed and PDF pp. 4–5, image checked. All six table anchors match including 1946-07-01
“7 500 000 000” and 1946-07-31 “2 000 000 000 000 000 000 000”. Reject p. 5 “1 Ft = 200 000 Tax Pengő.”
**Derived** 4e29 ordinary per HUF (history.lineage X-HUP) / 2e21 = 2e8, a thousand times the printed figure.

## Reproduce

Save the first two linked HTML pages as index.html and a-hiperinflacio-merteke-aranyban-es-dollarban.html
in .cache/research/R-141 (accessed 2026-12-22). Run `python3 -I docs/research/investigations/R-141-tax-pengo/data/check.py`.
The extraction checks all 212 daily factors and the committed monthly-77b433187735. Terms unknown
for the linked publications. Keep the tables for checking. Quote only the isolated facts with
attribution. A search for the implementing decree did not locate an open original for the full series.
