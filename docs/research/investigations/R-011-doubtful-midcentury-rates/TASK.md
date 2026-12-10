# R-011 · Doubtful single rates: Austria 1950, Israel 1953–55, France 1949, Taiwan 1950–56

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-011 in BACKLOG.md](../../BACKLOG.md#r-011)                                                                                                            |
| Priority             | P2                                                                                                                                                       |
| Suited to            | Codex                                                                                                                                                    |
| Readiness            | Pilot ready                                                                                                                                              |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-011-doubtful-midcentury-rates`                                                                                                               |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

Settle each: Austria 1950 (the IMF's 20.00 against 16.3 by the dates of change); Israel 1953–55 (one of several rates); the French franc 1949 (Clio Infra's 237 against 289); Taiwan 1950–56 (the IMF's 15.65, 18.78 and 32.28, each for two years: year-end or one of several?).

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Review [data-backlog §5, "Rates checked against West Germany's tables"](../../data-backlog.md#5-coverage-gaps). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Start with Austria 1950 and France 1949, then Israel 1953–55 and Taiwan 1950–56. Check whether each series reports period-average, trade, official or year-end rates.
- Methods: Archive tables, PDF images and annualisation.
- Coordination: [R-013](../../investigations/R-013-asian-fx-gaps/TASK.md) and [R-014](../../investigations/R-014-wartime-regional-fx-gaps/TASK.md) own missing rates, rather than these populated disputes.

## Deliverables

- `data/disputed-fx.csv` with currency, year, competing quoted rates, averaging basis, app rate/tier, calculated alternative, disposition.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. Cover the two single-year pilots and each year in the two later spans. Reconstruct date-weighted figures where the schedule is complete and record the reason for leaving any value alone.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.

## Commissioning prompt

[Submit this Deep Research packet](DEEP-RESEARCH-PROMPT.md). Its scope is narrower than the full task.
