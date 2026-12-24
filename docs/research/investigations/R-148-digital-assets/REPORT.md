# R-148 · Dated prices for digital assets

Codex, 2026-12-22, [baseline](TASK.md). No existing asset quotes, selections or tiers for these
in the app. The [D8 exclusion](../../../spec.md#9-decisions)
remains in force pending implementation review.

## Approved research scope

The user approved Bitcoin (BTC), ether (ETH), Dogecoin (DOGE), Litecoin (LTC), XRP, Solana (SOL), USD Coin (USDC) and Tether (USDT) for research on 2026-12-22.

[Eight-asset results](data/pilot.csv) · [Wider comparison and API inputs](OPTIONS.md)

**Derived** from the Coin Metrics Community API, counting unique positive daily PriceUSD
observations for these eight assets. The total is 34,310, with no missing days from each
series' first observation through 2026-12-21. The dates below show data coverage.
The SOL series is available through the API despite its absence from the initial archive field.

| Asset | First price | Daily records |
| --- | --- | ---: |
| BTC | 2010-07-18 | 6,001 |
| ETH | 2015-08-08 | 4,154 |
| DOGE | 2014-01-23 | 4,716 |
| LTC | 2013-04-01 | 5,013 |
| XRP | 2014-08-15 | 4,512 |
| SOL | 2020-04-10 | 2,447 |
| USDC | 2018-09-28 | 3,007 |
| USDT | 2014-10-06 | 4,460 |

Use the observed close for each stablecoin. On 2023-03-11 the [exact records](data/options-sample.csv)
give 1.00783905318527 USD per USDT and 0.970647824663939 USD per USDC. **Derived** 100 USDT
corresponds to 103.83 USDC (100 × first price / second price). Keep USD, USDC and USDT distinct.
Never substitute parity for missing observations.

Reuse precise date selection
and show both rises and falls. Treat these as prices of holdings. A fall in one token's USD price alone
cannot establish consumer hyperinflation in an economy. A rise cannot establish consumer deflation.
Keep supply growth, market price changes and consumer prices separate. Do not infer a purchasing-power
series, call the issuer a country, or add these to History.episodes.

## Source and checks

- The [API checks](OPTIONS.md#evidence) cover all eight assets, including the three fallback samples per asset.
  The [initial archive checks](data/coverage.csv) below concerned BTC, ETH, DOGE, XRP and SOL.
- Coin Metrics Community Data, [CSV archive](https://github.com/coinmetrics/data), csv/{asset}.csv,
  lowercase asset and ISO date, PriceUSD and PriceBTC. Downloads on 2026-12-22 reached 2026-05-23
  for PriceUSD. [Community API](https://community-api.coinmetrics.io/v4/timeseries/asset-metrics?assets=btc,eth,doge,xrp&metrics=PriceUSD&frequency=1d&start_time=2026-05-23&end_time=2026-12-21&page_size=1000)
  returned 213 dates per asset with the first matching the archive exactly. [Metric documentation](https://github.com/coinmetrics/product-docs/blob/master/docs/access-our-data/api/catalog-v1-v2-migration.md),
  PriceUSD description, “fixed closing price of the asset as of 00:00 UTC the following day”.
  Record day D, its close at D+1 and the retrieval date separately. All seven available next-day
  ReferenceRateUSD observations per supported asset match. Derive units per dollar as 1 / PriceUSD.
- [Archive licence](https://github.com/coinmetrics/data/blob/master/LICENSE), “Creative Commons
  Attribution-NonCommercial 4.0 International License”. [Community package](https://github.com/coinmetrics/product-docs/blob/master/docs/packages/coin-metrics-community-data.md)
  links the [same terms](https://creativecommons.org/licenses/by-nc/4.0/). Candidate for the project's
  non-commercial use under D11, credit Coin Metrics, identify calculations and include the licence.
  Proposed B for documented closing quotes, subject to review of historical source changes. No claim that a trade could execute at that price.
- [Exact sample](data/quotes.csv). On each of three dates in 2025 check USD per asset against PriceBTC
  × USD per BTC (relative tolerance 1e−10). Same-source consistency. A second check uses the project's
  [fallback](../../../../src/lib/data/rates/providers.ts#L41), [CC0](https://github.com/fawazahmed0/exchange-api/blob/main/LICENSE)
  (“CC0 1.0 Universal”), usd.{asset} on the same labelled date. **Derived** difference = 100 ×
  ((1 / fallback) / PriceUSD − 1). For BTC, ETH and DOGE the largest absolute gap is 4.91223%,
  DOGE on 2025-12-31. XRP on 2025-01-01 differs by −9.58432%. Fallback quotes pass reciprocal checks
  for the original three assets on 2025-06-01. Source independence and matching cut-offs are unknown.
  Keep this provider check-only. Never silently splice the two.
- [Coinbase terms](https://www.coinbase.com/legal/market_data), restrictions on “Redistribute, display,
  or disseminate” and “valuations”. Excluded. No observations or calculations from that service here.
  The separate venue check below covers the last 720 closed days. The archive alone would have missed recent months.

## Examples and reproduction

**Derived** value of an unchanged holding = starting USD × close on end date / close on start date.
A hypothetical US$100 at the 2025-01-01 close, with no fees or staking, gives the following.
This is a holdings calculation. The ordinary value of US dollars over time stays separate.

| Asset | 2025-06-01 | 2025-12-31 |
| --- | ---: | ---: |
| BTC | $111.96 | $92.65 |
| ETH | $75.78 | $88.58 |
| DOGE | $59.79 | $36.16 |
| LTC | $84.48 | $73.24 |
| XRP | $94.01 | $79.28 |
| SOL | $81.35 | $64.29 |
| USDC | $100.00 | $99.97 |
| USDT | $100.27 | $100.04 |

For the eight approved assets run `python3 -I docs/research/investigations/R-148-digital-assets/data/options.py`
from the root with the [cached comparison inputs](OPTIONS.md#evidence).

For the earlier archive comparison run `python3 -I docs/research/investigations/R-148-digital-assets/data/check.py`.
Under `.cache/research/R-148/coinmetrics/` use `https://raw.githubusercontent.com/coinmetrics/data/master/csv/{asset}.csv`
for btc, eth, doge, xrp and sol, and the linked API result as recent.json. In the adjacent exchange/
folder save `https://{YYYY-MM-DD}.currency-api.pages.dev/v1/currencies/usd.min.json` for the three
dates above as {date}.json, and the June answers for btc, eth and doge in place of usd as
check-{asset}.json. Live archives change. Retain the snapshot for reruns and recheck overlaps on refresh.

## Independent venue check and refresh

[Identity and discrepancies](data/verification.csv) · [Reproduction and rejection tests](data/verify.py).
Downloaded 2026-12-22. [Coin Metrics asset reference](https://community-api.coinmetrics.io/v4/reference-data/assets?assets=btc,eth,doge,ltc,xrp,sol,usdc,usdt)
fields asset and full_name match each of the eight approved provider keys. Preserve the provider
name and distinguish ether (eth, “Ethereum”), “USDC (USD Coin)” and “Tether”. Use aggregate
asset prices only. Network, bridge, wallet and contract aliases are outside the lookup.
Do not assume wrapped or chain-specific tokens have the same price.

[Coin Metrics PriceUSD](https://coverage.coinmetrics.io/asset-metrics/PriceUSD) defines the daily fix
“as of 00:00 UTC the following day”. Keep the labelled date, not the next day's opening.
[Kraken OHLC](https://docs.kraken.com/api-reference/market-data/get-ohlc-data) warns that the
last row contains the “current, not-yet-committed timeframe”. Exclude it and require trades.
[Kraken's definitions](https://support.kraken.com/in/articles/360047124832-downloadable-historical-ohlcvt-open-high-low-close-volume-trades-data)
give “Close - the final traded price”. The daily buckets start at UTC midnight in the responses.
A venue's last trade and a multi-market fixing may differ. An independently obtained venue
series can also share underlying trades with the fixing. No guarantee of independent inputs.

**Derived** from eight sets of 720 closed daily USD intervals from 2025-01-01 to 2026-12-21.
For each day compute 100 × (venue close / fixing − 1). In 5,760 pairs, 31 absolute differences
exceed a provisional 1% review threshold. The largest is +2.573365% for LTC on 2025-11-08.
The median absolute gap is smaller for the matched day than the previous day's fixing
for every asset. This checks the date convention as well as the direction. No correction,
automatic exclusion or substitution follows. Recommend B for documented fixes and a visible
source note. This check cannot establish the quality of earlier dates or executable spreads.

Save the reference as coinmetrics/assets.json under the same cache as above. For each symbol
use `https://api.kraken.com/0/public/OHLC?pair={symbol}USD&interval=1440&since=1735689600`
(uppercase, XBT for BTC), stored as kraken/{lowercase asset}.json. The last column of the
check compares against a deliberately shifted fixing. Run `python3 -I docs/research/investigations/R-148-digital-assets/data/verify.py`.
The rolling endpoint changes. Preserve the local snapshot. Kraken distribution rights not
established. Checks only, no raw venue quotes in the pack.

On each proposed build fetch closed UTC dates through yesterday, including the last published
week to detect revisions. Compare with the frozen pack by key. Quarantine corrections for
review and run a complete historical diff periodically. Treat duplicates, missing days,
identity changes and invalid values as failures of that asset's update. Retain the previous
dated release with its coverage date. Never advance the label on stale data. Archive the
source version, cut-off, retrieval time and unrounded input string. Use only Coin Metrics
under the non-commercial terms above. Recheck terms before any change of distribution.
