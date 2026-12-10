# R-044 · The English penny: estimated stretches and prices

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-044 in BACKLOG.md](../../BACKLOG.md#r-044)                                                                                                            |
| Priority             | P3                                                                                                                                                       |
| Suited to            | Codex                                                                                                                                                    |
| Readiness            | Pilot ready                                                                                                                                              |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-044-english-penny-evidence`                                                                                                                  |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

The penny's silver is estimated for 797–850, 940–988 and 1088–1128, with no quotable figure in the sources read; Edgar's reform (c. 973) has no open source for its standard. Find quotable weights and fineness, and price points before 1209 beyond the serjeant's penny of the 1160s.

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Review [deep-history-backlog §2.3, §6](../../deep-history-backlog.md#23-english-penny-c-7801209-silver-and-sparse-prices); [m5/english-penny.md](../../m5/english-penny.md). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Prioritise 940–988 and the Edgar reform. Treat 797–850 and 1088–1128 as separate packets, with pre-1209 price points separate from assays.
- Methods: Numismatic papers, scan inspection and comparison.
- Coordination: [R-059](../../investigations/R-059-older-account-notation/TASK.md) may share historical texts about account notation. [R-036](../../investigations/R-036-medieval-english-cpi/TASK.md) starts at 1209.

## Deliverables

- `data/early-penny-anchors.csv` with anchor date/span, mint/issue, observed weight/fineness and sample, fine silver, source, old anchor, tier.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. Give a documented outcome for the three estimated intervals, the reform and a pre-1209 price search. Separate reported assay, legal standard and transcribed price. Calculate fine silver where supported.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.

## Commissioning prompt

[Submit this bounded Deep Research prompt](DEEP-RESEARCH-PROMPT.md). Check the resulting evidence against the originals before handoff.
