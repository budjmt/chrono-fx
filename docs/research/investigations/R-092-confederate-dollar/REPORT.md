# R-092: The Confederate dollar, 1861–1865 (research report, 2026-12-15)

Claude Code, in research mode. Sources read are quoted with their page; leads not read are listed as unverified.

## Headline findings

1. **Value in gold, monthly, February 1861 – March 1865:** Schwab (1901), p. 167, "Average Monthly Value in
   Currency of One Gold Dollar", read from the page image (PDF page 183 of the archive.org scan); the OCR layer
   agrees in every cell. Transcribed in [data/schwab-gold.csv](data/schwab-gold.csv). January 1861 is blank in
   the table. Schwab: "the usual method of quoting the premium — that is, the excess over one dollar in
   currency obtained for a gold dollar — is less convenient than the one of quoting the equivalent of one gold
   dollar in currency dollars" (p. 166), so the table is Confederate dollars per gold dollar. His basis: "The
   table is based especially on the market reports in the Richmond, Charleston, and New Orleans papers; it
   differs slightly from similar tables previously published" (p. 167, the table's note).
2. **The end:** "the figures reaching 61 : 1 in March, 1865, and 1000 : 1 at the end of the following month"
   (p. 167). The table has no April 1865.
3. **The start:** "The issue of Confederate treasury notes began with that authorized on March 9, 1861. By this
   act one million dollars in interest-bearing notes were created" (p. 9). These were $50 and up, "transferable
   only by endorsement", "not intended for general circulation" (p. 9). Wikipedia ("Confederate States dollar"):
   "first issued into circulation in April 1861".
4. **The reform of 1864** (act of 17 February 1864; Schwab pp. 64–65): notes above $5 and under $100 not funded
   in 4% bonds by 1 April 1864 (1 July west of the Mississippi) "were to be taxed one-third of their face value
   … or were offered for new notes at the rate of $3 in old for $2 in new notes" (p. 65, the OCR's "85" read as
   "$5"); notes of $100 and above were "not exchangeable for new notes"; old notes still out on 1 January 1865
   were taxed 100%. Schwab's gold table runs straight through the reform without a break.

## Main tables

Yearly means of Schwab's months (**derived**: the arithmetic mean of the months printed), and the same per troy
ounce of gold (× 20.671834, the US mint price of gold, $ per ounce) and per greenback dollar, crossed through the
app's own gold series (`XAU`, ounces per US dollar, history.json at the baseline: the pound's gold at Clio
Infra's rate of the pound in greenbacks, segment source `uk-guinea-1717`, B):

| Year | Months | Confederate $ per gold $ | per oz of gold | Greenbacks per gold $ (app) | Confederate $ per US $ (derived) |
| ---- | ------ | ------------------------ | -------------- | --------------------------- | -------------------------------- |
| 1861 | 11     | 1.073                    | 22.18          | 0.978                       | 1.10                             |
| 1862 | 12     | 1.750                    | 36.18          | 1.133                       | 1.54                             |
| 1863 | 12     | 9.008                    | 186.22         | 1.472                       | 6.12                             |
| 1864 | 12     | 23.500                   | 485.79         | 1.970                       | 11.93                            |
| 1865 | 3      | 57.333                   | 1185.19        | 1.539                       | 37.25                            |

Formula: Confederate $ per US $ = (Confederate $ per gold $) × (gold ounces per US $) × 20.671834.

## Comparison with the app

The catalog has no Confederate currency at the baseline (517 currencies). No figure in the app changes; this
adds a currency.

## Cross-checks done

- Wikipedia: "By the end of 1863, the Confederate States dollar … was quoted at just six cents in gold" (Schwab,
  December 1863: 20, i.e. 5 cents) and "In September 1864, one Confederate dollar was worth the same as three cents
  in gold currency" (Schwab: 23, i.e. 4.3 cents). Same order; Wikipedia's figures are rounded and unsourced at
  those sentences.
- Schwab p. 166: a peak "in February, 1864, — a gold dollar was temporarily quoted at 30 in currency", against a
  monthly average of 23: consistent, as a single quotation within the month.

## Problems found in sources

- **1865's year mean mixes periods.** The 3 months average 57; the app's 1865 gold value of the greenback (0.65)
  is a year mean dominated by the post-war months. In January–March 1865 a gold dollar cost about 2 greenbacks
  (unverified, from the general record; Mitchell 1908 would settle it), so the derived 37.25 per US $ is about a
  third too high for the months the currency was in use. Monthly data would remove this.
- **1861 greenbacks at 0.978 per gold dollar**: below par, an artefact of the yearly rate of the pound. Harmless
  here (2%).

## Unverified leads

- Lerner, "Money, Prices, and Wages in the Confederacy, 1861–65", _Journal of Political Economy_ 63 (1955):
  monthly commodity price index for the eastern Confederacy, base January–April 1861 = 100, to April 1865
  (reported by search results to be reprinted in _Historical Statistics of the United States, Millennial
  Edition_, series Eh128–130, with Schwab's gold in Eh166–193). Not read: both are behind paywalls.
- Schwab's Appendix I, "Table of Monthly Currency Prices of Commodities" (contents, PDF page 15; not read yet):
  public domain; could support a price index of our own, at C or D.
- Burdekin and Weidenmier on Richmond and Houston (NBER w9230 and the _American Economic Review_ 2001 paper):
  gold in the Trans-Mississippi. Not read.
- Mitchell, _Gold, Prices, and Wages under the Greenback Standard_ (1908): monthly greenback gold prices, public
  domain. Not read.

## Gaps

- No price index yet (so "inflate then convert" has no result for this currency; "convert then inflate" works).
- April 1865, and the money's last use in the South after the surrender.
- Pictures of the notes (Commons has many; not searched).

## Searched without result

- archive.org advanced search for Schwab: three scans found; `confederatestate00schw` (Library of Congress,
  "unaware of any copyright restrictions") used.

## Later (2026-12-16): Lerner's index

From copies the user supplied: Burdekin and Weidenmier, "Suppressing Asset Price Inflation: The Confederate
Experience, 1861–1865" (NBER Working Paper 9230, 2002), print in their data appendix ("Confederate Price Indices",
PDF p. 35) Lerner's index for the eastern Confederacy, Berry's for Richmond and their own price of gold in
Confederate notes, month by month from January 1861 to January 1865 (Berry's to November 1864). Base: "Price
Indices (January - March 1861 = 100)" (Figure 1, PDF p. 29). Transcribed in
[data/lerner-berry.csv](data/lerner-berry.csv), checked against the page image. The October 1864 figure, 4,001,
is the one the Historical Statistics of the United States (series Eh128) shows; Wikipedia's "By October 1864, the
price index was at 2800" matches January 1864's figure (2,801), not October's.

Yearly means of Lerner's months (derived): 120.7 (1861), 388.2 (1862), 1,452.3 (1863), 3,992.0 (1864).

Mitchell (1908), Table 2, p. 5 (the months of 1862 and 1863), missing from the scan used before, was read from a
second archive.org copy, `goldpriceswages0000unse`.

