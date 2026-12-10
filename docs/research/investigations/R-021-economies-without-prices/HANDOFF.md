# R-021 · Partial review handoff

[Verification](REPORT.md) · [Gibraltar annual CSV](data/gibraltar-annual-irp.csv) ·
[Original report](2026-12-08-R-021-gibraltar-east-germany.md)

1. **Gibraltar CPI.** After reuse review, add a dedicated official-source entry for the October
   2026 Gibraltar IRP calculator in the historical price-source registry. In
   `scripts/data/build-history.ts` use the candidate CSV's 1974–2026 annual means as the
   stand-alone base for `GI`, analogous to the existing yearbook seed path. Set tier B and use
   the note “Gibraltar Index of Retail Prices, annual mean of four quarterly observations
   for the local household basket.” Cite `IRP Calculator!W7:X220`, the quarterly schedule
   and the data vintage. Leave 1973 absent and preserve the nominal GIP/GBP path.
2. **Tests for integration.** Exercise the same-economy 2024→2025 and 1974→2025 conversions
   (100 GIP becomes 102.82 and 1,013.30 respectively), the 2024 and 2026 endpoints and the
   1973 missing request. Check unaffected Gibraltar sterling parity and UK purchasing power.
   The current FX data stop at 2025. Check a mixed-currency/time request around 2026 before
   release, since the valid same-currency price index can extend beyond FX.
3. **East Germany.** Keep p. 308 as a local benchmark. The five observed years, the scoped
   household definition, suppressed prices and 1990 seam are review constraints. Locate
   the Lund reconstruction values and confirm their reuse terms before proposing a series.

The [islands commission](DEEP-RESEARCH-PROMPT-ISLANDS.md) can run independently. South Yemen
and North Korea remain open. This handoff proposes changes for review.
