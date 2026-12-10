# R-053 · The florin in sterling, c. 1300

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-053 in BACKLOG.md](../../BACKLOG.md#r-053)                                                                                                            |
| Priority             | P3                                                                                                                                                       |
| Suited to            | Codex                                                                                                                                                    |
| Readiness            | Ready                                                                                                                                                    |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-053-florin-sterling-1300`                                                                                                                    |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

No open, page-checked source gives the florin's rate in sterling around 1300, which would test the gold:silver bridge between the florin and the pound.

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Review [m5/golden-refs.md §5](../../m5/golden-refs.md). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Search 1290–1310 first for a contemporaneous florin/sterling quotation, widening only to date-bracket it explicitly. Separate market exchange from ratio inferred through silver or gold.
- Methods: Medieval exchange records and metrology.
- Coordination: Feeds [R-031](../../investigations/R-031-m5-exit-reference-conversions/TASK.md)'s optional benchmark and [R-054](../../investigations/R-054-market-versus-bullion/TASK.md)'s overlap inventory. Reuse sources located by [R-037](../../investigations/R-037-early-exchange-and-silver-sources/TASK.md).

## Deliverables

- `data/florin-sterling-evidence.csv` with place/date, currency standard, quotation direction, nominal basis, inverse and app comparison, source.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. Return a dated primary or scholarship-backed candidate or an itemised failed search. Show one supported same-direction comparison to the app's bullion bridge when possible.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.

## Commissioning prompt

[Submit the Deep Research prompt](DEEP-RESEARCH-PROMPT.md) for the primary-source search. Verify the returned quotation and its app comparison locally.
