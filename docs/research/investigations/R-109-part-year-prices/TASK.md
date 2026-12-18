# R-109: Annual prices averaged from part of a year, and breaks of base in IMF months

| Field             | Value                                                                                                                                        |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| ID                | R-109                                                                                                                                        |
| Priority          | P1                                                                                                                                           |
| Coordination      | See [BACKLOG.md](../../BACKLOG.md#r-109) for status and owner. The coordinating session updates it and INDEX.md.                             |
| Suited to         | Codex or Claude Code                                                                                                                         |
| Readiness         | Ready                                                                                                                                        |
| Dependencies      | [R-022](../R-022-weo-cpi-joins/REPORT.md), handed off; its nine economies are settled there                                                  |
| Baseline          | Revision `1dc25318`; history `history-793a2fcedad2`; monthly `monthly-288d136a9cb2`; World Bank file last updated 2026-11-11                 |
| Origin            | [R-022 handoff](../R-022-weo-cpi-joins/HANDOFF.md#follow-up-tasks), follow-ups 1 and 2; R-009 handoff (World Economic Outlook loader)        |
| Authorized writes | This folder only, and downloads in `.cache/research/R-109/`. No builder that writes committed data, no commit (set by the coordinating session, 2026-12-17) |

## Question

Which of the app's yearly price figures average only some months of their year or cross a hidden change of base, and which of its
monthly figures do? Such a year carries a wrong amount to every other year, often at tier A.

## What is known already

- R-022 found part-year averages in the World Bank's index (Cambodia 1994, São Tomé 1996) and a change of base in the IMF's months
  (Mongolia, January 1995), which the World Bank copies.
- R-022 counted but didn't settle Costa Rica 1973–74, Dominica 1964, Burma 2003, Rwanda 1995 and 1997, Saudi Arabia 1980, Chad 1983–86.
- The IMF's exchange rates had a constant factor for Afghanistan, 1955–94 (commit `1dc25318`).
- R-009 reports that the World Economic Outlook loader drops 16 countries.

## Scope

- **In:** every economy in the World Bank's FP.CPI.TOTL and the IMF's monthly CPI; the app's monthly prices; Afghanistan's prices; the
  World Economic Outlook loader's last-year filter.
- **Out:** changing data or code; Armenia, Kazakhstan, Laos, Mongolia, Mozambique, Cambodia, São Tomé, South Sudan and Yemen (R-022).
- **First part:** the cases R-022 named.

## Leads

- `.cache/sources/imf-cpi-monthly.csv`, `wb-FP.CPI.TOTL.json`, `bis-cpi-monthly.csv`, `imf-weo-pcpi.csv` (read).
- World Bank country reports with price tables; UN and ILO yearbooks; the World Bank's cross-country inflation database (unverified
  at the start).

## Deliverables

- `REPORT.md`, `HANDOFF.md`
- `data/`: the screens as CSV, with the script that makes them

## Acceptance criteria

S1–S5 of [BACKLOG.md](../../BACKLOG.md), and:

1. Each case R-022 named is settled, or its gap stated.
2. Every economy is screened year by year, and each year that disagrees or has fewer than twelve months is listed.
3. The IMF's months are screened for breaks of base, and the app's affected monthly figures named.
4. Afghanistan's prices are tested for a constant factor.
5. Each real fault has an independent source, the app's present value, a proposed entry and tier, and its effect on a sample
   conversion; harmless differences are kept apart.
6. A build check is proposed as text. The World Economic Outlook loader's dropped countries are confirmed, with the effect.
