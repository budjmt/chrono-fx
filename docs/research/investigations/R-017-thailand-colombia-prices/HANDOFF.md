# R-017 handoff · Early price indices in Thailand and Colombia

Codex, 2026-12-08. Baseline `844ba8c`, `history-eadc6b0213b9`. [Verification report](REPORT.md) and [year register](data/thai-colombian-price-joins.csv).

## Outcome

Partial handoff. Thailand's missing observation in the pilot is 1942. The pre-1942 Clio run is a rebased rice-and-cloth series. Bangkok annual price observations are available as a separate benchmark, and the sources disagree with the shipped series on both sides of the break. For Colombia, the apparent rise in 1932 comes from joining unlike scales. The existing Clio deposit and the contemporaneous food table agree on a fall of about 18.6%. A representative consumer-price join still needs a decision about scope.

| Acceptance criterion                                  | Result                                                                                                                                   |
| ----------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Disposition and evidence for every pilot year         | All 12 in the register. Both Colombian anchors and the relevant Bangkok source pages were checked.                                       |
| Original sources and redistribution terms             | Partial. Existing Clio deposit is CC0. New city and food sources are research benchmarks at this stage.                                  |
| App baseline, quantitative impact and regression risk | Replay covers domestic forward and reverse, cross-currency methods and same-year controls. The app's annual break issue is reproducible. |
| Unresolved sources and acquisition paths              | The report records original Thai and Colombian source locators, failed access and further checks.                                        |

## Integration decisions

1. Update the Thailand entry in `docs/research/data-backlog.md` §2. The current run covers 1902–1941 at C from Clio and is separated from the 1943 onward run by the 1942 gap. Add the original IBRD and UN references for Bangkok annual prices. Keep 1942 missing in this build while the base, basket and later linkage are determined. Use the paired IBRD/UN annual evidence for source verification of a Bangkok-only alternative.
2. Revise the Colombian §2 note to state that the current 10.38% rise in 1932 is produced by the join, while Clio file 575954, `Data!PW1186`, records −18.5841%. The 1935 Banco de la República `Total` row confirms a similar food movement, 70 to 57. It is approximately the same decline with potentially related source inputs. The verified 1937/38 worker values are 100.6 and 113.3. The shipped 1937 boundary is still a Clio level, used as the scale anchor for the League's 1938 replacement.
3. For the Colombian domestic series, prefer an explicitly rated estimate over the current scale difference if a historical food proxy is acceptable. Candidate `CPI_JOINS.CO` in `scripts/data/sources/un-yearbooks.ts` is `at: 1932`, `years: [1931, 1932]`, `ratio: 0.814159292035`. Proposed note “The 1931–32 join uses Clio Infra's recorded fall in prices. Contemporary multi-town food prices fell by a similar amount. The League index and the later price run may differ in scope.” The existing `joinRuns` path scales levels before the seam, keeps the later scale and sets D for the estimated join. Review the printed League series' sampling and the source lineage of Clio before adopting it. If reviewers decline a food-based estimate, keep separate runs and enforce any chosen break at the starting or ending period in both directions.
4. File the annual break issue for implementation review. `src/lib/domain/inflation.ts` must enforce `breakIn(s, lo, hi)` with annual endpoints as well as monthly ones, while preserving the existing reporting of genuinely missing years. The in-memory `breaks: [1932]` reproduction still returns 110.38 COP for 1931→32 and 90.59 for the reverse. It correctly rejects 1931→33. A dataset flag alone is insufficient for this particular annual boundary.

## Regression checks for implementation

- If the estimated seam is approved, 100 COP in 1931 becomes 81.415929 COP in 1932 and 100 COP in 1932 becomes 122.826087 COP in 1931, D, within 0.01 COP. Pre-seam and post-seam internal ratios should match the existing build. A same-year FX control and the US-price route should retain their own results.
- For a deliberate break, assert `no-price-index` when the boundary is the later annual endpoint, in both directions. Include longer annual spans, monthly endpoints and a short null run at a break. Confirm post-boundary comparisons succeed. Keep same-year FX available.
- Preserve the Thai 1940→41 domestic result of 165.25675 THB per 100 THB, C, while the pre-war proxy remains the app's stated measure. Confirm 1941→43 is unavailable through Thai prices. Any separate Bangkok variant needs its own stated basket and period.

None of these options add a verified new annual CPI observation to production now. The narrowed Colombian estimate would change results crossing 1932 by about 26.24% in the forward direction. Resolving the Thai run needs the original Bank of Thailand tables, their price definitions and an overlap study beyond the fiscal or December labels. The 1931–32 League bulletin and source lineage remain open for Colombia.
