# R-040 · The pound Scots

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-040 in BACKLOG.md](../../BACKLOG.md#r-040)                                                                                                            |
| Priority             | P2                                                                                                                                                       |
| Suited to            | Deep Research, then Codex                                                                                                                                |
| Readiness            | Pilot ready                                                                                                                                              |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-040-pound-scots`                                                                                                                             |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

The pound Scots joins sterling at 12:1 at the Act of Union (1707), an exact legal ratio. Gather what a catalog entry needs: the quoted ratio, its silver by period, the years of use, and prices (Gibson and Smout, _Prices, Food and Wages in Scotland 1550–1780_: licence and access).

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Review [deep-history-backlog §3](../../deep-history-backlog.md#3-parallel-chains-after-the-spine). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Verify the 1707 legal conversion first, then scope eligible Scottish price and silver series by place, years and unit.
- Methods: Primary law, academic sources, scans and comparison.
- Coordination: Independent legal tranche. [R-054](../../investigations/R-054-market-versus-bullion/TASK.md) can use it as a labelled comparison only if relevant to its period and method.

## Deliverables

- `data/pound-scots-dossier.md` with catalog dates, instrument, effective ratio and period, metal chronology, price coverage, terms and gaps.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. Return a statute-based decision on 12:1, a catalog chronology, and a separate evidence verdict for silver and the named price source. Keep raw guesses out of any proposed series.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.

## Commissioning prompt

[Submit the Deep Research prompt](DEEP-RESEARCH-PROMPT.md) for the legal, numismatic and price-source checks. Codex reviews the source evidence and app impact.
