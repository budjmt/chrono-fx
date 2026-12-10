# R-034 · English day wages 1351–1914 under an open licence

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-034 in BACKLOG.md](../../BACKLOG.md#r-034)                                                                                                            |
| Priority             | P2                                                                                                                                                       |
| Suited to            | Deep Research                                                                                                                                            |
| Readiness            | Pilot ready                                                                                                                                              |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-034-english-day-wages`                                                                                                                       |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

"In days of work" has English wages only for 1342–50; Clark's and Phelps Brown–Hopkins's series have no open licence. Find an openly licensed (or public-domain primary) series of unskilled or building labourers' day wages in England for 1351–1914, or enough quotable points.

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Review [deep-history-backlog §6, last paragraph](../../deep-history-backlog.md#6-order-of-work); [m5/grain-wages.md §4](../../m5/grain-wages.md). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Start with 1351–1500. Then split 1501–1750 and 1751–1914 into separate packets. Match occupation, season, place and in-kind terms before joining disparate points.
- Methods: Academic archives, open datasets, scans and calculations.
- Coordination: [R-036](../../investigations/R-036-medieval-english-cpi/TASK.md) assesses prices, and [R-035](../../investigations/R-035-modern-day-wage/TASK.md) the modern wage endpoint. Share archive work with [R-036](../../investigations/R-036-medieval-english-cpi/TASK.md).

## Deliverables

- `data/english-day-wages.csv` with date/span, locality, labour category, currency, cash and keep, day basis, source, reuse terms and tier.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. For each packet produce annual data where support exists or dated anchors, plus uncovered spans. State if the earliest new point can compare with the app's 1342–50 ceiling. Verify reuse terms for every series.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.

## Commissioning prompt

[Submit this Deep Research prompt](DEEP-RESEARCH-PROMPT.md). Verify its returned evidence against the originals before handoff.
