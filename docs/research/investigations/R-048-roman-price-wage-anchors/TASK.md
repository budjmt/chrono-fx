# R-048 · Roman prices and wages as points

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-048 in BACKLOG.md](../../BACKLOG.md#r-048)                                                                                                            |
| Priority             | P2                                                                                                                                                       |
| Suited to            | Deep Research                                                                                                                                            |
| Readiness            | Pilot ready                                                                                                                                              |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-048-roman-price-wage-anchors`                                                                                                                |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

Price and wage points outside Egypt, as anchors with spans: legionary pay (225, 300, 400, 600 denarii a year), Scheidel's wheat wages (_JESHO_ 2010), prices in Duncan-Jones, Rathbone, Temin and Harl. Also record what it would take to get the non-free books listed in deep-history-backlog §2.7 (for the user to decide).

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Review [deep-history-backlog §2.7](../../deep-history-backlog.md#27-denarius-211-bce215-ce); [m5/grain-wages.md §2](../../m5/grain-wages.md). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Start with legionary pay during the Principate. Run separate packets for civilian wages and prices outside Egypt, and restricted books that need an access route.
- Methods: Academic and epigraphic research, scans and metrology.
- Coordination: Coordinate price units with [R-049](../../investigations/R-049-antoninianus-egypt-inflation/TASK.md) without duplicating the Egypt inflation assessment.

## Deliverables

- `data/roman-price-wage-anchors.csv` with place/date or span, commodity/job, nominal pay/price, cash/in-kind and time basis, read locator, eligible unit and tier.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. Give an evidenced status for the quoted 225/300/400/600 claims and classify the underlying pay or conjecture. For civilian prices and wages, deliver verified points or search dossiers. Return access verdicts for the named books separately.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.

## Commissioning prompt

[Submit this Deep Research prompt](DEEP-RESEARCH-PROMPT.md). Verify its returned evidence against the originals before handoff.
