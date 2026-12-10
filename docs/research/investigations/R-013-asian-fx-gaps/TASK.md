# R-013 · Exchange-rate gaps before 1960: Asia

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-013 in BACKLOG.md](../../BACKLOG.md#r-013)                                                                                                            |
| Priority             | P2                                                                                                                                                       |
| Suited to            | Codex                                                                                                                                                    |
| Readiness            | Pilot ready                                                                                                                                              |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-013-asian-fx-gaps`                                                                                                                           |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

Annual rates are missing for Mongolia before 1955, China before 1950, Indonesia 1946–49, Cambodia before 1954 and 1975–79, Vietnam before 1983, Thailand 1942–47, Japan 1942–45, Afghanistan 1927–54, Nepal 1933–51 and the pataca 1950–66. Check each against `history.json` first: some may have been filled since.

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Review [data-backlog §5, "Still missing"](../../data-backlog.md#5-coverage-gaps); [TODO, "Data gaps"](../../../../TODO.md#data-gaps). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Start with Indonesia 1946–49 and Japan 1942–45. For the other named currencies, bound each window by validity and the first shipped observation before searching, including explicitly named spans after 1960.
- Methods: Baseline inventory, archives, scans and conversion.
- Backlog scope: Out: currencies not in the catalog (R-024).
- Coordination: [R-024](../../investigations/R-024-missing-historical-currencies/TASK.md) handles currencies absent from the catalog. Share overlap with [R-030](../../investigations/R-030-metal-parity-exceptions/TASK.md) for the yen.

## Deliverables

- `data/asian-fx-gaps.csv` with currency ID, year, dense and convertible statuses, candidate, rate basis and unit, tier, source or next lead.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. Cover each year of both pilots. Inventory every remaining named currency before transcription, marking new values separately from pegs, occupation rates and genuine gaps.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.

## Commissioning prompt

[Submit the first Deep Research packet](DEEP-RESEARCH-PROMPT.md). The broader task retains its existing scope.
