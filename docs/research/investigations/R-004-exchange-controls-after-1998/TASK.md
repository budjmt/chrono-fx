# R-004 · Exchange-control periods after 1998 without a quote

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-004 in BACKLOG.md](../../BACKLOG.md#r-004)                                                                                                            |
| Priority             | P1                                                                                                                                                       |
| Suited to            | Codex                                                                                                                                                    |
| Readiness            | Pilot ready                                                                                                                                              |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-004-exchange-controls-after-1998`                                                                                                            |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

After 1998 the premium data ends, and only quoted entries rate an official rate C. Not covered for lack of a quote: Argentina 2019–21, Nigeria 2016–23, South Sudan 2018–23, Ethiopia before 2024, and the earlier years of Libya, Uzbekistan, Turkmenistan and Eritrea.

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Review [data-backlog §3, "After 1998"](../../data-backlog.md#3-curated-lists-needing-a-systematic-source). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Pilot Nigeria 2016–23 and Argentina 2019–21. After that, make a finite app-year inventory for the other named countries and track each interval separately.
- Methods: Web, published reports and FX comparison.
- Backlog scope: In: those. Out: Iran, Lebanon, Syria, Sudan and Yemen (they use the World Bank's alternative factor).
- Coordination: Coordinate Ethiopia and Libya evidence with [R-008](../../investigations/R-008-current-market-rate-sources/TASK.md), which owns present-day feeds and claims.

## Deliverables

- `data/post-1998-controls.csv` with ID and year, official and market figures if available, premium calculation or absence, current tier, proposed tier and exact excerpt.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. Account for every year of the two pilot spans. For each proposed interval point to a directly supporting source and date; compute a premium band only from comparable official/parallel rates. Explicitly exclude periods already using usable alternatives.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.

## Commissioning prompt

[Submit this standalone Deep Research packet](DEEP-RESEARCH-PROMPT.md). The broader task retains its existing scope.

The first packet is [in review](HANDOFF.md). [Submit the South Sudan and Ethiopia follow-up prompt](DEEP-RESEARCH-PROMPT-SOUTH-SUDAN-ETHIOPIA.md) as a separate packet.

The [Libya prompt](DEEP-RESEARCH-PROMPT-LIBYA.md) covers the five annual observations from 2016 to 2020.
