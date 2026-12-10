# R-039 · The Shanghai tael before 1857

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-039 in BACKLOG.md](../../BACKLOG.md#r-039)                                                                                                            |
| Priority             | P3                                                                                                                                                       |
| Suited to            | Codex                                                                                                                                                    |
| Readiness            | Ready                                                                                                                                                    |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-039-shanghai-tael`                                                                                                                           |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

Allen–Unger's tael is a general one of 37.3 g, 6% off the 1857 dollar rate. What was the Shanghai tael's silver before 1857, from a quotable source?

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Review [deep-history-backlog §6, item 4](../../deep-history-backlog.md#6-order-of-work). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Identify the Shanghai standard and year range before 1857. Trace the basis of the comparison rate in 1857 and distinguish the local tael from other units labelled tael.
- Methods: Historical trade tables and metrology.
- Coordination: [R-043](../../investigations/R-043-parallel-chain-feasibility/TASK.md)'s Chinese chain can reuse the identity findings.

## Deliverables

- `data/shanghai-tael-metrology.csv` with tael type, year/span, weight and fineness, fine silver, conversion relation, source, tier.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. Give a cited local standard or documented gap, and reproduce the 1857 comparison in the same unit if evidence allows. Reject candidates lacking a local monetary identity.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.

## Commissioning prompt

[Submit this bounded Deep Research prompt](DEEP-RESEARCH-PROMPT.md). Check the resulting evidence against the originals before handoff.
