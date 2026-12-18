# R-001 · The app's prices against the national offices' own figures (2026-12-18, Claude Code)

Follows the [OECD screen](2026-12-11-oecd-screen.md), which compared the World Bank with the OECD. This compares the app's
yearly CPI growth (the World Bank's from 1960) with each office's own series, for nine economies, and settles India. Baseline:
`c238de0a`. The South African correction below was made the same day, by the user's decision; "App" means the app before it.

**Derived** throughout: growth is `100 × (I[y] / I[y−1] − 1)`, on the mean of a full year's months or quarters. A gap counts only
beyond what rounding in the office's printed index allows. Script: [data/compare-offices.py](data/compare-offices.py); output:
[data/national-offices-2026-12-18.csv](data/national-offices-2026-12-18.csv).

| Economy | Office's series | Years | Gaps over 0.5 points |
| ------- | --------------- | ----- | -------------------- |
| Australia | ABS, `CPI` 2.0.0, all groups, quarterly | 1961–2025 | none |
| Brazil | IBGE, IPCA, table 1737 | 1982–2025 | none |
| France | INSEE, series 001759970, all households | 1991–2025 | none |
| Germany | Destatis, as the Bundesbank republishes it | 1992–2025 | none; 2020 is 0.39 low |
| Japan | Statistics Bureau, all items, 2020 base | 1971–2025 | none |
| Netherlands | CBS, 70936ned, yearly change | 1963–2025 | 1963, 1965 (−1.29), 1970, 1991; never two in a row |
| **South Africa** | Stats SA, P0141 history, table B2 | 1961–2025 | **2004–2008, all five years** |
| Spain | INE, table 24077 | 2003–2025 | none |
| Sweden | SCB, KPI2020M, shadow index | 1981–2025 | none |

## South Africa, 2004–2008: the app was wrong

| Year | Stats SA, official average | App | Gap |
| ---- | -------------------------- | --- | --- |
| 2003 | 5.8 | 5.68 | −0.1 |
| 2004 | 1.4 | −0.69 | −2.1 |
| 2005 | 3.4 | 2.06 | −1.3 |
| 2006 | 4.7 | 3.24 | −1.5 |
| 2007 | 7.1 | 6.18 | −0.9 |
| 2008 | 11.5 | 9.91 | −1.6 |
| 2009 | 7.1 | 7.24 | +0.1 |

- Source: Statistics South Africa, _CPI History_ (P0141), table B2, "CPI headline year-on-year rates", p. 3, the "Average" column:
  "Rates shown in Table B2 show the official inflation rates as published in the monthly CPI release."
  <https://www.statssa.gov.za/publications/P0141/CPIHistory.pdf>, read 2026-12-18. Its index (table B1) agrees: 33.7 in
  2003, 44.1 in 2008.
- Over the five years the app's prices rise 6.8% less than the official ones (**derived**). Over 1961–2000 the two differ by 0.6%,
  over 2001–2003 by 0.2%.
- The OECD has the World Bank's figures to four decimals, so the earlier screen could not see this. The **cause is
  not known**. Stats SA changed its coverage in January 2009 ("Primary urban areas up to and including December 2008. All urban
  areas from January 2009"), so a back-calculated series is possible, but nothing read says so.
- Terms: Stats SA allows use with acknowledgement, and its publications forbid sale of the data without permission (seen in search
  extracts of _Stats in Brief_ and the Annual Report 2024/25, not on a terms page). Five quoted rates are proposed, not its series.

**Done (the user's decision, 2026-12-18):** chain 2004–2008 on the official averages from the app's 2003, keeping the World Bank's growth before and after, A. Every
conversion across those years in rand rises by 7.3%. A golden test pins 2003–2009.

## India: explained, no change

The OECD carries the Labour Bureau's index for industrial workers, the World Bank and IMF the National Statistics Office's
all-India index (combined). Growth over April–March years, against the two columns of the Reserve Bank of India's _Handbook_
table (<https://www.rbi.org.in/scripts/PublicationsView.aspx?id=23859>):

| Year | RBI, industrial workers | OECD | RBI, combined | IMF |
| ---- | ----------------------- | ---- | ------------- | --- |
| 2017–18 | 2.9 | 3.1 | 3.6 | 3.6 |
| 2018–19 | 5.6 | 5.4 | 3.4 | 3.4 |
| 2019–20 | 7.7 | 7.5 | 4.8 | 4.8 |
| 2020–21 | 5.2 | 5.0 | 6.2 | 6.2 |

The combined index is the official headline measure and the app follows it. This is shown by the match, not by either body's
documentation.

## Smaller departures: noted, no change proposed

- **Germany 2020:** 0.14% against the office's 0.54%. The World Bank and OECD appear to join the 2015-based index to the
  2020-based one in 2020 (an inference). It lowers every later level by 0.4%.
- **Netherlands:** CBS's yearly changes put prices 4.5% higher over 1963–2025 than the app, mostly from five single years.
  CBS publishes more than one series; which the World Bank carries isn't known.
- **Australia before 1971:** gaps up to 0.4, about what one-decimal index numbers of the time would give.

## Not done

- **Italy, Switzerland and Mexico** have only the OECD screen: Istat's service did not answer, and no plain file was found at the
  Swiss and Mexican offices. South Africa shows that screen can miss an error the World Bank and OECD share.
- **Earlier years** for Brazil, France, Germany, Japan, Spain and Sweden: these files start later.
- The United States and Canada were compared by Codex ([REPORT.md](REPORT.md)).
