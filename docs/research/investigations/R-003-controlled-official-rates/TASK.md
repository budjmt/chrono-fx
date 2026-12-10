# R-003 · Eastern-bloc and controlled official rates still rated A

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-003 in BACKLOG.md](../../BACKLOG.md#r-003)                                                                                                            |
| Priority             | P1                                                                                                                                                       |
| Suited to            | Codex                                                                                                                                                    |
| Readiness            | Pilot ready                                                                                                                                              |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-003-controlled-official-rates`                                                                                                               |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

These official rates are rated A for want of a quote saying the market rate differed: Poland 1979–84 (`PLZ`, World Bank) and Hungary 1968–84 (`HUF`). Also not covered by the premium data: the Soviet bloc beyond the entries already quoted, Iran before 1999, the Reichsmark 1934–48. Find quotable evidence of exchange controls or parallel premia for each, year by year.

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Review [data-backlog §3 and §5](../../data-backlog.md#3-curated-lists-needing-a-systematic-source). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Pilot Poland 1979–84 and Hungary 1968–84. For Iran, Reichsmark and the remaining Soviet bloc, inventory shipped A-rated official currency-years and put exact intervals into later packets before source work.
- Methods: Web, official reports and FX comparison.
- Backlog scope: In: those currencies and years. Out: years already rated C (see `EXCHANGE_CONTROLS` in `scripts/data/curation.ts`).
- Coordination: [R-004](../../investigations/R-004-exchange-controls-after-1998/TASK.md) owns post-1998 intervals. [R-010](../../investigations/R-010-un-rates-at-1970/TASK.md) and [R-011](../../investigations/R-011-doubtful-midcentury-rates/TASK.md) can share country reports without duplicating the rate-level adjudication.

## Deliverables

- `data/pre-1999-controls.csv` with currency ID, year or interval, published rate/tier, control or premium evidence, effective interval, tier and note.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. Account for all six Polish and seventeen Hungarian years, separating quoted control from measured divergence. Add a proposed EXCHANGE_CONTROLS entry only for the interval the source supports. Give the appraisal for years already being downgraded by another rule.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.
