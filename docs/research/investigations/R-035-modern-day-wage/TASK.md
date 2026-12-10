# R-035 · A day of work today, beyond the US minimum wage

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-035 in BACKLOG.md](../../BACKLOG.md#r-035)                                                                                                            |
| Priority             | P3                                                                                                                                                       |
| Suited to            | Codex                                                                                                                                                    |
| Readiness            | Ready                                                                                                                                                    |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-035-modern-day-wage`                                                                                                                         |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

"Today" for a day of work is eight hours at the US federal minimum wage. Evaluate ILOSTAT's elementary-occupation earnings (CC BY 4.0) as a country-chosen or cross-country alternative: coverage, base year, PPP handling, update frequency, and how the median would be computed and explained.

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Review [m5/grain-wages.md §5, §7 item 5](../../m5/grain-wages.md). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Assess ILOSTAT elementary occupations for the US, UK and India first. Compare period and hours basis and separate market dollars and PPP options.
- Methods: Official download and comparison.
- Coordination: [R-034](../../investigations/R-034-english-day-wages/TASK.md) preserves historical comparability. [R-063](../../investigations/R-063-alternative-purchasing-power-measures/TASK.md) is the distinct income or PPP decision.

## Deliverables

- `data/present-day-wage-comparison.csv` with country, year, series, occupations, earnings and pay period, hours, FX or PPP, converted daily figure.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. Give a worked day-wage estimate or explain what missing observation would permit it for each of the three countries. State how a cross-country median treats differing source years, coverage and weights.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.
