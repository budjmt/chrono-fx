# R-010 · Czechoslovakia and North Korea at 1970

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-010 in BACKLOG.md](../../BACKLOG.md#r-010)                                                                                                            |
| Priority             | P2                                                                                                                                                       |
| Suited to            | Codex                                                                                                                                                    |
| Readiness            | Ready                                                                                                                                                    |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-010-un-rates-at-1970`                                                                                                                        |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

The official rates to 1969 (7.20 and 1.20) meet the UN's series from 1970 (27 and 2.57), though the official ones hadn't changed by January 1970. Which rate did the UN's national accounts file use, and how should the two runs join?

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Review [data-backlog §5, "Disagreements"](../../data-backlog.md#5-coverage-gaps). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Limit to the Czechoslovak and North Korean rates on either side of 1970. Trace the UN Main Aggregates figures through its methodology and compare the quoted effective terms during 1968–72.
- Methods: UN metadata, archive reports and calculation.
- Coordination: Share North Korean identity notes with [R-024](../../investigations/R-024-missing-historical-currencies/TASK.md) and controlled-rate context with [R-003](../../investigations/R-003-controlled-official-rates/TASK.md).

## Deliverables

- `data/un-rate-joins.csv` with currency, year, official rate and unit, UN figure and basis, difference, proposed join or warning.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. Account for each country across 1969 and 1970, classify the UN rate where the metadata supports it, and recommend a handling with tier for each join. An unexplained basis remains explicitly unresolved.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.

## Commissioning prompt

[Submit this bounded Deep Research prompt](DEEP-RESEARCH-PROMPT.md). Check the resulting evidence against the originals before handoff.
