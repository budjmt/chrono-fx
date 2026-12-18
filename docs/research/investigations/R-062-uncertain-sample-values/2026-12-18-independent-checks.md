# R-062: the 32 replayed samples, checked

**Claude Code, 2026-12-18**, against the app at `f59b0042`. The [first pass](REPORT.md) showed that these samples give a result. This checks whether the
result is right. **No wrong value was found, and no data changes.**

Figures are units per US dollar. "Other file" is a source other than the one the app uses for that year, read with the repository's own loaders. Products and
quotients are **derived**. The World Bank, BIS and Clio Infra can share an origin, so their agreement rules out errors of handling better than errors at source.

## Checked against another file

| Sample            | App           | Check                                                                                                                              |
| ----------------- | ------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| AFN 2022          | 90.5426       | World Bank's Atlas factor, 88.53: 2% lower                                                                                         |
| BAN 1996          | 150.477       | Atlas factor for the later mark at par with the Deutsche Mark, 1.5048, × 100                                                       |
| GWE 1975          | 25.5432       | BIS and Clio Infra, 0.39297 in CFA francs, × 65. The World Bank's 214.31 is the CFA franc's own rate                               |
| GWP 1996          | 26,373.4      | BIS, Clio Infra and the Atlas factor, 405.745, × 65. The World Bank's 511.55 is the CFA franc's own rate                           |
| DDM 1968          | 4             | BIS, 2.0412 in euros, × 1.95583 = 3.992: par with the Deutsche Mark, the official fiction the app rates D                          |
| DDM 1975          | 2.46029       | BIS, 1.25952 × 1.95583 = 2.4634                                                                                                    |
| DDM 1985          | 2.94397       | BIS, 1.50339 × 1.95583 = 2.9404                                                                                                    |
| YUM 2001          | 66.9137       | BIS, 66.417; Clio Infra, 66.914                                                                                                    |
| ZWL 2023          | 3,509.17      | BIS, 3,509.17. Official rate only, hence D                                                                                         |
| IRR 1992          | 600           | The World Bank's alternative factor. The official rate, 65.57, is in BIS, Clio Infra and the World Bank: a different rate, and the app's choice is recorded |

## Checked against a peg or parity

| Sample            | App                       | Check                                                                                                                  |
| ----------------- | ------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| INR 1901          | 3.07314                   | Clio Infra's own 15.045 rupees to the pound, against the 15 used                                                       |
| THB 1937          | 2.21175                   | 11 baht to the pound × the pound's rate = 2.2251: 0.6% higher. The League's index, 60.4, was re-read (PDF page 216)    |
| ISJ 1926          | 4.55918                   | 22.15 krónur × the pound's rate, the peg the app cites                                                                 |
| X-EAS 1924, 1925, 1935 | 4.53106, 4.14228, 4.08056 | 20 shillings × the pound's rate, the peg the app cites                                                            |
| X-JMP 1940        | 0.261907                  | The pound's own rate, the peg the app cites                                                                            |
| CUP 1916, CUC 2020 | 1                        | Official par with the dollar, as the app cites                                                                         |
| VEB 1890          | 5.18403                   | The gold franc's parity, as the app cites                                                                              |
| VEB 1929          | 5.20398                   | Clio Infra's 25.27 is per pound; divided by the pound's rate. Near the gold franc's parity                             |
| X-DZR 1911        | 5.18672                   | Par with the French franc, as the app cites                                                                            |
| X-FIR 1879, 1909  | 5.19718, 5.20749          | Clio Infra's 25.218 and 25.376 per pound; the markka was the gold franc's equal, and both are within 0.6% of its parity |
| CAD 1870          | 0.868992                  | Clio Infra's 4.8527 per pound is 1.0013 in gold dollars. The app's figure is per paper dollar, as its note says        |
| MAF 1946          | 118.906 in the first pass | 118.92 since the Federal Reserve's average replaced Clio Infra's                                                       |

## Checked by re-reading the source

- **MAF 1943, 50.** League of Nations, _Statistical Year-Book 1942/44_, PDF page 207: "a rate of 300 francs to the £ (75 francs to the $) was fixed in November 1942
  in French North Africa, but it was reduced in February 1943, to 200 francs to the £ (50 francs to the $)" (the scan's text has "I" for the last "$").
- **X-DZR 1942, 43.8.** The same page has "(43.80) fr." for the franc.

## One source only

- **YUD 1989**, **YUN 1991** and **YUR 1992** rest on the UN's rate or on a published graph of the black market. No other file has them. They are rated D and say so.
- **ZWG 2025** is the World Bank's official rate (A). Its Atlas factor, 31.80, is a three-year average and not comparable.

## The other six

BHD 1965, SUR 1991 and DKK 1874 were integrated on 2026-12-09 and 2026-12-10. BAD 1993 is with R-028 and ZWR 2008 with R-026.
