# R-062 · The audit's uncertain sample values

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-062 in BACKLOG.md](../../BACKLOG.md#r-062)                                                                                                            |
| Priority             | P2                                                                                                                                                       |
| Suited to            | Codex                                                                                                                                                    |
| Readiness            | Baseline check first                                                                                                                                     |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-062-uncertain-sample-values`                                                                                                                 |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

The audit of 2026-12-06 left 38 sample values uncertain (a parity, peg or partial series might give a rate, or the app defers the currency). Data has been rebuilt since. Re-check each against the current `history.json` and settle it: a rate exists and is right, a rate exists and is wrong, or a documented rate is missing (with the source).

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Review [currency-audit-report.md, "Sample values", "Uncertain (38)"](../../../currency-audit-report.md#sample-values). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Freeze the original 38 samples by identity, amount and period. Reproduce from the current engine, then search only for genuine residuals; deduplicate later extra and unresolved cases before proposing a follow-up.
- Methods: Repository sweep, calculation and targeted source checks.
- Coordination: Share candidate rate evidence with [R-013](../../investigations/R-013-asian-fx-gaps/TASK.md) to [R-016](../../investigations/R-016-liberia-market-rates/TASK.md) as applicable; keep the current-output audit independent.

## Deliverables

- `data/uncertain-samples.csv` with audit key, currency/period/amount, app method and steps, source comparison, current tier, verdict, unresolved evidence.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. Account for all 38 before expanding scope. Keep missing app routes, evidenced errors and changes since the audit distinct. Reproduce each wrong value with a pinned input and source or consistency check.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.
