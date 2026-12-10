# R-024 · Currencies not in the catalog

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-024 in BACKLOG.md](../../BACKLOG.md#r-024)                                                                                                            |
| Priority             | P3                                                                                                                                                       |
| Suited to            | Codex                                                                                                                                                    |
| Readiness            | Pilot ready                                                                                                                                              |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-024-missing-historical-currencies`                                                                                                           |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

West Germany's tables cover currencies the catalog lacks: South Vietnam's piastre (35 to 1961, 118 at the end of 1966), Laos's royal kip (80 from October 1958, 503 at the end of 1966), Poland's złoty of 1944–50 (400) and North Korea's won before 1959 (120). For each: years of use, lineage links with ratios, and annual rates.

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Review [data-backlog §5](../../data-backlog.md#5-coverage-gaps). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Verify catalog first. Pilot South Vietnam and the royal Lao kip. Use separate packets for early Polish złoty and North Korean won. Confirm old and new variants when the same code is reused.
- Methods: Statutes, catalog inspection and archived FX.
- Coordination: [R-006](../../investigations/R-006-primary-lineage-citations/TASK.md) owns existing lineage citations. [R-013](../../investigations/R-013-asian-fx-gaps/TASK.md) and [R-014](../../investigations/R-014-wartime-regional-fx-gaps/TASK.md) own gap rates for already catalogued identities.

## Deliverables

- `data/catalog-candidates.md` with proposed identity and dates, successor and ratio, convertibility, annual-rate evidence, sources, unresolved years.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. One packet for each of the four named identities or an explicit existing-ID match. For proposed additions, require at least one annual-rate or legal link path grounded in evidence and keep nominal or occupation rates labelled.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.

## Commissioning prompt

[Submit this bounded Deep Research prompt](DEEP-RESEARCH-PROMPT.md). Check the resulting evidence against the originals before handoff.

The South Vietnam and royal Laos packet is [in review](HANDOFF.md). The
[early Polish złoty prompt](DEEP-RESEARCH-PROMPT-POLAND.md) runs independently.

The [Polish handoff](POLAND-HANDOFF.md) records the verified cash transition.
The [pre-1959 North Korea prompt](DEEP-RESEARCH-PROMPT-NORTH-KOREA.md) can run independently.
