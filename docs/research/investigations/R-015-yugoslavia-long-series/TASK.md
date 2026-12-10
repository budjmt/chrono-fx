# R-015 · Yugoslavia: 1945–54 rates, prices before 1956, black market 1994–2000

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-015 in BACKLOG.md](../../BACKLOG.md#r-015)                                                                                                            |
| Priority             | P2                                                                                                                                                       |
| Suited to            | Codex                                                                                                                                                    |
| Readiness            | Pilot ready                                                                                                                                              |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-015-yugoslavia-long-series`                                                                                                                  |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

Still open: exchange rates 1945–54 (par 50, then 300 from 1952; free rates of 600 to over 2,000 in 1952–54); prices before 1956; black-market rates 1994–2000; an official 1990 average to replace the app's estimated 1989–90 join; a table from Petrović and Mladenović to replace the black-market mark read from Nielsen's graph.

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Review [data-backlog §5, "Yugoslavia"](../../data-backlog.md#5-coverage-gaps). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: First tackle annual FX 1945–54 and the earliest post-war CPI join before 1956 as separate packets. Keep the official 1990 average, 1990s series replacement and market rate in 1994–2000 as later packets.
- Methods: National and IMF archives, page images and comparison.
- Coordination: [R-027](../../investigations/R-027-episode-months-and-yugoslav-days/TASK.md) owns the Dec 1993–Jan 1994 daily series. Share the published sources, keeping frequency and valid currency era explicit.

## Deliverables

- `data/yugoslavia-series.csv` with period, currency era, rate/price category, period average or date, source and edition, app value, tier and join.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. Account for all ten annual FX years in the first packet, label par versus trade/market rates, and show a valid overlap or a break for the early CPI run. Track 1990 and the market table in the later packets.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.

## Commissioning prompt

[Submit this Deep Research prompt](DEEP-RESEARCH-PROMPT.md) for 1945–54 FX and the pre-1956 price seam. Codex verifies sources and the app baseline.
