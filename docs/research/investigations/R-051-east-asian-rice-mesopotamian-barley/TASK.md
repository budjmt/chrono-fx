# R-051 · Rice for East Asia; barley norms for Mesopotamia

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-051 in BACKLOG.md](../../BACKLOG.md#r-051)                                                                                                            |
| Priority             | P3                                                                                                                                                       |
| Suited to            | Codex                                                                                                                                                    |
| Readiness            | Pilot ready                                                                                                                                              |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-051-east-asian-rice-mesopotamian-barley`                                                                                                     |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

Rice prices and wages for China (Ming and Qing) and Japan (Bassino–Ma) for an "in rice" measure; the Ur III and Eshnunna barley norms and Hammurabi's wages as points; Altaweel and Squitieri's Appendix A:4; the HPW `.xls` files (Canton, Korea).

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Review [m5/grain-wages.md §7](../../m5/grain-wages.md); [deep-history-backlog §1, §6 item 7](../../deep-history-backlog.md#6-order-of-work). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Separate China rice, Japan rice and Mesopotamian barley. Start with one East Asian dataset and its price/weight units. Triage the HPW workbooks separately from legal or administrative norms.
- Methods: Archive discovery, worksheet parsing, texts and metrology.
- Coordination: Use [R-038](../../investigations/R-038-japanese-ryo/TASK.md)'s Japanese source register. [R-052](../../investigations/R-052-athenian-prices-and-wages/TASK.md) owns Athens.

## Deliverables

- `data/grain-and-wage-anchors.csv` with place, date/span, rice/barley and trade unit, observation type, measure, conversion, source, terms and rationale.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. Return a usable or unsuitable verdict for both East Asian scopes and the Mesopotamian leads. State whether each barley fact is a transaction, administrative norm or law and propose a supported anchor span only.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.

## Commissioning prompt

[Submit this bounded Deep Research prompt](DEEP-RESEARCH-PROMPT.md). Check the resulting evidence against the originals before handoff.
