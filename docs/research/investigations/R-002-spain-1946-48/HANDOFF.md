# R-002 handoff · Spain 1946–48

Review the tier-only recommendation in the [verified report](REPORT.md). The supplied [Deep Research report](2026-12-07-R-002-spain-exchange-rates.md) remains in its original location. The research handoff is partial. The immediate 1946–48 tier decision is ready for review and the 1949 trade-rate methodology remains open.

## Proposed entries

In `scripts/data/curation.ts`, add an `EXCHANGE_CONTROLS` entry with `ids: ['ESP'], from: 1946, to: 1948`. Use a citation for Banco de España _Estudios de Historia Económica_ 66 (2014), p. 66 and appendix A.4 p. 115, with the quote “dio lugar a la aparición de un mercado negro o paralelo” and the PDF URL ending `#page=68`. If using the checked `book()` helper, register the publisher PDF in `scripts/data/cite.ts` and confirm the printed page mapping before running the checker. The existing rule can apply the quoted period to the Fed series and retain existing notes. The numerical premium check alone excludes Fed data by design.

Keep the Fed source and 10.95 for all three years. Add to the specific Fed source notes in `scripts/data/sources/fed-bms.ts`: “Matches the official IEME dollar buying rate. Authorised ordinary imports had a separate selling rate.” For 1948 add “Commodity-specific rates began in December.” Cite the dated gazettes and retain the Fed’s sampling notes. Review the [source ledger](data/spain-rate-regimes.csv) for dates and page references.

The 1949 ESP change is a note proposal for the ESP fill in `scripts/data/sources/reinhart-fx.ts`: “The workbook labels this official. Spain used several rates, with separate schedules by transaction.” Keep 30.385 C while its original quote is traced. A sustained move to 14.97 would require an explicit merchandise-rate choice, rights clearance and a compatible treatment of the surrounding years. The identified original figure is Serrano Sanz and Asensio Castillo (1997), table 1 p. 558.

## Review checks

- Reproduce the annual effects with [the comparison](data/compare-tiers.mts). Review the 36 sampled automatic path changes against the intended “most supported” behaviour.
- If approved for integration, rebuild history, summary and details, validate citations and data, and run the golden conversion suite. Verify the three new tier C observations and date-specific notes, with 1949–50 values retained. Add a regression assertion for ESP 1946–48 where the existing golden suite has no direct example.
- Track the unavailable Bank of Spain workbook and the exact source of the 1949 monthly quote as follow-ups. The cited workbook itself and the table behind 14.97 were read. Evidence of actual paid rates for all 1946–48 transactions remains incomplete.
