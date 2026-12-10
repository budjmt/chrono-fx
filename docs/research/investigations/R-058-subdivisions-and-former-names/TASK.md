# R-058 · Pre-decimal subdivisions and former country names

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-058 in BACKLOG.md](../../BACKLOG.md#r-058)                                                                                                            |
| Priority             | P3                                                                                                                                                       |
| Suited to            | Codex                                                                                                                                                    |
| Readiness            | Ready                                                                                                                                                    |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-058-subdivisions-and-former-names`                                                                                                           |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

Quotes stating the subdivisions (20 shillings of 12 pence) of the South African, Jamaican and Saint Helena pounds, and Saint Helena's decimalisation year; quotes for the former names Belgian Congo and Portuguese Timor (search aliases).

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Review [data-backlog §3](../../data-backlog.md#3-curated-lists-needing-a-systematic-source). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Make separate lists for the three pound subdivisions plus Saint Helena's decimalisation, and for the two former territory names.
- Methods: Legal/archival texts and typography inspection.
- Coordination: [R-005](../../investigations/R-005-lineage-date-precision/TASK.md) owns lineage date precision. This task targets subdivisions and search aliases.

## Deliverables

- `data/subdivisions-and-aliases.csv` with currency or territory, effective period, ratios or name, language, cited passage, candidate entry.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. Account for all three subdivision systems, decimalisation year and both names. Quote each ratio from the jurisdiction concerned and each name in dated use.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.
