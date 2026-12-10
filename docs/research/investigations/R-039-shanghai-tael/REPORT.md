# R-039 · Shanghai tael provenance and metrology

Checked 2026-12-09 against revision `844ba8c`, `history-eadc6b0213b9`.
[Filed Deep Research report](sources/deep-research-2026-12-09.md).

## The 1857 rate is a sterling cross

The shipped currency is `X-CNT`, valid 1843–1933 in the catalog. Its FX starts in 1857 with
0.605155 taels/USD at C and continues with 0.670773 in 1858. The source segment is
`clio-gbp`, with the note “From the rate to the pound sterling, and the pound’s to the dollar.”
The builder in `scripts/data/build-history.ts` multiplies Clio's China figure by the GBP-per-USD
rate. `CLIO_POUND` in `scripts/data/curation.ts` maps the China row to `X-CNT` from 1857.
The cached Clio sterling workbook v3, first worksheet, row key `geacron/274` (China,
1700–1919), gives MZ (1857) = 2.952 local units/GBP and NA (1858) = 3.269.
Clio's USD workbook lacks these early cells. The cached BIS WS_XRU monthly series
(`REF_AREA=GB`, `CURRENCY=GBP`, months 1857-01 through 1857-12) supplies the other leg.
The shipped annual build excludes the October value 0.112063 under the GB monthly correction in `curation.ts`.
The simple mean of the remaining 11 months is 0.204998181818 GBP/USD. Multiplying by
2.952 gives 0.6051546327, which rounds to the exact shipped 0.605155. For 1858,
3.269 times the rounded shipped 0.205192 GBP/USD gives 0.670772648 and rounds to 0.670773.
The historical Shanghai bill tenor, quote handling, print source and exact payment
instrument remain a primary-source question.
[Clio Infra sterling release, CC0 1.0](https://doi.org/10.34894/5NLBWR)
[BIS WS_XRU](https://data.bis.org/topics/XRU)

The cached Allen–Unger currency table has a concrete 1857 row with `Geography=Shanghai`,
`Market=Qing`, `Variety=Tael`, `Name=Shanghai Tael`, `Factor=37.3`, `Unit=gram`,
`Metal=Silver`, both `Interpolated` and `Constructed` false. The upstream source field
identifies a 2005 dissertation whose stated subject period is 1000–1770. The row labels
it Shanghai, while its note field is `NA`. The gross versus fine basis and applicability
in 1857 remain unverified. Keep release and upstream terms in review before reusing it.
[Allen–Unger release](https://doi.org/10.17026/dans-zsu-xavf)

## Institutional evidence and a newly recovered workbook

The Shanghai gazetteer chapter 16 §1, PDF p. 127, was checked from the page image. Its two
paragraphs distinguish physical silver and an accounting convention. It reports that foreign
trade previously used Spanish dollars and “咸丰七年起货币收付一律采用规元为记账单位”,
dating adoption of guiyuan reckoning to 1857 in that context. It also mentions local bean-trade
reckoning before the port opened. Leavens (1939), *Silver Money*, pp. 92–94 (PDF pp. 110–112), was checked from the
page images after the scan produced almost no searchable text. Page 93 gives
`565.65 × 0.935374 × 0.98 = 518.512 grains`, derived as 33.5990 g fine.
The terms are the physical Chauping weight tael, the standard fineness and the
accounting convention. Page 94 restricts the exact definition to certified sycee.
Leavens dates first definite publication of the figure to Kann in 1927. Page 92 dates
adoption of the Shanghai tael to 1857, with the exact applicability of the later figures
to the opening year still requiring evidence. The downloaded parliamentary vol. 62
omnibus contains catalogue and subject entries for paper 287. It did not yield the
original p. 79 dispatch in this pass.
[Shanghai gazetteer](https://www.shanghai.gov.cn/shanghai/newshanghai/%E4%B8%8A%E6%B5%B7%E9%80%9A%E5%BF%97.pdf#page=127)
[Leavens, printed p. 93](https://cowles.yale.edu/sites/default/files/2022-09/m04-all.pdf#page=111)

The Figshare DOI response was empty in the local download. The public API and file endpoint
worked. The retrieved `Figures and Tables.xlsx` matches the supplied MD5
`638b997aeaa37582cc58d8551cb314c7`. In its third worksheet, Appendix Figures 15–16,
the London–Shanghai `Spot Exchange Rate` row is labelled dollar per pound until May 1853,
then tael per pound. The May 1853 cell is blank. This conflicts with treating every point
before 1857 as the same commercial accounting unit that the gazetteer dates to 1857.
At 1857 the mean of the 11 populated monthly figures is 2.987571 tael/GBP, 0.035571 or
1.205% above Clio. This is an unweighted partial-months check with a missing February and
unestablished quote comparability. It cannot substitute for the Clio value. The Figshare
version metadata supplies no licence value. Keep the workbook in the cache and use it for
checking while the underlying quotation, unit and rights are investigated.
[Replication workbook record](https://doi.org/10.6084/m9.figshare.28636340.v1)
[Associated article, §II and appendix](https://doi.org/10.1111/ehr.70020)

## Quantitative impact

- The shipped app returns 165.246920 USD at C for 100 Shanghai taels in 1857 and
  149.081731 USD at C in 1858. The 1856 attempt is unavailable. A provenance note alone
  changes neither amount or tier and adds zero observations.
- The US Mint's 1915 report, printed p. 85, table 11, image checked, gives 371¼ grains
  pure silver for the US coin dollar and an 1857 average bullion value of 1.046 dollars
  for that weight. Assuming coin parity gives `371.25 × 0.06479891 / 0.605155 = 39.7528`
  g/tael, 2.4528 g (+6.58%) above 37.3. Using the Mint's bullion price gives 38.0046 g/tael,
  0.7046 g (+1.89%) above 37.3. Both are derived parity comparisons. Neither carries the
  market, tenor and payment definition needed to establish a historical discrepancy.
  [US Mint table 11](https://www.govinfo.gov/content/pkg/SERIALSET-06962_00_00-002-0036-0000/pdf/SERIALSET-06962_00_00-002-0036-0000.pdf#page=87)
- The app's silver route returns 121.897200 troy oz at C for the same 1857 100 taels,
  equivalent to 3,791.427 g. A separately defined 33.599 g fine per mature accounting
  tael would yield 108.023293 oz (3,359.900 g), a difference of −431.527 g (−11.38%).
  Against the Allen–Unger 37.3 g value it differs by −3.701 g per tael (−9.92%).
  These are derived as `100 × grams per tael / 31.1034768` and
  `100 × (candidate / comparator − 1)`. A bullion input could change other route choices.
  Its date and scope would need separate validation before any new anchors.
