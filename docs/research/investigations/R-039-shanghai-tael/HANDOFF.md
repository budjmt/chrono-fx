# R-039 · Shanghai tael handoff

**Decision requested:** Retain the 1857 `X-CNT` FX rate, 0.605155 taels per USD at tier C,
and preserve the 1843–56 annual gap. Review a note on the first year using
[verified series provenance](REPORT.md). Add zero FX observations. The separately described
metrology comparisons are conditional and support further checking.

For the 1857 `CLIO_POUND` mapping in
[`scripts/data/curation.ts`](../../../../scripts/data/curation.ts), a dedicated 1857 entry
with the remaining run starting in 1858 would scope the note without changing numerical
inputs. Suggested suffix to the existing sterling-cross note:

> Shanghai adopted commercial tael accounts during the transition from Spanish-dollar reckoning in 1856–57. The underlying sterling bill terms and averaging are uncertain.

Cite the Clio sterling workbook v3, China row `geacron/274`, 1857 cell MZ, 2.952
and Shanghai gazetteer chapter 16 §1, PDF p. 127, “咸丰七年起货币收付一律采用规元为记账单位”.
Validate the first two shipped amounts and the pre-1857 gap. Check that a note split
leaves the existing rates and currency routing intact. R-043 can reuse the unit distinction.

The remaining question is narrowly defined. Locate paper 287, p. 79, and the primary bill
quotations behind the Clio and Figshare series. Explain why the replication switches units
in May 1853, accounting for the gazetteer's 1857 date, and document comparability and reuse.
Leavens pp. 92–94 have been image checked. Verify the upstream monetary description,
earliest applicable date and reuse before proposing a dated metal anchor. Current evidence supports no additional annual point.
