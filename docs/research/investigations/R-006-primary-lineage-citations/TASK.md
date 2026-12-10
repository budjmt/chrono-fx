# R-006 · Lineage citations to strengthen

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-006 in BACKLOG.md](../../BACKLOG.md#r-006)                                                                                                            |
| Priority             | P2                                                                                                                                                       |
| Suited to            | Codex                                                                                                                                                    |
| Readiness            | Pilot ready                                                                                                                                              |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-006-primary-lineage-citations`                                                                                                               |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

Find primary sources for: `CSK→CZK` and `CSK→SKK` (1993; par only implied by overstamped notes: Czech National Bank, Slovak currency act); `MGF→MGA` (2005; 5:1 only implied; Banque Centrale de Madagascar); the years of ISO 4217 amendments 106 and 107 (inferred from sequence); and central-bank sources that would lift pre-ISO changeover dates from B to A.

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Review [data-backlog §4, §5](../../data-backlog.md#4-citations-to-strengthen). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Start with CSK→CZK, CSK→SKK, MGF→MGA and amendments 106 and 107. Inventory other pre-ISO changeovers for separate bounded packets.
- Methods: Legal and central-bank documents, scans.
- Coordination: Reuse instruments from [R-005](../../investigations/R-005-lineage-date-precision/TASK.md). [R-024](../../investigations/R-024-missing-historical-currencies/TASK.md) owns initial lineage for new identities.

## Deliverables

- `data/primary-lineage.csv` with link or amendment, event, current authority, governing text, supported date or ratio, tier and disposition.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. Resolve or log the evidence gap for all three named links and both amendments. Distinguish a par conversion law from an implication of overstamping, and an effective date from an inferred publication year.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.
