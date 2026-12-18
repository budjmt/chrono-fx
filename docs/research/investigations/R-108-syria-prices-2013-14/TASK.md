# R-108: Syria's prices in 2013 and 2014

| Field             | Value                                                                                                                                                          |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ID                | R-108                                                                                                                                                          |
| Priority          | P2                                                                                                                                                             |
| Coordination      | See [BACKLOG.md](../../BACKLOG.md#r-108). The coordinating session sets the backlog and index.                                                                  |
| Suited to         | Codex or Claude Code                                                                                                                                           |
| Readiness         | Ready                                                                                                                                                          |
| Dependencies      | None. [R-009](../R-009-stale-price-indices/HANDOFF.md) chains 2020–2025 to the app's 2019, so a change before 2019 moves those years too.                       |
| Baseline          | `1dc25318`, history `history-793a2fcedad2`                                                                                                                      |
| Origin            | R-009's handoff, decision 2 (2026-12-17)                                                                                                                       |
| Authorized writes | This folder and `.cache/research/R-108/` only. No change to `BACKLOG.md`, `INDEX.md`, data or code; no commits (request of 2026-12-17).                         |

## Question

Syria's statistics commission, in a study published in 2026, has consumer prices up 82% in 2013 and 23% in 2014. The app has 40% and
11%. Over 2010–2019 the commission's index rises 8.96 times and the app's 6.15. Which is right, and where do the two part?

## What is known already

- The app's index is the World Bank's (`wb-cpi`), tier A to 2019. It is the annual mean of the IMF's monthly index.
- R-009 found the two within 2% before 2013 and at a steady ratio of 1.457 from the end of 2013. See its
  [report](../R-009-stale-price-indices/REPORT.md) and [comparison](../R-009-stale-price-indices/data/syria-comparison.csv).
- The user decided on 2026-12-17 to ship the commission's 2020–2025 figures with attribution.

## Scope

- **In:** Syria's national consumer price index, 2011–2019, by month where found; what the index covers in wartime.
- **Out:** the years from 2020 (R-009), exchange rates, other countries with a break of base in the IMF's months (R-109).

## Leads

The statistics bureau's monthly bulletins (archived copies of `cbssyr.sy` and `cbssyr.org`), the central bank, the IMF, FAO, UN
ESCWA, and the Syrian Center for Policy Research (SCPR).

## Deliverables

- `REPORT.md`, `HANDOFF.md`
- `data/syria-monthly.csv`, `data/syria-annual.csv`, `data/syria-governorates.csv`, `data/sample-conversions.csv`, and the script that
  makes them, `data/build-syria.py`

## Acceptance criteria

1. The month where the two series part is named, with the cause shown from the monthly figures.
2. The choice between them rests on the statistics bureau's own figures or an equally direct source.
3. What each index covers in wartime is stated, with what isn't known.
4. The proposal names file, table, entry, tier and note, and gives the effect on sample conversions and on R-009's 2020–2025.
5. [S1–S5](../../BACKLOG.md#standard-acceptance-criteria).
