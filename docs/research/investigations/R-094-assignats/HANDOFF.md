# R-094: handoff

## Proposed

Two currencies, valued in silver through the livre tournois's coin (`X-XLT`: 6.98333 livres to the troy
ounce, 4.454 g, from 1727 to 1795), as Continental currency is through the Spanish dollar:

1. **The assignat**, paper livres, 1790–1796: anchors on the silver hub at the yearly mean times 6.98333
   livres an ounce (1791 8.338, 1792 11.531, 1793 17.255, 1794 21.094, 1795 321.9, 1796 2,026; derived), C for
   1791–1795, D for 1796; `reach` 0. Issuer France, filed under FR. No economy (no price index of its own).
2. **The mandat territorial**, 1796–1797: 1796 at 10.018 × 6.98333 = 69.96 an ounce, D.
3. **Lineage**: the assignats were exchanged for mandats at 30 to 1 (the law of 28 ventôse an IV, 18 March
   1796; not yet quoted from a source). The table's own figures check it: 100 livres in assignats were worth
   7 sous 9 deniers in coin in the first five days of Germinal an IV, 100 in mandats 34 livres 9 sous, a ratio of
   about 89 (derived), not 30. So a
   link at 30 would be the law's ratio, not the market's; propose it as display-only, as for the Continental's
   1790 funding. The assignat and the coin livre share the unit; no link between them.

## For the user to decide

- The codes. Following the convention (a defunct issuer's currency: `X`, the country's ISO code if it still
  exists, and a letter): `X-FRA` (assignat) and `X-FRM` (mandat) are free.
- 1790: at par, D (as the Continental's 1775–76), or left empty.
- Whether the mandat is worth a currency of its own for five months of figures, or only a note on the assignat.

## Checks for integration

- Golden test: 100 livres in assignats of 1793 against silver, and the tiers.
- Sources: register the Seine table (archive.org `tableaudedprciat00sein_0`) in `cite.ts` and `sources/index.ts`,
  with a quote from the table's title, and Harris as context.
