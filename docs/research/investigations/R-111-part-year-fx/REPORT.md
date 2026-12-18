# R-111: Part-year averages in the BIS and IMF exchange rates (report and handoff, 2026-12-17)

For ChronoFX, task [R-111](../../BACKLOG.md#r-111). Researched by Claude Code (Opus 5.5). Baseline: `81c95bea`. The BIS and IMF
files are the build's cached downloads of 2026-12-03. **Integrated 2026-12-18**, all three proposals, as the user decided; the report describes the data before that. **Derived** marks arithmetic of mine.

## Answer

Ten currency-years in the app average only part of a year, and are out by 2% or more. The worst is the old Vietnamese dong in
1985: 186 to the dollar, where the official rate was about 12, because the average mixes in months of the new dong.

| Currency                       | Year | App (tier) | Months behind it       | Right  | App ÷ right | Proposed tier |
| ------------------------------ | ---- | ---------- | ---------------------- | ------ | ----------- | ------------- |
| `VNN`, old dong                | 1985 | 186.04 (B) | Aug–Dec, both dongs    | 12.06  | 15.4        | C             |
| `UAK`, karbovanets             | 1992 | 631 (D)    | Dec                    | 241.1  | 2.62        | D             |
| `MNT`, tögrög                  | 1990 | 5.594 (A)  | Jul–Dec                | 4.31   | 1.30        | C             |
| `RUR` and `SUR`, rouble        | 1992 | 284.27 (D) | Jun–Dec                | 222.1  | 1.28        | D             |
| `VND`, new dong                | 1985 | 18.604 (A) | Aug–Dec, both dongs    | 15     | 1.24        | C             |
| `IQD`, dinar                   | 2003 | 2,133.8 (A) | all but Jul–Sep       | 1,936  | 1.10        | B             |
| `MDL`, leu                     | 1994 | 4.161 (D)  | May–Dec                | 3.9633 | 1.05        | D             |
| `STD`, dobra                   | 1991 | 193.76 (A) | all but Nov            | 201.82 | 0.96        | B             |
| `TWD`, New Taiwan dollar       | 1983 | 39.285 (A) | Oct–Dec                | 40.06  | 0.98        | B             |

Exact values: [data/proposed-values.csv](data/proposed-values.csv).

## Method

1. [data/screen.mjs](data/screen.mjs) counts the BIS and IMF months behind every yearly rate the app takes from the World Bank,
   BIS, IMF, UN or Penn World Table, and compares the app's year with their mean. 129 cases (one per currency-year and monthly
   file) have 1 to 11 months ([data/screen.csv](data/screen.csv)).
2. [data/compare-un.mts](data/compare-un.mts) compares 7,650 yearly rates from the World Bank, BIS and IMF with the UN's "IMF
   based exchange rate", 1970–2024 ([data/compare-un.csv](data/compare-un.csv)). Most of the 922 differences are a constant change
   of unit.
3. The rest were read one by one.

## Sources found

| Source | Locator and quote | Terms | Checked |
| ------ | ----------------- | ----- | ------- |
| IMF, _Exchange Arrangements and Exchange Restrictions 1986_ (`.cache/books/areaer1986.pdf`) | PDF p. 553: "The official exchange rate of the new dong in terms of the U.S. dollar was defined as D 15 = US$1, as against a rate of D 12.06 = US$1 for the old dong." PDF p. 552: "On December 31, 1985 the official exchange rate of the new dong … was D 15 = US$1" | as the app's other citations of this series | text |
| Central Bank of Iraq, _Annual Bulletin 2003_, <https://cbi.iq/static/uploads/up/file-176942374693166.pdf> | Table 18, PDF p. 35, "Average exchange rate of Iraqi dinar per US$ (market rate)": "Av.of 2003 1936". Its twelve months average 1,935.75 (derived) | none stated | page image |
| UN, National Accounts Main Aggregates, exchange rates | "IMF based exchange rate", by country and year | ships now (`un-ama`) | the cached workbook |
| Penn World Table 11.0, `xr`, <https://fred.stlouisfed.org/data/XRNCUSTWA618NRUG> | 1982 39.12, 1983 40.06, 1984 39.62 | ships now (`pwt-xr`) | read by a fetching agent |
| IMF, the same, 1992 | PDF p. 331: "In July 1990, a "base rate" was established at Tug 5.63 per US$1" | as above | text |

## Notes on the cases

- **Vietnam 1985.** The BIS and IMF have August at 1.2743 new dong (12.743 old) and September to December at 22.937. The IMF's own
  report has 15 from 15 September to the year's end. The rates before September 1985 weren't found; 1984's is 10.28. So 12.06 is
  the rate at the change, not an average.
- **Iraq 2003.** The IMF's months agree with the Bank's for January, February and June, and differ in others (April 3,500 against
  2,354; May 1,443 against 1,211). The same table's quarters average 1,929 for 2001 and 1,957 for 2002 (derived), exactly the Penn
  World Table figures the app rates C because their derivation was unknown. They are the Bank's market rate, so they could be B.
- **Mongolia 1990.** The base rate began in July 1990. The UN's 4.31 is close to the mean of half a year at 3.00, 1989's rate, and
  half at the July–December mean, 5.59 (4.30, derived).
- **Ukraine, Russia and Moldova** rest on the UN alone, which uses the IMF's yearly figures. They stay D.

## Harmless or left alone

- **A currency's own first months:** `KZT` and `KGS` 1993, `UZS` 1994, `EEK` 1992, `GEL` 1995, `SSP` 2011, `ZWL` 2019.
- **Few months missing, and little movement:** `CDF` 2024, `MWK` 2024, `VND` 2025, `KWD` 1991, `MRO` 2004, `GEK` 1995.
- **Tajikistan 2000:** the UN and World Bank have 2.076, from a May of 4.658 among months of 1.5 to 2.2. The app's 1.84 is better.

## Gaps and leads

- **Vietnam 1986:** the app has 22.94 (D), but the IMF's 1987 report (PDF p. 538) has 15 for trade all year. Not a part-year fault.
  **Settled 2026-12-18, no change:** the rate for remittances and tourism was 15, then 80 from 1 November, which averages 25.9 by days (derived).
- **Bulgaria 1990:** 2.19, rated A. The only month is December, and it equals the year. The IMF's 1991 report (PDF p. 78) has a basic
  rate of 2.97, a cash rate of 7.17 and an auction at 10.03 that spring. So A looks too high.
  **Settled 2026-12-18:** 2.19 is kept as the official rate, at C, by the user's decision. Auctions gave 10.03 in May and 7.13 in June, and the
  cash rate was 7.06 to 9.70, too few for a yearly average.
- **Not screened:** rates with no month in either file, and rates from other sources. Before 1970 there is no UN check.

## Proposed changes, for the user's decision

1. Replace the ten values above, in `scripts/data/curation.ts` (`FX_PEGS` or `FX_EXCLUDE`), `sources/un-ama.ts` (`UN_FILLS`) and
   `sources/pwt.ts` (`TAIWAN_XR`). Not run through the build.
2. Ship the Central Bank of Iraq's 1,936 with the source named. Its bulletin states no terms.
3. Raise `IQD` 2001 and 2002 from C to B, citing the same table.
