# R-059 · How older money was written in accounts

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-059 in BACKLOG.md](../../BACKLOG.md#r-059)                                                                                                            |
| Priority             | P3                                                                                                                                                       |
| Suited to            | Deep Research                                                                                                                                            |
| Readiness            | Pilot ready                                                                                                                                              |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-059-older-account-notation`                                                                                                                  |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

The penny and denier as "d.", the ducat's Dꝭ and later sign, the Spanish dollar's $ and ps: each needs a quoted document of its own time (a pipe-roll or Domesday transcription, a merchant's ledger) before it goes in.

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Review [data-backlog §6, "Abbreviations from accounts"](../../data-backlog.md#6-imagery-m3). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Start with sources for English penny and Frankish denier notation. Work on ducat and Spanish dollar in separate packets with local document dates and distinctions between abbreviations and currency signs.
- Methods: Academic archives, original images and palaeographic evidence.
- Coordination: [R-056](../../investigations/R-056-attested-currency-symbols/TASK.md) is the general audit. [R-044](../../investigations/R-044-english-penny-evidence/TASK.md) and [R-045](../../investigations/R-045-frankish-denier-evidence/TASK.md) can share relevant source images.

## Deliverables

- `data/early-notation-attestations.csv` with currency, place/period, document date, exact mark and amount, transcription, image/folio locator, interpretation.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. Give a verdict for each named notation form. Show contemporary use next to amounts with a page or folio image, or a documented absence. Keep later £sd evidence out of the medieval result.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.

## Commissioning prompt

[Submit this Deep Research prompt](DEEP-RESEARCH-PROMPT.md). Verify its returned evidence against the originals before handoff.
