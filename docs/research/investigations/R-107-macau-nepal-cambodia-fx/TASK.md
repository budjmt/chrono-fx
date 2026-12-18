# R-107: Asian rates R-013 left: Macau 1936–49, Nepal before 1932, Cambodia 1974

| Field             | Value                                                                                                                                                                                                                              |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ID                | R-107                                                                                                                                                                                                                              |
| Priority          | P3                                                                                                                                                                                                                                 |
| Coordination      | See [BACKLOG.md](../../BACKLOG.md#r-107) for status and owner                                                                                                                                                                      |
| Suited to         | Codex or Claude Code                                                                                                                                                                                                               |
| Readiness         | Ready                                                                                                                                                                                                                              |
| Dependencies      | None. The mohar's rate was decided once, under R-024 (2026-12-17); this task brings new evidence                                                                                                                                    |
| Baseline          | Revision `1dc25318e08e814bb7fdbe156ea898e642c76e68`, history `history-793a2fcedad2`. The rates of the currencies used here are the same at `1be64a1e`. Other sessions had uncommitted files in BACKLOG.md, INDEX.md, R-009, R-020, R-022 and R-078 |
| Origin            | [R-013's other-Asia handoff](../R-013-asian-fx-gaps/OTHER-ASIA-HANDOFF.md)                                                                                                                                                         |
| Authorized writes | This folder only                                                                                                                                                                                                                   |

## Question

1. The UN's trade tables imply about 3.3 patacas to the dollar in 1937–38 and 4.0 in 1948. The app has 4.05–4.52. Which rate was in
   use, and what did the decree of 1949 fix against the Portuguese escudo?
2. Was the Nepalese rupee 1.28 or 1.20 to the Indian rupee before 1932?
3. Does Cambodia's 391.125 for 1974 miss the change to 1,100 that September?

## What is known already

- Macau: 5.5 escudos to the pataca for 1936–49 (C), from Wikipedia; par with the Hong Kong dollar for 1901–35 (C).
- Nepal: `X-NPM`, the mohar, at 2.4 to the Indian rupee for 1835–1931 (C), from Rhodes et al. (1989). `NPR` starts in 1933 at 1.29.
- Cambodia: 391.125 for 1974 (A), from the BIS.

## Scope

- **In:** the three questions, with rates by year, nature, source, check, proposed value and tier.
- **Out:** prices; other years and currencies; integration.

## Deliverables

- [REPORT.md](REPORT.md) and [HANDOFF.md](HANDOFF.md)
- [data/inputs.csv](data/inputs.csv): the figures as read, with quotes, locators and licences
- [data/rates.csv](data/rates.csv): the proposals by year against the app
- [data/cambodia-1974.csv](data/cambodia-1974.csv): the steps of the 1974 average, and other readings
- [data/derive.py](data/derive.py): computes the last two from the first

## Acceptance criteria

S1–S5 of [BACKLOG.md](../../BACKLOG.md). For 1974, the annual average is weighted by the dates of each change.
