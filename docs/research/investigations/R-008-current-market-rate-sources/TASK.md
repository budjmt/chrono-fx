# R-008 · Market rates for currencies quoted only officially today

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-008 in BACKLOG.md](../../BACKLOG.md#r-008)                                                                                                            |
| Priority             | P2                                                                                                                                                       |
| Suited to            | Deep Research                                                                                                                                            |
| Readiness            | Pilot ready                                                                                                                                              |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-008-current-market-rate-sources`                                                                                                             |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

Cuba, North Korea, Sudan, Somalia, Yemen, Eritrea and Turkmenistan (D) and Burma, Burundi and Malawi (C) have only official current rates, so conversions through prices to today can be several times too high (Sudan: 599 a dollar against a 2025 average of 2,213). Is there a free, openly licensed, regularly updated source of market rates for them that a static site may fetch or bundle? Also: a quotable source of a wide gap for Ethiopia and Libya.

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Review [data-backlog §5, "Today's rates that are only official"](../../data-backlog.md#5-coverage-gaps). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Pilot Cuba, North Korea and Sudan and then check every other named issuer. Assess dated market observations separately from automated, keyless delivery. Compare the project's earlier official-only assessment against an explicitly dated current observation where possible.
- Methods: Academic and web discovery, endpoint probes.
- Backlog scope: Out: keyed or paid providers (spec D6).
- Coordination: [R-004](../../investigations/R-004-exchange-controls-after-1998/TASK.md) owns historical intervals. Date-stamp current evidence and share cited Ethiopia and Libya material once.

## Deliverables

- `data/market-feed-review.csv` with currency, provider, URL, last observation, rate type, units, refresh, CORS/key, snapshot and redistribution terms, verdict.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. Account for every named currency. For each shortlisted feed report an actual dated payload or why access failed, known market coverage, update test and a precise licence locator. Give a separate verdict on browser use and snapshot reuse.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.

## Commissioning prompt

[Submit this Deep Research prompt](DEEP-RESEARCH-PROMPT.md). Verify its returned evidence against the originals before handoff.
