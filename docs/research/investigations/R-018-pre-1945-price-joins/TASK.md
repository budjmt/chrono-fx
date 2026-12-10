# R-018 · Pre-1945 price indices that don't join

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-018 in BACKLOG.md](../../BACKLOG.md#r-018)                                                                                                            |
| Priority             | P2                                                                                                                                                       |
| Suited to            | Codex                                                                                                                                                    |
| Readiness            | Pilot ready                                                                                                                                              |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-018-pre-1945-price-joins`                                                                                                                    |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

The League's 1942/44 yearbook (table 95) has cost-of-living indexes for Iran 1936–43, Greece 1931–40, Belgium 1929–39, Bulgaria 1929–43, Burma 1931–41, Saigon 1929–43 and Batavia 1929–41, but the app's series start later. Find sources across each gap (the first UN yearbooks, 1948–50) so the runs can be joined.

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Review [data-backlog §5, "Prices before 1945"](../../data-backlog.md#5-coverage-gaps). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: First inventory the seven runs in League table 95 and freeze the actual current gaps. Pilot Greece and Belgium using the first UN editions and compare the stated population and basket.
- Methods: Printed yearbooks, scans and splicing.
- Coordination: Share Greek occupation access with [R-019](../../investigations/R-019-hard-to-fetch-files/TASK.md) and [R-029](../../investigations/R-029-earlier-hyperinflations/TASK.md) and Bulgarian files with [R-020](../../investigations/R-020-missing-source-discovery/TASK.md).

## Deliverables

- `data/league-un-price-joins.csv` with economy, starting and ending years, both index scopes and bases, overlap changes, source locators, proposed chain or break.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. Account for all seven named runs at inventory stage and return a join or gap disposition for each pilot. Do not join Saigon and Batavia as national series without a scope assessment.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.

## Commissioning prompt

[Submit this Deep Research packet](DEEP-RESEARCH-PROMPT.md). Its scope is narrower than the full task.
