# R-024 · Handoff for two missing historical currencies

**Decision requested:** Review two independent catalog additions and 23 controlled-rate
annual points at tier C. The [catalog candidates](data/catalog-candidates.md) give the
identity fields. The [annual ledger](data/annual-fx-review.csv) separates the first-pass
points from the remaining candidates. The [verification report](REPORT.md) records
image-checked evidence, dated alternatives and conversion effects.

1. Use [`scripts/data/older-currencies.ts`](../../../../scripts/data/older-currencies.ts)
   for catalog review. Place any accepted rate rows in the existing historical FX input
   path keyed to the proposed `X-SVP` and `X-LRK` identities. Give the rates specific
   source and quote definitions. The ledger intentionally leaves missing years unset.
2. For South Vietnam, the first-pass proposal is 35 in 1956–61, basic official, and
   118 in 1967–69, effective official for covered transactions. Example notes are
   “Basic official rate. Other prices applied to eligible foreign-exchange transactions.”
   and “Effective official rate including the exchange surcharge. Access and other
   transaction rates differed.” The IMF Annual Report 1957 p. 137, US House Report
   91-1228 p. 3, IDA P-749 table 11 and Federal Reserve IFDP 9 p. 5 support those choices.
3. For royal Laos, the first-pass proposal is 35 in 1957, 80 in 1959–63 and 240 in
   1964–71, all basic official. Retain exact published WDI precision in the applicable
   1960–71 source rows. The dated 503.25 in the 1967 German yearbook is a free-market
   comparison for end-1966. Example note for 1966 is “Basic official rate. The German
   statistical yearbook published a separate free-market rate of 503.25 kip per US
   dollar at end-1966.”
4. Treat the monetary-successor ratios as documented for review. Preserve the existing
   `X-ICP` → `X-KHL` route during the initial catalog and FX review. The `X-ICP`
   boundary should change only after a routing design can represent territorial overlap.
   The in-memory graph produced both a Cambodian regression and an order-dependent
   month boundary. Any later lineage approval should cover the dates, successor IDs
   and cash conversion conditions in the catalog candidates file.

**Verification targets for integration review**

- The proposed IDs each resolve to their own historical USD series, tier C. Replay
  1,180 piastres in 1967 and 2,400 kip in 1966, each yielding 10 USD at quoted round
  rates. The published WDI precision changes the latter below the displayed cent.
- Verify use around 1955, September 1975 and June 1976, including annual and monthly pins.
  Preserve the shipped 1954 `X-ICP`→USD path via Cambodia and separately check a
  Cambodian target. Verify that modern `VND` and `LAK` keep their own bounds and rates.
- Take separate decisions on the South Vietnamese 1962–66 composite and 1971 parallel
  segment, and the Lao 1958 and 1972–75 annual conventions. Do not append the 1976 WDI
  row to royal-kip data or rescale PWT wholesale. Leave CPI and both earlier Poland and
  North Korea packets for their assigned reviews.
