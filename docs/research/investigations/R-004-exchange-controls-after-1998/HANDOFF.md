# R-004 · Partial review handoff

[Verification and citations](REPORT.md) · [Eleven annual dispositions](data/official-rate-check.csv) ·
[Original Nigeria and Argentina report](2026-12-08-R-004-nigeria-argentina.md)

- **Proposed entries in `scripts/data/curation.ts`, `EXCHANGE_CONTROLS`.** Add NGN
  intervals `2016–2016` (N17), `2017–2019` (N19C and IMF corroboration), `2020–2020`
  (N21), `2021–2021` (N22), `2022–2022` (N23) and `2023–2023` (NW23 and NC23).
  Add ARS `2019–2019` (A19), `2020–2020` (A20) and `2021–2021` (A22). Each source key
  has its exact quote or table locator in the report. For the 2017–19 CBN entry, use short
  table evidence with the IMF discussion, and prefer an authenticated final edition if obtained.
- **Timing in notes.** For NGN 2023 say “Annual official average spans the 14 June market reform
  and includes the earlier constrained exchange regime.” For ARS 2019 say “Annual official
  average includes months after foreign-exchange controls began in September.” Review whether the
  existing generic note can retain this timing or needs a bounded note for those entries.
  Keep the changes limited to the verified annual intervals. The existing ARS 2022 grade and
  the additional 2023 high-inflation downgrade are outside this change.
- **Verify integration.** Compare all eleven official values byte for byte against the shipped
  baseline. Check their resulting C grade and evidence in the FX steps. Check neighbouring
  NGN 2015/2024 and ARS 2018/2022, the annual note around each partial year and same-day rate
  handling. Do not infer yearly informal-market bands from a single dated observation.

Remaining countries can proceed independently. [South Sudan and Ethiopia prompt](DEEP-RESEARCH-PROMPT-SOUTH-SUDAN-ETHIOPIA.md)

## Integration status (Claude Code, 2026-12-09)

Integrated with the South Sudan and Ethiopia packet, quotes re-read from the PDFs. Departures from this handoff:

- **ARS 2019 not downgraded.** Controls began on 1 September 2019, eight months of the year were a free float, and
  no source gives a 2019 premium. Reopen with a dated premium for September–December if one is found.
- **NGN entries grouped by citing report**: 2016–17 (CR 17/80), 2018–19 (CR 19/92), then one per year. The CBN 2019
  draft table is not cited; the IMF text covers the years.
- **No per-entry timing note.** `exchangeControl()` gives every entry the same note; NGN 2023's June reform and
  ARS's September 2019 start are recorded in the code comments and the research notes instead.

Rejected findings: none.
