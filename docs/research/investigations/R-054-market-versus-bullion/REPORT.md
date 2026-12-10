# R-054 decision brief · Commercial exchange and bullion before 1800

First comparison tranche on 2026-12-08 at `844ba8c`, history `history-eadc6b0213b9`. See the [comparison register](data/market-bullion-comparison.csv), [engine replay](data/check-market-overlay.mts) and [specification question](../../../spec.md#10-open-questions).

## Held evidence and current engine

| Scope | Current app result per 100 units | Matched commercial evidence |
| --- | ---: | --- |
| 1600 guilder and sterling | £9.92436 (B), from 11.42 g and 115.07 g silver per unit | £9.59711 London on Amsterdam and £9.81836 Amsterdam on London, original market directions retained after inversion. R-037 image-checked the tables. |
| 1700 livre tournois and sterling | £6.52334 (B), from 7.26425 g and 111.35787 g | No matched market quotation in the held evidence. R-031’s independent £6.53376 comparison also measures metal. |
| 1772 Spanish dollar and sterling | £21.94996 (B), from 24.44300 g and 111.35787 g | No matched market quotation in the held evidence. The 1772 app parameter is a standard-fineness figure and its source notes uncertainty about effective fineness. |

The gold florin comparison in 1305 falls outside the pilot interval. It is a confirmed-to-transcription, instrument-specific comparison, pending direct edition or manuscript review. Its 31.54% gap is a caution about equivalence across contract types. It supplies no bound on what a London or Amsterdam market average may do. [R-037 market and Clio checks](../R-037-early-exchange-and-silver-sources/REPORT.md), [R-031 metal comparisons](../R-031-m5-exit-reference-conversions/REPORT.md), [R-053 contract check](../R-053-florin-sterling-1300/REPORT.md).

## Decision and impact

Prefer a documented commercial quote for the matching instrument when the user asks for historical exchange. Retain a separately sourced fine-metal conversion when they ask what the coins contained or select the metal method. Where only bullion exists, describe the exchange result as inferred through metal. The 1600 directions differ by about £0.22 per 100 guilders, so an inversion must carry the original market and payment direction, term and any adjustment for fees. A dated contract, legal tariff or bill with a specific maturity should be identified in the result before it is offered as a general market price.

The experimental 1600 commercial anchor used `10.4025798398 NLG/GBP` from Clio GBP v3, file 575905, `Data!DC723`. The derived reciprocal for 100 NLG is `100 / 10.4025798398` = £9.613. In the current engine this moves the ordinary conversion by **−£0.31136 (−3.14%)**. It also moves the explicit metal result by the same amount and changes the measured silver result for 100 NLG from **36.71611 to 35.56419 troy ounces**, with a tier change from B to C. The annual points at 1599 and 1601 stayed the same in this trial. No production observations are added. The experiment measures the effect of putting a commercial observation on the shared path. Commercial-rate accuracy is conditional on Denzel’s upstream transaction and averaging definitions.

Keep both inputs available to the engine. A decision to use commercial rates first for a like-for-like money conversion requires a method-specific route or data selection, with a test that explicit metal still returns 36.71611 oz for the 1600 guilder case. Retain the two printed directions as benchmarks within their source’s copyright terms. Defer a quantitative exchange policy for the French and Spanish pairs until licensed, date-matched market quotes are found. [Clio dataset](https://doi.org/10.34894/5NLBWR), [replay](data/check-market-overlay.mts).
