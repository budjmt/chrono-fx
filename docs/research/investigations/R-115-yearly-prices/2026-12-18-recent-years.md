# R-115 · Yearly prices: three recent faults, and the screen so far (2026-12-18, Claude Code)

Follows [R-109](../R-109-part-year-prices/REPORT.md). Baseline `f4b18402`. The three corrections below were made the same day, by the user's decision; "App" means the app before them. **Derived** marks my own arithmetic.
"The app" has the World Bank's yearly index, which is the IMF's. WEO is the IMF's World Economic Outlook, October 2026.

## Three faults found

| Economy   | Year | App    | Official | Effect on the app                                                  |
| --------- | ---- | ------ | -------- | ------------------------------------------------------------------ |
| Sri Lanka | 2024 | −0.4%  | 1.6%     | Amounts of 2023 and before are 6.8% too low in 2025 rupees         |
| Sri Lanka | 2025 | −4.8%  | 0.2%     | (the two years together)                                           |
| Malawi    | 2018 | 12.4%  | 9.2%     | Amounts of 2017 and before are 2.9% too high in later kwacha       |
| Ghana     | 2018 | 7.8%   | 9.8%     | Amounts of 2017 and before are 1.8% too low in later cedis         |

The effects are **derived** from the rates. All three years are rated A in the app.

### Sri Lanka: two indices joined without rescaling

The IMF's months follow the national index (NCPI) to August 2024 and the Colombo index (CCPI) from September 2024. The level falls 6.5%
at the change. The evidence:

- The IMF's months are 308.8 (August) and 288.8 (September). The statistics office's NCPI, 2021 = 100, went from 204.1 to 203.1: "A decrease
  of 1.0 index points or 0.48 percentage compared to August 2024 for which the index was 204.1" (reported by Ada Derana,
  <https://www.adaderana.lk/news/102832/sri-lankas-inflation-drops-to-02-in-september>, read 2026-12-18).
- 288.8 ÷ 308.8 × 204.1 = 190.9 (**derived**). The CCPI for September 2024 was 190.9, by a search extract of the central bank's release of
  30 October 2024.
- The IMF's months rise 2.1% in the year to December 2025. The NCPI rose 2.9%.

The official averages are from the Central Bank of Sri Lanka, _Annual Economic Review 2025_, p. 2: "the annual average NCPI-based headline inflation in
2025 decelerated to 0.2% from 1.6% in 2024"
(<https://www.cbsl.gov.lk/sites/default/files/cbslweb_documents/publications/aer/2025/en/Full_Text.pdf>). Read from a copy in the user's cache, because the
bank's site refuses automated requests (403, not retried).

A second choice was not taken. The World Bank's _Macro Poverty Outlook for Sri Lanka_ (October 2026), p. 2, "Inflation (consumer price index)", has 1.2 and
−0.5 for 2024 and 2025 (<https://documents.worldbank.org/curated/en/099549510162682926/pdf/Bulk-0c2f7c5a-e50c-4519-b7f8-73dcd75a9af8.pdf>). The WEO
has the same. These match the Colombo index, not the national one the app follows before 2024.

### Malawi 2018

World Bank, _Malawi Economic Monitor_ (July 2020), table 5, p. 37: "Consumer prices (annual average) 21.7 11.5 9.2 9.3" for 2016–19
(<https://documents.worldbank.org/curated/en/835161595529532367/pdf/Malawi-Economic-Monitor-From-Crisis-Response-to-a-Strong-Recovery.pdf>). The
WEO has 9.2. The app agrees for the other three years. The cause is not known. The statistics office's yearbooks answered 502.

### Ghana 2018

World Bank, _Fourth Ghana Economic Update_ (June 2019), PDF page 20: "On annual basis, Ghana’s average inflation rate in 2018 was 9.8 percent, which is lower
than the level in 2017 (12.4 percent)" (<https://documents.worldbank.org/curated/en/395721560318628665/pdf/Fourth-Ghana-Economic-Update-Enhancing-Financial-Inclusion-Africa-Region.pdf>).
The WEO has 9.8. Ghana changed its base to 2018 = 100, so a bad join there is likely (an inference).

## The change (done)

Three entries in `CPI_RATES` (`scripts/data/sources/stale-cpi.ts`), tier B, because each rate comes from a report and not the office's own table:
LK 2024–25 (1.6, 0.2), MW 2018 (9.2) and GH 2018 (9.8). A golden test for each.

## The screen

- **Recent years.** Every economy's yearly growth for 2015–2025 was set against the WEO, and the IMF's months since 2005 were searched for falls of over
  4% in one month between calm months. Only Sri Lanka's is a new change of base. Guinea 2023–24, St Lucia and Rwanda 2022–23 differ from the WEO too.
  Not settled.
- **São Tomé 2025** (11.0% against the WEO's 0.9%): the months rise smoothly, so the WEO looks like the odd one.
- **The World Bank's inflation database** (Ha, Kose and Ohnsorge, April 2025 version) is **not a second source**. It mostly repeats the WEO. It also has
  errors of its own (Nigeria, Ecuador, Zimbabwe in the 1970s to 2000s). It has the same Libya 1978–79 as the app.

## The World Bank file, refreshed

The file of 2026-12-16 against the cached one:

- **Lost:** Nepal 2017–2025 and Libya 2025.
- **Gained:** Venezuela 2017–2025 and Equatorial Guinea 2025.
- **Revised:** Brunei 2015–18, Equatorial Guinea 2018–24, Luxembourg 1995.

**Tried in a scratch copy, and not recommended.** The cached file of 2026-11-11 stays.

- Venezuela's new figures are the ones the app already has, to 0.3 points a year; only their ratings could change.
- Luxembourg's growth for 1995 would go from 1.87% to −0.11%. Nothing read explains that.
- Equatorial Guinea's revised 2021–23 move away from the WEO, and the build check stops on them.
- Nepal would lose its A-rated prices for 2017–2025. The WEO's fiscal years could stand in, at C.

Try again when the World Bank restores Nepal. Delete `.cache/sources/wb-FP.CPI.TOTL.json` only then: the build downloads a missing file afresh.

## The build check and the fiscal years (done, 2026-12-18)

- **Check:** `data:history` now fails when a World Bank year the app uses looks wrong and has no accepted reason. The rules are in `scripts/data/price-check.ts`
  (R-109's a to e, and f: from 2015, over 1.5% from the WEO). The accepted years, each with its reason, are in
  `scripts/data/price-years-accepted.ts`; those marked "Unsettled" are this task's remaining list. Rule b skips years where the WEO agrees with the World Bank.
- **Fiscal years:** the loader reads "FY2025/26" by the dataset's own note and stops at 2025. It adds Bangladesh 1980–85 and Afghanistan 2002–03
  and 2025, all C. Nothing else changes.
- **Limit:** the check compares IMF files with each other. It can't see a fault that they share, such as South Africa 2004–2008 or Libya 1978–79.

## Still open

- **From 2015** (the "Unsettled" years in `scripts/data/price-years-accepted.ts`): Guinea 2015 and 2023–24, Guinea-Bissau 2017, St Lucia 2020, Mali 2018, Mozambique 2019–20, Rwanda
  2017–24, Uganda 2015 and Zimbabwe 2022.
- **Before 2015:** the older "Unsettled" years, Libya 1978–79, which the check can't see, and the rest of the 82 rows (gaps of 4 to 10%).
