# R-030 · Metal parities: the yen before 1897, Argentina's paper peso, Cuba 1859–83

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-030 in BACKLOG.md](../../BACKLOG.md#r-030)                                                                                                            |
| Priority             | P3                                                                                                                                                       |
| Suited to            | Codex                                                                                                                                                    |
| Readiness            | Pilot ready                                                                                                                                              |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-030-metal-parity-exceptions`                                                                                                                 |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

Gold and silver parities match the app's 1880–1913 rates within 2% for the pound, mark, franc and guilder, but not the yen before 1897 or Argentina's paper peso. Explain each mismatch and find market rates. Also: which peso is Clio Infra's Cuba 1859–83?

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Review [data-backlog §5, "Next steps", items 1 and 3](../../data-backlog.md#5-coverage-gaps). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Start with the yen through 1896. Then handle the Argentine paper peso and the identity of Cuba's 1859–83 Clio series in separate packets.
- Methods: Economic history, Mint tables and rates comparison.
- Coordination: [R-038](../../investigations/R-038-japanese-ryo/TASK.md) owns the ryō through 1871. [R-054](../../investigations/R-054-market-versus-bullion/TASK.md) is a different period and can reuse the comparison method.

## Deliverables

- `data/metal-parity-exceptions.csv` with currency, year, legal metal standard, actual market rate, convertibility, quoted unit, existing entry and verdict.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. Give a bounded year span and one or more matched market/parity comparisons for each case, or documented absence. Identify Cuba's unit and series lineage before proposing any rate.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.
