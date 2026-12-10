# R-057 · Symbols for codes that have none

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-057 in BACKLOG.md](../../BACKLOG.md#r-057)                                                                                                            |
| Priority             | P3                                                                                                                                                       |
| Suited to            | Codex                                                                                                                                                    |
| Readiness            | Pilot ready                                                                                                                                              |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-057-missing-currency-symbols`                                                                                                                |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

Check the absent or disputed symbols identified by the backlog for CSD, ISJ, NIC, ROL, TMM, UGS, VNN, XOF, XAF, XPF, UZS, MOP and ALL. Look for period documents writing amounts in the relevant money where the current display requires evidence.

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

The symbols noted in the first part already exist in the catalog. Their coverage or presentation requires the baseline check before primary-document research.

Review [data-backlog §5, "Symbols of older codes"](../../data-backlog.md#5-coverage-gaps). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Check the shipped catalog and rendering first. XOF, XAF, XPF, UZS and MOP already have catalog symbols and ALL has Lekë. Start external verification only for absent or disputed forms.
- Methods: Repository and display inspection, documentary search.
- Coordination: [R-056](../../investigations/R-056-attested-currency-symbols/TASK.md) owns breadth of attestation for symbols already in use. Assign presentation discrepancies to the reviewer.

## Deliverables

- `data/missing-symbol-verdicts.csv` with currency ID, era, catalog value, displayed form and locale, attested notation, source, recommendation.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. Give a disposition for every named code. For each proposed symbol include an actual amount written in the currency in the relevant period, and explain a code fallback where evidence remains insufficient.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.
