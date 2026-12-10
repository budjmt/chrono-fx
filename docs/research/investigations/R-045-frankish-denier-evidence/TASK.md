# R-045 · Frankish deniers: what is left

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-045 in BACKLOG.md](../../BACKLOG.md#r-045)                                                                                                            |
| Priority             | P3                                                                                                                                                       |
| Suited to            | Codex                                                                                                                                                    |
| Readiness            | Partly ready                                                                                                                                             |
| Dependencies         | [R-032](../../investigations/R-032-medieval-gold-silver/TASK.md) (for the prices). See the notes below for the affected part.                            |
| Branch if authorised | `research/R-045-frankish-denier-evidence`                                                                                                                |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

Louis the Pious's possible 1.8 g of 816/8–822; the 10th century's decline after 877; a quotable open source for livre parisis = 1.25 livres tournois; a Merovingian denier weight from a scholarly open source. Prices already found but not used (806, 829, the Reims wage) need a gold:silver ratio for 800–1070 (R-032).

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Review [deep-history-backlog §2.4](../../deep-history-backlog.md#24-carolingian-and-frankish-deniers-c-670c-900); [m5/frankish.md](../../m5/frankish.md). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Start with the independent Louis the Pious, late ninth/tenth-century decline, Merovingian weight and livre parisis quote checks. Record the 806, 829 and Reims observations with their original units.
- Methods: Academic sources, page images and metal comparisons.
- Coordination: [R-032](../../investigations/R-032-medieval-gold-silver/TASK.md) gates cross-metal price calculations where a ratio is required. Raw price checks and other questions can proceed.

## Deliverables

- `data/frankish-anchor-review.csv` with candidate, place/date, original unit and term, fineness/weight or rate, current anchor, citation, disposition.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. Give evidence or a specific failed search for all four independent questions. For each existing price/wage observation record whether there is a compatible hub and an evidenced conversion range.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.

## Commissioning prompt

[Submit this bounded Deep Research prompt](DEEP-RESEARCH-PROMPT.md). Check the resulting evidence against the originals before handoff.
