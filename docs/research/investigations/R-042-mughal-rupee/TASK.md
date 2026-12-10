# R-042 · The Mughal rupee

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-042 in BACKLOG.md](../../BACKLOG.md#r-042)                                                                                                            |
| Priority             | P3                                                                                                                                                       |
| Suited to            | Deep Research                                                                                                                                            |
| Readiness            | Pilot ready                                                                                                                                              |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-042-mughal-rupee`                                                                                                                            |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

Sher Shah's rupee (1540s) is about the same weight of silver as the rupee of 1835, so it could carry INR back three centuries by silver. Its weight and fineness by period, and prices (the _Ain-i-Akbari_ of 1595; Habib): sources and licences.

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Review [deep-history-backlog §3](../../deep-history-backlog.md#3-parallel-chains-after-the-spine). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Start with Sher Shah's standard and the 1835 issue as comparison points. Scope intermediate dated assays before testing an across-time silver comparison. Assess the named prices separately.
- Methods: Academic books, contemporary sources and metrology.
- Coordination: Coordinate only shared period and unit evidence with [R-043](../../investigations/R-043-parallel-chain-feasibility/TASK.md). No assumed fixed ratio to the later rupee.

## Deliverables

- `data/mughal-rupee-evidence.csv` with period, mint or region, nominal alloy and fine silver, unit, price scope, source, proposed use and tier.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. Return two independently located standards or exact access gaps, with a fine-silver comparison where possible. Identify the original currency and unit of relevant price rows. Give separate verdicts for metal reach and any legal lineage.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.

## Commissioning prompt

[Submit this Deep Research prompt](DEEP-RESEARCH-PROMPT.md). Verify its returned evidence against the originals before handoff.
