# R-017 · Prices: Thailand before 1943, Colombia 1931–37

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-017 in BACKLOG.md](../../BACKLOG.md#r-017)                                                                                                            |
| Priority             | P2                                                                                                                                                       |
| Suited to            | Deep Research                                                                                                                                            |
| Readiness            | Pilot ready                                                                                                                                              |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-017-thailand-colombia-prices`                                                                                                                |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

Thailand has no index before 1943 (the UN yearbook's Bangkok series is too coarse; the League's has none). Colombia 1932–37 is Clio Infra (C), between the League's 16-town index (to 1931) and Bogotá's (from 1937), implying a doubtful 10% rise in 1932. Find a Bank of Thailand or Thai statistics office series, and a Colombian cost-of-living series for 1931–37 (DANE, Contraloría General, the League's _Monthly Bulletin_).

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Review [data-backlog §2](../../data-backlog.md#2-price-index-problems-handled-conservatively). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Start the two country packets independently. For Thailand use 1938–42 as the first bounded search window before exploring earlier years. For Colombia account for each year 1931–37 and both bridge anchors.
- Methods: Academic discovery, archive scans and index splicing.
- Coordination: [R-007](../../investigations/R-007-extreme-price-moves/TASK.md) owns the earlier threshold anomalies; [R-018](../../investigations/R-018-pre-1945-price-joins/TASK.md) shares yearbook acquisition.

## Deliverables

- `data/thai-colombian-price-joins.csv` with economy and year, locality and basket, index and base, app tier, overlap change, proposed join or break.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. Provide year dispositions for Thailand 1938–42 and Colombia 1931–37 first. For a chained run show the overlap and its effect, or identify the missing seam evidence. Bangkok's coarse series alone requires an explicit precision assessment.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.

## Commissioning prompt

[Submit this Deep Research prompt](DEEP-RESEARCH-PROMPT.md). Verify its returned evidence against the originals before handoff.
