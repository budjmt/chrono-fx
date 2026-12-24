# R-148 · Which asset would add something different?

Codex, 2026-12-22. Follow-up to the [initial comparison](REPORT.md). Same baseline and rights
assessment. The user subsequently approved [eight assets](REPORT.md#approved-research-scope) for the research pilot. No application changes.

## Why XRP came up

The first pass examined only XRP and SOL beyond BTC, ETH and DOGE. The XRP archive had 4,512
daily prices after the API extension. The SOL archive lacked the field. The [Community API](https://github.com/coinmetrics/product-docs/blob/master/docs/packages/coin-metrics-community-data.md)
has a full SOL series. A missing CSV column was too narrow a basis for prioritising XRP.

The [XRP Ledger documentation](https://xrpl.org/docs/concepts/payment-types/cross-currency-payments),
cross-currency payments, describes how a path can “automatically use XRP to bridge the tokens”
when cheaper. This is a reason to include XRP in a payments history. Do not infer it was the
intermediary in any particular transaction or make it an FX hub for ordinary currencies.

## What to prioritise

- **SOL for extreme price changes in both directions.** Among the additional candidates it had
  the most rolling periods with a doubling and the most with a halving. The largest decline was
  62.41%. Its price record is shorter.
- **LTC for historical reach.** Earliest extra series in this comparison, 2013-04-01.
- **USDC for monetary history.** [Circle's disclosure](https://www.circle.com/pressroom/3-3-billion-of-usdc-reserve-risk-removed-dollar-de-peg-closes)
  says “remains redeemable 1:1 with the U.S. Dollar”. The 2023-03-11 close was
  0.970647824663939 USD. A historical conversion at the observed price would show a difference
  that an assumed fixed parity would hide.
- **BCH for a fork.** [Exchange announcement](https://www.coinbase.com/blog/buy-sell-send-and-receive-bitcoin-cash-on-coinbase),
  “Bitcoin Cash was created by a fork on August 1st, 2017.” An informational relationship is
  appropriate. A redenomination that replaces BTC with BCH would lose one side of the split.

Narrative pages used as references only, reuse terms unverified. All prices and arithmetic are
from Coin Metrics and the same comparison feed as the original study. No exchange price data from
the fork announcement. XRP remains a useful option. For one extra volatility example choose SOL.

## Evidence

[All 13 assets](data/options.csv) · [Exact sample and extrema inputs](data/options-sample.csv) ·
[Reproduction](data/options.py). Each series is complete from the first listed positive PriceUSD
through 2026-12-21. The start is coverage in this release. Each has 1,796 overlapping 30-day
windows wholly within 2021–2025, the five complete calendar years common to all. These windows
are not independent events. **Derived** change = 100 × (close on day t / close on day t−30 − 1).
The largest gain and loss are the maximum and minimum changes. A doubling requires a ratio ≥ 2,
a halving ≤ 0.5. The count measures how many end dates meet that condition. This tests market price
swings, not inflation, token issuance or total return. No selection by market capitalisation.

Cross-checks include unique dates, positive finite prices and first dates against the catalogue.
Fallback differences use the original formula and three dates. The largest absolute sample discrepancy
was 19.709% for XLM. XRP had 9.58432%, SOL 2.03394%. These differences are a warning about pricing
times, not evidence of which source is wrong. No matching independent daily cut-off verified.

Source Coin Metrics Community, [PriceUSD definition](https://github.com/coinmetrics/product-docs/blob/master/docs/access-our-data/api/catalog-v1-v2-migration.md),
“fixed closing price of the asset as of 00:00 UTC the following day”. [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/),
extracted and analysed for ChronoFX. Same proposed tier B conditions as [the pilot](REPORT.md).
There is no current conversion for the extra assets. The numbers here describe possible coverage
and behaviour. No change to production results.

Downloaded 2026-12-22 into `.cache/research/R-148/coinmetrics/`. Save the [catalogue](https://community-api.coinmetrics.io/v4/catalog-v2/asset-metrics?assets=btc,eth,doge,xrp,ltc,bch,usdt,usdc,ada,sol,xlm,xmr,bnb,zec,dash,link,avax,trx,etc,dai&metrics=PriceUSD)
as options.json. A request adding frequency and page size returned HTTP 400. Read the returned
frequencies instead. Save [the observations](https://community-api.coinmetrics.io/v4/timeseries/asset-metrics?assets=xrp,ltc,usdt,usdc,sol,bch,xlm,xmr,ada,bnb,btc,eth,doge&metrics=PriceUSD&frequency=1d&end_time=2026-12-21&page_size=10000)
as compare1.json and each next page through compare6.json. Use the original fallback snapshots.
Run `python3 -I docs/research/investigations/R-148-digital-assets/data/options.py` from the root.
