# R-009 · Price indices that stopped

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-009 in BACKLOG.md](../../BACKLOG.md#r-009)                                                                                                            |
| Priority             | P2                                                                                                                                                       |
| Suited to            | Codex                                                                                                                                                    |
| Readiness            | Pilot ready                                                                                                                                              |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-009-stale-price-indices`                                                                                                                     |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

Syria, Curaçao, Burma and Eritrea end in 2019, the Cayman Islands and New Caledonia in 2016, Yemen in 2014; they are rated D after that (`STALE_AFTER`). Find newer figures from each statistics office or another open source.

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Review [data-backlog §5, "Indexes that stopped"](../../data-backlog.md#5-coverage-gaps). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Read current final CPI years and stale notes. Pilot Curaçao and the Cayman Islands before the other named economies. Use the issuer's statistics office first.
- Methods: Web, direct download and index comparison.
- Coordination: [R-001](../../investigations/R-001-national-cpi/TASK.md) may share national metadata; [R-022](../../investigations/R-022-weo-cpi-joins/TASK.md) owns WEO joins already rejected.

## Deliverables

- `data/stale-cpi-extensions.csv` with economy, shipped last year/tier, new years, source and index base, overlap changes, suggested join, gap disposition.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. For each country list every evidenced new year and any gap, or a precise unavailable result. Show an overlap-year comparison of changes, or request the exact missing join evidence. Record coverage breaks and the consequence of retaining the stale tag.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.
