# Tobacco by the pound as money of account

Claude Code, 2026-12-24. In the app as `X-VAT` (Virginia) and `X-MDT` (Maryland), in `scripts/data/sources/crop-units.ts`. **Derived** marks our arithmetic.

It was money: "By 1624, tobacco … became the official unit of account" in Virginia (Goldberg 2015, p. 26), and it "was the great currency of Maryland until just before
the Revolution" (Brock, p. 223). Clerks' fees in Virginia "were kept chiefly in tobacco until 1754" (Brock, p. 216, note b).

## Virginia (`X-VAT`), 1619–1788

| Years     | Pence a pound                      | Source                                                                                                    | Tier |
| --------- | ---------------------------------- | --------------------------------------------------------------------------------------------------------- | ---- |
| 1619–1658 | 27 to 1.5, sterling, yearly        | _Historical Statistics of the United States_ (1975) II, p. 1198: a handful of prices a year ([data](data/chesapeake.csv)) | D    |
| 1659–1710 | Maryland's, sterling, to half more | Menard (1973), table p. 85; p. 84, note 17, on using it for Virginia ([data](data/farm.csv))               | D    |
| 1711–1713 | 0.97, 1.00, 1.00, sterling | Maryland's probate prices, carried on; the cheap end is 2s 6d, public tobacco ([R-136, §31](../R-136-silver-pesos/REPORT.md)) | D |
| 1720      | 1.5, sterling                      | Captain Hyde to the Board of Trade                                                                        | D    |
| 1731 | 1.5 (12s 6d) | William Nelson in 1770, remembering “about 1731” | D |
| 1732      | 1.2 (10s)                          | act of May 1732, for witnesses' allowances                                                                | D    |
| 1736 | 1.8 (15s; to 16s 8d) | act of August 1736, for a burnt warehouse | D |
| 1739      | 1.5 (12s 6d a hundredweight)       | Brock, p. 222: Henrico parish                                                                             | D    |
| 1745      | 1.68 (14s)                         | the same: minutes of the Friends of Henrico                                                               | D    |
| 1746–1754 | 2                                  | Brock, p. 224, the table and note f                                                                       | C    |
| 1755      | 2 (market not under 1.2)           | act of 1755; Brock, p. 222                                                                                | C    |
| 1756      | 1.8 (12s to 18s)                   | Brock, p. 222                                                                                             | D    |
| 1758–1759 | 2 (market to 6)                    | acts of 1758 and 1759; Brock, p. 222                                                                      | D    |
| 1760–1775 | 2.7 (18s to 25s)                   | Brock, pp. 222 and 224                                                                                    | D    |
| 1776 | 2.52 (20s to 22s) | Brock, p. 222: Colonel Cabell's diary; a letter hoped for 10s to 12s 6d (p. 223) | D |
| 1777–1780 | 34s, 70s, 400s, 1,000s, in paper   | Brock, p. 224: the same                                                                                   | D    |
| 1782–1785 | 4.56 (36s to 40s)                  | Brock, p. 224: Colonel Cabell's diary, the middle                                                         | D    |
| 1786–1788 | 3.06 (21s to 30s)                  | the same                                                                                                  | D    |

From 1739 the prices are in Virginia's own money (`X-VAC`). Brock is R. A. Brock in the Tenth Census (1880), vol. III, read on the page images. A hundredweight of tobacco was
100 pounds (_Historical Statistics_, p. 1166).

- **1746–54.** Note f reads "Price current, at which estimated according to contemporaneous records, 1746–'64, was 2d. per pound". The table puts the note only against
  1746 to 1754 and prices 1755, 1758 and 1759 otherwise, so 2d stops at 1754.
- **1758–59.** The law's 2d stood against a market of up to 6d, and the act was disallowed. Hence D. The market is the range.
- **1760–75.** 22s 6d is the average of 1761–63 in one account book, Pettus Ragland's of Hanover county. The table gives it to all the years. Note r (p. 222) has 20s to 22s for
  1760–76 from Colonel Cabell's diary. Hence D.
- **Other years in Brock's table:**
  - 1661, 12s, and 1662, 10s: used as the range's cheap end. The text (p. 216) says the price in Virginia fell from one to the other in 1662, after a pamphlet of 1760.
    Menard's yearly prices, from inventories of the time, stay the value.
  - 1682, 10s: named in the note only. The text (p. 217) says it "was fixed" at that in November: a rate by law.
  - 1704, 2d: not used. The text (p. 218) has only the export duty for that year, and Maryland's price was 0.9d.
  - 1729, 2d: not used. The scan's last figure is a worn 9, like that of 1739, not a 0. The text (p. 219) gives 1729 only the trade's total worth, and about 1732 it has the
    planter getting "not more than one penny half-penny" (p. 220). Nothing says the 2d was paid in Virginia.
- **1711–38 and 1776–80** were empty until 2026-12-28; 1781 still is. Their prices, what was left out and why are in [R-136, §31](../R-136-silver-pesos/REPORT.md).
- **Entered in Virginia's money:** 1711–36 too, with 1711–13 and 1720 converted from sterling. For 1777–80 that money is the falling paper.

## Maryland (`X-MDT`), 1659–1775

| Years     | Pence sterling a pound | Source                                                                                                       | Tier                                             |
| --------- | ---------------------- | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------ |
| 1659–1710 | 1.65 to 0.70, yearly   | Menard (1973), table p. 85 ([data](data/farm.csv))                                                              | D to 1682 and for years with few prices, else C |
| 1711–1775 | 0.45 to 2.23, yearly   | _Historical Statistics_ II, p. 1198: probate prices in two counties, with their ranges ([data](data/probate.csv)) | C                                                |

- **1772 and 1773** have two means in the source. The one at 33⅓ is taken, the rate of the years around. The range covers both.
- **Check:** the law of 1732 made it tender at 1d of Maryland's money, 0.75d sterling at 33⅓ (derived). The probate mean is 0.74d.
- **1740–51 in Maryland's money comes out low.** The inventories were in paper at up to two for one of sterling. The app's Maryland pound is a better one.

## Not to be read from it

- A hogshead has no fixed weight, so it has no value here.
- A debt in tobacco was often reckoned below the leaf (Menard, p. 82, note 14). A warehouse note's fees and shrinkage aren't in the price.
- The Rock Creek sale of 1761 and its inspectors' 1½d stay notes on `X-MDC`: one warehouse's.

## Leads

- Bergstrom, _Markets and Merchants_ (University of New Hampshire thesis, 1980), is said to have Virginia's prices for 1733–75. Unread: the site refuses scripts.
- The Millennial Edition of _Historical Statistics_ (Eg275–284) reserves reuse. Not used.
