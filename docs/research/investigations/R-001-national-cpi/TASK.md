# R-001 · World Bank CPI against national statistics offices

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-001 in BACKLOG.md](../../BACKLOG.md#r-001)                                                                                                            |
| Priority             | P1                                                                                                                                                       |
| Suited to            | Codex                                                                                                                                                    |
| Readiness            | Pilot ready                                                                                                                                              |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-001-national-cpi`                                                                                                                            |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

The UK's World Bank CPI ran 0.5–2.5 points a year above the ONS's over 1974–2001, and the app now uses the ONS. Do other major economies' World Bank series depart from their national offices' CPI the same way?

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Review [data-backlog, "UK prices"](../../data-backlog.md#uk-prices-ons-from-1950-clio-infra-for-17711870-2026-12-07). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Start with US and Canada, 1960 through the latest common completed year. Inventory the app's source by year and rule out non-comparable annual definitions. Then batch the other named economies by source family.
- Methods: Download and calculate.
- Backlog scope: In: the United States, Canada, France, Germany, Italy, Spain, the Netherlands, Sweden, Switzerland, Japan, Australia, India, Brazil, Mexico, South Africa; 1960 to today. Out: changing the data; economies already on a national series.
- Coordination: Share source inventories with [R-009](../../investigations/R-009-stale-price-indices/TASK.md) and [R-022](../../investigations/R-022-weo-cpi-joins/TASK.md). UK is a reference case and outside this sweep.

## Deliverables

- `data/cpi-comparison.csv` with economy, year, two annual-average series IDs and vintages, app value/tier, two year-on-year changes, percentage-point gap, cause or unknown.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. For each pilot economy account for every year in range. Calculate annual changes as 100 × (index in year y / index in year y−1 − 1). Flag every run with an absolute gap above 0.5 percentage points for at least three consecutive years. Complete the original country list in later batches or record an explicit exclusion for each.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.
