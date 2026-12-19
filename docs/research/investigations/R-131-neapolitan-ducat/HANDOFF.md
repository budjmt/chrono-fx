# R-131 handoff: the Neapolitan ducat's silver, 1784–1817

Evidence: [REPORT.md](REPORT.md).

**Integration status:** integrated 2026-12-19 by Claude Code, as proposed; nothing was rejected. The follow-up is [R-132](../../BACKLOG.md#r-132).

## Proposed change

In `TWO_SICILIES_STANDARDS`, `scripts/data/sources/ancient.ts`: end the 1759 entry at 1783, and replace the 1800–1817 entry.

| Years     | `grams`                          | Fine g  | Tier | Was         |
| --------- | -------------------------------- | ------- | ---- | ----------- |
| 1759–1783 | 18.5 (unchanged)                 | 18.5    | B    | 18.5, B     |
| 1784–1794 | `(510.625 * 320.759) / 7200 * (10 / 12)` | 18.957  | B    | 18.5, B     |
| 1795–1817 | `(515 * 320.759) / 7200 * (10 / 12)`     | 19.119  | B    | 18.5, B / C |

Proposed `how` texts:

- **1784–1794:** "The decree of 21 May 1784: a ducat of 510⅝ acini, 22.75 g, at 10 twelfths fine: 18.957 g of silver (derived). Kelly's assay of the new ducat (1821) gives 19.14 g."
- **1795–1817:** "From November 1794 the piastra of 12 carlini weighed 618 acini, 27.53 g, at 10 twelfths fine: 19.119 g of silver a ducat (derived). Kelly's assays of the coins of 1796, 1799 and 1805 give
  19.11 to 19.18 g. The value is the coin's: the banks' paper, forced currency from 1795, fell far below it."

Tier B for 1795–1817 rests on the assays and on Carboneri's statement that Joseph Bonaparte's coins kept the Bourbon weight and fineness. The present C was given because the figure was carried on without evidence.

## Citations needed

- `liganda-itsz`, also proposed by R-122, for the standards of 1784 and 1794 and the pound of 320.759 g.
- `carboneri-1915`, also proposed by R-122, for "Ducato del 1784 e seg del peso di 25 trappesi e 10 5/8 acini al titolo di oncie 10".
- Kelly's vol. 2, p. 165. `kelly-cambist-1821` in `cite.ts` is vol. 1 only, so vol. 2 needs its own entry. The text layer garbles the table; check the page image.

## Effect

- Silver a ducat rises 2.5% for 1784–1794 and 3.3% for 1795–1817. The step at 1818 disappears.
- `golden.test.ts` pins 18.5 g for 1780, which stays. Add 1790 (18.957, B) and 1805 (19.119, B).
- Rebuild `history.json`, then follow the sourcing guide's checks. No builder was run here.
- R-122's Sicilian onza is three ducats. At 57.789 g it is 0.8% above three ducats of 1795 (57.358 g), where it is 4.1% above three of the app's present ducats.

## Follow-up

1749–1783 also looks low: 18.9 g by Kelly's assay, 19.57 g by Liganda's decree of 1749, against 18 and 18.5 g in the app (report, §4). It needs the printed Carboneri or the 1749 decree before any change.
