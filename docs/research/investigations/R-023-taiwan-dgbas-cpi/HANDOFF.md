# R-023 · Taiwan CPI review handoff

[Verification](REPORT.md) · [Annual comparison](data/taiwan-cpi.csv) · [Reproducible comparison](data/compare-taiwan.py)

For implementation review, register the DGBAS “Time Series of Consumer Price Indices”
source with OGDL-Taiwan-1.0 attribution in the historical price-source registry,
and load the completed annual values for `cpi.TW` ahead of the WEO fallback in
`scripts/data/build-history.ts`. Use the CSV's `proposed_index_2021_eq_100` for
1959–2025. Assign 1959–80 tier B, noting the publisher's linked urban series and
Taiwan Province inputs through 1970. Assign 1981–2025 tier A with the DGBAS source.
Leave the 2026 partial annual row out.

The existing `if (e === 'TW')` PWT logic can still chain 1951–58 at the first DGBAS
year, 1959. Keep tier C and identify the household consumption deflator as a proxy.
Retain the DGBAS publisher's continuity across its changes in geographic scope.
Use the Chinese landing page and workbook in provenance alongside the English table
and the open data statement.

Rebuild in integration and verify 1951→1958 and 1958→1959 preserve the old ratios,
1959→2025 returns about 1,036.90 TWD per 100 TWD with tier B, and 1980→1981
returns about 116.33 TWD with tier B. Check 2021→2025, no 2026 annual value, the early
source notes and no change to the TWD exchange series. See the verification report
for the full set of trial conversions. The trial used temporary source references.
