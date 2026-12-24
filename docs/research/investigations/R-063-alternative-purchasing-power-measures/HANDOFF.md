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
