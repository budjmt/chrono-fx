# R-056 · Symbols in real use: unchecked and uncertain pairs

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-056 in BACKLOG.md](../../BACKLOG.md#r-056)                                                                                                            |
| Priority             | P2                                                                                                                                                       |
| Suited to            | Codex                                                                                                                                                    |
| Readiness            | Pilot ready                                                                                                                                              |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-056-attested-currency-symbols`                                                                                                               |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

Of 381 country and symbol pairs, 97 have no document yet and 67 fewer than three. The audit's standard: three documents (original language preferred, never Wikipedia) from two or more publishers, each opened, with the symbol beside an amount.

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Review [currency-audit-report.md, "Symbols in real use"](../../../currency-audit-report.md#symbols-in-real-use); `docs/currency-audit-progress.json` (`symbols`). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Reconcile all 381 recorded pairs with the current catalog. Pilot 10–20 unchecked pairs within one issuer/script group, then assign the rest in fixed batches.
- Methods: Native-language documents, visual review and queue comparison.
- Coordination: [R-057](../../investigations/R-057-missing-currency-symbols/TASK.md) owns absent catalog symbols and [R-059](../../investigations/R-059-older-account-notation/TASK.md) owns the named early-account attestations. Reuse original documents.

## Deliverables

- `data/symbol-attestations.csv` with issuer, currency, symbol, period/locale, observed amount and placement, publisher, date, locator, disposition.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. For each assigned pair return three distinct documents from two publishers or mark which confirmations are still missing. Inspect actual amounts and retain the original characters and spaces. Account for the historic 97 and 67 groups at inventory stage. Key the rows to the audit progress file’s issuer and symbol entries and include the corresponding document fields so a reviewer can merge them.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.
