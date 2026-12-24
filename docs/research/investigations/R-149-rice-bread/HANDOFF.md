# R-149 handoff · Two food measures

Codex, 2026-12-22. [Baseline and acceptance](TASK.md) · [Research and quantitative comparison](REPORT.md)

**Updated recommendation.** Use [one reference timeline per measure](../R-150-comparable-measures/GAPS.md)
for the standard quantity comparison. It extends the coverage below and takes precedence
where the two differ. Keep the original checks for explicitly local comparisons.

Pilot ready for review. The two US series provide 86 complete annual product prices. Historic tests
cover a loaf with a stated weight, an unspecified loaf and a rice volume with no mass equivalence.
Historical integration remains conditional on the source checks in the report.

1. In scripts/data/sources add a BLS average price reader for the two food codes. Preserve flags and
   the monthly inputs. A full-year price requires all twelve. Keep price levels outside History.cpi.
2. In src/lib/domain/types.ts and convert.ts use [R-150](../R-150-comparable-measures/REPORT.md).
   Labels “In rice · uncooked long-grain white” and “In bread · white pan bread”, both US city average
   per pound. Show the quantity and the two prices. Require explicit selection. No change to wheat,
   barley, automatic fallback order or the Japanese CPI.
3. Test $10 in 1980 → 2024 at $20.22 and $38.73 respectively (within one cent, C if admitted).
   Check rejection of rice 2020, bread 2025, changing loaf weight without an adjustment, and koku to
   pounds without evidence. A synthetic 2 lb loaf at $4 and 1 lb loaf at $3 must reprice $4 to $6.
4. Recheck product definition changes before release. Review the Osaka observations under R-143
   and keep the London dates out of annual averages. Record the approved methods in spec F9 and the
   data pass in m0-data-sources.md. Scope and examples are reviewed here, no production changes.

Use [exact means](data/ratios.csv) and [executable rejection tests](data/quantity.py).
[Replication](REPORT.md#exact-factors-and-replication) checks both ends. The
[Osaka review](../R-143-agricultural-accounts/REPORT.md) narrows the local comparison
to 1818–1867. Review question — how far should an average-price comparison reach?
Default to labelled averages within one product and market, without a quality adjustment.

## US matched-month comparison, 2026-12-23

[Alternative extract](data/matched-months.csv) from the [BLS monthly
series](REPORT.md#us-retail-pilot), public domain. **Derived** use January
through September plus November and December on both sides. Sum the eleven
prices in thousandths of a dollar and divide by 11,000. In 2025 the sums
are 11,563 for rice, 20,565 for bread and 2,037 for electricity. Units
are USD per lb for food and USD per kWh for electricity after division.

The comparison gives 42 rice years, 46 bread years and 45 electricity
years within 1980–2025. Rice lacks other months in 2000–2002 and 2020.
Electricity lacks another month in 1985. Reject any incomplete eleven-month
set. Keep October excluded even in a comparison year with October data.
No estimate of the missing month, no mixing with full years and no changes
to the default reference series. Tier C. Offer only as an explicit matched
period option. [Checks and reconstruction](../R-150-comparable-measures/data/extension-check.py).

[Szeged bread, 1946-07-26](../R-141-tax-pengo/HANDOFF.md#newspaper-cover-prices-around-the-reform) supplies one regulated kg price and a separate baking fee. Leave the annual reference unchanged.

[Southern Korean seasons](../R-150-comparable-measures/GAPS.md#southern-korea-seasonal-rice)
support two additional local comparisons. Keep the polished annual
summary and the seasonal mixed-grade rows separately selectable.

## Complete US quarters

[Quarterly series](data/quarters.csv) and [checks](data/quarters.py)
from the same [BLS monthly observations](REPORT.md#us-retail-pilot).
**Derived** sum the three monthly prices in thousandths of a dollar
and divide by 3,000. Allow only complete matching calendar quarters.
No seasonal or inflation adjustment. Tier C for the comparison.

* Rice has 173 quarters from 1980 Q1 to 2025 Q3. This restores 2000
  Q1, 2002 Q3 and Q4, and 2020 Q1, Q3 and Q4 as local comparisons.
  There are no 2001 observations. **Derived** a 2000 Q1 rice budget
  of $10 becomes $10 × 3,076 / 1,472 ≈ $20.90 in 2025 Q1.
* Bread has 183 quarters, 1980 Q1 through 2025 Q3.
* Electricity has 186 quarters, 1979 Q1 through 2025 Q3 except
  1985 Q3. Do not use the two 1978 months as a quarter.

The four quarterly sums reproduce each of the 131 annual sums.
Q4 2025 remains unavailable for all three. Do not use a partial year
to stand in for the annual reference.
