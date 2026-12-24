# R-143 · What quantity does the account describe?

Codex, 2026-12-22. [Brief](TASK.md) · [Candidate records](data/osaka.csv) · [Handoff](HANDOFF.md)

## Osaka

[DANS Commodities, 183974](https://ssh.datastations.nl/api/access/datafile/183974?format=original)
CC0 per the Allen–Unger source registry. Programme-readable original fields, record numbers
including header. “Rice”, “Glutinous”, “Osaka”, “Kyoto Rice Koku”, “Osaka Monme”,
records 88494 and 88496 give 1818 “75.2” and 1819 “67”. Source_Raw cites *Trends of
Major Prices in Early Modern Japan*, table 8. [R-149](../R-149-rice-bread/REPORT.md)
preserves the related white rice observations whose units cannot safely be inferred.

The Mitsui price index description in scripts/data/sources/allen-unger.ts identifies
silver monme and seasonal averaging. scripts/data/sources/ancient.ts, X-JPM includes
Osaka and records a stop in May 1868. Derived scope by intersection, 1818–1867
inclusive. Hold the transition year and 1869–1871. C for the inferred local currency
match. The index and extract share underlying data. Searches for the Mitsui book and
GPIH workbook did not provide an independent image of table 8 or a matching cash
receipt. Keep the source unit visible and block links through bullion or unrelated money.

Derived example, 150.4 Osaka monme / 75.2 = 2 Kyoto rice koku in 1818. Pricing those
two koku in 1819 gives 2 × 67 = 134 monme. Reversing gives the original amount.
This is a quantity comparison within an annual series. Its baseline has an index
but no equivalent quantity result, so a percentage correction is undefined.

[National Diet Library newsletter 200, notes 2 and 4](https://dl.ndl.go.jp/view/download/digidepo_11045329_po_NDL-Newsletter200_20001.pdf?alternativeNo=&contentNo=1#page=5)
says “The koku is a Japanese unit of volume” and describes “a fief assessed” in koku.
[Bank of Japan, discussion of Dōjima](https://www.boj.or.jp/en/about/press/koen_2012/ko120726a.htm)
describes futures with “a system of margining and cash settlement”. Neither proves
that this grade was delivered or a stipend paid at these prices. An assessed fief
would need the taxable share, harvest and collection records. Rent needs its contract.
A stipend needs the grant, deductions, actual delivery or cash commutation rate and
date. No automatic conversion from gross yield to income, futures, mass or rent.

## Girsu

[CDLI P111470, ITT 5, 06760](https://cdli.earth/artifacts/111470), obverse 1–2,
“2(gesz2) 1(u) 4(asz) sze gur lugal#?” and “ku3-bi 2(disz) ma-na 1(u) 4(disz) gin2”.
Metadata gives Girsu and “Šū-Suen.04.00.00” (regnal year only). Preserve the uncertain
reading of the royal measure. [CDLJ 2017:2 §8.5.6](https://cdli.earth/articles/cdlj/2017-2)
reads “134 gur equivalent to silver of 134 shekels” for a deficit in the bala system.
Derived account ratio 134 / 134 = 1. B for the documented equivalence, no retail quote.
The same study §8.5.2 reports “2 ½ shekels of silver per gur” for a different probable
loan obligation (MVN 6, 151). Applying that rate here would give 335 shekels, 150%
too high, derived. Do not map to later Babylonian units. The parallel receipt [P111486](HANDOFF.md#ur-iii-barley-accounts) was subsequently checked. It initially
was inaccessible via the web reader. These prose and transliteration checks require no
printed table extraction. Reuse terms for contextual publications unverified, link only.
