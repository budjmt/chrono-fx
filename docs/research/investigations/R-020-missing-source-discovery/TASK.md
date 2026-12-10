# R-020 · Series with no file found

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-020 in BACKLOG.md](../../BACKLOG.md#r-020)                                                                                                            |
| Priority             | P3                                                                                                                                                       |
| Suited to            | Deep Research                                                                                                                                            |
| Readiness            | Pilot ready                                                                                                                                              |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-020-missing-source-discovery`                                                                                                                |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

Find any source for: Hungary prices 1914–24, Romania 1941–70, Bulgaria 1941–80, Poland 1938–45, Italy 1895–1902, and Czechoslovakia's exchange rate 1945–46.

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Origin shared with [R-019](../../investigations/R-019-hard-to-fetch-files/TASK.md). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Start with Hungary 1914–24 and Czechoslovakia 1945–46, then separate packets for Romania, Bulgaria, Poland and Italy. Track price versus FX separately.
- Methods: Academic catalogues and source audit.
- Coordination: Share Bulgarian gaps with [R-018](../../investigations/R-018-pre-1945-price-joins/TASK.md) and Hungarian periods with [R-029](../../investigations/R-029-earlier-hyperinflations/TASK.md); extraction can be commissioned once relevant pages are available.

## Deliverables

- `data/missing-series-leads.csv` with economy, year span, needed measure, precise citation and access, overlap verified, usage terms, search result.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. Give a searched inventory for all six targets. A viable lead needs a precise locator and evidence of relevant years and units. Otherwise name each checked catalogue/edition and next route.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.

## Commissioning prompt

[Submit this Deep Research prompt](DEEP-RESEARCH-PROMPT.md). Verify its returned evidence against the originals before handoff.
