# R-148 handoff · Digital assets

Codex, 2026-12-22. [Pilot, data coverage and licence checks](REPORT.md) · [Brief](TASK.md)

Pilot handoff for review. All [eight approved histories](data/pilot.csv) passed the daily coverage check.
[Eight verified identities and 5,760 daily comparisons](REPORT.md#independent-venue-check-and-refresh) support an asset-level pilot. Exclude network-specific aliases. Adopt the proposed refresh policy and retain the non-commercial licence condition.

1. Propose a historical pricing exception in spec §2 and D8. The approved scope is BTC, ETH,
   DOGE, LTC, XRP, SOL, USDC and USDT. Store canonical asset identity and provider key separately. Verify search,
   URL round trip, precision and formatting for DOGE and fractional amounts. The catalogue already
   uses X-XBT for the Byzantine stavraton. Preserve that identifier.
2. Use a dated Coin Metrics source in scripts/data/sources and an optional daily pack, outside
   domestic CPI and lineage. Validate monotonic dates, finite positive rates, duplicates, conflicting
   overlaps, corrections and the latest closed UTC day. Keep the unrounded USD price and invert once
   for perUsd. No forward fill. Show “last close” and the date. Weekend fiat FX must have its own
   supported date. Do not backfill a daily fiat quote from an annual average.
3. In src/lib/domain/convert.ts separate a same-date spot conversion, the later price of a fixed
   holding and the purchasing power of sale proceeds. Only the last uses a named fiat economy's CPI,
   beginning at sale. A holding of one BTC remains one BTC. Separate asset volatility warnings from
   high-inflation detection. A year summary should identify the closing date or be explicitly labelled
   as an average with coverage. Never mix the two in returns.
4. Test the eight examples to one cent, cross-price BTC → DOGE on a common day, inverse and tiny
   quantities, no price before coverage, missing day, UTC midnight, stale close and unchanged fiat
   inflation flags. Attach the [terms and attribution](REPORT.md#source-and-checks).
   Record evidence and test outcomes at integration. No application changes in this handoff.
5. Use the [API history](OPTIONS.md) for SOL. Preserve separate market prices for Tether (USDT)
   and USD Coin (USDC). Test 2023-03-11 at 100 USDT → $100.78, 100 USDC → $97.06 and
   100 USDT → 103.83 USDC. Use unrounded prices for cross rates. A missing price must leave
   the conversion unavailable.

## Complete calendar years, 2026-12-23

[Full-year table](data/full-years.csv), **derived** from the [pinned Coin
Metrics Community API prices](OPTIONS.md#evidence) under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/).
Credit Coin Metrics. ChronoFX computes the sum of USD closes divided by
365 or 366 and rounds the displayed mean to 12 decimal places. Keep the
sum and count for arithmetic. The final column is the 31 December close,
a separate measure. Tier C for the annual summary. Do not calculate returns
from means or classify consumer inflation from token prices.

The [reproduction script](data/calendar.py) checks 82 complete asset-years
through 2025. First full years are BTC 2011, LTC 2014, DOGE, XRP and USDT
2015, ETH 2016, USDC 2019 and SOL 2021. The first partial years and 2026
are excluded from the annual table. No widening of the approved eight assets. Run with
Python isolated mode from the repository root to compare with pinned pages.

## Complete UTC months

[Monthly means and closes](data/full-months.csv) from the same [Coin
Metrics Community prices](OPTIONS.md#evidence), [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/).
ChronoFX aggregation for non-commercial review. Tier C. **Derived** sum
daily USD prices and divide by the calendar day count. The mean is rounded
to 12 decimals. Preserve the final daily price separately. [Checks](data/periods.py)
recompute all 1,118 complete months and recover all 82 annual sums and
31 December closes. Use sums and day counts when combining months.

First complete months are BTC 2010-08, LTC 2013-04, DOGE 2014-02,
XRP 2014-09, USDT 2014-11, ETH 2015-09, USDC 2018-10 and SOL 2020-05.
All end at 2026-11. First partial months and December 2026 remain daily
only. No assumed unit pegged at one dollar. No 2026 annual figure.
