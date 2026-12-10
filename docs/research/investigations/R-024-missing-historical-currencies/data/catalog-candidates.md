# R-024 · Catalog candidates for the South Vietnamese and royal Lao issues

The codes in this document are proposals. They are absent from the shipped catalog. See
[the verification report](../REPORT.md) for the precise evidence and quote classifications.

| Field                     | South Vietnam                                                                                     | Laos                                                         |
| ------------------------- | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| Provisional ID            | `X-SVP`                                                                                           | `X-LRK`                                                      |
| English name              | South Vietnamese piastre                                                                          | Royal Lao kip                                                |
| Useful search labels      | South Vietnamese dong, Republic of Vietnam dong                                                   | Vientiane kip, Royal Laotian kip                             |
| Kind and region           | National, Asia                                                                                    | National, Asia                                               |
| Territory                 | Southern Vietnamese national issue                                                                | Vientiane / Royal Lao Government currency area               |
| `validFrom` and `validTo` | 1955 and 1975                                                                                     | 1955 and 1976                                                |
| First national issue      | 1955-09-30                                                                                        | 1955-05-05                                                   |
| Predecessor evidence      | French Indochinese piastre to national piastre, 1:1                                               | French Indochinese piastre to kip, 1:1                       |
| Immediate successor       | Southern liberation dong, independent of `VNN`                                                    | Liberation kip, independent of the post-1979 `LAK`           |
| Nominal cash conversion   | 1975-09-22, 500 old per new, restricted                                                           | 1976-06-15, 20 old per new, restricted                       |
| Later sequence            | 0.80 southern dong per `VNN` on 1978-05-03. The shipped `VNN` → `VND` link is 10:1 on 1985-09-14. | 100 liberation kip per `LAK` on 1979-12-10.                  |
| FX approach               | USD native-unit controlled-rate observations and quote notes                                      | USD native-unit controlled-rate observations and quote notes |
| CPI relationship          | No price index assigned for initial historical FX review                                          | No price index assigned for initial historical FX review     |

**Scope decisions.** These two identities and their first-pass FX data can be reviewed on
their own. Record the nominal transitions as documentary evidence first. Successor IDs,
overlapping French Indochinese circulation, modern territorial identifiers and exact legal
dates can be reviewed separately. Validate that any assignment of `issuers` for discovery
keeps the historical quotation scoped to its monetary area and does not automatically bind a
modern CPI series. `X-ICP` already has a Cambodian successor. Preserve its existing route
unless implementation explicitly models and tests regional transitions.

**Outstanding candidates.** South Vietnam 1955 is conditional, 1962–66 has a verified
effective composite requiring separate consideration, and 1971 is a parallel average with a
distinct definition. 1970 and 1972–75 lack comparable full-year rates in this packet.
Royal Lao 1955–56 have no verified annual values, 1958 has competing annual conventions,
1972–75 require quote-class review and 1976 spans two national currency regimes.
The [annual review ledger](annual-fx-review.csv) distinguishes all those outcomes.

Poland's 1944–50 złoty remains a separate identity investigation. The app's `PLZ` starts
in 1950. North Korea's pre-1959 won remains a separate identity investigation. `KPW`
starts in 1959. Reuse the [R-010 source-join review](../../R-010-un-rates-at-1970/REPORT.md)
for the succeeding North Korean rates.
