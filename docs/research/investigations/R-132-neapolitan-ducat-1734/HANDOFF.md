# R-132 handoff: the Neapolitan ducat's silver, 1734–1783

Evidence: [REPORT.md](REPORT.md).

**Integration status:** integrated 2026-12-19 by Claude Code, as proposed; nothing was rejected.

## Proposed change

In `TWO_SICILIES_STANDARDS` (`scripts/data/sources/ancient.ts`), replace the entries for 1734–1758 (18 g) and 1759–1783 (18.5 g) with one:

- `years: [1734, 1783]`, `grams: (((570 * NEAPOLITAN_ACINO * 10.9) / 12) * 10) / 12` (19.22), `low: 18.92`, `high: 19.57`, tier B.
- `how`: "The piastra of 12 carlini weighed 570 acini, 25.39 g, at 10 ounces 18 sterlini fine in 12, the “usual fineness” of the decree of 1756: 19.22 g of silver a ducat (derived). Kelly's assay of one such coin
  (1821) gives 18.92 g. The first coins of 1734 may be 1% finer."

## Citations needed (`scripts/data/cite.ts`, BOOKS)

- The _Nuova collezione_, vol. VII, p. 367: "della solita bontà di carate dieci". The text layer is poor; check the wording it holds.
- Galiani (1915), p. 329: "si battettero di once dieci e sterlini 18".
- `carboneri-sicilia`: "Pezza o piastra nuova anteriore al 1784 del peso di 28 trappesi e 10 acini". `kelly-cambist-1821-v2`, p. 165: "Piece of 12 Carlini (before 1784)". Both are in the app already.

## Effect

- A ducat's silver rises 6.8% for 1734–1758 and 3.9% for 1759–1783. The coinage of 1784 then lowers it by 1.4%, where the app now shows a rise.
- `itwiki-grano` is no longer cited by these entries; check whether anything else uses it.
- `golden.test.ts` pins 18.5 g for 1780. Change it to 19.22, and pin 1740 and 1783.
