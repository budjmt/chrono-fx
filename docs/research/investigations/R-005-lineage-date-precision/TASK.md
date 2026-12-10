# R-005 · Lineage dates more precise than their sources

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-005 in BACKLOG.md](../../BACKLOG.md#r-005)                                                                                                            |
| Priority             | P1                                                                                                                                                       |
| Suited to            | Codex                                                                                                                                                    |
| Readiness            | Ready                                                                                                                                                    |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-005-lineage-date-precision`                                                                                                                  |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

About twelve lineage links give an exact day where the cited source gives only a year or month: AON→AOR, ALK→ALL, GQE→XAF, BRB→BRC, X-SRP→X-RNP, both cedi links, X-DZF→DZD, MLF→XOF, X-BSP→BSD, ZRZ→ZRN, MTP→MTL. For each, find a source for the day or propose reducing the date to what the source gives. Check the codes against `scripts/data/lineage.ts` first: some were renamed on 2026-12-07.

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

The named cedi links are X-GHD→GHC and GHC→GHS. MTP→MTL already ships at year precision (1972). Include it as a verification row. The rest of the named transitions are in the lineage table.

Review [data-backlog §4](../../data-backlog.md#4-citations-to-strengthen). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Freeze the named link list from the current lineage table. Use the catalog IDs and distinguish issue, effective conversion, circulation and withdrawal dates. Give first priority to day-level claims where the source gives a month or year.
- Methods: Statutes, archive downloads and document inspection.
- Further discoveries belong in a separate follow-up list. Ratio research belongs to R-006.
- Coordination: [R-006](../../investigations/R-006-primary-lineage-citations/TASK.md) owns ratio evidence. Reuse instruments without changing a ratio in this task.

## Deliverables

- `data/lineage-dates.csv` with from ID, to ID, shipped date and source, event type, precision supported, proposed date and source, tier.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. Give one disposition per named link, including both cedi links. Confirm an exact day only with direct evidence for the effective conversion, otherwise propose the supported precision. List further links separately for review.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.
