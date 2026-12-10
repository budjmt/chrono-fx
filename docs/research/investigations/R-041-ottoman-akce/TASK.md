# R-041 · The Ottoman akçe

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-041 in BACKLOG.md](../../BACKLOG.md#r-041)                                                                                                            |
| Priority             | P3                                                                                                                                                       |
| Suited to            | Deep Research                                                                                                                                            |
| Readiness            | Pilot ready                                                                                                                                              |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-041-ottoman-akce`                                                                                                                            |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

The akçe (c. 1326–1688) leads to the kuruş (`X-OTK`), at 120 akçe at first (to be checked). Its silver by period and Istanbul prices from 1469 (Pamuk): sources, licences, quotes.

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Review [deep-history-backlog §3](../../deep-history-backlog.md#3-parallel-chains-after-the-spine). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Start with the exact monetary reform and transition to kuruş. Research the akçe's earliest supported coin standard and batch the other regimes. Assess Istanbul price sources separately.
- Methods: Academic search, original records and metal conversion.
- Coordination: [R-043](../../investigations/R-043-parallel-chain-feasibility/TASK.md) owns wider Islamic feasibility. Any link before the kuruş begins requires explicit currency identity evidence.

## Deliverables

- `data/akce-kurus-chronology.csv` with period, standard and fine silver, priced locality, rate category, link claim, date precision, source and terms.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. Give a disposition for the proposed 120:1 and identify all evidenced metal regimes or gaps within the stated scope. Assign price-source access and reuse a separate verdict.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.

## Commissioning prompt

[Submit this Deep Research prompt](DEEP-RESEARCH-PROMPT.md). Verify its returned evidence against the originals before handoff.
