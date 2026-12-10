# R-026 · Zimbabwe, November 2008 – early 2009

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-026 in BACKLOG.md](../../BACKLOG.md#r-026)                                                                                                            |
| Priority             | P2                                                                                                                                                       |
| Suited to            | Deep Research                                                                                                                                            |
| Readiness            | Ready                                                                                                                                                    |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-026-zimbabwe-2008-09-join`                                                                                                                   |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

There is no price index from mid-November 2008 to January 2009, and cash and bank rates differ a thousandfold. Find any price evidence for those months, and a price survey in both currencies around early 2009 that would join the old dollar to the US-dollar years better than the current estimate (`CPI_JOINS`, rated D).

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Review [m6-spec §10](../../../m6-spec.md#10-left-to-do); [TODO, "M6 follow-ups"](../../../../TODO.md#m6-follow-ups). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Treat mid-November 2008–January 2009 and the early-2009 rebasing as two parts. Seek a dual-currency price survey first, with contemporaneous cash and bank tables as separate evidence.
- Methods: Academic and official sources, scans, join analysis.
- Coordination: [R-025](../../investigations/R-025-venezuela-zimbabwe-parallel-rates/TASK.md) owns earlier alternative series. Share relevant reports and unit mapping.

## Deliverables

- `data/zimbabwe-join-evidence.csv` with date, price or FX, old cash/bank unit or USD, basket and sample, source/locator, join inputs and result, tier.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. Account for November, December and January distinctly. Show a dual-currency overlap and sensitivity for any replacement join, or explain which missing survey prevents it. Do not derive a CPI level solely from a cash or bank exchange quote.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.

## Commissioning prompt

[Submit this Deep Research prompt](DEEP-RESEARCH-PROMPT.md). Verify its returned evidence against the originals before handoff.
