# R-002 · Spain 1946–48: which rate trade paid

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-002 in BACKLOG.md](../../BACKLOG.md#r-002)                                                                                                            |
| Priority             | P1                                                                                                                                                       |
| Suited to            | Deep Research, then Codex                                                                                                                                |
| Readiness            | Ready                                                                                                                                                    |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-002-spain-1946-48`                                                                                                                           |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

The app shows the Federal Reserve's 10.95 pesetas a dollar for 1946–48, rated A; Reinhart and Rogoff give official rates of 13.47, 16.81 and 17.69 and a parallel market of 22–36, and the series jumps to 30.4 in 1949. Which rate (or rates) did trade actually pay, and what tier does 10.95 deserve?

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Review [data-backlog §5, "Disagreements found on the way"](../../data-backlog.md#5-coverage-gaps). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Start with Spain 1939–1950 and the Bank of Spain's 1880–1998 series. Resolve 1946–48 first, with 1949 as a join check. App baseline for 1946–48 is 10.95 ESP/USD per year (A), versus 30.385 in 1949 (C).
- Methods: Academic search, download, scan and calculate.
- Backlog scope: In: Spain 1939–1950, the multiple-rate system, the Bank of Spain's historical series (1880–1998). Out: other years of Spain's series, except to check the join at 1949.
- Coordination: Deep Research finds and interprets originals, then Codex verifies each consequential figure. Share the Bank of Spain acquisition log if [R-019](../../investigations/R-019-hard-to-fetch-files/TASK.md) finds the same file.

## Deliverables

- `data/spain-rate-regimes.csv` with effective dates, year, transaction class, rate and direction, annualisation or point-date, source, app rate/tier, proposed disposition.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. Account for all three years and the 1949 check. Separate official par, New York quotation, effective trade rates and parallel market. Supply a weight-based average only where weights support it. Give a value and tier recommendation or a bounded set of alternatives and an evidence-backed tier verdict for each year.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.

## Commissioning prompt

[Submit this Deep Research prompt](DEEP-RESEARCH-PROMPT.md). Verify its returned evidence against the originals before handoff.
