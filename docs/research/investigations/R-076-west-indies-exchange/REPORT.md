# R-076: The West Indian pounds against a paper sterling, 1797–1821 (research report, 2026-12-18)

Follows the notes under [R-076](../../BACKLOG.md#r-076), not repeated.
Researched by: Claude Code (Claude Opus 5.5). Baseline: `24b08b30`.

Conventions: tiers as the app's. **Derived** marks arithmetic of mine, with the formula. "Image-checked" means read
from the page image. Downloads: `.cache/research/R-076/`. Rates are island currency per £100 sterling. All the books
are out of copyright.

**Integrated 2026-12-18** (the user's choice): the proposal below, as written. "App now" below means
the app before this change; `data/paper-pound-check.py` carries those pars itself, so it still prints the same.

## Headline findings

1. **The island pounds are too low in the war years.** After 1775 the app values ten of them by their rating of the
   Spanish doubloon over its 64s of sterling in gold. From 1797 to 1821 the pound sterling was inconvertible paper, and
   the app's pound is that paper pound (market rates on the dollar: $3.61 in 1812). A gold par set against a paper
   pound overstates the island money per pound sterling. Jamaica rated the dollar at 6s 8d, so its pound was three
   dollars; the app makes it $2.17 in 1812 (28% low) and $2.25 in 1813.
2. **Jamaica's quoted exchange confirms it.** The app has 166⅔ throughout 1803–1839.

   | When | Rate | Source |
   | ---- | ---- | ------ |
   | In time of war, 1807 | 147–161 ("five, ten, and even fifteen per cent" above 140) | Renny, _History of Jamaica_ (1807), text layer only |
   | 1808–1809, the highest | 168 | Thomas Hughan, West India merchant, 27 February 1810, _Report on the High Price of Gold Bullion_, evidence p. 64, image-checked |
   | Latest advices, February 1810 | 154 | The same |
   | "During the war", at times | 140 and below | Stewart, _View of Jamaica_ (1823), p. 129, image-checked |
   | After the peace | 154, rising to 168 by 1823 | The same |
   | 1836, by month | 157–167, mean 161.0 (**derived**) | Martin, _Statistics of the Colonies_ (1839), p. 20, from the Blue Book, image-checked |

3. **Canada's exchange measures the discount best.** The Canadian pound was rated on the same Spanish dollar, and the
   app has its quoted rate each year (Clio Infra, C). Its rate over its par of 1.111 is the discount on the paper
   pound. McCulloch's table of the currency's value in gold (_Dictionary of Commerce_, 1834, p. 86, image-checked) is
   the other candidate. It overshoots in 1810 and 1815.

   | Jamaica, per £100 | Quoted | App now | By McCulloch | By Canada |
   | ----------------- | ------ | ------- | ------------ | --------- |
   | 1807 | 147–161 | 167 | 162 | 161 |
   | February 1810 | 154 | 167 | 144 | 156 |
   | 1812–1814 | 140 and below | 167 | 128 (1813) | 132 (1813) |
   | After the peace (1815) | 154 | 167 | 139 | 155 |

4. **Evidence that fits less well.** Canada's rate shows no discount in 1809, when McCulloch has 2.7% and gold was
   rising. The 1807 and peace-time quotations are dated by me from loose wording ("in time of war", "since the return
   of peace"). The three-dollar test is weak in 1814–1817, because most American banks had stopped paying coin too.
5. **Other islands in the 1830s: recorded, not proposed.** Martin gives 200 for Antigua and St Kitts, 210 for
   Montserrat, 227 for St Lucia and 235 for St Vincent in 1836; Kelly (1821) about 200 for the Leewards and 150 for
   Barbados. Some are official reckonings (the 9s dollar at 4s 6d) and not market rates, so they don't overturn the
   Acts' 225. These are from the text layer only.

## Proposal

- `scripts/data/sources/mccusker.ts`: where a par covers a year in 1799–1815 in which Canada's quoted rate is below
  1.111, multiply the par by Canada's rate over 1.111, year by year, D. Factors: 0.938 (1799), 0.976, 0.950, 0.977,
  1 (1803–1805), 0.974, 0.966, 0.977, 1, 0.939 (1810), 0.865, 0.781 (1812), 0.793, 0.856, 0.928 (1815). It touches
  Jamaica, Barbados, Antigua, St Christopher, Nevis, Montserrat, Grenada, Bermuda, the Virgin Islands and Dominica
  (1799 only). They rise by up to 28% (1812). From 1816 the pars stand.
- Jamaica's own quotations replace the par in 1810 (1.54), 1823 (1.68) and 1836 (1.610), C.
- Golden tests for Jamaica in 1810, 1812 and 1836.

## Not done

- Exchange for 1776–1787. Nothing found: the books above start later.
- St Vincent, St Lucia, Tobago, Trinidad and the Bahamas have no pound in the app. Kelly and Martin would support
  entries for them.
- `data/paper-pound-check.py` prints the figures above from the committed data.
