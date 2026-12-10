# R-027 · Months without prices, and Yugoslavia's days

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-027 in BACKLOG.md](../../BACKLOG.md#r-027)                                                                                                            |
| Priority             | P3                                                                                                                                                       |
| Suited to            | Codex                                                                                                                                                    |
| Readiness            | Pilot ready                                                                                                                                              |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-027-episode-months-and-yugoslav-days`                                                                                                        |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

Monthly prices for Hungary January–June 1945, Yugoslavia 1987–89, Romania before October 1990 and Japan before August 1946; and a daily black-market rate for Yugoslavia, December 1993 – January 1994.

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Review [m6-spec §10](../../../m6-spec.md#10-left-to-do). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Start with Hungary January–June 1945 monthly prices or the independent Yugoslavia December 1993–January 1994 daily packet. Run separate packets for the other three price runs named in the backlog.
- Methods: Scans, downloads, programmatic validation.
- Coordination: [R-015](../../investigations/R-015-yugoslavia-long-series/TASK.md) owns neighbouring annual Yugoslav series, [R-028](../../investigations/R-028-bosnia-guinea-bissau-hungary/TASK.md) owns annual Hungary, and [R-029](../../investigations/R-029-earlier-hyperinflations/TASK.md) owns earlier episodes.

## Deliverables

- `data/episode-observations.csv` with economy, month or day, CPI/FX, original and mapped units, rate type, available status, source, tier.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. List each month or available quotation day in each assigned packet, with gaps. Validate a monthly average or annual join where data permits. Use explicit days without a quotation instead of inventing a daily series.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.
