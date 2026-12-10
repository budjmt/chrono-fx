# R-044 · English penny around Edgar's reform, 940–988

Checked 2026-12-09 against revision `844ba8c` and `history-eadc6b0213b9`.
[Filed Deep Research report](sources/deep-research-2026-12-09.md).

## Original observations

Metcalf and Northover (1986), *British Numismatic Journal* 56, Table of Analyses
pp. 52–55 (PDF pp. 18–21), was inspected from the publisher scan. The Ag column is elemental
silver. The separate quoted “silver” column sums Ag, Pb and Au. Samples are small polished
areas of surviving coins, with the authors' method averaging three readings per coin.
Use specimen IDs to join the facing pages and exclude halfpenny 444 from whole-penny estimates.
[BNJ assay scan](https://www.britnumsoc.org/publications/Digital%20BNJ/pdfs/1986_BNJ_56_5.pdf#page=18)

| Issue | Assay samples and checked elemental Ag, % by weight |
| --- | --- |
| Edgar, Circular, Oxford and Wallingford | 408, 409, 411, 412, 413. Range 53.45–67.17, median 57.36, n = 5. |
| Edgar, Reformed, Oxford, Shrewsbury and Wallingford | 418, 419, 421–423. Range 95.07–96.09, median 95.71, n = 5. |
| Edward the Martyr and Æthelred First Small Cross | 426–432. Range 92.15–95.94, median 94.13, n = 7. |
| Æthelred First Hand whole pennies | 17 coins including Winchester 449 and 450, 94.64 and 96.36. Pooled range 90.12–96.36, pooled median 94.64. |
| Æthelred Second Hand | 454, 456–464. Range 89.00–94.97, median 91.22, n = 10. |

Forbes and Dalladay (1960–61), Table II printed p. 86 (PDF p. 5), was inspected from
the publisher scan. Its figures for coins 3–6 are 80.3, 77.8 (c. 950, Chester area),
85.5 (c. 970, Chester), and 94.4 (c. 985, London), percentages of the metallic portion.
Chester's c. 970 comparator demonstrates regional variation in the pre-reform material.
[Independent BNJ Table II](https://www.britnumsoc.org/publications/Digital%20BNJ/pdfs/1960_BNJ_30_10.pdf#page=5)

Lyon, *Minting in Winchester*, facsimile 2023 of the 2012 edition, §viii p. 17
(PDF p. 59) and Table 9 p. 39 (PDF p. 81), were inspected from the publisher images.
The table gives both the weight-bin totals and the overall totals with damaged,
fractional and `wnr` (weight not recorded) entries. The median uses the former totals
below. Lyon dates Edgar's reform to “c.973” and gives separate distributions by issue
and variety. Fitzwilliam 217562 corroborates a single reform-type surviving gross
weight in Southampton, in its `Components of the work` field, “Weight 1.52 g”.
The browser retrieved the object page after the shell HTTPS request failed certificate
verification. No TLS settings were changed.
[Lyon p. 17](https://www.archaeopress.com/Archaeopress/download/9781803270128#page=59)
[Lyon Table 9](https://www.archaeopress.com/Archaeopress/download/9781803270128#page=81)
[Fitzwilliam object 217562](https://data.fitzmuseum.cam.ac.uk/id/object/217562)

| Winchester group | Median gross g | Quartile range g | Weight-bin n / overall total |
| --- | ---: | ---: | ---: |
| Edgar Circumscription Cross | 1.42 | 1.33–1.47 | 24 / 34 |
| Edgar Reform Small Cross | 1.55 | 1.46–1.61 | 30 / 34 |
| Edward / Æthelred Small Cross | 1.47 | 1.40–1.51 | 16 / 16 |
| First Hand a | 1.63 | 1.59–1.66 | 59 / 60 |
| First Hand b | 1.48 | 1.43–1.54 | 73 / 84 |
| Second Hand | 1.40 | 1.34–1.55 | 58 / 61 |

## Quantitative impact

The shipped `X-XEP` silver route spans 940–988 by interpolating between nearby anchors.
Same-year app replays at the dates below all returned E. Convert the output from troy ounces
to grams using `31.1034768`. The calculated scenarios multiply 100 by the Winchester gross
median and the separate sample's median Ag fraction. They quantify sensitivity to the
evidence. They have no paired weight and fineness observation and do not represent a country
mean or a change to the app.

| Example, 100 pennies | Shipped g fine Ag | Scenario g fine Ag | Absolute difference | Percentage |
| --- | ---: | ---: | ---: | ---: |
| 959, pre-reform type | 150.754 | 81.451 | −69.303 | −45.97% |
| 972, pre-reform type | 152.539 | 81.451 | −71.087 | −46.60% |
| 973, Edgar reformed | 152.677 | 148.350 | −4.326 | −2.83% |
| 975, later Small Cross | 152.953 | 138.371 | −14.582 | −9.53% |
| c. 979, First Hand a | 153.508 | 154.263 | +0.755 | +0.49% |
| c. 979, First Hand b | 153.508 | 140.067 | −13.441 | −8.76% |
| 988, Second Hand | 154.764 | 127.708 | −27.056 | −17.48% |

The roughly 46% lower pre-reform scenario combines a Winchester weight with Oxford/Wallingford
assays. Using the Chester specimen's 85.5% instead with the same weight would give 121.41 g,
illustrating how mint differences affect the estimate. Even the narrower post-reform scenario
uses unmatched samples. The present route already returns a value, so narrower issue estimates
could improve accuracy and provenance while adding zero previously unavailable calendar
observations. A new national point or an exact effective day could degrade the route close to
the reform and in earlier or later correctly modelled spans.

## Remaining evidence

The 940–958 and pre-reform regional panels remain too patchy for a national anchor. Match
SCBI specimens 408 and 418 to the catalogue weights and test how issue and mint definitions
map to the app's one English penny. The illustrated assay and metrology publications are
publicly accessible. Their terms do not establish bulk redistribution rights. Retain limited
derived summaries with attribution and obtain a rights decision before importing tables.
The remaining catalogue matches, 797–850, 1088–1128 and pre-1209 prices stay open
as separate packets. The [evidence CSV](data/early-penny-anchors.csv) contains
review scenarios only.
