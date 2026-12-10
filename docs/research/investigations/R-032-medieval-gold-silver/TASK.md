# R-032 · Gold:silver ratio 651–1146, shippable

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-032 in BACKLOG.md](../../BACKLOG.md#r-032)                                                                                                            |
| Priority             | P2                                                                                                                                                       |
| Suited to            | Deep Research                                                                                                                                            |
| Readiness            | Ready                                                                                                                                                    |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-032-medieval-gold-silver`                                                                                                                    |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

No ratio is shipped for 651–1146, so gold money (the solidus) can't meet silver money or wheat then. Measuring the Medieval Islamic Economy gives 10.5–13.0 for 698–1065 but its terms forbid re-use (check only). Find a ratio for any part of that span from a source whose terms allow shipping: a quotable legal or market ratio (Carolingian, Byzantine, Islamic), or a primary text in the public domain.

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Review [deep-history-backlog §6, item 4](../../deep-history-backlog.md#6-order-of-work); [m5/gold-silver.md §6](../../m5/gold-silver.md); [m5/byzantine-gold.md §D](../../m5/byzantine-gold.md). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Seek any usable subspan of 651–1146. Classify legal tariff, observed market ratio and assay-derived inference, and keep the geography and dates explicit. Compare only overlapping geographical/date ranges where meaningful.
- Methods: Academic and legal texts, assays and calculation.
- Backlog scope: Out: the miliaresion's tariff and the mancus (shown not to be metal ratios).
- Coordination: [R-045](../../investigations/R-045-frankish-denier-evidence/TASK.md)'s cross-metal price analysis can use accepted overlapping observations. Share findable primary texts with [R-050](../../investigations/R-050-byzantine-merovingian-evidence/TASK.md).

## Deliverables

- `data/medieval-gold-silver.csv` with start/end, place, grams of silver per gram of gold, input coins and fineness, method, licence, tier.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. Return one or more documented observations with dated scope and reuse evidence, or a search/access dossier by Byzantine, Islamic and Carolingian lead. Apply no interpolated bridge beyond the evidence span.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.

## Commissioning prompt

[Submit this Deep Research prompt](DEEP-RESEARCH-PROMPT.md). Verify its returned evidence against the originals before handoff.
