# R-036 · Verification of English prices before 1330

2026-12-08 · [Incoming report](R-036-english-prices-before-1330.md) checked against revision `844ba8c` and `history-eadc6b0213b9`. [Direct Rogers transcription](data/rogers-annual-wheat.csv) and [seven-decade comparison](data/medieval-english-price-check.csv).

## Rogers's original wheat table

The public 1866 Rogers volume I scan downloaded successfully. Printed pp. 226, 228 and 230 (PDF pp. 244, 246 and 248), Table I, were visually checked. They supply 71 annual wheat averages from 1259 through 1329 and exact calendar-decade comparisons for all seven requested blocks. Page 225 explains that the table presents the annual price, the number of entries and the number of localities. The fractions are parts of a penny. For this comparison the price expresses the quarter on Rogers's convention, and `pence = 12 × shillings + pence component`. No modern weight equivalent is needed to compare the ratios. For example, 1260 is 4s 9d = 57d, 1294 is 9s 1⅛d = 109.125d, and 1329 is 6s 6⅝d = 78.625d. The 1259 value is a single year. Civil or source accounting-year conventions and the effect of place/sample variation still need separate study. [Rogers method, p. 225](https://archive.org/download/cu31924013979244/cu31924013979244.pdf#page=243), [Table I pp. 226](https://archive.org/download/cu31924013979244/cu31924013979244.pdf#page=244), [228](https://archive.org/download/cu31924013979244/cu31924013979244.pdf#page=246) and [230](https://archive.org/download/cu31924013979244/cu31924013979244.pdf#page=248).

| Years | Rogers mean d./quarter | Rogers index | App index | Rogers difference from app |
| --- | ---: | ---: | ---: | ---: |
| 1260–69 | 54.9500 | 67.176 | 69.316 | −3.09% |
| 1270–79 | 69.3625 | 84.795 | 85.781 | −1.15% |
| 1280–89 | 59.1125 | 72.265 | 77.699 | −6.99% |
| 1290–99 | 75.3250 | 92.084 | 88.282 | +4.31% |
| 1300–09 | 64.5500 | 78.912 | 85.539 | −7.75% |
| 1310–19 | 95.8250 | 117.145 | 110.878 | +5.65% |
| 1320–29 | 81.8000 | 100.000 | 100.000 | 0.00% |

Each series uses its own arithmetic 1320–29 mean as 100. The table aggregates the ten annual values equally, with no additional weighting by number of records. The sample sizes vary. Derived, £100 for the 1260s wheat mean costs `100 × 81.8 / 54.95 = £148.86` at the 1320s wheat mean. The shipped household-price reconstruction gives £144.27 for the corresponding decade-level comparison, £4.60 or 3.19% less on the shipped denominator. Using the original wheat series as a proxy for all items would change a broader-basket result. The original Rogers rows constitute a new verification artifact, with no newly covered price years for the app.

## What the Clark comparison tests

The [builder](../../../../scripts/data/sources/allen-unger.ts#L430) filters Allen–Unger to Clark-associated records, shares each of seven group weights across its constituent items and fits log prices to item and year levels. Among 22 configured series there is wine and cider in the drink group, with no direct ale, meat or rent series. Wine or cider coverage does not make the basket representative by itself. Because Clark's later work used Rogers and Farmer inputs, the Rogers benchmark is a direct published source check with overlapping provenance, and not an independent validation of the whole basket.

The downloaded Clark 2009 draft, Table 27 PDF p. 73, was visually checked for its distinct cost-of-living and domestic-expenditure columns. Anchored to 1320–29, the cost-of-living differences relative to the app range from about −1.67% to +5.22% in the six earlier matched decades. The 1310s are lower, while most other earlier decades are higher. The same anchoring on domestic expenditures gives −2.57% to +7.00%. This test does not reproduce a consistent 11–20% level difference. The builder comment's earlier Bank of England comparison may use different index, anchor or vintage. Reproduce that exact comparison before changing its numerical claim. The observed sign changes in the wheat and broader-index comparisons support keeping the missing-category explanation as a hypothesis. [Clark Table 27](https://www.econ.ucdavis.edu/faculty/gclark/papers/Macroagg2009.pdf#page=73).

## Decision and next acquisition

Keep tier D and the shipped early price levels for now. The cross-check improves source evidence and confidence in the scope of the claim. It does not justify a grade promotion or a replacement price level. Archive.org supplied the original Rogers volume I and author-hosted Clark PDFs downloaded. The 1866 text is historical public-domain material. Clark's tables and any Bank of England compilation remain check-only given the project decision and unverified data reuse terms. Farmer's original vol. II chapters and the detailed Rogers vol. II transaction and non-grain tables remain next acquisitions. Corpus deduplication and category-level sensitivity are required to test meat, ale and rent directly. The 1209–58 and 1330–1498 periods remain open. The downloaded Rogers file SHA-256 is `b7abb8806d7c4f64e5f5f0d77f7b55361fdb3c0cfee07f1c9a3677aef952068c`.
