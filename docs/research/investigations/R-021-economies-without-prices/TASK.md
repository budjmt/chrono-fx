# R-021 · Economies with no price index

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-021 in BACKLOG.md](../../BACKLOG.md#r-021)                                                                                                            |
| Priority             | P3                                                                                                                                                       |
| Suited to            | Codex                                                                                                                                                    |
| Readiness            | Pilot ready                                                                                                                                              |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-021-economies-without-prices`                                                                                                                |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

North Korea, East Germany, South Yemen, the Falklands, Gibraltar and Saint Helena have no price series. Find one (official, a reconstruction, or a GDP deflator as used for Bermuda, Cuba and Monaco).

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Review [data-backlog §5, "More prices from the IMF WEO"](../../data-backlog.md#5-coverage-gaps). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Confirm the six absent CPI keys and pilot East Germany and Gibraltar. Separate CPI, wholesale series and GDP deflators in the search and assess the intended geographic scope.
- Methods: Publisher and academic search, candidate comparison.
- Coordination: [R-022](../../investigations/R-022-weo-cpi-joins/TASK.md) handles existing series joins. [R-010](../../investigations/R-010-un-rates-at-1970/TASK.md) and [R-024](../../investigations/R-024-missing-historical-currencies/TASK.md) address North Korean FX and identities separately.

## Deliverables

- `data/missing-economy-prices.csv` with economy, candidate series, year range, measure, base, publisher, current fallback, terms, viability.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. Cover all six named economies by a usable source or a documented search outcome. Quantify span and at least one consistency check where possible, and explain the tier penalty for any proxy.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.

## Commissioning prompt

[Submit this standalone Deep Research packet](DEEP-RESEARCH-PROMPT.md). The broader task retains its existing scope.

The first packet is [in review](HANDOFF.md). [Submit the Falkland Islands and Saint Helena follow-up prompt](DEEP-RESEARCH-PROMPT-ISLANDS.md) as a separate packet.

The [Aden source check](SOUTH-YEMEN-REPORT.md) identifies three city-level panels.
[Submit the South Yemen prompt](DEEP-RESEARCH-PROMPT-SOUTH-YEMEN.md) for scope, missing years and series breaks.

The [South Yemen handoff](SOUTH-YEMEN-HANDOFF.md) records the verified Aden follow-up and open countrywide scope.
