# R-063 · Second measures: purchasing power parity, share of income

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-063 in BACKLOG.md](../../BACKLOG.md#r-063)                                                                                                            |
| Priority             | P3                                                                                                                                                       |
| Suited to            | Deep Research                                                                                                                                            |
| Readiness            | Deferred                                                                                                                                                 |
| Dependencies         | Post-v1 commissioning decision.                                                                                                                          |
| Branch if authorised | `research/R-063-alternative-purchasing-power-measures`                                                                                                   |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

Both methods end at a market exchange rate, which undervalues money in poorer countries. Which open sources could give a second figure beside the result: the World Bank's PPP (`PA.NUS.PPP`, from 1990), wages or GDP per person for a "share of income" figure? Licences, coverage and how MeasuringWorth explains its "relative worth".

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Review [data-backlog §5, "Next steps", item 5](../../data-backlog.md#5-coverage-gaps); [TODO, "Ideas"](../../../../TODO.md#ideas-post-v1). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Post-v1. If commissioned, assess WDI PPP, wages and GDP per person as separately labelled measures, beginning with a common-year worked comparison for three economies.
- Methods: Academic evidence, official datasets and decision brief.
- Coordination: [R-035](../../investigations/R-035-modern-day-wage/TASK.md) covers the modern wage input. No dependency on this brief for modern or M5 core work.

## Deliverables

- `data/alternative-deflators-review.md` with measure, method and units, candidate publisher, coverage and licence, matched examples, limitation and recommendation.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. Give a source and terms verdict for each of the three alternatives, a reproducible shared-year example and a separate label for each user question. State what happens when a place or period lacks evidence.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.

## Commissioning prompt

[Submit this Deep Research prompt](DEEP-RESEARCH-PROMPT.md). Verify its returned evidence against the originals before handoff.
