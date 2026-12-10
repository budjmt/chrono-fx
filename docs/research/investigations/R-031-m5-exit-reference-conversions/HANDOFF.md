# R-031 handoff · M5 reference conversions

The [verified report](REPORT.md) and [reference register](data/m5-reference-tests.csv) are ready for test and documentation review.

- Keep the two existing sterling price tolerances. Bank of England A47 cells D498 and D814 reproduce the £129.94 reference. If updating the worked example in the spec, use the pinned app’s £119.33 and keep 2016 explicit.
- In the existing M5 exit test, retain the 1583 and 1618 guilder-content observations as individually dated checks. Replace the mixed-year sterling bracket with a forward 1600 comparison to `11.17 / 115.08` GBP per NLG, with a provisional 3% regression guard and an exact reciprocal check for the reverse direction. Record a separate check of the 1600→1601 sterling standard. The input and test target share some source lineage, so the result remains a reproducibility guard.
- Keep the app’s 1600 sterling source values. Its 115.07 g in 1600 already agrees with the published 115.08 g. Investigate whether the Amsterdam difference of 11.42 against 11.17 reflects different coin standards, tariffs or timing before proposing data changes. Use the Riksbank/Posthumus genealogy and the underlying Amsterdam records.
- Resolve the B result and spec §4.2’s C-or-lower bullion bridge policy as an explicit review decision. Document the expected scope for both the ordinary FX route and “by weight of metal”.
- Keep the market figures as validation leads for [R-054](../R-054-market-versus-bullion/TASK.md) and the c. 1300 florin comparison with [R-053](../R-053-florin-sterling-1300/TASK.md). Market and bullion series have different meanings and can produce different results.

The two exact same-method comparisons and their limits are documented. A second fully independent point in either dossier remains unresolved. The decision concerns tests and documentation, with broader source reconciliation still open.
