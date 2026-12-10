# R-055 · Decision brief: cities and regions as economies

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-055 in BACKLOG.md](../../BACKLOG.md#r-055)                                                                                                            |
| Priority             | P3                                                                                                                                                       |
| Suited to            | Codex                                                                                                                                                    |
| Readiness            | Ready                                                                                                                                                    |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-055-historical-economy-geography`                                                                                                            |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

Should `EconomyId` map to cities and regions with validity ranges? Inventory the pre-modern price and wage series the app uses or could use by place (Allen–Unger's cities, Roman Egypt, Babylon, Florence, Venice, Paris), with their years, and what modern territories each would cover for search.

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Review [spec §10 Q1](../../../spec.md#10-open-questions); [deep-history-backlog §1, "Economies that aren't countries"](../../deep-history-backlog.md#1-engineering-first-blocks-everything-before-1000). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Inventory the six named historical research areas and separate actual observed city/region from candidate search territories and polity boundaries.
- Methods: Repository inventory, source scopes and decision brief.
- Coordination: Can inform later price integration from [R-046](../../investigations/R-046-livre-tournois-prices/TASK.md), [R-048](../../investigations/R-048-roman-price-wage-anchors/TASK.md), [R-051](../../investigations/R-051-east-asian-rice-mesopotamian-barley/TASK.md) and [R-052](../../investigations/R-052-athenian-prices-and-wages/TASK.md). Research in those tasks can proceed independently.

## Deliverables

- `data/historical-economy-scope.csv` with series, locality, period, measure, historical coverage, applicant currency, modern search territory, source.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. Cover all named geography groups with examples of ambiguity or gaps. Show how two representative scoped price/wage series would be distinguished and record a decision recommendation.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.
