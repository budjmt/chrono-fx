# R-063 handoff · Household purchasing power

Codex, 2026-12-22, local main `848b4769`. [Report and baseline](REPORT.md) · [Matched results](data/example.csv)

Decision brief ready for review. All three source, terms and worked comparison questions are covered in
[the review](data/alternative-deflators-review.md). The report gives the coverage ceiling, comparison
with the app, checks and exclusions. No production data or code changed.

1. Propose a separate “Household purchasing power” option in docs/spec.md §4.2. Keep the current defaults.
   Add a place on each side to this comparison and to shared links. Show year, place, measure and basis.
2. In scripts/data/sources and build-history.ts, key PA.NUS.PRVT.PP by economy, year and release.
   Join to a reviewed local unit, participation and estimate flags. Do not load it into History.fx.
3. In src/lib/domain/types.ts and convert.ts handle this explicit method before nominal identity.
   Require both annual factors. Do not fall back to GDP PPP, exchange, a neighbouring year or US prices.
4. Test 2021 US$100 → ₹1,946.90 (proposed B for the reviewed subset), Germany €100 → Portugal €82.47,
   reverse from unrounded values, same-place identity, missing place, missing factor, ambiguous TRL and
   unequal years. Cent tolerance on display. Ordinary US$100 → ₹7,391.80 (A) must remain unchanged.
5. Record the narrower indicator in data-backlog §5 and the factor check alongside R-035 at review.
   Retain the UK minimum wage. The current study leaves the cross-year method for a separate test.

Use the [six reviewed 2021 factors](data/benchmark.csv) for the first implementation.
[Benchmark tests and limits](REPORT.md#reviewed-benchmark-subset) cover currency identity,
vintage and participation. Review question — extend to other years? Default to 2021 only
until each vintage and local unit has a comparable audit.

## Integration, 2026-12-24

Claude Code. The user lifted the hold on household PPP on 2026-12-24 and asked for it to be somewhat robust.
Built as an option of its own (spec F9, §4.2, D16); the default results are unchanged. The source, checks and
counts are in [m0-data-sources.md](../../m0-data-sources.md#household-purchasing-power-2026-12-24-r-063).

Departures from the recommendations above:

- **1990–2025 and 205 places, not 2021 and six.** The API's `footnote=y` gives each figure's origin ("ICP benchmark
  PPP", "Imputed PPP based on a regression model"), which the first extract lacked. That settles participation year by
  year. The unit of each year is found by comparing the World Bank's own rate with the app's.
- **TRL of 2004 is available.** The World Bank states Turkey's whole series in new lira. Its rate for 2004 is a
  millionth of the app's for TRL, so the factor is turned back at the fixed ratio. 2005 is unaffected.
- **Different years are compared,** by carrying the earlier side to the later year with its own place's consumer
  prices. The factors are the later year's in both directions, so the reverse gives the amount back.
- **"Now" is 2025,** the latest year with factors, and the result names it. A place whose figures end earlier has none.
