# R-025 · Venezuela and Zimbabwe: parallel rates and a second price source

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-025 in BACKLOG.md](../../BACKLOG.md#r-025)                                                                                                            |
| Priority             | P2                                                                                                                                                       |
| Suited to            | Codex                                                                                                                                                    |
| Readiness            | Pilot ready                                                                                                                                              |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-025-venezuela-zimbabwe-parallel-rates`                                                                                                       |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

Venezuela's parallel rate for 2012–18; a second source for Zimbabwe's prices 1980–2007 (IMF country reports, which need a manual download); a better source than Wikipedia's press list for Zimbabwe's parallel rates 2001–08.

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Review [data-backlog §5](../../data-backlog.md#5-coverage-gaps); [m6-spec §3.2, §11](../../../m6-spec.md#11-what-changed-while-building). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Use separate packets for Venezuela 2012–18 parallel FX and Zimbabwe 1980–2007 CPI plus 2001–08 parallel FX. Pilot Venezuela and locate any precise lawful route to the Zimbabwe reports.
- Methods: IMF reports, archive scans and annualisation.
- Coordination: [R-026](../../investigations/R-026-zimbabwe-2008-09-join/TASK.md) owns Zimbabwe's late-2008 observations and early-2009 join.

## Deliverables

- `data/ve-zw-alternatives.csv` with economy and year, measure, currency variant, original unit, period-average basis, baseline, proposed tier.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. Cover each named year by a candidate or logged gap. Keep the Zimbabwe price-source cross-check independent and chart the difference where comparable. Document every redenomination applied.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.

## Commissioning prompt

[Submit the Deep Research prompt](DEEP-RESEARCH-PROMPT.md) for the bounded Venezuela source search. The Zimbabwe acquisition work can follow separately. Verify the returned records and replay any proposed annual replacement locally before handoff.
