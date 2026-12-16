# R-092 handoff: The Confederate dollar, 1861–1865

Written and integrated in part on 2026-12-15 by Claude Code, after the user's decisions below.

## Outcome

The yearly value of the Confederate dollar in gold, 1861–1865, from Schwab (1901), is integrated as `X-XCD`.
Monthly data and a price index are still open.

## Acceptance criteria

- S1: met for what is integrated (Schwab, pp. 9, 65, 166–167, quoted and checked by `pnpm data:citations`;
  public domain).
- S2: new currency, no earlier value; cross-checked against Wikipedia's rounded figures (REPORT.md).
- S3: tiers C, B, B, B, D, with reasons.
- S4: unread leads and gaps listed in REPORT.md.
- S5: REPORT.md, this file, `data/schwab-gold.csv`.
- Not met yet: monthly rates and price points.

## Decisions (the user's, 2026-12-15)

- Code: `X-XCD`.
- The reform of February 1864: one currency, described in the note on 1864; no lineage break.
- Scope: integrate the yearly rates now; monthly data and prices stay open.

## Integrated

- `scripts/data/sources/schwab.ts`: the catalog entry and `CONFEDERATE_FX` (rates to gold, crossed in
  `build-history.ts` after `bullion`).
- `cite.ts` (`DOCS['schwab-1901']`), `sources/index.ts`, `source-context.ts`, `overrides.ts` (`FILED_UNDER`),
  `ancient.ts` (the catalog list and `ANCIENT_CITES`).
- Golden test: "values the Confederate dollar by its price of gold, in greenbacks (R-092)".
- Research notes: m0-data-sources.md, "The Confederate States dollar, 1861–1865 (2026-12-15, R-092)".

## Still open

1. **A price index:** Lerner (1955), eastern Confederacy, monthly, January–April 1861 = 100: behind JSTOR's
   paywall, and in _Historical Statistics of the United States_, Millennial Edition, series Eh128–130, behind its
   login. Schwab's Appendix I (the fold-out opposite p. 312, PDF page 331) was read: monthly currency prices of 22
   commodities, 1860 = 1.00, and of their groups, with no general index; one built from it would be our own
   construction, D at best.
2. **Monthly rates:** the app makes monthly rates only within an economy's episode of high inflation
   (build-history.ts `buildMonthly`), so they wait for a price index (1). The months are ready: Schwab's, and
   Mitchell's monthly price of gold in greenbacks (1908, Table 2, pp. 5–13).
3. **April 1865** and the notes' use after the surrender: Schwab has only "1000 : 1 at the end of the following
   month" (p. 167).
4. A symbol, if a source gives one other than `$`.

Done 2026-12-16: **1865** month by month through Mitchell (29.28 to the greenback, C; it was 37.25, D, crossed at
the whole year's gold), and **pictures** (a 10 dollars of 1861 and a 500 dollars of 1864, National Numismatic
Collection, public domain).

## Review (filled in by Claude Code)

Researched and integrated by Claude Code in one session, so there was no separate review. The table was re-read from
the page image, and the derived rates were checked against the built `history.json` by the golden test.
