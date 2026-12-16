# R-096: handoff

## Proposed

1. **The imperial rouble (`X-RUE`) carries the Soviet paper rouble to 7 March 1924**, as the display-only link's
   note already says. Extend its `validTo` from 1922 to 1924, and give 1918–1923 the yearly rates in the report
   (old paper roubles per dollar: 27.2, 610, 5,554, 71,800, 6.71 million and 794 million; C, C, C, D, D, C). Remove
   the `curation.ts` exclusion of Clio Infra for 1918–1922 only where the new rates replace it (the exclusion's
   reason stays true).
2. **The 1924 link `X-RUE` → `X-SUB` (5 × 10¹⁰) can then convert**, since the rates on either side agree: on 1 March
   1924 the dollar cost 69,930 million paper roubles (Arnold, Table 26), and 5 × 10¹⁰ × 1.976 (the Soviet rouble's
   1924 rate) is 98,800 million. Make it converting, with the 1924 rate taken from `X-SUB`.
3. **The redenominations of 1922 (10,000 to 1) and 1923 (100 to 1)**: as notes on `X-RUE`, or as two catalog
   entries joined by lineage links (like the Polish złoty of 1950).
4. **The chervonets (1922–1924)**: 10 gold roubles; a note on the Soviet rouble, or a currency of its own with
   Table 26's official rates.

## For the user to decide

- Market or purchasing power for 1918–1921: the gold black market (proposed) or the price index (a rouble then
  converts at what it bought, about a quarter of the gold rate's value).
- Points 3 and 4.
- Codes, if the 1922 and 1923 roubles or the chervonets become currencies: `X-SUA`, `X-SUC` and `X-SUD` are free.

## Checks for integration

- Golden test pinning 1920 (5,554, C) and 1923 (794 million, C), and the 1924 link.
- Sources: register Arnold, Yurovsky and the League's memorandum in `cite.ts` (archive.org djvu texts) and
  `sources/index.ts`. Quotes for tables have to come from the titles and headings: the text layers garble the
  figures.
