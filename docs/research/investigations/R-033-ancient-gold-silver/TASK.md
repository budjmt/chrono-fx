# R-033 · Gold:silver ratio 200–47 BCE and 100–300 CE

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-033 in BACKLOG.md](../../BACKLOG.md#r-033)                                                                                                            |
| Priority             | P3                                                                                                                                                       |
| Suited to            | Deep Research                                                                                                                                            |
| Readiness            | Pilot ready                                                                                                                                              |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-033-ancient-gold-silver`                                                                                                                     |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

No ratio for 200–47 BCE or 100–300 CE (the aureus's tariff of 25 denarii held while the denarius lost its silver, so it is no metal ratio after about 100). Find a market ratio or a well-argued scholarly estimate for each span, and for the drachma after 200 BCE.

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Review [deep-history-backlog §6, "And Rome"](../../deep-history-backlog.md#6-order-of-work). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Run separate searches for 200–47 BCE and 100–300 CE. Start with 100–300 CE. Record drachma applicability after 200 BCE alongside the earlier packet.
- Methods: Academic search, primary texts and metrology.
- Coordination: [R-032](../../investigations/R-032-medieval-gold-silver/TASK.md) covers the medieval gap. Coordinate Roman metrology with [R-047](../../investigations/R-047-denarius-metrology/TASK.md) and [R-049](../../investigations/R-049-antoninianus-egypt-inflation/TASK.md).

## Deliverables

- `data/ancient-gold-silver.csv` with date/region, mass ratio, market/legal/assay basis, numerator and denominator, uncertainty, source, tier.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. Account for both spans and the drachma extension with supported observations or documented gaps. Separate Roman tariffs and the changing silver content of named coins from evidenced bullion exchange.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.

## Commissioning prompt

[Submit this Deep Research prompt](DEEP-RESEARCH-PROMPT.md). Verify its returned evidence against the originals before handoff.
