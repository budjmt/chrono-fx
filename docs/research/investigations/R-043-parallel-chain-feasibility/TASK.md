# R-043 · Other parallel chains: feasibility

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-043 in BACKLOG.md](../../BACKLOG.md#r-043)                                                                                                            |
| Priority             | P3                                                                                                                                                       |
| Suited to            | Deep Research                                                                                                                                            |
| Readiness            | Pilot ready                                                                                                                                              |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-043-parallel-chain-feasibility`                                                                                                              |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

For the Muscovite denga and kopek, Chinese cash and tael (to `X-CNT`), the Maria Theresa thaler, the Islamic dinar and dirham, the Rhenish gulden's successors (Reichstaler), Spanish prices (Hamilton) and the Venetian ducat's prices (Lane and Mueller; Malanima): for each, the best open source for metal content, prices and the link to a catalog currency, and a verdict (add now, later, or not).

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

The shipped Rhenish gulden has a 1354–1626 gold series. The Venetian ducat is present. Assess new links and prices starting from the built data.

Review [deep-history-backlog §3](../../deep-history-backlog.md#3-parallel-chains-after-the-spine). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Use one short dossier per named chain. Pilot the Maria Theresa thaler and Muscovite denga/kopek. The Rhenish gulden is already shipped, so focus its dossier on possible successors.
- Methods: Academic source triage and baseline inventory.
- Coordination: Reuse [R-039](../../investigations/R-039-shanghai-tael/TASK.md) for the Shanghai unit, [R-041](../../investigations/R-041-ottoman-akce/TASK.md) for the akçe and [R-042](../../investigations/R-042-mughal-rupee/TASK.md) for the Mughal rupee. Avoid duplicating those investigations.

## Deliverables

- `data/parallel-chain-feasibility.csv` with chain, present coverage, specific source/locator, extent, right to reuse, promising link, recommendation and blocker.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. List all seven backlog topics with one disposition each and a concrete first evidence item or failed search. Classify as proceed, access first or defer. Keep price-source feasibility separate from a legal-link finding.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.

## Commissioning prompt

[Submit this Deep Research prompt](DEEP-RESEARCH-PROMPT.md). Verify its returned evidence against the originals before handoff.
