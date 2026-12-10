# R-061 · Dates for era flags

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-061 in BACKLOG.md](../../BACKLOG.md#r-061)                                                                                                            |
| Priority             | P3                                                                                                                                                       |
| Suited to            | Codex                                                                                                                                                    |
| Readiness            | Pilot ready                                                                                                                                              |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-061-era-flag-dates`                                                                                                                          |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

Historical currencies whose issuer's Wikidata flag statements carry no dates show no flag (Burma, Zaire, South Yemen, Serbia and Montenegro, New Zealand). Find referenced adoption and retirement dates for each.

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Review [data-backlog §6, "Era flags without dates"](../../data-backlog.md#6-imagery-m3); [TODO, "Data gaps"](../../../../TODO.md#data-gaps). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Check shipped flags first for all five issuers. Start with two genuine missing date ranges, retaining the legal adoption and retirement distinctions.
- Methods: Official sources, catalog review and image provenance.
- Coordination: [R-060](../../investigations/R-060-historic-and-union-pictures/TASK.md) handles currency artefacts. A second reviewer can check chronology and country naming.

## Deliverables

- `data/era-flag-evidence.csv` with issuer and currency era, graphic or Commons URL, exact dates or precision, legal source, gaps, suggested FLAG_ERAS entry.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. Give a disposition for all five examples and for both dates of each candidate, with current image and source. Record unverified phases without changing Wikidata.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.
