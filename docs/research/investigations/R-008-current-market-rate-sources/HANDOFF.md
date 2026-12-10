# R-008 handoff · Current market rates

| Field                 | Value                                                                             |
| --------------------- | --------------------------------------------------------------------------------- |
| From                  | Codex                                                                             |
| Date                  | 2026-12-08                                                                        |
| Checkout and baseline | `main` at `844ba8c`, `history-eadc6b0213b9`, bundled rates 2026-12-06             |
| Evidence              | [Verification report](REPORT.md) and [feed register](data/market-feed-review.csv) |

## Outcome

Partial handoff. Rate Sudan qualifies for a narrowly scoped SDG integration review. Yemen has a working feed with two distinct banknote markets and unresolved snapshot terms. Evidence for the other currencies supports dated comparisons or further acquisition. Ethiopia and Libya have quotable gap sources.

| Criterion                                                     | Met?                                               | Evidence                                                                                                                                                                                    |
| ------------------------------------------------------------- | -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| All currencies, dated evidence, browser and snapshot verdicts | Yes for the shortlist and per-currency disposition | [Feed register](data/market-feed-review.csv), [observed records](REPORT.md#source-records-and-access)                                                                                       |
| Original sources, exact values, terms, incomplete access      | Partly                                             | Key candidate checked. Terms, survey scope or downloads remain open for held leads. [Sources](REPORT.md#source-records-and-access) and [gaps](REPORT.md#problems-unverified-leads-and-gaps) |
| Quantify a proposed change and check adjacent results         | Yes                                                | [Impact and replay](REPORT.md#quantitative-impact)                                                                                                                                          |
| Record what would settle open points                          | Yes                                                | [Gaps](REPORT.md#problems-unverified-leads-and-gaps)                                                                                                                                        |

## Proposed changes for review

1. In `src/lib/data/rates/providers.ts`, add a Rate Sudan adapter returning only SDG. Read `rates.parallel.USD` from `https://www.ratesudan.com/api/v1/rates`. Require a valid calendar date, a finite positive bid, and an ask at or above bid. Use the dated field in the quote. Derive `perUsd` as `(bid + ask)/2`. Suggested source ID `rate-sudan-parallel-usd`, name `Rate Sudan (indicative parallel USD)`, URL `https://www.ratesudan.com/en/data`, licence `CC BY 4.0` with a link to the licence and disclosure of the midpoint derivation. A proposed freshness policy is at most three calendar days old with no future observation. Three days is a review choice to allow short publication gaps.
2. In `src/lib/data/rates/merge.ts`, attach the note and tier to the selected SDG observation. For the valid Rate Sudan record use tier C and “Indicative parallel-market midpoint, derived from the published buy and sell quotes.” For the existing official sources keep tier D and the existing warning. Carry source, note, date and tier when reusing a bundled entry.
3. In `src/lib/data/rates/live.ts`, use this precedence for SDG only: eligible live parallel observation, eligible bundled parallel observation, then existing official providers and normal fallback. Mark a selected bundled entry as stale per the existing UI convention. An older or invalid parallel observation falls through to the existing official handling. In `scripts/rates/fetch-rates.ts`, try the same adapter before official sources for SDG. Keep the existing coverage guard and rate jump warning. Capping the selection to SDG keeps the existing precedence for the remaining currencies. Review the displayed as-of date and attribution through both paths before regenerating `static/data/rates/latest.json`.
4. Record notes in `docs/research/data-backlog.md` §5 and document the new source and precise semantics in `docs/research/m0-data-sources.md` if integrated. Update the provider chain in spec §§5.3 and 6.5 and decision D6 when changing precedence. For R-004, share the 2026-09-30 Ethiopia record (160.90 official, 187 parallel) and the 2026-12-07 Libya comparison (roughly 6.50 official, 11.57 parallel). These comparisons carry their observation dates.

## Proposed tests

- Fixture `2026-12-08`, bid `11551.19`, ask `12071.70` produces `11811.445 SDG/USD` within `0.000001`. Assert tier C, quote date and source attribution in live and bundled selections. With the official fixture `600.39`, a valid candidate wins for SDG only.
- Timeout, missing or crossed sides, past freshness threshold, and a future or invalid date leave the existing official SDG row at tier D if it is available. Exercise the eligible bundled case explicitly with a simultaneous official live quote. Run the existing all-providers-fail case and coverage guard.
- Engine fixture converts current 100 USD to `1181144.50 SDG`, tier C, within 0.01 SDG. Current 10,000 SDG converts to `0.846636 USD` within `0.000001`. A 2025-to-2025 pin remains at `221307 SDG` for 100 USD, tier C. Verify all other current rows against the baseline, including tiers and notes.

## Quantitative impact and remaining decisions

The current-day USD-to-SDG result in the replay rose from 60,039 to 1,181,144.50 SDG per 100 USD. One current rate changed. Coverage and pinned annual results were identical. The decision is whether the default should represent an indicative parallel rate, with the quote type exposed. The local sampler's settlement and geography remain uncertain. The [report](REPORT.md#quantitative-impact) gives alternatives and measurable risks. Open follow-ups are confirming longer uptime and coverage for Rate Sudan, evidence and rights for Yemen's two note markets, and actual versioned World Bank files for monthly comparisons. No reviewer decision is recorded yet.
