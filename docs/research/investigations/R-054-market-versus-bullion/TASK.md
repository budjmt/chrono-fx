# R-054 · Decision brief: bullion or market rate before 1800

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-054 in BACKLOG.md](../../BACKLOG.md#r-054)                                                                                                            |
| Priority             | P2                                                                                                                                                       |
| Suited to            | Codex                                                                                                                                                    |
| Readiness            | Ready                                                                                                                                                    |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-054-market-versus-bullion`                                                                                                                   |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

When both a market rate and a rate derived from silver content exist before 1800, which should win? Proposed: the market rate, with the bullion figure as a check. Gather the evidence: where the app has or could have both (sterling, guilder, livre tournois, Spanish dollar, 1600–1800), how far apart they are, and why.

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Review [spec §10 Q2](../../../spec.md#10-open-questions); [TODO, "Open questions"](../../../../TODO.md#open-questions). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Inventory 1600–1800 cases in GBP, NLG, livre tournois and Spanish dollar. Match dates, currency units and fee/quote conventions before calculating divergences.
- Methods: Matched comparison and decision brief.
- Coordination: Use held evidence now. [R-037](../../investigations/R-037-early-exchange-and-silver-sources/TASK.md) and [R-053](../../investigations/R-053-florin-sterling-1300/TASK.md) may supply new overlap cases without blocking the brief.

## Deliverables

- `data/market-bullion-comparison.csv` with pair and year, market quotation, fine-metal inputs, both rates in common direction, signed difference, authority and conditions.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. Give at least one matched case per currency where evidence exists or mark it unavailable. Present policy options with counterexamples, uncertainty and a recommendation the user can decide.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.
