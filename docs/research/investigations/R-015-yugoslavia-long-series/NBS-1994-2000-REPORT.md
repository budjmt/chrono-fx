# R-015 · Yugoslav official, market and transactional rates, 1994–2000

The [acquisition note](NBS-1994-2000-ACQUISITION.md) records the original
official workbook and three PDFs. On 2026-12-09 I extracted all seven dated grids
by matching each printed numeric token to its column position and inspected all seven
page images, including exceptions and year-end values. I kept unmapped earlier
dinars out of the YUM aggregate. The [annual diagnostics](data/nbs-1994-2000-annual-diagnostics.csv)
and [extraction script](data/compare-nbs-market.py) preserve the method. The full daily
cell audit is in the ignored `.cache/research/R-015/` pending redistribution review.

## Coverage and semantics

- The grids provide 2,529 eligible YUM observations from 1994-01-24 through
  2000-12-31 and 23 earlier January 1994 cells for R-027. The five 1995 blanks
  (January 1–3, November 29–30) are excluded. Five filled invalid-date slots
  are excluded (June, September and November 31 in 1994, and June and September 31
  in 2000). PDF printed p. 11, April 8, 1999 shows `11.5.`. It is normalised
  to 11.50 as a trailing punctuation error. [Market PDFs and locators](NBS-1994-2000-ACQUISITION.md)
- NBY's 1999 Annual Report, printed p. 79 / PDF p. 81, identifies the comparable
  YUM/DEM series as the “unofficial rate of exchange in transactions among Yugoslav
  nationals”. Its 1999 endpoint 21.0 matches the daily grid. Its 1998 endpoint
  8.15 differs from the grid's 8.30 on 31 December (printed p. 10 / PDF p. 3).
  [Annual report](https://www.nbs.rs/export/sites/NBS_site/documents-eng/publikacije/godisnji-izvestaj/annual_report_1999.pdf#page=81) · [1998 grid](https://www.nbs.rs/export/sites/NBS_site/documents/statistika/kursevi/trzis_kurs_96_98.pdf#page=3)
- NBY's 2000 Annual Report, pp. 8 and 24, also uses dinars per DEM for the market
  rate. It gives 35.5 for the September endpoint, against 37.50 in the grid.
  The report's year-end 30.5 matches the grid. NBY describes a 20 YUM/DEM rate
  including a sales incentive from late May, an October 13 decision yielding
  30 YUM/DEM, and formal devaluation proclaimed December 5. The IMF describes
  October 14 as the effective depreciation and December 5 as unification. The
  workbook still gives 6 YUM/DEM on December 5 and first lists 30 on December 6.
  The reported 1998 April 1 formal change similarly appears in dated lists on
  April 2. Quote the applicable date with its source and distinguish the exchange
  list fixing, the transaction regime and the announcement. [Annual report](https://www.nbs.rs/export/sites/NBS_site/documents-eng/publikacije/godisnji-izvestaj/annual_report_2000.pdf#page=24) · [IMF Country Report 01/07](https://www.imf.org/external/pubs/ft/scr/2001/cr0107.pdf)
- The report's end-period numbers and chart establish DEM as a credible hub for
  the grids, and the mismatches limit the claim of exact correspondence. Quote
  side, geographic collection method and calendar carry-forwards in the market
  data remain unverified. The NBS website disclaimer does not identify a reusable
  data licence for these files. Keep the derived annual comparisons as research
  and obtain dataset-specific conditions before shipping. [NBS disclaimer](https://www.nbs.rs/en/copyright/index.html)

## Quantitative impact

For each date with a market cell, I use the latest effective official workbook
row. The **derived** market USD cross is
`market YUM/DEM × official YUM/USD ÷ official YUM/DEM`, averaged across eligible
dates. The resulting amount is an annual indicative cross based on the published
calendar cells. It does not establish trade volume, a side-neutral retail price,
or how the market was sampled on successive days. The annual diagnostics show all
seven market estimates and corresponding matched official rates.

In 1999, the shipped 11.0105 YUM/USD (C) gives USD 9.08 for 100 YUM, while the
indicative market cross of 23.8418 gives USD 4.19 (−53.82%). For 2000, the shipped
16.3157 YUM/USD (D) gives USD 6.13, against USD 1.79 at the indicative 55.7985
(−70.76%). Full-year comparisons in 1994 use only the new-dinar period after
January 23 and those in 1995 omit the five blank dates. The 2000 figure masks
large intra-year changes. The proposed production change here is a more precise
scope note. It adds zero annual periods and preserves the official values.

## Review handoff

- In the Yugoslav rate note for the 2000 YUM observation, say “Formal exchange
  list rate averaged over the year. The effective transaction rate reached
  30 dinars per Deutsche Mark in October, before the December official unification.”
  Preserve the named official estimate and D tier. Attach the NBY pp. 8, 24 and
  contemporaneous IMF regime distinction where the existing provenance model allows.
- Retain the 1994–99 official benchmarks and share the annual diagnostics with the
  rate-method decision work. A future market series should be a separately labelled
  option, pending rights, the 1998/2000 discrepancy, a verified sampling definition
  and an explicit calendar schedule. No numeric replacement is proposed.
- Give R-027 the pre-reform January cells and the reform seam, with the dated source
  citation. No age of validity or redenomination ratio is inferred from a day grid.
