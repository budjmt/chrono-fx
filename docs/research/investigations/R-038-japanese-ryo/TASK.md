# R-038 · The Japanese ryō

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-038 in BACKLOG.md](../../BACKLOG.md#r-038)                                                                                                            |
| Priority             | P2                                                                                                                                                       |
| Suited to            | Deep Research, then Codex                                                                                                                                |
| Readiness            | Ready                                                                                                                                                    |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-038-japanese-ryo`                                                                                                                            |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

The ryō links to the yen at 1:1 (New Currency Act, 1871), a legal link worth having. But Allen–Unger's "Osaka Ryo" of 12.9 g in 1600 can't be grams of silver a ryō, against Wikipedia's official 50 monme (about 187 g). What is Allen–Unger's unit, and what is the ryō's silver (or gold) content by period, 1601–1871?

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Review [deep-history-backlog §6, item 4](../../deep-history-backlog.md#6-order-of-work); §3 table. Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Check the 1871 legal link first. Then resolve the Osaka Ryo column before proposing a content series for 1601–1871, using legally defined and assayed units separately.
- Methods: Japanese law, academic sources, scans and metrology.
- Coordination: [R-030](../../investigations/R-030-metal-parity-exceptions/TASK.md) starts from the yen. Share Osaka rice evidence with [R-051](../../investigations/R-051-east-asian-rice-mesopotamian-barley/TASK.md).

## Deliverables

- `data/ryo-metal-and-lineage.csv` with monetary era, original source unit, legal and observed fineness, fine metal per ryō, claim and quote, effective date, tier.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. Give a disposition for the claimed 1:1 legal conversion and a dated table or gaps for every supported metal regime. Reconcile the Allen–Unger discrepancy or exclude the figure. Locate or explicitly defer an Osaka rice lead.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.

## Commissioning prompt

[Submit the Deep Research prompt](DEEP-RESEARCH-PROMPT.md) for the legal sources and metrology. Codex verifies the workbook and conversion impact.
