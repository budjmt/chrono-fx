# R-049 · The third century: antoninianus and Egypt's inflation

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-049 in BACKLOG.md](../../BACKLOG.md#r-049)                                                                                                            |
| Priority             | P3                                                                                                                                                       |
| Suited to            | Deep Research                                                                                                                                            |
| Readiness            | Pilot ready                                                                                                                                              |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-049-antoninianus-egypt-inflation`                                                                                                            |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

Quotable silver contents for 244–266 (Estiot's chart has no text to quote), and evidence for treating Egypt's 3rd–4th-century price rise as a high-inflation episode (Rathbone): where it starts and ends, and stable years either side.

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Review [deep-history-backlog §2.6](../../deep-history-backlog.md#26-diocletian-and-the-3rd-century-collapse-215309). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Start with silver assays for 244–266 and handle the Egyptian inflation episode in a separate packet. Retain the original date ranges, labelled account units and evidence type.
- Methods: Academic research, scans and chronological comparison.
- Coordination: [R-047](../../investigations/R-047-denarius-metrology/TASK.md) owns the wider reign series. [R-048](../../investigations/R-048-roman-price-wage-anchors/TASK.md) owns anchor discovery outside Egypt.

## Deliverables

- `data/late-roman-evidence.csv` with date/span, place, dataset, coin/price unit, value or range, expected join, citation, tier/disposition.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. Account for 244–266 using quotable metal evidence or documented gaps. For Egypt give proposed start/end and stable anchors with comparable evidence, or explain why the available points are insufficient for an episode.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.

## Commissioning prompt

[Submit this Deep Research prompt](DEEP-RESEARCH-PROMPT.md). Verify its returned evidence against the originals before handoff.
