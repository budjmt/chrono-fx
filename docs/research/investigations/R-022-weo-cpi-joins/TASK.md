# R-022 · IMF WEO prices left out for disagreement

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-022 in BACKLOG.md](../../BACKLOG.md#r-022)                                                                                                            |
| Priority             | P3                                                                                                                                                       |
| Suited to            | Codex                                                                                                                                                    |
| Readiness            | Pilot ready                                                                                                                                              |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-022-weo-cpi-joins`                                                                                                                           |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

The WEO's index was left out for Armenia, Kazakhstan, Laos, Mongolia, Mozambique, Cambodia, São Tomé, South Sudan and Yemen because it disagrees with the other index near the join. Which is right in each case?

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Origin shared with [R-021](../../investigations/R-021-economies-without-prices/TASK.md). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Start with Armenia and Yemen. Use IMF WEO actuals and the specific competing source, then batch remaining economies by what underlies the conflict.
- Methods: Download and programme comparative analysis.
- Coordination: Coordinate recent prices with [R-009](../../investigations/R-009-stale-price-indices/TASK.md). Preserve the distinction between WEO actuals and forecasts.

## Deliverables

- `data/weo-cpi-joins.csv` with economy, year, app and WEO changes, source vintage, comparable neighbour or independent check, join verdict.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. Compare annual changes on each side of each candidate join and show gaps, rebases or scope differences. Account for all nine economies by a retained break, a supported join or a documented blocker.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.
