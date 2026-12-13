# R-050 · Byzantine wheat evidence from Table 5

Verified on 2026-12-09 against commit `844ba8c` and history `history-eadc6b0213b9`.
The wheat packet is ready for review. Its evidence supports dated, local context and a clearer label for the existing benchmark. The broader Byzantine and Merovingian brief remains open. [Filed report](sources/deep-research-2026-12-09.md)

## Table and source checks

I rendered and inspected Morrisson and Cheynet's Table 5 in the cached Dumbarton Oaks volume. Printed pages 822–828 are PDF pages 936–942 counting from 1. I matched the visual row counts to the incoming IDs. In order they are 15, 14, 12, 16, 15, 17 and 12, totalling 101 price records under the report's grouping convention. The 101 IDs track a printed inventory. Independent transaction counts would require tracing the underlying documents. The [review CSV](data/byzantine-merovingian-evidence.csv) preserves the incoming screening judgments and identifies the next decision for each record. Full cell-by-cell primary collation remains open. Cached volume SHA-256 is `8b248d3893b270eb498ade6a1ef49fb9f02136547038bc52a29879d9e464d060`. [Dumbarton Oaks volume](https://archive.org/details/laiou-economic-history-of-byzantium)

| Record | Checked evidence | Disposition |
| --- | --- | --- |
| 822-02, Edessa 494 in the table | Page 822 gives an abundance price in nomismata. Wright's translation, §XXVI, p. 17, gives “thirty modii of wheat were sold at Edessa for a dinar”. | Retain the local abundance report in its native units. Preserve the date difference in the incoming report. The dinar's equivalence to a solidus and the local volume remain unresolved. |
| 822-12, Constantinople 766/767 | Page 822 gives 60 modioi for one nomisma, attributed to Nikephoros, p. 160. Footnote 15 reports competing explanations of the cheapness. | Exceptional local event. The publicly retrievable Mango file was a two-page preview and did not reach ch. 85. |
| 822-15 and 823-01, Constantinople 960 | Page 822 prints four modioi and ¼ nomisma in the normalised column. The next page gives eight and marks the normal comparator. Both cite Symeon Magister p. 759. | Keep the two quantities and their contexts separate. Direct edition still needed. |
| 823-07, Miletos 1073 | Page 823 gives 12 modioi and one nomisma, Patmos 2:20. | Retain as documentary valuation pending the underlying deed and transaction context. |
| 824-03, Crete 1271 | Page 824 prints ten mouzouria and one hyperpyron. The source cell says *Scardon* and footnote 23 points separately to work on Cretan prices. | Hold for the deed or edition, local measure and monetary identity. |

[Wright's Joshua translation](https://www.tertullian.org/fathers/joshua_the_stylite_02_trans.htm) · [Mango preview](https://external.dandelon.com/download/attachments/dandelon/ids/DE006228AB593D10AD553C1257A3600440037.pdf#page=1)

The rendered pages confirm the unresolved Scrimula numbers (824-11, p. 824), the local Cyprus ordinance and its separate normal-price premise (825-03, p. 825 n. 26), and the Chios governor's provisioning purchase (827-13, p. 827 n. 35). The 1398 *Romania* label is historical. On p. 828 the second and third 1402 lines have blank source cells, and two of the 1436 lines give the same Badoer locator. Keep the blank attributions and potential duplication visible until the underlying works are checked. The chapter's normalised column is the authors' reconstruction. [Printed pages 824–828](https://archive.org/details/laiou-economic-history-of-byzantium)

Table 3 p. 817 gives 17.084 litres for the small modios and approximately 322.3 litres or 18 small modioi for the large one. Derived, 18 × 17.084 is 307.512 litres. The printed 322.3 litres exceeds that by 14.788 litres or 4.81%. The *politikos* and Pera note is on p. 828. The existing 800–1070 price uses the small measure and the normal Constantinople benchmark in the discussion on p. 830. The incoming report identifies a competing historical measure interpretation requiring source and unit review. Do not carry either large-measure conversion into the app from Table 3 alone. [Dumbarton Oaks volume](https://archive.org/details/laiou-economic-history-of-byzantium)

## Quantitative impact

I replayed one `X-XRS` to `X-XWT` at the same year in the current conversion engine. The `wheat` and `cti` requests gave the same results in this check.

| Years checked | Current result |
| --- | --- |
| 494 | 3.254170297 hL, tier E. The route uses a gold–silver bridge and Harper's Egyptian wheat evidence. |
| 766, 767, 799, 1073 | No historical rate. |
| 800, 935, 960, 1070 | 2.05008 hL, tier C, using the Constantinople benchmark. |
| 1271 | The solidus currency entry is outside its validity dates. |

The proposed documentation clarification changes each successful conversion by 0 hL and 0%. It adds zero conversion-ready observations. One primary narrative price can be retained in native terms, with five candidate records screened in the incoming packet. To show why promotion would be risky, using 17.084 L per unit would turn 60 modioi into 10.2504 hL. That would change a current absence to an exceptionally cheap local observation, for which a percentage difference is undefined. For 960 the eight-modioi comparator would give 1.36672 hL, down 0.68336 hL or 33⅓% from the current benchmark. The four-modioi entry would give 0.68336 hL, down 1.36672 hL or 66⅔%. These are sensitivity calculations using an assumed common measure. The Edessa quote and today's Egyptian inference cannot be directly compared without equating currencies and volumes. None of these sensitivities justifies replacing the baseline.

## Rights and remaining evidence

The linked Archive.org record describes a publisher-contributed edition with CC BY-NC-ND 4.0 metadata. Treat the rendered publication as research evidence. Verify permissions for any extracted dataset separately. Wright's 1882 translation predates US copyright restrictions on that original edition. Do not bundle the scans. The cached Nessana preview also did not supply the primary documents needed to settle dates and fiscal context. Direct Symeon, Patmos and Scardon witnesses still need checking. The remaining R-050 gold and wage packets are independent of this verification.

## Second packet, 2026-12-13: gold coins, the stavraton and a later wage

[Full report](2026-12-13-gold-report.md). Measured finenesses (Morrisson's Table 5; Grierson's DOC 3 Table 3, p. 40)
close the solidus's gaps of 1034–1041 and 1056–1058 and show the coin at 4.20 g of gold from the 680s, not 4.48 g.
DOC 5's weights and Morrisson and Cheynet's Table 2 lower the hyperpyron after 1092, by 24% for 1304–1352. DOC 5
gives the stavraton's weight and fineness (ca. 8.5 g, later ca. 7.2 g; 90–95.5% silver). Merovingian gold remains
open: the 2010 assay paper is on Persée, which disallows automated access.
