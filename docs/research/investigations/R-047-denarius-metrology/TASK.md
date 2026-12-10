# R-047 · The denarius's silver reign by reign

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-047 in BACKLOG.md](../../BACKLOG.md#r-047)                                                                                                            |
| Priority             | P2                                                                                                                                                       |
| Suited to            | Deep Research, then Codex                                                                                                                                |
| Readiness            | Pilot ready                                                                                                                                              |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-047-denarius-metrology`                                                                                                                      |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

Improve the denarius silver series where published weights and fineness from 64–300 CE would replace inferred or approximate values. Leads are Walker’s Metrology of the Roman Silver Coinage and Butcher and Ponting’s Metallurgy of Roman Silver Coinage.

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

The app already uses first-century assays and some later coin and account evidence. Use the shipped annual and anchor records to determine exactly what would improve.

Review [deep-history-backlog §2.7](../../deep-history-backlog.md#27-denarius-211-bce215-ce); [m5/golden-refs.md R12](../../m5/golden-refs.md). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Start at 64–100 CE and distinguish improvements over assays already used. Treat 101–243 and 267–300 CE as later packets, leaving the dedicated 244–266 Antoninianus gap to R-049.
- Methods: Academic numismatics, scans and calculations.
- Coordination: [R-049](../../investigations/R-049-antoninianus-egypt-inflation/TASK.md) leads the 244–266 gap. [R-033](../../investigations/R-033-ancient-gold-silver/TASK.md) can reuse metrology, while a bullion ratio still needs independent evidence.

## Deliverables

- `data/denarius-silver-by-reign.csv` with reign and coin/account unit, sample or standard, gross weight and fineness, fine silver, point span, source, baseline and tier.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. List each in-scope reign or documented unknown. Give ranges where supported. Keep account denominators and coin assays distinct, and explicitly record shared 244–266 evidence received from R-049.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.

## Commissioning prompt

[Submit this Deep Research prompt](DEEP-RESEARCH-PROMPT.md) for the 64–100 CE acquisition and metrology pilot. Codex verifies the returned observations against the originals and shipped app.
