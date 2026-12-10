# R-007 · Unexplained extreme moves rated D

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-007 in BACKLOG.md](../../BACKLOG.md#r-007)                                                                                                            |
| Priority             | P2                                                                                                                                                       |
| Suited to            | Codex                                                                                                                                                    |
| Readiness            | Pilot ready                                                                                                                                              |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-007-extreme-price-moves`                                                                                                                     |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

These moves are rated D because no cited event explains them. Likely errors in Clio Infra: CPI China 1912, Thailand 1913 and 1920, Colombia 1902. Plausibly real: Cuba 1932, Thailand 1931, Colombia 1921 and 1930, Venezuela 1921, the Philippines 1946–47, Greece and South Africa 1902. For each, find a second price series or a quote stating the move.

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Review [data-backlog §3, "Extreme moves"](../../data-backlog.md#3-curated-lists-needing-a-systematic-source). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Freeze the anomaly list against the current D segments. Pilot the likely errors (China 1912, Thailand 1913 and 1920, Colombia 1902), then review the remaining named moves by country.
- Methods: Web, printed tables and index comparison.
- Coordination: Share Thailand and Colombia evidence with [R-017](../../investigations/R-017-thailand-colombia-prices/TASK.md) and yearbook scans with [R-018](../../investigations/R-018-pre-1945-price-joins/TASK.md).

## Deliverables

- `data/extreme-moves.csv` with economy, year, shipped levels and change, cross-check source and change, cause, proposed entry or retained D.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. Account for every named move after all packets. For each pilot give a numeric comparison or an exact failed search, distinguish rebasing from an actual movement, and avoid lifting D based solely on a general event.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.
