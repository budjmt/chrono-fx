# R-055 handoff: Cities and regions as economies

| Field                  | Value                                                                                       |
| ---------------------- | ------------------------------------------------------------------------------------------- |
| Task                   | R-055                                                                                       |
| From                   | Claude Code subagent (Opus 5.5), research role                                              |
| Date                   | 2026-12-13                                                                                  |
| Checkout and baseline  | 53eb213; history-c699bfe35e4c; unrelated local changes (Malta picture, catalog.json, index.json) |
| Report                 | `REPORT.md` in this task folder                                                             |

The harness blocked the subagent from writing this file and REPORT.md; Claude Code saved both from its returned text
on 2026-12-13, and moved its CSV here from the folder it had been told to create.

## Outcome

Answered as a decision brief. Recommend option C, as set out in REPORT.md. No data change.

## Acceptance criteria

| Criterion                                         | Met?   | Evidence                                          |
| ------------------------------------------------- | ------ | ------------------------------------------------- |
| Cover the named geography groups, with ambiguities | yes   | REPORT Inventory; CSV                             |
| Two scoped series distinguished, recommendation   | yes    | REPORT "Two series distinguished", Options        |
| S4                                                | yes    | REPORT Unverified leads / gaps                    |
| S5                                                | yes    | data/historical-economy-scope.csv; this folder    |

## Proposed changes (only if the user picks C)

1. **types.ts:25-26**: document `EconomyId` as "ISO 3166 alpha-2, 'EA', or the app's polity code (X-ROM)".
2. **types.ts, History**: add optional `places?: Record<EconomyId, {from: Year; to: Year; place: string; kind:
   'city'|'region'|'country'; measure: 'basket'|'one-good'|'inflation-rate'}[]>`.
3. **build-history.ts**: fill `places`:
   - GB 1209–1498: England, region, basket
   - FR 1500–1797: Paris, city, basket
   - JP 1741–1817: Kyoto, city, basket
   - JP 1818–1870: Kyoto, Osaka and Edo, city, basket
   - CN 1739–1798: Hanyang, city, one-good
4. **ancient.ts:1289-1300 and SeriesAnchor**: add optional `place` (Egypt, Babylon, Athens, Francia, Constantinople,
   Southern England, England).
5. **Explanation.svelte:50-54, 276-279**: name the place and the measure. **why.ts**: add the reason "Prices in one
   city stand in for the country."
6. **spec §10 Q1 and §6.1**: record the decision. Fix spec.md:296 (`economy` is optional).

## Proposed golden tests

- Factors are unchanged. Add a test that `history.places.CN` covers 1739–1798 as Hanyang, one-good.
- Add a test that the step for X-XLT 1600 → 2020 by prices carries place Paris.

## Decisions needed

**A, B or C.** Recommend C:

- It matches every series the app has: one route per currency-year.
- It is additive.
- It leaves room for a "choose a place" feature later.

B is worth it only if users are to choose between overlapping places.

## Documents to update

- spec.md §10 Q1
- TODO.md lines 19 and 47
- deep-history-backlog.md §1, "Economies that aren't countries"
- BACKLOG R-055; R-051 and R-048: unblock as comparison points
- R-046 status (line 86) looks stale

## Not checked

- Locality of the seven Clio runs before 1800.
- The Clio quote, which was relayed by a fetch tool.
- A Venice price source.

## Follow-up tasks

- Clio Infra pre-1800 provenance per economy (ES, NL, NO, PT, SE, TR, US, ZA).
- A Venice prices and wages source with a licence (HPW, Malanima).
- Florence prices from Allen–Unger for X-XFL (CC0, 1286–1620).

## Review (filled in by Claude Code)
