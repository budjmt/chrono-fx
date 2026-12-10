# R-029 · High-inflation episodes of older currencies

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-029 in BACKLOG.md](../../BACKLOG.md#r-029)                                                                                                            |
| Priority             | P3                                                                                                                                                       |
| Suited to            | Codex                                                                                                                                                    |
| Readiness            | Pilot ready                                                                                                                                              |
| Dependencies         | [R-019](../R-019-hard-to-fetch-files/HANDOFF.md) supplied originals for Austria and Greece.                                                              |
| Branch if authorised | `research/R-029-earlier-hyperinflations`                                                                                                                 |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

Monthly prices and rates for Austria, Hungary and Poland 1921–24, Greece 1941–44 and China 1947–49, so they can be opened as episodes like Germany 1923 (spec §6.4).

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Review [data-backlog §3, "High-inflation episodes"](../../data-backlog.md#3-curated-lists-needing-a-systematic-source). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Use the checked Austrian prices and FX in the [Austria handoff](HANDOFF.md). Greece 1941–44, Hungary and Poland 1921–24, and China 1947–49 are independent tranches.
- Methods: Statistical archives, image transcription and joins.
- Coordination: Use the Greek scan acquired in R-019 and distinguish source verification from permission for publication. Hungary, Poland and China may start independently.

## Deliverables

- `data/older-episode-months.csv` with economy, month, inflation or FX, measure a named index, series base, rate basis, stable anchor, provenance.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. For each assigned episode inventory every month in the proposed window and show actual missing months, valid price/FX evidence and what connects the stable periods. An episode with no supported join is a partial result.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.
