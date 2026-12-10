# R-036 · English prices 1209–1498: cross-check

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-036 in BACKLOG.md](../../BACKLOG.md#r-036)                                                                                                            |
| Priority             | P2                                                                                                                                                       |
| Suited to            | Codex                                                                                                                                                    |
| Readiness            | Pilot ready                                                                                                                                              |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-036-medieval-english-cpi`                                                                                                                    |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

The app's English index for 1209–1498 is fitted to 22 of Clark's series and runs 11–20% below Clark's own index before 1330 (no meat, ale or rent). Cross-check it against Thorold Rogers, _A History of Agriculture and Prices in England_ (public domain) and Farmer's chapters in _The Agrarian History of England and Wales_ II–III, by decade.

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Review [deep-history-backlog §2.1](../../deep-history-backlog.md#21-pound-sterling-12091499-prices). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Pilot 1259–1329 where the present basket is weakest. Use Thorold Rogers and Farmer where supported; then cover all decades from 1209 through 1498 and flag partial decades.
- Methods: Academic books, page images and index comparison.
- Coordination: Coordinate archive access with [R-034](../../investigations/R-034-english-day-wages/TASK.md). Market FX benchmarks are [R-031](../../investigations/R-031-m5-exit-reference-conversions/TASK.md) and [R-054](../../investigations/R-054-market-versus-bullion/TASK.md).

## Deliverables

- `data/medieval-english-price-check.csv` with decade, comparable goods and locality, source values, app index, normalisation period, change or difference, limitations.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. Give each decade a comparison or an explicit evidence gap. Reproduce base and weights, show the claimed early divergence or its substitute test, and label different baskets.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.

## Commissioning prompt

[Submit this Deep Research packet](DEEP-RESEARCH-PROMPT.md). Its scope is narrower than the full task.
