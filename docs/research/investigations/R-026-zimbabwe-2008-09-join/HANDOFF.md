# R-026 handoff · Zimbabwe’s early USD CPI and unresolved join

The [verification](REPORT.md) and [evidence register](data/zimbabwe-join-evidence.csv) support a decision to preserve the estimated D join and the gap in old-dollar consumer prices. The Reserve Bank’s printed p. 21 confirms December 2008 = 100 and January 2009 = 97.7 for the new USD-price run. The candidate belongs in a separately scoped integration packet.

## Proposed documentation edit

In [M6 §11](../../../m6-spec.md#11-what-changed-while-building), replace “The middle one is used” with “The price-level estimate (1.39, the median of the three estimates) is used.” The rounded example of USD 59 through Zimbabwe's prices and USD 72 through American prices still matches the current calculation. For the monthly source note, add that the November estimate is for 14 November and the late-November through January old-dollar price levels are missing.

## Conditions for monthly USD data

- Obtain the original 2009 CSO release or a licensed direct publication and verify the first-month observation basis, the complete 2009 monthly run and the annual alignment. Keep `2008-12: 100` and `2009-01: 97.7` in original source units until then.
- Define how a USD-price observation is selected when an old-dollar and a USD-era route share economy `ZW`. The [read-only experiment](data/check-join.mts) shows that placing both records in the shared monthly CPI series creates a false local-dollar result. Retain `no-price-index` on the tested December-to-January ZWR route. Review the existing redemption-rate fallback separately as FX provenance, including the distinction between cash and balances.
- A replacement join requires a dated, independently priced matched ZWR and US-dollar basket linked back to 14 November and forward to the USD CPI. Preserve the cash/RTGS distinction in acquisition work. Share the FX source locators with [R-025](../R-025-venezuela-zimbabwe-parallel-rates/TASK.md) without adopting either rate as inflation.

Integration review can settle the documentation decision now and leave the original join question open. Follow-up evidence should preserve the existing golden-month cases and verify both directions under the two price paths.
