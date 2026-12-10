# R-014 · Exchange-rate gaps before 1960: Europe, Africa, the Americas

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-014 in BACKLOG.md](../../BACKLOG.md#r-014)                                                                                                            |
| Priority             | P2                                                                                                                                                       |
| Suited to            | Codex                                                                                                                                                    |
| Readiness            | Pilot ready                                                                                                                                              |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-014-wartime-regional-fx-gaps`                                                                                                                |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

Cover the missing or unsupported annual exchange rates in Albania 1946–48, Germany 1945–48, Bulgaria 1945, Hungarian pengő 1942–46, Paraguay 1943–45 and Mauritius 1934–47 after reconciling the latest build. Inventory all other 1946–49 gaps.

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

The dated coverage inventory in the orientation audit supersedes the intake's 26–62 count under a dense catalog-valid metric. A missing dense rate can still have a peg or conversion path.

Origin shared with [R-013](../../investigations/R-013-asian-fx-gaps/TASK.md). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: First inventory 1946–49 per currency under both dense FX and runtime USD reachability. Then pilot Albania 1946–48 and the German 1945–48 gap. The dated audit found 92/94/100/101 dense valid IDs across those four years.
- Methods: Programmatic coverage, archive scans and calculation.
- Coordination: [R-015](../../investigations/R-015-yugoslavia-long-series/TASK.md) owns Yugoslavia and [R-024](../../investigations/R-024-missing-historical-currencies/TASK.md) owns missing catalog IDs. Spain 1946–48 is [R-002](../../investigations/R-002-spain-1946-48/TASK.md).

## Deliverables

- `data/wartime-fx-gaps.csv` with currency ID, year, validity, dense and runtime availability, peg or lineage, proposed annual value/tier or next source.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. Return four year-specific lists before filling. Cover each bounded pilot year and schedule Bulgaria, Hungary, Paraguay, Mauritius and other remaining gaps by archive. Label which claims are controls or occupied-market quotes.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.

## Commissioning prompt

[Submit the first Deep Research packet](DEEP-RESEARCH-PROMPT.md). The broader task retains its existing scope.
