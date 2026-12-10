# R-052 · Athenian prices and wages

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-052 in BACKLOG.md](../../BACKLOG.md#r-052)                                                                                                            |
| Priority             | P3                                                                                                                                                       |
| Suited to            | Deep Research                                                                                                                                            |
| Readiness            | Ready                                                                                                                                                    |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-052-athenian-prices-and-wages`                                                                                                               |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

The drachma (`X-XAR`) has two points from Wikipedia. Loomis's _Wages, Welfare Costs and Inflation in Classical Athens_ is under copyright and in print. Find open or quotable sources for Athenian prices and wages, 5th–4th century BCE.

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Review [deep-history-backlog §4, §6 item 7](../../deep-history-backlog.md#4-other-ancient-currencies-worth-adding). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Focus on Athens in the 5th–4th century BCE. Treat grain, wages, public pay and regulated prices separately, and use the existing two secondary points as baseline checks.
- Methods: Academic search, epigraphy, direct records and calculations.
- Coordination: [R-033](../../investigations/R-033-ancient-gold-silver/TASK.md) may improve metal comparisons, but monetary evidence in drachmas can be assessed independently.

## Deliverables

- `data/athenian-price-wage-anchors.csv` with place/date/span, original unit, observation type, quantity and price/wage, measure conversion, source/tier.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. Give separate dispositions for prices and wages. Each proposed anchor needs a quotable original or scholarly locator, a justified span and a supported unit. If Loomis is inaccessible, identify the exact route and alternative searches.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.

## Commissioning prompt

[Submit this Deep Research prompt](DEEP-RESEARCH-PROMPT.md). Verify its returned evidence against the originals before handoff.
