# R-046 · Prices for the livre tournois

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-046 in BACKLOG.md](../../BACKLOG.md#r-046)                                                                                                            |
| Priority             | P2                                                                                                                                                       |
| Suited to            | Deep Research, then Codex                                                                                                                                |
| Readiness            | Ready                                                                                                                                                    |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-046-livre-tournois-prices`                                                                                                                   |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

The livre tournois has its silver 1258–1795 but no price series. Assess Hoffman et al.'s French prices (GPIH) and d'Avenel (with care): licence, coverage, units, and agreement with Allen–Unger's Paris rows.

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Review [deep-history-backlog §2.4, §3](../../deep-history-backlog.md#24-carolingian-and-frankish-deniers-c-670c-900). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Assess Hoffman et al., d'Avenel and Allen–Unger Paris at matched locality, basket and period. Begin with availability and reuse before transcribing a common window.
- Methods: Academic datasets, scans and price joins.
- Coordination: Share French source evidence with [R-054](../../investigations/R-054-market-versus-bullion/TASK.md). The existing silver table is the baseline for the currency identity.

## Deliverables

- `data/livre-price-feasibility.csv` with source and release, prices/indices, unit, locality, scope and years, comparison or barrier, licence, proposed use.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. Give a verdict for each of the three named datasets and a matched numerical comparison for one overlap where possible. Distinguish Paris prices from national CPI and the livre's silver series.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.

## Commissioning prompt

[Submit this Deep Research prompt](DEEP-RESEARCH-PROMPT.md) for source acquisition and the Paris-price overlap. Codex verifies numeric rows and runs the conversion comparisons.
