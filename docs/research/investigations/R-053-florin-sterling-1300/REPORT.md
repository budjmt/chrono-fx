# R-053 verification · The florin in sterling around 1300

Local check on 2026-12-08 at revision `844ba8c`, history `history-eadc6b0213b9`. See the [Deep Research report](2026-12-08-R-053-florin-sterling.md), [evidence register](data/florin-sterling-evidence.csv) and [app replay](data/check-florin-baseline.mts).

## London to the Roman Curia, 1305

The text of Pianigiani’s thesis, pp. 72–73, note 285, quotes the open letter dated at London on 5 October 1305. It specifies “fiorini d’oro di Fiorença” and “vintotto mar. di ster.” The contract pairs 28 marks sterling received in London with 120 Florentine gold florins due at the Roman Curia on presentation. Part of the consideration is associated with 6 July in the letter. Record the ratio as the aggregate of a contract with timing and settlement terms. The later redemption is attributed to Bigwood and Grunzweig, vol. I, p. 24, entry 73. That record and the letter’s transaction pages were unavailable for direct comparison. [Pianigiani, §V.2](https://www.academia.edu/37997554/I_Gallerani_Una_compagnia_mercantile_e_bancaria_senese_nei_secoli_XIII_e_XIV_docx).

The image of the contents of Cella’s 2009 edition confirms the London date, letter type, and p. 290 opening locator. The wording and amounts were checked in the thesis text only. The edition preview stops before the transaction pages. The Belgian State Archives inventory, Varia D, p. 23, no. 166, lists London Gallerani accounts and letters. This identifies a candidate bundle. Cella’s p. 61 description and archival concordance from p. 363 are the next route to establish the item. The Aberystwyth PDF request returned HTTP 403. Its indexed text and the incoming report give Bigwood and Grunzweig, vol. I, p. 265, as an alternate edition lead. No reuse permission was established for either modern edition or the archival image. [Cella, contents](https://www.asstor.it/wp-content/uploads/2013/09/gand.pdf#page=5), [Ghent inventory](https://agatha.arch.be/data/ead/BE-A0514_107968_106568/annexes/BE-A0514_107968_106568_dut.ead.pdf#page=23), [Bigwood and Grunzweig library record](https://ci.nii.ac.jp/ncid/BA02703570).

Bell, Brooks and Moore give the Gallerani’s earlier London-to-Curia quotes as “5¾ florins per mark sterling” on 21 May and 14 June 1305, and “4½ florins per mark sterling” on 7 June. The accepted manuscript page was visually checked. It identifies this as a sample of individual bills and reports different terms for different customers. This is scholarship-backed evidence from distinct contracts on the same route and in the same company. The precise florin mint and settlement terms in these records remain unverified. The manuscript is under the repository’s copyright terms. [Bell, Brooks and Moore, accepted manuscript p. 6](https://centaur.reading.ac.uk/35341/1/35341.pdf#page=6).

The UK Data Service study guide p. 4 confirms the mark was “13s 4d, or two-thirds of £1” and warns that *florin* could be a generic name for a gold coin. Its circa-1299 comparison through a French coin leaves date, mint and transaction basis unresolved. It remains a lead, alongside the 1304 entry 58 and other sources listed in the incoming report. No independently verified 1290–1310 market series was established. [UKDS study guide, p. 4](https://doc.ukdataservice.ac.uk/doc/6880/mrdoc/pdf/guide.pdf#page=4), [incoming source register](2026-12-08-R-053-florin-sterling.md).

## Quantitative impact

Both same-year app routes, `itc` and `metal`, give **£0.118258496 per `X-XFF`** in 1305, tier C. The letter’s derived contractual amount is 28 × (2/3) ÷ 120 = £7/45 per florin, equivalent to 37⅓ old pence or 45/7 florins per pound. The Bell comparisons invert their quoted florins per mark and multiply by £2/3 per mark. Compare 1305 with 1305. The shipped 1300 result is £0.109498594, so comparing it with the 1305 letter would give 42.06%, which includes the change in the app between those years. [App replay](data/check-florin-baseline.mts).

| 1305 comparison | Derived GBP per florin | Difference from app per florin | Percentage |
| --- | ---: | ---: | ---: |
| 5 October letter, Florentine florin | £0.155556 | +£0.037297 | +31.54% |
| 21 May and 14 June, mint unverified | £0.115942 | −£0.002316 | −1.96% |
| 7 June, mint unverified | £0.148148 | +£0.029890 | +25.27% |

At the letter’s contractual equivalent, 100 Florentine florins represent **£15.56**, compared with **£11.83** on the 1305 bullion route, a difference of **£3.73**. This adds one dated contractual benchmark and three supporting bill dates in the evidence register, with **zero additional app observations**. The difference measures a contract against a metal equivalent. It cannot establish a general bullion-model error or annual accuracy gain. Applying any single quote across 1305 could misstate other deals, as the earlier bills illustrate.
