# R-028 · Bosnia 1992–93, Guinea-Bissau, Hungary 1945–52

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-028 in BACKLOG.md](../../BACKLOG.md#r-028)                                                                                                            |
| Priority             | P3                                                                                                                                                       |
| Suited to            | Codex                                                                                                                                                    |
| Readiness            | Pilot ready                                                                                                                                              |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-028-bosnia-guinea-bissau-hungary`                                                                                                            |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

Bosnia's exchange rates 1992–93; Guinea-Bissau's prices before 1980 and the peso's market rate in the 1980s; Hungary's 1945 yearly figure, and why Clio Infra's 1946–52 run rises 2.71-fold where the official index has 2.62.

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Review [data-backlog §5, "Bosnia and Guinea-Bissau", "Hungary across 1946"](../../data-backlog.md#5-coverage-gaps). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Run separate Bosnia 1992–93 FX, Guinea-Bissau CPI before 1980/1980s market peso and Hungary 1945/1946–52 annual packets. Start with Bosnia's two years.
- Methods: Local sources, scans and comparison.
- Coordination: [R-027](../../investigations/R-027-episode-months-and-yugoslav-days/TASK.md) owns monthly Hungary. No dependency between the three country packets.

## Deliverables

- `data/bosnia-guinea-hungary.csv` with economy, period, prior values, new value or index change, regime or scope, source, disposition.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. Account for both Bosnia years and explicitly state different rates where regions used different monies. Bound the Guinea-Bissau CPI search and show the Hungarian cumulative comparison with a sourced explanation or open cause.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.
