# R-038 · Osaka silver-factor verification

Codex, 2026-12-08. Checkout `844ba8c`, `history-eadc6b0213b9`. This is a local check of the data-access blocker in the [received report](2026-12-08-R-038-ryo.md#2-osaka-ryo-source-audit-and-silver-denomination). The transition and coin evidence remain under review.

The exact `Osaka Ryo` rows are present in the repo's ignored cache, `.cache/sources/allen-unger-currencies.tab`, SHA-256 `232ec1710838d88131fb95058bf541a89d30edd853c7a327fdf1613a4277cbf0`. Its download route is [DANS file 183975](https://ssh.datastations.nl/api/access/datafile/183975?format=original). The CSV has 265 distinct `Osaka Ryo` years, all with `Unit=gram` and `Metal=Silver`. For all 265 `Notes=NA` and `Interpolated=FALSE` and `Constructed=FALSE`. The row flags alone cannot establish annual historical observations because the values repeat on a regime basis.

The [Osaka 1600–1650 upstream workbook](https://gpih.ucdavis.edu/files/Osaka_1600-1650.xls) downloaded directly and was checked with xlrd. Its notes identify Kimura's 1987 Pacific price study and the Bank of Japan website. `conversions!A8` gives “1 ryo=4.3 monme (Chogin)” and `A31:A33` supply the three assumed fine-silver contents per monme of chōgin. `A9` separately says “1 koban=1 ryo”. The following arithmetic reproduces all observed factor levels.

| CSV periods | Numeric years | CSV g Ag per Osaka ryō | Derived workbook conversion |
| ----------- | ------------: | ---------------------: | --------------------------- |
| 1600–1690   |            91 |                12.9000 | 4.3 × 3 g Ag per monme      |
| 1691–1706   |            16 |                 8.0625 | 4.3 × 1.875 g Ag per monme  |
| 1707–1710   |             0 |                      — | Blank span in the CSV       |
| 1711–1868   |           158 |                 3.2250 | 4.3 × 0.75 g Ag per monme   |

The first selected CSV record (one-based, including header) is 19751 for 1600 and the last is 20015 for 1868. The GPIH workbook's later regime wording does not establish the exact first years chosen by Allen–Unger. [Lindert's published methodological appendix, printed p. 38](https://hias.hit-u.ac.jp/wp-content/uploads/2021/09/HIAS-E-35R.pdf#page=39) confirms the same three silver-per-monme assumptions for price comparisons. It is from the same compilation family.

The separately retrieved [Mitsui Bunko workbook](https://gpih.ucdavis.edu/files/Japan_1710-1871.xls) uses 3.75 g pure silver per silver monme throughout according to `Sources and conversion!A45`. It then explains the competing assumptions in A47:A55 and A65:A73. Its data cannot be spliced into the Osaka silver factor without first confirming the source denomination and resolving this difference.

**Quantitative impact.** The factor would give 129 g Ag for 10 accounting ryō under the 1600 convention, and 32.25 g after 1710. The latter is exactly one quarter of the former. It remains a conversion used in a price compilation. The received report independently identifies a later official tariff of 50 silver monme per gold ryō from 1609 and separate surviving gold koban assays. If one held the same illustrative 3 g fine Ag per monme assumption in both calculations, the 50-unit tariff would yield 150 g Ag per ryō, 11.63 times the compilation factor. Treat the comparison as a material warning about the unresolved historical equivalence. Do not use the CSV as metal mass, market exchange or a tariff without reading Kimura's cited passages. Zero new app observations proposed. Reuse of the GPIH worksheets remains unresolved. The old BOJ URL is a source citation, not a checked current basis for a general ryō ratio.
