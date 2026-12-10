# R-016 · Liberia 1992–94 market rate

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-016 in BACKLOG.md](../../BACKLOG.md#r-016)                                                                                                            |
| Priority             | P2                                                                                                                                                       |
| Suited to            | Codex                                                                                                                                                    |
| Readiness            | Ready                                                                                                                                                    |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-016-liberia-market-rates`                                                                                                                    |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

The app shows no rate for 1992–94: the 1.00 parity was nominal (market 7 → 50 a dollar), and Reinhart and Rogoff's parallel rate (4.95, 4.50) doesn't fit 42 in 1995. Find an annual market-rate series (IMF staff reports on Liberia).

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Review [data-backlog §1](../../data-backlog.md#1-values-removed-for-lack-of-a-sourced-replacement). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Seek annual market rates for 1992–94 in IMF staff reports and contemporary publications. Compare with the 1991 and 1995 app points and identify restrictions on specific markets.
- Methods: IMF staff reports, scans and arithmetic.
- Coordination: Independent of [R-003](../../investigations/R-003-controlled-official-rates/TASK.md) and [R-004](../../investigations/R-004-exchange-controls-after-1998/TASK.md). Cite the same document if relevant to the controls work.

## Deliverables

- `data/liberia-market-rates.csv` with year or dated quotation, rate and market, annualisation weights, cited source, comparison, tier.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. Account for all three missing years and both boundary years. Explain why parity or the rejected parallel estimate is misleading and return a supported annual average or explicitly retain a gap.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.

## Commissioning prompt

[Submit this Deep Research prompt](DEEP-RESEARCH-PROMPT.md) for 1992–94 market FX. Codex verifies sources and the app baseline.
