# R-037 · Exchange rates before 1790: Spufford, Denzel, Clio silver contents

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-037 in BACKLOG.md](../../BACKLOG.md#r-037)                                                                                                            |
| Priority             | P2                                                                                                                                                       |
| Suited to            | Deep Research                                                                                                                                            |
| Readiness            | Ready                                                                                                                                                    |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-037-early-exchange-and-silver-sources`                                                                                                       |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

Assess the sources that would join other currencies to the spine before 1790: Spufford's _Handbook of Medieval Exchange_ (1986) and Denzel's _Handbook of World Exchange Rates, 1590–1914_ (2010): reuse terms, digital availability, coverage; and Clio Infra's "Silver content of currencies" (licence, coverage, agreement with Allen–Unger where both exist).

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Review [deep-history-backlog §2.2](../../deep-history-backlog.md#22-exchange-rates-before-1790-so-other-countries-join-the-spine). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Assess Spufford and Denzel in separate access packets, and the Clio silver-content series in a data packet. Compare overlapping units and sample years with Allen–Unger when available.
- Methods: Academic bibliography, legal access and sample comparison.
- Coordination: Shares evidence with [R-054](../../investigations/R-054-market-versus-bullion/TASK.md) but does not block an initial decision based on held sources.

## Deliverables

- `data/early-source-feasibility.csv` with source, edition, citation, actual coverage, sample unit, overlap result, download/access route, reuse terms.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. Return an auditable verdict for all three targets, with checked reuse language or unknown clearly marked. For Clio, give a matched sample or name what prevents comparison.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.

## Commissioning prompt

[Submit this Deep Research prompt](DEEP-RESEARCH-PROMPT.md). Verify its returned evidence against the originals before handoff.
