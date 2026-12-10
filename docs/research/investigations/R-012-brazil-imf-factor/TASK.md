# R-012 · The cause of Brazil's 1.19

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-012 in BACKLOG.md](../../BACKLOG.md#r-012)                                                                                                            |
| Priority             | P3                                                                                                                                                       |
| Suited to            | Codex                                                                                                                                                    |
| Readiness            | Ready                                                                                                                                                    |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-012-brazil-imf-factor`                                                                                                                       |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

The IMF's (and World Bank's) Brazil rates for 1960–93 were 19% too high; the IMF converted at about 2,311 cruzeiros reais to the real, not 2,750. Establish the cause from the IMF's documentation, so it can be reported to the IMF and the World Bank. (Brazil's central bank is already the app's source for 1960–94.)

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Review [data-backlog §5](../../data-backlog.md#5-coverage-gaps). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Trace the 1960–93 Brazil FX scaling issue through IMF series metadata and BCB. Inspect at least one observation before, at and after the 1994 conversion as the source permits.
- Methods: Official metadata and arithmetic.
- Coordination: Existing BCB correction is the comparison baseline. No external message is part of this task.

## Deliverables

- `data/brazil-restatement.md` with series vintage, before/after values, implied factor, documented factor, candidate causes and evidence.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. Reproduce the approximate 1.19 discrepancy using matching units and make a sourced explanation or document why causation is unproved. Include an unsent draft note with series IDs and a reproducible example.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.
