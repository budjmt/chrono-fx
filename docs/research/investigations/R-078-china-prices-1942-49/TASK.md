# R-078: China's prices 1942–49, joining 1941 to 1950

| Field             | Value                                                                                                       |
| ----------------- | ----------------------------------------------------------------------------------------------------------- |
| ID                | R-078                                                                                                       |
| Priority          | P2                                                                                                          |
| Coordination      | See BACKLOG.md for status and owner. One assignment, the whole task                                         |
| Suited to         | Deep Research; carried out by Claude Code as a research agent                                               |
| Readiness         | Ready                                                                                                       |
| Dependencies      | None. Touches occupied China's indices (`china-occupation.ts`, R-095), which stay separate                  |
| Baseline          | `1aac62f5` and its `static/data/core/history.json`, with sibling sessions' research files in the tree       |
| Origin            | R-019, closed 2026-12-13; [data-backlog.md](../../data-backlog.md), "China 1950–62"                         |
| Authorized writes | This folder only (the request that started the session, 2026-12-17). BACKLOG.md and INDEX.md are left to the coordinating session |

## Question

Which yearly index can link China's prices in 1941 to those of 1950, and how are the currency changes between
them handled? Without it the app cannot compare any year before 1942 with any year from 1950 by Chinese prices.

## What is known already

- The app's index (`CN`) has Clio Infra for 1857–1941 (tier C; 1939 and 1941 D) and the National Bureau of
  Statistics for 1950–77 (A). 1942–49 is blank, and 1950 is a break.
- The lineage has the fabi to the gold yuan on 1948-08-19 at 3,000,000 to 1 and the gold yuan to the renminbi on
  1949-06-05 at 100,000 to 1, both B.
- Occupied China has economies of its own (`CN-NC`, `CN-CC`, `CN-MC`), from Wong (2025).

## Scope

- **In:** China under the Nationalist government, then Shanghai from August 1948; 1937–51 for the joins.
- **Out:** replacing the occupied zones' indices; the new currency entries (the silver yuan); exchange rates,
  except where they check a price.
- **First part:** the whole task.

## Leads

- Chou, _The Chinese Inflation, 1937–1949_ (1963) and Chang, _The Inflationary Spiral_ (1958): not read, lending
  copies only.
- _China Handbook 1950_ and the 1958 Shanghai compilation: found and read here.

## Deliverables

- [REPORT.md](REPORT.md), [HANDOFF.md](HANDOFF.md), and CSVs in `data/`, written by `data/derive.py`.

## Acceptance criteria

S1–S5 ([BACKLOG.md](../../BACKLOG.md#standard-acceptance-criteria)); the index with its tier; how each currency
change is handled.
