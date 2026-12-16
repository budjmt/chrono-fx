# R-093: Continental currency, 1775–1790 (research report, 2026-12-15)

Claude Code. Sources read are quoted with their page; leads not read are listed as unverified. Both books are
public domain (1866 and 1895).

## Headline findings

1. **Monthly depreciation scales, January 1777 – 1781, every state.** Phillips (1866), Appendix D, "Scales of
   Depreciation for the Settlements with Individuals for the States of Massachusetts, Connecticut, New York, New
   Jersey, Pennsylvania, Delaware, Maryland, Virginia, North Carolina and South Carolina" (pp. 206–209), read from
   the page images. "For one" means Continental dollars for one of specie; Massachusetts, Connecticut, New York and
   South Carolina are printed as percentages. Bullock (1895, p. 132) says the tables come from _American State
   Papers, Finance_, V, 773 et seq.
2. **Pennsylvania's scale** (p. 207) is complete from January 1777 to May 1781: transcribed in
   [data/pennsylvania-scale.csv](data/pennsylvania-scale.csv).
3. **Bullock's comparison table** (p. 133; quarterly, January 1777 – March 1780): the range in each group of
   states, Congress's scale (as a percentage of specie: 91 in October 1777 to 2.6 in March 1780), a Philadelphia
   merchant's rates, Jefferson's, and the highest rate in any state. Congress's scale "did not show the real extent
   of the depreciation" (p. 132). "It will be noticed that these tables recognize no depreciation before January,
   1777. But it had begun by the middle of 1776; perhaps, even a little earlier" (p. 133).
4. **Market rates:** the Philadelphia and Virginia merchants' books (Phillips, p. 218), July 1778 – March 1779
   and October 1780 – May 1781, the last at "200, 500".
5. **Start:** Congress resolved on 22 June 1775 "to issue a sum in bills of credit for the defence of America, not
   to exceed two millions (2,000,000) of Spanish milled dollars" (Phillips, p. 25).
6. **End:** in May 1781 the bills stopped passing in Philadelphia, after the council set the exchange at 175 for 1
   of the state's bills, so 525 Continental for one of specie (Webster, quoted by Phillips, pp. 182–183): "Thus
   fell, ended and died, the continental currency" (p. 183). "Under the funding act of August 4, 1790, $6,000,000
   of this amount was funded at the rate of one cent on the dollar" (Bullock, p. 138).
7. **The new tenor of 18 March 1780** (Bullock, pp. 137–138): a resolution "provided for the redemption of the
   bills of credit at one-fortieth of their face value", through a tax payable in them, and new bills "not exceeding
   one-twentieth of the face value of the old issues", which "soon depreciated, but they continued to circulate
   until after 1790". Not added.

## Main table

Yearly means of Pennsylvania's months (**derived**), and per troy ounce of silver at the Spanish dollar of 1772
(24.443 g, the app's `X-XSD`, Wikipedia, B): × 31.1034768 / 24.443 = 1.27249.

| Year      | Months | Continental $ per Spanish $ | per oz of silver | Tier |
| --------- | ------ | --------------------------- | ---------------- | ---- |
| 1775–1776 | —      | 1 (par)                     | 1.272            | D    |
| 1777      | 12     | 2.625                       | 3.340            | C    |
| 1778      | 12     | 5.000                       | 6.362            | C    |
| 1779      | 12     | 21.875                      | 27.84            | C    |
| 1780      | 12     | 63.25                       | 80.49            | C    |
| 1781      | 5      | 132.0                       | 168.0            | D    |

## Comparison with the app

No Continental currency at the baseline. New currency; no figure changes.

## Cross-checks done

- Philadelphia merchants (Phillips p. 218) against Pennsylvania's scale: October 1780 75–80 against 72;
  December 1780 100 against 75; January 1781 100 against 75; March 1781 120–135 against 125; April 135–200 against
  160; May 200–500 against 225. The scale lags the market by a month or two in late 1780.
- Bullock's highest rate (p. 133): 1779 quarters 8, 17, 20, 30; Pennsylvania's 8, 17, 19, 30.

## Problems found in sources

- The scales lag the market at the end of 1780 (above), so 1780's mean may understate the depreciation a little.
- Bullock notes the scales "might easily conceal part of the truth, and not allow for the full extent of the
  depreciation" (p. 132).

## Unverified leads

- Calomiris (1988), Grubb (2008 and later) on the Continental's value: not read.
- Congress's resolution of 28 June 1780 (Journals of the Continental Congress): not read; Bullock's percentages
  give it.

## Gaps

- 1775–1776 has no scale; at par, D.
- The new tenor of 1780, not added.
- Pictures: Commons has Continental notes (public domain); not searched.
