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

1. **Monthly rates** for a high-inflation episode (m6-spec.md): Schwab's months, crossed with the greenback's monthly
   price of gold (Mitchell, _Gold, Prices, and Wages under the Greenback Standard_, 1908, public domain; not read).
   This would also fix 1865, which is about a third too high in dollars.
2. **A price index:** Lerner (1955), eastern Confederacy, monthly, January–April 1861 = 100 (not read; behind a
   paywall, and in _Historical Statistics of the United States_, series Eh128–130), or one built from Schwab's
   Appendix I (public domain; not read).
3. **April 1865** and the notes' use after the surrender.
4. **Pictures:** Commons has many notes (public domain); for a picture pass.
5. A symbol, if a source gives one other than `$`.

## Review (filled in by Claude Code)

Researched and integrated by Claude Code in one session, so there was no separate review. The table was re-read from
the page image, and the derived rates were checked against the built `history.json` by the golden test.
