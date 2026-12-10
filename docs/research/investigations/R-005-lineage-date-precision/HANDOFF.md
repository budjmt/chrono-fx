# R-005 handoff

2026-12-07. Codex. Local checkout at `844ba8c`, history `history-eadc6b0213b9`.

The [report](REPORT.md) and [CSV](data/lineage-dates.csv) cover all 12 named links. The proposed edits
affect date precision, published evidence and notes. The ratios remain the existing old units per new
unit. Stage each approved entry in `scripts/data/lineage.ts`, using the exact pair, date, proposed tier,
citation, locator and URL in the CSV. Register any new lineage source in the pipeline and in user-facing
source context as needed. Keep the existing ratios and validity ranges unless separately reviewed.

## Proposed edits

| Existing link | Action                                                                                                                                   | Proposed note                                                                                                                                        |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| AON → AOR     | Keep 1995-07-01, use Lei 4/95 and tier A.                                                                                                | The adjusted kwanza became the accounting unit when the law was published. Old notes circulated during the exchange period.                          |
| ALK → ALL     | Use 1965-08-16 and Bank of Albania history, tier B.                                                                                      | Exchange and accounting in the new lek began on 16 August.                                                                                           |
| GQE → XAF     | Keep 1985-01-02, cite the BEAC changeover communiqué and use tier A.                                                                     | The replacement and demonetisation took effect on 2 January. Later BEAC records date membership to 1 January.                                        |
| BRB → BRC     | Keep 1986-02-28, cite Decreto-Lei 2.283, arts. 1 and 44, and use tier A.                                                                 | The new monetary standard took effect on publication of the decree-law.                                                                              |
| X-SRP → X-RNP | Use 1956-04 and IMF Country Report 20/82, tier B.                                                                                        | The replacement is attested in April. The date on early notes does not settle the exact changeover day.                                              |
| X-GHD → GHC   | Proposed historical date 1967-02, with Bank of Ghana and IMF references, tier B. Review the engine's February placement before applying. | The Bank of Ghana dates introduction to 17 February. The IMF par value took effect on 23 February, also reported elsewhere as the introduction date. |
| GHC → GHS     | Use 2007-07-03 for cash changeover, citing Bank of Ghana Annual Report p. 33, tier B.                                                    | The Bank's detailed account dates the new cash issue to 3 July. The summary gives 1 July, and old cash remained in use during the transition.        |
| X-DZF → DZD   | Use 1964-04-10, cite Law 64-111, arts. 1 and 3, and use tier A.                                                                          | The law instituted the dinar and converted prior obligations. Ordinary note exchange began on 11 April.                                              |
| MLF → XOF     | Keep 1984-06-01, cite the BCEAO notice and use tier A.                                                                                   | The Malian franc was demonetised on 1 June. Conversion at banks remained available during the exchange window.                                       |
| X-BSP → BSD   | Keep 1966-05-25 and tier B, citing Bundesbank metadata with the issuer's corroboration.                                                  | Seven shillings, or 0.35 Bahamian pounds, per dollar.                                                                                                |
| ZRZ → ZRN     | Keep 1993-10-22 and tier B, citing Banque du Zaïre's contemporaneous report.                                                             | The national reform took effect on 22 October. Adoption was uneven by region.                                                                        |
| MTP → MTL     | Keep 1972, use the official history and maintain tier B.                                                                                 | Decimal coinage was introduced in 1972 while the monetary unit was retained. Its English statutory name changed to Maltese lira in 1983.             |

## Acceptance and impact

- Each named link has a built-data baseline and a date, source and tier recommendation. The CSV carries
  original excerpts, locators and reuse status. The report documents contradictory evidence and access gaps.
- No new FX or CPI observation. The [in-memory replay](data/compare-dates.mts) found equal annual
  fixed-ratio samples on all 12 links and 466 matching results or unavailable outcomes out of 468 comparisons.
- After reducing the 1967 cedi date to a month, two illustrative February USD results changed
  by about 0.00043% and one skipped a B-rated lineage step. This is a calendar assumption, so do
  not use the new apparent A tier as a claim of improved data. Verify whether to preserve the
  March comparison bucket until the official domestic date is available. Albania's 16 August
  date also shifts its month placement by one month under the same rule.

## Checks for integration

- Pin 100 ALK → ALL in 1965 and 100 X-DZF → DZD in 1964. Expected fixed-ratio amounts are 10 and
  100 respectively before and after. Test the source and expected new link tiers, B and A.
- Exercise February and March 1967, August and September 1965, and July 2007 where a monthly
  input is supported. Compare routes, notes and tiers to the baseline, in addition to amounts.
  The Ghana uncertainty should be visible even if a date-specific market route uses a higher tier.
- Run normal source and data checks when integrating. The investigation did not regenerate
  committed data. Publisher permissions and scans that remained inaccessible are logged under
  [Access limits](REPORT.md#access-limits-and-follow-ups).

## Follow-up for review

- **Download (manual step):** Ghana Government Gazette 1967, issue 13 and issues 14–16, and
  the March 2007 redenomination notice. The [Gazette catalog](https://ghalii.org/gazettes/1967)
  lists the 1967 issues. Save any relevant notice under `.cache/research/R-005/` with its
  issue date and number. The contents of these issues remain unverified.
- Check BRC → BRN's 1989-01-15 date separately. The Banco Central do Brasil chronology dates
  operational conversion to 1989-01-16. Do not broaden the R-005 integration to that link
  without reading the operative instrument.
