# R-019 · Files that couldn't be fetched: access paths

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-019 in BACKLOG.md](../../BACKLOG.md#r-019)                                                                                                            |
| Priority             | P2                                                                                                                                                       |
| Suited to            | Deep Research                                                                                                                                            |
| Readiness            | Ready                                                                                                                                                    |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-019-hard-to-fetch-files`                                                                                                                     |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

For each, find a lawful way to get the file, its licence, and what it contains: Soviet consumer prices 1913–90 (_Modern History of Russia_, St Petersburg University, 2025); _China Compendium of Statistics 1949–2008_ (consumer prices 1950–62) and "Prices in Communist China" (_Journal of Asian Studies_, Shanghai 1937–57); Agapitidis, "The inflation of the cost of living and wages in Greece during the German occupation" (_International Labour Review_, 1945); Austria by month 1914–25 (doi:10.15456/vswg.2020009.155049).

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Review [data-backlog §5, "Next steps", item 2](../../data-backlog.md#5-coverage-gaps). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Give one acquisition entry per named Soviet article, Chinese compendium, Shanghai article, Greek occupation article and Austrian data package. Distinguish access, coverage and reuse.
- Methods: Academic catalogues, lawful access and licence checks.
- Coordination: Provide the Greek article to [R-029](../../investigations/R-029-earlier-hyperinflations/TASK.md)'s Greek packet and the Austrian data only if verified relevant to Austria. Suggest separate extraction tasks for Soviet and Chinese annual CPI.

## Deliverables

- `data/source-access-register.csv` with item, citation and identifier, publisher or archive route, inspected coverage, access status, licence or unknown, exact manual file and destination.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. Account for all five items under retrieved, manual access, permission needed or lead only. Specify lawful next steps where a file was inaccessible. Confirm relevant pages or sheets only when inspected.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.

## Commissioning prompt

[Submit this Deep Research prompt](DEEP-RESEARCH-PROMPT.md). Verify its returned evidence against the originals before handoff.
