# R-036 · English price verification handoff

**Status** Handed off for partial findings, 2026-12-08. [Verification](REPORT.md), [71 source observations](data/rogers-annual-wheat.csv), [seven-decade comparison](data/medieval-english-price-check.csv), [incoming report](R-036-english-prices-before-1330.md).

1. Retain the shipped early levels and tier D. Rogers's original wheat check is 3.19% above the app's 1260s→1320s factor but differs in both directions across the seven comparable decades. Keep a single commodity and household baskets separate.
2. Reproduce the Bank of England comparison underlying the comment in [allen-unger.ts](../../../../scripts/data/sources/allen-unger.ts#L430) with its exact series, vintage and anchor. The late Clark draft anchored to 1320–29 does not show a uniform 11–20% divergence. Present missing meat, ale and rent as a source coverage limitation unless a category sensitivity test establishes their role.
3. Request Farmer's vol. II price chapter tables and Rogers vol. II non-grain observations, then trace any shared ledgers. No additional production year or tier promotion is proposed.
