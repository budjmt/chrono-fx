# Virginia tobacco, 2026-12-23

## Boundaries and price evidence

[Virginia observations](data/virginia.csv) extend the earlier statutory
examples. Keep commodity prices, compulsory terms of trade, warehouse notes
and debt discharge distinct. The prices start in 1625. The earliest local
rule here is from 1632. These do not date the first or final use as money.

[Tobacco in Colonial Virginia, Production, Trend of Prices, and Exports,
pp. 41–45](https://www.gutenberg.org/files/27117/27117-h/27117-h.htm)
reports “about two shillings per pound” for 1625 and “less than one penny”
in 1630. It describes exchange for English goods in 1632–1633 and the
1639–1640 minima. The 1666 crop depressed prices. The 1705 figure
describes some growers only. In 1731 “as much as twelve shillings six
pence” per hundred pounds gives an upper observation. **Derived** in
pence per lb, 1625 ≈ 2 × 12 = 24, 1731 up to (12 × 12 + 6) / 100 = 1.5,
1736 at 15 × 12 / 100 = 1.8 and early 1750s up to 20 × 12 / 100 = 2.4.
The 1755 market statement uses hundredweight. Do not assume 100 lb there.
Tier D. The money basis is insufficiently specific for X-VAC or sterling.
Historical text in the Gutenberg edition. Check rights before republication.

## Earlier statute

[1755 act, Statutes VI p. 569 §§II–IV](https://encyclopediavirginia.org/primary-documents/an-act-to-enable-the-inhabitants-of-this-colony-to-discharge-their-tobacco-debts-in-money-for-this-present-year-1755/)
dates signature to “November 8, 1755”. It permits “sixteen shillings and
eight pence” per hundred pounds net, at the payer's election. **Derived**
200d / 100 = 2d per net lb. Use 120 net lb → 240 local pence at signature.
The act specifies “ten months” and excludes listed public levies and fees
already payable in money by local law. Leave exact expiry open. Do not
backdate the [1758 exclusions](REPORT.md#virginia). Tier B, legal text
via modern transcription. [Legislative overview](https://encyclopediavirginia.org/entries/two-penny-acts-1755-1758/)
corroborates the two acts. Modern editorial rights unverified. Link only.

Default to fixed legal examples. No automatic interpolation between the
two dates, blanket redemption, or annual price series built out of ceilings.

## Maryland transfer notes

[Three legislative examples](data/maryland.csv) checked on Maryland State
Archives page images. Tier B for the printed terms. Session dates identify
texts. Do not infer uninterrupted validity or application to a particular
warehouse sale. Historical laws only. Link to archive images without copying
them. **Derived** fee in local pence = 12 × shillings + pence. Charge per
hogshead. Service definitions differ. Keep the fee outside the price series.

* Assembly proceedings, volume 44, 1747,
  [p. 625](https://msa.maryland.gov/megafile/msa/speccol/sc2900/sc2908/000001/000044/pdf/am44--625.pdf)
  and [p. 626](https://msa.maryland.gov/megafile/msa/speccol/sc2900/sc2908/000001/000044/pdf/am44--626.pdf).
  Exchanging transfer notes for marked hogsheads incurred “Seven Shillings and Six Pence”
  for inspection and nails. Check by instalments of 3s down and 4s 6d on
  delivery, 36 + 54 = 90d **derived**. Keep the neighbouring provision
  for unstamped light parcels separate. Unmarked stock went to public
  auction in November on the second or third day of county court. Holders
  could claim proceeds. The text requires a sworn account within ten days
  after the court. A search for the county clerk's returns may yield prices.
* Laws of Maryland, chapter X, passed 1787-05-15,
  [image 205, §§II–III](https://msa.maryland.gov/megafile/msa/speccol/sc2900/sc2908/000001/000204/pdf/am204--205.pdf)
  and [image 206, §§III–IV](https://msa.maryland.gov/megafile/msa/speccol/sc2900/sc2908/000001/000204/pdf/am204--206.pdf).
  The fee was “nine shillings and four-pence”. Inspectors weighed merchantable
  parcels and issued transferable notes against the weight. A tobacco
  contract could accept notes with a deduction of 6% for crop tobacco or
  10% for crop tobacco clear of cask. Distinguish the allowance on physical
  redemption, 2 lb per hundred within two months, then 1 lb per hundred
  per additional month up to 6 lb per hundred in all. Leave part months
  unresolved. A hogshead delivered against notes required at least 900 lb
  net. The separate auction clause specifies “single hogsheads” and an
  average for each house. Never pool warehouses.
* November 1789, chapter XXVI,
  [image 1541, §§XXX–XXXII](https://msa.maryland.gov/megafile/msa/speccolm/m3000/m3100/m3150/pdf/m3150-1541.pdf)
  and [image 1542, §§XXXII–XXXIII](https://msa.maryland.gov/megafile/msa/speccolm/m3000/m3100/m3150/pdf/m3150-1542.pdf).
  Same deductions, net minimum and shrinkage ceiling. The charge now
  reads “seventeen shillings and six-pence” including prizing. Both later
  laws split the auction months by shore. Image 1541 note (b) points to
  1790 chapter 55 §6 and a later 20s allowance. Treat as a lead only.
  Searches for that section returned other acts. Do not extend the fee.

Default to the documented fee and route only. Test a holder marking one
hogshead and surrendering the old notes for crop notes. Reject a second
claim on that lot at auction. Reject a simultaneous contract deduction
and redemption allowance without a documented sequence. No cash proceeds
can be calculated from the statutes alone.

## Virginia price table, 1615–1789

[120 dated quotations](data/quotations.csv) from [Tobacco in Colonial
Virginia, pp. 46–49, Virginia Tobacco Prices and Exports](https://www.gutenberg.org/files/27117/27117-h/27117-h.htm).
Use the page and year together as the locator. The headings distinguish
“per Lb.” from “per Cwt.”. Some entries represent “single individual
quotations”. Tier D for the printed prices, no annual average guarantee.
Use factual numbers only pending review of the edition and attribution.

**Derived** 120 of 175 year labels have a price. There are 82 lb and
38 hundredweight quotations. Keep the quoted denominator. **Derived**
pence per printed unit = 12 × shillings + pence. For example 1625
gives 2s 4d = 28d per lb, while the narrative rounds to about 24d.
Read 1-1/5 as 1 + 1/5. Export-only rows provide no price. No common
hundredweight, currency or grade has been established across the columns.

Run [the extractor](data/quotations.py) with the cached HTML to reproduce
the table. Keep the source decimals and unusual jumps as printed. No
automatic conversion to sterling, Virginia currency or warehouse notes.
The earlier narrative includes floors, lows and maxima. For example 1630
is below 1d in prose and 1d in the table. In 1736 the prose implies
1.8d against 2d in the table. In 1775 p. 46 reports 18s per hundred
pounds while the table has 3¼d per lb. **Derived** 18 × 12 / 100 =
2.16d. The wartime narrative specifically identifies 1781 Continental
currency and a separate 1780 specie example. Never splice the two.
Where the user asks about legal discharge, retain the dated Acts alone.

## Maryland, 1659–1710

[52 consecutive mean valuations](data/farm.csv), Maryland Historical
Magazine 68(1), [Farm Prices of Maryland Tobacco, printed p. 85](https://msa.maryland.gov/megafile/msa/speccol/sc5800/sc5881/000001/000000/000269/pdf/msa_sc_5881_1_269.pdf#page=102).
Use the year and column, left block through 1684 and right thereafter.
Page image checked after rotation. “Pence Sterling per Pound” rounded to
a twentieth. No Maryland local currency substitution. Reuse of compiled
table needs review. Keep in research only.

* [pp. 82–84](https://msa.maryland.gov/megafile/msa/speccol/sc5800/sc5881/000001/000000/000269/pdf/msa_sc_5881_1_269.pdf#page=99).
  Until 1682, relative prices of goods in estates inform estimates against
  a 1677 base, sometimes combined with direct ratios. Tier D. From 1683
  the author averages appraisals of plantation tobacco in sterling.
  Include the observed range and warn that grades vary. Tier C. The
  parenthesis flag means inadequate early evidence or “less than eight
  observations” in the later period. Downgrade those rows by one tier.
* [68(3), p. 327, Table I](https://msa.maryland.gov/megafile/msa/speccol/sc5800/sc5881/000001/000000/000271/pdf/msa_sc_5881_1_271.pdf#page=95)
  reprints the 1662–1706 means. Both images agree, including 0.85 in
  1687, 0.80 in 1692 and 0.95 in 1701. Indexed text incorrectly suggested
  1.00, 0.90 and 1.00 respectively. The reprint cites the first article,
  so it checks reading only. Retain the original flags and range.
* **Derived** 100 lb × 0.85d/lb in 1687 = 85d sterling. The original
  range gives 60–100d. Leave receipt charges, debt and net proceeds
  unavailable. Across the two Chesapeake extracts the union has 143
  distinct year labels, 23 additional to the 120 Virginia years. A local
  query must still reject a different colony.

The [Virginia price comparison, PDF p. 171](https://files.core.ac.uk/download/pdf/215518812.pdf#page=171)
lists York extrema and a mean only. The direct file returned 522.
The cited 1732–1775 appendix remains an unchecked lead. Colonial
Williamsburg searches yielded references without the annual table.

## Chesapeake annual comparison, 1615–1789

[Coverage by year](data/coverage.csv) records counts by file. Zero means
no observation. Join by year and file, retaining all rows. The last column
is a proposed sterling-per-lb reference. A blank there can still have
a Virginia quotation. Do not mix those currencies or weight units.

[US Census Bureau, Historical Statistics of the United States, 1975,
part 2, p. 1198](https://fraser.stlouisfed.org/files/docs/publications/histstatus/pages/1995-1999/61075_1995-1999.pdf#page=47).
Image checked. In both tables the unit is “pence sterling per pound”.
Each year and series number identifies its cell. The earlier Maryland
work and series Z583 use the same study. Retain the original qualifications.

* [Z584](data/chesapeake.csv) gives 30 Chesapeake observations from
  1618–1658. The heading specifies rounding to the “nearest twentieth of
  a pence”. [P. 1167, Z584](https://fraser.stlouisfed.org/files/docs/publications/histstatus/pages/1995-1999/61075_1995-1999.pdf#page=16)
  excludes European sales. Most years rely on “only two or three”
  quotations. Correspondence, acts and accounts are mixed. Tier D.
  The source study carries a copyright notice. Check reuse before publication.
* [Z578–582](data/probate.csv), row key year plus Z582, gives counts,
  means, highs, lows and the published exchange assumption. [P. 1166,
  Z578–582](https://fraser.stlouisfed.org/files/docs/publications/histstatus/pages/1995-1999/61075_1995-1999.pdf#page=15)
  locates the probate evidence in “Anne Arundel and Prince Georges
  counties”. Calendar years 1711–1775, at least eight observations
  each, tier C for the series and D for comparison outside these counties.
  No lows reported in 1747, 1749 or 1762. Z582 is an input to the published
  conversion. Do not apply it again. Keep the printed mixed fractions.
  In 1757 the mean replaces the usual mode.
* The footnote on p. 1198 says “1772 and 1775”. The duplicated lines
  themselves read 1772 and 1773, confirmed on p. 1167. Keep the two
  alternatives in each year. **Derived** 100 lb in 1772 gives 144d
  or 164d, and in 1773 gives 133d or 164d. Show both pending selection.
  Do not average them or double the sample size. The single 1775 mean is
  1.67d. The image also resolves the 1715 label misread as 1716 in OCR.

**Derived** 30 + 52 + 65 = 147 sterling year labels. The uninterrupted
1653–1775 segment has 123 years, with method changes in 1659 and 1711.
Including the separately labelled Virginia quotes gives 172 of 175
years in 1615–1789. [Recheck](data/coverage.py). A year of evidence
does not establish the exchange value of a warehouse note.

### Checks against other evidence

[Colonial Trade of Maryland, pp. 38–39, note 125](https://upload.wikimedia.org/wikipedia/commons/a/a9/Colonial_trade_of_Maryland%2C_1689-1715_%28IA_colonialtradeofm00morr%29.pdf#page=42)
uses customs “original cost or value” for part of the crop. Entries
for 1711, 1713 and 1714 show 2¼d with ditto marks. [P. 42](https://upload.wikimedia.org/wikipedia/commons/a/a9/Colonial_trade_of_Maryland%2C_1689-1715_%28IA_colonialtradeofm00morr%29.pdf#page=46)
says “at least until 1715”, misread as 1717 in search. Note 138 points
to p. 30, which discusses scope. Use the table on pp. 38–39. The
customs inference differs from probate valuations. Leave the intervening
years out of this check. Note 128 on p. 39 separately reports tobacco
passing as money at “1d. per pound”. Its period is imprecise.

[Historical Statistics, Millennial Edition, Eg275–284](https://hsus.cambridge.org/HSUSWeb/toc/treeTablePathIdEg275-284.html)
offers a later regional reconstruction in “pence Virginia currency”.
Its notes advise that it largely supersedes the 1975 series. The
[terms](https://hsus.cambridge.org/HSUSWeb/toc/termOfUse.do.html)
reserve reuse. Internal coverage check only, no rows exported. Prioritise
a rights review or an independent reconstruction before releasing either
series. Its first year is 1647 and it does not supply 1650.

* Searches for 1616 returned shipment examples and a later administered
  rate without a matching local sale. In [Economic History of Virginia,
  vol. I, ch. V, pp. 285–286](https://webdoc.sub.gwdg.de/ebook/p/2005/dins_doc/www.dinsdoc.com/bruce-1-5.htm)
  the August 1627 proposal offers “three shillings a pound” delivered
  in London. Exclude the offer from local prices. A further search of
  1650 Maryland court records and Virginia price references found no
  verified matching price. Keep all three gaps.
