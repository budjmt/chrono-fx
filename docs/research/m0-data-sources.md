# M0 data-source spike

Research done 2026-11-29 (updated the same day after confirming Clio Infra's license and that the
app is non-commercial, D11) for the M0 exit criterion "source decisions recorded". It covers the
data M1 and M2 need (current rates, then about 1900 onward). Deep history (M5) is only touched
where a source serves both.

Coverage figures come from downloading the data, not from the providers' marketing pages. The
scripts and raw downloads were throwaway and aren't committed. Re-run the probes before relying
on exact counts.

## Summary

| Need                            | Primary                                                                  | Fill / cross-check                                                                         | Tier  | License                                       |
| ------------------------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ----- | --------------------------------------------- |
| Current rates                   | Frankfurter (client-side, live)                                          | fawazahmed0 → bundled snapshot                                                             | A / B | Free incl. commercial; CC0                    |
| Annual FX 1960+                 | World Bank `PA.NUS.FCRF`                                                 | BIS `WS_XRU`; IMF IFS                                                                      | A     | CC BY 4.0; BIS: cite source; IMF: attribution |
| Annual FX 1900–1959             | **Clio Infra** "Exchange Rates to US Dollar" (~37–40 countries interwar) | BIS `WS_XRU` (13 economies by 1950, GBP from 1791); JST (validation only)                  | B     | **CC0**                                       |
| CPI 1960+                       | World Bank `FP.CPI.TOTL`                                                 | BIS long CPI; IMF IFS                                                                      | A     | CC BY 4.0                                     |
| CPI 1900–1959                   | BIS long CPI (`WS_LONG_CPI`, 63 economies)                               | Clio Infra "Inflation" (CC0, ~35 countries in 1900); JST, MeasuringWorth (validation only) | B     | BIS: cite source                              |
| ECU/EUA → USD                   | Eurostat `ert_bil_eur_a` (1971+)                                         | BIS `XM` series                                                                            | A     | Eurostat: CC BY 4.0                           |
| Euro-area index                 | Eurostat HICP (1996+)                                                    | synthetic from national CPIs before 1996 (§4.2)                                            | A / B | CC BY 4.0                                     |
| Euro fixed rates                | Council Regulation 2866/98 + accession regulations                       | —                                                                                          | A     | public law                                    |
| Lineage + redenomination ratios | **Hand-curated, cited per link** (see below)                             | Wikidata P1365/P1366 (CC0) as seed; CLDR dates                                             | A     | ours; each link cites its instrument          |

**License verdicts, given the app is non-commercial (D11):**

- **Clio Infra:** **CC0 1.0**. That is the license field on each DataverseNL record, reached via the handle in the site's citation:
  - Exchange Rates to US Dollar: doi:10.34894/NBIFGP, formerly hdl:10622/KC0ZHV.
  - Exchange Rates to UK Pound: doi:10.34894/5NLBWR.
  - Inflation: doi:10.34894/MMUGQL.
  - Gold Standard: doi:10.34894/0PLMSY.

  Licence history of Exchange Rates to UK Pound (checked in a browser 2026-12-13, R-054): versions 1.0 to 3.1
  (2026-01-08) are CC0 1.0; version 3.2 (2026-12-14 CET) changed only the licence, to CC BY-SA 4.0. The cached
  file was fetched under CC0, and the user decided (2026-12-13) to keep using it under those terms, credited as
  before. A newer download would be CC BY-SA.

  The clio-infra.eu site itself states no license. Its disclaimer asks users to consult the underlying sources named in each dataset's working paper (for FX: Denzel 2010, Schneider/Schwarzer/Denzel 1994–97, IMF IFS), so we cite those alongside Clio Infra. **Used.**

- **MEMDB (Rutgers University Libraries), including Spufford's _Handbook of Medieval Exchange_ data, Posthumus,
  Munro, Metz and Mueller:** research use only; its terms forbid using the contents "as part of any other website,
  online database". **Check only** (the user's decision, 2026-12-13): see [R-077](investigations/R-077-spufford-check/REPORT.md).

- **IMF (IFS / IMF Data):** free reuse with attribution ("Source: International Monetary Fund, <database>" + link); only commercial use needs permission. **Usable** as a fill, but WB and BIS already redistribute the same IFS series, so it's only needed for gaps.
- **Jordà-Schularick-Taylor Macrohistory** (CPI and USD FX, 18 economies, 1870+): CC BY-NC-SA 4.0. Non-commercial is satisfied, but **share-alike** would force any data pack containing it onto CC BY-NC-SA. **Used for pipeline validation only**: cross-checking our series in tests, not shipped. That keeps the shipped data free of the SA obligation.
- **MeasuringWorth:** "may be used for non-profit educational purposes if proper credit is given". A free non-commercial app arguably fits, but "educational" is ambiguous and the data is all-rights-reserved otherwise. **Validation only** (golden tests in M2/M5), not shipped.
- **ECB Area-Wide Model database** (euro-area back data from 1970): CC BY-SA 4.0 and frozen since 2017. Not needed, because the synthetic index can be built from national CPIs.

## Findings by need

### Current rates (M1)

- **Coverage:** Frankfurter (200 currencies incl. crypto) and fawazahmed0 (339) **both cover all 153 current catalog currencies**. The spec's "fawazahmed0 may fill coverage gaps" doesn't hold today. Its value is purely an independent backup.
- **CORS:** All three endpoints send `access-control-allow-origin: *`: Frankfurter, jsDelivr and the `currency-api.pages.dev` mirror. **The browser can fetch rates directly, so a daily snapshot job isn't needed** (see the spec §5.3 diagram).
- **Frankfurter terms:** No quotas (rate-limited only against abuse), no SLA ("fine for production if you cache"), commercial use allowed, attribution appreciated but not required, caching allowed indefinitely. Per-provider figures (`expand=providers`) fall under each central bank's terms; the blended rate is Frankfurter's own. It has 112 upstream providers.
- **fawazahmed0:** CC0. Caching per `cache-control`: jsDelivr `max-age=604800, s-maxage=43200`; the mirror `max-age=0`. Prefer the mirror for freshness, or add a cache-busting dated path (`@YYYY-MM-DD`).
- **Privacy trade-off:** Fetching live from the browser exposes the visitor's IP to frankfurter.dev and, on failure, jsDelivr/Cloudflare. That reverses the spec's earlier "no client-side third-party calls" stance, and needs a line on the Attributions & Methodology page.

### Annual FX, 1960+

**World Bank `PA.NUS.FCRF`** (official exchange rate, LCU per USD, period average)

- 215 economies. Coverage by year: 170 (1960), 178 (1970), 178 (1990), 207 (2000), 200 (2024).
- No key, CC BY 4.0. JSON API: `api.worldbank.org/v2/country/all/indicator/PA.NUS.FCRF?format=json&per_page=20000`.
- **Gotcha: redenominations are back-converted into the current unit.** ARG 1970 is `3.79e-11` (current pesos), and ZWE is similar. The pipeline must re-express each year in the currency actually valid then, using the lineage ratios. Divide by the cumulative redenomination factor and check that the result looks plausible.
- **Gotcha: euro members are _not_ back-converted.** DEU 1998 = 1.76 (DEM), 2000 = 1.08 (EUR). So the WB convention differs between the two cases.
- Dissolved states (SUN, YUG, CSK, DDR) are absent, and successor states start in the early 1990s (RUS 1993).

**Clio Infra "Exchange Rates to US Dollar"** (CC0; yearly averages; `Exchange_Rates_USA-historical.xlsx`)

- One row per historical polity/border, with years 1500–2015 as columns. Countries with a value: 13 (1900), 15 (1913), 40 (1920), 37 (1929), 39 (1938), 25 (1946), 24 (1950), 140 (1960).
- **Gotcha: mixed unit conventions.** Pre-1950 values are in the currency of the time: Germany 1925 = 4.201 (Reichsmark), France 1950 = 349.65 (old francs), Austria 1925 = 11,849 (Kronen). From ~1950 it follows IMF IFS, back-converted into the latest unit (Brazil 1970 = 1.99e-12, Argentina 1970 = 3.79e-11). The pipeline must detect the switch per country and normalize both halves via the lineage, then cross-check the overlap against BIS/WB.
- Sources per its metadata: Denzel, _Handbook of World Exchange Rates 1590–1914_ (2010); Schneider, Schwarzer & Denzel, _Währungen der Welt_ (1994–97); IMF IFS (1952–2013).

**BIS `WS_XRU`** (`stats.bis.org/api/v1/data/WS_XRU/A....?format=csv`)

- 192 annual-average series (collection `A`; `E` = end of period). Coverage: 13 (1950), 149 (1960), 167 (1990), 191 (2000).
- **Gotcha: euro members are back-converted into EUR** (DE 1970 = 1.86 EUR ≙ 3.65 DEM), unlike the World Bank.
- `XM`/EUR starts in 1974. Its 1998 value (0.893 EUR/USD ≙ 1.120 USD/ECU) matches Eurostat's ECU rate (1.121), so it can serve as the ECU/EUA proxy cross-check.
- **Cross-check against WB:** across 10,963 overlapping observations, the median relative difference is ~0 (both derive from IMF IFS). 5.7 % differ by more than 2 %: later euro joiners (CY, MT, GR, HR, LT, LV), whose fixed rates I didn't apply in the probe, and redenominations (ST, MR, BR, AR). The checker therefore needs the full fixed-rate table and the lineage. **It isn't an independent source**, just a guard against pipeline errors.
- Terms: freely reproducible with the BIS cited as source; no endorsement implied.

### CPI

**World Bank `FP.CPI.TOTL`** (2010 = 100)

- 192 economies; 65 (1960), 95 (1970), 135 (1990), 192 (2010).
- Notable gaps: **Argentina none at all**, Zimbabwe 2009+, Venezuela 2008–2016, China 1986+, Russia 1992+.
- Sanity check: USD 100 in 1970 = 666.6 in 2020, against BLS CPI-U ~668. ✔

**BIS long CPI `WS_LONG_CPI`** (unit 628 = index 2010 = 100, 771 = y/y %)

- 63 economies, many from 1900–1925: GB 1661, SE 1830, IS 1849, BE 1850, NO 1865, DK/NL 1900, US 1913, CA/NZ 1914, CH 1921, DE 1924, AU/ZA 1922, TR 1938, MX 1939, AR **1943** (fills the WB gap), JP 1946, IT 1947.
- It is the backbone for 1900–1959 and fills WB gaps (Argentina).
- Pre-1900 values come from long-run reconstructions (tier B–C), which matters for M5.

**Clio Infra "Inflation"** (CC0; `Inflation-historical.xlsx`)

- Annual inflation rates, 1500–2015. Countries with a value: 35 (1900), 36 (1913), 34 (1929), 47 (1938), 56 (1946), 66 (1950), 73 (1960).
- Fills BIS gaps between the wars (e.g. countries whose BIS series start after 1945). Rates must be chained into an index; gaps break the chain.

### Euro and ECU/EUA (D9)

- **Eurostat `ert_bil_eur_a`** (ECU/EUR exchange rates, annual average): USD from **1971** (pre-1979 values are the EUA/basket-unit predecessors). It covers the whole D9 basket period. API: `ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/ert_bil_eur_a?currency=USD&statinfo=AVG`. Eurostat reuse policy: CC BY 4.0.
- **Eurostat HICP `prc_hicp_aind`:** EA / EA19 / EU from **1996** only.
- **Pre-1996 euro-area index:** build the synthetic index in §4.2 from national CPIs (WB 1960+ for every original ECU member), weighted by the ECU basket weights in force. The weights come from the official basket composition (hand-curated, public). Tier B where it agrees with BIS `XM` CPI (1990+), C before.
- ⚠ The ECB notes a **major HICP methodology change from February 2026**. Check for a series break when splicing.

### Lineage and redenominations

- Wikidata has 303 currencies with ISO codes, but only **64 of the catalog's 117 historical currencies have a successor** (P1366), 22 historical codes are missing entirely, and **no conversion ratios** are recorded. It also has errors, e.g. SUR → RUB, skipping RUR. It was not used.
- **Decision: hand-curate lineage** in `scripts/data/lineage.ts`, one record per link: `{from, to, date, ratio, primary?, tier, source, citation, url?, note?}` (spec §6.1), tiered by citation (spec §6.3).
- **How the M2 links were sourced and checked (2026-11-29):**
  - **Successors** come from Wikipedia's table of historical ISO 4217 codes (which cites ISO's own List Three) and ISO's current List Three XML.
  - **21 euro conversion rates**, tier A, from the ECB's list. The ECU→EUR 1:1 is cited to Regulation (EC) No 1103/97.
  - **15 ratios stated in ISO 4217 amendment notices**, tier A: 175 notices were downloaded and searched, e.g. No. 127: "1 new Manat is equal to 5,000 old Manats". Most notices record only a code change, not a ratio.
  - **68 ratios checked against Wikipedia article text**, tier B. Each ratio was searched for in the article and read in context. Pattern matches that turned out to be unrelated text (e.g. a banknote denomination) were rejected and re-checked by hand.
  - **5 tier C:**
    - DDM→DEM 1990 (1:1 prices and wages; 2:1 or 3:1 for balances);
    - Reichsmark→DM 1948 (1:1 prices and wages; 10:1 for most balances);
    - CSK→SKK (not checked against a Slovak source);
    - YDD→YER ("citation needed" in the source);
    - CUC→CUP (exchange rate vs 1:1 for state accounts).
  - **No tier D links remain.** NIC→NIO 5,000,000:1 (1991) was tier D because the Wikipedia article marks the ratio "citation needed". It is now tier B:
    - The Library of Congress's _Nicaragua: A Country Study_ (Merrill, 1994, "Currency") gives "a conversion rate of 5 million new córdobas to one gold córdoba".
    - Decree 13-91 (March 3, 1991, art. 1(a)) fixed the gold córdoba at 5 per US dollar. With the old córdoba at about 25 million per dollar, that gives the same ratio.
    - The exchange-rate data agrees: NIO 4.27/USD in 1991 × 5,000,000 = NIC 21.35 million/USD.
    - No _La Gaceta_ text stating the ratio was found online, so it stays B rather than A.
- **Price-level vs money conversions:** where several ratios applied, the one used is the one prices and wages were converted at. That keeps price indices continuous across the changeover, which the inflation steps rely on. The exchange rates confirm it for 1948 Germany: 2.49 RM/USD in 1938 against 4.2 DM/USD in 1950 matches 1:1 plus a devaluation, not 10:1.
- The citations surface in the explanation panel (each redenomination step) and on `/about/sources`.

### Price-index gaps and the IMF World Economic Outlook (2026-11-30)

Price-index gaps of up to five years are interpolated, and those results are rated D (Rough). To cut how often that happens, the build fills gaps that no other source covers with the IMF's World Economic Outlook consumer price index (PCPI, `IMF.RES,WEO` on api.imf.org).

- **What it uses:** actual years only. Each country's `LATEST_ACTUAL_ANNUAL_DATA` excludes projections.
- **Tier:** B. The IMF attributes the series to its staff's calculations.
- **How it's chained:**
  - Where the WEO spans a whole gap, it is chained to the main series at both ends, with the scale moving log-linearly across the gap.
  - It runs after Clio Infra.
  - It is skipped where the two indices disagree by more than 10% across a gap. For example, Lesotho 1997–98 shows −50%, so Clio's values stay.
  - Where the WEO only starts inside a gap, it is chained at the far end.
- **Filled:** Barbados 2020–21, Suriname 2018, Djibouti 1991–99. Djibouti is rated C because the IMF's figures there are an expatriate index; see the next section.

### Printed UN yearbooks for the last gaps (2026-11-30)

No database (IMF CPI and WEO, ILOSTAT, national statistics offices, CEIC) covers the remaining gaps. The UN Digital Library holds scans of the period's printed yearbooks, which do. The values in `scripts/data/sources/un-yearbooks.ts` are transcribed from the page images, because the OCR layer misreads digits, and each run is chained into the main series where they overlap.

| Economy  | Years   | Source                                                                                                                                                                                | Tier                  | Check                                                                                                                                                                                                                                                 |
| -------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Iraq     | 1979–87 | ESCWA, _Statistical Abstract of the ESCWA Region 1978–1987_ (12th issue, E/ESCWA/STAT/89/27, Baghdad 1989), table VIII-5, p. 145. Central Statistical Organization index, 1980 = 100. | A                     | The 13th issue (1992) prints no values for 1987–1990, so 1987 is the last year published.                                                                                                                                                             |
| Brunei   | 1978–79 | UN, _Statistical Yearbook 1981_ (ST/ESA/STAT/SER.S/8, 1983), table 37, p. 169. Bandar Seri Begawan, 1970 = 100, excluding rent (footnote 2).                                          | B                     | Chained at 1977. The 1980 column is blank.                                                                                                                                                                                                            |
| Aruba    | 1981–83 | UN, _Statistical Yearbook 1985/86_ (ST/ESA/STAT/SER.S/11, 1988), table 26, p. 117. Netherlands Antilles, 1980 = 100.                                                                  | B (1981–82), C (1983) | Footnote 20: "Curaçao, Aruba and Bonaire; beginning 1983, Curaçao and Bonaire". Over 1980–84 the index rises 25.0%, against 24.6% in Aruba's own World Bank series.                                                                                   |
| Djibouti | 1989–90 | IMF, _Djibouti: Statistical Annex_ (Country Report 96/44, 1996), table 15, p. 15. The expatriate consumer price index, 1989 = 100; 1990 is derived from the 1991 change of +6.8%.     | C                     | Table 1's "consumer prices" line is footnoted "For expatriates only", and its yearly changes match table 15. So the WEO's Djibouti 1991–99 values are this index too. Both are now rated C: a proxy for national prices. 1991–94 rises 15.0% in both. |

**Breaks in the World Bank series.** Filling these gaps exposed two places where the World Bank leaves an older run on its own base, with missing years between:

- **Iraq:** 1960–1978 is on 1975 ≈ 100, and 1990 onward is on 2010 = 100. So 1978 = 129 and 1990 = 0.03.
- **Djibouti:** 1979–1987 (1987 = 123) doesn't fit the run from 1989 onward (the IMF expatriate index and the WEO, chained at 2000). Prices would appear to fall 62%.

Interpolating across those gaps would have been nonsense. Djibouti 1988–90 was briefly interpolated after the WEO fill. Both are now declared as breaks:

- `CPI_BREAKS` lists them, and the series carries `breaks`.
- `priceRatio` never spans a break or interpolates into the gap before one.
- The build fails on any gap across which prices "fall" more than 10% unless that gap is declared.

Conversions across Iraq 1988–89 and Djibouti 1988 are reported as unavailable.

Still missing:

- **Iraq 1988–89:** no published index was found. The Central Statistical Organization's _Annual Abstract of Statistics_ for those years isn't online.
- **Djibouti 1988:** not in the UN _Statistical Yearbook_, the _African Statistical Yearbook_, ILOSTAT or the IMF's 1996 _Statistical Annex_, which starts its index at 1989 = 100. Even with 1988, the World Bank's 1979–87 run would still need linking to the expatriate index. Its base is undocumented, and it may be a different index altogether.

### Data backlog, first pass (2026-11-30)

Closed from `docs/research/data-backlog.md`:

- **Iraq and Liberia exchange rates.** The World Bank, BIS and IMF all give Iraq from 1971 and Liberia
  from 1974 in a later unit: the official pegs times a constant (about 6,441 for Iraq, 46.44 for
  Liberia). Iraq's constant runs exactly through both pegs (US$3.3862, then 5% lower at US$3.2169), so
  the values are recoverable. The CIA World Factbook (public domain; Project Gutenberg texts, cached
  and quote-checked like Wikipedia) gives the pegs and the parallel rates. Restored: Iraq 1972–1990
  (C from 1989, when the black market paid five to six times the official rate) and Liberia 1975–1991
  (C from 1989: L$2.5 per dollar on the parallel market; since 2026-12-24 only to 1985, market rates after). Still excluded as nominal: Iraq 1991–2002
  (black market 1,200 per dollar in March 1995, 3,000 by late 1995) and Liberia 1992–1994 (market 7
  per dollar in January 1992, 50 by October 1995; filled with market rates on 2026-12-24). Liberia 1995–97 are market rates (the Factbook's
  L$50 in October 1995 matches) and are kept. The 1971 (Iraq) and 1974 (Liberia) figures mix the two
  units and stay out. Mechanism: `UNIT_RESTATEMENTS` in `scripts/data/curation.ts`.
- **Lao kip 1979:** 367.5 liberation kip per dollar, divided by the 100:1 reform of December 1979.
- **Israeli pound 1948–49:** the pound sterling's rate, since the Israeli pound kept the Palestine
  pound's sterling peg until 1954 (`FX_PEGS`, rated B).
- **Greece 1955–57 and South Korea 1952–59 prices:** UN _Statistical Yearbook 1961_, table 162
  (record 3845693), replacing Clio Infra's figures. Greece (Athens) chains to Clio at 1954 and 1958
  within 0.5%, which confirms the error was only in the three years between. Korea (Seoul, rent
  excluded before 1955) chains to the World Bank at 1960; prices fell 3% in 1958 and rose 8% in 1960,
  not the −20% Clio gives for 1960. Both rated B; the D ratings are gone.
- **Euro conversion rates** are cited to Council Regulation (EC) No 2866/98, art. 1, and to the
  regulation amending it for each later member, all checked against the texts (fetched through the
  EU Publications Office's Cellar interface; EUR-Lex itself serves a bot challenge).
- **IMF Annual Report 1965, Table 46,** checked in the saved PDF: Trinidad and Tobago, February 10,
  1965, 1.71429 per dollar, p. 107, as cited.

### Data backlog, second pass (2026-11-30)

From the documents saved by hand to `.cache/sources/` (FRASER and the National Library of Scotland
refuse automated clients):

- **Bahamian pound start year:** 1838. Chalmers, _A History of Currency in the British Colonies_
  (1893), p. 165: in November 1838 the Bahamas legislature enacted "that sterling should thenceforth be
  the local money of account". Before that the islands counted in Bahama currency (8s. currency = $1 =
  4s. 2d. sterling), so an open start had treated pre-1838 pounds as sterling.
- **Reichsmark 1924 and 1941** (1941 replaced 2026-12-31 by the price of notes, R-174): Federal Reserve, _Banking and Monetary Statistics_ (1943), table 173,
  p. 671 (`fed-bms-1914-1941`). 1924: 0.0230 cents per billion paper marks through Oct. 28 (23.0 cents per
  reichsmark at the legal 10¹²:1) and 23.8008 cents per reichsmark from Oct. 29, weighted by days:
  4.32 per dollar. 1941: 39.9676 cents, from quotations through June 14: 2.50 per dollar. Both B.
  Building these exposed an ordering bug: the automatic check that drops a currency's Clio series when
  it disagrees with higher-priority sources ran before the curated exclusions, so Clio's two bad
  years (the only overlaps) condemned its good 1925–40. Exclusions now apply first.
- **EUA→ECU raised to A.** Council Regulation (EEC) No 3180/78, art. 1, defines the ECU from
  1 January 1979 as 0.828 DM, 0.0885 £, 1.15 FF, 109 Lit, 0.286 HFL, 3.66 BF, 0.14 LF, 0.217 DKr and
  0.00759 IR£: exactly the amounts Council Decision 75/250/EEC, art. 1, set for the European unit of
  account. The ECU was the EUA renamed, so 1:1 by definition (Regulation 3308/80 then replaced "European
  unit of account" by "ECU" throughout Community law). The link's date moves from 13 March (the EMS) to
  1 January 1979, the date the regulation gives.
- **Italy 1929 prices:** League of Nations _Statistical Year-Book 1931/32_, table 135 a), p. 317, Milan
  cost of living: 530, 545, 530 (1928–30), replacing the interpolated D value; chained at 1928 and 1930.
- **Colombia 1938–43 prices:** _Statistical Year-Book 1942/44_, table 95, p. 196, Bogotá: Clio Infra
  follows the same index but leaves 1941 blank (taken as 0%); the yearbook shows −1.3%. 1944/1937 agrees
  within 0.4%. Rated B.
- **Egypt 1921–38 prices:** Clio Infra follows the Cairo cost-of-living index (base Jan. 1913–July 1914)
  to 1920 and from 1939, but falls far below it in between (1930: 86 on 1914 = 100, against 148). The
  run is replaced from three yearbooks: 1931/32 table 135 a), p. 316 (1914 = 100, 1920–29); 1938/39
  table 122, p. 234 (1929 = 100, one decimal, 1929–38); and 1942/44 table 95, p. 196 (whole numbers,
  87 for both 1938 and 1939, so 1939 is taken as no change). The 1931/32 yearbook's 1931 average (121)
  is a misprint: its months run 134–142 and the 1932/33 yearbook (table 125, p. 270) prints 138, matching
  the 1938/39 table's 91.4. The run is chained at 1939 only, and Clio's values up to 1920 are moved
  (×0.667) to join it at 1920; their year-to-year changes are unchanged (Clio's 1914–20 matches the
  yearbook, 236 against 237). A both-ends chain is impossible: across 1920–39 the two disagree by 50%.
  The yearbook's 1939–44 changes match Clio's within 3%. New build option: `chain: 'end'` in
  `YEARBOOK_CPI`. Rated B (Cairo only).
- **Colombia 1924–31 prices:** 1931/32 table 135 a), p. 316, 16 towns, 1923 = 100: 100, 102, 125, 112,
  117, 112, 87, 76 (1924–31), where Clio Infra rises 3% overall. Chained at 1923. The series was
  discontinued (absent from the 1932/33 yearbook on), and the Bogotá index starts in 1937, so nothing
  covers 1932–36: those years stay Clio's (C), and the join implies a 10% rise in 1932, which is doubtful
  during the depression. 1930 is rated D automatically (a 22% fall; the yearbook's months show it,
  95 in January to 79 in December, but no cited event explains it). **Superseded 2026-12-18 (R-017):** 1932–36 now have
  a food index, and this one appears to be food only too; see the pass of that date below.
- **Not in the League's yearbooks:** a Siam cost-of-living series (found elsewhere, R-017), and an Austrian one after the 1938 annexation.

### Data backlog, third pass (2026-11-30)

- **Rhodesia 1926–79 prices (was: none).** No database has Rhodesian prices before 1980 except Clio
  Infra, and its rates had only been reachable by chaining back from the World Bank's 2009 start through
  the 2008 hyperinflation. The League of Nations _Statistical Year-Book 1942/44_, table 95, p. 196, gives
  Southern Rhodesia (6 towns, 1929 = 100, original base Aug. 1939) for 1929–44; it seeds the series
  (new `seed` option), and Clio's rates extend it to 1979 and back to 1926. Food, fuel and light, and
  rent only until June 1941; all items from July 1941. The 1938/39 yearbook's provisional 1938 (89.0) is
  revised to 89.8. Clio's 1930s changes differ from the index (1938: −2.9% against +2.6%) but from 1939
  agree closely, and its 1972–79 rise (1.80×) is within 2% of the UN _Statistical Yearbook 1981_,
  table 37, p. 176 (1.84×; footnote: European households only). 1980 on stays deferred (M6).
- **Hungarian pengő (was: not in the catalog; no index before 1946).** Added `X-HUP` (1 Jan 1927 –
  31 July 1946, Wikipedia) with a link to the forint at 4×10²⁹ (B). The Budapest cost-of-living index
  (food, fuel and light, clothing, rent; base 1913) comes from the 1942/44 yearbook, table 95, p. 198
  (1929–43, 1929 = 100) and the 1931/32 yearbook, table 135 a), p. 317 (1925–29, chained at 1929);
  Clio Infra, which follows the same index within about a point a year, extends it to 1924 and 1944.
  1945 (Clio: +21,616%) is left out. Since 2026-12-03 an official comparison of 1938 with the forint's
  opening prices joins the two sides (m6-spec.md, 3.2); 1946 used to be a break. Exchange rates for
  1927–41 come from Clio Infra automatically.
- **Lesotho 1997–98 (was: dropped, with a break at 1999).** The IMF World Economic Outlook is one series
  from 1980 whose yearly changes match the World Bank's within 2.4 points (1991–96) and 0.4 (1999–2004);
  it rises 26% over 1996–99 where the World Bank index resumes 37% lower, so that drop is a change of
  base. 1997–98 now come from the WEO chained at 1999, with the World Bank years before moved (×0.495)
  to join it at 1996; the break is gone. The World Bank's 2001 (−9.6%, then +33.8%) is replaced by the
  WEO's (+8.0%, +12.2%), chained at 2000 and 2002, where the two agree within 0.2%.

### Data backlog, fourth pass (2026-12-01)

- **Exchange controls from data.** Reinhart and Rogoff's workbook _Exchange Rates (Official and Parallel)_
  (carmenreinhart.com; monthly official and parallel rates and the premium, 93 countries, 1946–1998) and
  Ilzetzki, Reinhart and Rogoff's _Unified market analysis 1946–2021_ (monthly 0/1 flags for a dual,
  multiple or parallel market). `scripts/data/derive/parallel-premia.py` reduces them to annual averages
  (years with 6+ months) in `scripts/data/sources/parallel-premia.json` (the .xls needs xlrd, so the
  build reads the derived table). Rule (`parallelPremium`, `scripts/data/curation.ts`): rate C when the
  premium is over 10%, the value shown is within 10% of their official rate (so market rates and values
  in another unit are left alone, e.g. Liberia 1995–98), the value comes from an official-rate source
  (World Bank, BIS, IMF, IMF par values, Clio from 1950; not the Fed's New York quotations), and, where
  the unified-market file covers the year, it flags a dual market. The flag alone (any dual or parallel
  market, however small the gap) marks about 45% of country-years before 1990, including the UK's
  1946–79 investment-currency market, so it only confirms. Result: 1,245 currency-years rated C, e.g.
  sterling and the Deutsche Mark 1950–52, the yen and the peseta 1950–59, the Indian rupee most years
  1950–92, the Iraqi dinar 1970–90. The note bands the premium (10–25%, 25–50%, 50–100%, more than
  double) so neighbouring years share a note.
- **Afghan afghani units.** The World Bank series runs on smoothly across the 2002 redenomination (47.5
  in 2001, 47.26 in 2002), which the unit check read as a restatement, so 1955–2001 were multiplied by
  1,000 (17,197 per dollar in 1961). The earlier figures are the old afghani's official rate; the market
  rate reached 21,000 and then 36,000 by January 2002 (Wikipedia, "Afghan afghani"), and the new afghani
  replaced 1,000 old. Fixed with a cited unit entry (`UNIT_RESTATEMENTS`), 1980–2001 rated C (exchange
  controls, quoted), and the 2002 jump explained. Found through the review page's sample values ($1 in
  each currency and year).

- **Iraq 1991–2002 exchange rates.** The official rate (0.31 dinars per dollar) was nominal after the
  Gulf War, so those years had been removed. The Penn World Table 11.0's `xr` ("exchange rate,
  market+estimated", on FRED as XRNCUSIQA618NRUG, public domain with citation) gives market rates in the
  dinar of the time: 10, 21, 74, 458, 1,674, 1,170, 1,471, 1,620, 1,972, 2,394, 1,929, 1,957 (1991–2002),
  joining the World Bank's 2,134 for 2003. Rated C (partly estimated; D where prices more than doubled).
  The 1990→1991 jump is explained by the CIA World Factbook's black-market quote. The new source skips
  Iraq's IFS-derived unit rule (`areaUnits: false`), and `FX_EXCLUDE` keeps it while dropping the official
  figures. PWT's Liberia series is the 1.00 parity throughout, so Liberia 1992–94 stays open.

### Data backlog, fifth pass (2026-12-02)

- **Asian predecessors.** New pre-ISO currencies, each cited to Wikipedia: the Old Taiwan dollar
  (1946–49, 40,000:1 to TWD on 15 June 1949), the first renminbi (1948–55, 10,000:1 in 1955), the old
  rupiah (1946–65, 1,000:1 on 13 December 1965) and the Malaya and British Borneo dollar (1953–67, a
  union of Malaysia, Singapore and Brunei, replaced at par on 12 June 1967; Malaysia is its price
  proxy and its primary successor). CNY now starts in 1955 and MYR in 1967 (CLDR gives the
  territories' dates). The build now applies `VALIDITY_FIXES` to CLDR's territory periods, which gave
  the Malaya dollar Malaysia's 1960–66 rates (3.06 per dollar) and moved RUB's start to 1998 (ISO).
- **Germany before 1924.** The gold mark (1873–1914) and Papiermark (1914–23) are in the catalog,
  linked at par in 1914 and to the Reichsmark at 10¹²:1 (via the Rentenmark, 1923). Clio Infra's
  exchange rates cover 1873–1913; the Statistisches Reichsamt's 1925 report covers 1914–22 (p. 6: 4.37
  for August–December 1914, then 4.86, 5.52, 6.58, 6.01, 19.76, 63.06, 104.57, 1,885.78). 1923
  (534,914 million) is excluded. Prices, replacing Clio Infra's rates (98% in 1917, −200% in 1924) on
  2026-12-03: Bundesbank purchasing power table for 1873–80 and 1914–19, Statistisches Bundesamt (1972),
  p. 250, for 1881–1913 (food) and 1924 (130.8 on 1913/14 = 100), and the 1925 report, p. 5, for 1920–22
  (10.44, 13.37, 150.36 on 1913/14 = 1). `separate` runs are chained to the main series at a common year
  when no break is declared; that is how 1913 reaches 1924.
- **The join across 1923.** The Statistisches Bundesamt's 130.8 for 1924 (1913/14 = 100) is a later
  revision. The 1933 yearbook (p. 251) has 127.6, so the join is good to about 2.5%.

### Data backlog, sixth pass (2026-12-04)

Exchange rates for 81 currency-years between 1942 and 1971 that had none. No existing value changed. (The lev of 1947–51 was
corrected in the seventh pass.)

- **Reinhart and Rogoff's workbook** (_Exchange Rates (Official and Parallel)_, monthly from 1946), which so far only
  rated other sources' rates, has official rates for many of the gaps.
  - **Check first:** compared with ours for 1946–60, its official rates are the same wherever a rate was fixed. 1949
    differs by 5% for sterling and what followed it, because it averages by month and counts September at the new rate.
    Elsewhere the differences are multiple-rate systems.
  - **Units:** it restates into later units. Factors used: Indonesia × 1,000 and China × 10,000 (before the reforms of
    1965 and 1955), Peru × 10⁹ (new soles to the sol of 1863), Greece × 1,000 (before 1954).
  - **Rule:** lowest priority, so it only fills. The official rate, rated C; D where the parallel rate was five times as
    much or more (Indonesia 1950, 1960 and 1962–66, Japan 1946, the Deutsche Mark 1948, Paraguay 1951). B for Venezuela
    and the Dominican Republic, which show no parallel market in those years.
  - **Parallel rate instead, for two.** Thailand 1948–49: the IMF's rate for 1950 (22.34) is the free market's (theirs
    is 22.35; the official one 12.50). Greece 1946–49: they keep the official rate at 5,000 until April 1951, when the IMF
    already has 15,000 for 1950.
  - **Left out:** Indonesia 1946–49 (2.65, the colonial guilder's rate, not the Republic's rupiah), the Reichsmark at 1.00
    to the dollar, Mauritius 1946–47 (6.87, where its par gives 3.31), Liberia 1992–93 (4.95 and 4.50, each one value for the whole year, against 6.5 and 27–30 in the IMF's papers; nothing for 1994).
  - **Sweden and Turkey 1942–45:** January 1946's rates (4.20 and 1.30) are 1941's (4.196 and 1.314), so the years
    between are taken as unchanged, rated C. The League's 1942/44 yearbook has no figures for European currencies
    after 1941.
  - `scripts/data/derive/reinhart-fx.py` makes `scripts/data/sources/reinhart-fx.json`.
- **Cited fixed rates** (`FX_PEGS`). The lev at 32.75 to the Reichsmark is 81.9 to the dollar, which the League's
  figure for 1941 (82.0) confirms; rated D for 1942–44. Then 286.50 to the dollar, rated C.
- **The Reichsmark no longer takes the Deutsche Mark's 1948 rate,** which is for the months after it ended.

### Data backlog, seventh pass (2026-12-04)

The Eastern bloc's official rates, from parity tables in both Germanies' statistical yearbooks, digitised by Mannheim
University Library (`https://digi.bib.uni-mannheim.de/fileadmin/statjahrb/…`, one PDF a page). Read from the page images.

| Edition                | Table                               | Gives                                                    |
| ---------------------- | ----------------------------------- | -------------------------------------------------------- |
| West 1955, pp. 368–369 | Währungs- und Valutaparitäten       | US cents at the end of 1948 and 1952–54, dates of change |
| West 1961, p. 392      | Paritäten wichtiger Valuten         | The end of 1960, and since when                          |
| West 1967, p. 385      | Paritäten und Vergleichswerte       | The end of 1966, and since when                          |
| East 1957, p. 531      | Währungsparitäten (1 February 1958) | Each parity since 1949 and the period it was in force    |
| East 1959, p. 248      | The same (December 1959)            | That month                                               |
| East 1962, p. 60*      | The same (December 1961)            | That month; the lev's new parity from 1 January 1962     |
| East 1970, p. 86*      | Kursnotierungen (January 1970)      | That month                                               |

- **They agree.** The East's are in its own mark: divided by 3.33 to the dollar until October 1953 and 2.22 after, they give the
  West's cents for Bulgaria, Czechoslovakia, Hungary, Poland and Romania. Dates differ by a few weeks for the Bulgarian reform
  (12 May or 15 June 1952) and Romania's 1954 change; the West's 1967 edition is used (1 February 1954, where 1955's prints 2 January).
- **Bulgaria was wrong.** The IMF, BIS and World Bank have 11.70 leva for 1953–61, which is 1962's 1.17 new leva times ten. Every
  table here has 6.80 until the end of 1961 (0.130687 g of gold), then 1.17 (0.759548 g). They are excluded (`FX_EXCLUDE`).
- **The old lev was 286.50 until the 1952 reform** (0.349 US cents at the end of 1948; 1.17 East German marks per 100 for
  1949–52). Wikipedia's 143.25 from March 1947 was used for a few hours in the sixth pass and is withdrawn. 1947 is
  taken as unchanged between 1946 and 1948.
- **The pengő no longer takes the forint's 1946 rate,** for the same reason as the Reichsmark.
- All rated C: nobody could freely change these currencies. The UN Digital Library, the first choice for the UN's own
  yearbooks, now answers scripts with a bot check, so it wasn't used.

### Data backlog, eighth pass (2026-12-04)

West Germany's parity tables (editions 1955, 1961, 1962 and 1967) compared with ours: about 2,000 currency-years, of which 1,598
were within 2%. Most others were years with a change, or parities nobody traded at. The rest led to a second
comparison, with every official rate in Reinhart and Rogoff's workbook (1946–98) across redenominations, and one of the
World Bank with the BIS and the UN. They turned up faults in the databases, not only in single years:

- **Brazil 1960–93 was 19% too high, rated A.** The IMF's series (`ER`, monthly and yearly) is 1.19 times the BIS's in every
  month from 1960 to May 1994, and exactly the BIS's from June 1994. The World Bank and the UN repeat the IMF's. So the IMF converted
  everything before the real at about 2,311 cruzeiros reais to the real, where the law fixed 2,750 (Medida Provisória 542, 30 June
  1994). Where 2,311 came from isn't known: no note from the IMF, the World Bank or the UN on it was found. The IMF's printed yearbooks of
  1995, 1996, 1998 and 2002 divide by 2,750, so the error entered its electronic series later (2026-12-25; [BACKLOG R-012](BACKLOG.md#r-012)). The ratio wobbles
  (1.17–1.25) only where the restated figures are tiny and rounded, and it is 1.1930 to 1989 and 1.1901 after: rounding too.
  - **Which is right:** the figures of the time, before any restatement, all side with the BIS. In 1966 the rate held at 2,220
    cruzeiros all year (the central bank's year-end and average both; West Germany's yearbook 2,210), where the IMF has 2,641.96;
    the Cruzado Plan froze the rate from March 1986, which the BIS has as 13.805 a month and the IMF as 16.47; the new cruzado
    started at one to the dollar in January 1989 (CEPAL: "Tipo cambio oficial 1 cruzado nuevo igual a 1 dólar"; the BIS 0.9975,
    the IMF 1.19); and the CIA _World Factbook 1990_ prints 2.83392 for 1989, 0.26238 for 1988, 0.03923 for 1987, 0.01366 for
    1986 and 0.00620 for 1985.
  - **Brazil's central bank** settles it: its yearly average selling rate (SGS series 3694, in each year's currency; 3691–3694 are
    the year-end and average buying and selling rates) matches the rescaled figures within 2% every year from 1960 to 1994, and within 0.5% in
    most. It is now the source for those years (`sources/bcb-fx.ts`, tier A before the usual ratings). The IMF's figures are still
    divided by 1.19 (`UNIT_RESTATEMENTS`), for its months and any fallback.
  - With the yearly rate right, the months of 1981–94 come from the BIS.
- **Mali 1962–67 was half as valuable as it should be.** The World Bank gives CFA francs, which the build converted at 1984's two to
  one, but the Malian franc was at par until 4 May 1967 (Wikipedia; the yearbook has 0.405 US cents at the end of 1966).
- **Canada 1945 and 1950 were upside down.** The BIS has US dollars per Canadian dollar until September 1950. Now 1.10 (Federal
  Reserve, official; its free rate is 1.105) and 1.089 (the IMF).
- **The IMF's 1950–56 "period averages" are year-end rates for some countries.** Korea has 180 hwan for 1953, set in
  December, and 500 for 1955, from August; Bolivia 1956 has December's rate (about 7,750) where it was 190 until then. Also Peru,
  Iceland 1950, Ecuador 1950, Lebanon, Venezuela (3.20–3.75 around a fixed 3.35) and Mexico 1954 (the BIS too). Canada's is an average. Replaced by averages from Reinhart and Rogoff, the Federal Reserve or dated parities.
- **The BIS rounds after dropping zeros.** Turkey's 2.80 to the dollar is 0.000003 new lira, so it became 3, and so did 1957–59,
  when the average rose to 9.02. Uruguay 1957–59 and Bolivia 1957–59 too. The Argentine peso 1940–59 is also rounded (4 for about 4.2), and is left.
- **Iran 1955–57 and Chile 1952–56:** a nominal parity, and Clio Infra's figures that fit no rate found. Now Reinhart and Rogoff's, which
  meet the yearbook's dated parities.
- **Filled:** the Czechoslovak koruna 1947 and 1950–52 (50 until the reform of June 1953; 1953 had been derived from the new one's),
  the Romanian leu 1948–51 (150), and the Djibouti franc 1949–76, which now starts in 1949 rather than at independence.
- **Ratings.** `parallelPremium` compared only figures in the same unit, so it passed over countries that redenominated (Brazil, Argentina, Chile,
  Peru, Israel, Iceland…), and it ignored a rate between the official one and the parallel one. Both are now rated C when a dollar cost over 10%
  more on the parallel market. Poland 1951–69, Hungary 1949–67 and Romania 1957–69 had A or B and are C, like the rest of the Eastern bloc: the rates
  are right, but nobody could trade at them.

In all: 36 new currency-years, 112 changed and 276 rated lower; prices, lineage and episodes are unchanged.

### Data backlog, ninth pass (2026-12-05)

The open items left by the eighth pass:

- **Argentina 1940–59 is left as it is.** The BIS's whole pesos aren't the problem: from 1951 it is within 4% of Reinhart and
  Rogoff. Before that Argentina had several rates at once, and which one to show is a choice, not a rounding: the Federal
  Reserve's New York quotation is 29.77 US cents (3.36 pesos) for 1940–41, with a special export rate of 4.22 from March 1941
  (_Banking and Monetary Statistics 1914–1941_, table 173, p. 662); Reinhart and Rogoff's official rate is 4.23 for 1946–48 and
  rises to 9.37 in 1950, where the BIS has 4, 5, 6 and 11; and from 1956 their "official" rate is their parallel one. The years
  with a parallel premium are already rated C. The IMF has nothing for Argentina before 1960.
- **Nepal 1952–56 are averages, not year-end rates.** They follow the pegs Wikipedia lists against the Indian rupee (4.762 to the
  dollar): 1.28 in 1952–53 (6.095), 1.755 falling to 1.305 in 1955–57 (8.31, 6.69, 6.26). The 1952 peg was nominal ("the market
  rate remained at रु1.60 = ₹1"), so 1952–53 are rated C.
- **Poland 1970–78 was its gold parity, rated A.** The World Bank's 4.00, 3.68 and 3.32 are the złoty's 0.222168 g of gold (1950)
  at the dollar's official gold price of $35, $38 (1972) and $42.22 (1973): a unit of account for foreign trade, which was priced
  at many times it. In 1979 the series jumps to 33.20, ten times 3.32. Rated C like 1950–69, with that quote. 1985–89, and
  Hungary's 1985–89, are rated C on the CIA _World Factbook 1990_: "conversion of the military budget into US dollars using the
  official administratively set exchange rate would produce misleading results" (in both countries' entries).
- **Not found:** a quote for Poland 1979–84 or Hungary 1968–84. Wikipedia's articles on the złoty and the forint say nothing on
  the official rate's standing; Reinhart and Rogoff's workbook has neither country; Ilzetzki, Reinhart and Rogoff flag a dual or
  parallel market in every year to 1994 (Poland) and 1992 (Hungary), but give no rates; and West Germany's yearbook dropped its
  parity table after 1967 (the 1980 edition has only currency names, p. 592).

### Data backlog, tenth pass (2026-12-05)

The extreme one-year moves rated D as unexplained (data-backlog.md §3). The build listed 16; four are settled.

- **Poland 1927 was a rebasing, not a 36% fall in prices.** Warsaw's cost of living in the League's _Statistical Year-Book 1929_
  (table 109, p. 243) runs 169, 184 and 189 in March–September 1926, then 115 in December, footnoted "Poland : since 1922, zloty
  prices. Since end of 1926, basic prices in new zlotys" (p. 246). The 1914 base prices were restated at the new parity: "Poland, 13. X. 1927 (1 zloty of 1924 = 1.719 new zloty)" (_Year-Book 1931/32_, table 133, p. 310, note 11), and 115 × 1.719 = 198
  continues the old run. Clio Infra's 1927 rate, −35.8%, is that step (July to July, 178 to 115, is −35.4%); its later rates match
  the League's (1928: +7.5% against +7.0%). The 1931/32 edition restarts Warsaw in 1927 on the new basis, so there is no overlap
  month to check the factor against. Corrected by `rebase` on the run in `CLIO_PRICE_RUNS`: 1927 is now +10.3%, close to the
  League's months (1926 average about 185 on the old basis, 1927 about 118 × 1.719 = 203).
- **Mexico 1914–16 were rates for paper money, and 1917 is the coin again.** Clio Infra's 3.11, 12.58 and 22.01 pesos to the
  dollar are the Revolution's paper ("the population began to lose faith in paper money"; Carranza's "unforgeable" notes "lost all
  value by July" 1916: Wikipedia, "Bank of Mexico"), while "the U.S. dollar was worth 2.00 silver pesos from 1905 to 1929"
  (Wikipedia, "Mexican peso"). 1914–16 are rated D with a note (`FX_COLLAPSES`), and 1917 (1.91) is explained.
- **Guinea 1986: the syli's end and a devaluation of over 90%.** Liganda: "In early January 1986, the Syli was abolished, and the
  2nd Guinean Franc was introduced at par. The new currency was devalued by more than 90%"; its table dates the decree to
  3 January 1986, the new notes to 6 January and the syli's demonetisation to 28 January, with an official rate of 300 to the
  dollar, then a floating one from 340. The GNS→GNF link now has that day and source (it had 1986 from ISO List Three, which
  withdraws GNS in February 1986, now under `seeAlso`; Wikipedia's 1985 is unsupported). The _World Factbook 1990_ has 22.47 for 1985 and
  235.63 for 1986; ours is 333.45 (World Bank), and the jump is over 10× either way.
- **Albania 1932–33 is confirmed by a second series.** The official wholesale index (League, _Year-Book 1933/34_, table 118,
  p. 247, 1927 = 100) is 90, 74 and 57 in 1931–33: falls of 18% and 23%, where SEEMHN's retail prices fall 21% and 32%. Rated C.
- **Left as D, with reasons:**
  - _Look like errors in Clio Infra:_ China 1912 (halves, then doubles back in 1913), Colombia 1902 (−29%, then +27%), Thailand
    1918–20 (68, 121, 216, then 81) and Thailand 1913. A second series would settle them; none found.
  - _Plausibly real, but no quote states the fall:_ Cuba 1932, Thailand 1931 and Colombia 1930 (the Depression), Venezuela and
    Colombia 1921 (the post-war slump), the Philippines 1946–47 (prices falling back after the liberation), South Africa and
    Greece 1902. Wikipedia's articles on the Depression in Latin America and on Thailand's economy mention it, but not prices.
    The League's yearbooks have no cost-of-living or wholesale series for Cuba, Siam, Venezuela or the Philippines in these years,
    and its Colombian index starts in 1923.

### Exchange controls after 1998: Nigeria, Argentina, South Sudan, Ethiopia (2026-12-09, R-004)

Official rates for these years were rated A because the parallel-premium data ends in 1998 and no quote covered them
(data-backlog.md §3). Codex's two handoffs ([R-004](investigations/R-004-exchange-controls-after-1998/HANDOFF.md),
[South Sudan and Ethiopia](investigations/R-004-exchange-controls-after-1998/SSP-ETB-HANDOFF.md)) were checked by Claude
Code against the PDFs themselves (imf.org refuses scripted downloads; copies were saved by hand into `.cache/books/`).

- **Values unchanged.** The shipped annual averages are WDI PA.NUS.FCRF and agree with its 2026-11-11 release to the shipped
  precision (largest difference 0.0003, NGN 2018). Only the rating changes, A → C, through `EXCHANGE_CONTROLS` and its
  standard note. 22 currency-years; no monthly observations fall in them.
- **Nigeria 2016–23.** IMF CR 17/80 p. 7 (premium "averaged about 50 percent", early 2017); CR 19/92 p. 18 (FX restrictions
  and multiple rates, 2018); CR 21/33 p. 8 (premiums of 13–31% from April 2020); CR 22/33 p. 7 (premiums "widened further"
  after BDC supply stopped in July 2021); CR 23/93 p. 9 (restrictions and multiple windows, 2022); World Bank _Nigeria
  Development Update_ June 2023, p. xii (NAFEX N465, parallel N763 in May 2023). The 14 June 2023 unification falls inside
  2023, whose average is mostly before it.
- **Argentina 2020–21.** IMF CR 22/92 p. 69: "the reestablishment of capital controls in August 2019 and their strengthening
  during 2020-21". **2019 stays A**, a departure from the handoff: controls began on 1 September (BCRA Communication A 6770),
  so eight of the year's months were a free float, and no source gives a premium for 2019.
- **South Sudan 2018–21.** IMF CR 19/153 p. 31 (premium "peaked at about 120 percent in mid-2018"; the gap "remains high",
  May 2019); CR 21/246 p. 5 (618 against 184 SSP/US$ on 30 March 2021; convergence "since mid-August" 2021). 2022–23 stay
  A: the premium averaged "below 5 percent during August 2021-December 2023" (CR 24/160 p. 8).
- **Ethiopia 2016–23.** IMF CR 25/189 p. 4 and fig. 1: the premium "increased steadily from early 2013 to mid-2022", about
  15–40% in 2016–17 (read from the chart) and under about 15% before; CR 20/29 p. 56: 10.5% in July 2018, 36.7% in June
  2019; CR 25/188 p. 65: fiscal-year averages of 32%, 78% and 101% in 2021/22–2023/24. 2008–10 (10% by March 2008, CR
  08/264) are left for a dated comparison.
- **Rule:** grade a year C only where a dated source shows the premium or the restriction in force for most of it; a reform
  inside the year is described in the entry's comment, not the note.

### South Vietnam's piastre and the royal Lao kip (2026-12-10, R-024)

Two currencies added (`X-SVP`, `X-LRK`), with official dollar rates at C from four documents: the IMF's Annual
Report 1957 (p. 137), the Federal Reserve's International Finance Discussion Paper 9 (1972, p. 5; a scan), the UN
ECAFE _Economic Bulletin for Asia and the Far East_ vol. 10 no. 2 (p. 15) and the _Area Handbook for Laos_ (1972,
p. 220; a US government work). All are cited for figures and short quotes. Both countries also had free or black
markets far above these rates, which the notes give. The World Bank and BIS rows for Laos 1957–76 are excluded in
favour of the documents' round rates.

### Gibraltar's retail prices (2026-12-10, R-021)

**HM Government of Gibraltar, Index of Retail Prices calculator, October 2026**
(https://www.gibraltar.gov.gi/statistics/index-retail-prices-calculator; workbook `October 2026 Inflation
Calculator.xls`, sheet `IRP Calculator`, W7:X220). Quarterly observations in January, April, July and October,
July 1973 = 100. Licence: Crown Copyright, reuse with acknowledgement under the site's copyright terms. The annual
figure is the mean of the year's four quarters, 1974–2025, tier B, in `sources/gibraltar.ts`; Gibraltar had no price
index before. The workbook is BIFF8 (`.xls`); no reader is installed, so it was read with a short standard-library
parser.

### France 1946–49 and Israel 1952–55 (2026-12-11, R-011)

- **France:** the Federal Reserve's _Banking and Monetary Statistics 1941–1970_, table 15.24, p. 1038, added to
  `sources/fed-bms.ts`. 1946–47 at A (0.8409 and 0.8407 cents, 118.9 francs, as Clio Infra had). For 1948–49 the
  table gives an official and a free rate; the free rate is used (0.3240 and 0.3017 cents: 308.6 and 331.5 francs),
  rated B, with the official rate (202.9 to 15 October 1948; 214.1 to 16 September 1949, then abolished) in the note.
  It replaces Clio Infra's 199.6 and 237.0, which match neither. The user chose the free rate.
- **Israel:** Michaely, _Israel's Foreign Exchange Rate System_ (Falk Institute, 1971), table 4-3, p. 90: the
  formal rate for exporters and importers, each "weighted by the value of transactions carried out at each rate"
  (1952–54), and 1.800 for both in 1955. Combined, as the user chose, by the year's imports and exports in dollars
  from the UN _Statistical Yearbook 1955_, table 146, pp. 392–393 (Internet Archive copy; 1954 provisional; from
  1950, excluding pipeline exports of crude petroleum). Rated B, in `sources/israel.ts`, source `michaely-fx`. It
  replaces the IMF's 0.3596, 0.9989 and 1.80 (C) for 1952–54, and its 1.80 for 1955.

### Spain's weighted official rate, 1939–58 (2026-12-11, R-070)

Replaces the 2026-12-09 pass below. Spain's peseta per dollar for 1939–1958 is now series 26b of Martínez-Ruiz and
Nogues-Marco (2014), _Estudios de Historia Económica_ 66, appendix A.4, p. 115: the official rate "ponderado", after
Martínez-Ruiz (2003), cuadro 1.14, p. 59 (appendix A.1, p. 109). It weights the official rates in force by the basic
balance of payments, so it is the nearest thing to the rate trade paid. Tier B (a reconstruction), in
`sources/spain.ts`, source `bde-weighted-fx`, ahead of the Fed, the IMF, the BIS and Clio Infra. Each year's note
gives the single official rate (26a: 10.95 from 1941 to 1956) and the Tangier black market (26c: up to 52.52 in
1950). The user chose it on 2026-12-11.

- **What it replaced:** Clio Infra 1939–45 (B and C), the Fed's 10.95 for 1946–48 (C under `EXCHANGE_CONTROLS`, now
  removed), Reinhart and Rogoff's 30.385 for 1949 (removed), the IMF's 38.95–39.80 for 1950–56 and the BIS for
  1957–58 (C). What the IMF's figures measured was never settled.
- **1959 on** is unchanged: the rates were unified (26a = 26b = 51.07), and the BIS's 51.00 and the World Bank's
  60.00 follow.
- **The Banco de España's workbook** `SH_TC_Peseta.xlsx` ("Tipos de cambio de la peseta frente al franco francés, la
  libra esterlina y el dólar estadounidense (1880-1998)", July 2021) carries 26a and 26c, not 26b. Licence: CC BY 4.0
  (the repository record's `DC.rights`). The repository rejects scripts; the copy read is the Internet Archive's
  (snapshot 2025-01-18).
- Andorra's peseta follows at par.

### Changeover dates from laws and central banks (2026-12-10, R-005)

Seven lineage links cite the instrument or central-bank record that dates them, through `OFFICIAL` in `lineage.ts`;
each document is registered as a lineage source of its own (`lineage-<book>`), and its quote is checked with the
others. Angola's Lei 4/95 and Algeria's Loi 64-111 are scans, read by OCR. Laws and central banks' records are
official sources (A) where they fix the date and the ratio; a bank's own later history or a third party's metadata
(Albania, the Bahamas, Ghana 2007) stays B. Albania's date moves to 16 August 1965 and Algeria's to 10 April 1964.

### The Falklands and Saint Helena from the ILO yearbooks (2026-12-10, R-021)

**International Labour Office, _Year Book of Labour Statistics_**, consumer prices, general indices: the 1982,
1989–90, 1994, 1998, 2003, 2006 and 2009 editions, scanned in the Internet Archive (Index to International Statistics
microfiche; `scripts/data/sources/ilo-yearbooks.ts`). Licence: an ILO publication, used like the printed UN
yearbooks. The figures are the two governments' official indices as reported to the ILO: Stanley 1973–88 without
rent and 1990–2002 with it (break at 1990; no edition prints 1989), and Saint Helena 1981–2008. Tier B. From 1990
they match the governments' own annual means within 0.1 points a year, apart from the Falklands' 1999 rebase. The
1999 edition labels both islands' figures one year early and is not used. Transcription and checks:
[R-021/ILO-YEARBOOKS.md](investigations/R-021-economies-without-prices/ILO-YEARBOOKS.md).

The last years come from the **United Nations _Statistical Yearbook_** (same microfiche collection; licence: United
Nations publication): the Falklands' 2003 from the 52nd issue (table 33, p. 389) and Saint Helena's 2009–11 from
the 56th issue (2011, table 28, p. 283), chained at 2002 and 2008. Tier B; Saint Helena's match the government's
annual means within 0.1 points. Later issues and the _Monthly Bulletin_ carry neither island.

**Terms, read again 2026-12-25:** the Falklands' site allows "personal, non-commercial use only". Saint Helena's site and workbook state no terms, only "© St Helena Government 2025"; the user decided on 2026-12-25 to cite its
index for 2012–23 as facts, credited ([BACKLOG R-021](BACKLOG.md#r-021)).

### Italy 1895–1901 and the koruna in 1946 (2026-12-10, R-020)

**Istat, _Il valore della moneta in Italia dal 1861 al 2025_** (https://www.istat.it/wp-content/uploads/2026/07/Nota-informativa30luglio2026.pdf),
Prospetto 1, p. 2: the FOI index (households of workers and employees), 1913 = 1. Licence: CC BY 4.0. The 1861–2020
edition gives the same figures. Used for 1895–1901 only, where Clio Infra is blank, scaled to Clio Infra at 1902
(0.877); Clio's rates carry the series back from 1895, so the two blocks are now one series.

**Czechoslovakia's parity, 1946:** 50 korunas to the dollar, stated in the Constituent National Assembly on
1946-11-22 (https://www.psp.cz/eknih/1946uns/stenprot/023schuz/s023004.htm) and in force from November 1945
(Federal Reserve, _Review of Foreign Developments_ 37, June 1946, p. 6, which gives 125 on the black market in
April 1946). Tier C, as for 1947–53.

### Austria by month, 1921–24 (2026-12-10, R-029)

- **Prices:** Hubmann, Jobst and Maier, _Long-Run Consumer Price Index for Austria, 1800–2018_, replication data, version
  1 (ZBW Journal Data Archive, doi:10.15456/vswg.2020009.155049; CC BY 4.0; workbook SHA-256 `5f654691…`). Sheet
  "Monatswerte ab 1914", column D, "KHPI 26": the retail price index in crowns, July 1914 = 1, on the consumption
  scheme of 1926 (the workbook's notes; from the _Statistisches Handbuch_ of 1950, pp. 145 f.). All 48 months of
  1921–24 re-read from the cells and match the handoff. Scaled to the central bank's yearly index (`oenb-cpi`, the same
  authors); they fit within 0.03%. Tier C, as the yearly index for those years; D in fast months.
- **Rates:** _Federal Reserve Bulletin_, January 1928, p. 57, Austria column, US cents per crown, monthly averages of New
  York cable rates. Re-read from the page image: blank to June 1921, 0.1417 in July 1921 to 0.0017 in August 1922, then
  0.0014 to February 1925. Inverted. B, with a note that 0.0014 is rounded (about 69,000–74,000 crowns per dollar);
  October 1921 – February 1922 D, since Sargent (1982, table A4) is reported at 5,275 for December 1921 against the Fed's
  2,584. Sargent's chapter is behind a bot check at NBER and Young (1925) wasn't read, so that comparison is unverified.
- **Episode:** curated 1921–24, as the user decided, so months can be pinned through 1924; the period runs 1919–24.
  With the monthly prices the detector ends the fast years in 1922, so 1923's yearly price index goes from D to C.

### Sudan's current rate from the parallel market (2026-12-10, R-008)

**Rate Sudan**, `https://www.ratesudan.com/api/v1/rates` (data page https://www.ratesudan.com/en/data). Licence: CC BY
4.0, stated in the response. JSON, `access-control-allow-origin: *`, `cache-control: no-store`. The `parallel.USD`
object gives a dated `buy` and `sell` in pounds per dollar, from field informants; the site calls it indicative. The
app takes the midpoint for SDG only (`fromRateSudan`, `rates/providers.ts`), at C, when dated today or up to three
days before and the quotes aren't crossed. On 2026-12-10 it was 12,006.2 against the official 601.95; the same
response lists banks quoting 4,000–9,250. The other currencies in the feed aren't used.

### Taiwan's consumer prices from DGBAS (2026-12-10, R-023)

**DGBAS, _Time Series of Consumer Price Indices_** (https://eng.stat.gov.tw/cp.aspx?n=2327&s=2651; `cpiidx.xls` and
`.ods`, 2021 = 100). Licence: Open Government Data License – Taiwan 1.0, attribution required. Yearly index 1959–2025
in `sources/dgbas.ts`; the English and Chinese workbooks agree in all 67 years. Urban index to 1980, linked by the
publisher to the all-territory index (B); Taiwan Province only to 1970 (the table's note). Replaces the Penn World
Table deflator for 1959–79 (it rose 37.65% in 1974 against DGBAS's 47.47%) and the IMF's WEO from 1980 (49.34 in 1980
against 47.02). The deflator still covers 1951–58, chained at 1959.

### Japan's prices before 1818, and what Clio Infra's are (2026-12-10, R-067)

**Allen–Unger, Commodities (DANS edition, CC0)**, Kyoto rows from Mitsui Bunko, _Trends of Major Prices in Early
Modern Japan_ (1989), table 6, by way of Bassino's GPIH file: ten goods in silver monme, the year's mean of spring
and autumn, 1713, 1741–1762 and 1791–1871. An index weighted by group (`kyotoPrices()`), source `allen-unger-kyoto`,
chained onto Japan's series before 1818 at the geometric mean of the ratio over 1818–1870; tier D. Clio Infra's Japan
before 1871 turned out to be Osaka's white rice price alone (it matches Allen–Unger's Osaka rice year for year); its
notes now say so. The monme takes economy `JP`.

**Same day (R-068):** the index now uses every Mitsui series Allen–Unger holds, Kyoto, Osaka and Edo, with Osaka's
white and glutinous rice as a group weighted 4 (`japanPrices()`, source `allen-unger-japan`), fitted over
1741–1871 at once, so the change of goods at 1818 needs no hand-made join (the step 1817–1818 is −8%, against −22%
before). It replaces Clio Infra's rice for 1741–1870 and is scaled to the series at 1871. C from 1818, D before.
Rice alone rose 131% over 1820–1850; the basket, 59%. The ryō is left without an economy.

### Gold and silver while sterling was paper, 1797–1820 (2026-12-10, R-066)

**Tooke, _A History of Prices_, vol. II (1838)** (https://archive.org/details/historyofpriceso02tookuoft; public
domain), Tables pp. 384–385: "Price of Standard Gold in Bars per oz.", twice a year. **Cannan (ed.), _The Paper Pound
of 1797–1821_ (1919)** (https://archive.org/details/paperpoundof179700greauoft; public domain in the US and UK): the
Bullion Report p. 3 for 1806–1808 ("as high as £4") and early 1810; Cannan's introduction p. xxvii for November 1810,
August 1813 (110s), October 1814, and 1815. Every figure re-read against the page images. Source `tooke-1838`
(`sources/bullion.ts` `PAPER_GOLD`).

- **Gold:** the year's mean quotation of standard gold, ×12/11 for fine gold (**derived**), in paper pounds, at the
  pound's dollar rate that year. B with two plain Tooke quotations; C with one, an "F" quotation (unexplained on the
  page), or a Cannan or Bullion Report figure; D for 1803 and 1818 (no quotation; the mean of the neighbouring years)
  and 1813 (the August peak only). From 77s 6d in 1797 to 110s in August 1813, back to the mint's 77s 10½d in 1820.
- **Silver:** gold at Soetbeer's ratio for the year (US Mint report 1912, p. 291), C; D where gold is D. Tooke's own
  silver prices are not used: they're sparser than his gold, and the ratio keeps silver consistent with the years
  either side.

### Poland and Hungary, 1968–90 (2026-12-10, R-003)

- **Poland 1979–84:** the World Bank's official 33.20 to 113.24, against a black market "about three times the official
  rate" until 1981 and "about four times" from 1982 (World Bank 1987, vol. I p. 143). C; 1982 stays D.
- **Hungary 1968–81:** the World Bank's figures are the commercial rate (the foreign-trade multiplier); a tourist rate
  stood at half it until both were unified on 1 October 1981 (Marer 1985, p. 55). **1982–84 and 1990:** an active
  black market (Asea and Dueker 1995, p. 3; their series runs to December 1990). 1985–89 were already C (CIA Factbook).
  All C; values unchanged.

### Taiwan's multiple rates, 1950–57 (2026-12-09, R-011)

The World Bank's _Economic Report on China (Taiwan)_ (FE-11, 1959) p. 16: separate export and import rates by autumn
1950, and "a multiple exchange rate system" from 1951 "until 1958". The IMF's 1950–56 figures (10.30 to 32.28) are
import rates, so rated C through `EXCHANGE_CONTROLS`; the Penn World Table's 1957 (24.78) rated C in `pwt.ts`. Values
unchanged. 1958 stays B pending the year's schedules.

### Spain under exchange control, 1946–49 (2026-12-09, R-002)

- **1946–48:** the Fed's 10.95 is the IEME's official dollar buying rate; a black market grew beside it
  (Martínez-Ruiz and Nogues-Marco 2014, Banco de España _Estudios de Historia Económica_ 66, p. 66). Rated C through
  `EXCHANGE_CONTROLS`.
- **1949:** Reinhart and Rogoff's 30.385 is labelled official, but the same study's appendix A.4 (p. 115) has the
  official rate (series 26a) at 10.95 from 1945 to 1954 and beyond, the weighted official rate (26b) at 14.89 in 1949,
  and Tangier's market at 40.27. Kept at C with a note saying so; which rate to use is open.
- **Open:** the IMF's 1950–58 figures (39.65–39.80) aren't series 26a either.

### What kind of rate: Czechoslovakia, North Korea, Albania, Bulgaria (2026-12-09, R-010, R-014)

- **Czechoslovakia 1970–89** (`UN_FILLS`, un-ama.ts): the UN's figures are the commercial rate in every year, matching
  World Bank, _Czechoslovakia: Transition to a Market Economy_ (1991), table 3.5 (p. 151): 27.00 in 1970–71, 14.10 in
  1979, 15.05 in 1989, against an official rate of 7.20 to 5.32. The official rate was "used for statistical purposes",
  the commercial one "for all merchandise and many services transactions" (p. 54). Rates unified at 17 on 8 January 1990. Tier C kept: the parallel rate was 1.5 to 3 times the commercial one (table 3.5).
- **North Korea 1970:** the UN's 2.57 is the noncommercial rate for dealings with capitalist countries; the nominal
  rate was 1.20 (Nautilus Institute, DPRK Briefing Book).
- **Albania 1947–48:** 50 lekë to the dollar from the reform of July 1947 (Bank of Albania, _Historia e Bankës
  Qendrore_, p. 88; the BIS dates it 11 July), tier C. 1946 stays empty: its unit was the frang of July 1946, and the
  catalog's start year waits on a decision (R-014 with R-024).
- **Bulgaria 1946–47:** 286.50 at the end of December 1945 and of March 1947 (the BIS's table of official rates,
  _Federal Reserve Bulletin_, October 1947, p. 1238), replacing Wikipedia's list of pegs, which has 143.25 from March 1947.
- **The East German yearbook of 1957** gives parities against its mark and the rouble (p. 531) and the dollar at 3.33
  marks to October 1953, then 2.22 (p. 532); it prints no dollar rate for other countries. The ALK and BGO notes for
  1949 on now say their dollar rates are derived that way (about 285 leva for Bulgaria's 1.17 marks per 100 leva, so
  the 286.50 of 1946–48 is kept).

### How each source reports units (found while building M2)

`scripts/data/build-history.ts` stores every exchange rate in the currency actually in use that year. The sources follow different conventions, and each one breaks its own:

| Source     | Convention                                                                                                                                                                                                                                                                                                                         | Exceptions found by cross-checking                                                                                  |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| World Bank | Restates the past in the country's latest _national_ currency. Doesn't restate across a switch to the euro or the US dollar (HRK, ECS, SVC), but _does_ restate into the CFA franc (Mali 1984). For Guinea-Bissau before 1997 it, and the IMF, print the CFA franc's own rate, which is wrong; the BIS restates the peso properly. | Turkmenistan 1996–2001 is in TMM, not restated (fixed explicitly).                                                  |
| BIS        | Restates up to the reporting currency it names: euro members in EUR even before 1999; El Salvador still in SVC; Mauritania and São Tomé still in their pre-2018 units.                                                                                                                                                             | Sierra Leone is labelled SLL but the values are SLE (fixed explicitly).                                             |
| Clio Infra | Units of the time until 1951, then IMF IFS restated into a later national unit (see below).                                                                                                                                                                                                                                        | Portugal's pre-1952 scale disagrees with IFS and the BIS by about 10×, so its Clio series is dropped automatically. |

- **Clio Infra's unit change, explained.** Its working paper (Bosch, IISH, 2014; `Exchange_Rates_USA.docx` in the DataverseNL record) lists the source per country and period:
  - **Until 1951:** Denzel's _Handbook of World Exchange Rates 1590–1914_ and _Währungen der Welt_, quoted in the units of the time.
  - **From 1952:** IMF _International Financial Statistics_ for almost every country.

  IFS restates the past into a later national unit, but the data shows that restatement starting at two different points:
  - **1952,** for France and Finland (×100: the 1960 new franc, the 1963 new markka), Brazil (×2.75×10¹⁵), and Australia, New Zealand and South Africa (×0.5: pound → dollar/rand).
  - **1957,** for Ghana (×10⁴) and Mexico (×10³). This is when IFS's electronic annual series begin; the paper doesn't say so, but 1952–56 apparently came from printed volumes in the units of the time.

  The paper doesn't mention restatement at all; this was established from the data. `clioUnitBreaks()` undoes it: at the two switches it tests every lineage factor (±5%; rates were mostly pegged); elsewhere from 1952 it tests drops of 10× or more. An unexplained break ends that country's series, as for Bolivia 1956 and Portugal 1952. Clio is used up to 1956, which raises exchange-rate coverage for 1952–56 from about 25 to about 64 currencies.

- **IMF Exchange Rates (ER) dataset**, from the IMF's SDMX API (`api.imf.org`, dataflow `IMF.STA,ER`, `XDC_USD`, `PA_RT`, annual). It has about 160 economies from 1950 but only 6–7 for 1946–49. Its 1950–56 values follow the World Bank's convention (restated into the latest national currency: France 1950 in new francs, Mexico in MXN), except where the 1956→1957 step shows units of the time. Turkey's pre-1957 values are dropped because its restatement is split across 1957–58. Usable under IMF terms because the app is non-commercial (D11). With it, the Clio 1952–56 values for countries with no earlier Clio value (Iceland, Korea, Morocco, Poland, Israel, Peru, Bolivia, …) turned out to be IMF-restated, which Clio's break detection can't see, so they are dropped. The consistency check now judges Clio's two eras separately.
- **Mid-century currencies (added after the IMF data):**
  - CLDR has no currency for about 87 IMF territories in 1950, so their values had nowhere to go.
  - Added, with ratios checked against Wikipedia: CFA franc periods from 26 Dec 1945, East African shilling (→ KES/UGS/TZS at par, 1966), British West African pound (→ Nigerian pound at par 1958 → naira 2:1 1973; → leone 2:1 1964; → Gambian pound at par 1964 → dalasi 5:1 1971), British West Indies dollar (→ EC$ at par 1965), Jamaican pound (→ JMD 2:1 1969) and the 1944 drachma (→ GRD 1000:1 1954).
  - Trinidad's 1964 switch has no ratio in the sources checked, so par is assumed, rated D.
  - Guyana and Barbados moved via the EC dollar to their own; a link from the still-current EC dollar would wrongly make those pairs fixed forever, so they are left out.
  - Spot checks match the pegs: CFA 175/USD (2 old French francs), East African shilling 20 to the pound, BWI$4.80 to the pound, the West African and Jamaican pounds at sterling parity.
- **More mid-century currencies (second pass, checked against Wikipedia):**
  - Ghana: pound at par 1958 → cedi at 2.4 to the pound, 1965 → new cedi (ISO GHC) at 1.2 old, 1967.
  - Algeria: franc at par with the French franc → new franc 100:1, 1960 → dinar at par, 1964.
  - Bahamian pound → dollar at 7 shillings, 1966.
  - Guyana and Barbados: EC dollar → own dollar at par, 1966 and 1973. These links start from a still-current currency, so `Lineage.fixedPath` ignores them.
  - Ethiopian dollar: the English name of the birr until 1976, so the same currency.
- **Trinidad 1964 (tier A):** both sides of the switch are fixed by official instruments.
  - The British Caribbean Currency Agreement, 1964 (schedule to British Guiana's Currency Ordinance No. 8 of 1965) redeems the Board's dollars at 4s 2d each when a territory issues its own currency (art. 11(6)(b)).
  - The IMF _Annual Report 1965_, table 46 "Initial par values established, fiscal year ended April 30, 1965" (p. 107), registers the TT dollar's initial par value at 1.71429 per US dollar, i.e. 4s 2d, effective February 10, 1965.
  - The domestic par-value order under s. 23 of the Central Bank Act (made by the Governor-General in 1964–65; the Act now says "President" after the 1976 republic revision) was not found online. The only order found is the 1993 one (LN 57/1993), which moved to market rates. The Central Bank's own copy of the Act is over 10 MB, so it couldn't be fetched to check its subsidiary-legislation index.
- **Whole-area unit conventions (all sources, IFS-derived):**
  - Zimbabwe: pre-1980 rates are expressed in the 2006 Zimbabwe dollar, 1,000 old dollars (ISO 4217 Amendment 133).
  - Zambia: up to 1971 in kwacha, then restated into the 2013 kwacha.
  - Both are handled by `AREA_UNITS` in the pipeline, with notes.
  - IMF 1950–56 values are also calibrated against World Bank/BIS values around 1957–65 rather than assumed restated.
- **Defunct country codes:** BUK, TPE, ZRZ/ZRN, CSD and SUR were assigned to dead country codes (BU, TP, ZR, CS, SU), so their successor countries' data was rejected. They now use MM, TL, CD, RS and RU (RU as a proxy).
- **IMF par values for 1948–49 (added; coverage 27 → 62 currencies).**
  - Sources: the IMF _Annual Report 1949_, Appendix XVII, "Schedule of par values as of July 1, 1949", and _Annual Report 1950_, Appendix I, "Summary of exchange rate changes, September 1949 to April 1950", which gives old and new rates with announcement dates.
  - Most pars were set at the end of 1946 and held until September 1949. The 1949 report lists the only changes in between: Brazil, Colombia, the Djibouti franc, Mexico and Yugoslavia.
  - 1948 uses the par in force. 1949 weights the old and new par by days either side of the devaluation date.
  - Tier B for single-rate currencies: a par is an official rate, not an observed market average. Tier C where the IMF reports multiple rates (Costa Rica, Bolivia, Paraguay, Iran, Lebanon, Syria, Colombia): the IMF itself says such systems "may in the course of time leave the official par value with merely a nominal status" (_Annual Report 1949_, p. 23–24). The 1950 market data bears this out: Lebanon's par was 2.19 per dollar against a 1950 rate of 3.74.
  - Peru is left out: its par was "no longer used for any exchange transactions".
  - The par values sit at the lowest priority, so they never override a market-rate source.
- **Why 1946–49 is genuinely hard, and why each reason only partly holds:**
  1. _"Contemporary statisticians gave up."_ True of 1949: the UN Statistical Office declined to publish 1949 trade in dollars "because of the difficulties in establishing average exchange rates (as a result of devaluation of most major currencies outside the dollar area)" (UN, _International Trade Statistics 1900–1960_, Comtrade historical notes). **Rebuttal:** the difficulty is averaging across a mid-year step change, not a lack of rates. The IMF published the old and new pars with exact dates, so a day-weighted annual figure is well defined, if rated below a true market average.
  2. _"There were no market rates; currencies were inconvertible."_ For most of the world, exchange control meant the official rate was the only legal rate, with black markets alongside. **Rebuttal:** an official rate is still the rate a converter needs for "what was this worth at the time" in official terms. The real problem is multiple-rate systems, where no single rate applied; those are rated C with that warning rather than omitted.
  3. _"The IMF's own digital series starts in 1950."_ The IMF ER dataset has only 6–7 countries before 1950, and IFS began publishing only in 1948. **Rebuttal:** the printed annual reports hold the par schedules, which is what this fills from.
  4. _"Many countries didn't exist yet."_ Decolonisation means many 1948 currencies were colonial units (West African, East African, West Indian, Rhodesian pounds and so on). **Rebuttal:** most were pegged to sterling or the franc at fixed ratios the IMF listed, so they are among the easiest to reconstruct once the catalog has them.
  5. _"Wartime and occupation regimes had no meaningful rate."_ This one largely stands: Germany (Reichsmark to June 1948, then the occupation DM), Japan (no single rate until April 1949), Austria, Italy and Finland (no par), China (hyperinflation), and the Eastern bloc (administered rates). These are left without par-based values. Germany, Italy and Finland have market quotations from the Fed or Clio where they exist.
- **What remains missing for 1948–49 and why:** the CFA and CFP francs (tied to the French franc's multiple-rate system of 1948–49); Japan, Korea, Taiwan and China; the Eastern bloc (Albania, Bulgaria, Hungary, Mongolia, East Germany); Thailand and Pakistan (no par yet); Afghanistan, Nepal, Liberia, Macau and the Maldives (no source checked lists them). The best remaining sources are the UN _Monthly Bulletin of Statistics_ exchange-rate tables and the Federal Reserve _Bulletin_'s monthly foreign-exchange table, both print-only on FRASER or UN archives, and _Pick's Currency Yearbook_ (copyrighted) for black-market rates.
- **Federal Reserve, _Banking and Monetary Statistics 1941–1970_, table 15.24 (pp. 1035–1046), added for 1946–49.**
  - Annual averages of daily New York rates, in cents per unit, for 16 countries: Australia, Belgium, Canada, Denmark, India, Italy, Mexico, Netherlands, New Zealand, Norway, Portugal, South Africa, Spain, Sweden, Switzerland and the UK. France, Germany, Ireland, Japan, Malaysia and Austria have no usable 1946–49 annual figure.
  - Transcribed by hand from the page scans (`scripts/data/sources/fed-bms.ts`, with page numbers), because the OCR layer glues footnote markers onto numbers (e.g. "130.1687" for 30.1687 plus footnote 1).
  - Most values match Clio Infra within 0.1%, as both come from New York quotations.
  - Exceptions:
    - Italy 1946–47: the official rate was nominal, so the footnoted free-rate averages are used (they match Clio).
    - Mexico 1948: no quotations during the devaluation, so it is rated B.
    - Switzerland: about 5.6% off Clio; the Fed's official New York rate is used.
    - France: official quotes cover only part of 1948–49, so Clio is kept.
  - The Fed outranks Clio for these years. Coverage barely changes (Italy 1947–48 is new), but the values now rest on a primary source.
- **Clio Infra's blank inflation years.** Its inflation export leaves some years blank, and where the BIS covers the same years, the blanks mostly fall on 0.00% years (US 1929; Netherlands 1914, 1927, 1934, 1952, 1953). A few blanks are genuinely missing data (Belgium 1940, +11%). The paper (De Zwart, IISH, 2011) doesn't mention it. Gaps of one or two years are filled with 0%, and every year whose level depends on that assumption is rated C. This extends the US price index from 1911 back to 1720 (Clio's US series is from Reinhart & Rogoff), so USD conversions now reach the first dollar of 1792.
- **Detecting conventions:** at every redenomination with a ratio of 10 or more, the pipeline checks the data. A series that runs on smoothly was restated; one that drops by roughly the ratio is in contemporary units. This overrides the source's documented rule where the data disagrees (it did so for World Bank ZRZ→ZRN 1993).
- **Union members:** members that left a currency union restate their whole past in the new currency (Mauritania left the CFA franc in 1973). So only members still using a union currency are used for its rate.
- **Cross-check:** after normalisation, 5 currency series still disagree between sources by more than 2×. All are multiple-rate regimes or hyperinflation years (Argentina 1973–74, Hungary 1968–75, Syria 2011–16, Yemen 2018, Peru 1990). The highest-priority source (World Bank) is used, and `--all` lists every disagreement over 5%.
- **Name matching:** ICU names the deprecated codes FX and DD "France" and "Germany", which once shadowed FR in the Clio name match. Deprecated aliases are now skipped.

### Clio Infra's rates to the pound (2026-12-04)

"Exchange Rates to UK Pound" (doi:10.34894/5NLBWR, CC0), from Denzel and _Währungen der Welt_. Its working paper names each
series' quotation ("D, London on Madrid") but not its unit. `CLIO_POUND` (`scripts/data/curation.ts`) lists the years used and
those left out. They are taken to the dollar with the pound's own rate, so a conversion to or from the pound gives the source's figure.

- **Result:** 511 new currency-years for 18 currencies (1801–1918), and 80 corrected. Rated B from 1900, C before.
- **Corrected: gold and paper dollars, 1862–78.** The dollar wasn't exchanged for gold then. Our pound and US prices were in paper dollars
  (£1 = $7.49 in 1865; Officer, in the Bank of England's dataset, has $7.69), but Clio Infra's dollar rates for the guilder,
  French, Belgian and Swiss francs, mark and yen were in gold ones from 1864 or 1865. £1 of 1865 gave 18.3 guilders instead of 11.9.
- **Spain, two units.** To 1898, pesos of 5 pesetas. From 1899, pence per peso, as London quoted Madrid: a list of London rates has
  "41 5/8 41 7/8 Pence for 1 peso" (chestofbooks.com, _Money and Banking_, "Characteristics of the Chief Markets for Foreign Bills").
  Checked against the chart of pesetas per pound in Banco de España, _Estudios de Historia Económica_ 47, p. 44 (after Martín Aceña):
  within about 4%, through the peak of 1898. The Bank's own table (1880–1998) couldn't be downloaded.
- **Argentina 1906–14:** gold pesos, divided by 0.44 as in `CLIO_UNITS`.
- **Mexico 1822–53, left out:** 4.00–4.21 per pound makes the peso worth 17% more than the dollar, with about as much silver. It may be
  pence per ounce of coined pesos; no source found says so.
- **Ireland 1701–1825 (2026-12-11, R-072):** Clio Infra's yearly rate for Ireland is Irish pounds per pound sterling: 1.07–1.13
  to 1796, around the legal par of 13 to 12 (1.083), then up to 1.152 in 1803–04, when neither bank's notes were convertible,
  and back to 1.095 by 1822. It replaces the par as the Irish pound's (`X-IEO`) rate, at C, through anchors against the pound
  (`ancient.ts`, `irishExchange`), since the pound's dollar rate starts in 1789.
- **Egypt 1869–84 (2026-12-11, R-024):** pounds of 100 piastres, 0.954–0.973 per pound (the sovereign was rated at 97.5
  piastres in 1839). Used for the new Egyptian piastre (`X-EGQ`, 1834–1884), multiplied by 100, at C; the piastre is joined
  to the Egyptian pound, the official unit from 1885, at 100. Clio has nothing for 1882–83 or before 1869.
- **Portugal 1801–1831, checked (2026-12-13):** Moreira, Afonso and Martins de Sousa, "Exchange Rates During and
  After the Napoleonic Wars: the Portuguese Case", _Journal of European Economic History_ 3/2025, Table 1 (p. 167),
  give pence sterling per 1,000 réis from Denzel (2010) and from Portugal's _Balance of Trade_. Clio Infra's figures are
  0.984 of Denzel's in every year (62.09 against 63.10 in 1801; 46.58 against 47.34 in 1831, **derived**), and the
  _Balance of Trade_ runs 0–2% above Denzel. The constant factor isn't explained; the app's rate (C) is about 1.6% low
  against both. No change made. The paper's monthly London, Amsterdam, Hamburg, Paris and Madrid rates are only in
  its charts.
- **Canada 1762–1857 (2026-12-11, R-024):** Canadian pounds (Halifax currency) per pound sterling: about 1.11 at the Halifax
  rating (5 shillings currency to the Spanish dollar, 1.111), 0.87–0.95 in 1811–14, during the War of 1812, then about 1.22
  from 1821 (the sovereign rated at £1 4s 4d currency, 1.217, in 1842). Used for the new Canadian pound (`X-CAP`,
  1760–1857) as anchors against the pound, like Ireland's, at C; 1764–65 and 1794, which Clio lacks, are interpolated (E).
  Joined to the Canadian dollar in 1858 at $4 (a dollar was 5 shillings currency).
- **Canada 1760–61 (2026-12-25, R-024):** 1.111 Canadian pounds to the pound sterling, C, the Halifax par, from McCullough (1983), _Archivaria_ 16,
  pp. 83 and 85 (all rights reserved; cited as fact): the commercial rate in Quebec averaged £110.40 to £100 in 1760–1809. The par, 111.11, is used, as
  the average is over fifty years.
- **Denmark 1714–1807 (2026-12-11, R-024):** 4.75–6.76 per pound: rigsdaler courant, near its silver par of about 5.5 (4/5 of the
  specie's 25.28 g, derived; the specie's par is 4.4). Used for the new rigsdaler courant (`X-DKC`, 1713–1812) as anchors against
  the pound, at C. Joined to the rigsbankdaler of 1813 at 6, as the notes were exchanged. Nothing for 1808–12.
- **Sweden 1777–88 (2026-12-11, R-024):** 3.7–4.5 per pound, the riksdaler specie of 1777, before the riksgälds notes of 1789. Added
  to the Swedish riksdaler (`X-SER`) as anchors before its yearly rates, at C. 1789–1802 (4.0–6.4) are left out: whether
  they are banco or riksgälds isn't known (from 1803 Clio gives banco). (Filled from Edvinsson 2010 on 2026-12-24, R-024.)
- **Not used yet, with reasons:** Jamaica 1675–1840 (1.07–1.4, then 1.63–1.71 currency pounds a pound sterling: Wikipedia's
  "Jamaican pound" covers only the pound of 1840, equal to sterling, so the older unit has no quotable dates); Denmark 1814–18 (19.7 to 30.7 rigsbankdaler a pound, against 10.0 in 1819: the notes'
  depreciation after the bankruptcy of 1813, unchecked); Switzerland 1842–51 (10.9 a pound, a cantonal unit of about
  2.3 French francs, not named); Spain 1801–67 (6.1–7.3 pesos to 1846, 4.8–5.2 after: the unit changes in 1847); Russia
  1763–1838 (assignats from 1769, which the catalog doesn't separate from silver roubles); India 1819–34 (sicca or Company
  rupees, not said); and the Netherlands, Germany, Spain, France, Italy, Portugal and Sweden before 1800 (R-054).

### Old money of Austria-Hungary, Portugal, Russia and Norway (2026-12-04)

Seven currencies added and one extended, with 313 currency-years of rates. Dates and ratios are from Wikipedia, quoted.

- **Portuguese real (1430–1911):** rates 1801–1911, from milréis. Joined to the escudo at 1,000, so Portugal's prices (from 1672) carry it on.
- **Austro-Hungarian gulden (1754–1892) and krone (1892–1918):** rates from 1858, after the gulden became decimal (105 new to 100 old), to 1917.
  Clio Infra's pound rates keep to gulden until 1899. The krone leads to both the Austrian krone (primary) and the Hungarian korona.
- **Austrian krone (1919–25), schilling (1925–38), Hungarian korona (1919–26):** Clio Infra's dollar rates. Those of the collapse (`FX_COLLAPSES`)
  are rated D. 1925 (Austria) and 1926 (Hungary) mix two units and are left out. The schilling wasn't joined to that of 1945 at first (see below).
- **Imperial ruble (1704–1922):** rates 1839–1917, in silver and then credit roubles; before 1839 Clio Infra gives assignats. It isn't joined to the Soviet
  ruble, whose redenominations of 1922–24 need a source first. With no Russian prices before 1989, it converts by "convert, then inflate" or through US prices.
- **Norwegian krone:** from 1875, not 1905 (CLDR's date is independence). 1875–1913 at par with Sweden's.

### The Ottoman akçe (2026-12-11, R-041)

- **Akçe** (`X-OTA`, 1327–1687). Its first and last years from Turkish Wikipedia (CC BY-SA). **Replaced
  2026-12-13:** its silver now comes from Pamuk, _A Monetary History of the Ottoman Empire_ (Cambridge, 2000),
  tables 3.1, 4.1 and 8.2 (pp. 46, 63, 136), source `pamuk-2000`, figures cited as facts with short quotes:
  grams of pure silver at each of his dates, held until his next. C before 1586 (mostly from coins' weights, his
  note); B for the standards from mint records (1600, 1618, 1624 and 1640, held to the next figure); D for
  1624's "about 0.13 grams"; 1622–23 interpolated (E). The earlier figures, from Turkish Wikipedia's kırat and
  English Wikipedia's table after Malanima, ran 10–20% lower before 1500 and are retired.
- **Kuruş** (`X-OTK`), 1690–1843: Pamuk's tables 10.1 and 12.1 (pp. 163, 191), its pure silver at each date
  (15.6 g in 1690 to 0.53 g in 1831), tier B; table 10.1 takes in Panzac's assays. Clio Infra's yearly rates
  still come first from 1794; the silver fills 1690–1793 and Clio's gaps. 1688–89 have no value. The kuruş of
  1690 held less silver than 120 of the last akçe coins (27.6 g), so the link between them stays for reading only.
- Karaman and Pamuk (2016), Table 1, CC BY-NC-ND: still a check only.

### The Maria Theresa thaler (2026-12-11, R-043)

- **Maria Theresa thaler** (`X-ATT`, 1741–1945), source `enwiki-mtt`: Wikipedia, "Maria Theresa thaler", CC BY-SA
  4.0. 25.98 g of fine silver in 1741–49 (a ninth of a Cologne mark) and 23.39 g from 1750 (a tenth), kept by
  every restrike dated 1780; tier B. The Austrian Mint's specification of the restrike, 28.07 g at 833.3‰, 23.39 g
  fine, agrees (R-043 report). The app's years end on 23 July 1945, when Ethiopia reintroduced the birr
  (Wikipedia, "Ethiopian birr"). No link to the birr: Ethiopia's proclamation of 1945 took thalers at par only for
  sums in its laws and bought the coins as bullion at the bank's price, which hasn't been found.

### Paris's prices for the livre tournois, 1500–1797 (2026-12-11, R-046)

- **Source `allen-unger-paris`:** Allen and Unger's Global Commodity Prices (DANS edition, CC0 1.0), Paris
  commodity rows in "Paris Livra" to 1790 and francs from 1797: Hoffman, Baulant and Meuvret, Hauser, Labrousse,
  Romano and Dreyfus, Lachiver, Husson, Chabert, Singer-Kérel and the Archives nationales. D'Avenel's beef and
  wine are included since 2026-12-24 (below). Item values are per litre or kilogram on both sides of 1795.
- **Method:** `parisPrices` in `sources/allen-unger.ts`, the fit used for England and Japan: each source's good is an
  item; groups weighted grain 4, drink 1.5, dairy 1, meat 1, fuel 1, other 0.5. Francs × 1.0125 livres.
  `parisBeforeClio` in `build-history.ts` chains it to Clio Infra's France over 1798–1870 by the geometric mean of
  the ratio; by decade the two agree within 13%. C with four or more groups priced, otherwise D. 1791–1796 lie
  between 1790 and 1797 (D), as assignat prices aren't comparable.
- **Check in silver:** against England's index, Paris's prices in grams of silver fall by about half relative to
  England's from the 1580s to the 1780s, smoothly; the 1580s are high (the wars of religion).

### The Qing silver tael, and rice in Hanyang, 1739–98 (2026-12-12, R-024)

- **Silver tael** (`X-CNL`, 1644–1856), source `enwiki-tael`: the treasury tael of 37.301 g (Wikipedia, "Tael", the
  Qing definition the 1915 law kept), taken as pure silver, C (sycee's fineness varied). Sub-units from "History of
  Chinese currency": 10 mace, 100 candareens, 1,000 li.
- **Source `cheung-2008`:** Cheung, _The Price of Rice: Market Integration in Eighteenth-Century China_ (Center for
  East Asian Studies, Western Washington University, 2008), a free PDF on its repository; copyright the Center; figures
  cited as facts. Table 4.1, p. 156 (PDF page + 15), "Prices of First-Grade Rice in Hanyang, 1739-1798", taels a
  shi; every row is checked against the text layer. 1789–91 are NIL: filled geometrically between 1788 (1.67) and
  1792 (1.56) (**derived**), D like the rest (one good, one city), with a note. China's index (`CN`) 1739–98, a run of its own,
  broken at 1857. Not used: table 3.1 (Suzhou, 1706–19 and three later years, after Chuan Han-sheng) and 3.2
  (Suzhou 1781–1800 after Wang Yeh-chien, and Xiaoshan), from other studies that disagree with 3.1 where they meet
  (1786: 4.30 against 2.63 taels).
- **Checked, nothing to use:** Chou Chin-sheng, _An Economic History of China_ (Kaplan's précis translation, Western
  Washington State College, 1974), on the same repository: a narrative abridgement without price or rate tables.

### China's retail prices, 1951–58 (2026-12-12, R-019)

- **Source `tgy-1960`:** State Statistical Bureau, _Ten Great Years: Statistics of the Economic and Cultural
  Achievements of the People's Republic of China_ (Foreign Languages Press, 1960), the 1974 reprint by the Center for
  East Asian Studies, Western Washington University, a free PDF on its repository (mabel.wwu.edu); copyright the
  Center; figures cited as facts. "Commodity price index numbers" (I) and (II), p. 122 (PDF page + 17): nation-wide
  retail prices on the year before (1952: 99.9) and on 1952 = 100 (1953 103.2, 1954 105.5, 1955 106.3, 1956 106.3,
  1957 108.6, 1958 108.3), read against the page image. 1951 = 100 ÷ 0.999 (**derived**). Tier B: official, of
  prices the state set. (III), p. 123, has wholesale prices and retail prices in eight cities on March 1950, not used.
- **Use until 2026-12-13:** China's index (`CN`) for 1951–58, a run of its own between Clio Infra's 1857–1941 and
  1962 on. Replaced by the Compendium (below); kept here as a check. Its retail index moves with the Compendium's
  retail column (1953 on 1952: 103.4 against 103.2).

### China's consumer prices, 1950–77 (2026-12-13, R-019)

- **Source `nbs-compendium`:** National Bureau of Statistics of China, Department of Comprehensive Statistics, _China
  Compendium of Statistics 1949–2008_ (_Xin Zhongguo liushi nian tongji ziliao huibian_, China Statistics Press,
  2010), a scan the user supplied, without a text layer; printed page p is PDF page p + 62. Table 1-22, "Fixed-base
  Price Indices", p. 24: the consumer price index (居民消费价格指数), 1950 = 100, every year 1951–2008, read from the
  page image and by OCR (English); `pnpm data:citations` checks the rows by OCR. Official statistics, figures cited as
  facts. Tier A.
- **Checked:** its year-on-year changes 1978–1990 match BIS's (1978–85) and the World Bank's (1986–90) within 0.2
  points every year.
- **Use:** China's index for 1950–77, joined to BIS at 1978 (1978 = 144.7). One run from 1950 to today; 1942–49 stayed
  blank until 2026-12-17 (R-078, below). By the user's decision it replaces _Ten Great Years_' retail index (1951–58) and Clio
  Infra's 1962–77, which rises about 1% every year (1963 +1.2%, 1964 +0.9%) where the official index falls (−5.9%,
  −3.7%).
- **Checked, not used:** Chou, S. H. (1966), "Prices in Communist China", _Journal of Asian Studies_ 25(4), pp.
  645–663. Its tables are Shanghai wholesale prices 1949–57 (official index, 1949 = 100: 411.96 in 1950, 545.01 in 1951) and a cost-of-living ratio for 1952 and 1957 only. It has no consumer prices for 1942–50, which R-019 had
  hoped for; Chou's _The Chinese Inflation, 1937–1949_ (Columbia University Press, 1963) is the lead for those years.

### Chinese cash, 960–1912 (2026-12-12, R-043)

- **Source `peng-1994`:** Peng Xinwei, _A Monetary History of China_ (_Zhongguo huobi shi_), translated by Edward
  H. Kaplan (Center for East Asian Studies, Western Washington University, 1994), both volumes in one PDF, the
  publisher's own scan on WWU's repository (mabel.wwu.edu). Copyright the Center; figures cited as facts, with short
  quotes; the PDF stays in `.cache/books/`. Printed page p is PDF page p + 52. Its tables were read from the page
  images, the text layer jumbling two-column tables.
- **Use:** cash (`X-CNW`) to the ounce (liang, tael) of silver, the tael at 37.301 g (Wikipedia, "Tael", the Qing
  definition the 1915 law kept; Peng's table of weights gives 37.3 g for the Tang to Yuan), taken as pure.
  - Song (960–1249), pp. 427–428: Peng's own summary by half-century, 700–800 (late tenth century), rising to over
    1,000 (early eleventh), about 1,000 (late eleventh), 1,200–1,300 to 2,500 (early twelfth), 3,000–3,300 (late
    twelfth), about 3,300 (early thirteenth); each the middle of its range (**derived**), tier D. In cash as Song
    prices were written, in "reduced hundreds" (probably 77 coins to the 100).
  - Ming, p. 581, "Ming dynasty standard coin exchange prices", ounces of silver to a string of 1,000: 1.00 (1368),
    1.25 (1466), 1.42857 (1488), 3.33 market and 1.42857 official (1529; the market price used), 1.25 (1570, 1576),
    1.25–2.00 (1585), 2.00 (1589), 1.515 (1611); 1,000 ÷ ounces (**derived**), tier D. P. 594: 800 cash to the
    ounce in Beijing in 1638, 1,500–1,600 in parts of Henan and Shandong, D.
  - **Ming, von Glahn (2026-12-13), source `von-glahn-1996`:** _Fountain of Fortune_ (University of California
    Press, 1996), table 4, "Silver/Coin Exchange Ratios, 1478–1649 (coins per silver tael)", pp. 106–107, read
    from the page images; figures cited as facts. Its standard-coin column where it gives one figure or one range:
    750 (1480, "current"), 700 (1506, 1512, 1525, 1527, 1529, 1539, 1553), 550–600 (1541), 800 and 900+ (1567, two
    sources), 500 (1588, 1598), 680 (1608, market); tier D, ranges at their middle (**derived**). Years with
    several kinds of coin (1572–87) are left to Peng. By the user's decision, Peng's 1529 point (the market price,
    300 cash) is dropped: von Glahn gives 700 for standard coin that year and 300 for "good" coins.
  - Qing, "Qing dynasty standard coin market price table" (1), p. 736, 1644–1795, and (2), p. 740, 1799–1867:
    figures by year and place; each year the middle of its places (**derived**), its range their extremes, tier D.
    Capital coins at two to a standard coin (Peng's note, p. 740). Yunnan's figures, where the copper was mined, are
    left out of the middle (an inference: they run far above the rest), so 1766 and 1770 have no value. Table (3),
    p. 748: a figure a year, 1870–1907, tier C.
  - None for the Yuan (1250–1367), which used paper money; the gap is too long to join.
- **Checked against Wikipedia** ("Qing dynasty coinage", "Cash (Chinese coin)"), the first pass's source: the
  official 1,000 cash to the tael, 2,000 by 1845 (Peng's figures for the 1840s are 1,500–2,000), and 1,600–1,700 on
  the market in 1896 (Peng's table: 1,364).
- **Han and Tang, by gold (2026-12-13):** two points in gold, never joined to the silver ones. Western Han wu zhu,
  80 BCE–8 CE: 10,000 cash a catty (p. 143, which Peng dates from 80 BCE to Wang Mang; he gives 6,250 from the _Nine
  Chapters_ for earlier) of 245 g (his table of weights, p. xl, read by hand: its text layer garbles it), D. High
  Tang, 713–755: 100,000 a catty (p. 285) of 16 ounces of 37.3 g (p. 285, note 18; derived 596.8 g), D. Printed page
  p is PDF page p + 51 before the Tang plates (`peng-1994-early`). Not used: Peng's rice prices in cash for the Han,
  Tang and Song (pp. 167, 304, 420), which would need a price index in cash, and his silver equivalents for the
  Tang, which rest on an assumed gold-to-silver ratio of 1:5.

### The denarius, 107–214 (2026-12-11, R-047; replaced 2026-12-24, last section)

- **Source `uoregon-denarius`:** University of Oregon, "Fineness of denarius, 64–192" and "Debasement of the
  denarius, 193–241", an unsigned course page (klio.uoregon.edu/maps/re/debasement2.htm), read in the Internet
  Archive's copy of 2015-07-10; the site refuses every request now. Weight and fineness by reign; the figures look
  like Walker's (1976–78) surface analyses, as Harl reproduces them. Cited as facts with short quotes.
- **Use:** they read about 9 points high against Butcher and Ponting's assays (89% for 107–148, where the assays
  give 80% from Trajan's reform of 100). By the user's decision each period keeps the table's weight and change in
  fineness, scaled by 80/89 (**derived**), tier D: 107–147 2.57 g of silver; 148–160 2.42 g; 161–167 2.29 g;
  168–169 2.39 g; 170–179 2.31 g; 180–185 2.10 g; 186–192 1.98 g; 193–194 2.22 g; 195 1.78 g; 196–211 1.64 g;
  212–214 1.50 g. Then the antoninianus of 215 (Marussi), as before.
- **Checking the quotes:** the Internet Archive answered 429 to the citation checker, so the saved copy of the same
  snapshot was put in `.cache/sources/texts/uoregon-denarius.txt` through `pageText`, as the checker would.

### The silver Thai baht (2026-12-13, R-024)

- **Siamese tical (silver baht)** (`X-THS`, 1238–1902), source `enwiki-thai-baht`: Wikipedia, "Thai baht", CC BY-SA. "The baht was
  defined as 15.16 grams … of silver or gold, which was exchanged at 16:1 ratio" until the decree of 29 June 1874
  put it on silver; "Until 27 November 1902 … 15 grams of silver to the baht". Values from 1856 (the article's
  first dated standard, the peg to the Spanish dollar): 15.16 g for 1856–1873; 15 g (15–15.16) for 1874–1902;
  tier C. The catalog's years start in the Sukhothai period, which the article gives for its adoption. 8 fueang of
  8 at until decimalisation in 1897. Link to `THB` at par on 27 November 1902.

### The Hamburg mark banco (2026-12-13, R-024)

- **Hamburg mark banco** (`X-DEH`, 1619–1875), source `enwiki-hamburg-mark`: Wikipedia, "Hamburg mark", CC BY-SA.
  From 1770 the Hamburger Bank bought a Cologne mark of fine silver (233.856 g) for 27⅝ marks banco and sold it
  for 27¾: **derived** 8.427–8.465 g to the mark, the middle used, tier B. 1619–1769: a third of the Reichsthaler
  banco, held to the Bank of Amsterdam's rijksdaalder of 25.4 g, which the article says "prevailed for the next two
  centuries": 8.47 g (**derived**), tier C. Sub-units from the same article: 16 schilling of 12 pfennig. Link to the
  gold mark (`X-DEG`) in 1875: 3 marks banco to 4.5 gold marks.

### The Mughal rupee (2026-12-11, R-042)

- **Mughal rupee** (`X-INM`, 1540–1835), source `haider-2024`: Haider, "Money and the Monetary Economy in the
  Ā'īn-i Akbarī of Abū al-Fażl", _Journal of Asian and African Studies_, Supplement 3 (2024), CC BY 4.0. The rupee
  of 178 grains (11.54 g), p. 56; the British Museum's EDX/XRF assays of ten rupees of 1569–1661, 97.9–99.2%
  silver, 98.8% on average, table 5 p. 50. **Derived:** 11.54 × 0.988 = 11.40 g of silver (11.30–11.45 g), tier
  C for 1569–1661; Sher Shah's rupiya of 1540–68 at the same, tier D (no assay; Wikipedia, "Rupee" and "Mughal
  currency", for its weight and Akbar's keeping it). No value after 1661: Haider says the fineness fell in the
  eighteenth century without figures.
- A link to `INR` on 1 September 1835, for reading only: Act XVII of 1835 as quoted by Thurston, _History of the
  Coinage of the Territories of the East India Company_ (1890), p. 66 (Internet Archive
  `india.history.resource.89602`, page image read): 180 grains troy, 165 of them pure silver.
- **The Company's rupees, 1800–1835 (2026-12-13)**, source `thurston-1890`: Thurston p. 43, the Surat rupee struck at
  Bombay from 1800, "179 grains' weight, 164·74 pure"; p. 45, Madras's rupee of 1812, 180 grains with 166½ pure
  (both read from the page images; the text layer drops the point and the half). **Derived:** 10.67 g of silver
  for 1800–1811; for 1812–1835 the middle of the two, 10.73 g (10.67–10.79), both tier C. Bengal's sicca rupee
  isn't given in Thurston by weight. 1662–1799 stay without a value.

### The pound Scots (2026-12-11, R-040)

- **Pound Scots** (`X-GBS`, 1124–1707), source `enwiki-pound-scots`: Wikipedia, "Pound Scots". Pounds Scots to the
  pound sterling: 4 "by the time of James III" (his reign, 1460–1488, tier D), 5 by 1560 and 12 from 1603 (tier B),
  interpolated between (E); no value before 1460. CC BY-SA. A link to sterling at 12:1 in 1707. The merk (13s 4d)
  and the bawbee (6d from 1537) are named multiples.
- **Scotland's prices (2026-12-13), economy `GB-SCT`**, source `gibson-smout-fiars`: the Fife fiars for bear,
  pounds Scots a boll, 1556–1586 and 1619–1707, from Gibson and Smout's Scottish Economic History Database
  (University of Exeter, 1994), file "Fife Fiars, 1556 - 1814 (pt. 1)", read from the Internet Archive's copy of
  1997-05-02. The database's notes: "This online database is made freely available, with the condition that its
  use in any published work is accompanied by a reference to its URL"; the citation and the source page give it.
  The full deposit (UK Data Service SN 3302) is safeguarded, for registered users under its End User Licence, and
  wasn't used; the archived zip wasn't captured. One grain in one county stands in for Scotland's prices: C, with
  the blank years (1635–39, 1666–67, 1670–71) filled geometrically at D. Elsewhere Britain's index in Scots money
  (times the pounds Scots to sterling from `X-GBS`'s anchors) stands in: before 1556 scaled to the fiars' mean
  over 1556–60, and across 1587–1618 by a factor running geometrically from their ratio over 1582–86 to that over
  1619–23 (derived). Bear rose about 7½-fold over 1556–86 against about 1¾-fold for Britain's index in Scots
  money; the joins are no larger than a harvest's swing. A bad harvest doubles the price, so the high-inflation
  rule isn't applied to this economy. Replaces Britain's prices as a stand-in (`economyProxy`).
- National Records of Scotland, ScotlandsPeople, "Dates, numbers and sums of money" (`nrs-money`), gives the same
  1560 and 1603 ratios. Its terms allow non-commercial private study only, so it is quoted as a check, not used as
  the source.
- The flag is Scotland's saltire (public domain), first recorded c. 1542, not the United Kingdom's flag of 1707.

- **The English angel in Scots money, 1475–1555 (2026-12-24, R-040):** Cochran-Patrick vol. 1, read from the page images, over
  the angel's sterling value (Wikipedia, "Angel (coin)": 6s 8d, 7s 6d from 1526, 10s from 1550), all derived: 23s in
  1475 (p. 38; 3.45, D), 28s in a deed of 1521 (p. 67; 4.2, C), 30s in 1524 (p. 54; 4.5, C), 28s about 1539 (p. 95; 3.73,
  D, as the chronicle gives no year) and 36s in 1555 (p. 98; 3.6, C). They replace a flat 4 (E). Page 98 also prices fine
  silver at 32s an ounce, which implies a rate nearer 6; the chronicle has 24s for 1561, so it may be an error and isn't
  used. Scotland's prices before 1556 are Britain's in Scots money, so they move with these.

### The Irish pound of 1460–1826 (2026-12-11 and 2026-12-25, R-072)

- **1460–1700** (added 2026-12-25, at the user's request): Irish pounds to the pound sterling. The lineage note had
  wrongly said parity lasted from 1210 to 1701; a law of 1460 ended it.
  - **Simon, _Essay on Irish Coins_** (1749; Dublin 1810; `simon-1810`, public domain; pages read from the scan):
    1.25 in 1460 (p. 22) and 1475 (p. 28); 1.5 in 1487 (p. 31); 4/3 in 1561 (p. 37), 1562–1600 (p. 42, D: Simon's own
    rule for the reign) and 1607–36 (p. 44, a proclamation and the exchange on London); 1 in 1637–41 (proclamation of
    6 April 1637, p. 114); 13/12 in 1689 (p. 57); 14/12 in 1695 (p. 66, D: Simon "presumes" it). C unless marked.
    Ruding, _Annals_, vol. I (1840), agrees on 1487, 1606 and 1637.
  - **Clio Infra** has market rates for 1662, 1666, 1671–72, 1679–83, 1685 and 1698–1700 (1.03–1.21), unused until now.
    They contradict Simon's inference (p. 57) that the exchange was "at par in the strictest sense" from 1660 to 1689.
  - **No rate** for 1461–74 (Ireland's groat was doubled in 1467 and cut back in 1470), 1476–86, 1488–1560 (debased in
    both countries) or 1601–06 (base money: official exchange near par, cut to a third and then a quarter in 1603–05).
    1642–61, 1686–88 and 1690–94 are interpolated (E); the "gun money" of 1689–90 is not counted.
  - **Not read:** the _Irish Historical Studies_ article "The devaluation of 1460 and the origins of the Irish pound"
    (behind a login), and McCusker's _Money and Exchange_, the likely source of Clio's years.
- **Irish pound** (`X-IEO`, 1701–1825), source `enwiki-irish-pound`: Wikipedia, "Irish pound". The proclamation of
  1701 set the English shilling at 1s 1d Irish, and from 1737 the guinea passed at 21s English or 22s 9d Irish,
  "effectively" 13 Irish pounds to 12 sterling in gold and silver; merged with sterling in 1826. CC BY-SA. One point
  at the legal par, 13/12 Irish pounds to the pound sterling, tier B, for 1701–1825, and a lineage link to sterling
  in 1826 at the same ratio. Britain's prices stand in for Ireland's (`economyProxy`). Not checked: the Dublin
  exchange on London, which could move off par while the banks' notes weren't convertible (1797–1821).

### English day wages, 1351–1400 (2026-12-14, R-034)

- **Used:** Rogers, _A History of Agriculture and Prices in England_, vol. I (1866), Table IV, "Decennial Averages.
  Reaping, Mowing, Thatching", p. 321, column "Thatcher", read from the page image (the raw scan; the text layer
  garbles the fractions): 3½d (1351–60), 3½ (1361–70), 4⅛ (1371–80), 3⅞ (1381–90), 4⅛ (1391–1400); general average
  1351–1400 3⅞, 1261–1350 2⅝. Source `rogers-wages`; public domain (Toronto's scan of vol. I, Cornell's of vol. II).
- **Why the thatcher:** vols. I–II price only four kinds of labour, threshing, reaping and mowing by the piece, the
  thatcher by the day, and artisans by the day (vol. II, p. 273). No unskilled man is paid by the day. Rogers writes
  that "the thatcher should have been practically an agricultural labourer" (vol. II, p. 273). His "Help" column
  (2d to 2⅝d) is "generally a woman" (vol. I, p. 273), so it is not used; "Tiler and Man" less "Tiler" (3⅜, —, 4,
  6½, 5⅜) mixes two samples and is too erratic.
- **Rule:** the thatcher's day stands in for a labourer's, decade averages placed at the fifth year with span 5,
  as for vol. IV. **D:** a thatcher was paid above a labourer (2⅞d in 1341–50 against the statute's 1½d for a
  mason's servant), though 1391–1400's 4⅛d joins the mason's labourer's 3¾d of 1401–10 closely. Westminster's
  labourers had 3d in 1351–52 and Curtler gives 3d for 1351–1400 (REPORT.md), a little below.

### English day wages, 1401–1702 (2026-12-14, R-034)

- **What was missing:** "In days of work" had English wages only for 1342–50 (the Statute of Labourers' 1½d, D), and
  the method stopped at 1500. Clark's and Phelps Brown–Hopkins's series have no open licence.
- **Used:** Thorold Rogers, _A History of Agriculture and Prices in England_, source `rogers-wages`, public domain
  (Internet Archive, University of Toronto scans, "NOT_IN_COPYRIGHT"). Vol. IV (1882), Table II, p. 524, "Mason's
  labourer", 1401–1582, in pence a day; vol. V (1887), weekly averages, p. 673, "Labourer to artisan", 1583–1702, a
  week of six days (derived: ÷ 6; the yearly table's 8d for 1583–1615 is 4s 0d ÷ 6). Cash wages: Rogers leaves out
  men who were boarded (vol. IV p. 501). Figures read from the page images; the text layer garbles the fractions.
- **Figures:** 3¾–4¼d a day in 1401–1540 (54–64 days for a pound), 4¾d in the 1540s, 6¾d, 7½d, 8d to 1582 (30 days),
  8d to 1622, then 8.7d, 10d, 11¾d, 12d, 12.2d, 12½d, 12.2d, and 18⅜d in 1693–1702 (13 days).
- **Rule:** one `X-XWG` point a decade, hub GBP, at the decade's fifth year with a span of 5 (on a boundary year the
  earlier decade wins the tie), tier C; 1693–1702 D, as London's wages enter Rogers' averages from 1697. "In days of
  work" is offered before 1703 (spec F9, D14). 1351–1400 is interpolated (E) between the statute's 1½d and Rogers'
  3¾d; Westminster's 3d of 1351–52 suggests the jump came at once. Not used: vol. I has no labourer's column
  (only the thatcher's helper), and vol. VII (1703–1793) has entries but no averages. Evidence register:
  [R-034](investigations/R-034-english-day-wages/REPORT.md).

### English day wages, 1703–1793 (2026-12-14, R-083)

- **What was missing:** after Rogers' averages end in 1702, `X-XWG` had nothing until the US minimum wage of 2010.
- **Used:** Rogers vol. VII part I (1902, edited by his son), "Prices of Labour", pp. 493–528, same source
  `rogers-wages` (Internet Archive "NOT_IN_COPYRIGHT"; citation `rogers-1902`). The volume prints the entries with no
  averages. Entries were found with Tesseract on 450 dpi column crops (the scan's own text layer is unusable) and
  every figure was read from the page image: 453 day rates for unskilled men (men × days @ rate; a lump sum ÷ days
  where one man's), with year and place, in
  [rogers-vol7-entries.csv](investigations/R-034-english-day-wages/data/rogers-vol7-entries.csv). Women, boys,
  piecework and couples (a craftsman with his labourer) are left out.
- **Figures:** London (Westminster, building labourers) 20d a day throughout 1703–1713, 24d for a bricklayer's
  labourer; none later. Cambridge (King's College) 14d from 1704 to 1770, 16d in 1775; Oxford (All Souls) 12d in
  1710, 18–20d in 1766–67; Harting and other southern places 12d about 1706–1716. Yorkshire (Brandsby, the editor's
  addition, a weekly wage book): 6–10d in winter and 13–16d in summer in the 1740s, 12d and 16d in the 1780s.
- **Rule (derived, D):** the median day rate of each Rogers decade (1703–1712 … 1783–1793) outside London and
  Yorkshire: 13, 12, —, 14, 14, 14, 14, 16d; 1723–1732 has two entries and no point (interpolated, E); 1783–1793 has
  only Brandsby's 124 (median 16d, as the south's 1770s). London is left out as Rogers' own averages kept it out
  before the 1690s; Yorkshire's farm wages are a region's, not England's. "In days of work" is offered before 1794
  (spec D14). Not checked: Arthur Young's tours (vol. VII part II, document XI), whose scan was not read.
- **Recall:** entries were found by the word "labour" in the OCR. Some lines it misread were missed; the Brandsby
  wage book has more than were read. The medians rest on what was found.

### English day wages, 1795–1893 (2026-12-14, R-034)

- **Used:** A. L. Bowley, _Wages in the United Kingdom in the Nineteenth Century_ (Cambridge, 1900), source
  `bowley-agricultural-wages` (© Cambridge University Press; figures cited as facts, with short quotes). The fold-out
  table "Nominal weekly wages of agricultural labourers" at the end (PDF p. 167, no printed page), row "General
  Average": Bowley's average over England's counties of the ordinary weekly cash wage at each general inquiry, read
  from the page image. Section IV (pp. 25–35) explains it: drink and perquisites left out, earnings in separate
  columns.
- **Figures:** 7s 3d (1767–70, Young), 9s 0d (1795), 9s 6d (1824), 10s 3d (1832–33; the 1834 commissioners' 10s
  8d not used), 10s 3d (1837), 9s 7d (1851), 11s 7d (1860–61), 12s 5d (1867–71), 13s 9d (1879–81), 13s 4d
  (1892–93). The earnings columns (14s 6d in 1867–70, 15s 9d in 1892) are left out.
- **Rule:** one `X-XWG` point per inquiry, hub GBP, a sixth of the week a day (as Rogers vol. V), C, its span the
  inquiry's years; interpolated (E) between, and from Rogers' 1793 to 1795. 1767–70 is not added: its 14½d agrees
  with Rogers vol. VII's 14d (R-083), which covers those years. "In days of work" is offered before 1894 (spec D14).
  Farm wages stand for unskilled work, as building labourers' wages are known only for towns in this book (London 2s
  2d a day about 1778, p. 82).

### English day wages, 1953–1961 and 2009 (2026-12-14, R-034)

- **Used:** source `awb-reports`. (1) MAFF, _Safety, Health, Welfare and Wages in Agriculture_ (HMSO, 1962; the
  University of Southampton's scan, CC BY-NC-ND 3.0), Appendix VI, p. 37: "Minimum Weekly Agricultural Wage
  Adult Male Workers", each rate with its dates, 70s (March 1945) to 169s (2 January 1961), and the week's hours
  (48, 47 from 13 March 1949, 46 from 22 February 1960). Read from the page image. (2) Defra and the Welsh Assembly
  Government, _Report on Wages in Agriculture 2009_ (TSO, 2011; Open Government Licence), p. 18: "taking the rate
  for a Grade 2 Standard Worker from £6.26 to £6.40 per hour" (from 1 October 2009); p. 17 gives £244.14 for the
  standard week, 39 hours at £6.26.
- **Rule (derived):** the rate in force on 1 July of each year, eight hours at its hourly rate: 19s 3d (1953) to
  29s 4½d (1961); £50.08 (2009). C. Hansard's averages for 1945–52 stay; the report's rates differ from them by the
  timing of changes within each year.
- **Not used:** the 1999 report (Internet Archive lending copy only).

### Day wages before 1342: England 1261–1341 and Rome about 27 BCE (2026-12-14)

- **England, 1261–1341:** Curtler (1909), Appendix I, p. 348 (the table already used for 1351–1400, read from the page
  image): "Labourer per day without food", 2d for 1261–1350. One point, 1301 ± 40, D; 1342 on stays with the
  statute's point. It replaces the Byzantine wage (1092–1300, in hyperpyra) for English years from 1249, which is
  nearer.
- **Rome, about 27 BCE:** Wikipedia, "Denarius" (CC BY-SA 4.0): "a common soldier or unskilled laborer would be paid 1
  denarius/day" ("c. 27 BC"); "the gospels refer to the denarius as a day's wage for a common laborer" (Matthew
  20:2). One point, 27 BCE ± 100 years (126 BCE – 74 CE, where Harper's papyri begin), D, hub `X-XRD`.
- **Looked at, not used:** Harper's later wages (175 CE on) are in wheat, not silver, and stay out; Wikipedia's
  "Ancient drachma" gives a skilled worker's or hoplite's drachma (5th–4th centuries) and a subsistence figure, not a
  labourer's wage (but see below). Altaweel and Squitieri (2025, CC BY-SA) give wages in litres of wheat (m5/grain-wages.md §1c),
  which would need a wheat price to become money. Still interpolated: 1748–452 BCE, 428–127 BCE, 175–300 and
  302–549 CE.

- **Added the same day:** Athens after 429 BCE, a drachma a day on state projects whatever the craft (Wikipedia,
  "Economy of ancient Greece"; Thucydides' trireme crews, "Tetradrachm"), 400 BCE ± 30, D; Rome about 150 BCE, a foot
  soldier's two obols, a third of a denarius a day (Wikipedia, "Roman army of the mid-Republic", from Polybius VI.39),
  150 BCE ± 25, D. Money wages only: wheat wages turned into silver through wheat prices would repeat "in wheat".

- **Assur, about 631–612 BCE:** Radner, "Hired labour in the Neo-Assyrian Empire", _SAAB_ 16 (2007), pp. 194–195,
  LMU Munich's open-access copy (licence not stated; figures as facts, short quotes): the one Assur contract naming its
  work, a month's harvesting, pays a shekel of silver, "the bottom scale of the wages attested in the Assur material";
  caravan staff had 2–3½ shekels, "at least twice as high as the going rate for harvesting work". 30 days a shekel,
  621 BCE ± 10, D, hub `X-XBS`. Agrees with Hammurabi's law 273 (30 days a shekel).
- **The Hellenistic Aegean, 3rd century BCE:** Pakkanen (2023), author's final version (Royal Holloway repository;
  figures as facts, short quotes), p. 7: craftsmen's day wages on Delos stabilise "to 1.5–2 Attic drachmas", and he
  will "use … 1 drachma for a manual labourer" at Didyma. An estimate, not a recorded wage: 250 BCE ± 75, D, hub
  `X-XAR`. **Athens about 330 BCE:** Rasmussen, "The economy of priestly perquisites in ancient Greek cult", _C&M_ Suppl. 2
  (2024), p. 34, CC BY 3.0: "unskilled labourers were around 1½ drachmas per
  day", at the time of the dermatikon accounts (334–331 BCE). 333 BCE ± 37, D.
- **Roman Egypt, 215–259 CE:** West, "The cost of living in Roman Egypt", _Classical Philology_ 11 (1916), p. 297,
  public domain (JSTOR Early Journal Content, Internet Archive `jstor-261854`): a bricklayer's assistant earning 2
  drachmae a day in 215, "an amount that is paid to an ordinary laborer in 258/59". Half a denarius at Harper's four
  drachmai to the tetradrachm and a tetradrachm to the denarius: 2 days a denarius, 237 CE ± 25, D, hub `X-XRD`. West's table (p. 304) adds "178/9 A.D. laborers per day 8 ob." (B.G.U. 359), after Harper's wages end in 174: 3.5 days a denarius at 28 obols to the denarius, 179 CE ± 12, D. The Edict's 25 denarii (301) now stand in denarii too, the same in silver, so 192–211 and 263–300 are joined (E). Anchors are joined only within a hub, and `build-history` now sorts each series' anchors by year (`anchorAt` relies on it; X-XWG's were out of order), with a check in `data:validate`. In silver these wages run 0.66 g a day in 179, 0.55 g in 237 and 0.07 g in 258, where the denarius's silver (Estiot and Mairat) had collapsed while Egypt's wages in drachmas had not; against wheat (16–20 drachmae an artaba, West p. 297) 2 drachmae is an ordinary day. West's 4th-century wages (200 talents a month) and his 4 keratia a day under
  Anastasius (wages at the building of Dara, "said to be extremely high") were not used; nor was a thesis's "around 1
  solidus per year" for 5th–6th-century Egypt (Borek, Queen's, citing Johnston and West 1949), a tenth of Morrisson and
  Cheynet's 10 nomismata a year. Late Rome, 302–549 CE: see Banaji below.
- **The Persian empire about 500 BCE:** Wikipedia, "Achaemenid coinage" (CC BY-SA 4.0): the daric "represented
  initially about 1 month of a soldier's wage". 30 days a daric, 475 BCE ± 25, D, hub `X-XPD`; a daric was 25 Attic
  drachmas, so near Athens' drachma a day.
- **Babylon, 1749–1626 BCE:** Farber, _An Examination of Prices and Wages in Babylonia, ca. 2000–1600 B.C.E._
  (PhD, Chicago, 2021; free download, © the author; figures as facts, short quotes), Table 4.2-7, pp. 155–156: the
  mean silver wage of independent workers hired by the month, by reign, in shekels a year (a month's shekel shown as
  12, p. 151): Samsu-iluna 5.18 (4 texts), Abi-ešuh 16 (1), Ammi-ditana 10.67 (3), Ammi-ṣaduqa 9.20 (5). Days a shekel
  = 360 / wage (derived, 30-day months): about 70, 22, 34 and 39. D, hub `X-XBS`. Before Hammurabi he has only seven
  texts, and the law codes' baseline is already the Hammurabi point.
- **Babylonia, 610–501 BCE:** Jursa, "Labor in Babylonia in the first millennium BC", in _Labor in the Ancient World_
  (2015), pp. 349–360, read from a copy in the user's cache (© the author; figures as facts, short quotes). Heavy
  full-time hired work paid 2 to 5 shekels a month before Darius, far above the "iconic" shekel a month, which "is
  never paid for a full-time occupation involving heavy, or even just continuous labor (in contrast to guard or
  shepherding duties, for example)". For lighter work, as the other points measure: 610–539 BCE at a shekel a month,
  with Uruk's silver "rations" for unskilled temple labourers (1.5 shekels in 593–581 BCE, then 0.75 to 1 to the end
  of Nabonidus): 30 days a shekel (20 to 40), D, hub `X-XBS`. 538–501 BCE has no such figure: Darius' heavy hired
  work, 5 shekels for private building (7 to 10 for corvée abroad and soldiers), 6 days a shekel (3 to 6), D.
- **Late Rome, 302–549 CE:** Banaji, _Agrarian Change in Late Antiquity_ (OUP, 2001), p. 66, read from a copy in the user's
  cache (figures as facts, short quotes): casual labour at 400 to 650 drachmas a day in 314 (CPR VIII 22): 100 to
  162.5 denarii, 314 ± 4, D, hub `X-XRD`; and casual urban workers "in the Byzantine period" usually at "1 keration per
  day": 24 days a solidus, 315–549, D, hub `X-XRS`, near Morrisson and Cheynet's 25 from 550 (his sources are of the 6th
  and 7th centuries). 302–309 is joined to the Edict (E). Not used: his 3 solidi a year for a goldsmith's helper (588)
  and 5 folles a day (7th century), both later than the gap.
- **1625–632 BCE, a convention (decided by the user, 2026-12-14):** wages in Kassite Babylonia and Middle Assyria
  were mostly in barley, and money often gold, tin or lead. The traditional norm stands in: "one kurru = one shekel of
  silver being the most commonly cited 'ideal' monthly wage" (Jursa 2015, p. 365), Farber's baseline of "one shekel
  silver or 1 gur barley per month (based on the Hammu-rabi and Ešnunna law codes)" (p. 202). 30 days a shekel, E,
  hub `X-XBS`, so every year back to 1849 BCE now gives a result.
- **538–501 BCE (decided by the user 2026-12-14):** Cameron, _Persepolis Treasury Tablets_ (OIP 65, 1948, ISAC's
  free PDF; figures as facts, short quotes), p. 36: under Xerxes (482–466 BCE) the lowest-paid workmen had ½ shekel a
  month in silver, which "doubtless represents only one-third of the total payment with the balance having already
  been paid in sheep or wine" (elsewhere "one-half of the total wages paid"): about 1 to 1.5 shekels in all, 24 days
  a shekel (20 to 30), E, hub `X-XBS`, in place of Jursa's heavy work under Darius. The scan's OCR garbles the
  fractions, so the wage rows are cited with `read()`.
- **Today, 2010–2025 (changed by the user 2026-12-14, R-035):** eight hours at the UK's national minimum wage for
  adults in force on 1 July (£5.80 in 2010, £8.72 in 2020, £12.21 in 2025; £12.71 from April 2026), GOV.UK's rates
  page (OGL v3.0) and its Internet Archive copies of December 2014 and January 2019, B, in pounds; in place of the US
  federal minimum ($7.25).
- **The shekel from 2600 BCE (2026-12-14):** Englund, "Accounting in proto-cuneiform" (2011, author's copy on
  CDLI), p. 44: value equivalence "was a secure element in Babylonian accounting by at least the time of the sales
  contracts of the Early Dynastic IIIa (Fara) period, c. 2600 bc"; Gelb, Steinkeller and Whiting, _Earliest Land Tenure
  Systems in the Near East_ (OIP 104, 1991, free PDF from ISAC), pp. 48–49: a kudurru dated "Fara or the earlier phase
  of the Pre-Sargonic period" with "10 shekels of silver (as its price)". `X-XBS` now starts in 2600 BCE. Wages
  2600–2101 BCE carry Ur III's 60–90 days a shekel back, E. Not further: Englund, p. 33, finds "no clear evidence in
  the archaic texts of the use of weights, nor any evidence that silver was in any way used in early households" in
  the manner of later centuries, so before about 2600 BCE there is no silver money to convert.
- **Barley before Babylon's prices, and a ration before silver (2026-12-14):** `X-XBL` gains a silver price from
  2600 BCE: the Ur III norm, "A shekel of silver (ca. 8.33 g) fetched 300 liters of barley" (Englund, "Equivalency
  values and the command economy of the Ur III period", 2012, p. 427, author's copy on CDLI), 2.78 g a hectolitre
  (derived): D under Ur III (2100–2004 BCE), E for 2600–2101 and 2003–583 BCE, as Gelb et al. (p. 100: "the standard
  ratio of barley to silver in this period is 1 bushel of barley = 1 shekel of silver") and the law codes' shekel or
  gur a month (Farber, p. 202) keep it. Before silver was money, 3300–2601 BCE, a day of work is a labourer's daily
  ration of barley, `X-XWG` with hub `X-XBL`: Englund 2011, p. 45, reads the bevelled-rim bowl as "a standardized daily
  ration" and N1 as "one month-ration for one labourer"; "Most BRBs hold 0.78–1.21 litres" (Wikipedia, "Bevelled rim
  bowl"), so 83–128 days a hectolitre, about 100, E. A ration, not a wage: Ur III's hired men had 3 to 5 times as
  much, so the series steps at 2600 BCE. "In days of work" now reaches 3300 BCE, through barley only.
- **The older debens (2026-12-14):** `X-EGB` from 2700 BCE (the Old Kingdom, Wikipedia "c. 2700"): "copper deben,
  with a value of c. 28 grams, has been identified for the Middle Kingdom" (Rademakers et al., p. 29), and a Second
  Dynasty weight from Buto gives "a unit of 29 grams" (Wikipedia, "Deben (unit)"); 28 g (27–29) at the New Kingdom's
  1:100 carried back, E: the same page says "There is no earlier evidence that would enable us to compare the relative
  value of copper to either silver or gold." New, `X-EGG`, the gold deben of about 13.6 g ("Stone weights from the Old
  Kingdom have been found, weighing about 13.6 g", Wikipedia), 2700–1551 BCE, in silver at Egypt's gold:silver ratios
  before 1100 BCE: Ross and Bettenay, "Gold and Silver: Relative Values in the Ancient Past", _Cambridge Archaeological
  Journal_ 2023 (CC BY 4.0), p. 411, "exceptionally low values for Egypt across almost 2000 years (maximum 3.3)", and p.
  414, "a local peak GSR value of 3.33"; Haring's 2 for the New Kingdom as the low end. 2 to 3.33, geometric mean 2.58,
  about 35 g of silver, E. Haring's note that earlier lists put silver before gold, which may mean it was dearer, is
  in the note. Ross and Bettenay, p. 406, also date silver's role "as a dominant measure of value (together with grain)
  from about 2600 BCE", cited for the shekel's start. Nothing earlier: Gelb et al., p. 31, find that the earliest
  kudurrus (Uruk III to Early Dynastic I–II, before about 2600 BCE) have no terms for buying, selling or price and,
  "with one or possibly two exceptions, these texts do not record any numerals and signs for commodities (such as
  silver, barley, oil, wool, etc.)". One exception, the Blau Plaque (ED I–II), lists "2 KUG.NA", possibly two minas of
  silver among a dozen goods, in a text Gelb doubts is a sale. The shekel starts at 2600 BCE.
- **The deben, `X-EGB` (2026-12-14):** the New Kingdom's copper deben, 1550–1070 BCE: about 91 g (Wikipedia, "Ancient
  Egypt"; 90–95 g in Rademakers, Odler and Auenmüller, "Copper-based metallurgy", _UCLA Encyclopedia of Egyptology_
  2024, CC BY, p. 29). Valued in silver at 1:100, "averaged" from texts (Rademakers, p. 29; Haring, "Economy", _UEE_
  2009, p. 8), and 1:60 "towards the end of the 20th Dynasty" (Haring), taken from 1100 BCE as neither gives a year: D.
  Both UEE entries were read in the user's browser (eScholarship refuses scripted downloads), so their quotes are
  `read()` citations, not checked by `data:citations`. The earlier debens (13.6 g gold, 27–29 g copper) were not added at first (the copper one was later, above):
  Rademakers, p. 29: "There is no earlier evidence that would enable us to compare the relative value of copper to
  either silver or gold." Days of work for the deben come through silver from Babylonia's wages; Egyptian wages are
  R-087.
- **2100–1850 BCE:** Ur III, 2100–2004 BCE: Cripps, "The Structure of Prices in the Neo-Sumerian Economy (I)",
  _CDLJ_ 2017:2, §8.3.6 (CC BY 4.0): "One third of a shekel would hire one guruš for 20-30 workdays (Englund 2012b:
  129)": 60 to 90 days a shekel, D, hub `X-XBS`. 2003–1850 BCE: the Laws of Eshnunna (about 1792 BCE), law 11, "wages
  of a hired man at 1 shekel silver per month" (Farber 2021, p. 18): 30 days a shekel, E (later than the years it
  stands for). Wages now reach 2100 BCE, the shekel's first year in the catalog.
- **Looked at, not used:** a legionary's pay (Caracalla's article: 500 denarii a year before about 212 CE, 675–750
  after) is about four times Harper's Egyptian labourer, so it can't stand for unskilled work as Polybius' soldier does;
  Morrisson and Cheynet's wage tables (2002) begin in the 6th century.

### English day wages, 1962–2008: the Wages Board's own tables (2026-12-14, R-084)

- **Used:** two spreadsheets of the Agricultural Wages Board for England and Wales, released in reply to the Freedom
  of Information request "History of Agricultural Wages" on WhatDoTheyKnow: "1960 1979 Minimum Rates" (response
  120511; the adult male, later "Ordinary", weekly rate and overtime rate by year of award, 1962–1979) and
  "Spreadsheet of rates 1" (response 120486; every award 21.01.80 to 01.10.09 with its date: "ORDINARY" to 1999,
  "STANDARD RATE" 2000–04, "GRADE 2 - STD WRK" from 2005). WhatDoTheyKnow shows a bot check, so the user downloaded
  them to `.cache/books/grade-2-worker-awt-1960-1979.xls` and `…-1980-2010.xls`; read with a standard-library BIFF
  reader (nothing in them run). Crown copyright, released under FOI; figures cited as facts. Source
  `awb-foi-rates`, C.
- **Checked against what we had:** every figure agrees: 190s and 202s (Hansard 1966), 216s from 6 February 1967
  (Hansard), 231s (Hansard 1969), £21.80 (Hansard 1974), £64.00 (1981), £70.40, £75.40, £79.20 and £82.80 (Hansard
  1985), £145.09 (RP 95/7), £160.85 (RP 97/133), £166.08 (the 1998 report), £5.74 and £6.26 an hour (2007, 2009).
- **Added:** the rate in force in July (the award's year where only that is given) for 1962 (169s, from the 1962
  report: the table's 183s for 1962 came after September 1962), 1966–68, 1970–73, 1975–80, 1985–94, 1996, 1999–2006
  and 2008; 2000 replaces a member's speech (D). 1963 is left out: 183s or 190s, the award dates unknown.
- **Hours:** 39 from 1991 (the table's footnote "1991 - 39 Hour Week"); 40 for 1974–1990 (Hansard 1974 and 1981);
  otherwise derived as week ÷ (overtime ÷ 1.5), which reproduces every known week (46 in 1962, 45 in 1963–65, 44 in
  1968, 40 in 1985, 39 in 1991) and gives 44 for 1966–67, 43 for 1970, 42 for 1971–73. It fails for 1976–78
  (overtime not raised with the rate), where 40 is used.

### English day wages, 1998: the Wages Board's report (2026-12-14, R-084)

- **Used:** MAFF and Welsh Office, _Report on Wages in Agriculture, 1 January to 31 December 1998_ (The Stationery
  Office, 1999), Appendix II, p. 25, "Minimum rates of pay in force in 1998 for full time and part time standard
  workers", column "Basic Pay": £160.85 a week (20 and over) to 6 June 1998, £166.08 (19 and over) from 7 June 1998
  (Order 1998 AWB No. 1, Appendix III, p. 27). A lending copy in the Internet Archive (`reportonwagesina0000fish`),
  borrowed by the user and read in their browser by the windows-chrome worker; cited with `read()`.
- **Hours:** the report gives none. 39, as in Research Paper 95/7 (1995); £160.85 ÷ 39 = £4.124, the £4.12 an hour a
  member gave on 9 March 1998, which this replaces (D → C). 1998 is eight hours at £166.08 for 39 hours.
- **Not there:** no table of earlier years' rates. The 2012 report (in `.cache/books/`) has none either.

### English day wages, 1995 and 1997: House of Commons Library (2026-12-14, R-084)

- **Used:** Research Paper 95/7, _A Minimum Wage_ (17 January 1995): "This sets a minimum wage (currently £145.09
  for a 39 hour week) for farmworkers". Research Paper 97/133, _National Minimum Wage Bill_ (4 December 1997), p. 23:
  "the basic hourly rate it now sets for full time standard workers aged 19 or over is £4.12 an hour" (footnote:
  Agricultural Wages Order 1997 (No. 1), 1 June 1997). Open Parliament Licence. researchbriefings.files.parliament.uk
  refuses scripts, so both were read in a browser (the windows-chrome worker) and are cited with `read()`, not checked
  by `data:citations`. Under `hansard-agricultural-wages`, C; eight hours at 145.09/39 and at £4.12.
- **Searched without a rate:** SN06897 (NMW historical background), RP99/18, SN03339 (agricultural statistics, no
  wages); the Library's site search and DuckDuckGo for Wages Councils (1992–93), low pay and agricultural wages. No
  Library paper has a series of the Board's rates, and none covers 1962–68.

### English day wages, 1351–1400: Curtler's labourer (2026-12-14, R-085)

- **Used:** Curtler, _A Short History of English Agriculture_ (Clarendon Press, 1909; Toronto scan, public domain in
  the US), Appendix I, "Labour", p. 348, column "Labourer per day without food": 3d for 1351–1400 (2d for 1261–1350,
  4d for 1401–1540). Read from the page image. Source `curtler-wages`; one point, 1375 ± 25, D (a period summary of
  earlier compilations).
- **Decided by the user:** Curtler's labourer replaces Rogers vol. I's thatcher (3½d to 4⅛d by decade), which stood
  in from 36a535c; the thatcher's averages stay in the note as a check. Westminster's labourers had 3d in 1351–52.

### English day wages, 1915–1920 (2026-12-14, R-034)

- **Used:** Bowley, _Prices and Wages in the United Kingdom, 1914–1920_ (Clarendon Press for the Carnegie
  Endowment, 1921; University of Toronto scan, public domain in the US; figures cited as facts), Table LXV, p. 172,
  "Average weekly wages (including allowances)" of ordinary farm labourers in England and Wales: 16s 10d (July
  1914), 18s 10d (April 1915), 23s 6d (January 1917), 31s 9d (August 1918), 38s (May 1919), 42s 9d (May 1920), 46s 9d
  (August 1920). Read from the page image. Source `bowley-war-wages`.
- **Rule:** a sixth of the week, one point a year for 1915, 1917, 1918, 1919 and 1920 (May), C. July 1914 is left
  out: it counts allowances, the 1913 point (Board of Trade, cash) does not. August 1920's 46s 9d agrees with the
  minimum of 46s 7d in June 1921 (Hansard).
- **Corroboration, not used:** the Selborne committee (Reconstruction Committee, Agricultural Policy
  Sub-Committee, Part I, 1918, Southampton scan) gives "an average cash rate of wages in 1907 of 14s. 9d. in
  England", against 14s 6½d for 1907 from the Board of Trade's index chained to Bowley (1900); and "the commonest
  rise" by January 1916 of 4s or 5s.

### English day wages, 1964–1965; the 1914–20 and 1962–68 gaps (2026-12-14, R-034)

- **Used:** a minister's written answer (Hansard, 8 February 1966, cc49–50W): "£9 10s. for a standard week of 45
  hours until 3rd January, 1965, and £10 2s. from 4th January, 1965". Eight hours at the hourly rate, C: 33s 9½d
  (1964), 35s 11d (1965).
- **Searched, nothing more:** the agriculture ministers' yearly pages on api.parliament.uk for 1961–68 (Soames,
  Vane, Scott-Hopkins, Peart, Mackie, Hoy, Cledwyn Hughes) and 1914–20 (Prothero, Griffith-Boscawen, Roberts):
  answers on earnings and payments in kind, and the 6s rise of February 1967 without the rate. Prothero's 25s of
  1917 (5 March 1917) is the floor the Corn Production Act was to set, not a rate paid, and is left out.
  1914–1920, 1962–63 and 1966–68 stay interpolated.

### English day wages, 1982–1984 (2026-12-14, R-034)

- **Used:** a minister's written answer (Hansard, 4 March 1985, cc388–9W, api.parliament.uk), Table 2: "Statutory
  minimum wage at June" for "ordinary" hired regular whole-time men in England and Wales, £58.00 (1980), £64.00
  (1981), £70.40 (1982), £75.40 (1983; £79.20 from 1 September), £82.80 (1984, from 3 June); Table 1: standard
  weekly hours 40. Eight hours at the hourly rate, C. It replaces the 1983 speech below (£1·89, which agrees:
  £75.40 ÷ 40 = £1.885).
- **Searched, nothing more:** every written answer on farm wages, farm workers or the Wages Board in 1982–99 listed
  on the yearly pages of 13 agriculture ministers and 6 members who asked about farm pay (about 100 answers,
  api.parliament.uk/historic-hansard/people/…). No other gives the minimum; a request of 28 July 1989 to update the
  1985 table was refused "at disproportionate cost".

### English day wages, 1983–2007 (2026-12-14, R-034)

- **Used:** Hansard as TheyWorkForYou republishes it (hansard.parliament.uk answers scripts with HTTP 403; a
  read-only search in a browser found the passages, and `pnpm data:citations` checks them on TheyWorkForYou).
  Source `hansard-agricultural-wages`. Hourly minimum rates in England and Wales: £1·89 for full-time workers
  (Joan Maynard, 18 February 1983, c640); £4.12, "the permanent full-time rate" (Philip Hammond, 9 March 1998,
  c149; Tim Boswell, same debate: "It is £4.12; I checked the order."); £4.57, "the standard agricultural adult
  hourly rate" (Gavin Strang, 28 June 2000, c1017); grade 2, £5.74, in a minister's written answer of 29 September
  2008 (c2305W), a table of "the last full AWO year (October 2006-September 2006)", the second year a misprint.
- **Rule (derived):** eight hours at the hourly rate. The three speeches are D (members, not ministers, though they
  agree with one another and with the trend); 2006–07 is C. Years between are interpolated (E).
- **Left out:** Angela Eagle (minister), 16 July 1997, c326: "£4.20 an hour for ordinary labourers", against the
  £4.12 that two members read from the order in 1998. Weekly figures without hours (£89 in 1986, £120 in 1990,
  "around £155" in 1996) and a "£2·30 or £2·36" of 1987. 2008–2009 has no figure; the US minimum wage takes over
  in 2010.

### English day wages, 1921–1981 (2026-12-14, R-034)

- **Used:** ministers' answers in the House of Commons (Hansard, api.parliament.uk; Open Parliament Licence v3.0),
  source `hansard-agricultural-wages`, each a `DOCS` entry whose quote `pnpm data:citations` checks: the average
  minimum weekly wage of ordinary adult male farm workers in England and Wales.
- **Figures:** 46s 7d (14 June 1921); 31s 8d (8 December 1927; 17 November 1930); 1935–39 31s 8d, 32s 1½d, 33s 1d,
  34s 5½d, 34s 8½d and 1945–49 68s 9d, 74s 2d, 82s 8d, 90s, 93s (16 November 1950, "average of county rates" to
  1939); 97s 3d (June 1950–May 1951) and 105s (1951–52, provisional) (12 December 1952); £11 11s for 44 hours
  (22 January 1969); £21.80 for 40 hours (29 January 1974); £64.00 for 40 hours (7 December 1981).
- **Rule (derived):** a day is a sixth of the week, as before 1914, or eight hours at the week's hourly rate where
  the answer gives the hours (1969 on), as for the US minimum wage of 2010 on. One `X-XWG` point a year, C: a minimum,
  below earnings (1968: earnings £15 13s 9d against the minimum £11 11s, same answer). Years between answers are
  interpolated (E); the 1952–69 gap spans the change from a sixth to eight hours.
- **Disagreement noted, not used:** the answer of 8 March 1928 compares 31s 8d with "the estimated weekly wage of
  18s. in 1914"; the Board of Trade's index chained to Bowley gives 15s 7d for 1913. The 1914 figure is an estimate
  of a different measure; it stays out.
- **Not found:** 1914–1920 (the wartime board's rates), 1953–1968 and 1982–2009. hansard.parliament.uk refuses the
  bot (HTTP 403); the later answers would need it or another source. The 12 April 1972 figure (£16.20) is a
  backbencher's, not a minister's, and is left out.

### English day wages, 1894–1913 (2026-12-14, R-034)

- **Used:** the Board of Trade's _Seventeenth Abstract of Labour Statistics of the United Kingdom_ (HMSO, 1916; the
  University of Southampton's scan on the Internet Archive), source `bot-agricultural-wages` (Crown copyright
  expired; the scan is CC BY-NC-ND 3.0; figures cited as facts). P. 67, "Index numbers of wages and earnings of
  agricultural labourers, 1880–1913", column "England and Wales: weekly rates of cash wages of ordinary labourers
  (156 farms)", 1900 = 100, end of year; 1913 from 135 farms. Read from the page image.
- **Figures:** 92.6 (1894) … 100 (1900) … 103.2 (1911), 104.9 (1912), 109.0 (1913).
- **Rule (derived):** a week is Bowley's 13s 4d of 1892–93 times the index over its 1892–93 mean (93.45); a day is a
  sixth: 26.4d in 1894, 28.5d in 1900, 31.1d in 1913. One `X-XWG` point a year, C. Where the two overlap they
  differ: from 1880 to 1892–93 the index rises 1%, Bowley's averages fall 3%, so the level is good to a few per
  cent. "In days of work" is offered before 1914 (spec D14). Not found: the Department of Employment's _British
  Labour Statistics: Historical Abstract 1886–1968_ (1971), which would carry it on, is only a lending copy on the
  Internet Archive.

### Wheat: filling 1236–1259, 1161–1227, 1–24 CE and the New Kingdom (2026-12-14)

"In wheat" (`X-XWT`) had points for 404 BCE ± 10, 25–674 CE, 794, 800–1070 and from 1260. Added, in
`scripts/data/sources/allen-unger.ts` (`clarkWheat`) and `ancient.ts` (`hyperpyronWheat`, `harperEarlyWheat`,
`egyptWheat`). Coverage now (anchors join only within a hub and 100 years): 1550–1070 BCE, 415–395 BCE, 1–674 CE,
794, 800–1070, 1161–1227 and from 1236.

- **Clark's wheat, 1208–1235 (2026-12-14, R-088, the user's decision):** Gregory Clark, "England prices and wages
  since 13th century" (GPIH, reformatted by P. H. Lindert, 10 April 2006), main data sheet, series 75, "Wheat s/bu",
  his years 1209–1236 (20 prices). No licence is stated: not on GPIH's pages, not on Clark's data page
  (faculty.econ.ucdavis.edu/faculty/gclark/data.html), and his working paper "Markets and Economic Growth: The Grain
  Market of Medieval England" prints only figures. The user chose to cite the yearly prices as facts. Read with a
  BIFF reader written for the purpose (no package installed); where the file and Allen–Unger overlap (1237–1262) every
  value is the same. Allen–Unger count 1.3506 g of silver a penny for all of Clark's English years to 1262 (their
  standardised value ÷ his × 35.239, derived), used here too; then ×12 (shillings), a year earlier and ×1.0706, as for
  1236–1259. C, `gpih-clark-wheat`. England's points in silver now fall between the hyperpyron's of 1170 and 1227,
  so their E join (1171–1226) is lost except 1227 itself.
- **Dyrrachion's 1227 ceiling taken out of the wheat series; 1228–1229 joined (2026-12-15, R-088):** with England as
  wheat's region from 1177 (one region per era), Morrisson and Cheynet's Venetian ceiling at Dyrrachion (⅐ to ⅛
  hyperpyron a modios, D) sat between Clark's English prices of 1226 and 1230 in another hub and kept them from
  joining. It is no longer a point; 1227–1229 are joined between 1226 and 1230 (E).
- **Harper's solidus-era wheat restated in gold; 675–698 joined (2026-12-15, R-088):** E for the joined years.
  Harper's sheet "4" (prices from 370 to 650, artabas a solidus) is headed
  "Silver_grams_per_hectoliter_(all_use_4.51_gram_solidus_and_14.4:1_exchange_rate)": his silver figures there are
  gold prices at his own ratio. His quarter-century groups from 375 (all from that sheet) are now stated in gold
  (hub XAU), multiplying hectolitres an ounce by 14.4, which undoes his conversion and adds nothing. 650–674 then
  joins Ashtor's dinar prices from 699 (both gold, one region, Egypt), so 675–698 is joined (E). Before 650 silver
  money still converts, through the app's price of gold in silver; after 650 that price ends, so in 651–674 gold
  money (the solidus) now reaches wheat and silver money (the hexagram, the Arab-Sasanian dirham) no longer does.
- **Wheat in England, 1177–1185, from the Pipe Rolls (2026-12-15, R-088):** D. The Pipe Roll Society's editions of
  Henry II's rolls (vols 26–30 and 34, 1905–1913, public domain; archive.org's text) record the Crown's purchases of
  wheat by the seam, most of it sent to Ireland. The wheat-only purchases with their sums: 1176–77, 500 seams for
  £29 19s 1d, 300 for £18 8s 4d, 1,800 for £75; 1177–78, 200 for £13 18s 8d; 1178–79, 200 for £20, 100 for £10, 300
  for £35; 1179–80, 140 seams of seed wheat valued at £10 10s in the old money, 200 for £30; 1180–81, 20 for 30s;
  1184–85, 16 of seed wheat for 45s 4d. Purchases in one sum with bacon, oats or a ship are left out; vol. 25
  (1175–76: 20 seams for £4, a gift) is not used, so that 1176 stays Byzantium's. Each year (ending at Michaelmas)
  takes the median a seam: 14.4, 16.7, 24, 27, 18 and 34 pence; at a seam of 8 Winchester bushels and Allen and
  Unger's 1.35 g of silver a penny, as for Clark's prices, 6.9–16.3 g of silver a hectolitre (derived), rising
  towards Clark's 14.0 g in 1208, as the English inflation of 1180–1220 would have it. England is wheat's region
  from 1177. Not found in the open volumes: 1182–1184 and 1186–1190 (vols 31–32 and 37 have no wheat-only purchase;
  vols 36 and 38 could not be downloaded, and Richard I's rolls from 1191 are lending-only on archive.org). The
  years to 1208 are joined (E).
- **Byzantine wheat joined in gold over 1074–1169 (2026-12-15, R-088):** E. The Miletos price of 1073 (in the
  nomisma) and the hyperpyron's prices of 1170, 1176 and 1227 are now stated in gold (hub XAU), each at its coin's
  gold in that year from the app's own standards (the 1072–1078 nomisma, the hyperpyron of 1092–1203 and after), so
  converting from the coin gives the same result as before at those years. Both coins are gold and the region is one
  (Byzantium), so 1074–1169 is joined between them (E) without a gold:silver ratio. Silver still has no price in gold
  for those years, so conversions from silver money there give no result.
- **Wheat in Umayyad Egypt, 699–799, from Ashtor (2026-12-15, R-088):** E. E. Ashtor, _A Social and Economic
  History of the Near East in the Middle Ages_ (Collins, 1976), read from the page images of the archive.org lending
  copy through the user's loan (it is not openly available; his 1969 _Histoire des prix et des salaires_ is not online
  at all). P. 93's table, "Wheat prices in Egypt under the reign of the caliphs", gives the "price of an irdabb (= 6
  waibas)": 699 ⅛ dinar; 706–707 1/12; 709 1/13; 714 "very low prices, 1/25"; 715 1/10; 743 1/14, then a dearth;
  "8th cent." 1/10; then 9th-century rows. P. 94: "the price of an irdabb, apparently of 109.6875 kg, in the eighth
  century was 1/13–1/10 dinar", 0.075 dinar per 100 kg. His note 27 (p. 342) cites the Rainer papyri and his 1969
  book; no row has its own source. At 109.7 kg these prices give 2.7–4.1 g of silver a hectolitre (at gold 12–14
  times silver), a 3–4-fold fall from Harper's 12.4 g for 650–674; read as the papyri's artaba of 38.8 litres they
  give 9.9–15.0 g, continuous with Harper. The user's decision: the artaba as the value, Ashtor's 109.7 kg as the
  range's high end, rated E because the unit is inferred. Points 699, 706–707, 709, 715, 743 and the century's 1/10
  for 700–799, in gold (hub XAU) at the Umayyad dinar of 4.25 g at 98%. 714's "very low prices" and 743's dearth are
  left out, as R-050 left out Byzantium's 766/767. 675–698 stays empty: Harper's points are in silver and these in
  gold, and no gold:silver ratio is known for those years. Ashtor's later Egyptian prices (Tulunid, Fatimid) and
  Goitein's (vol. I, letters of the 11th–13th centuries) were found by searching inside the books, not used: wheat
  after 800 is Constantinople's.
- **Gold against silver in the caliphate, 698–983, from Ashtor (2026-12-15, R-032):** D. Asked for because the
  slider for "in days of work" stopped at 1147 for the pound: wages for 550–1092 are Byzantine, in gold, and silver
  had no price in gold for 651–1146. No wage in silver was found to replace them: Ashtor's wages are all in dinars
  (unskilled labourers 0.6–1.5 dinars a month, pp. 94, 153–154, 200–201, 207), and the Frankish ones (half a heavy
  denier a day early in the 9th century, Devroey 2015, pp. 205, 207) cover only about 800–839. So the user chose a
  ratio, read from the same lending copy through the user's loan (copyrighted; figures cited as facts, short quotes).
  P. 84: "the gold-silver ratio would have been 1:8.5" (the Umayyads, the dinar at "at least 10 dirhams", inferred
  from the jurists) and "the exchange rate rose to 12 dirhams, so that the gold-silver ratio became 1:8.4" (the early
  Abbasids). Pp. 172–174, tax revenues of Irak, Upper Mesopotamia and South-West Persia, give sums in dinars with the
  dirhams in brackets; the rates are our division: 786–809 20 dirhams a dinar (Khuzistan, Fars); 819 15–21.7; 870
  24.5–25.1 (four provinces); 879–905 13.9–15; 959–983 14.5–15. Ratios at the app's dirham of 2.97 g of silver and
  the Abbasid dinar's gold (Ehrenkreutz: 4.08 g, 4.00 g in 813–832, 3.95 g after 945). Budget figures are accounting
  conversions; the ratio is Near Eastern but feeds the global gold–silver link, so gold and silver money convert into
  each other in every method then. MMIE's 10.5–13.0 (not shipped) is above the stated ratios and below 786–809 and 870. Not found: a figure for 984–1146 (Ashtor reports silver scarce and debased dirhams then, with no rate).
- **Gold against silver 680–500 BCE, 189–49 BCE and 100–295 CE (2026-12-15, R-033):** Ross and Bettenay (2023,
  CC BY): Babylonia's naltar gold at 15 about 680, 634 and 606 BCE and 12 about 590 (p. 413, contract dates from the
  workbook, E, about 90% pure, not adjusted); Ephesus about 625 BCE, 11.7 (after Kroll 2020); Croesus's coins about
  560 BCE, 12 (after Nimchuk 2002); darics and sigloi from about 546 BCE, 13 (p. 416), D. Polybius 21.32
  (Shuckburgh, Perseus, CC BY-SA): the Aetolians might pay a third of their indemnity in gold "at the rate of a mina
  of gold to ten minae of silver", 189–183 BCE, E, a legal term. Sulla's aureus, 84–81 BCE, 11.06, from the workbook
  (row 108), E. Suetonius, _Julius_ 54 (Rolfe 1913, public domain, LacusCurtius): Caesar sold Gallic gold "at the
  rate of three thousand sesterces the pound", 58–50 BCE: 750 denarii × 3.7 g / 328.9 g = 8.44 (derived), E, a glut
  price. 100–295 CE: the workbook's "tariff rate" rows 144–199 (25 denarii an aureus with the denarius at its full
  silver weight), E, an official tariff and not a market price. With joins (E) gold now has a price in silver from
  680 BCE on, without a gap. **Before 680 BCE (2026-12-16, the user's choice after a comparison of best gold
  against the middle of each period's range):** Mesopotamia only, one point a period at the best gold it records,
  with the range of all its figures as low and high, E, from the workbook (rows 3–58): about 2450–2300 BCE 8
  (5–8), 1945–1835 BCE 10 (8–10), 1835–1757 BCE 9 (3–9), 1450–1225 BCE 9 (3–9), 1034–962 BCE 12 (6.2–12). Ur III,
  about 2112–2004 BCE, at 10 (7–21), D, from NBC 6641 (CDLI P298493, CC0; Garfinkle 2008): at Drehem in Šū-Suen's
  8th year 1 talent 10 minas of silver was the price of gold "1(u)-ta-sze3", at 10 each, in place of the workbook's
  single 21 for the purest gold. Egypt's 1.7–3.33 stays with the gold deben. Joins reach 100 years, so 2299–2113,
  1756–1451, 1224–1035 and 961–681 BCE stay without a ratio. **Added 2026-12-16:** Gelb et al. 1991 (OIP 104,
  p. 279), two sales of gold under the Akkad dynasty at 6 and 7.5 ("1 GIN KUG.GI = 7.5 GIN K.B."), for about
  2334–2154 BCE, E; and Kleber 2016 (PIHANS 128, read from a copy in the user's cache): red gold at 8 under the
  Kassites ("with a gold-silver ratio of 1: 8", p. 42), for about 1225–1155 BCE, and at 12 after them ("one shekel
  of red gold was worth twelve shekels of silver", p. 47) to Nabû-mukīn-apli, about 1103–943 BCE, ordinary gold at
  half, E, in place of the workbook's 1034–962 BCE point. Gold now lacks a ratio only in 1756–1451 and 942–681 BCE;
  Kleber notes that texts of the 9th century are "still very scarce" (p. 57). **Bridges (2026-12-16, the user's
  choice after a search of Monaco and Pomponio 2009, Eshel 2025, Cole 1996, Fales 1996 and Radner 1999 found no gold
  price):** 1756–1451 BCE at 9 (3–9), the best gold on both sides; 942–681 BCE at 12 (6–15), Kleber's Table 4 (p. 56:
  post-Kassite red gold and Neo-Babylonian naltar gold both 1/12 shekel a shekel of silver). Both E and described in
  the app as bridges, not recorded prices. Radner says gold "was not used as currency in the Neo-Assyrian period"; it
  appears only in fixed penalty sums.
- **Gold against silver 1005–1145, from the Cairo Geniza (2026-12-15, R-032):** E. S. D. Goitein, _A Mediterranean
  Society_, vol. I (1967), Appendix D, "The Exchange Rate of Gold and Silver Money", read from a copy in the user's
  cache (copyrighted; figures cited as facts, short quotes; checked by `pnpm data:citations`). Most of its 92
  entries price the dinar in low-value dirhams (1:30 to 1:50, "the dirhem in common use was not the nuqra, but the
  low-value coin", p. 390), whose silver is unknown: not used. Four price full silver in dinars: Qayrawan about
  1005–1035, coined silver "17 less one daniq" (sec. 5, p. 370); Tunisia about 1040–1070, silver sold by weight "at
  the price of 11-½ less one kharruba per dinar" (sec. 30, p. 377); Alexandria about 1120, "hundred pieces of silver
  cost 8-½ dinars" (sec. 90, p. 387); Alexandria about 1125–1145, nuqra "rare", "100 are worth 8 to 8 less one
  eighth" (sec. 49, p. 380). Ratios at a pure dirham of 2.97 g and the app's Fatimid dinar of 4.25 g: 11.8, 8.0,
  8.2 and 8.8 (8.7–8.9), derived. E: fineness assumed, local markets, scarce silver at Alexandria. With the joins
  (E) the gold–silver link now runs without a gap from 650 to 1147, and silver money has days of work and wheat for
  984–1146. Not used: sec. 24 (Qayrawan 1045–1057, about 17, a damaged reading), sec. 4 (Tunisia 1029, "1:12?"). **Correction
  (2026-12-24):** the appendix prices nuqra in more places than these four: sec. 28 (al-Mahdiyya, 22 dirhams a dinar,
  p. 377), sec. 85 (Fustat about 1034, 25, p. 387) and sec. 89 (Fustat about 1053, "Nuqra 1:17-17½", sold slightly
  under 17, p. 387), or 15.4, 17.5 and 11.9–12.2 (derived). Sec. 89 replaced sec. 30 for 1040–1070 (the user's
  choice, R-032): 12.1, E, with 8.0 as the low end, since sec. 30's silver may be Byzantine coin. Goitein calls the full coin "nuqra, pure silver" (p. 360) and gives no assay.
- **Gold against silver, 1130: a western check (2026-12-24, R-032).** The Exchequer took £6 for a mark of gold in the Pipe
  Roll of 31 Henry I: "In thauro .vj. li. p .j. m. auri", for the weavers of Lincoln (ed. Hunter 1833, p. 109, public
  domain, read from the page image). That is 1,440 pence to 160 pennyweights, 9 to 1 by tale; at the app's penny of 1.279 g
  and a mark of 233.3 g (assumed), about 7.9 to 1 in fine silver (derived). The app has 8.8 for 1125–1145 (E). A check,
  not a point: an Exchequer reckoning, not a market price. No Byzantine market ratio was found. Against MMIE's 10.5–13.0
  for 698–1065 (check only), 1005–1035 (11.8) and 1040–1070 (12.1) are inside.
- **Gold against silver 1291–1323, from the florin in good silver coin (2026-12-17, R-077; the user's choice):** C and
  D, joined years E. Cipolla's ratio for Florence, 10.0 (1296–1301) and 10.8 (1302–1323) held flat, put the florin at
  28 pence where English records have 37½, and at 18 Venetian grossi where the papal accounts have 24. Replaced by the
  florin's dated prices over its 3.499 g of gold: 30 pence in 1292 (11.42; Turner 1841, p. 118), 12 gros tournois of
  3.93 g in 1302 (13.48, D, as another source still has 10), 24 grossi of 2.1 g in 1309, 1317 and 1321–1323 (14.4), and
  37½ pence in 1314 (14.27; _Calendar of the Patent Rolls 1313–17_, p. 205). The gros and grossi are from Schäfer, _Die
  Ausgaben der apostolischen Kammer unter Johann XXII._ (1911), pp. 122\*–127\*. All three books are public domain.
  Florence's own figures stay for 1252–1290 and from 1324 (13.75). The florin goes from 28.4 to 37.8 pence in 1309
  (+33%), and every gold currency moves as much against silver, wheat and wages in those years; gold against gold and
  silver against silver don't move. Check only (Spufford, 1285–1323): the median gap goes from −27.7% to −4.5% in
  sterling and from −9.9% to +1.1% in livres tournois. Worse: the florin in Florentine lire about 1320, 79 soldi
  against Shaw's 60 in 1324. Evidence, and what fits less well:
  [R-077](investigations/R-077-spufford-check/FLORIN-REPORT.md).
- **Florence's ratio for 1350–1374 and its lira for 1320–1336, from the florin's price in soldi (2026-12-17, R-105;
  the user's choice):** C, joined years E. Zanetti, _Nuova raccolta delle monete e zecche d'Italia_, vol. 1 (Bologna,
  1775; public domain), pp. 289–291, gives the florin's value in soldi di piccioli at dated points, with each document
  in his notes. The scan's text layer garbles the table: the rows used are restored by fixes in `cite.ts`, each checked
  against the page image. Ratio: 68 soldi in 1352 and 1353, 69 in 1355 and 68¼ in 1370 over Malanima's lira (11.5 g,
  11.1 g) give 11.17, 11.34 and 10.83, in place of Cipolla's 9.4, which put the florin at 57 soldi. Lira: 65 7/12 soldi
  in 1322, 66 1/12 and 66 11/12 in 1327, 60 in 1331 and 61 and 62 in 1333, over the app's ratio (14.4, 13.75), give
  15.37, 14.47, 16.80 and 16.39 g, in place of Malanima's 12.8 g and 14.4 g, which put the florin at 70–79 soldi. The
  same sum gives Malanima's own figure in 1319 and 1337. Shaw's 60 soldi of 1324 (p. 308) misreads Zanetti, who has
  no value that year. Every gold currency rises by up to 21% against silver, wheat and wages in 1350–1374; amounts in
  Florentine lire in 1320–1336 are worth 13–31% more silver. Check only (Spufford): the florin's gap in pence for
  1350–1374 goes from −15.2% to −2.3%; in soldi from −15.6% to 0.0% (1350–1374) and from +17.6% to −0.2%
  (1320–1336). Worse: the livre tournois in 1350–1374 (R-110). Evidence:
  [R-105](investigations/R-105-florin-1324-1374/REPORT.md).
- **South Africa's prices, 2004–2008 (2026-12-18, R-001; the user's decision):** Statistics South Africa's official
  yearly inflation (_CPI History_, P0141, table B2: 1.4, 3.4, 4.7, 7.1 and 11.5%), A, in place of the World Bank's −0.7, 2.1,
  3.2, 6.2 and 9.9, which the OECD repeats; the years on either side keep the World Bank's growth. Conversions in rand
  across the five years rise by 7.3%. Free use with acknowledgement, not for sale; five figures cited. Evidence:
  [R-001](investigations/R-001-national-cpi/2026-12-18-national-offices.md).
- **The IMF outlook's fiscal years, and a check on yearly prices (2026-12-18, R-115):** economies whose last actual year is written "FY2025/26" were left out of
  the WEO by mistake. They are now read, to 2025: Bangladesh 1980–85 and Afghanistan 2002–03 and 2025 gain prices, C. `data:history` now stops on World Bank
  years that disagree with the IMF's months or outlook, unless `price-years-accepted.ts` gives a reason. Evidence:
  [R-115](investigations/R-115-yearly-prices/2026-12-18-recent-years.md).
- **Prices in Sri Lanka 2024–2025, Malawi 2018 and Ghana 2018 (2026-12-18, R-115; the user's decision):** official average
  inflation, B, in place of the World Bank's: Sri Lanka 1.6 and 0.2% (was −0.4 and −4.8; Central Bank of Sri Lanka, _Annual Economic
  Review 2025_, p. 2), Malawi 9.2% (was 12.4; World Bank, _Malawi Economic Monitor_, July 2020, p. 37), Ghana 9.8% (was 7.8; World Bank,
  _Fourth Ghana Economic Update_, June 2019, p. 6). The IMF's months, which the World Bank follows, appear to change from Sri Lanka's national
  index to Colombo's in September 2024 without rescaling. Amounts carried across the corrected years move by +7.4%, −2.9% and +1.8%. No licence is stated
  by the central bank; two figures cited. Evidence: [R-115](investigations/R-115-yearly-prices/2026-12-18-recent-years.md).
- **Prices in Libya, Ethiopia and DR Congo, and tiers for Haiti and Kuwait (2026-12-18, R-115; the user's decision):** averages of the IMF's
  months replace the World Bank's yearly figures where the two disagree. Ethiopia 1996–97: −5.07 and −1.29%, A (was −8.5 and 2.4). DR Congo 1986–88: 46.73,
  90.37 and 58.03%, C (was 44.4, 78.7 and 71.1); 1996–97: 658.83 and 133.06%, D (was 492.4 and 198.5). Libya 1978–79: 6.5 and 8.2%, C, **derived** by taking
  out a jump of 21% that the published index carries from January 1978 to March 1979 (was 29.4 and −6.0). Haiti 1993–97, where the sources disagree, and Kuwait
  1990–91, averages of part of each year, keep their values at C. Zaire's official exchange rate for 1997 rises from D to A: by the corrected figures its prices had settled by the end of 1996. Evidence: [R-115](investigations/R-115-yearly-prices/2026-12-18-older-years.md).
- **Prices in Poland, Sierra Leone, Syria, Nepal, Guinea, Libya and Burma (2026-12-18, R-115; the user's decision):** Poland 1951–2025 takes Statistics Poland's
  own yearly rates, A, in place of the World Bank's and, before 1970, Clio Infra's: in today's money amounts of 1960 fall by 17% and of 1990 by 7%. Sierra Leone
  2008–14 takes the UN yearbooks' index, B (13.6, 9.0, 20.0, 16.1, 12.8, 10.4 and 7.2%; was 8.2, 7.5, 7.2, 6.8, 6.6, 5.5 and 4.6), which raises amounts of 2007 and before by
  47%. Also from the UN, B: Syria 1975–77, 16.4, 14.7 and 11.8% (was 11.5, 11.4 and 12.0); Nepal 2006–08, 7.6, 6.0 and 11.7% (was 6.9, 2.3 and 9.9); Guinea 2007–08, 22.8
  and 18.4% (was 18.2 and 23.1). From the IMF's months: Libya 1965, 6.5%, C (was 11.4); Burma 1961, 3.2%, A (was −0.1). Libya 1966–69 and Sudan 1986–89 keep their values at C, as
  the UN's differ. GUS allows reuse with its name. Evidence: [R-115](investigations/R-115-yearly-prices/2026-12-18-unsettled-years.md).
- **Official prices of the USSR, Bulgaria and Romania; Sierra Leone; Austria and Taiwan (2026-12-18, R-020, R-115, R-011; the user's decisions):** the USSR 1953–88, Bulgaria 1953–79 and Romania
  1961–69 take the state price indices the UN yearbooks print from the International Labour Office (`un-state-prices`, `sources/state-prices.ts`), C: they leave out shortages and private markets. Each joins the series that
  follows, and a break keeps it from the years before. East Germany's are in the next entry. Sierra Leone 2008–14 now takes the Bank of Sierra Leone's yearly rates, A, in place of the UN's set earlier the same day (14.84, 9.25, 17.76, 18.53, 13.34, 10.43 and
  7.15%), and 2015 is 8.08%, B, worked out from its monthly table (was 6.7). The Austrian schilling is 21.36 to the dollar in 1950, C (was 19.996), from the BIS; 1949, and the Taiwan dollar in 1958, are C (were B). Evidence:
  [R-020](investigations/R-020-missing-source-discovery/2026-12-18-un-state-prices.md), [R-115](investigations/R-115-yearly-prices/2026-12-18-sierra-leone-and-last-cases.md), [R-011](investigations/R-011-doubtful-midcentury-rates/2026-12-18-austria-1950-taiwan-1958.md).
- **East Germany (R-021, 2026-12-18; checked against Heske 2005 on 2026-12-28, see [BACKLOG.md](BACKLOG.md#r-021)):** `cpi.DD` at C. The same UN tables to 1980, then Statistisches Bundesamt's household index 1985–89 and the mean of May to December for 1990 (`destatis-ddr`), joined at 1980. The office advises against joining its old indices, and the note says so. Reproduction is allowed with the source named, except for commercial purposes. [Note](investigations/R-021-economies-without-prices/2026-12-18-east-germany-1985-90.md).
- **Prices in Guinea, St Lucia, Mali and Zimbabwe (2026-12-18, R-115; the user's decision):** Guinea 2014–15 takes its statistics office's 9.7 and 8.2%, A (was 6.2 and 11.8: the IMF's months for June to December 2014
  repeat earlier ones in reverse). St Lucia 2020–25 takes its statistics office's revised 0.1, 3.8, 9.7, 3.9, −0.8 and 0.7%, A (was −1.8, 2.4, 9.7, 3.8, −0.7 and 2.0); the site reserves all rights, so only the six rates are
  cited. Mali 2018–19 takes the BCEAO's 1.9 and −3.0%, B (was 0.3 and −1.7). Zimbabwe 2022 takes the IMF outlook's 193.4%, D (was 104.7), which the statistics office's Zimbabwe-dollar index confirms; amounts before
  2022 rise by 43% in today's money. Its months from February 2022 to January 2023 are that index, and the IMF's mixed months after it are left out. Evidence: [R-115](investigations/R-115-yearly-prices/2026-12-18-from-2015.md).
- **Prices in Nicaragua and Uganda (2026-12-19, R-115; the user's decision):** Nicaragua 1961–99 takes the yearly averages of its central bank's index for Managua, A, and D in 1985–91, when prices more than doubled each year
  (_50 años de Estadísticas Macroeconómicas_, table II-3). Clio Infra, used before, has 25–29% a year in 1964–72 (official: 1.3 to 6.1%) and the hyperinflation about a year early: the price level was 73 times too
  high in 1987. From 2000 the World Bank's national index is kept. Uganda 1992–93 takes its statistics department's 54.7 and 5.2%, A (was 30.8 and 0.2); amounts before 1992 rise by 24% in today's
  money. No licence is stated for the bank's book: 39 figures are cited. Evidence: [R-115](investigations/R-115-yearly-prices/2026-12-19-smaller-differences.md).
- **Pounds for St Vincent, St Lucia, Trinidad and the Bahamas (2026-12-18, R-076; the user's choice):** coin pars from
  Chalmers, as for the other islands, with the paper pound's discount in 1799–1815 (D); C otherwise. St Vincent 2.25, then
  2.5 from 1818; St Lucia 2.285 in 1817, 2.5 by 1823; Trinidad 2.25 in 1804, 2.5 from 1811; the Bahamas 1.111 about 1700
  (D), 1.734 in 1750, 1.9375 from 1788. Quoted exchange replaces the par in 1836 for St Vincent (£235 to £100: Martin, p. 58) and St Lucia (£227: p. 73), C, and in 1805 for Trinidad (the middle of £185–£210: Chalmers, p. 115), D. All public
  domain. Evidence: [R-076](investigations/R-076-west-indies-exchange/FIVE-ISLANDS.md).
- **The West Indian pounds in the paper-pound years, and Jamaica's quoted exchange (2026-12-18, R-076; the user's
  choice):** ten islands' pounds are valued after 1775 by the doubloon's rating over its 64s of sterling in gold, but the
  pound sterling was paper from 1797 to 1821. In the years of 1799–1815 when the Canadian pound's exchange (Clio Infra)
  stood below its Halifax par of 1.111, both being rated on the Spanish dollar, the par is multiplied by that ratio:
  0.939 in 1810, 0.781 in 1812, 0.928 in 1815 (derived, D). McCulloch's table of sterling's value in gold
  (_Dictionary of Commerce_, 1834, p. 86) was tried and overshoots Jamaica's quoted rates in 1810 and 1815. Jamaica
  takes its own quoted exchange, C, in 1810 (£154 to £100: _Report on the High Price of Gold Bullion_, evidence p. 64),
  1823 (20 per cent on £140: Stewart, p. 129) and 1836 (the mean of twelve months, £161.0, derived: Martin, p. 20). All
  public domain. Evidence: [R-076](investigations/R-076-west-indies-exchange/REPORT.md).
- **The livre tournois, 1349–1351 C, was B (2026-12-18, R-110; the user's choice):** no value changes. Wailly's
  standards were already C for 1352–1360, when the coinage changed faster than coins could circulate; the mutations
  began in December 1348 (three standards in 1349, two in 1350, six in 1351), and the florin's quotations depart from
  the app from 1349 as from 1352. Checked against Spufford's 18 quotations for 1361–1374, quotation by quotation at the
  standard in force: a median 0.6% from the app since R-105. 1348–1360 cannot be fitted by a yearly series (local
  moneys of account). Evidence: [R-110](investigations/R-110-livre-tournois-1350-1374/REPORT.md).
- **Crete, 1176, not 1161: the Patmos commutation re-dated (2026-12-15, R-088):** D, was E. _Βυζαντινά έγγραφα της
  Μονής Πάτμου_, vol. A, _Αυτοκρατορικά_, ed. E. L. Vranousi (EIE, 1980; CC BY-NC-ND 4.0, as vol. B), read from the
  user's download (`.cache/books/patmos-1-1980.pdf`). Doc. 22, an order of Manuel I: the 700 modioi of wheat from
  Crete are replaced by "νομίσματα τρικέφαλα, τά εκάστοτε προτιμώμενα, λίτραι δύο" (p. 218). The editor dates it to
  April 1176 (p. 222: the ninth indiction gives 1146, 1161 or 1176, and Andronikos Kamateros, who signed as grand
  droungarios, was eparch in 1161), against the 1161 of Miklosich–Müller, Dölger and Morrisson and Cheynet; and she
  calls the sum two litrai of gold (p. 223; introduction p. *62), so the coins are hyperpyra, not electrum: 144 for
  700 modioi, 1/4.86 hyperpyron a modios (derived). The point moves from 1161 to 1176 and from E to D, without the
  factor-of-three range. It joins the hyperpyron's 1170 (E). The earlier grants (Alexios I's 300 modioi, John II's
  1119 chrysobull, Manuel's additions) are in kind, with no money value.
- **Miletos, 1073, from the Patmos deed (2026-12-15, R-088, closing R-050's open point):** D. _Βυζαντινά έγγραφα
  της Μονής Πάτμου_, vol. B, _Δημοσίων λειτουργών_, ed. M. Nystazopoulou-Pelekidou (EIE, 1980), read from the
  user's download of the EIE scan (`.cache/books/patmos-2-1980.pdf`; helios.eie.gr puts a bot check before its
  files). Doc. 50, a record of the handover of estates near Miletos, line 318: the curator's allowance paid as 1
  nomisma "αντί σίτου 12 μοδίων" (summary, p. 6); note 51 (p. 34): a commutation, so the current price was somewhat
  lower, probably 13–15 modioi to the nomisma in the province, and surely higher in Constantinople. 12 modioi
  (Morrisson and Cheynet's 1⁄12), range to 15. It covers 1073 only: the engine joins a year's neighbours in date
  order, and the one before is 963's point (108 years), not the wide 800–1070 usual price.
- **Al-Maqrizi's _Ighathah_ (2026-12-15, R-088), not used:** Allouche's translation, _Mamluk Economics_ (1994),
  borrowed by the user on archive.org and searched in their browser. Before 1200 its wheat prices are famine prices
  (954, 963–970, 1006, 1055–1056, 1064–1071, 1156–1157), with no figure for the 7th–8th centuries. Two are not:
  an official price of about 1006 (1 dinar less 1 qirat a tallis, ¾ irdabb) and the price al-Afdal imposed under
  al-Amir (1101–1130), 30 dinars a hundred irdabbs; both in Egypt, in years when wheat follows Byzantium, and the
  irdabb's size is not given for the period. Appendix 3 has Cairo prices for 1382–1405 only.
- **Dated wheat prices in Constantinople, 867–965 (2026-12-15, R-088):** D. From Morrisson and Cheynet's Table 5
  (pp. 822–823), in modioi thalassioi a nomisma as they reduce them: Basil I (867–886) 12, after a crisis at 2
  (Skylitzes); 960, 8, "normal price" (Symeon Magistros); about 963, "load for 2 mules, 1 nomisma", about 15
  (Skylitzes, their note 17). They stand within the 800–1070 usual price (12, C), which covers the years between.
  Left out, at the user's choice: Rhaidestos before 1075 (1/8–1/18, "tricky"), Miletos 1073 (its deed unread,
  R-050) and 766/767 (60 modioi, exceptional); and the crisis prices.
- **Grain in Athens under Solon (2026-12-15, R-088):** E. Plutarch, _Solon_ 23.3 (Perrin's translation and Greek
  text, Perseus, CC BY-SA): in the valuation of sacrificial offerings "a sheep and a bushel of grain are reckoned
  at a drachma" (Greek: "πρόβατον καὶ δραχμὴν ἀντὶ μεδίμνου"). Taken at 594 BCE ± 20, a medimnos of 51.84 litres
  and 4.31 g of silver (derived). E: a valuation, not a price, set down six centuries later; the grain is not named;
  the drachma was a weight of silver before Athens struck coins. Too far from 404 BCE to join, so it covers only
  614–574 BCE.
- **Wheat in Ptolemaic Egypt, 271–99 BCE, and one region per era (2026-12-15, R-088):** D. The user chose one
  region at a time for ancient wheat: Athens to about 335 BCE (stated in silver at the drachma's 4.31 g), then
  Egypt, the best-documented market, from 271 BCE into Harper's Roman Egypt. Delos (Reger 1994; Sosin, _Hermes_
  2002, read from Duke's repository copy, disputes Reger's 2nd-century prices; von Reden 2015 keeps them) and
  Sicily 73–71 BCE (Cicero, _Against Verres_) were taken out of the series: Aegean prices ran three to five times
  Egypt's. Egypt's prices come from the papyri, read in the Duke Databank of Documentary Papyri (CC BY 3.0; its
  EpiDoc files on GitHub, papyri/idp.data, as papyri.info is behind a bot check; dates from its HGV metadata),
  found through von Reden's Table A8.6 in Rathbone and von Reden, "Mediterranean grain prices in classical
  antiquity", ch. 8 of van der Spek, van Leeuwen and van Zanden (eds.), _A History of Market Performance_
  (Routledge, 2015), read from an e-book in the user's cache (its text set as a PDF for the checker, `bookText`
  citations; its tables are images, used only to find the papyri). Silver drachmas an artaba at 3.56 g and 40
  litres (derived):
  - 271 BCE: P.Hib. I 110, 4 dr. 5 ob. (43.0 g a hectolitre).
  - 254–249 BCE: P.Lond. VII 1974 (1 dr. 1 ob.; the table's image had been misread as 1 dr. 5 ob.), P.Lond. VII
    1996 (3 dr.), P.Cair.Zen. III 59320 (Alexandria, a shortfall at 5 dr. 2 ob.), P.Sorb. I 33 (3 dr.): median
    26.7 g, 10.4–47.5.
  - 195–187 BCE, bronze at 60 to 1 (Table 8.1): P.Köln V 217 (market 180), BGU VII 1532 (155, 180): median 26.7 g.
    Both papyri have an alternative date about 17 years earlier, under a 2-to-1 tariff that would give an
    impossible 80–90 silver drachmas; von Reden's dates are used.
  - 118, 112, 100? and 99 BCE, bronze at 600 to 1 (300 as the low end): P.Grenf. I 22 (1,200), P.Tebt. V 1151
    (formerly P.Tebt. I 112, 1,200, found 2026-12-15 under its new number), SB XVI 12675 (1,080), P.Tebt. I 117
    (1,680): 17.8, 17.8, 16.0, 24.9 g.

  Left out: P.Hib. I 100 (no grain named; its other side is barley), BGU VII 1536 (a harvest, grain not named),
  P.Lond. VII 2002 and P.Cair.Zen. IV 59699 (sums ambiguous), P.Petr. III 47 (dated only to the century), UPZ I 149
  (bread), PSI VIII 968 and P.Oxy. IV 784 (no clear price; Augustan bronze), and those listed under R-088's
  question (3).

- **Wheat and emmer in Babylonia and Persia, standing alone (2026-12-15, R-088):** the user chose to add the direct
  prices found in the BCE gaps as standalone points, each covering only its own years, with no joins across regions.
  Anchors gain `alone: true` (types.ts `SeriesAnchor.alone`), which `anchorAt` never joins to a neighbour. The kurru
  is 180 litres and the qa a litre (Jursa 2015, p. 361: "one kurru (180 liters)"); the shekel 8.4 g. Thureau-Dangin's
  smaller qa (0.8421 l), which Dubberstein cites, is not used.
  - About 964 BCE (±5): wheat valued at 4 shekels a kurru (I 27, "5 kurru of wheat for 20 (shekels) of silver") and 3
    (V 9) among the goods paid for two fields on a boundary stone of Nabû-mukīn-apli's 16th year (Weszeli, _Revue
    d'Assyriologie_ 104, 2010, read on Cairn), 16.3 g of silver a hectolitre (14.0–18.7), D: valuations in a land
    sale, and the 10th-century kurru taken at the later 180 litres. Barley in the same lists is 2 and 2.23 shekels.
  - 571 BCE: emmer, "138 qa spelt grain for 2 shekels" (Dubberstein 1938, n. 30, citing Strassmaier, _Nbk._ 270,
    dated Nebuchadnezzar's 34th year, month 7), 12.2 g a hectolitre, E: one sale, and a hulled grain.
  - 509–494 BCE: tarmu grain ("wheat?") at Persepolis, 1:1 with barley (PF 276) and 7½ BAR to a sheep (PF 376); at the
    Treasury's 3 shekels a sheep, 0.4 shekel a BAR of 10 qa, 33.6 g a hectolitre, down to 25.2 g at Hallock's normal
    barley value of 0.3 shekel (Hallock 1969, pp. 5, 17), E: derived through sheep at a later rate.
  - Not used: 2 Kings 7:1, 16 ("a measure of fine flour for a shekel", Samaria, 9th century BCE): a story, and flour.
- **Babylonian barley, 617–487 BCE, and wheat from it for 573–416 BCE (2026-12-15, R-088):** no wheat or emmer price
  survives for 573–416 BCE in any source that could be read. Jursa et al., _Aspects of the Economic History of
  Babylonia in the First Millennium BC_ (AOAT 377, 2010; read from a copy in the user's cache; © the authors, figures
  cited as facts) lists "eighty-five price observations from 9 Npl to 35 Dar" for barley (pp. 443–447) and leaves
  emmer out (n. 2472); Vargyas 2001, which includes emmer, could not be had. The user chose:
  - `X-XBL`: Jursa's prices, each year's median a point, C, from 617 to 487 BCE, in shekels a kurru at 180 litres and
    8.33 g (as the CC0 dataset); years the dataset has (582, 566 BCE) keep its value. A year is the one in which the
    regnal year began (Nabopolassar's 1st in 625 BCE, Nebuchadnezzar II's in 604, Amēl-Marduk's in 561,
    Neriglissar's in 559, Nabonidus's in 555, Cyrus's in Babylon in 538, Cambyses's in 529, Darius I's in 521). Rows
    without a year, and BIN 1, 174 (which Jursa leaves out), are not used. Page 446's columns are out of line in
    print, so its prices are worked from amount and price. Weszeli's barley about 964 BCE (2.23 and 2 shekels a
    kurru, I 26 and V 7), D. The Ur III convention now runs 2003–618 BCE.
  - `X-XWT`, 573–416 BCE: each year with a barley price of its own gives wheat at 1.65 times it (1.5–1.8, the ratio on
    Weszeli's stone: wheat 4 beside barley 2.23, and 3 beside 2), E, a conversion. The points carry
    `region: 'Babylonia'` (types.ts `SeriesAnchor.region`): `anchorAt` joins only points of the same region, so they
    join among themselves but not to Solon's grain before them or the Attic prices after. Years a direct price covers
    keep it (emmer 571 BCE; tarmu 509–494 BCE). A standalone point is no longer anyone's neighbour, so the points
    either side of it may join. Wheat gives no result for 419–416 BCE.
  - Extended the same day, at the user's choice, to 1069–618 BCE. `X-XBL`: Weszeli's norm for the Kassite and
    post-Kassite periods ("The rate of 90 l for 1 shekel of silver is well attested in these periods", n. 33), 2
    shekels a kurru, E, for 1069–723 BCE (Brinkman's post-Kassite ends in 722); the valuations she dates, RA 77,
    143ff. (Nabû-šuma-libūr 1, about 1034 BCE) and BBSt 9 II 35 (Nabû-mukīn-apli 25, about 954 BCE), 2 shekels, D;
    a letter of the late 8th century from Assyria (ND 2355; Jursa 2010, p. 815, n. 4020): "in a good year, one mina
    of copper (, one shekel of silver) buys … 100 litres in Nineveh", 1.8 shekels a kurru, E, 739–699 BCE, on which
    Jursa puts "very little weight"; 698–618 BCE joined to Jursa's 617 BCE (E). The 7th century's own grain prices
    "concern particularly difficult years" (Jursa, p. 814) and are not used. The Ur III convention ends at 1070 BCE.
    `X-XWT`: wheat at 1.5–1.8 times each of these, with its span, E; the region is now `Mesopotamia`. The stone of
    about 964 BCE (969–959) and Solon (614–574) keep their years; wheat gives no result for 616–615 BCE.
  - Extended again, to fill 1601–1551 BCE as the user asked: Weszeli's note 33 speaks of the kudurrus "be they of
    the Kassite or post-Kassite period", so the barley norm now runs 1595–723 BCE, from the fall of Babylon, with her
    BBSt 7 (I 21; Marduk-nādin-aḫḫē, about 1100–1083 BCE) at 1.99 shekels a kurru, D. The Ur III convention ends at
    1596 BCE. Wheat from the norm covers 1595–1551 BCE; New Kingdom Egypt's grain (1550–1070 BCE) is cut out of the
    norm's span for wheat (`outside` in ancient.ts), so Egypt keeps those years. Before 1595 BCE wheat has no price.

- **Wheat in Athens, about 335 BCE (2026-12-14, R-088):** Demosthenes, _Against Phormio_ 39, in A. T. Murray's
  translation (1936) as the Perseus Digital Library gives it (CC BY-SA, canonical-greekLit): "when grain earlier
  advanced in price and reached sixteen drachmae, we imported more than ten thousand medimni of wheat, and measured it
  out to you at the normal price of five drachmae a medimnus", told before "when Alexander entered Thebes" (335 BCE).
  5 drachmas at Wikipedia's 51.84 litres, -334 ±5, D (a speech; the date approximate). Joins 404 BCE and Delos's 282
  BCE (E). The dearth price of 16 is not used.
- **Wheat on Delos, 282–169 BCE (2026-12-14, R-088):** Gary Reger, _Regionalism and Change in the Economy of
  Independent Delos, 314–167 B.C._ (University of California Press, 1994), read in the UC Press E-Books Collection,
  where it is free to read (copyright the publisher; prices cited as facts with short quotes). Appendix III, Table
  III.5 (wheat): 282 BCE, months 1–5, 8 and 9, 7, 6½, 6, 4½, 6⅚, 7 and 10 drachmas a medimnos (IG XI 2.158A37–47),
  unmilled, the temple paying "a substantial milling cost" besides; 190, 178, 174 and 169 BCE, 10, 10, 11 and 10
  drachmas, bought for the Posideia (also Table 4.7). The hieropoioi converted "all payments into" Athenian-standard
  equivalents (ch. 1), so hub `X-XAR`; Reger argues the temple bought "on the open market at fair market prices".
  His medimnos: 48 khoinikes = 52.176 l (Athens's point keeps Wikipedia's 51.84). 282 BCE at the geometric mean, 6.67
  dr (derived), with the monthly range. Joined 281–170 BCE (E). **Disputed (added 2026-12-14, the user's
  decision):** Bransbourg (ISAW Papers 3, 2012, CC BY, ¶ 72) reports that Sosin ("Grain for Andros", _Hermes_ 130,
  2002, not read) argued for 4 to 7 drachmas a medimnos, "dividing Gary Reger's prices by a factor of nearly two". All
  five points are now D, and 190–169 BCE's ranges reach down to half Reger's price (282 BCE's monthly range already
  spans Sosin's).
- **Wheat in Sicily, 73–71 BCE (2026-12-14, R-088):** Cicero, _Against Verres_ 2.3.189, in Yonge's translation
  (1851, public domain, Internet Archive's text, p. 380): "when a modius of wheat in Sicily cost two sesterces, as his
  letter which was sent to you declares, or at most, three", while "the senate had valued that corn at four sesterces
  for a modius of wheat"; Duncan-Jones 1976, p. 247, on the Senate's refunds of 3, 3½ and 4 sesterces. At 4 sesterces
  a denarius (Wikipedia, "Aureus": 25 denarii and 100 sestertii) and 8.754 litres a modius (Kropff, p. 5): 0.117 to
  0.175 hectolitres a denarius, geometric mean 0.143 (derived), hub `X-XRD`, D. A cheap grain province, from a
  prosecutor's speech; a lone point, so it covers only 73–71 BCE. Not used: Verres's 12 sesterces (an extortionate
  commutation) and Gaius Gracchus's subsidised price of 123 BCE (no open source read).
- **England, 1236–1259 (C):** Gregory Clark's wheat in Allen–Unger's `Commodities.tab` (CC0; market "England",
  notes "(gpih.ucdavis.edu)"), years 1237–1260, 14 prices. The database standardises his "Original" values as pence a
  bushel, but they are shillings: Clark's own file on the Global Price and Income History Group's site
  (`England_1209-1914_(Clark).xls`, no licence stated; read for its column heading only, with `strings`) heads the
  column "Wheat s/bu", and Rogers's pence a bushel run 12.2 to 13.8 times Clark's values, century by century over 1260–1702
  (**derived**). So the database's grams of silver a litre are taken 12 times over. That is what the 2026-12-06 note's
  "10–20 times low" was. Clark's year Y is Rogers's harvest year Y − 1: on 1260–1349 the log correlation of Rogers's
  price with Clark's for the next year is 0.94, against 0.60 for the same year (**derived**, 90 years), as an accounting
  year ending at Michaelmas would give. So each price is placed a year earlier (Clark's 1260 fills 1259). Raised by the
  geometric mean of Rogers over Clark on those 90 years, 1.0706 (**derived**; standard deviation of the log ratio 0.11),
  so the two join. Source `allen-unger-clark-wheat`. Gaps 1237–43, 1249, 1255 and 1258 are joined (E). Not used: Clark's
  wheat for 1209–1236, if his file has it (Allen–Unger's starts in 1237); the file is an `.xls` and reading its numbers
  needs a parser this session wasn't allowed to install, and the GPIH file has no licence (a decision for the user).
  Farmer's Winchester tables (_Agrarian History_ II; _EcHR_ 1956) are under copyright and not open.
- **Byzantium in the hyperpyron, 1161–1227:** Morrisson and Cheynet, Table 5 (pp. 823–824, image-checked), prices
  reduced by the authors to a modios thalassios (17.084 l), hub `X-XBH`, source `morrisson-cheynet-2002`:
  - Crete, 1161: "700 modioi, 2 litrai of" nomismata trikephala, "1⁄5 hyperpyron" a modios; n. 20: "we think that it is
    a case of the hyperpyron … if it had been the electrum coin worth 1⁄3 hyperpyron, the price of a modios of wheat
    would have been 1⁄15 hyperpyron". 0.854 hl to the hyperpyron (range 0.854–2.563), E.
  - Constantinople, about 1170: "1 modios of quality, 1 trachy", "1⁄3 hyperpyron"; p. 830: "The few known prices for
    the twelfth century are hard to interpret, since the synodikon of Iveron refers to one gold piece (drakhani) for a
    modios without stipulating which trachy (hyperpyron or electrum coin) was involved". 0.513 hl (range 0.171–0.513), E.
  - Dyrrachion, 1227: "1 staio, 25 solidi", "1⁄7–1⁄8 hyperpyron"; n. 21: "This was the maximum price at which the
    Venetians were authorized to purchase wheat in Dyrrachion". 1.278 hl (1.196–1.367, geometric mean, **derived**), D
    as Frankfurt's ceiling.
  - 1171–1226 joined (E). Silver reaches the hyperpyron through gold, so the English penny (`X-XEP`) of 1161–1208 now
    converts "in wheat" too, at E. In silver these prices are dear: about 50 g a hectolitre in 1200 against England's
    12–42 g in 1244–1259 (**derived**), within E's "a few times".
  - Not used, as R-050 advised (its handoff keeps 766, 767 and 1073 unconverted): Constantinople 766/767, 60 modioi a
    nomisma (an exceptional low price, n. 15), and Miletos 1073 (12 modioi), pending the deeds. Crisis prices of
    1076–78, the famine at Melitene (ca. 1101), and the 1265 and 1277 treaty limits (prices "<").
- **Egypt, 1–24 CE (D):** Harper (2016, _JEH_), p. 815: "An artaba of wheat cost, on average, 8.1 drachmai in this
  period, and all prices fall in a band from 5 to 12 drachmai/artaba" (the period from the early first century to about
  165); p. 814: "The first period extends from AD 1—296 and corresponds to the era of the Alexandrian tetradrachm", and
  Table 2's 38.8 litres an artaba and 4 drachmai a tetradrachm, a tetradrachm a denarius of 3.36 g. 17.5 g of silver a
  hectolitre (5–12 drachmai: 10.8–26.0 g; **derived**). Harper's sheet has no price before 25 CE; Duncan-Jones (1976),
  p. 252, no. 3: 9 drachmai at Tebtunis, 26 May/24 June 16 CE (PSI IX 1028; read from the page image, the text layer
  has "PSI DC"). His two earlier prices (c. 18 BCE, 9.3 drachmai; 5 BCE, 1.9) are not used: Harper's equivalences
  start in 1 CE.
- **New Kingdom Egypt, 1550–1070 BCE (E):** Eyre, "The village economy in Pharaonic Egypt" (_Proceedings of the
  British Academy_ 96, 1999; free PDF, © British Academy, all rights reserved; short quotes), p. 54: "in the New
  Kingdom at least a notional fixed value of grain against the gold/silver/copper standards is clear", and in the note
  (114, not 113 as R-087 has it: 113 is "Cf. Rowlandson (1996)"): "Janssen (1975). 109-32: at Deir el-Medina a
  valuation of 2 deben of copper per khar of either grain was the notional standard". The khar: Morfini, _Necropolis
  journal_ (Leiden doctoral thesis, 2019, chapter 6 file, p. 1; repository licence agreement, short quote): "a measure
  of the volume of grain, either emmer or barley … corresponds to 76.88 litres and consists of 4 oipe or 16 hekat".
  38.44 litres a deben (**derived**), hub `X-EGB`, over the deben's years, source `eyre-1999`. E: a notional value, and
  emmer (hulled) for bread wheat. At the deben's 1:100 that is about 2.4 g of silver a hectolitre (**derived**). Haring's
  "almost 80 liters" (_UEE_ "Economy") could not be re-read: eScholarship returned a CloudFront 403 to a scripted
  request. Wood (2017, Uppsala essay) also gives Janssen's 76.88 l (Janssen 1979, p. 12).
- **Still empty:** before 1550 BCE; 1069–416 BCE; 394–1 BCE; 675–793 and 795–799 (Frankfurt's 794, in deniers, sits
  between the gold-coin points and stops them joining); 1071–1160; 1228–1235. Hellenistic and Ptolemaic prices
  (Delos, Reger; Ptolemaic papyri, von Reden) were not found in an open source this pass.

### The livre of Saint-Domingue, 1672–1813, from McCusker (2026-12-16, R-024)

`X-HTL` in `scripts/data/older-currencies.ts`, valued in `curation.ts` against the livre tournois: McCusker, _Money
and Exchange in Europe and America, 1600–1775_ (1978), pp. 280–290, read in the user's borrowed copy by the Chrome
worker (tables and pars checked against the page images; transcription in `.cache/research/mccusker/`).

- **1672–1726:** the par of 133⅓ colonial livres to 100 livres tournois, "made law for all the French colonies by the
  arrêt of 18 November 1672" (p. 282), C.
- **1727–1763 and 1775–1789:** the par of 150 (p. 282: "From 1727 till 1775, and well beyond that year"), C.
- **1764–1774:** yearly averages of the monthly rates on Paris in the _Gazette de Saint-Domingue_, tables 4.8 (Cap
  Français, pp. 289) and 4.9 (Port-au-Prince, p. 290), B: Cap Français for 1764–1770, the two combined for 1771 as
  McCusker does (152.88, derived), Port-au-Prince for 1772–1774, where Cap Français has only a few months.
- **1790–1795 and 1801–1813:** the par carried on, D (the franc at 81/80 livre). 1796–1800 were empty
  until 2026-12-28, when the par was carried through them too: the app now has the franc from 1795 (R-136, §28).
- **Link:** to Haiti's first gourde in 1813 at 8 livres 5 sous (Wikipedia), which is the island's rating of the
  piastre gourde in a price list of 1786 (p. 286, n. 90).

### Cologne's albus to 1815, from Metz (2026-12-16, R-024)

`scripts/data/sources/metz.ts` (source `metz-1990`): Metz, _Geld, Währung und Preisentwicklung: Der Niederrheinraum
im europäischen Vergleich, 1350–1800_ (1990), as GESIS gives his tables (study ZA8055, supplied by the user; read
from a copy in the user's cache, not committed).

- **1704–1790:** table A.3.g (pp. 381 f.), the albus of account's silver: 0.245 g in 1704, 0.190 g 1758–1783,
  0.176 g 1784–1790. Table 01's column for the same thing has 0.178 g for 1784–1790; A.3.g, the appendix table,
  is used.
- **1791–1815:** table 01, "Kurs des Talers" (pp. 82 ff.), yearly averages of the thaler in albus: 154 every year
  1790–1814, 147 in 1815. The albus holds 1790's silver to 1814 and is 0.184 g in 1815 (derived).
- Metz and Ebeling–Irsigler (Allen–Unger, to 1777) agree about 1700 (0.244 and 0.246 g) and part after: 0.212 against
  0.241 g in 1740, 0.157 against 0.190 g in 1777. Metz is used from 1704, so the join has no step; the albus's values
  for 1705–1777 rise by up to 18%. The user chose this over appending Metz in 1778 (an 18% step) or carrying
  Ebeling–Irsigler on by the thaler rate.
- All D. The 1815 link to the Prussian thaler is about 91 albus (16.704 g over 0.184 g, derived).

### Nepal's mohar, 1650–1931, from Rhodes, Gabrisch and Valdettaro (2026-12-17, R-024)

_The Coinage of Nepal from the Earliest Times until 1911_ (Royal Numismatic Society, 1989), read in the user's
borrowed copy by the Chrome worker (transcription in `.cache/research/rhodes-1989-transcription.md`; tables checked
against the page images). Walsh, "The Coinage of Nepal" (JRAS, 1908, p. 683), open, agrees on two mohars to the
Mughal rupee.

- **Weight:** about 5.4 g from 1640 (p. 64; table of weights by reign, pp. 222–223, means 5.22–5.49 g), 5.25–5.3 g in
  1745–1753.
- **Fineness** (p. 64; analyses pp. 226–229; Prinsep's for 1808–1825, p. 229): about 95% 1650–1727 (B), 92.5%
  1728–1734, 67% 1735–1744 and 50% 1745–1753 (C: the kingdoms did not debase together), 95% again 1754–1788 (C), 93%
  1789–1807 (B, dated assays 88–94%), 76.8% 1808–1819 (B, Prinsep 68.5–82.9%), 80% 1820–1834 (B).
- **From 1835 to 1877** (to 1931 until R-107, below): 2.4 mohars to the Indian rupee, the Kathmandu rate of 120 mohar rupees (two mohars each) to 100 Indian
  rupees (p. 175; Hodgson 1831, Wright 1877, p. 124; 1876, p. 183), C.
- The book stops at 1911 and says nothing of the 1932 conversion; the Nepalese rupee (1932–1951) still has no values.

### Salvador, Honduras, Nicaragua and Costa Rica from Young (2026-12-16, R-024)

The rest of Young (1925), in `scripts/data/sources/young.ts` and, for the silver pesos, `ancient.ts`. Tables were read
from the page images; the text layer garbles them.

- **Salvador:** the silver peso of 1883 (25 g at .900) by its silver, 1883–1898 (C) and 1899–1905 (D: the 30%
  export tax on silver from 1899 held the rates above it); the yearly high and low on New York, 1906–1918 (p. 69, C,
  geometric mean as for Guatemala), and for the colón in 1919 (p. 79).
- **Honduras:** the silver peso of 1879 (25 g at .900) by its silver, 1879–1911 (C); the Rosario mining company's
  yearly average selling rates, 1912–1920 (p. 108, B); 2 pesos to the dollar, 1921–1930, by the decree of 8 August
  1918 (C).
- **Nicaragua's peso:** by its silver (about 25 g at .900, p. 124), 1878–1894 (C); the paper peso's yearly average
  selling rate for gold, 1895–1911 (p. 125, B; 1911 "approximate", C). Young's text puts 1902 at "about 370", which
  is the table's 1901; the table is used.
- **Costa Rica's peso:** by the silver of the 25 g pesos current in Central America (p. 191), 1850–1885 (D: mixed
  foreign coins and gold onzas) and 1886–1895 (C: "The rising exchange rates were merely following the fall in the
  price of silver", p. 192).
- **Nicaragua:** the córdoba, 1913–1920, the mean of the Banco Nacional's June and December selling rates (p. 180, B).
- **Costa Rica:** the colón at its gold par of 2.15, 1900–1913 (C); "around 260" for 1915–1916 and "about 450" for
  1918 (p. 209, D).
- Not filled: Salvador before 1883 (no monetary law), Nicaragua's paper peso in 1912 (after its end year), the colón in
  1896–1899, 1914, 1917 and 1919–1920 (only a chart or rates within the year).

### Guatemala's peso, 1871–1920, from Young (2026-12-16, R-024)

`scripts/data/sources/young.ts` (source `young-1925`): Young, _Central American Currency and Finance_ (Princeton,
1925), p. 39, "Value in pesos of one dollar United States gold in Guatemala", read from the Internet Archive's scan
(bwb_W9-DEE-197; 1892's 1.53 checked against the page image).

- **1871–1895:** the year's average, from Julio Samayoa of Guatemala City (B): 1.00 to 1874, 1.39 in 1890, 2.00 in 1895.
- **1896–1920:** the year's high and low, from Juan María de León, commission merchant of Guatemala City; the
  value is their geometric mean (C, the user's choice): it is the same read as pesos per dollar or cents per peso.
  The plain average is within 2% except in 1899 (14%), 1902 (8%), 1914 (8%) and 1920 (6.5%).
- It replaces the franc par of 1870–1894 added earlier the same day (Spanish Wikipedia's 5 francs), which was the
  legal value only. 1921 on stays the League of Nations' (`lon-fx.ts`), which Young's ranges for 1921–1922 contain.
- **Still to read in Young:** Salvador (yearly high and low on New York, 1906–1923, p. 69; the silver peso of 25 g
  .900 from 1883), Honduras (the silver peso of 1879; two to the dollar from August 1918), Nicaragua (1912's
  monthly rates, pp. 158–159; the córdoba from 1913) and Costa Rica (2.15 colones to the dollar from 1900).

### Occupation currencies of 1939–1945: two korunas, the kuna and the Serbian dinar (2026-12-16, R-095)

Added in `scripts/data/older-currencies.ts`, valued by their official pegs to the Reichsmark (`FX_PEGS`, C, as
the user decided), with display-only links at par from the currency each replaced.

- **`X-CZB`**, the Bohemian and Moravian koruna (1939–1945), 10 to the Reichsmark: Wikipedia ("Bohemian and
  Moravian koruna") and, from 1 October 1940, the League of Nations' _Money and Banking 1942/44_, p. 107 ("at
  the rate of 1 crown = RM 0.10").
- **`X-SKS`**, the Slovak koruna (1939–1945): 11.62 to the Reichsmark throughout, from the Slovak central bank's history (2013), p. 121. Corrected
  2026-12-19 (R-125): it had been 10 until 1 October 1940, from Wikipedia.
- **`X-HRN`**, the Croatian kuna (1941–1945): from 26 July 1941, at par with the Yugoslav dinar (Wikipedia,
  "Independent State of Croatia kuna"; League, p. 220, "equivalent to the Yugoslav dinar"); "one fixed at 20
  kuna = 1 RM", the other, "state-stimulated", 25 to 120 (in the note). Exchanged in June–July 1945 at 40 to the
  dinar of 1945 (display-only).
- The years 1942–1944 take the Reichsmark's own D.
- **`X-RSO`**, the Serbian dinar (1941–1944), issued by the Serbian National Bank that the German military
  commander set up on 29 May 1941: 20 to the Reichsmark, from the German army's proclamation to occupied
  Yugoslavia of April 1941, section IX, as Lemkin, _Axis Rule in Occupied Europe_ (1944), reprints it (p. 592:
  "The rate of exchange is 100 dinars to 5 Reichsmarks"), and his table of occupation rates (p. 52: "1 Reichsmark =
  20.0 Yugoslav dinars", and the same for the kuna, now cited in its note). Read by hand in a borrowed copy on
  archive.org (the user's loan), so not checked again at build time (`lemkin()` in cite.ts). Wikipedia's "250
  dinars = 1 reichsmark" has no source and is not used. At par with the Yugoslav dinar (Wikipedia; Lemkin, p.
  250, describes the exchange without a rate); 20 to the Partisans' dinar in 1944 (Wikipedia); both
  display-only. Clio Infra's 1941 figure for Serbia (44.64, the Yugoslav dinar's before the invasion) is excluded
  (`FX_EXCLUDE`), so 1941 takes the peg.
- **The dinar elsewhere in occupied Yugoslavia** (Lemkin; display-only links from `X-YUA`): to the Italian lira at
  30 lire to 100 dinars (16 and 24 April 1941, p. 577; Montenegro 38 to 100 from 6 October 1941, p. 248, in the
  note); to the pengő at 10 dinars (Hungary's part, by 12 July 1941, p. 263); to the Reichsmark at 0.05 (annexed
  Slovenia, 1 June 1941, p. 584). The Bulgarian part's rate is "unknown to the author" (p. 264).
- **The League of Nations' _Statistical Year-Book 1941/42_, p. 186** (Table 93, "currency equivalents fixed",
  read from the page image as well as the text): the Yugoslav dinar at RM 0.05, lira 0.30 then 0.38, Albanian franc
  0.048 then 0.061, pengő 0.10 and lev 1.60 (April–June 1941), with the note "in Serbia, the old parity remains in
  force"; the Serbian dinar's peg now cites it and is B (Lemkin's proclamation in the note). The lev, the dinar's
  rate in the parts Bulgaria annexed, is a display-only link from `X-YUA` to `BGO` (1.60 leva). For China:
  "Manchuria yuan = Yen 1" (September 1935), "Tientsin yuan = Yen 1" (March 1938) and "Nanking yuan = Yen 0.25 =
  Chungking yuan 1" (December 1941). Added as the user decided: `X-CNM` (Manchukuo yuan, 1932–1945), `X-CNF`
  (the Federal Reserve Bank of China's yuan, 1938–1945) and `X-CNN` (the Central Reserve Bank's, 1941–1945),
  pegged to the yen (B; Nanking's C, 1941 only), and a display-only link at par from the Chinese yuan (`X-CNU`)
  to `X-CNN`. The yen has no rates for 1942–1945, so all three stop in 1941 for now.
- **The League's _Statistical Year-Book 1942/44_, p. 202** (Table 96, "currency equivalents", read from the page
  image): "Meng Chiang Yuan = Yen 1" (October 1938), added as `X-CNJ` (Mengjiang yuan, 1937–1945, B) as the user
  decided; the Nanking yuan at 0.25 military yen from March 1941, 0.20 (March 1942) and 0.18 (May 1942), in
  `X-CNN`'s note; and the Yugoslav dinar of April 1945 at "'Neditch' dinar 20", "Kuna 40", "Leva 10", "Lire
  3.33", "Pengő 1", now the cite for the links `X-RSO` → `X-YUF` (20) and `X-HRN` → `X-YUF` (40). For South-East
  Asia it gives the local money against the military yen: the Hong Kong dollar at 0.50 (January 1942) and 0.25
  (July 1942), the Netherlands Indies gulden and the Straits dollar at 1 (March 1943), the Indochinese piastre at
  0.976 yen and the baht at 1.2525, 1.557 and 1 yen (December 1941 – April 1942). The yen itself has no value
  after June 1941 (p. 209: dots for 1941–1944; New York's quotations of the yen were suspended from 26 July 1941,
  p. 200), so none of these can be valued in dollars, and the yuans stop in 1941.
- **Open:** a value for the yen in 1942–1945, which would carry the yuans and South-East Asia's occupation money.
- **`X-UAO`, the karbovanets of the Reichskommissariat Ukraine (1942–1944)** (2026-12-17). The League's
  _Statistical Year-Book 1941/42_, p. 186 (Table 93, read from the page image): "U.S.S.R. VI.41 Rouble = RM 0.10
  (0.47)", and "X.42 … Lei 6" (Transnistria); p. 187, note: the Ostlandmark of the Baltic countries and White
  Russia "equivalent to the Reichsmark; in Ukraine, the Karbovanetz is equivalent to the rouble". Pegged at 10
  karbovanets to the Reichsmark, C; with the Reichsmark's own dollar rate D in these years, it converts at D.
  Introduced on 25 July 1942 by the Central Bank of Ukraine at Rivne, at par with the Soviet rouble (a display-only
  link from `X-SUB`), and annulled and destroyed after the Soviet return in 1944 (Wikipedia, "Karbovanets";
  German Wikipedia, "Karbowanez"). Economy `UA`, which has no prices before 1991, so it converts within its own
  years only. The Ostlandmark, at par with the Reichsmark, isn't added: it would only repeat the Reichsmark.

### The Siberian rouble, 1919–1920 (2026-12-17, R-096)

`X-RUS`, "Siberian rouble", the notes of Kolchak's Omsk government, in `scripts/data/sources/siberia.ts`, with an
economy of its own (`RU-SIB`, no prices), as the user decided. From M. I. Pogrebetsky, _Денежное обращение и
денежные знаки Дальнего Востока за период войны и революции (1914–1924)_ (Harbin, 1924; public domain, archive.org
`denezhnoeobraschenieidenezhnyeznakidaln24`), read from the page images; transcription in
`docs/research/investigations/R-096-russia-1917-1924/data/pogrebetsky-yen.csv`.

- **Rates:** the yen's mean price in Siberian notes by month in Vladivostok: April–December 1919 (12.58 to 153.11,
  p. 30, from the State Bank's records, which the author says run "a little above" the market) and February–June
  1920 (106.75 to 2,061 on 25 June, p. 124). The year is the mean of its months (derived) through the yen's rate: D,
  because the notes fell twelvefold within 1919 and twentyfold in 1920. Harbin's Exchange Committee's market series
  for 1919 (p. 30; nine-month mean 61.40 against Vladivostok's 58.45) is in the note.
- **Years:** put out from late 1918, replaced in the Far East by the Primorye reform of 5 June 1920. The catalog has
  1919–1920, the years with a rate, so that 1918 doesn't take another rouble's.
- **Not used:** the credit rouble's price of the yen in Vladivostok, 1916–1918 (p. 22), and the Primorye notes after
  June 1920 (19.12 to the yen in late June, 36.70 in July, p. 124): leads for R-096.

### Occupied China's prices, 1939–1944 (2026-12-17, R-095)

The yuans of the Federal Reserve Bank of China (`X-CNF`, Beijing) and the Central Reserve Bank (`X-CNN`, Nanking and
Shanghai) are economies of their own, `CN-NC` ("Japanese-occupied North China") and `CN-CC` ("Japanese-occupied
Central China"), as the user decided, in `scripts/data/sources/china-occupation.ts`. Their rates still stop in 1941,
with the yen's; these prices carry a later yuan back to 1941.

- **Revised the same day:** Beijing extended back to August 1939, and both cities' 1945 left out. The Bank of
  Japan's _Senjichū kin'yū tōkei yōran_ (1947), Wong's source, is public domain at the National Diet Library
  (<https://dl.ndl.go.jp/pid/1454605>, frame 84). Its Table 56, pp. 159–160, gives Beijing by month from August 1939
  (`boj-1947`; from the Federal Reserve Bank's own figures), the same as Wong's from August 1941. Its notes say the
  1945 figures are gold prices, not commodity prices: from February 1945 Tianjin's gold quotations for Beijing
  ("昭和二十年二月以降天津金相場ニヨル"), from 1945 gold bullion for Shanghai ("昭和二十年以降ハ金塊相場ニヨル").
  That explains Shanghai's new base, and it means Beijing's 1945, integrated earlier the same day from Wong (who
  doesn't say this), wasn't a price index: removed. November 1943 in Beijing is 1,239 or 1,289 in the scan; Wong's
  1,289 is kept, which his inflation column confirms. Episode: North China 1939–1944. The rest of this section
  is as first written.
- **Manchukuo, added the same day on the user's decision:** `X-CNM` moved from China's economy (in practice
  Nationalist China's prices) to one of its own, `CN-MC` ("Manchukuo"), with Table 56's Hsinking column, June 1937
  = 100, July 1937 – November 1944, from the Manchukuo Central Bank (C; 1937, six months, D; episode 1937–1944).
  December 1937 is printed 100 after 114 in November, and kept as printed; January 1945 (254) breaks the run and
  is left out. A yuan of 1932–1936 now converts only through its own year's rate, since nothing gives
  Manchukuo's prices before 1937.

- **Source:** T. H. Wong, "The 'internal financing mechanism' and (hyper)inflation in the wartime Japanese Empire",
  _Financial History Review_ 32 (1) (2025), 43–81, Table 6, pp. 69–70 (open access, CC BY 4.0): monthly wholesale
  prices in Tokyo, Beijing and Shanghai, August 1941 – August 1945, 1936 = 100, from the Bank of Japan's _Senjichū
  kin'yū tōkei yōran_ (1947). Read from the page images; every month-on-month change agrees with the table's own
  inflation column. Found by following works that cite Young (1965), which the user couldn't borrow.
- **Tiers:** C, because the index follows "the movement of official prices, not black market prices" (p. 44); D for
  a year of five months (Beijing's 1939, Shanghai's 1941). Episodes carry the months: North China 1939–1944,
  Central China 1941–1944.
- **Left out:** Shanghai's 1945 (1,239 in January, against 94,170 in November 1944): the column's heading says 1936 =
  100, but the figures are on another base the table doesn't give, so there is no way to join them. A single
  year on its own would have no rate to convert through. Beijing's 1945 is
  left out too: Tianjin's gold price (see the revision above).
- **Also found:** Takagi, "Building a Potemkin Village in Occupied China" (Asian Growth Research Institute working
  paper 2025-10), Table 1: yearly wholesale price inflation in Tianjin and Shanghai, 1938–1943 (from Kuwano 1965
  and Young 1965), and the Central Reserve yuan's official rate from 8 March 1943, "CRY100=URY18" (100 to 18 of
  the Federal Reserve Bank's). Not used: another city, and the paper doesn't say whether its rates compare yearly
  means or year ends, so they can't be joined to Beijing's months. A lead for `X-CNF` in 1938–1940.

### The occupation rupee of Burma, 1942–1945 (2026-12-17, R-095)

- **What:** `X-MMJ`, the Japanese occupation rupee (notes in rupees from 1942, in kyats from 1944), in an economy
  of its own, `MM-OCC`, as for Malaya and the Philippines. Code: `scripts/data/sources/burma-occupation.ts`.
- **Prices:** Bank of Japan, Statistics Bureau, _Senjichū kin'yū tōkei yōran_ (1947), Table 57, p. 161 (`boj-1947`;
  public domain, National Diet Library, <https://dl.ndl.go.jp/pid/1454605>, frame 85). Rangoon's price index,
  quarterly from March 1943 to June 1945 and for August 1945. No base is printed; every city has 100 in December
  1941, so December 1941 = 100. The kind of index isn't stated. Read from the page image; Rangoon's column is clear, and Huff (2020, Table 3.4, p. 99) gives Burma's prices at the end of the occupation as 1,856.5 times those at its start, Rangoon's last figure over the base.
  Months between printed ones are filled log-linearly (derived), and 1942, which isn't printed, is filled between
  December 1941 and March 1943 (705). Each year is the mean of its months: C for 1943–1944, D for 1942 and 1945
  (January–August, sixfold from June to August).
  Yearly only: the monthly build needs a year of twelve printed months, and the table prints quarters.
- **Rate:** 1942 only, at par with the Burmese rupee (Huff 2020, p. 88: "colonial currencies were allowed to
  circulate at par alongside Japanese military scrip"), at the rupee's par of 1s 6d, 40/3 to the pound (C). Later
  years convert through the prices back to 1942.
- **Not used:** the same table's Batavia and Medan, whose 3s and 8s can't be told apart in the scan
  ([R-095's report](investigations/R-095-occupation-currencies/REPORT.md)).

### The military yen of Hong Kong, 1942–1945 (2026-12-17, R-095)

`X-HKJ`, "Japanese military yen", 1942–1945 (Hong Kong's legal tender from 26 December 1941; a catalog year of
1941 would take the Hong Kong dollar's yearly rate from the Federal Reserve's table), in
`scripts/data/sources/hongkong-occupation.ts`, in Hong Kong's economy (the user's decision). No price index for
Hong Kong in the war has been found, so it converts in its own years only.

- **Rates:** the Debtor and Creditor (Occupation Period) Ordinance (No. 24 of 1948), Schedule, paragraph 3, in the
  1950 revised edition of the Laws of Hong Kong, Cap. 250, pp. 50–51 (University of Hong Kong, Historical Laws of
  Hong Kong Online; the earlier item address gave a 404, and the site doesn't answer scripts, so it was read from
  the scan for the user through their browser on 2026-12-17, then checked by Claude Code against the page image in
  a copy in the user's cache): Hong
  Kong dollars "to be taken as equivalent to 1,000 military yen": 800 through 1942; 600 to April 1943, then 560,
  520, 480, 390, 320 and 280 from October; 260, 200, 160, 120, 120, 90, 80, 60, 48, 40, 32 and 24 in 1944; 20, 16,
  16, 16, 12, 8, 4 in January–July 1945, 4 for 1–15 August, "Nil" after. Yen per pound = 1,000 ÷ the figure × 16,
  the Hong Kong dollar's par; the year is the mean of its months. C for 1942–1943, D for 1944–1945, when the yen
  fell tenfold within the year.
- **The scale values debts, not trade:** the occupation's official rate was HK$2 to the yen from 26 December 1941
  and HK$4 from mid-1942 (Wikipedia, "Japanese military currency (1937–1945)"; the League's _Statistical Year-Book
  1942/44_, p. 202, has 0.50 and 0.25 yen to the dollar). Shown as a display-only link `HKD` → `X-HKJ` at 2.

### The new emission of 1780 (2026-12-17, R-093)

`X-USN`, "New emission dollar", 1780–1781, in `scripts/data/sources/phillips.ts`: the bills the states issued under
Congress's resolution of 18 March 1780, guaranteed by the United States, which took the old Continental bills at
forty to one (Bullock 1895, p. 137); valued in silver through the Spanish dollar, as `X-USC` is (the user's
decision).

- **1780:** at par, as issued (D). By 27 November 1780 Josiah Quincy wrote that "two dollars of it were given for
  one hard one" (Phillips 1866, p. 171).
- **1781:** Massachusetts's scale of depreciation for the new emission, in J. B. Felt, _An Historical Account of
  Massachusetts Currency_ (1839), p. 196 (public domain; archive.org `historicalaccoun00feltuoft`, read from the
  page image): 1⅞ to one in specie from 27 February, 2¼ from 1 May, 3 from 25 May, 4 from 15 June to 1 October 1781. The year is the mean over its days, 3.09 (derived). D: Felt calls 1⅞ "much more favorable than the market
  price".
- **After:** the bills "continued to circulate until after 1790" (Bullock, p. 138); Massachusetts settled for them in
  1794 "at the rate of four for one of specie" (Felt, p. 211). Values stop in 1781, as the user decided.
- **Link:** `X-USC` → `X-USN`, 18 March 1780, 40, B, display-only.
- **How it was found:** Bezanson, _Prices and Inflation during the American Revolution_ (1951), couldn't be had, so
  the works on the period that cite or precede it were searched: Felt has the Massachusetts table, which also gives
  the old bills' legal values (40 to the Spanish dollar in April 1780, 75 from 27 February 1781). New Hampshire's
  scale of 3 July 1781 (Library of Congress broadside, archive.org) has the old bills only. Pennsylvania's market
  rates for the new emission (Bezanson's) are still open.

### The occupation dollar of Malaya and Singapore, 1942–1945 (2026-12-16, R-095)

`X-MYJ`, the Japanese government-issued dollar, legal tender from 23 February 1942 at par with the Straits dollar, in
`scripts/data/sources/malaya-occupation.ts`, with an economy of its own (`MY-OCC`, "Japanese-occupied Malaya"), as
the occupied Philippines has (the user's decision). From Kratoska, _The Japanese Occupation of Malaya_ (University
of Hawaiʻi Press, 1997), an archive.org loan, both tables read twice from the page images.

- **Prices:** Table 6.5, pp. 202–203, Singapore's weighted cost of living, December 1941 = 100, from the Registrar of
  Malayan Statistics' "Sliding Scale of Values of the Japanese Dollar Throughout the Period of Occupation" (1947,
  CO852/726/3): July (195.1) and November (259.6) 1942, then every month to May 1945 (10,980). The year is the mean
  of its months: B for 1943 and 1944, C for 1945 (January–May), D for 1942.
- **Rates:** Table 11.8, p. 332, the value of Malayan $100 in occupation currency under the Debtor and Creditor
  (Occupation Period) legislation, the second revised scale: 100 to December 1942, 105 in January 1943, 224 in June,
  254 in July, 455 in January 1944, 1,010 in July, 2,000 in January 1945, 10,300 on 1 August, 95,000 on 12 August,
  "no value" from the 13th. The book prints these months only; the others are filled log-linearly (D, derived).
  The book doesn't say outright that the second scale was enacted. Through the Malayan dollar's par (60 dollars =
  7 pounds) and sterling's $4.03 (1940).
- **The Malayan dollar** (`X-MYD`) has no rate for 1942–1944 (its peg in `curation.ts` ends in 1941).

### The Japanese military peso of the Philippines, 1942–1945 (2026-12-16, R-095)

`X-PHJ`, the notes the Japanese army issued from January 1942, in `scripts/data/sources/philippines-occupation.ts`,
with an economy of its own (`PH-OCC`, "Japanese-occupied Philippines"), as the Confederacy has (the user's
decision).

- **Prices:** Bureau of the Census and Statistics, _Bulletin of Philippine Statistics_ I (1) (September 1945), Table
  A, p. 9: the cost of living of wage earners and low-salaried workers in Manila, 1941 = 100, by month, January
  1942 – January 1945 (107.7 to 87,318.6). Read from the page image of Google's scan (the text layer is
  unreadable); each figure agrees with the table's purchasing power of a peso. The year is the mean of its months
  (B); 1945 is January only (C). An episode, 1942–1945, carries the months.
- **Rates:** the Ballantyne scale, "Value in military notes of one Philippine Peso", by month: 1.00 through 1942,
  1.05 to 2.50 in 1943, 4 to 90 in 1944, 120 in January 1945, "None" in February; prepared for the Philippine
  Government by a United States Government expert and "generally recognized by the Philippine courts" (Gibbs,
  _American Chamber of Commerce Journal_ 25 (10), October 1949, p. 431, from the University of the Philippines
  Diliman's repository). Read from the page image: the type's 5s look like 6s, and June 1944 (15) and March 1943
  (1.15) follow the scale's steps. Times the peso's par of two to the dollar (C). Hartendorp, _The Japanese
  Occupation of the Philippines_ (archive.org loan, read for the user), p. 205, uses the same scale: 1945's
  payments "when the Japanese notes, by the scale, were worth 120 to 1".
- **The peso itself** has no rate for 1942–1944 (its peg in `curation.ts` ends in 1941). Its prices (Clio Infra)
  mixed the two moneys: Manila's index in notes in 1942–1943, something near pesos from 1944 (R-101).
- **The peso's prices in 1943–1944 (2026-12-17, R-101, the user's decision):** Manila's index divided month by
  month by the Ballantyne scale, so in pesos (derived), joined to Clio's 1941: 261.5 and 432.6 on 1941 = 100 (D),
  where Clio has 388.6 and 520.1. 1942 (the same figure either way) and 1945 stay Clio's. `PH_PESO_PRICES` in
  `philippines-occupation.ts`. A peso of 1943 is now worth 49% more in today's pesos, one of 1944 20% more; and the
  two routes from a military peso (its own prices, or the scale then the peso's) now agree.

### Switzerland's prices before 1914, and the Macrohistory check (2026-12-17, R-102)

- **Swiss prices, 1804–1913:** the Federal Statistical Office's Historical Statistics of Switzerland, table T 5.1.1,
  "Grosshandels- und Konsumentenpreisindizes 1804–2003" (hs-d-05.02.01; terms of use OPEN-BY, "Open use - Must
  provide the source"), the consumer price column on 1914 = 100 (Föllmi, 2001, before 1914), joined to the app's
  1914 (B). In place of Clio Infra's rates from 1850, which rise 1.78-fold over 1870–1913 where this index is flat
  (100.3 to 99.9) and the Macrohistory database agrees with it; from 1914 the two agree within 2%. A franc of 1870
  was worth about 79% too much in today's francs. Swiss prices now start in 1804. The user's decision.
  `scripts/data/sources/swiss-prices.ts`.
- **`pnpm data:macrohistory`** (`scripts/data/check-macrohistory.ts`) compares the app's prices with the
  Macrohistory database's for its 18 economies over seven spans from 1870, and fails on a drift over 25% unless
  `ACCEPTED` explains it (Spain, 1870–1950: R-103). The database is downloaded to `.cache/sources/`, never
  committed or shipped, as its licence requires (see the licence section above).

### BIS's rounded early levels, rebuilt from its rates (2026-12-17, R-102)

BIS's long price series prints its index levels (unit 628, 2010 = 100) to few digits where they are tiny: Chile's
1928–1932 are all 5E-07 and 1933–35 6E-07, so the app's Chilean prices moved in steps of up to 20% a year. Its yearly
rates (unit 771) are printed in full. `bisCpi` (`scripts/data/sources/index.ts`) now rebuilds every level before an
economy's last one with fewer than four printed digits from the rates, chained back from the first level printed
in full (Chile's 1962). Chile's 1928–38 then match the League of Nations' Santiago index (_Statistical Year-Book
1938/39_, Table 122) within 0.5%. Chile changes by up to 7.8% (1811–1956, the earlier years with the 1928 anchor);
Colombia and Israel by 0.1% at most.

### Spain's prices, 1830–1953, from Maluquer de Motes (2026-12-17, R-103)

`cpi.ES` for 1830–1953 is Maluquer de Motes's index, _La inflación en España. Un índice de precios de consumo,
1830-2012_ (Banco de España, Estudios de Historia Económica 64, 2013): Cuadro A1.4 (pp. 98–99, base 1913, two
decimals) for 1830–1935, and Cuadro A1.7 (p. 104, whole numbers; from 1936 the INE's urban index) for 1936–1953,
joined to A1.4 at 1935 and to the app's later series at 1954 (B). The two tables agree within 0.6% in the 92 years
compared; over 1954–1960 the index and the app's series rise 1.502- and 1.499-fold. Before 1830 Clio Infra's rates
continue, rescaled to the new 1830. In place of Clio's rates, which are nearly flat over 1870–1913 where this index
and the Macrohistory database's both rise; a peseta of 1870 is now worth about 38% more in today's money, one of
1913 about 14% more. The Bank's terms ("Se permite la reproducción para fines docentes o sin ánimo de lucro,
siempre que se cite la fuente", p. 2) were accepted by the user on 2026-12-17. Read from a copy of the Bank's PDF in
the user's cache; the Bank's repository refuses scripted requests. `scripts/data/sources/spain-prices.ts`. Spain's
exception in `pnpm data:macrohistory` is gone.

### United States prices, 1700–1773, from McCusker (2026-12-16, R-093)

US prices (`cpi.US`) started in 1720 with Clio Infra. Now they start in 1700, and 1700–1773 come from McCusker,
"How Much Is That in Real Money?", _Proceedings of the American Antiquarian Society_ 101 (2) (1992), Table A-2,
column 6, pp. 323–325 (the composite index, 1860 = 100). Read from the page images of a copy in the user's cache; the
text layer is unreadable. In `scripts/data/sources/mccusker-prices.ts` (the user's choice).

- **From 1774 Clio Infra's US series is McCusker's** (the Brady–David–Solar index): the two agree to 0.01% in every
  year 1774–1909, so the join at 1774 is exact.
- **Before 1774 they differ:** by up to 21% in single years (1725, 1737) and by 12.7% in the level of 1720 against 1774. McCusker's is wholesale prices at Philadelphia in silver: Bezanson's index of 1720–1774, converted from
  Pennsylvania currency at its exchange on London (C), and for 1700–1719 his index of five commodities from
  Bezanson's papers (Table A-1), spliced in 1720 (D).
- **Effect:** Continental currency and the colonial pounds before 1774 reach today through these prices; years
  1700–1719 now have a route.

### Russia's prices, 1885–1912, from Gregory (2026-12-16, R-099)

Russia's prices had a gap in 1911–1912 between Clio Infra's run (1853–1910) and Arnold's (1913–1923). Filled in
`scripts/data/sources/soviet.ts` with the user's choices: Gregory's index replaces Clio Infra from 1885, and the
broadest of his three indices is used.

- **Source:** Gregory, _Russian National Income, 1885–1913_ (Cambridge University Press, 1982; figures cited as
  facts), Table A.1, p. 205, column (2c): average retail prices of 66 goods in various regional markets (Podtiagin),
  weighted by workers' budgets, 1913 = 100, from Strumilin, _Ocherki ekonomicheskoi istorii Rossii i SSSR_ (1966),
  p. 89. Read from the page image of a copy in the user's cache and checked against column 1÷2c (retail sales over
  the index). B.
- **Join:** the same base as Arnold's index (1913 = 100), so 1885–1923 is one run. Clio Infra's rates carry it back
  to 1853, joined at 1885 (C).
- **The other two indices** (Petersburg, 27 goods, rent excluded; Moscow–Petersburg, 39 goods) rise 11% and 6%
  from 1910 to 1913, against Podtiagin's 6%.
- **Clio Infra against Gregory, 1885–1910:** Clio's rates swing far harder: −22% in 1893 and in 1894, +27% in 1907,
  −12% in 1910, where Podtiagin's index moves −11%, −16%, +13% and −4%, and the two capitals' indices less still.
  Its source isn't stated.
- **Not used:** Markevich and Harrison, "Great War, Civil War, and Recovery: Russia's National Income, 1913 to 1928"
  (Maddison Project WP-2, 2011): national income at 1913 prices, with no price index.

### Soviet Russia's prices and rates by month, 1913–1924 (2026-12-16, R-096, R-098)

Russia (`RU`) had no prices between Clio Infra's run (1853–1910) and 1989, so the roubles of 1918–1924 had yearly
rates and nothing to convert them through time. Added in `scripts/data/sources/soviet.ts` (the user accepted the
recommendations: a run of its own; an episode from 1918; 1922's rate revised).

- **Source:** Arnold, _Banks, Credit, and Money in Soviet Russia_ (Columbia University Press, 1937; figures cited as
  facts), read from the page images: Table 9 (p. 49, retail prices, 1913 = 1, yearly for 1914–15, then quarterly
  and monthly to December 1917); Tables 15, 19 and 27 (pp. 91, 128–129, 186–187: the All-Union index of the
  Department of Labour Statistics on the first of every month, January 1918 – March 1924); Table 26 (pp. 182–183,
  the official dollar and chervonets in paper roubles on the first of each month, December 1922 – March 1924).
  Yurovsky (1925), pp. 82–83: the gold ten-rouble coin's purchasing power in Moscow in January, April, July,
  October and December 1922. Transcriptions in `docs/research/investigations/R-096-russia-1917-1924/data/` and
  `R-098-russia-months/data/`.
- **Yearly prices (derived):** 1913 = 100; each year the mean of its figures, log-linear by day. 1914–15 C (Table
  9's yearly figures), 1916–17 D (few figures; the retail index joined to the Labour index in January 1918 without
  an overlap), 1918–23 C. Joined since R-099 to Gregory's index for 1885–1912 (next section); a break at 1989.
- **Months:** an episode for `RU`, 1918–1924 (`HYPERINFLATIONS`). Prices: each month's mean of the Labour index,
  January 1918 – February 1924, C. Rates: the paper rouble (`X-RUE`) and the roubles of 1922 (`X-SUA`) and 1923
  (`X-SUC`) from Table 26's official dollar, December 1922 – February 1924, C; January–November 1922 between the
  gold rouble's paper price (the Labour index times the coin's purchasing power over 10, Yurovsky, for January,
  April and July; Gosplan's indices for August–October) times the dollar's gold par of 1.9434, D; the chervonets
  (`X-SUD`) as Table 26's dollar over its chervonets, B. No monthly rates for 1918–21 (Table 14 is by half-year).
- **1922's yearly rate:** 7.50 million paper roubles to the dollar (was 6.71 million), 750 in the rouble of 1922, D:
  April and July added, and December valued at Table 26's official dollar rather than the gold rouble's official
  price times the par, as 1923 is.

### Continental currency, 1775–1781 (2026-12-15, R-093)

The catalog had no money of the Continental Congress. Added `X-USC`, "Continental currency" (the user's code),
in `scripts/data/sources/phillips.ts`, filed under the US, valued in silver through the Spanish dollar.

- **Source:** Phillips, _Continental Paper Money_ (1866; public domain, archive.org `continentalpaper00phil`),
  Appendix D, "Scales of Depreciation for the Settlements with Individuals", Pennsylvania, p. 207, January 1777 –
  May 1781, read from the page image (the user chose Pennsylvania's scale over Congress's and Bullock's highest
  rate). Bullock, _The Finances of the United States from 1775 to 1789_ (1895), pp. 132–138, for the comparison
  table, the 1780 resolution and the funding of 1790 "at the rate of one cent on the dollar".
- **Figures:** the year's mean, Continental dollars per Spanish dollar: 2.625, 5.0, 21.875, 63.25, and 132 (1781,
  five months). 1775–76 at par (the user's choice), as no scale recognizes depreciation before 1777.
- **Rule (derived):** times the Spanish dollar of 1772 to the ounce (31.1034768 / 24.443 = 1.27249), points on
  the silver hub with no joining (`reach` 0). Tiers C, and D for 1775–76 and 1781.
- **Checked against** the Philadelphia merchants' books (Phillips, p. 218): the scale lags the market by a month
  or two at the end of 1780 (December: 75 against 100).
- **To today** (2026-12-16): through the Spanish dollar into the US dollar (`pricesForward`), with US prices
  (Clio Infra, C) from the year of the amount: 100 of 1779 are \$96.90 of 2020. Clio's US prices are HSUS
  series Z 557 for 1721–1774 (wholesale, in colonial currency) and David and Solar's index from 1775 (in coin,
  inferred), checked year by year; see R-093.
- **Open** (R-093): the new-tenor notes of 1780; monthly values; pictures.

### The Confederate States dollar, 1861–1865 (2026-12-15, R-092)

The catalog had no money of the Confederacy. Added `X-XCD`, "Confederate States dollar" (the user chose the code;
one currency through the reform of 1864, as the user decided), in `scripts/data/sources/schwab.ts`, filed under the
US for the country filter. No economy: it has no price index yet, so only "convert then inflate" has a result.

- **Source:** Schwab, _The Confederate States of America, 1861–1865_ (Scribner, 1901; public domain, archive.org
  `confederatestate00schw`), p. 167, "Average Monthly Value in Currency of One Gold Dollar", February 1861 – March
  1865, compiled "especially on the market reports in the Richmond, Charleston, and New Orleans papers". Read from
  the page image; the OCR layer agrees. Start: "The issue of Confederate treasury notes began with that authorized
  on March 9, 1861" (p. 9).
- **Figures:** the year's mean of the months, in Confederate dollars per gold dollar: 1.07 (1861, 11 months), 1.75,
  9.01, 23.5, 57.3 (1865, 3 months).
- **Rule (derived):** times $20.671834 an ounce, a rate to gold (`to: 'XAU'`), which `build-history.ts` crosses
  through gold's own dollar rate, so the result is in greenbacks: 1.10, 1.54, 6.12 and 11.93 to the paper dollar
  for 1861–64. Tiers: 1861 C (quoted regularly only from July), 1862–64 B.
- **1865** (2026-12-16): month by month to the greenback, Schwab's 53, 58 and 61 over Mitchell's price of gold in
  greenbacks in New York (_Gold, Prices, and Wages under the Greenback Standard_, 1908, public domain, archive.org
  `goldpricesandwa00mitcgoog`, Table 2, p. 6: 216.2, 205.5 and 173.8 for 100 gold dollars, read from the page
  image): 24.5, 28.2 and 35.1, averaged to 29.28 (`to: 'USD'`), C. Crossed at the year's 157.3 it was 37.25, D.
- **Prices** (2026-12-16): Lerner's index of commodity prices in the eastern Confederacy (_Journal of Political
  Economy_ 63, 1955), January–March 1861 = 100, monthly from January 1861 to January 1865, as Burdekin and
  Weidenmier reprint it (NBER Working Paper 9230, 2002, data appendix, read from the page image of a copy in the
  user's cache; © the authors, figures cited as facts). A new economy, `US-CSA` ("Confederate States"), with yearly
  prices for 1861–1864 (the mean of the months, B) and an episode of high inflation, 1861–1865: Lerner's months,
  and `X-XCD`'s rate by month, Schwab's price of gold over Mitchell's price of gold in greenbacks (Table 2, pp.
  5–6; p. 5 from archive.org `goldpriceswages0000unse`, which the other scan lacks), B. Cross-check: the paper's
  own price of gold in Confederate notes is within a dollar of Schwab's (22 against 21 in January 1864).
- **2026-12-16** (R-092): Lerner's February–April 1865 (6,427, 8,336, 9,211) from Historical Statistics of the
  United States, Millennial Edition (Cambridge University Press, 2006), Table Eh128–130, series Eh128 ("Jan-Apr
  1861 = 100"; the same figures as Burdekin and Weidenmier's for every month both give), read in the user's
  signed-in browser; © Cambridge University Press, figures cited as facts. A yearly price for 1865, the mean of
  January to April (C), source `hsus-2006`.
- **Open** (R-092): April 1865's rate, for which there is nothing beyond Schwab's "1000 : 1 at the end of the
  following month" (p. 167). Schwab's Appendix I gives 22 commodities' monthly prices (1860 = 1.00) and their
  groups, no general index.

### Older currencies, and sources for them (2026-12-04)

56 currencies that the ISO codes and CLDR leave out (`scripts/data/older-currencies.ts`), from the Prussian thaler and the Ottoman lira to
the interwar złoty, each with quoted dates, sub-units and links. With the new sources below, 2,951 currency-years of rates were added. No earlier rate
changed. Nothing is linked where no stated rate joins two currencies of one name (the Baltic ones, the złoty, the yuan).

- **South-East European Monetary History Network, data volume (2014)** (`sources/seemhn.ts`; workbooks at bankofalbania.org; non-commercial
  reproduction with acknowledgement). Rates: Greece 1877–1914, Romania 1882–1914, Bulgaria 1890–1918, Serbia 1892–1913 (from the price of gold
  coins), Albania 1927–39. Prices: Greece 1914–41, Bulgaria 1887–1941, Romania 1921–40, Albania 1928–37. Yugoslavia has only wholesale prices: not used.
- **Austria's prices 1800–1959** (`sources/oenb-cpi.ts`): Hubmann, Jobst and Maier (2020), table 6, every year checked against the printed
  inflation rates (table 7). They replace the earlier figures from 1937, which were up to 5% off in single years around 1950 and 9% overall. The schilling of
  1925 is now joined to that of 1945 at 1.5, through the Reichsmark (C: only the first 150 per person were exchanged at par).
- **Argentina 1885–98** (`sources/williams.ts`): the average gold premium, Williams (1920), pp. 62, 139 and 156.
- **Silver coins** (`sources/us-mint.ts`): the US Mint's yearly value of silver, 1837–1911 (read from the page image), for Mexico 1858–98, Ecuador
  1884–98, Hong Kong 1895–1911 and Japan 1872 (R-030, 2026-12-11). Within about 5% of the market where both are known. Rated C.
  Applied through the pound, so in 1862–78 the dollar is the paper greenback, as in Clio Infra's rates to the pound.
- **Nicaragua 1946–87:** the IMF, and everyone who uses it, has 1.46 times the official rate (10.30 in the 1960s instead of 7.05). Reinhart and Rogoff have it right.
- **Clio Infra, 1952–56:** Chile's and Uruguay's rates are divided by a million and a thousand million. Undone in `CLIO_UNITS`.
- **Older runs of prices** (`CLIO_PRICE_RUNS`): China, Russia, Siam, Korea, Italy, Poland, Algeria, Cuba, Mauritius and Greece before 1914. A break keeps them apart
  from the later index, so they compare years within the run only. Germany 1800–72 is chained; it is mostly food and swings more than twice as much as the Bundesbank's index.
- **Bermuda, Cuba and Monaco:** the World Bank's GDP deflator, rated C.
- **Left out:** Danzig, the gold yuan, the Spanish real; the peso and Malayan dollar under Japanese occupation.

- **Older currencies' start years (2026-12-16, R-091):** fourteen currencies whose `validFrom` was only the first year
  of their series now start when they came into use (`VALIDITY_FIXES`, lineage.ts, with the quotations): Venice's
  lira 953, the Navarrese penny 1134, the Genoese lira 1139, the Viennese pfund 1194, the livre tournois 1203, the
  Valencian lliura 1247, the Castilian maravedí 1252, the Majorcan lliura 1300, the Cologne albus 1372, and the
  pounds of Virginia 1645, Maryland 1659, New York 1672, New Jersey 1681 and North Carolina 1712. No rate changes:
  the years before a series have no values. Eight keep their series start, drawn with a dotted lead-in
  (`data-starts.ts`). Frankfurt's currency is now the pfennig Metz measures, not a gulden of account of 240 of them:
  Frankfurt's 15th-century gulden of account was 24 schillings of 9 heller (Schneider 2010, p. 106 n. 26, citing
  Bothe 1906), and the gulden of 60 kreuzer dates from the ordinance of 1551 (de.wikipedia, "Gulden"). Its values
  are now a 240th of what they were; the pfennig starts about 1160, when Frankfurt became a royal mint (Schneider,
  p. 103). Report: investigations/R-091-currency-start-years.

- **Currency events from official sources (2026-12-16, R-100):** 254 pegs, devaluations, revaluations, floats and
  suspensions of the gold standard, from the IMF's annual reports for 1947–1969 and 1972 (par-value schedules and
  their changes, tier A; © IMF, read from copies in `.cache/`) and its press releases of September 1949 (on FRASER,
  read by OCR), the Fed's _Banking and Monetary Statistics 1941–1970_ (footnotes to the rate tables, B) and the
  League of Nations' _Statistical Year-Book 1934/35_ (pp. 219–220, the depreciation table, B)
  (`currency-events-official.ts`). 29 of them correct or re-cite a Wikipedia event, which keeps its quote as
  support: the day for Canada 1949, 1950, 1962 and 1970, Norway, the Netherlands and Belgium 1949, France 1949,
  1958 and 1969, Spain 1959 and 1967, Finland and New Zealand 1967, Japan 1931 and 1971, Norway and El Salvador 1931,
  Belgium 1935 and Ecuador 1932; the Deutsche Mark's revaluations dated when they took effect (6 March 1961,
  26 October 1969, 21 December 1971, not the bpb's dates of decision); Tunisia 1964 at 0.525 to the dollar; the
  Philippine peso's 1962 change a float, not a devaluation (its par value of 2 held until November 1965). New:
  the first par values of December 1946 and later ones, even where they made a rate official without changing it,
  and sterling's float of 23 June 1972. Dates are when a change took effect, where the source gives it; otherwise
  the date announced (the September 1949 press releases). Rates set per SDR in December 1971 are turned into
  dollar rates by the dollar's 1.08571 per SDR in the same table (derived). Every quote is checked against the
  PDF's text (`pnpm data:citations`); the IMF's 1949 press releases and some table pages of the reports needed
  OCR, so table rows are quoted cell by cell. Not added (17, listed in the handoff): duplicates, Jordan in 1949
  (it used the Palestine pound) and two rates the IMF itself qualifies (tier C). Report:
  investigations/R-100-currency-events.
- **The IMF's reports for 1970 and 1971 (2026-12-16, R-100):** downloaded by the user, as the IMF's site refuses
  scripted downloads; © IMF, kept in `.cache/`. Their notes on par values (1970 pp. 134–135, 1971 pp. 155–156) and
  the footnotes to the exchange-rate charts (1971 pp. 136–137) give 20 more events, tier A, from the franc's
  devaluation of August 1969 to the floats of the mark and the guilder from 10 May 1971; three Fed-dated events
  (the franc and the mark in 1969, Canada in 1970) now cite the IMF.
- **The remaining Asian gaps and the afghani (2026-12-17, R-013, R-106):** 99 currency-years in `FX_PEGS`, from
  Indochina's statistical yearbooks for 1913–22 and 1923–29 (public domain; the piastre, 1917–30), Nepal Rastra Bank's
  working paper 3 (© the bank, figures cited; the Nepalese rupee's market rate, 1933–51), a CIA handbook of 1956 (US
  government work; the tögrög, 1943–49), the IMF's reports (the afghani 1949–54, the Vietnamese currencies 1975–82, the
  Indies guilder 1946–49, the riel 1975), the BIS's year-ends (South Vietnam 1962–74) and Wikipedia (the pataca 1950–66).
  The IMF dataset's afghani of 1955–94 is divided back to the rates the IMF printed at the time (R-106). Its 1994–2001
  figures are dropped for the official rates in the AREAER of 1995 and the CIA Factbook of 1999.
- **The pataca 1936–49, the mohar 1878–1931 and the riel of 1974 (2026-12-17, R-107; the user's choices):** the pataca
  at par with the Hong Kong dollar, the market's rate (Chan, _The Macau Economy_, 2000; licence not stated, facts
  cited), where the UN's trade values imply the same within 2%; the official 5.50 escudos stay for 1942–45 only, at D. The
  mohar at 2.56 to the Indian rupee from 1878, not 2.4: Nepal Rastra Bank has 128 to 100 fixed in 1877, and 1.28 in each
  year 1926–32; Landon (1928) has about 124. The Nepalese rupee gains 1932. The riel of 1974 is 689.2, weighted by days: the
  BIS's 391.125 averaged January to August only. From October it uses the US Treasury's _Treasury Reporting Rates of
  Exchange_ (US government work), a new source. The decrees on the pataca weren't found. See the
  [report](investigations/R-107-macau-nepal-cambodia-fx/REPORT.md).
- **Exchange arrangements, 1980–1999 (2026-12-17, R-100):** 128 events, tier A, from the IMF's _Annual Report on
  Exchange Arrangements and Exchange Restrictions_, 1981–1999, read from copies in the user's cache. Each
  country's chapter lists the year's changes by day; an extraction of the entries naming a devaluation, peg, float,
  basket, currency board or unification gave 537 candidates, from which the clear changes of regime and
  devaluations of about 10% or more were taken, with the rate where one rate to the US dollar (or the French franc,
  pound or Deutsche Mark) is stated. Each quote is the entry's opening, checked on its page. Six replace
  Wikipedia's dates (AUD 1983, BWP 1980, BGL 1997, FIM 1991 twice, OMR 1986).
  A second pass dated or corrected 17 more of Wikipedia's year-only events and added the austral's peg of 1991
  (listed under R-100 in BACKLOG.md).
- **More pegs and floats from Wikipedia (2026-12-17, R-100):** 18 events, tier B. Entries to ERM II ("European
  Exchange Rate Mechanism"): the litas and tolar on 28 June 2004; the Cypriot pound, lats and Maltese lira on 2 May
  2005; the lev and kuna on 10 July 2020. From each currency's article: Argentina's fixed rate of 14 August 2023
  (350), crawling peg of 15 November 2023 and band float of 14 April 2025; the tenge's peg of 2 September 2013;
  the hryvnia's float of 7 February 2014; the Iraqi dinar's devaluation of 19 December 2020; the naira's pegs of
  1993 and 2015 (197); the cedi's float of 1990; the dong's devaluation of 2009; the old Syrian pound's SDR peg of 2007.
- **Later pegs and floats from Wikipedia (2026-12-17, R-100):** 16 events, tier B, each quoted from its
  currency's article: the Australian dollar's tie to the US dollar in 1967, its revaluation of 9 September 1973
  and its float announced on 9 December 1983 (and "September" for the 1974 move the IMF dates by quarter); the
  Jordanian dinar's peg of 23 October 1995; the Slovak koruna's ERM II entry (28 November 2005) and revaluations
  (17 March 2007, 28 May 2008); Iceland's one-day euro peg of 7–8 October 2008; the Saudi riyal's peg of 1986,
  made official on 1 January 2003; the markka's ECU peg and devaluation of 1991, float of 1992 and ERM entry of
  1996; Mexico's peg of 1988 ("Mexican peso crisis"). The IMF's 1977 and 1978 reports give the Nordic
  devaluations of 1977 by month only, so those stay dated by year.
- **The Reichsmark of 1924 (2026-12-16, R-100):** a peg on 30 August 1924 (Wikipedia, "Rentenmark") at 4.198
  to the dollar, derived from the Fed's _Banking and Monetary Statistics, 1914–1941_, p. 531 ("1924-Jan. 1934,
  1 Reichsmark = $0.2382", its rate for the Reichsbank's gold), tier B. The PDF's page is one less than the
  printed one (offset −1 in `cite.ts`). Also the schilling's tie to the mark in 1976, from Wikipedia, by year.
- **The IMF's reports for 1973–1980 (2026-12-16, R-100):** downloaded by the user; © IMF, kept in `.cache/`.
  16 events from their narrative (1974 pp. 54–55, 1975 pp. 65–66, 1978 p. 24, 1980 p. 47), tier A: the 1973
  revaluations of the mark, guilder and krone, the dollar's devaluation of 18 October 1973, the franc's and the
  peseta's floats of January 1974, Costa Rica's par value of April 1974, Iceland's devaluation of 2 September 1974,
  the rand's and the Australian dollar's moves of 1974 and Fiji's basket of 1975 (by year), the Scandinavian
  devaluations of 1977 (by year) and the EMS realignments of September and November 1979.
- **Returns to gold, 1925–1929 (2026-12-16, R-100):** fourteen stabilisations dated from the notes to the New
  York exchange table of the League's _Statistical Year-Book 1929_ (p. 236, B): Chile, Finland, Belgium, Brazil,
  Siam, Poland, Ecuador, India, Italy, Greece, France, Bolivia, Bulgaria and Czechoslovakia. The notes date Belgium's,
  France's and Italy's, which Wikipedia gave by year only. Rates only where a note states one (India's 18 pence to
  the rupee, 13.3333 to the pound, derived; Siam's 11 ticals to the pound); the table's gold parities are too
  garbled in the scan to quote.
- **Before 1914 (2026-12-18, R-116):** 66 events for 30 currencies, tier B, in `currency-events-early.ts`: suspensions, resumptions and legal
  parities from 1797 on. Mostly from Conant (1915), with Willis (1901), Muhleman (1895), Subercaseaux (1922) and Kemmerer (1916), all public
  domain in the US. A metal dropped or added with no new parity is the kind `standard`, by the user's decision
  ([report](investigations/R-116-early-events/REPORT.md)).
- **Currencies in use, and events since 2000 (2026-12-18, R-117):** 232 events for 103 currencies (181 at A, 51 at B), in `currency-events-modern.ts`.
  From the IMF's exchange-arrangements reports (1981–1999, and the overviews of 2012–2014, 2016 and 2017) and country reports, central banks' own
  releases and laws, and, at B, the Bundesbank's metadata on its exchange-rate statistics, World Bank and CEPAL reports, and Wikipedia last. 25
  replace an event held before. Two of those were wrong: the koruna's ERM II rate of 2008 is 30.1260, and Ukraine confirmed a float in February
  2000 rather than devaluing. The IMF's changes of label are not events ([report](investigations/R-117-modern-events/REPORT.md)).
- **European currencies that have ended (2026-12-19, R-125):** 116 events for 66 currencies (33 at A, 82 at B, 1 at C), in `currency-events-ended-europe.ts`. Bosnia’s official rates of 1992–94 are the National Bank’s, from Kreso (1997) through a thesis (Tilburg, 2014, table 5.4). They replaced Liganda’s two pegs of 1993 on 2026-12-25. The yearly rates, 2,400 to the mark for August to December 1992, 80,000 for 1993 and 650,000 for 1994, are estimates of the market’s at D; the first two rest on Sulejmanagić (_Dinar_ 22, 2004) and newspapers. Bosnia’s starting rate of August 1992 is from newspapers of the time in Infobiro (Mediacentar Sarajevo; quoted only, as the archive allows non-commercial use). Yugoslavia’s of 1992–98 cite the National Bank of Serbia’s own file of official rates (`nbs-official-1990-2001`, a workbook; found 2026-12-24). The pounds of Catalonia, Valencia and Majorca and the Cologne albus have theirs, 1454–1733, from Feliu (1991), Mateos Royo (2011) and Metz (1991). The Milanese lira’s of 1672 and 1678 are from the printed edicts, with the older values from Sitoni’s list in Argelati (1750, vol. II; public domain). A rise of 1665 in that volume’s other tables is not used: the edict of 4 April 1669 calls that of 4 December 1664 the latest.
  From the BIS's annual reports (1936–1942 and 1954), the League's year-books to 1941/42, the IMF's reports, central banks' own histories, Conant, and
  Wikipedia last. A rouble rate in francs is in units of the rouble, so 3 francs to the rouble is ⅓. Wikipedia's 9.52 leva to the dollar in 1957 and 250
  Serbian dinars to the Reichsmark in 1941 conflict with better sources and were not used ([report](investigations/R-125-ended-europe-events/REPORT.md)).
- **Ended currencies of Asia and Africa (2026-12-19, R-126):** 188 events for 85 currencies (56 at A, 130 at B, 2 at C), in
  `currency-events-asia-africa.ts`. From the IMF's reports, and, at B, Schuler's _Tables of modern monetary history_ for Africa and Asia (2005, a draft under
  copyright, quoted as work in progress, `schuler-africa-2005` and `schuler-asia-2005`), the League's year-book for 1941/42, Chalmers (1893) and Pamuk (2000).
  Schuler's riel of 1968 is corrected to 1969 from the UN's rates, and his rupie rate is the wrong way up. The currency boards' laws are in Johns Hopkins's Digital Archive on Currency Boards (public domain or posted with permission; a browser only) ([report](investigations/R-126-asia-africa-events/REPORT.md)).

### Hungary 1914–24 and Poland across the war (2026-12-19, R-020)

- **`botos-2015`** (no licence stated; figures cited as facts by the user's decision): Botos, _Múltunk_ 2015(3), tables 6–9, pp. 118–132. Monthly changes
  of Benő Gál's index for Budapest, 1922–24. Only yearly averages (**derived**) are shipped. The chain for 1923 ends 12% below the printed December, and
  the difference is spread over the months.
- **`nicb-1927`** (public domain in the United States): National Industrial Conference Board, table 43, p. 207. The same index at each year's end from 1914
  (1 July 1914 = 100). The averages for 1914–21 are **derived** from a steady rise between those levels. Rent was frozen and many prices controlled.
- Both chain at 1925 to the League's index. Clio Infra's 1924 was December's level, 30% above the year's average.
- **Poland:** the UN's index for Warsaw, 1937 = 100, has 98 in 1938 (1951 edition, p. 429) and 7,597 in 1945 (1948 edition, p. 368, part of the year), so 77.5
  times (**derived**). The Polish office's free-market index has 87. 1940–44 stay blank.
- **Bulgaria 1948–52** has only a chart, so it stays blank.

### Prices: indices that stopped, eastern Europe, the WEO and China (2026-12-17, R-009, R-020, R-022, R-078)

Full evidence, licences and checks are in each investigation's report. In short:

- **Indices that stopped (R-009, `sources/stale-cpi.ts`).** `faostat-cp` (CC BY 4.0) carries Curaçao, the Cayman Islands, New Caledonia and
  Burma to 2025; the Cayman Islands' year is the mean of March, June, September and December, as FAO interpolates the rest. FAO marks
  Burma's months from August 2022 as imputed (B, then C from 2024). `wb-mpo-er`: World Bank staff's rates for Asmara (C, D from 2022).
  `sy-psc-2026`: Syria's statistics commission, all rights reserved, figures cited with attribution by the user's decision. From 2011 it
  replaces the World Bank's (R-108, B for 2011–2019): the IMF's months are the bureau's on 2005 = 100 to September 2012, and on
  2010 = 100 from October 2013, joined without rescaling. The bureau's own monthly tables average to the commission's figures in 2011–2016. Yemen
  still ends in 2014.
- **Eastern Europe (R-020).** `un-syb-1948`, table 138: Bulgaria 1942–47 and Bucharest 1941–47. `un-syb-1951`: Warsaw 1939. Official prices in
  Bulgaria, so black-market buyers paid more. Bulgaria's 1952 link is now
  25 to 1, the ratio for prices, not cash's 100 to 1 (the user's decision), as for Poland in 1950.
- **The WEO against the app (R-022).** The World Bank's 1994 for Cambodia averages three months, its 1996 for São Tomé is December's, its 1993
  for Armenia isn't the mean of its months, and Mongolia's index changes base in January 1995. Replaced from World Bank reports of 1990–99
  that print the national offices' tables (no licence stated; figures cited by the user's decision) or from the WEO.
- **China 1937–50 (R-078, `sources/china-inflation.ts`).** `china-handbook-1950` (public domain), table 2, p. 443: national retail prices,
  1937–47, in place of Clio Infra's 1938–41, whose fall in 1938 four other series contradict. 1947 is the mean of its twelve months,
  3,786,835. 1948 and 1949 have months but no yearly figure. 1950 is joined at D by the geometric mean of 22 goods' wholesale prices in
  Shanghai, 19,135.9 old renminbi to a fabi of 1937 (**derived**), from the compilation of the Shanghai Institute of Economics (1958); no
  licence stated, figures cited as facts. Other estimates run from 15,000 to 28,000.

### Laws and official accounts for currency changes (2026-12-18, R-006)

- 65 lineage links cite better sources, quoted only: laws and decrees (Argentina, Australia, Bolivia, Chile, the Czech Republic, Ecuador,
  El Salvador, Peru, Poland, Slovakia, Turkey, Ukraine, Uruguay, Venezuela), central banks' own accounts (Argentina, Brazil, Croatia,
  Indonesia, Israel, South Korea, Latvia, Mexico, South Africa), the BCEAO's history, and the IMF's annual reports. The
  reuse terms of each site weren't examined one by one. URLs are in `cite.ts`.
- Six dates changed. The Guinea-Bissau peso began on 28 February 1976, not 1975, so ten months of 1975 now convert.
- Seven sources give only the day (or only an earlier step), so Wikipedia stays the source of the ratio and they are listed beside it:
  `X-LYP→LYD`, `X-NZP→NZD`, `X-UYN→UYP`, `X-CNR→CNY`, `X-HUP→HUF`, `X-ATK→X-ATC`, `X-DEP→X-DER`.

### Exchange rates averaged from part of a year (2026-12-18, R-111)

The World Bank, BIS and IMF average whatever months the IMF has, so a year with months missing can be far out. Ten
currency-years were, and are dropped in `FX_EXCLUDE`. Replacements:

- **The IMF's _Exchange Arrangements and Exchange Restrictions 1986_, pp. 541–542:** the old dong at 12.06 until 14
  September 1985 (the app had 186) and the new one at 15 from 15 September. Official rates on those dates, not
  averages; C.
- **Central Bank of Iraq, _Annual Bulletin 2003_, table 18** (`cbi-bulletin-2003`, page image read): the dinar's market
  rate averaged 1,936 in 2003; B. The bulletin states no terms; the user accepted shipping the figure with the
  source named (2026-12-18). Its quarters average the Penn World Table's 1,929 and 1,957 for 2001 and 2002, now B.
- **The UN's yearly averages** (`un-ama`): the tögrög 1990 (C), the dobra 1991 (B), and the karbovanets 1992, the
  Soviet and Russian roubles 1992 and the Moldovan leu 1994 (D).
- **Penn World Table 11.0:** the New Taiwan dollar 1983, 40.06 (B).
- **Bulgaria 1990**, 2.19, goes from A to C: it is the official rate, and most trade paid auction rates of 7 to 10 (`imf-areaer-1991`, p. 69).

Screens and the harmless cases: [R-111](investigations/R-111-part-year-fx/REPORT.md).

### Prices: part-year averages and hidden changes of base (2026-12-18, R-109)

The World Bank's yearly index is the IMF's yearly series, so the two are not independent. Comparing it with the IMF's months, the WEO and
national reports found a wrong year in fourteen economies. In nine, the year is where two bases meet, so every earlier year moves too.

- **From the WEO (`imf-weo`):** DR Congo 2009, Djibouti 2012, Belize 1998–2005, Iraq 2006, Kenya 2006–08 (the revised index, by the user's
  decision: the statistics bureau gave up the old method in 2009), Ghana 1999–2004, the Maldives 2002–05, Georgia 2002, Albania 2002, and
  Rwanda 1994–95 at C, as no prices were recorded from April 1994 to March 1995.
- **`wb-rou-1991`:** World Bank report 9497-RO, volume 1, paragraph 1.67, p. 33: Romania's prices rose 5.1% on average in 1990. 1991 is 161.1% (EBRD).
- **`cbl-2009`:** Central Bank of Lesotho, annual report for 2009, p. 16: 7.3% on average in 2009. The index changes base in March 2009.
- **`cbn-2002`:** Central Bank of Nigeria, Statistical Bulletin 13, table C.3.1a, p. 147: 1983–87. No licence is stated in this or the two reports above;
  single figures are cited with the source named, by the user's decision.
- **Croatia 1986–92:** the means of the IMF's months, as the World Bank's years are rounded to one or two digits.
- **Checked again on integration:** the printed pages for Romania, Lesotho and Nigeria, and the means of the months for Croatia, Lesotho and Nigeria.
- **Unsettled:** [R-115](BACKLOG.md#r-115).

### Six European currencies (2026-12-18, R-120)

Added as the user decided; evidence in `docs/research/investigations/R-120-europe-currencies/`.

- **Danzig gulden** (`X-PLD`, 1923–1939; economy `PL-DZ`, "Free City of Danzig"; `scripts/data/sources/danzig.ts`). Rates: New York's months for December 1923 and
  1924 (League of Nations, _Memorandum on Currency_, 1926, p. 116), 25 to the pound for 1925–27 (C), then the League's percentages of gold parity (`lon-fx.ts`).
  Within 0.3% of the złoty in 1936–38, with which it was at par. Prices: Danzig's cost of living, 1925–38, joined at 1934.
- **By silver, all C** (`scripts/data/sources/ancient.ts`): the Roman scudo, 1753–1866 (24.53 g, 24.23 g from 1818, 24.21 g from 1835); the Papal lira, 1866–1870, and the Sardinian lira,
  1816–1861 (4.5 g each); the Lombardo-Venetian lira, 1823–1858 (3.898 g); the Maltese scudo, 1755–1825 (9.894 g, then 9.10 g from 1801 by the Sicilian dollar). The weights are
  Liganda's, checked against Kelly's _Universal Cambist_ (1821) or a legal rate, all within 2%.
- **Limits:** no prices at home for the last five in their years. Rome's bank notes passed below silver by an amount Kelly doesn't give. The two scudi start where their silver is
  sourced, not where they began (`data-starts.ts`).
- **Licences:** Liganda is cited for facts; Kelly is in the public domain; the League's volumes as before.

### Eight Asian and African currencies, and the riyal from 1928 (2026-12-19, R-119)

Added as the user decided; evidence in `docs/research/investigations/R-119-asia-africa-currencies/`. Rates are in `FX_PEGS` (`scripts/data/curation.ts`) unless said.

- **Hyderabad rupee** (`X-INO`, 1854–1959): 7 to 6 Indian rupees, C for 1904–30 and B for 1931–50. Dated figures of 1909, 1931 and 1949 agree within 1.5%. None before 1904:
  the rate swung "violently in 1901 and 1902". India's prices stand in for the state's.
- **Korean yang** (`X-KRJ`, 1633–1905) and **won** (`X-KRW`, 1905–1910): 5 yang to the yen in 1894–96, 10.175 in January 1905 in nickel coin (both C); the won at par (B). The
  Dai-Ichi Bank's report of 1909 puts the change in 1905, where Wikipedia has 1902. The old "won" of 5 yang is not the new one.
- **Zanzibar ryal** (`X-TZS`, 1882–1908), 2⅛ Indian rupees (C); **Zanzibar rupee** (`X-TZZ`, 1908–1935), at par (B). **East African rupee** (`X-KER`, 1906–1920), at par (B; C in 1920).
- **Ethiopian birr, 1894–1936** (`X-ETM`): 23.44 g of fine silver (C; `sources/ancient.ts`), 5% under the "about 2s." of 1913.
- **Tibetan tangka** (`X-XTB`, 1763–1941): 3 to the Indian rupee, 1906–19 (C). In the 1920s it moved between 3⅓ and 7, so no one rate is given. Its issuer is Tibet (`X-TIB`), by the
  user's decision of 2026-12-19, an exception to filing a state under the country it lies in.
- **Saudi riyal:** `SAR` now starts in 1928. Values for 1928 (the par of 10 to the gold pound, C), 1933 (December's 23 to the pound, at the Federal Reserve's 5.1159 dollars for that month, C)
  and 1943 (30 US cents, B). Other years before 1952 have none.
- **Licences:** the books are cited for facts with short quotes; the 1943 document and the Federal Reserve's tables are US government work.

### Coins and banknotes in use (2026-12-19, R-127)

Every currency in use has a list in its details. The default is its Wikipedia infobox (CC BY-SA 4.0); lists in `scripts/data/sources/coins-and-notes.ts` replace it where the issuer's own
page, or the article's text, shows it wrong or it has none. Only the denominations are taken from central banks' and mints' pages, with a short quote. Commemoratives have a heading of their own, by the user's decision of 2026-12-19. See the [report](investigations/R-127-coins-and-notes/REPORT.md).

### The Neapolitan ducat's silver, 1784–1817 (2026-12-19, R-131)

Evidence in `docs/research/investigations/R-131-neapolitan-ducat/`; the figures are in `TWO_SICILIES_STANDARDS` (`scripts/data/sources/ancient.ts`).

- **What was wrong:** 18.5 g of fine silver a ducat, from Italian Wikipedia's carlino of 1759, was carried to 1817. It missed the mint's changes of 1784 and 1794.
- **Now:** 18.957 g for 1784–1794 and 19.119 g for 1795–1817, both B (derived from Liganda's and Carboneri's weights). The law of 1818 kept the second, so the step of 3.3% in 1818 is gone.
- **Check:** Kelly's assays (1821, vol. 2, p. 165) of coins of 1791 to 1805 give 19.11 to 19.22 g.
- **Limits:** the value is the coin's; from 1795 the banks' paper was worth far less. For 1734–1783 see R-132, below.
- **Licences:** Kelly is in the public domain; Liganda and Carboneri are cited for facts.

### Seven American currencies (2026-12-19, R-129)

Added as the user decided; evidence in `docs/research/investigations/R-129-americas-oceania-currencies/`. Rates are in `FX_PEGS` (`scripts/data/curation.ts`); those before the US dollar in
`scripts/data/sources/ancient.ts`.

- **Nova Scotian pound** (`X-NSC`, 1750–1860): 1.111 to the pound sterling to 1833 (C), 1.25 from 1834 (B). **Dollar** (`X-NSD`, 1860–71): 5 to the pound by law (A); 75 cents to Canada's 73 in 1871.
- **Prince Edward Island pound** (`X-PEC`, 1785–1871): 1.111 to 1824 (C), 1.5 from 1844 (C) and 1849 (B). In between, as it fell: 1.156 for 1825–26 (D); then, all C, 1.32 from 1827, but 1.333 in 1828, 1.325 in 1833, 1.44 in 1834, 1.45 in 1835 and 1.444 in 1836–43. From 1827 these are market rates (McCullough 1984, Graham 1988). It became 3.24 dollars, not Wikipedia's 4.866.
- **New France livre** (`X-CAL`, 1662–1840): four to three of France's to 1717, par to 1759, six to the Spanish dollar from 1760. It ends in 1840, since some accounts used it "into the 1840s".
- **Buenos Aires paper peso** (`X-ARC`, 1826–81): the exchange's yearly price of the gold onza, or of the gold peso, in paper pesos, from Agote's _Informe_ of 1887, pp. 378–380 (B), for every year but
  1867–75, when the bank changed notes at 25 (122.5 to the pound, B). His yearly means agree with his months within 2.5% but in 1826, 1841 and 1866, where the months' mean is used. 1876 and 1881 are
  derived from months. Clio Infra's 1879–81 is in gold pesos and is excluded.
- **Suriname card money** (`X-SRC`, 1761–1826): 2.75 to the Spanish dollar to 1791 (D) and in 1799 (C). To the pound: 12.6 in 1800–02 (Eyma's letter of 1802, C), 24 in 1806 (Fabius, D) and 1807, 48 in 1811, 40 in 1812 (D), 25 in 1813.
  To the Dutch guilder: 1.2 in 1792–98 and 1814 (D); by year from 1.58 in 1816 to 2.8 in 1823 and 3.01 in 1825 (van Stipriaan 1993, p. 441, B); 3 in 1824 (B, a government tariff) and 3.1 in 1826. In dollars these are C, as the Dutch guilder's own rate is. 1803–05,
  1808–10 and 1815 have no value.
- **Republic of Texas dollar** (`X-TXD`, 1837–46): the price of its notes in US money by year, 1840 by the auditor's scale (Gouge p. 269); par in May 1846, when the state took exchequer bills for taxes. 1842 is D.
- **Limits:** the British colonies' rates are pars, not market rates, but for Prince Edward Island in 1827–48. Other economies' prices stand in for a colony's or a province's.
- **Licences:** the books are in the public domain, or, for Shortt (1925), McCullough (1983, 1984), Graham (1988) and van Stipriaan (1993, open access), cited for facts with short quotes.

### The Fijian pound and the New Hebrides franc (2026-12-19, R-129)

Rates are in `FX_PEGS` (`scripts/data/curation.ts`); evidence in R-129's handoff, "Oceania revisited".

- **Fijian pound** (`X-FJP`): the Australian pound's value in 1930 (C); £F111 to £100 sterling in 1931–32 (B) and from 1934 to 1966, not Wikipedia's 111¼; 1.136 to the pound in 1933, our mean by days (C). From Knapman, _Fiji's economic history_ (1987).
- **New Hebrides franc** (`X-NHF`): the Free French franc, 176.625 to the pound in 1941–43 and 200 in 1944–45 (C). From the Bank for International Settlements' annual reports for 1940–41 and 1943–44.
- **Licences:** Knapman is open access at the ANU and the BIS's reports are free to read; both are cited for facts with short quotes.

### New South Wales currency and Tonga in the 1930s (2026-12-19, R-129)

Rates are in `FX_PEGS` (`scripts/data/curation.ts`), the coins in `multiples.ts`; evidence in R-129's handoff.

- **New South Wales currency** (`X-AUC`, 1800–1829): the colony's local pound, below sterling. One plus the premium on sterling: 1.25 in 1809 (D, one shop), 1.20 to 1.44 in 1811–15 (C, our means of the Sydney Hospital contractors' rates), 1.25 in 1823 (D, one month),
  1.15 in 1824–25 (C, our means of quoted premiums), and 60/52 in 1826–28 (B, the dollar at 5s currency and 4s 4d sterling). No value for other years. Prices are Australia's, standing in.
- **Tongan pound** (`X-TON`): par with sterling to 1930 (C) and, in name only, to 1935 (D); 1.25 from 1936 (C for 1936, B after). It was fixed to the Australian pound under an act of 1935 (Little 2017, _Studies in Applied Economics_ 89, free to reproduce without a fee if credited).
- **Licences:** Butlin (1953) is in copyright and the University of Sydney's e-text is for non-commercial use, so it is cited for facts with short quotes. Chalmers (1893) is out of copyright. _Pacific Islands Monthly_ and the National Reserve Bank of Tonga are cited the same way as Butlin.
- **Pictures:** the State Library of New South Wales's photographs on Wikimedia Commons, CC BY-SA 3.0 Australia.

### Six older currencies whose fineness was found later (2026-12-20, R-137)

Added as the user decided; evidence in `docs/research/investigations/R-137-older-fineness/`. Values are in `scripts/data/sources/before-1800.ts`.

- **Staters of Aegina** (`X-XGA`, 580–431 BCE, 12.07 g of silver) **and Corinth** (`X-XGK`, 570–243 BCE, 7.99 g): Head's weights at Hill's finenesses (1899), both public domain; C. Dates from Kroll and Waggoner (1984).
- **Tyrian shekel** (`X-XTY`, 126 BCE – 66 CE, 13.60 g of silver): 14.17 g (Ajdler) at 96.0%, the mean of eight coins of 12 BCE – 52 CE drilled and measured by Ponting and Butcher (Archaeology Data Service, doi:10.5284/1035238; figures cited as facts, files not committed); C.
- **Almohad dinar** (`X-XAK`, 1147–1269, 2.277 g of gold) **and crusader bezant** (`X-XCB`, 1190–1270, 2.332 g): Locatelli (2025), open access; C.
- **Visigothic tremissis** (`X-XVT`, 584–711): 1.516 g at 75%, 50%, 70–75%, 30% and 70% gold by reign, from Yoon (2026), Kurt (2019) and Tomasini (1964), all open access; C and D, joined between.

### Four more currencies from before 1800 (2026-12-20, R-138)

Added as the user decided; evidence in `docs/research/investigations/R-138-pre-1800-second/`. Values are in `before-1800.ts` and `allen-unger.ts` (`scripts/data/sources/`).

- **Spanish real de vellón** (`X-ESR`, 1497–1864): Hamilton's New Castile maravedí, times 34, 1501–1800, and the file's "Spanish Real" 1814–1864 (Allen–Unger, CC0); the silver real to 1500; a twentieth of the dollar 1801–1813 (Kelly, 1821). C.
- **Kraków grosz** (`X-PLK`, 1369–1496): Pelc (1935), from the Global Price and Income History Group's file; no licence stated, cited as facts. C.
- **Piedmontese lira** (`X-ITD`, 1755–1815): 5.311 g of silver, Liganda's account of the edict of 1755, with Kelly; B, and C from 1794.
- **Roman Egypt's drachma** (`X-EGR`, 20–296 CE): four to the denarius, by the official rate, not the coin's silver (Butcher and Ponting, 2005; Howgego and others, 2010; Harper, 2016). C, and weaker where the denarius is.

### Ten more currencies, and two further back (2026-12-20, R-139)

Added as the user decided; evidence in `docs/research/investigations/R-139-missing-currencies/`. Values are in `before-1800.ts` and `ancient.ts` (`scripts/data/sources/`). Ten are new; the Neapolitan ducat and the Sicilian onza reach further back.

- **Song huizi** (`X-CNH`, 1160–1276): a guan of notes in copper coins at market, from Peng (1994, trans. Kaplan) and von Glahn (1996), as written cash, 1,000 × coins / 770 (derived), 1166–1264; the redemption of 1276 at fifty to the Zhongtong guan. D, and E after 1210.
- **Ming baochao** (`X-CNP`, 1375–1505): a string of notes by the silver it fetched, from Peng's table (1994, trans. Kaplan, p. 578, read from the page image), market prices where he gives them, else the official ones; 37.3 g to the ounce. Von Glahn (1996) agrees for 1390–1436. C to 1447, D after.
- **Bremen thaler** (`X-DEB`, 1750–1872, gold): a fifth of the gold pistole, 1.199 g, from Kelly (1821), with Shaw (1895) within 0.2%; B. From 1863, 1.1905 g, as the Coinage Act of 1871 rated it (3 1/93 thalers to the ten-mark piece); A.
- **Genevan florin** (`X-CHG`, 1750–1838, no value 1799–1815): 2.138 g of silver by the écu of 10½ florins (Kelly, 1821), C; 2.079 g by the law of 1816 (Liganda), B. The Genevan franc of 1839 (2.1 florins) makes 2.143 g.
- **Neapolitan ducat before 1734** (`X-ITN`, 1442–1733, R-139): the carlino's weight from the mint report Galiani quotes (_Della moneta_, 1780; 1915 ed., pp. 324–334), at eleven twelfths fine before 1684 (assumed), and del Carpio's ducat of 1684, raised 10% in 1688 and 32% in 1691. 33.3 g falling to 19.6 g. C, D for 1596–1683, B for 1684–1687 and 1691–1733.
- **Sicilian onza before 1735** (`X-ITO`, 1531–1734, R-139): Bianchini, _Della storia economico-civile di Sicilia_, vol. 1 (1841), pp. 333–339: the tarì of the pragmatic of 1531 (3 trappesi 7 acini, 11/12 fine), 81.2 g an onza (B); 74.9 g in 1545–1564 (the printed fineness is a misprint, read as that of 1735, C); 1565–1606 as 1531 (C); none for 1607–1696; Charles VI's silver onza, 62.4 g, for 1697–1734 (C).
- **Burmese kyat** (`X-MMS`, 1752–1885, R-139): a weight of silver, a hundredth of the viss of 3.6516 lb (16.56 g), in flowered silver of 85 parts bau to 15 copper, 13.52 g (Yule, _Mission to the Court of Ava_, 1858; Crawfurd, _Embassy to the Court of Ava_, 1829; Yule's "a rupee and a quarter" agrees within 1.2%). C from 1795, D before; from Mindon's coinage of 1857 the rupee's 10.69 g (C).
- **Swedish mark** (`X-SEM`, 1277–1533): the mark penningar in silver every year, from the rate of the silver mark in about 800 charters (Edvinsson, Franzén and Söderberg, 2010, Table A3.1; Sveriges Riksbank's free copy). C; D where the table prints an interpolation.
- **Portuguese libra** (`X-PTL`, 1248–1434): the silver in its coins at their face, from Henriques's open thesis (York, 2008), after Gomes Marques: Afonso III's dinheiro novo (15.84 g a libra) to 1366, D; Fernando I's and João I's coins from 1367, C, with João I's cycles joined between first and last emissions (E).
- **Cilician Armenian tram** (`X-AMT`, 1198–1375): 2.73 g of silver to 1271 (coin weights and X-ray analyses, Armenian Numismatic Journal 1978 and 1994); 2.04 and 1.38 g through the debasements; 1.65 g from 1301 by the mint standard in Pegolotti (ed. Evans, 1936), with Constantinople's pound (Grierson); C, D, and E for 1365–1375. 1351–1364 blank.
- **Trebizond asper** (`X-XTA`, 1238–1461): 2.79 g of silver to 1297, by its rate at Caffa to the Golden Horde's asper (Grierson, DOC 5), a coin of up to 2.97 g (Wroth, 1911); C. 1298–1348 at 14–15 to the hyperpyron (Wroth; Morrisson and Cheynet) with Pegolotti's gold:silver ratio at Tabriz, and 1430–1461 at 33⅓–40 to the hyperpyron of account (Grierson); D. 1349–1429 blank.
- **Bengal Sultanate tanka** (`X-BDT`, 1338–1576): 166 grains (Thomas, 1866; Wright, 1907) at the assayed fineness: 989 in 1,000 to 1389 (10.64 g of silver), 979 under Aʿzam Shah (10.53 g); C. No later assays, so 1411–1576 holds 166 grains at the mean of the earlier ones, 984 (10.58 g); D. Wang Dayuan's 10,520 cowries to the tanka (Rockhill, 1915) is quoted, not linked: the cowrie series begins in 1669.

### Eight currencies from before 1800 (2026-12-19, R-130)

Added as the user decided; evidence in `docs/research/investigations/R-130-before-1800-currencies/`. Values are in `scripts/data/sources/before-1800.ts`, all by metal.

- **Yuan paper money** (`X-CNZ`, 1260–1368): a guan of Zhongtong notes by its price in silver, 2 guan to the liang of 37.3 g at first, 5 in 1279–86, 10 in 1287–1302, 25 in 1309–11, 30 in 1330 and 1346 (`peng-1994-yuan`, with
  von Glahn; C where the two agree, otherwise D). Peng's 1303 rests on a rule, not a price, and is left out. Nothing after 1346.
- **Reichsthaler** (`X-DEI`, 1566–1750): 25.984 g of silver from the edict of 1566 (B), 25.746 g from 1622 (C), both derived from Shaw. It is the coin, not the thaler of account.
- **Lübeck mark** (`X-DEL`, 1226–1875): Shaw's table to 1325 (D), LSE's sheet for 1350–1515 (C), 31 schillings to the thaler in 1539–62 (D), Hamburg's thaler rate for 1609–22 and its standards for 1667–1724
  (Shaw, pp. 104 and 385; D, Hamburg's mark taken for Lübeck's), 34 marks to the mark of fine silver from 1725 (C). 1563–1608 and 1623–66 are joined across. LSE's
  coins of 1543 and 1551 are left out: they held more silver than the mark was worth.
- **Lion dollar** (`X-NLL`, 1575–1713): 27.68 g at 0.750 (C), then 428 azen from the ordinances of 1606–38 (B).
- **Prague groschen** (`X-CZG`, 1300–1547): read off a Commons chart after Żabiński (1981), not seen; D. Pošvář (1981, `posvar-1981`, open access) backs it for 1384–1407 (C) and gives 1.67 g for 1469–70 (C); 1424–26 and 1483–84 are worked out from his fineness (D). No value for 1427–68 or after 1526. Check only (Spufford): his groschen to the florin imply 9.3 to 14.6 of silver to one of gold in every period.
- **Prussian mark** (`X-PLT`, 1374–1528): LSE's sheet, 22 dates, C. By Foltz's weights for the schilling it follows the good mark in 1416 and the light one from 1450. Units (60 schillings, 720 pfennigs), the sign “m.” and the mint laws of 1528
  are from Foltz, _Geschichte des Danziger Stadthaushalts_ (1912), pp. 17, 57 and 119.
- **Almoravid dinar** (`X-XAM`, 1058–1147): 3.687 g of gold, the means of 58 coins weighed and 57 analysed (_Scientific Reports_ 14, 2024); C, as one standard for the whole period. Locatelli (2025), p. 33, gives 22 carats and 4.10 g in theory, 3.76 g of gold; survivors of 3.86–3.96 g hold 3.54–3.63 g.
- **Vijayanagara pagoda** (`X-INY`, 1336–1646): 2.887 g of gold for 1510–65 only, from the S. Thomé Goa struck to equal it (Codrington, pp. 92–93); C.
- **Links** are all shown and not used to convert.
- **Licences:** Shaw, Codrington and Foltz are in the public domain. LSE's sheets state no licence, so only their figures are used, with a citation. Peng, von Glahn and the Dutch yearbooks are cited for facts with short quotes.

### Vietnam's quan and the tengas of Bukhara, Khiva and Kokand (2026-12-19, R-124)

Added as the user decided; evidence in `docs/research/investigations/R-124-vietnam-cash-tenga/`. Rates are in `FX_PEGS` (`scripts/data/curation.ts`).

- **Vietnamese quan** (`X-VNQ`, 1812–1945): a string of 600 zinc cash, in which copper coins passed for a set number. Strings to the dollar or piastre, C unless marked: 2 to the Spanish dollar in 1812–18 (La Bissachère, 1812; D) and at Saigon in 1819–20 (White, 1823), 1.9 in 1821 (D) and 1.8 in 1822, by an ingot assayed at Calcutta (Crawfurd, 1830); 2 in 1823–32, 2.2 in 1833 (Roberts, 1837) and 2.7 in 1834–38 (all D); 1839 by silver (D); 3.1 in 1840–44 (D), 3 in 1845 (Itier, 1853), 2.9 in 1846–48 (D) and 2.8 in 1849 (Gutzlaff); in Tonkin about 1 franc to the string in 1850, 1.10 in 1851–57 and 1.20 in 1858 (Launay, 1893; all D); in Cochinchina 1 franc in 1859–60 (Luro, 1878; D), 4.5 strings to the Mexican dollar in 1861 (C), 5 strings in 1862 (Grammont, 1863), 1 franc in 1863–68, 95 centimes in 1869–70 (D) and 90 in 1871 (Benoist, 1874); 6.5 in 1872–74 and 1875–78 (D); 7 in 1879 and 1880 (Chambre de commerce de Saigon, 1880; D for 1880); 6.67 in the open ports in 1881 (Toda, 1882); 7.15 at Haiphong in 1882 (Viénot, 1883; D); 8 in 1883 (D); 7.3 in 1884 (D); 6.69 in 1885; 6.9 in 1886–89 (D); 7.07 in 1890; 7.5 in 1891–93 (D); 8 in 1894. From 1895 the rates are Annam's, joined where the two regions agreed at 8: 8 in 1895–1900, C in 1896 and 1899 and D in the others; 7.5 in 1901–02 (D); 7 in 1903–11 (Baffeleuf, 1910; D, but C in 1910); 8 in 1912, 7 in 1913–23, 6 about 1924 (Huỳnh Côn) and 6.5 in 1925–31 (all D); 6.5 in 1932 (C); 7 in 1933; 6.5 in 1934; 6 in 1935–37 (D); 4.5 in 1938–39 (D). Until 2026-12-25 the app followed Tonkin's rates from 1896 to 1931, where the string rose from 6¾ to 2 to the piastre as zinc coin ran out; they are kept in the report. The two regions can't be compared after about 1900. Each figure is a town's or a province's, and the rate moved with the season.
- **Bukharan tenga** (`X-UZB`, 1785–1920): 3.23 g of silver in 1785–1812, the coin of the reform of 1785 (Davidovich and others, 2003; D), 3.42 g in 1813–19, carried back from 1820 by the same 21 tenga to the gold tilla in 1813 (Izzet Ullah, 1843; D), 76 centimes in 1820 (Meyendorff, 1826; C), 3.5 g of silver in 1821–33 (D), 20 kopeks in 1834 (D), 3.56 g of silver in 1835–40 (D), 19½ in 1841, 20 about 1850 by Nebolsin (C) and in 1842–49 and 1851–68 between equal rates (D), 20 in 1869–76 (C); then the market's rates in paper roubles from the _Turkestan Collection_, 21 in 1877, 29 and 29½ in 1878–79, 25 in 1884, 23 in 1885, 24½ in 1887 (C), with D between; 20 in 1890–92 (D), 16 in 1894, 15 in 1895, 16 in 1896 (C), 15½ in 1897–98 (D), 15 in 1899–1900 (C); 15 in 1901–13, fixed at Russia's demand (B), and to 1916 (C), by Becker's statement that Russia's buying and selling kept it there. In 1917–18 (C) 100 paper roubles were 667 tenga, by Mirza Salimbek (pp. 225–226): the tenga of account stayed at 15 kopeks and fell with the rouble, while the silver coin passed for ten of them. In 1919 (D) the paper was 12%, then 4%, then 1% of the silver coin, by Bukhara's state plan of 1923; the app takes the 4%. In 1920 (D) it takes the 1%, close to what the new government’s table gives for September.
- **Khivan tenga** (`X-UZV`, 1819–1920): 2.57 g of silver in 1819 and 1838 (C) and between (D), 6d. in 1840, 13½ kopeks in 1841 (D), 12½ in 1842 (Basiner, 1848; the black tenga), then the white tenga: 20 in 1843–49, between Basiner’s 18¾ and Nebolsin’s rate (D), 21.7 kopeks about 1850, 7d. in 1858, 75 centimes in 1863, 21.9 kopeks in 1870 (C), 20 or 21 between those from 1851 (D), 20 in 1873–75 (C), 1876–81 (D) and 1882 (C), 19 in 1883–86 (D), 17.28 in 1890–92, 18 before them in 1887–89, 14 in 1893 (all D); then the market's rates by the _Turkestan Collection_, 14½ in 1894, 13.3 in 1895, 14½ in 1897, 19½ in 1900–02 (C), with D between (Russian banks paid 12 from 1895 and 14 from 1898); and 1903–13 (B), 5 tenga to the rouble on the khanate's notes of
  1918–19 and in 1920, when the issues went on (Yurovsky, 1928), and the same in 1914–17 (no dated rate; all D).
- **Kokandi tenga** (`X-UZQ`, 1813–1876): 0.48 g of silver in 1813, when it was copper plated with silver, 150 to the tilla of Bukhara (Izzet Ullah, 1843; D); the same in 1814–19 (D), before Umar Khan’s silver coin; 3.35 g in 1820–28, by the silver coin’s value in gold (Davidovich and others, 2003; D); 3.14 g in 1829–40, carried back from 1841 (Potanin; D); 17.4 kopeks in 1841 (C), 19 to 1849 (D), then 20, C about 1850 and in 1866–68, D between, and B from 1869, when Russia's Ministry of Finance fixed it. Its silver was worth 16¾.
- **Prices:** Indochina 1910–42, in piastres (`asi-cost-of-living`, then `lon-syb-1942-44`; C): Hanoi's working class, p. 197 of the _Annuaire statistique_ for 1913–22; 159 for 1925 on 1914 = 100, p. 267 of
  that for 1923–29; then Saigon's, p. 266, joined at 1925, and the League's table 95 from 1931. Read from the page images. Its base is “1914” on p. 267 and 1910–14 on p. 197; taken as printed. Katta-Kurgan 1862–71
  (`schuyler-1876`, p. 285; D): the geometric mean of five foods (derived), for Bukhara's tenga. Each is a run of its own (`CPI_BREAKS`).
- **The quan has no price index.** Indochina's is in piastres, against which the quan moved, so it has no `economy`: convert it to piastres first, then follow prices.
- **Limits:** no local prices for Khiva or Kokand, nor for the quan before 1910. Nothing for Bukhara after 1918. The press rates of 1890, 1896, 1897, 1933 and 1934 are from a typed copy.
- **Licences:** books of 1913 or earlier, cited for facts; Becker (1968) and the press transcriptions are in copyright or unstated, cited for facts with short quotes.

### The Neapolitan ducat's silver, 1734–1783 (2026-12-19, R-132)

Evidence in `docs/research/investigations/R-132-neapolitan-ducat-1734/`; the figure is in `TWO_SICILIES_STANDARDS` (`scripts/data/sources/ancient.ts`).

- **What was wrong:** 18 g of fine silver a ducat for 1734–1758 and 18.5 g for 1759–1783, from Italian Wikipedia. No other source supports either, or a change in 1759.
- **Now:** 19.22 g (18.92–19.57) for 1734–1783, B, derived from a piastra of 570 acini (Carboneri) at 10 ounces 18 sterlini fine in 12 (the decree of 20 December 1756, and Galiani).
- **Check:** Kelly's assay of one coin struck before 1784 gives 18.92 g, 1.6% less.
- **Limits:** the first coins of 1734 may be 1% finer. Bianchini (1841, vol. 2, p. 209) also gives 10 ounces 18 sterlini for Naples under Charles (R-122).
- **Licences:** the decrees (1804) and Kelly are in the public domain; Galiani's edition of 1915 and Carboneri are cited for facts.

### The Sicilian onza and the Montenegrin perper (2026-12-19, R-122)

Added as the user decided; evidence in `docs/research/investigations/R-122-perper-onza/`.

- **Sicilian onza** (`X-ITO`, 1735–1839): 57.79 g of fine silver (56.41–57.79), B, in 1735–1820 (`bianchini-sicilia-1841`): 1,240 cocci (2 ounces, 17 trappesi, 8 cocci) at 10 ounces 3 sterlini fine in 12. Then 57.36 g, B, three ducats of 1818. It is in
  `SICILIAN_ONZA_STANDARDS` (`scripts/data/sources/ancient.ts`). Kelly's assay of scudi gives 56.41 g. Liganda's 61.9 g is not used: it comes out exactly if the gold coins' fineness is applied to the silver.
- **Montenegrin perper** (`X-MEP`, 1906–1918): in `FX_PEGS` (`scripts/data/curation.ts`), C. One Austro-Hungarian krone in 1906–14; in 1916–17 two paper perpera to the krone, by the occupation army's order of 16 June 1916. Coins stayed at one.
- **No value for the perper in 1915 or 1918.** Two prices of gold from late 1915 make about 8 paper perpera to the dollar, which is no yearly mean. The app's krone has no rate for 1918.
- **Why 1735 and 1839:** Bianchini (1841, vol. 2, p. 209) gives the weights and fineness from 1735, the same as Carboneri's for 1785, and says that Ferdinand's reign changed nothing (p. 214). The decree of 1820 that ended
  onze in accounts was not carried out, and a second order took effect on 1 January 1840 (p. 220). Liganda's 10¼ deniers (58.36 g) is no longer used as the upper bound.
- **Signs:** `onʒ`, which Sicilian printers set as "on7" (Palermo, 1813, 1833 and 1840; page images read). Its ʒ is one glyph of Noto Sans, `signs-latin.woff2`. `perp.`, from Montenegrin finance papers of 1914 as Novaković prints them.
- **Links, shown and not used to convert:** the onza to the Neapolitan ducat (3 ducats, 31 December 1839) and the perper to the Yugoslav dinar (8 September 1921; one for one to 5,000 perpera, two for one above).
- **Limits:** the order of 1916 was read through a voucher of 1917 and Novaković, who cite it. No prices for Montenegro are known for these years.
- **Licences:** Kelly (1821) is in the public domain; Carboneri (a web transcription), Novaković and Fabris are cited for facts with short quotes. The onza's photographs are the International Numismatic Club's, CC BY-SA 4.0.

### Macau's retail prices, 1939–1952 (2026-12-18, R-112)

`ine-ultramar-1953`: Instituto Nacional de Estatística, _Anuário Estatístico do Ultramar_ 1953, p. 183 (PDF p. 189), and for 1940 the
_Anuário Estatístico do Império Colonial_ 1949, p. 117; read from the page images of copies in the user's cache. An index on 1939 =
100 of food, fuel and household goods. C; D for 1942–45 (shortage) and 1948 (the total is about 8% above what its parts give). The build also makes 1941 D, as prices more than doubled. A run
of its own: nothing covers 1953–1987 (`CPI_BREAKS`). The volumes state no reuse terms; the user accepted shipping the figures with the
source named. Report: [R-112](investigations/R-112-macau-prices-1939-1952/REPORT.md).

### Prices in Portugal's African colonies, 1939–1978 (2026-12-18, R-114)

Prices in each capital: Praia 1939–78, Lourenço Marques 1939–76, Luanda 1939–62, Bissau 1939–52, São Tomé 1939–53. Praia and Lourenço
Marques lack 1940, and São Tomé 1941–43.

- **To 1953:** `ine-ultramar-1953`, pp. 182–183; 1940 from the 1950–51 edition (p. 210) and, for Luanda, the colonial yearbook for 1949
  (p. 116). Food, fuel and household goods. C; D for São Tomé in 1944, after the missing years. No reuse terms are printed; the user accepted
  shipping the figures with the source named, as for Macau.
- **From 1954:** the UN's _Statistical Yearbook_ 1961, 1964, 1968, 1974 and 1979/80 (`un-syb-1961` and so on), all items, each chained to
  the one before. B; C for Luanda's 1962, which averages fewer than twelve months. The issues are at `unstats.un.org`.
- **Cape Verde, 1978 to 1980:** joined by an estimate (`CPI_JOINS`), 1.0955 × 1.1507, from the UN's deflator for 1979 and the WEO's rise for 1980. D, by the user's decision. It could be about a third too low.
- **The others** stand apart from the later series (`CPI_BREAKS`). Mozambique's only figures for 1977–79 are an assumed 2% a year.

Report: [R-114](investigations/R-114-portuguese-africa-prices/REPORT.md).

### Prices in Colombia 1932–1936 and Thailand 1938–1959 (2026-12-18, R-017)

- **Colombia 1932–36** (`banrep-revista`): the Banco de la República's index of 15 foods in 16 towns, 1923 = 100: 70, 57, 58, 81, 84, 90,
  91 for 1931–37, from its _Revista_, nos. 98 (p. 440) and 110 (p. 451) and 1939 (p. 307). C. It replaces Clio Infra, which has prices up 38%
  in 1933, where this index and the Contraloría's for Bogotá rise 2%. `CPI_JOINS.CO` is gone.
- **Thailand 1953–59** (`un-syb-1961`, table 162, p. 485) and **1948–52** (`th-syb-1945-55`, the mean of the months, derived): Bangkok. B.
- **Thailand 1938–47** (`ibrd-thailand-1950`, p. 15): the Bank of Thailand's cost of living in Bangkok. C, and B for 1946–47. 1942 (177) is
  Ingram's, as Huff (2020), p. 344, prints it. 1939 and 1943 are D: 1939 is the UN's whole number, and 1943 (225) is estimated from the UN's
  (218–228), where Ingram has 265. The build also makes 1944 D, as prices more than doubled.
- **Thailand 1902–37:** Clio Infra's rice and cloth prices, C, now joined at 1938. Over 1915–38 and 1931–38 they stay within 14% of 18 foods.
- **Terms:** the _Revista_, the World Bank's report and the Thai yearbook state none that could be confirmed; the user accepted shipping the
  figures with the source named.
- **Checked again on integration** against the page images: Colombia 1933–35, the World Bank's table and the UN's row.
- **Lead:** Ingram, _Economic Change in Thailand since 1850_ (1955), p. 164, would settle 1943 (lending copy only).

Report: [R-017, second pass](investigations/R-017-thailand-colombia-prices/SECOND-PASS-REPORT.md).

### Histories: no repeats, and the Irish milch cow (2026-12-20, R-128)

- **Repeats:** 53 pages quoted sentences that the Wikipedia article below them, or an earlier passage, also showed. `data:details` now leaves out a
  quoted sentence when at least half its runs of eight words are already on the page (`withoutRepeats`, `scripts/data/sources/histories.ts`), and
  a further section's paragraph when the passages have it. A test checks the built data. Seven passages that said the same in other words, or no
  longer read on their own, were shortened or removed by hand.
- **Milch cow (`X-IEB`):** its article was Wikipedia's "Early Irish law", which says nothing of cattle as money, and is no longer used. Its passages are
  now Joyce's (1913, vol. 2, pp. 385–386, public domain) and one sentence of Kelly's (1997, p. 598).
- **Where they disagree:** Joyce makes a cow equal to an ounce of gold. The app keeps Kelly's ounce of silver (p. 587), from the law texts.
  Joyce's clause is left out of the passage, marked "[…]".
- **Five more articles removed**, by the user's decision (2026-12-20), being about the crop or the state rather than its money: wheat, barley, the
  Navarrese penny, the Pisan lira and the Kushan dinara. Wheat, left with no passage, now quotes Rathbone and von Reden (2015) on Ptolemaic Egypt
  and Chalmers (1893, p. 175) on New France, where it was legal tender from 1669.

### The silver pesos (2026-12-20, R-136)

Added as the user decided; evidence in `docs/research/investigations/R-136-silver-pesos/`. Silver values are in `scripts/data/sources/ancient.ts`, Peru's rates on London in `FX_PEGS`.

- **Peru (`X-PEP`, 1822–1863):** 24.43 g of silver (B) to 1835, then C while debased coin spread from the south. From 1840 the debased peso: 46 pence in 1840 and 42 in 1857–60 (C), 37 in 1861 (B), and 0.8 of the
  new sol, 18 g, in 1862–63 (B). 1854–56 from US consuls, 90 and 82.5 US cents (C); 1841–53 carries 1840's rate (D).
- **Central America (`X-XCA`, 1824–1858):** assays at the US Mint (`eckfeldt-1842`), 24.09 g falling to 22.86 g. B, C from 1840, with worn cut silver (19.5 g, Dunlop 1847) as the bottom of the range.
- **Curaçao (`X-CWP`, 1799–1826):** a peso of account of 8 reaal, the Spanish dollar being 12 and from 1815 15. C.
- **Colombia (`COP`, now from 1819):** 17.17 g, and 18.11 g from 1826, by the small coin of 8 dineros that people used; the full peso of 24.43 g, the app's figure before, is the top of the range. C, D from 1822.
- **Dominican Republic (`X-DOR`, 1844–1861):** paper pesos to the silver peso, from García's _Compendio_: the customs' rates, 10 in 1848 to 50 in 1854 (D to 1850, then C), market rates in 1856–58 (C, 1857 D), and 250
  at the end in 1861 (B). No rate for 1844–47 and 1859–60.
- **Dominican Republic after 1865:** the Treasury's paper (`X-DOT`, 1865–1870) from García, vol. 4, and a US consul, per Mexican silver peso: 7.14 in 1867 (C, derived), 400 from 1868 (D, C in 1869, B in 1870). The peso of 1877–1905 (`X-DOS`): the Mexican dollar to 1896 (D, but C for 1889–94), US consuls' rates in 1897–98 (C), and 5 to the US dollar from 1899 (C), by law in 1905 (B; Schoenrich 1918).
- **Venezuela (`X-VEP`, 1830–1871):** 1.25 pesos to the US dollar (C, derived), from 1848 the law's 1.34⅜, and 6.50 to the pound from 1862 (B), from _Commercial Relations_ 1856 and 1866–67.
- **Newfoundland (`X-NFP`, 1825–1864):** 120 pounds currency to 100 sterling, from Chalmers and the act of 1862 (C, B, then A). It was not equal to sterling, as Wikipedia says.
- **Peru's sol, 1875–1900 (`PES`, and the paper sol `X-PEB`, 1875–1887):** the central bank's yearly rates on London (BCRPData; free to reuse with the source named), read in the Wayback Machine because the live pages had lost their values (B; C where derived; the silver sol's 1881 from its silver, C).
- **Peru's inca (`X-PEI`, 1880–1882):** 48 pence by the decree of 1880, then 10 paper soles, from Armas Asín (2001) and Dargent (2021) (C).
- **Peru's libra (`X-PEL`, 1898–1931):** the sovereign's equal, 10 soles (C, then B).
- **Licences:** the 19th-century books and laws are in the public domain. Flatt (`flatt-1988`, American Numismatic Society) is CC BY-NC, and Dargent is in copyright: figures with short quotations only.

### Histories: the ten weakest pages (2026-12-20, R-128)

- **Passages replaced or added** for the Almohad dinar, Kushan dinara, Parthian drachm, Yuan paper money, Nepalese mohar, Trinidad pound, Khivan tenga,
  Aegina and Corinthian staters and Tyrian shekel. The sources are Head (1911), Chalmers (1893), Peng (1994), Locatelli (2025), MacGahan (1874),
  Schuyler (1876), Walsh (1908), Rhodes et al. (1989), Ajdler, and Bank Al-Maghrib's museum.
- **Kushan dinara:** its article is now Wikipedia's "Kushan coinage".
- **Licences:** Head, Chalmers, MacGahan, Schuyler and Walsh are in the public domain. Bank Al-Maghrib's terms were not looked up: one short quotation.
- **Navarrese penny and Kushan dinara, from copies in the user's cache:** Ibáñez Artica's catalogue of Navarre's coins (Dialnet, article 78976) and
  Bracey's "Coinage of the Kushans" (Encyclopædia Iranica, 2016). Both are quoted briefly. The catalogue's PDF names neither its journal nor its year.
  Zaratiegui (2014) on Cruzat's proposal of 1551 (Dialnet, article 4812152) was read and not used: it is about Castile's money, a century after the
  penny's figures end.
- **The dinara's gold, reign by reign:** measured fineness replaces "taken as fine, 95–269", read from copies in the user's cache. To Huvishka it is
  Blet-Lemarquand's (98.9, 98.2 and 97.3%, proton activation), as Tandon (2023, p. 143) reports it, on his unworn weight of 7.95 g. From Vasudeva I it
  is Bracey's table 2 (a draft, c. 2015), from the density of 139 coins: 96, 88, 90, 93 and 88% to about 311, then 79, 58, 45 and 9%. C to 281, D to 361, E after.
- **Its limits:** density gives gold only roughly, because the copper is not known (Bracey and Oddy, 2010). Mahi's coins are unmeasured. Reigns to 300 are
  Bracey's (2016). Later years follow his reign lengths: Shaka 312–346, Kipunadha 347–375 (derived). Shaka's weight, 7.57 g, lies between
  Mahi's and Kipunadha's (derived). Bracey dates the first gold to 113–127; the start in 95 is kept, since the dates are disputed.
- **Rejected:** the percentages in Maity (1970). Each is the coin's density divided by gold's, which overstates the gold in a debased coin.
- **Not read:** Encyclopædia Iranica on Arsacid coins and the University of Murcia on Navarre's (HTTP 403).
- **Clio Infra's prices, 1946–1964 (R-135, 2026-12-20, the user's decision).** The UN yearbooks' printed indices replace Clio Infra's rates for Bolivia 1960, Haiti 1949–53 (1949 and 1950 blank), Uruguay 1951–59, Nigeria 1958–59,
  Honduras 1951–59, Iran 1953–54, Ghana 1962–63 and Venezuela 1946–51 and 1964 (`CLIO_REPLACED` in `sources/stale-cpi.ts`). Tier B; Venezuela's stay C with the rates around them. Earlier prices move with them: Bolivia's
  2.67 times up, Haiti's of 1948 to 0.47 and Uruguay's to 0.69. Mauritius's prices of 1946–57 are joined to those from 1960 (`CPI_JOINS`, C). Sources: `un-syb-1955`, `un-syb-1962` (14th issue) and `un-syb-1970` (22nd).
- **A check on Bolivia:** the IMF's monthly index runs from 1957, and its average for that year now matches the yearly index, which it missed by 2.7 times before. The app now uses those months.

### Histories: eleven more pages (2026-12-20, R-128)

Passages added from sources the app already cites; no new licence arises.

- **Dominican paper peso (`X-DOT`):** García (1906), vol. 4, pp. 34, 156 and 190, read on the page images: the first
  issue of 23 October 1865, the people's refusal of the paper by January 1868, and the decree of 11 February 1870
  with the dates of every issue.
- **Roman Egyptian drachma (`X-EGR`):** Howgego and others (2010), pp. 3 and 8: whose coinage it was, the closed
  currency system, and its silver from Nero to Hadrian.
- **Aegina and Corinth staters (`X-XGA`, `X-XGK`):** Head (1911). He has Aegina strike again from 404 BCE, with a
  land-tortoise for the turtle. The app's stater ends in 431 BCE; that later coinage is quoted, not valued.
- **Tyrian shekel (`X-XTY`):** Ajdler, pp. 8 and 26: why it was needed, and its types.
- **Bahamas, St Lucia and St Vincent pounds (`X-BSC`, `X-LCC`, `X-VCC`):** Chalmers (1893), pp. 85–91 and 161–165:
  the ratings of the dollar, the cut money, and the acts that ended each currency.
- **Lübeck mark, lion dollar and Tibetan tangka (`X-DEL`, `X-NLL`, `X-XTB`):** Shaw (1895), pp. 383–384; the Dutch
  Wikipedia's dates; Walsh (1906).

The documentation score now also reads a year written with the era first, as Head writes it ("B.C. 431", "B.C.
338-243"). Any page whose text states its years that way gains the point.

## Gaps to plan around (M2)

1. **Dissolved states before ~1992:** SUR, YUM, CSK, DDM have no WB or BIS FX/CPI. Official Soviet/GDR rates are administrative and not market rates. Options: hand-curate the official rates (tier C), or treat these as unavailable with a clear message. _Proposed: curate SUR, YUM, CSK and DDM official rates as tier C; no CPI, so the inflation steps go through the successor where the user pins a later year._
2. **FX 1900–1959:** Clio Infra (CC0) covers ~37–40 countries between the wars, but only 13–15 before 1920. Others stay unavailable with a clear message. The Federal Reserve's _Banking and Monetary Statistics_ (1914–1941, public domain, on FRASER) remains a manual-extraction option for specific gaps. _Proposed: M2 covers 1900+ wherever Clio Infra or BIS has data, tier B._
3. **High-inflation detail** (M6) is unaffected; annual WB/BIS values suffice for M2's "annual average, tier D in episodes".

## Resolved decisions

- **Commercial status:** non-commercial (spec D11). IMF is usable; JST and MeasuringWorth are used only for validation.
- **Clio Infra terms:** found without contacting IISH. The datasets are CC0 on DataverseNL.

## Sources

- World Bank API: <https://api.worldbank.org/v2/>; license: <https://datacatalog.worldbank.org/public-licenses>
- BIS data portal terms: <https://www.bis.org/terms_statistics.htm>, <https://data.bis.org/help/legal>
- Eurostat reuse policy: <https://ec.europa.eu/eurostat/about-us/policies/copyright>
- IMF copyright and usage: <https://www.imf.org/en/about/copyright-and-terms>
- Macrohistory database: <https://www.macrohistory.net/database/>
- MeasuringWorth: <https://www.measuringworth.com/> (footer terms)
- Clio Infra FX to USD: <https://clio-infra.eu/Indicators/ExchangeRatestoUSDollar.html>
- Clio Infra datasets on DataverseNL (license field = CC0 1.0): <https://doi.org/10.34894/NBIFGP> (FX to USD), <https://doi.org/10.34894/5NLBWR> (FX to GBP), <https://doi.org/10.34894/MMUGQL> (inflation); metadata via `https://dataverse.nl/api/datasets/:persistentId/?persistentId=doi:…`
- Frankfurter: <https://frankfurter.dev/>
- fawazahmed0/exchange-api: <https://github.com/fawazahmed0/exchange-api>
- ECB AWM / EABCN: <https://eabcn.org/data/data-sources>
- Wikidata Query Service: <https://query.wikidata.org/>
- Euro conversion rates: Council Regulation (EC) No 2866/98, <https://eur-lex.europa.eu/eli/reg/1998/2866/oj>
- ISO 4217 maintenance agency (SIX): <https://www.six-group.com/en/products-services/financial-information/data-standards.html>

### The last missing currencies of the Americas and Oceania (2026-12-20, R-136)

Bermuda's pound, Curaçao's guilder, British Columbia's dollar, New Guinea's and the Solomon Islands' pounds at par with the money each equalled (Wikipedia, B). British Honduras's dollar (1855–94) and the West Indian dollar of account (1838–1949) from Chalmers, _A History of Currency in the British Colonies_ (1893, public domain; pp. 59, 123, 139–146). The French franc lists Guadeloupe, Martinique and French Guiana from 1944. Details in [R-136's report, §12](investigations/R-136-silver-pesos/REPORT.md#12-the-rest-of-11-2026-12-20).

### Index units of account (2026-12-20, R-136)

Chile's UF (Banco Central de Chile, daily values, 1977–2025), Mexico's UDI (Banco de México, SIE series SP68257, 1995–2025), Uruguay's UI and UP (INE, 2002–2025 and 2018–2025) and the IMF's SDR (IMF Exchange Rates, `XDR_USD` period average, 1970–2025), as yearly averages of the daily values in `scripts/data/sources/index-units.json`. Brazil's URV (1994) at par with the dollar. Colombia's UVR (2000–2025) and UPAC (1972–1999) from the Banco de la República's series 850 and 90 (suameca; CC BY-SA 4.0). Ecuador's UVC (1993–1999) derived from its rule in Suárez Giordano (1994) and the IMF's monthly CPI, C; see [R-136's report, §13](investigations/R-136-silver-pesos/REPORT.md#13-index-units-of-account-2026-12-20).

### The Napoleonic Italian lira, and Zimbabwe's US dollar page (2026-12-20)

- **Italian lira of 1806–1823 (`X-ITK`):** the Napoleonic Kingdom of Italy's lira, by the decree of 21 March 1806,
  kept in Lombardy–Venetia until Austria's lira of 1 November 1823. Valued at 4.5 g of fine silver, the franc's
  (Liganda, "Monetary History: Lombardy-Venice", already cited; Wikipedia, "Italian lira"), tier C as the Sardinian
  lira. Links, shown only: Milanese lira → it at 27 to 20.723 (the informational link from the Milanese lira to the
  lira of 1862 now ends here), and it → the Lombardo-Venetian lira at 87 to 100 (Liganda). Its picture is a 5 lire
  of 1809, Paris Musées, CC0. The text links had read "Italian lira" in Napoleonic passages as the lira of 1862.
- **US dollar in Zimbabwe (`X-USD-ZW`):** its page showed the article on the Zimbabwean dollar of 1980–2009, the money
  it replaced. It now shows "Zimbabwean bond notes", with passages from the old article's section on the dollar's
  abandonment: foreign money made legal in January 2009, the currencies accepted from 2014, and the demonetisation of 2015. The Zimbabwean dollar's entry (`X-ZWF`) is dated 2009 because it carries the fourth dollar's code; its eras
  give 1980–2009, as for the other 20 entries that join codes.

### The Italian lire of 1848–49 and 1859–60 (2026-12-20)

- **Italian lira of 1848–1849 (`X-ITE`):** the lira the provisional governments of Venice (the Republic of San Marco)
  and Lombardy coined "in the Sardinian (Italian) standard", demonetised without compensation when Austria returned
  (Liganda, "Monetary History: Lombardy-Venice", already cited). 4.5 g of fine silver, at par with the franc
  (Wikipedia, "Venetian lira"), tier C. The Venetian lira's link of 1848, at 0.5116, now leads to it instead of the
  lira of 1862. Picture: a coin of the provisional government, Museo archeologico del Finale (CC BY-SA 4.0).
- **Tuscan provisional lira (`X-ITT`, 1859–1860):** the "provisional currency denominated in 'Italian lira', equal to
  the Sardinian lira" that replaced the fiorino in 1859, 1.4 to the fiorino (Wikipedia, "Tuscan fiorino"), tier C.
  It ends with Tuscany's annexation by Sardinia after the plebiscite of March 1860 (Wikipedia, "United Provinces of
  Central Italy"); no source dates the change of money itself, so the link to the Sardinian lira takes the
  annexation's month. Named so as not to join the Italian lira's entry. Picture: 5 centesimi of 1859 (CC BY-SA 3.0).

### The last gaps of the Americas and Oceania (2026-12-20, R-136)

Saint Pierre and Miquelon's franc (1890–1959, Wikipedia), British Honduras's Jamaica currency (1784–1854, Chalmers 1893), the Japanese Oceanian pound (1942–45, without a value), sterling in the Leeward and Windward Islands from their acts of 1840–64 (Chalmers), and the Spanish dollar to 1826. Details in [R-136's report, §14](investigations/R-136-silver-pesos/REPORT.md#14-the-last-gaps-in-the-americas-and-oceania-2026-12-20).

### The grivna of kuna (2026-12-20)

- **Grivna of kuna (`X-RUK`, 1001–1199):** Kievan Rus' reckoned in kuny beside the grivna of silver. The kuna was first
  the dirham, then also the Western denarius, and the word had meant a marten skin. Wikipedia, "Money of Kievan Rus'":
  "1 kuna = 2 g of silver = 1/25 grivna" in the tenth and eleventh centuries, so the grivna of kuna is 50 g (derived),
  tier D; in the twelfth century the kuna "became twice as light and was not 1/25, but 1/50 grivna", still about 50 g,
  tier E. Fineness not given, taken as fine. Sub-units 20 nogaty, 25 kuny, 50 rezany. It ends when the flow of foreign
  coin dried up, which the article puts in the twelfth century; no link joins it to the grivna of silver, which ran
  beside it. The aliases "kuna", "nogata" and "rezan" move to it from the grivna of silver. No picture yet.

### Years without a rate in the Americas (2026-12-20, R-136)

Nicaragua's córdoba for 1930–45, from its decrees in La Gaceta (as Justia transcribes them) and the League of Nations' Money and Banking 1942/44, Table IX; Uruguay's gold peso for 1862–70 and 1875–85 at 4.70 to the pound (Díaz 2018); Guatemala's peso for 1859–69, Salvador's for 1877–82 and Costa Rica's colón for 1896–99 from their silver (Young 1925). Details in [R-136's report, §15](investigations/R-136-silver-pesos/REPORT.md#15-years-without-a-rate-2026-12-20).

### Colombia, Paraguay and Costa Rica (2026-12-24, R-136)

- **Colombia:** Mejía and Parra-Montoya (2022), "Currency in Colombia, 1850–1923", _Investigaciones de Historia Económica_ 18, Table 1: pesos of each kind to the US dollar, yearly from 1853. Copyright the Asociación Española de Historia Económica; cited for facts. It gives `COP` for 1853–70, 1876–99 (silver from 1876), 1905–06 and 1915–18, and the paper peso `X-COB` (1886–1905). For 1847–52, Ocampo's essay in Sánchez (1994).
- **Paraguay:** Campos's Paris thesis (1918) and Schurz's US handbook (1920), both on the Internet Archive and in the public domain in the United States, for 1856–1919 with Mulhall (1892) and Prado (2024); the League of Nations' yearbooks for 1935–45. For 1860 Mulhall's _Manual_ (1876); for 1865–70 the scale of the law of 31 July 1871, from Pusineri Scala; for 1890 Ashwell (both on Portal Guaraní, cited for facts); for 1876–79 the Statesman's Year-Book of 1881; for 1921–22 the League's Memorandum on Currency 1913–1925, vol. II, p. 250.
- **Honduras:** Lazo's article of 1888, reprinted in the _Revista de la Universidad_ (Tegucigalpa) of February 1909 and read from the university's scan, for the return of silver before 1879.
- **Costa Rica:** 1914, 1917, 1919 and 1920 read off Young's chart (1925, p. 223).

Details in [R-136's report, §16](investigations/R-136-silver-pesos/REPORT.md#16-colombia-paraguay-and-costa-rica-2026-12-24).

### Haiti, and the First World War in Peru, Ecuador and Venezuela (2026-12-24, R-136)

- **Haiti:** St John's _Hayti, or the Black Republic_ (1884, public domain) and Péan's articles on AlterPresse (2013; figures and short quotes only), for the paper gourdes of 1842–71 and the dollar coin of 1872–80.
- **Peru, 1915–18:** two more yearly series of the central bank, CD12083DA and CD12084DA, free to reuse with the source named. Their titles, lowest and highest, are the wrong way round.
- **Ecuador, 1914–20:** Naranjo's article in the central bank's _Cuestiones Económicas_, Anexo 6 (figures only).
- **Venezuela, 1918–19:** the _Statesman's Year-Book_ of 1919 and 1921, on the Internet Archive.
- **Honduras, 1870:** an order printed in _La Tribuna_, 19 September 2026 (one figure and a short quote). The site refuses scripts, so it was read in a browser.

### The smaller American currencies' missing years (2026-12-24, R-136)

- **Argentina's provinces, 1827–81:** Djenderedjian, Martirén and Moyano, “Un imbroglio monetario”, _Desarrollo Económico_ 61 (233), 2021, open access: yearly prices of the gold doubloon in silver pesos. Figures and short quotes only. Its table also has Córdoba and Tucumán.
- **Danish West Indies:** Sømod, _Mønter fra Dansk Vestindien_, on danskmoent.dk (figures and short quotes only).
- **Bolivia, 1917:** Schurz, _Bolivia: A Commercial and Industrial Handbook_ (1921, US government, public domain), p. 248, in place of a chart whose bar for 1917 repeats 1916's. **Haiti, 1820–25, 1838–39 and 1841:** Ritter (1836), Candler (1842) and Schœlcher (1843), all public domain. **Haiti, 1818–19 and 1842:** Ardouin, _Études sur l'histoire d'Haïti_, vols 10–11 (1860, public domain). **Santo Domingo, 1845–47:** García, _Compendio_, vol. 2 (1894, public domain), and a presidential message to the Senate (1946; figures and a short quote). The years between known rates are labelled estimates (R-136, §22). **Venezuela, 1915–17:** the US Commerce Department's _Supplement to Commerce Reports_, series 48 (1916, 1917, 1919), public domain.
- **Bolivia, 1863:** the monetary law on LexiVox. **Haiti, 1826:** Mackenzie, _Notes on Haiti_ (1830, public domain). **Santo Domingo, 1844:** Escolano's conference paper (figures and a short quote).
- **Haiti, 1867–69** (2026-12-25): letters from Port-au-Prince and Havana in the _New York Herald_ and the _Charleston Daily News_, on the Library of Congress's Chronicling America (public domain), and the US minister's history of Haiti's money, 6 November 1872 (_Foreign Relations_, 1873, public domain).
- **Haiti, 1868–69 by month** (2026-12-25, `haiti-letters-1868`): market letters in the _Nieuwe Rotterdamsche Courant_ and the _Opregte Haarlemsche Courant_, on Delpher (newspapers of 1868–69, public domain), with the _Herald_'s. Gourdes to the dollar, in coin or in bills on Europe. Most letters of 1866 and January 1867 quote the exchange per doubloon of 16 dollars, later ones per dollar. Delpher's and the KB resolver's robots.txt refuse scripts: read it in a browser, or use the KB's open files, such as [1865–69](https://datasets.kb.nl/kranten/kranten_pd_1865-9.zip). That server gives byte ranges, so the zip's index and single months can be fetched (R-136, §25).
- **Colonial pounds, 1692–1774** (2026-12-25): the years McCusker leaves out in New Jersey, Maryland, Virginia, North Carolina and Georgia take the middle of his rates on either side (derived, D).
- **Cuba, 1899–1914** (2026-12-25): Johnson, _The History of Cuba_, vol. 5 (1920), and _The Cuba Review_ (1907), both public domain.
- **The American states' pounds, 1784–93** (2026-12-25): Kelly's _Universal Cambist_ (1821), p. 353, public domain, checked against Morris (1782) and Jefferson (1784).
- **Seven states' pounds in the war, 1775–83** (2026-12-28): the states' own scales of depreciation, paper for one in coin by month. `nj-acts-1784` (New Jersey's acts of 1781), `hening-10-1822` (Virginia, 1781; in place of McCusker's coin rates for 1777–81), `nc-records-24` (North Carolina, 1783), `sc-statutes-1838` (South Carolina, 1783), `georgia-digest-1800` (Georgia, 1783) and `phillips-1866` (Pennsylvania, Delaware, Maryland), all public domain (R-136, §26).
- **Honduras's copper money, 1832–62** (2026-12-28): `dunlop-1847`, `squier-1855`, `squier-1858`, `scherzer-1857`, `wells-1857` and `lazo-1888`, all public domain, and `heritage-3032`, an auction catalogue's note, copyrighted: one figure and a short quotation. The auction site refuses scripts, so it was read in a browser (R-136, §27).
- **The Demerara guilder, 1809–37, and Haiti's gourde, 1884–89** (2026-12-28): `dalton-1855`, `martin-1834`, `martin-1839`, `deleage-1887` and `marcelin-1892`, all public domain, and `demerary-gazette`, a newspaper transcript under CC BY-ND-NC 1.0: three figures and short quotations (R-136, §28).

### Currencies named in other currencies' articles (2026-12-21)

Fifteen currencies that articles name but the catalogue lacked. All but the Honduran real (added 2026-12-28) and the Indies' Japanese guilder are valued by
one fixed rate: to silver or a currency with yearly values in curation.ts `FX_PEGS`, or to a coin valued by its silver
(the Spanish dollar, the livre tournois, the Central American peso) in ancient.ts. None has a
market series.

| Code    | Currency                      | Years     | Value                                                                    | Tier |
| ------- | ----------------------------- | --------- | ------------------------------------------------------------------------ | ---- |
| `X-SAH` | Hejaz riyal                   | 1916–1925 | 24.055 g at .917 (the mejidie's weight, SYB 1930), 22.06 g fine, derived | C    |
| `X-XTR` | Transcaucasian ruble          | 1918–1924 | the Russian ruble at par, 1918 only                                      | C    |
| `X-COR` | Colombian real                | 1820–1837 | 8 to the peso, by the silver of Colombia's own peso (R-136, §20)         | C–D  |
| `X-PLF` | Danzig mark                   | 1914–1923 | the Papiermark at par                                                    | B    |
| `X-ITQ` | Neapolitan lira (Murat's)     | 1812–1813 | the franc at par                                                         | B    |
| `X-ITU` | Luccan lira                   | 1826–1847 | 4.72 g at .666, 3.14 g fine (Wikipedia in Italian, “Lira lucchese”)      | B    |
| `X-SOL` | Italian Somaliland lira       | 1925–1941 | the Italian lira at par; its own silver was never issued (R-167)         | B    |
| `X-CRR` | Costa Rican real              | 1842–1850 | 8 to the Central American peso                                           | C    |
| `X-HNR` | Honduran real                 | 1832–1862 | copper for one in silver, by travellers and an auction note (R-136, §27) | C–E  |
| `X-IDJ` | Japanese guilder (the Indies) | 1942–1946 | none: links only; 100 to 3 NICA guilders in 1946                         | –    |
| `X-TTS` | Trinidadian dollar            | 1798–1814 | the Spanish dollar                                                       | C    |
| `X-TTB` | Tobagonian dollar             | 1798–1814 | the Spanish dollar                                                       | C    |
| `X-INQ` | Arcot rupee (Madras)          | 1806–1818 | 166.477 grains fine (Chalmers 1893, p. 337)                              | B    |
| `X-CNK` | Haikwan tael                  | 1854–1933 | 37.8 g of silver, taken as fine                                          | C    |
| `X-XLP` | Livre parisis                 | 1203–1667 | 1¼ livres tournois, a notional rate                                      | C    |

The sources are each currency's Wikipedia article (Papiermark for Danzig's; "Liang (currency)" for the Haikwan tael;
"Japanese government–issued currency in the Dutch East Indies"), with Chalmers for the Arcot rupee. Years are the
articles' own, but for these:

- **Arcot rupee:** it is older; 1806 is the first year a source here gives its silver.
- **Luccan lira:** its first life, until 1800, is left out; no source here values it.
- **Livre parisis:** the Capetians' money before 1203; it begins here when the livre tournois does.
- **Trinidadian and Tobagonian dollars:** from the first local coins, 1798.
- **Haikwan tael:** from the Maritime Customs' founding in 1854 (its article) until the liang was abolished in 1933.

The Italian Somaliland rupia now leads to the Somaliland lira (8 lire to the rupia) instead of straight to the Italian
lira. "Trinidadian dollar", which the last pass took for the Trinidad and Tobago dollar of 1935, is the dollar of
before 1814. Added on 2026-12-21 too:

- **Hejaz and Nejd riyal (`X-SAN`, 1925–1927):** “the first Saudi riyal had the same specifications as the Hejaz riyal”
  (Wikipedia, “Saudi riyal”), valued as its silver, tier C. The Hejaz riyal passed into it at par in 1925. Its link
  to the riyal of 22 January 1928 (24.055 g at .830, SYB 1930) is one for one and only informational: no source gives
  the rate.
- **Luccan lira:** now valued by its own silver, 4.72 g at 666 thousandths (3.14 g fine), against the 3.15 g that half a
  fiorino gives. The article says the coinage of 1826 largely took up the old republic's, but gives no weight for it,
  so the republic's lira before 1800 stays out.
- **Pictures** for Murat's lira (a half lira of 1813), the Luccan lira (1838), the Danzig mark (100 marks, 1922), the
  Indies' Japanese guilder (1 gulden, 1942) and the Transcaucasian ruble (100,000 rubles, 1923–24).

Not found: pictures for the others.

Added on 2026-12-24:

- **Danzig mark to gulden:** 750,000,000,000 to 1, the last rate, for deposits and debts, on 30 December 1923
  (Liganda, “Monetary History: Danzig (Poland)”). Postage had gone over at 1,000,000,000 on 1 November. The note here
  that no source gave a rate was wrong: this page was already among the project's sources.
- **Lira of the Republic of Lucca (`X-ITB`, 1781–1800):** Florence's lira passed there at 22 soldi (Kelly 1821, p. 243,
  read on the page image), so 1.1 to the Florentine lira, tier D. Kelly doesn't date the rate; the start in 1781 is a
  choice. The link to the franc of 1800 is by silver (derived) and informational.

| Code    | Currency                    | Years     | Value                                                                     | Tier |
| ------- | --------------------------- | --------- | ------------------------------------------------------------------------- | ---- |
| `X-ITF` | Luccan franc                | 1805–1808 | the French franc at par (Wikipedia in Italian, “Franco di Lucca”)         | B    |
| `X-ARE` | Argentine real              | 1813–1881 | 8 to the Spanish dollar; to 1826 only                                     | D    |
| `X-SVR` | Salvadoran real             | 1828–1877 | 8 to the Central American peso; to 1858 only                              | D    |
| `X-MYN` | British North Borneo dollar | 1882–1953 | the Mexican peso to 1897 (C), then the Straits and Malayan dollars at par | B    |
| `X-MNZ` | Mongolian dollar            | 1921–1925 | the Chinese yuan at par, its intended rate                                | D    |
| `X-DEN` | North German thaler         | 1667–1857 | its mint standards: 22.27, 19.49, 18.15 (gold, in silver), 17.54, 16.70 g | B–D  |

All but the Luccan franc are from the currency's own Wikipedia article.

**Mongolian dollar to tögrög:** 1 to 1, the rate at which the old moneys were demonetised on 31 December 1926 (Liganda,
“Monetary History: Mongolia”). Liganda also defines the dollar as 0.7 Chinese tael of fine silver; that is not used, as
it doesn't say which tael. Liganda and the Bank of Mongolia disagree on the Chinese dollar's own rate: Liganda has 1
Chinese dollar to 0.88 tögrög, while the Bank's history has the tögrög rising from “1:0.88” to 1:1 by the end of 1926,
which makes the tögrög the smaller unit, as its 18 g of silver does. Neither figure is used.

## US average prices of bread, rice and electricity (2026-12-23, R-149)

The Bureau of Labor Statistics' average price data, US city average, for "In bread", "In rice" and "In electricity"
(spec F9, §4.2). A US government work in the public domain; BLS is credited. The monthly prices are in
`scripts/data/sources/bls-average-prices.ts`, from Codex's extract of the API
([R-149](investigations/R-149-rice-bread/REPORT.md)), in thousandths of a dollar.

| Series          | Product                        | Unit | Complete years                       | 1980     | 2024     |
| --------------- | ------------------------------ | ---- | ------------------------------------ | -------- | -------- |
| `APU0000702111` | White pan bread                | lb   | 1980–2024 (45)                       | $0.50875 | $1.97042 |
| `APU0000701312` | Uncooked long-grain white rice | lb   | 1980–1999, 2003–2019, 2021–2024 (41) | $0.51158 | $1.03425 |
| `APU000072610`  | Household electricity          | kWh  | 1979–1984, 1986–2024 (45)            | $0.06000 | $0.17567 |

A year's price is the mean of its twelve months, and a year without all twelve has none. October 2025 was never
collected, so 2025 has none for any of the three. Comparisons are rated C: BLS warns that product specifications
change. $10 of 1980 is $38.73 of 2024 in bread, $20.22 in rice and $29.28 in electricity, against $38.07 by the CPI.

**Bread in London, 1545–1914 (2026-12-24):** 370 yearly prices of a four-pound loaf in pence, for "In bread" with pounds (`sources/london-bread.ts`), from Robert Allen's
[GPIH file](https://gpih.ucdavis.edu/files/Allen_London_South_Eng_1259-1914.xlsx), sheet Prices, column BF, whose key names Mitchell and Deane (1971). No licence is stated, so the prices are cited as facts. The
file names no kind of bread. C, and D before 1700. Its predicted loaf prices for 1264–1544 are not used. A loaf cost 1.8d in 1545, 4.9d in 1750 and 5.8d in 1914.

Not taken yet: the matched eleven months that would reach 2025, the quarters, and the longer reference timelines of
[R-150](investigations/R-150-comparable-measures/GAPS.md), which cross markets and need their sources' terms checked.

## Historical currencies from the handoffs of 2026-12-22 (2026-12-23)

- **Hungary's tax pengő (`X-HUT`, 1946, R-141):** 200 million to the forint on 1 August 1946 (Magyar Nemzeti Bank 2016,
  p. 22), A. It has no yearly rate and no link to the pengő: it was reset daily, from par to 2 × 10²¹. The
  daily tables of artortenet.hu have no reuse terms and are not used.
- **Osaka's glutinous rice, 1818–1867 (R-143; replaced 2026-12-24, below):** 50 yearly prices in silver monme a Kyoto koku, from the Allen–Unger
  database (CC0), for "In rice". C: the match with the silver monme is inferred. 1868–1871 are left out (the silver
  standard ended in 1868), and so is the white rice, one of whose years names no unit.
- **Examples, as notes on the currency's page, not rates (`sources/notes.ts`):** tobacco debts in Virginia (1758) and
  tobacco at Rock Creek in Maryland (1761, 1764–69) (R-142); salt bars for thalers in Ethiopia (1841–42) (R-146);
  barley in two Girsu receipts (R-143). The handoffs proposed files of their own for these; the notes already show
  cited text of this kind.

Not taken: the Worms voucher (its face isn't checked against a specimen), manilla redemption (the schedule's page wasn't
read; added the next day, below), and units that are no currency in the catalogue (Made Beaver, cloth ells, the transferable rouble, ACU units, labour
notes), which need a decision on scope (spec §2).

- **The tax pengő's rates (R-141, 2026-12-24):** by month and day, January to July 1946, from the private dollar (Danyi 2022): as quoted in
  tax pengő in July, and before that the pengő quotation over the day's official value of a tax pengő, from the table in Magyar Közlöny
  no. 176 of 5 August 1947 (derived). `Currency.inflationOf` gives it Hungary's months, as its own prices were in pengő.
- **Units without coins of their own (`trade-units.ts`, R-144, R-145, R-147, 2026-12-24):** Iceland's vaðmál (`X-ISV`), the Made Beaver (`X-MBV`),
  labour notes (`X-LBN`) and the transferable rouble (`X-TRR`). Rates, conflicts and gaps:
  [EXCHANGE-RATES.md](investigations/R-145-clearing-units/EXCHANGE-RATES.md).
- **Their gaps, searched again (2026-12-24):** the transferable rouble at the Comecon bank's own rates for 1985–90 (B; 1990 C), where 1990 had the
  Soviet rouble's; vaðmál for 1496–1571 and 1782; the Made Beaver for 1783–89, 1792–1802, 1808 and 1862–1908, with 1782 dropped; and a labour
  note's discount in 1833.
- **Manillas and salt bars as units (2026-12-24, R-146):** `X-NGM`, 1900–49, in sterling (1902–48 from Naanen's printed table since 2026-12-25), and `X-ETS`, at Gondar's market, 1769–1929, in Maria Theresa thalers.
  The Made Beaver of 1783–89, 1796–1801 and 1808 is now reckoned from a price by the pound, a quarter higher (inference). Evidence in the same file.
- **Crops as money of account (`crop-units.ts`, R-142, R-143, 2026-12-24):** tobacco by the pound in Virginia (`X-VAT`, 1619–1788) and Maryland (`X-MDT`, 1659–1775), and the koku of
  stipend rice at Edo (`X-JPS`, 1652–1866), in gold ryō. Sources: _Historical Statistics of the United States_ (1975) and the Tenth Census, both US government works; Menard (1973),
  copyright, and Iwahashi (1981) in a file of the Global Price and Income History Group that states no licence, both cited for facts. Evidence:
  [tobacco](investigations/R-142-tobacco-notes/EXCHANGE-RATES.md), [rice and barley](investigations/R-143-agricultural-accounts/EXCHANGE-RATES.md).
- **Osaka's Higo rice, 1701–1867 (R-143, 2026-12-24),** from the same file, replaces the glutinous rice above for "In rice". C. Barley under Ur III gets a range and the gur.
- **Suzhou's rice, 1696–1856 (R-051, 2026-12-24):** 149 yearly prices in taels of silver a shi, for "In rice" with Qing taels (`sources/suzhou-rice.ts`), from Wang 1992, Table 1.1.
  The user approved it on 2026-12-24, once the data was refined. C. Copyright University of California Press, cited as facts.
  - _Grade:_ second grade, as Wang says ("Price data from official reports are for second-grade rice"). Two studies average the medium rice (中米, mean of highest and lowest) that
    Academia Sinica's database has from the same reports: 1.55 taels for 1736–53 ([Luo and Yang 2020](https://web.archive.org/web/20200924154044/http://qks.cqu.edu.cn/html/cqdxskcn/2020/1/20200118.htm), table 1)
    and 1.8831 for 1778–95 (Luo, Yang and Ma 2018, ISSN 1002-6924, no. 12, pp. 163–168, table 1). Wang's years average 1.542 and 1.771 (derived): 0.5% and 6% lower.
    The top grade is dearer. Chuan's upper-grade prices for 1706–19 (Cheung 2008, table 3.1, p. 152) run a median 1.10 times Wang's in 12 years, and the
    December 1820 list has upper rice at 2.35–2.80 (Bai Shouyi, _Zhongguo tongshi_ 10), whose middle is 1.105 times his year. Liu (LSE working paper 339, n. 55) says that the database's
    top-grade prices match Wang's, but gives no figures. The database itself is behind a bot check.
  - _Uncertainty:_ about 0 to +6% on a price, from the two averages. If Liu were right, second-grade rice would be about 9% cheaper (1 ÷ 1.10). A comparison of two years
    divides one price by the other, so an error of grade common to both cancels out.
  - _Units:_ the official shi (cangshi), 103.5 litres, of husked rice (米; inferred from the word), and the Treasury's (kuping) tael of 37.3 grams. Magistrates converted local
    measures and taels to these (Cheung 2008, p. 57). Wang gives no fineness; it cancels out between two years.
  - _Check:_ all 149 values equal the publisher's electronic table; no page image is online there. Wang's 31-year averages, recomputed from his prices, agree within 0.005 in all 161
    years. His deviations agree too, except 1834's (−4 printed, +26 computed), where the averages confirm the price of 2.96: the slip is in the deviation. Two months a year from the
    same reports (Roehner and Shiue, table A1) average within 8% of Wang in the 33 years to 1784 that have both.
  - _Weak years:_ 1696–1740 are prices in the city, mostly to a tenth of a tael, from 1 to 14 reports a year. Wang doubts the reports of about 1788–1800.
  - _Left empty:_ the 12 years he extrapolated (1697, 1699, 1700, 1702–05, 1729, 1730, 1732, 1822, 1824). No Suzhou price was found for them. His Xiaoshan series has most, but it is
    another prefecture, in local measures, and Suzhou's price runs from 0.6 to 1.7 times it.
- **Korea's rice, 1745–1891 (R-051, R-149, 2026-12-24):** 94 yearly prices in yang for 120 litres of unhulled rice at Yŏngam, Chŏlla, for "In rice" with the Korean yang (`sources/yongam-rice.ts`), from Jun and Lewis's file at
  the Global Price and Income History Group (no licence stated; cited as facts). C. A price is the mean of spring and autumn (derived) of a calendar year: the file's heading says “Harvest year (from f to s)”, but an autumn price is closer to the next year's spring than to the spring under the same year (mean difference of logs 0.148 against 0.247, 83 pairs; derived). That it is in yang is inferred from the file's other sheets. Prices of 1892–1900
  exist but are left out: nickel coins then passed below the old cash. Canton's file (Allen et al.) has indices, no price of rice.
- **The second Bosnian dinar's date (2026-12-24, R-125):** 15 July 1994, not August. The Constitutional Court (AP 991/14, _Službeni glasnik BiH_ 20/17)
  quotes the decree in _Službeni list RBiH_ 16/94: 10,000 old dinars to one new, applied from 15 July. The notes came out in August.
- **Coins and notes of ended currencies, and sub-units in shared articles (2026-12-24, R-133, R-134):** 128 ended currencies list their coins
  and notes, with the years they were used; COP, DOP, SAR and the 16 currencies of R-134 have their sub-units. From Wikipedia's infoboxes
  and text. Reports: [R-133](investigations/R-133-ended-coins-and-notes/REPORT.md), [R-134](investigations/R-134-shared-subunits/REPORT.md).

## The English penny, Paris's prices and the denier: what was left (2026-12-24)

- **The penny's weight and silver by type, 976–1152 (`X-XEP`, R-044):** weights from Lyon 2012 (Winchester's medians, pp. 17–22
  and Tables 9–12; CC BY-NC-ND, figures as facts), Lyon 2006 and Nightingale 2008; silver from Metcalf and Northover's assays
  (BNJ 56, pp. 52–63), our medians of each type, in
  [the investigation's data](investigations/R-044-english-penny-evidence/data/metcalf-northover-1986-ag.csv). Grams of silver
  (derived, all D): 976–978 1.38; 979–984 1.47; 985–990 1.28; 991–1002 1.59; 1003–1008 1.35; 1009–1016 1.26; 1017–1051 1.10;
  1052 1.57; 1053–1065 1.22; 1088–1100 1.26; 1101–1124 1.21; 1125–1135 1.28; 1136–1152 1.26. The old entry for
  990–1019 (1.55 g) took the heaviest issues throughout, so 1003–1016 was 15–23% too heavy. The weighed and assayed coins are
  different ones, and Winchester struck heavier than most mints in some issues. Crux and Last Small Cross weren't
  assayed: they take Long Cross's and Helmet's silver. 1088–1152 keeps the one assayed penny of William I. 797–839 is 1.22 g:
  1.36 g in Kent (Lyon 1969, p. 213, "about 21 grains"; British Numismatic Society, free PDF, figures as facts) at Wessex's "c.90%" (MacKay 2015, p. 131). 846–851 is 0.98 g: 1.30 g (Lyon 1969, p. 213) at 75–76.1%, two coins of Berhtwulf (MacKay 2015, pp. 118 and 130), D.
- **D'Avenel's Paris prices are in livres (R-046):** the reason given for leaving them out was wrong. His tables print the old
  money ("prix en monnaie de l'époque") beside his francs (_Histoire économique de la propriété_, vol. IV, archive.org
  `histoireconomi04avenuoft`). Nine beef rows of the database equal the old price exactly (Paris 1680, "5 s." for 489 g,
  p. 140), and six wine rows are his livres times 0.4235, Hoffman's splice to Lachiver's wholesale prices
  ([rows](investigations/R-046-livre-tournois-prices/data/r046-avenel-rows.csv)). His beef and wine are now in the index: 25-year
  means move by under 2%, single years by up to 18% (1601 +18%, 1708 −18%). 1708 and 1709 are D, as the beef price changes
  source between them (Dupré de Saint-Maur's 2s 6d, Bienaymé's 6s). France's period of high inflation in 1708 is gone for the same
  reason: that year's rise falls from 106% to 68%, under the doubling that marks one. His pepper and vinegar rows are unchecked and left out.
- **Paris against Hoffman et al.'s baskets (R-046; check only):** their Table 4B (2002, p. 345), in silver, 1750s = 1. The index
  before d'Avenel's rows was within 2% of the urban worker's basket in the 1550s and 1600s, 13% below in the 1500s and 21%
  above in the 1650s; it is further from the Duke of Saulx-Tavanes's. Many of the prices are the same, so this tests the weights.
- **English prices before 1330 (R-036):** missing meat, ale and rent don't explain why the index runs below Clark's. Without meat
  or drink Clark's own early index rises; without rent it falls 5% at most. Without herring and wine ours goes from 11.2%
  below to level over 1250–1329. Rogers's decennial salt, eggs and cheese (1866, vol. I) agree with the app's items; his cider
  and faggots don't. Tables in [the investigation's data](investigations/R-036-medieval-english-cpi/data/). No data change.
- **The denier's recorded prices as checks (R-045):** through silver, gold and Constantinople's wheat a denier buys 5.27 l of
  wheat in 806 and 4.83 l in 829. The famine maximum of 806 (6 d. a modius of 40–55 l) gives 6.67–9.17 l, and the free price
  the Council of Paris reported in 829 (12 d.) 3.33–4.58 l (derived). The records lie on both sides, so they stay checks:
  a point in one year would displace Constantinople's price, and neither is an ordinary market price. Reims's 4 d. a
  year or 9 days (0.44 d. a day) commutes a service; it isn't a wage.
- **The denier after 877 (R-045):** not extended. Devroey (p. 204) describes the coins of Charles the Bald's successors by
  "irrégularité du poids et de l'aloi, dépréciation lente et inégale du denier" and the loss of royal control of minting. A
  search on 2026-12-24 (web, and the books already held) found no royal weight or fineness for 877–987, only dealers'
  weights of single coins and general accounts. The Nevers assays (about 975–985, 1.05 g fine) are one local group.

## The penny's sign, Turkey in 1918, and five tasks closed (2026-12-24, R-037, R-039, R-042, R-043, R-059)

- **The English penny (`X-XEP`) shows `đ.`**, after the amount, from the Pipe Roll of 1170–71 as printed by the Pipe Roll Society
  (vol. 16, 1893, p. 31; out of copyright; page image read). It is an edition, not the manuscript, and one roll stands for 765–1208. The
  denier stays without a sign: its best example comes from a later copy.
- **Turkey's prices in 1918 go from B to D.** They are 9.3 times those of 1914 here (Clio Infra), and 18.0 times in Pamuk's index for
  Istanbul (table 1.1, p. 7; 5,536.57 ÷ 307.59, derived). The value is unchanged until the years after are checked (R-151).
- **Clio Infra has no silver-content dataset.** Its index (doi:10.34894/G7NZ87) has only the two exchange-rate files and "Gold Standard"
  under Finance. Denzel (2010) is for checking only; its copyright page was not seen.
- **Leads, not used yet:** Hamilton's nominal Spanish prices in the Allen–Unger file (CC0; R-152), and Venice's price indices for 1390–1790
  in Buscemi and Ridolfi 2026 (doi:10.1093/ereh/heag002, CC BY 4.0; in use since 2026-12-25, R-153).

## Istanbul's prices, 1469–1800 (2026-12-24, R-041)

Pamuk's consumer price index for Istanbul (tables 1.1 and 1.3 on the author's university page, read from the Internet Archive's copies), in akçe
throughout, at 120 to the kuruş. **No licence is stated; figures cited as facts.** It gives the akçe (`X-OTA`) prices for the first time and
takes the kuruş back from 1778 to 1688. C where printed, D for gaps of up to four years, filled geometrically (derived). It joins Clio Infra's
Turkey in 1801, which follows the same index: levels for 1801–1914 agree within 0.5% in the years compared. Data:
`scripts/data/sources/pamuk-istanbul.ts`.

- **Single years of the 1940s and 1950s (2026-12-24, R-011, R-014, `sources/midcentury-fx.ts`):**
  - **Taiwan.** Lin Zi-Xin (林子新), doctoral thesis, National Taiwan University, 2013, appendix table 5, pp. 250–258: monthly rates, read from
    the page images ([copy](investigations/R-011-doubtful-midcentury-rates/2026-12-24-taiwan-lin2013-monthly.csv)). The Bank of Taiwan's selling
    rate, averaged, gives TWD 5.00 for 1949 (from June), 9.0125 for 1950 and 16.6933 for 1953, all C; the IMF's 10.30 and 18.78 were December's. The table shades
    and underlines some months of 1950 and later: they are the prices of the certificates the Bank sold exchange through (note to the table, p. 258), a different kind
    of rate from January's 5.00. They are averaged together because they are what a buyer paid. The Taipei market's rate gives `X-TWL` for 1946–49, D: prices more than doubled every year. Its 1946 is June to December only, so it isn't passed on to the
    Taiwanese yen (`X-TWY`), which it replaced at par and which has no rate for 1946. For 1957–60 the IMF's
    averages, 30.8538, 35.0811, 39.465 (C) and 39.7258 (B), replace the Penn World Table's 24.78 and 36.38, which were the government's own rates.
  - **Pegs.** The Mauritian rupee at the Indian rupee for 1916–33 and at 1s 6d sterling for 1934–47 (C; the reports read are for 1931 and 1935–38, so 1939–45 is inferred).
    The pengő at 1.65 to the Reichsmark for 1942–44 (D). The dollars of British Honduras (1.00) and the British West Indies (4.80 to the pound) now run to 1949: BIS, 19th report, p. 257, and IMF, Annual
    Report 1950, p. 32, "devalued by 30 per cent on December 31, 1949".
  - **UN Statistical Yearbook 1955, table 159, p. 462:** Ceylon 1948 (30.22 cents, B) and Uruguay 1949 (65.83 cents, the basic buying rate, C; the free rate, 32.26 cents, is in the note; replaced the same day, see “Uruguay's peso”).
  - **Bulgaria.** The National Bank's report for 1945, p. 8: from 14 December 1945 it paid 250% on top of its rates, now an event. The BIS (16th report, p. 38) has a nominal 120 leva from October 1945. The 1945 figure stays 82.40.
  - **Left empty.** _Germany 1945–48:_ the only official figure, 10 marks to the dollar, was "for purposes of computing pay of troops" (League of Nations, Money and Banking 1942/44, p. 75, note 3), and the market
    figures disagree tenfold: 300–450 marks (Federal Reserve release, 3 June 1946, p. 6) against 17.5–33 (Reinhart and Rogoff). _The Soviet rouble 1938–49:_ only the official 5.30, "In July 1937
    the rouble was fixed at the rate of R. 5.30 = $1" (BIS, 18th report, PDF p. 36), still 5.30 on 15 September 1949 and 4.00 on 31 March 1950 (20th report, p. 154); a nominal rate. _Palestine 1948–49:_ it left the sterling
    area at the end of February 1948 (BIS, 18th report, PDF p. 96), and no source found states a peg after that. The others are in
    [the list of gaps](investigations/R-014-wartime-regional-fx-gaps/2026-12-24-remaining-gaps-1945-49.csv).
- **Yugoslavia's prices, 1952–55, and 1994's black market (2026-12-24, R-015):** the UN Statistical Yearbook 1962, table 161, p. 486 (1958 = 100: 78, 77, 86 for 1953–55), joined to the
  OECD's index at 1956, and the 1955 yearbook, table 155, p. 452, for 1952 (95 on 1953 = 100). C. 1951 is another index and is left out. The World Bank's
  report of 1960 (table 40) agrees within 1.6%, and 3.5% for 1952. The new dinar's note for 1994 has the black market's premium of 20–30% (Bogetić, Dragutinović and Petrović, _Panoeconomicus_ 69(2), 2022, p. 196). Two searches ended without
  a gain: the official average for 1990 (11.3203) is the app's 11.3176 to 0.03%, and Petrović and Mladenović's table wasn't found.
- **Monthly market rates (2026-12-24, R-008, `rates/wfp.ts`):** the World Food Programme's "Exchange rate (unofficial)" in its food-price files on the
  Humanitarian Data Exchange. Lookup: `https://data.humdata.org/api/3/action/package_show?id=wfp-food-prices-for-malawi` (also `-yemen`, `-south-sudan`, `-sudan`);
  its file address redirects to a signed one, which isn't kept. Licence, from the listing: "Creative Commons Attribution for Intergovernmental Organisations
  (CC BY-IGO)", version 3.0 by its link; the build stops using a file whose licence changes. WFP's own terms page answered 403. Taken, at C: Malawi 4,291.67 (Lilongwe, November
  2026; official 1,735), Yemen 1,562.75 (Aden, October; official 236) and South Sudan 7,752.87 (November, the median of 32 markets, derived; official 6,053). Sudan's 11,300 (Khartoum, November)
  stands behind Rate Sudan. Aden's figures for 2025 average 2,103 (derived), near the app's 2,091 for that year. Yemen's rows for Sana'a stop at 530 in May 2024. Libya's (9.89 in October, against 6.48) have no
  figure for March to September 2026, so it keeps the official rate, now B with a note. Don't use the World Bank's "real time" file on the same site: its `exchange_rate_unofficial` is the
  official rate for most countries.
- **Somalia (2026-12-25, R-008, `rates/rtfx.ts`):** the World Bank's _Real Time Prices_ for Somalia, on the Humanitarian Data Exchange (`package_show?id=somalia-real-time-prices`, "Real Time Currency Prices", CC BY). 35,784 shillings in August 2026 (official 571), D: the World Bank fills months without a survey by a model, and gives every market the same figure, Somaliland's too. It is about 15% above the survey's 31,250 for October.
  It is the backup. First comes FEWS NET's data warehouse (`rates/fews.ts`), `https://fdw.fews.net/api/exchangeratevaluefacts/?country_code=SO`: 31,250 in October 2026, C, rows credited "FSNAU/FEWS NET, Somalia, Exchange rate" and marked "Public". No account is needed for public rows.
  Its [policy](https://help.fews.net/fdp/data-and-information-use-and-attribution-policy) says "You may use our application programming interfaces", with credit and the address of its terms; its `robots.txt` disallows all programs, and `llms.txt` asks that bulk data be arranged with FEWS NET. The user decided on 2026-12-25 to use the API for public rates. Requests for the whole history (`page_size` 2000 and 5000) were refused with 403 and not tried in pieces: keep to the one small monthly request. fsnau.org states no terms of its own.
- **Somalia's yearly averages, 1995–2025 (2026-12-25, R-008, `market-years.ts`):** the same survey, "SOS (Somali Shilling) per USD", from the file the user downloaded, at C; the plain average of the year's months (derived), so that past years and today are on one basis (the user's decision). Ten months in 1995 and eleven in 1999. August 1998 is 22,200, between 7,883 and 8,015: taken as a slip and left out (with it the year would be 9,156.5, not 7,970.7).
  Against the figures used before: the UN's for 1995–2006 are 1% higher to 11% lower, its 2007 is 14,406 against 18,202, and its 2008 repeats 14,406 against 30,599.9. The World Bank's for 2009–24 are within 4%, and 30,103.5 against 27,341.8 in 2025. The old figures are in the notes. 1990–94 keep the UN's.
- **The market's yearly averages (2026-12-24, R-008, `market-years.ts`):** so that the last years and today's market rates are on one basis. The
  same survey, retail, the plain average of the year's monthly figures (derived; the median of the markets each month for South Sudan). Units per US dollar:
  Malawi (Lilongwe) 1,744.25, 2,966.67 and 4,058.33 for 2023–25; South Sudan 3,182.87 and 5,769.14 for 2024–25; Libya (Tripoli) 5.3575, 6.84 and 7.3833 for
  2023–25; Sudan (Khartoum) 723.33, 1,947.50 and 2,940.25 for 2023–25, the last from eight months. All have twelve months otherwise. The survey starts in January 2023 for
  Malawi, when the market was already about a quarter above the official rate, so 2020–22 come from the exchange bureaux's median cash price in the World Bank's _Malawi Economic Monitor_ of December 2022,
  figure 1.27, p. 34, "RBM telegraphic transfer (TT) and forex bureau cash MWK/US$ rates and spreads through Nov 17": 833.5, 918.9 and 1,264.8 (eleven months), read off
  the coordinates of the vector chart. The official line read the same way gives 809.4 for 2021 (published: 805.9). The report allows non-commercial reuse with attribution. Yemen's and
  Somalia's World Bank factors already follow the market (Aden: 1,815.6 and 2,103.4 in the survey, 1,819.6 and 2,091.1 in the factor).
- **Earlier years at the market's rate (2026-12-24, R-008, `market-years.ts`):** each run starts the year after market and official rates were last close. Units per US dollar, C unless prices doubled; all averages are derived but Libya's to 2017.
  - **Libya 2014–21** (2013: 1.29 against 1.27; 2022: 5.07 against 4.81, left official). 1.72, 3.1, 4.43 and 7.91 for 2014–17, printed on figure 1 of [Masaoud and Almhjobe (2021)](https://sebhau.edu.ly/journal/jopas/article/view/1666), p. 37 (CC BY 4.0), whose collection of
    them isn't described; then the survey in Tripoli: 6.2092, 4.2758, 5.5875 and 5.0955 (eleven months). The study has 4.5 for 2018, under the survey's lowest month; the survey is used. It also has 1.6 for 2011, the year of the war, not used.
    The World Bank's 9.2 for 2017 and 4.0 for 2019 (Macro Poverty Outlook, October 2020, p. 164) aren't said to be averages.
  - **South Sudan 2013–21.** 4.2, 4.6, 12.1 and 54.7 for 2013–16, the monthly line of figure 1 in IMF Country Report 17/73, p. 20; 156, 244, 294 and 396 for 2017–20, the daily line in annex IV of 22/266, p. 46, both read off the PDF's coordinates; the survey for 2021 (484.99;
    the IMF's line gives 486.5). Check: July-to-June averages of the lines are 4.25, 6.59, 218.9, 249.5, 307.8 and 518.7, against the IMF's 4.3, 6.6 (17/73, p. 5 of the PDF), 220.0, 251.3, 307.6 and 523.0 (21/70 and 21/246, p. 20 of each PDF); 2015/16, when the rate went from about 10 to 50, reads 25.2 against 23.8. The official monthly rates from 2015 are no longer built, as they aren't what the years now show. The market was dearer in 2012 too, but no figure was found.
  - **Ethiopia 2017–25.** The survey in Addis Ababa: 28.65, 45.29, 56.44, 76.88, 103.38, 118.89 and 152 for 2017 and 2020–25, of 11, 12, 11, 12, 8, 9 and 6 months. For 2018 and 2019, when it has seven and six, the official rate plus 24% and 33%, the means of the
    monthly premiums in figure 1 of IMF Country Report 25/189, p. 5 (a picture, read to about half a point; its means are 12.4% for 2015, 12.6% for 2016 and 18.5% for 2017). 2025 is January to June only and so too low: the market reached about 180 in November (UNDP, _Quarterly Economic Profile_, June 2026, figure 8).
  - **Burundi 2015–25** (2014: 1,558 against 1,547). The survey in Gitega to 2023: 1,826.97, 2,337.35, 2,712.61, 2,638.13, 2,958.19, 3,037.5, 3,399.17, 3,366.67 and 4,292.5; then 6,410 and 7,160, the month-ends of figure 5 in IMF Country Report 26/150, p. 34, read off the coordinates. The same line gives 3,391, 3,469 and 4,310 for 2021–23.
  - Burundi's current rate (C) stays official, with a note. Ethiopia's was official too until 2026-12-25 ("Market rates held by hand").
- **Cuba's informal market, 2021–25 (2026-12-24, R-008, `market-years.ts`):** pesos per US dollar. ECLAC: "La cotización promedio para el año (enero-noviembre) en el mercado informal se situó en 212 pesos cubanos por dólar"
  ([Balance Preliminar 2023, Cuba](https://repositorio.cepal.org/server/api/core/bitstreams/bbf882f0-8bb0-4b21-b051-34c664264876/content), p. 2); "cuya cotización promedio para el año 2024 se estimó en 325" (Estudio Económico 2025, Cuba, p. 3; the
  Balance of 2024 had 320 to November); "una cotización promedio de 375 pesos cubanos por dólar entre enero y noviembre" (Balance Preliminar 2025, Cuba, p. 2). 2021 and 2022 are derived, D: (40 + 72) / 2 = 56 and (72 + 170) / 2 = 121, from
  Vidal and Luis (2024) for January 2021 ("the dollar traded at 40 in the informal market") and [Luis (2023)](https://www.ascecuba.org/post/inflation-and-macro-policies-in-cuba-1) for the ends of 2021 and 2022. Vidal and Luis have about 80 for December 2021.

## Grain in Mesopotamia, Egypt and Constantinople (2026-12-24, R-051, R-088, R-090)

Grams of silver a hectolitre are derived, at 8.33 g a shekel, 300 litres a gur and a litre a sila.

| Years         | Grain  | Price                                                                     | Source                                        | Tier |
| ------------- | ------ | ------------------------------------------------------------------------- | --------------------------------------------- | ---- |
| 2032 BCE      | Wheat  | 253.52 litres a shekel, 3.29 g                                            | Snell 1982, p. 138 (page image)               | E    |
| 1749–1739 BCE | Barley | 0.40, 0.43, 0.42, 0.83, 0.50 and 0.63 shekels a gur; median 0.465, 1.29 g | Farber 2021, Table 3.1-4, p. 102 (page image) | D    |
| 1729–1727 BCE | Barley | 0.42 shekels a gur, 1.17 g                                                | Farber 2021, p. 106 (TMH 10, 105, Nippur)     | D    |
| 733 BCE       | Barley | 108 litres a shekel, 7.7 g                                                | Kleber 2016, p. 58, n. 73 (BRM 1, 20)         | D    |
| 699 CE        | Wheat  | 20 artabas a solidus, 7.76 hectolitres                                    | Bell 1910, p. xxxviii (PERF 587; page image)  | E    |
| 1071–1072 CE  | Wheat  | 12 modioi a nomisma, the usual price carried on                           | Morrisson and Cheynet 2002, p. 830            | E    |

- **2032 BCE is E for three reasons:** it is one account; its editor converted a price in copper into silver; and the year (Šu-Suen's 6th, from 2037 BCE) is
  derived. The same account has barley at 0.43 še a litre against wheat's 0.71, so wheat is 1.65 times barley, the ratio of the boundary stone of about 964 BCE.
- **Wheat from barley now starts in 2100 BCE** (E), at 1.65 times Ur III's norm and Samsu-iluna's prices. Before 2100 BCE the barley norm is itself carried back, so no wheat is made of it.
- **699 CE:** Ashtor has ⅛ dinar an irdabb. Bell gives 20 artabas a solidus twice (p. xxxviii, and the note to P.Lond. 1335, line 11), naming the papyrus. Bell's is the value and Ashtor's the
  range's low end. Bell's rates of 706–707, 709 and 715–716 equal Ashtor's 1/12, 1/13 and 1/10.
  So for those rows Ashtor's irdabb is the artaba: they are now D, cited to Bell, without his 109.7 kg as the range's other end. The values are unchanged. 743 and the century's average stay E, with it.

**Egypt's wheat, second pass (2026-12-24, R-088, R-090).** The papyri are in the Duke Databank's files on GitHub (papyri/idp.data, CC BY 3.0), which an automated reader may fetch. Grams are derived, at 3.56 g a drachma and 40 litres
an artaba, with bronze at von Reden's tariff (Table 8.1).

| Years       | Papyrus                     | Price                                                                   | Silver a hectolitre     | Tier |
| ----------- | --------------------------- | ----------------------------------------------------------------------- | ----------------------- | ---- |
| 256 BCE     | P.Mich. I 28                | 7 artabas to the gold piece, taken as 20 drachmas                       | 25.4 g                  | D    |
| 209 BCE     | P.Heid. VI 383              | 3,000 bronze drachmas for 500 artabas, paid ahead, at 2 to 1            | 26.7 g                  | E    |
| 184–183 BCE | P.Trier I 5 and 6           | 350 and 375, sued for, at 120 to 1                                      | 26.0 and 27.8 g         | E    |
| 145 BCE     | P.Tebt. III 743             | 700, in a petition, at 240 to 1                                         | 26.0 g                  | E    |
| 131 BCE     | SB VI 9420                  | 400, on credit, at 240 to 1                                             | 14.8 g                  | E    |
| 97–61 BCE   | P.Tebt. I 109, 120, 121     | 3.69, 3.75, 4.0 and 4.10 silver drachmas, at the papyri's own rates     | 33.4 g (cheap end 22.3) | E    |
| 475–499 CE  | Rathbone and von Reden 2015 | 8 to 12 artabas a solidus “normally” (Table A8.17), the middle, 10      | in gold                 | D    |
| 625–698 CE  | the same                    | 9 to 13, the middle, 11; 625–649 and 675–698, where Harper has no price | in gold                 | D    |

The account of P.Tebt. I 120 has 1,950 bronze drachmas to 4 of silver, about 490 to 1, and P.Tebt. I 121 has 1,600, 400 to 1. The prices of 118–99 BCE stay at 600 to 1, as von Reden has them, with 300 as their range's end.

Left out, with the reason:

- **Barley at Nippur in 1735–1730 BCE:** 5, 3 and 2 shekels a gur (Farber, p. 106). Dear years, soon after the revolts of Samsu-iluna's years 12–14 (p. 255), all from one tablet. Left out as famine prices are from wheat.
- **1761–1750 BCE:** Farber says prices “averaged less than one shekel per gur” (p. 104), without a figure, so the norm stays.
- **The Crown's wheat by the crannock, in the Pipe Rolls** (page images read): 1182, 40 for 66s 8d, to provision Neath (vol. 31, p. 109); 1185, 400 for £22 13s (vol. 34, p. 154); 1186, 80 for 73s 4d
  (vol. 36, p. 200); 1187, 100 for 62s 6d (vol. 37, pp. 157–158); 1189, 500 for £25 (Hunter 1844, p. 163). That is 20, 13.6, 11, 7.5 and 12 pence a crannock. The measure is too uncertain: Bristol's was 4 bushels in the 15th
  century (Ricart's _Kalendar_, 1872, p. 84), Ireland's 2 to 8, and Wales's usually 10 (Zupko). The present values stay.
- **Crisis prices:** barley at 12 litres a shekel in 957–947 BCE (Kleber); Assyria's grain prices of the 7th century BCE, all barley (Radner 1999); wheat at 60 modioi a nomisma in 766–767 CE and the prices of 1076–78 CE (Morrisson
  and Cheynet). The barley loans of Ammi-ṣaduqa's years 15–18 are left out too, as loan values run high (Farber, pp. 106–107).

Wheat's other stand-ins are kept knowingly (R-090). What was searched:

- **1595–1551, 1069–420 and 699–618 BCE:** Kleber 2016, Radner 1999, Jursa 2015 and Farber 2021 have barley only. Paulus 2014, p. 143, has emmer and wheat on boundary stones, and Vargyas 2001 emmer: neither is open.
- **1550–1070 BCE:** Janssen 1975 and Černý 1954 are not open. Morfini 2019, searched by keyword only, gave no dated price.
- **394–1 BCE:** the papyri of R-088, question 3, are read (above). SB V 7617's text was not found, and Botti's is demotic and not in the Databank. P.Tebt. I 116 and P.Oxy. IV 784 have no year. For 330–271 BCE only the
  _Oeconomica_'s famine price is known, so the join from Athens stays; so does 61–1 BCE: the tax rates of 18–4 BCE run at a third to a half of the market's, and P.Fay. 101 gives wheat only by way of safflower.
- **50–74 and 275–299 CE:** for the first only tax rates of 56 and 65, for the second nothing in Rathbone and von Reden's Table A8.12. The joins stay.
- **1074–1169 CE:** for the early 12th century only barley, in Chalkidike (Morrisson and Cheynet).
- **1183–1184, 1188 and 1190–1207 CE:** no purchase of wheat alone in vol. 32; vol. 38 (1188) was not found on archive.org, and the rolls from 1191 are not open.
- **616–615 and 419–416 BCE:** nothing found; still no result.
- **Japan's paper yen, 1877–85 (2026-12-24, R-030):** Clio Infra's silver yen times the average price of a one-yen silver coin in paper (derived), C, as Japan's prices are in paper. 1877–81: M. Shindo, "The inflation in the early Meiji
  era", _Kyoto University Economic Review_ 24 (2), 1954, table II, p. 46, "Price of paper note per 1 yen silver coin", 1.033, 1.099, 1.212, 1.477 and 1.696 (his p. 48 gives the last two to 1881 and 1882, a slip). 1882–85: G. Droppers, "Monetary changes in Japan",
  _Quarterly Journal of Economics_ 12 (2), 1898, p. 162, "Average Premium", 157.0, 126.5, 108.8 and 105.8 (JSTOR Early Journal Content, public domain). His 1877, 1879–81 are within 0.5% of Shindo's; his 1878, 100.2, is a misprint, as his p. 158 has 9 per cent. In dollars the yen of 1881
  goes from 1.11 to 1.88.
- **Cuba 1883 and 1896–98, the kese, the peso fuerte, the Athenian ox and two escudo signs (2026-12-24, R-030, R-075, R-081, R-089):** `CUP` 1883 at 11.10
  to the pound, C, from Havana's quotations of "Spanish gold" in the Savannah, Portland and Memphis newspapers (Library of Congress, public domain; 207.5 in notes
  for 100 in gold, the mean of eleven monthly means, derived), and 1896–98 by the gold peso, D, as Porter (1899, public domain) has trade reckoned in Spanish gold.
  A purse was 500 kuruş: D for 1688–1767 (Tournefort's "crown" is taken for the kuruş), C from 1768 (Porter 1768, Thornton 1807, Kelly 1821), and 5 lira
  in 1844–90 (Redhouse 1890). The peso fuerte was 25 pesos moneda corriente in 1867–75, B (Mulhall 1869, p. 156). `X-XOX`, the ox at Athens, is 5 drachmas in
  594 BCE only, 21.55 g of silver, E (Plutarch, _Solon_ 23.3, some 700 years later). `X-INE` takes the cifrão from its 1$00 coin of 1959, and
  `X-AOP` cites its 2$50 note of 1921. The findings are in each task's entry in [BACKLOG.md](BACKLOG.md).

## Rome, Athens and Egypt: the ancient leftovers (2026-12-24, R-047, R-048, R-049, R-050, R-052, R-087)

- **The denarius, 64–214 (R-047), `butcher-ponting-2012`, `butcher-ponting-2015`:** Butcher and Ponting's assays of
  the second century (_NC_ 172, 2012) are free from the Royal Numismatic Society, and replace the University of Oregon
  table scaled by 80/89. Weights for 2 BCE to 99 CE are their book's Appendix 1 (2015, p. 701), read by eye on the
  publisher's preview: "All figures are approximate", so B only where their 2011 assays also give the fineness.
  Grams are weight × fineness; a period's fineness is the mean of its issues weighted by coins (both **derived**).

  | Years   | Weight, g | Fineness | Silver, g | Tier | Before, g        |
  | ------- | --------- | -------- | --------- | ---- | ---------------- |
  | 2 BCE–4 | 3.8       | 100%     | 3.80      | C    | 3.70             |
  | 14–50   | 3.75      | 100%     | 3.75      | C    | 3.70             |
  | 51–63   | 3.65      | 100%     | 3.65      | C    | 3.70             |
  | 64–67   | 3.45      | 80%      | 2.76      | C    | 2.82             |
  | 68      | 3.45      | 90%      | 3.11      | C    | 2.82             |
  | 69–81   | 3.4       | 80%      | 2.72      | B    | 2.66             |
  | 82–84   | 3.55      | 100%     | 3.55      | C    | 3.24             |
  | 85–96   | 3.45      | 90%      | 3.11      | B    | 2.99             |
  | 97      | 3.3       | 90%      | 2.97      | B    | 2.99             |
  | 98–99   | 3.4       | 90%      | 3.06      | B    | 2.99             |
  | 100–117 | 3.4       | 80%      | 2.72      | B    | 2.66, 2.57       |
  | 118–127 | 3.4       | 73.7%    | 2.51      | C    | 2.57             |
  | 128–137 | 3.4       | 78.9%    | 2.68      | C    | 2.57             |
  | 138–154 | 3.4       | 77.7%    | 2.64      | C    | 2.57, 2.42       |
  | 155     | 3.4       | 74%      | 2.52      | C    | 2.42             |
  | 156–160 | 3.4       | 71.0%    | 2.41      | C    | 2.42             |
  | 161–163 | 3.4       | 69.7%    | 2.37      | C    | 2.29             |
  | 164–166 | 3.4       | 77.2%    | 2.62      | C    | 2.29             |
  | 167–179 | 3.4       | 72.6%    | 2.47      | C    | 2.29, 2.39, 2.31 |
  | 180–186 | 3.2       | 69.1%    | 2.21      | D    | 2.10, 1.98       |
  | 187–192 | 3.07      | 67.2%    | 2.06      | C    | 1.98             |
  | 193     | 3.14      | 69%      | 2.17      | D    | 2.21             |
  | 194–211 | 3.22      | 46%      | 1.48      | D    | 2.21, 1.78, 1.64 |
  | 212–214 | 3.23      | 46%      | 1.49      | D    | 1.50             |

  The second century's main debasement is now 155–157, not 148. Severus's is 194 (p. 77). The article dates Trajan's
  reform to 99; the app keeps 100, as their 2011 paper and Rodrigues have it. 5–13 CE stays at 3.7 g: the appendix lists
  no issue. 53 has none either, between two of 3.65 g. The fineness is "silver bullion (Ag+Au+Bi+Pb)", so slightly
  above fine silver. The authors say weights after Trajan are not well known; 3.4 g to 179 and 3.2 g from 180 are
  Howgego and others (2010, p. 8), and those from 193 are still the Oregon table's, hence D.

- **Gold in silver, 64–99:** the tariff point (`wiki-aureus`, 10.0, D) still uses the older weights of 3.24–3.4 g. With
  the new ones it would be about 10.6 (derived), inside its range of 8.9–11.6. Left as it is.
- **The antoninianus, 244–267 (R-049), `pannekeet-antoninianus`:** nine points at D in place of an E line from 238 to
  268, which gave about half the silver: 0.838 g a denarius in 244–248, 0.715 in 249–250, 0.585 in 251–252, 0.64 in
  253–255, 0.475 in 256–257, 0.30 in 258, 0.23 in 259–263, 0.16 in 264 and 0.085 in 265–267. The paper is
  self-published; it averages Le Gentilhomme's assays of 1962. The silver is halved at the tariff of 2 denarii, this app's
  assumption: the author thinks the coin had fallen to 5 sestertii under Philip and ½ by 265. Caley and McBride (1956,
  p. 289) give the low ends for Decius and Gallus from four coins each. Le Gentilhomme's own article is on Persée, whose
  robots.txt disallows scripts: a download by hand would check the averages.
- **Egypt's inflation (R-049):** by Rathbone and von Reden, wheat kept the Edict's price to about 311; "then inflation
  struck and continued through to the AD 360s or 370s". Said in the denarius's notes for 305–388. Not an episode
  (`History.episodes`): that needs an economy with a price index, and Roman Egypt has none.
- **Rome's prices and pay (R-048):** notes only. Wheat outside Egypt cost more (Rathbone and von Reden, Table 8.2, an
  image read by eye), but the prices are "too few and mostly too rhetorical", and wheat keeps one region an era. A
  legionary's 225 denarii a year, 300 from 84, is a salary with deductions, not a day's hire. The 400 and 600 stay out:
  Duncan-Jones calls them provisional, and Rathbone has Severus doubling the pay in 197.
- **The stavraton, 1449–53 (R-050):** 35 of Constantine XI's in one hoard average 6.50 g (DOC 5, p. 238) at 93%: 6.05 g of
  silver (derived), C. The range, 5.88–6.18 g, takes the earlier coins' 90.4% to 95%.
- **Merovingian legal weight (R-050):** Prou (1892, p. XXIV, public domain): a solidus of 21 siliquae, 3.993 g, which
  none of Maurice's reaches. In the note for 575–612; the app keeps the mean of the solidi assayed, 3.67 g.
- **Athens's wheat about 400 BCE (R-052):** 5½ drachmas a medimnos (5–6), D, in place of Wikipedia's 3. Rathbone and
  von Reden, Table A8.2 (an image, read by eye), have 6 to 6½ in the sale of 415 BCE and 6 in an early 4th-century law;
  their one price of 3, from a comedy of 392 BCE, is marked "Comic figure?".
- **A month's pay in New Kingdom Egypt (R-087), `vymazalova-2016`:** 4 sacks of emmer and 1½ of barley (p. 7), at 2 deben a
  sack 11 deben, so 30 / 11 = 2.73 days a deben (**derived**), E. Skilled men, a household's grain and a notional price.
  Mesopotamia's norm covers the same years for all other money, and a series gives one point a year, so the new one is
  marked `ownHub` (`SeriesAnchor`): it is read only when converting to or from the deben.
- **Prices from yearbooks and national offices (2026-12-24, R-007, R-018, R-020, R-021):** `sources/city-prices.ts`, each figure read on the page image.
  From the UN's yearbooks: Iran 1936–47 (B; 1943 D), Rangoon 1931–41 (C), Saigon 1943–73 (C; 1945–46 D), Jakarta 1948 and 1950–59 (D), East Germany 1950–54 (C).
  From national offices: Belgium 1914 and 1920–39 (`statbel-1980`, B) and 1945 (`ires-leuven-1952`, C), Manila 1935–37 (`bcs-manila-1954`, B). Aden for South Yemen, 1965–67 and 1970–89 (C), from
  five reports. Warsaw 1940–44 as round multiples (`lazowska-gg`, E). China 1912 from a Beijing basket (`allen-china-2011`, D), in place of Clio Infra's halving.
  The UN marks a year where two indices were linked with a dash on each side; such years are joined, not broken. The 14th yearbook's 35 for Saigon in 1949 is 1948's figure.
- **Czechoslovak prices (2026-12-24, R-154):** `sources/czech-prices.ts`, C. The UN yearbooks' index of state prices, 1953–89, joined at 1990 by the 38th issue
  (113 and 124, 1980 = 100), and Prague's cost of living, 1929–48, apart from it.
- **Eight more currencies, and two carried further back (2026-12-24, R-140):** by silver, the Moroccan mithqal (`X-MAM`), the Zurich gulden (`X-CHZ`),
  the Golden Horde's dang (`X-XGH`), the Ilkhanid dinar (`X-XIK`) and the medieval Serbian dinar (`X-RSM`); by a rate, Liberia's first dollar
  (`X-LRL`), the Transvaal's paper pound (`X-ZAT`), the Kongo's nzimbu (`X-AOZ`) and Sichuan's paper money (`X-CNQ`). The Danish mark now
  starts in 1231 and the Afghan rupee in 1747. Tiers, gaps and what was left out:
  [REPORT.md](investigations/R-140-missing-currencies/REPORT.md). Code: `scripts/data/sources/missing-currencies.ts`.
  Terms: Dansk Mønt (danskmoent.dk), which transcribes Hauberg, Galster and Wilcke, asks for a link and non-commercial use; each citation links to it.
  The Khalili Collections' catalogue is under copyright: only coin weights are taken, as facts.
- **North Vietnam's đồng, the first won and the royal kip (2026-12-24, R-024):** official rates, C. `X-VNO` 1958 and `X-VNH` 1959–69, and the won of
  1958, from the DDR's yearbooks (`stjb-ddr-1957`, `stjb-ddr-1970`); the kip of 1958, 1972–74 and 1976 from the US Treasury's _Reporting Rates of
  Exchange_ (govinfo.gov, a US government work).
- **Older hyperinflations, and Venezuela, Zimbabwe, Guinea-Bissau, Hungary and Yugoslavia (2026-12-24, R-025 to R-029):** all read on
  page images or workbook cells, in `scripts/data/sources/older-inflations.ts` and `hyperinflations.ts`. Derived figures are marked.
  - **Austria:** the _Federal Reserve Bulletin_ (US government) of December 1921 (p. 1498), January (p. 116), February (p. 253) and March
    1922 (p. 366) has the averages of January 1928 for October 1921 – February 1922, "noon buying rates for cable transfers in New
    York". January–June 1921 from the lows and highs of April 1921, p. 494, and July 1921, p. 890: 370.4, 396.0, 384.6, 312.5, 425.5 and
    472.8 crowns a dollar (derived, midpoints; C). 1921 is the mean of the twelve months, about 1,010, in place of Clio Infra's 1,806.
  - **Hungary and Poland:** the Bulletin of January 1928, pp. 57–59. Poland's January–May 1924 carry footnote 11, which is about Russia:
    read as a misprint for 12, "Per thousand". Check: 0.0116 cents per thousand is 8.6 million marks; the reform's 1.8 million times 5.18 is
    9.3 million (derived). Budapest's prices are the index behind the yearly values (Botos 2015), as the middle of each month. Poland's
    are wholesale, January 1914 = 100: League of Nations, _Memorandum on Currency and Central Banks 1913–1925_ (1926), table VIII,
    p. 198. It gives February–April 1924 in both monies, 2,222,315 to 1 (derived mean; none is 0.05% away). 1922 and 1923 are
    0.00056088 and 0.088249 of 1924 (derived; D).
  - **Greece:** SEEMHN (2014), Data_3_GREECE.xlsx, table GR7_M, column CK, "with 1938.09-1939.08 = 100 as the base year until November 10,
    1944 and 1938=100, onwards" (p. 140, note 111). 1945 is 1,895.7. So 1945 is 18.957 × 50 billion times 1938 (C). Check: the UN's Athens
    index has 101 in 1938 and 17,586 in 1947, 174.1 times, against about 167 here. Cell CK40, December 1941, repeats the year's 309.3;
    1,490.7 is derived from it. Clio Infra's 1944 was November's level alone and is dropped. Non-commercial use with the source named.
  - **China:** 上海解放前后物价资料汇编 (1958), p. 117: 29 months of the market dollar in Shanghai, already transcribed in R-078, re-read. 1947 is
    their mean, 49,667 (derived). Licence unknown.
  - **Venezuela 2012–15:** Harvard Growth Lab (2016), table B5.1, p. 30, "Average black market exchange rate VEF/USD". Copyright; four figures
    cited.
  - **Zimbabwe 2001–04:** IMF Country Report 05/359, p. 25, the parallel rate read off the coordinates of a vector chart to about 50
    dollars (D). Yearly 193, 723, 3,484 and 6,472, where the press list gave 215, 1,034, 3,732 and 5,747. Country Report 09/139, p. 8,
    figure 1, supports the list for 2006–08. Prices: no change; the UN's yearbooks 37 (p. 343) and 44 (p. 334) agree within 1%.
    For 2007 the IMF prints +10,453% (09/139, p. 19); the national office's months give the app's +24,411%.
  - **Guinea-Bissau:** World Bank 3529-GUB (1982), vol. 1, p. iv, "Consumer Price Index (1976=100)", 98.0, 100.0, 109.5, 116.0, 140.6 and 221.0 for
    1975–80; and report 10824 (1992), table 1, p. 21, "Parallel Rate Diff. w.r.t. Official (%)". Figures cited.
  - **Guinea-Bissau's parallel rate 1977–87 (2026-12-25, replaces the next point's 1984–87):** Guimarães 1992, _O ajustamento estrutural na Guiné-Bissau_ (master's thesis, ISEG), tables 18 and 19, pp. 135–136, from the Ministry of Economy and Finance, read on the page images of the [Internet Archive's copy](https://web.archive.org/web/20190412173713/https://core.ac.uk/download/pdf/80549261.pdf). Free to read; figures cited as facts. Table 18 calls its figures averages; pp. 53 and 59 print 1983's and 1986's as year-end rates, but the official column is the BIS's yearly average to within 3%.
  - **Guinea-Bissau's parallel rate 1976 (2026-12-25):** estimated at 66.0 (derived: the BIS's official 30.2291 × 73.60 / 33.70, the ratio of 1977), D. No market rate for the year was found; R-028 in BACKLOG.md lists where.
  - **Guinea-Bissau's parallel rate 1984–92:** the official average times the gap. 1984 and 1985: three times (World Bank 6361-GUB, 1987, para. 1.6, "kept the differential between parallel market and official exchange rates
    unchanged at about 3-to-1", and annex I, para. I.20, "In 1985 the unofficial exchange rate vis-a-vis the U.S. dollar was estimated to be three times weaker than the official rate"), D. 1986, 1991 and 1992: 170.0, 22.0 and 8.1% (Costa,
    Moreira and Proença 2002, [CEsA working paper 64](https://cesa.rc.iseg.ulisboa.pt/RePEc/cav/cavwpp/wp64.pdf), table IV, p. 12, "Diferencial oficial/paralelo da taxa de cambio", read on the page image), C. The table names no source and doesn't say if its figures are
    averages; they are per cent over the official rate, as p. 12 speaks of "valores duplos ou triplos dos oficiais". It has 34.0 for 1989 (World Bank: 33.8) and 5.1 for five months of 1993, so 1993 goes back to the official rate with a jump of about 5%. The World Bank's table for 1987–90 is
    kept, though the same report's text (p. 24) says 68% for 1987 and "less than 20 percent" for 1989 and 1990. In May 1987 the peso went from 253 to 650 "to eliminate the difference", 157%, near 1986's 170. 1978–83 stay official: there is only 1 to 5 for 1980. The paper states no terms, and
    the site says "Copyright © CESA"; figures are cited.
  - **Hungary:** Marton (2012), table 3, p. 381; Danyi's cost of living with rent, 58.35, 58.41 and 58.45 at the ends of April–June
    1945, times 105/79.8 (derived; D).
  - **Yugoslavia 1987–89:** Rocha (1991), World Bank WPS 752, figure 8, p. 24, read off the scan by eye to about a point. The years rise
    2.908 and 13.575 times, against 2.950 and 13.520 in the yearly index (derived).
- **Venezuela's parallel dollar, by month and year (2026-12-24, R-025):** Parallel_Daily_Full.csv from <https://xjp.cl/>, "Datos del tipo de
  cambio venezolano", CC BY 4.0, daily from 23 June 2010 (SHA-256 `f12797ca7eb3…`). The licence is the compiler's: "Las fuentes son
  DolarToday y EnParaleloVzla para la serie paralela temprana", whose own terms are unknown. In bolívares fuertes to 17 August 2018, in
  those of 2018 from the 20th, after October 2021 too, so divided by 1,000,000 for VES. Months are means of the daily closes and years
  the means of twelve months (derived). They replace the official rate of 2011 and 2022–25, the World Bank's factor of 2016–19 and 2021,
  and the BIS's 2020. The means for 2012–15 are within 2% of Harvard's, which stay. C; D in 2017–21.
- **The West Indies' exchange, 1776–1793 (2026-12-24, R-076):** what contemporaries said the islands' money was worth, from the evidence on the
  slave trade (House of Commons, 1789–1790), Luffman (1789), Oliver (1894), Grenada's almanac for 1787 and Atwood (1791), all public domain and read on
  the page images. Jamaica 140 to £100 sterling, 1776–87 D and 1788–93 C, in place of the doubloon's 164; Barbados 140, 1776–90, D; Antigua 170 in 1786 (D) and
  175 in 1789–91 (C); Nevis and St Christopher 173.75 in 1790 (160–187½, D); Grenada 172.5 in 1787 (165–180, D); Dominica 180 in 1791 (C). No dated quotation is known for the war years.
- **Continental prices, 1775–1780 (2026-12-24, R-093):** `US-CON`, _Historical Statistics of the United States_ (1975, a US government work), series Z 557, p. 1196, an
  index of wholesale prices, 1850–59 = 100. The war years rest on Philadelphia alone (p. 1166). C: that it is in paper is read from its level. Not joined to later prices.
- **The money of 1918–1923 in Ukraine, Russia's anti-Bolshevik governments and Georgia (2026-12-24, R-096, `civil-war-roubles.ts`):** `X-UAN` 1918 C and 1919 E
  (Hai-Nyzhnyk 1998 and 2013); `X-RUN` 1918–19 at 40 to the pound, B (US State Department papers); `X-RUV` 1919 and 1920, E, 1920 with its twentyfold range (Bechhofer 1921, State
  Department papers); `X-RUP` 1920, D (Pogrebetsky 1924); `X-XTR` 1919 (Hansard) and `X-GEA` 1920 (_Statesman's Year-Book_ 1921), D. None has prices.
  Every figure, with those left out: [data](investigations/R-096-russia-1917-1924/data/2026-12-24-white-governments.csv).
- **Occupied Java (2026-12-24, R-095):** `ID-OCC`, Batavia's prices 1942–45 from the Bank of Japan's Table 57 (p. 161), D, and `X-IDJ` in 1942 at par with the
  guilder of 1940 (Huff 2020, p. 88), D. Huff's deflators for 1943–45 (7.0, 15.6, 32.0) don't match these means (1.8, 7.7, 21.9).
- **The colonial banks' francs and Puerto Rico's peso (2026-12-24, R-104):** Martinique 1856 (7%), 1861 (1%) and 1862–81 (1%, a ceiling, D); Guadeloupe 1861 (1%) and 1862–82
  (1%, E, no quotation); Réunion 1874 (7½%), 1875 (8½%) and 1879 (10%, D), from Basiège (1860), Denizet (1899) and the _Revue maritime et coloniale_ (1876). Puerto Rico 1878: 1.05
  pesos to the US gold dollar, C (Úbeda y Delgado 1878, pp. 90–91).

- **Corrections from the audit of 2026-12-24:** Poland's 1921 is the mean of its twelve months in New York, 2,023 marks (derived; D, as the marka was collapsing), in place of Clio Infra's 1,124.
  Morocco's mithqal about 1808 has a range up to a whole dollar, from a sum in Jackson (1809) at 10 ounces to the dollar, and 1879, a midpoint from one consul's letter, is C.

## Digital assets (2026-12-24, R-148)

Daily closing prices in US dollars of eight assets, from Coin Metrics Community Data (`PriceUSD`,
`community-api.coinmetrics.io/v4`), read 2026-12-24 through the close of 2026-12-23. Scope and method: spec D8 and §4.2.

| Code | Source's key and name   | First price | Closes |
| ---- | ----------------------- | ----------- | ------ |
| BTC  | `btc`, Bitcoin          | 2010-07-18  | 6,003  |
| ETH  | `eth`, Ethereum         | 2015-08-08  | 4,156  |
| DOGE | `doge`, Dogecoin        | 2014-01-23  | 4,718  |
| LTC  | `ltc`, Litecoin         | 2013-04-01  | 5,015  |
| XRP  | `xrp`, XRP              | 2014-08-15  | 4,514  |
| SOL  | `sol`, Solana           | 2020-04-10  | 2,449  |
| USDC | `usdc`, USDC (USD Coin) | 2018-09-28  | 3,009  |
| USDT | `usdt`, Tether          | 2014-10-06  | 4,462  |

- **Licence:** [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/): credit Coin Metrics, non-commercial use only (D11). The
  prices are in one file of their own, `static/data/packs/digital-assets.json`, which records the licence and credit. No price is in the
  catalogue, history, summary or code. The averages and cross rates are ChronoFX's.
- **Bitcoin's sign (2026-12-25):** ₿, U+20BF BITCOIN SIGN, from the proposal that asked Unicode for it (K. Shirriff, L2/15-229, 2 October 2015,
  [PDF](https://www.unicode.org/L2/L2015/15229-bitcoin-sign.pdf)): “the bitcoin sign is extensively used in running text” (p. 6), with examples on pp. 1–6. It goes on the side of the amount the
  reader's locale puts a sign, as the euro's does. The app's own sign font has it.
- **The other assets' signs (2026-12-25):** Dogecoin's Ð (U+00D0) from Dogecoin Core's README, “DOGE, Ð”; Litecoin's Ł (U+0141) from its own account's post on X of 9 February 2023, “Symbol: Ł”, “Block reward: Ł12.5”
  (its wallet, Litecoin Core, writes LTC; until 2026-12-28 the source was L2/15-229, p. 11); Tether's ₮ (U+20AE) from its home page, “1 USD₮ = 1 USD”; Solana's ◎ (U+25CE) from its source code. Ether's is the Ethereum symbol of L2/24-023 (2024), which Unicode's committee discussed
  in January 2024 without action: the app's font draws it for ⟠ (U+27E0), the character the proposal counts as most used in its place (p. 15). The proposal says the logo it simplifies is a trademark of the
  Ethereum Foundation, which supported encoding the symbol (p. 2). XRP and USDC show their codes: no text sign was found for XRP, and Circle gives “USDC” as the symbol.
- **What a price is:** the source labels a close with the day it ends. The close of 21 December is taken at 00:00 UTC on the 22nd.
- **Tiers:** a day's close B (a compiled price, not an official one); the average of a whole month or year C; a last close more than 7 days
  older than the other rates D.
- **Refresh:** `pnpm data:assets` reads each whole history again. An asset is updated only if its name is still the one above and its days
  run unbroken from the first price to the last closed UTC day, each with a positive price. If an earlier price has changed, the committed
  ones are kept and the change is reported; `--accept-corrections` takes it.
- **Checked against the handoff:** its 1,118 monthly and 82 yearly sums and last closes, and its 54 sample prices, are equal to
  the pack's to every published digit. So are the eight counts through 2026-12-21.
- **Golden tests** (`src/lib/domain/assets.test.ts`): US$100 held from 2025-01-01, for each asset, to the cent; 11 March 2023, when
  100 USDT was $100.78 and 100 USDC $97.06; every monthly and yearly average.
- **Their pages (2026-12-28):** each had one general paragraph. Each now has its article, cited facts (`sources/asset-facts.ts`) and its prices in short
  (`src/lib/domain/asset-history.ts`). The facts come from Wikipedia and from each network's or company's own documents, quoted briefly.
  "Backed by" for USDC and USDT is what Circle and Tether say in their terms, and is worded as their claim. Not found: a document for Solana's
  rate of issue (solana.com answered HTTP 429), so its page doesn't give one. No logos are shown: their trademark terms weren't checked.
- **Changeovers from laws and central banks (2026-12-24, R-113, R-100):** 34 links rise to A, 8 change their day at B, and 27 currency events gain a day or are new. Oman's rial took 13⅓ Gulf rupees,
  not 21 (Currency Decree 1390, art. 2: 75 new baiza a rupee), and the Gulf rupee holds 13⅓ to the pound to 1970, where it had followed Kuwait's dinar: from 4.76 to 5.56 to
  the US dollar in 1968–70. The West Indian dollar starts on 1 August 1951 (the currency board's report). The sources are official texts and central banks'
  publications, quoted briefly; three issues of the Diário do Governo were read by OCR and checked on the page images. Verdicts for each link:
  [R-113](investigations/R-113-lineage-citations/REPORT.md).
- **A second search for prices (2026-12-24, R-007, R-020):** `sources/second-pass-prices.ts`.
  Siam's yearbooks (seadelt.net, page images; no licence stated) have export rice at 8.21 ticals a picul in 1912–13 and 6.50 in 1913–14 (B.E. 2465, p. 166), and
  an index of foods bought in Bangkok at 100, 186, 235 and 128 in 1915–16 and 1918–19 to 1920–21 (B.E. 2464, p. 294). So the falls of 1913 and 1920 are real, and
  Clio Infra's level for 1919 is too high (now D). In the copy of B.E. 2465, someone wrote other totals over that index by hand; the clean copy a year earlier is used.
  Banco de la República, _Borradores de Economía_ 121, confirms Colombia's falls: food down 19% in Bogotá and 26% in Medellín in 1921 (p. 60), building materials down 21.7%
  in 1930 (p. 48). Bulgaria's yearbook for 1956 (`nsi-bg-1956`, p. 77) has state retail prices for 1952, C: 1953 is 93.2 of it. The UN's series is the same index.
  The koruna's 50 to the dollar covers November and December 1945 (BIS, 16th report, p. 38).
  No second series was found for Thailand 1931, Cuba 1932 or Venezuela 1921, nor for Romania 1948–60, North Korea's prices, its won before 1958 or the Lao kip of 1975. (Both were found later that day: R-024.)

## Licences of the documents cited (2026-12-24, M4)

263 sources had no licence recorded, mostly the laws and central banks' pages behind currency changes and events. Each now has one in
`scripts/data/licences.ts`, with where it was read. No value changed.

- **Rule:** an open licence only where the publisher states it. A law is in the public domain only where its country's copyright law
  leaves it out, by the law itself or by Wikimedia Commons's page on that country. Otherwise the entry says "no terms found", or that the site refused.
- **Terms that restrict copying:** SIX (ISO 4217), the Bank of Israel, the South African Reserve Bank, Eesti Pank's book of 2014, the
  BCEAO's history (2000), Schuler (2005), the National Bank of Serbia and _El Sitio_ 54. The app takes single facts and short quotes from them. Whether that
  stays is for the user; their words are in the file.
- **Not read:** the terms of the National Bank of North Macedonia, IEOM and IEDOM, Érudit, PUCP, the Banco de la República and Cato, whose sites refused automated
  reading. The IMF's page refused too; its terms are given as read earlier.

## Household purchasing power (2026-12-24, R-063)

World Bank, _World Development Indicators_, `PA.NUS.PRVT.PP`: local currency per international dollar of spending by households
and the non-profit bodies serving them. CC BY 4.0. Release of 2026-12-16, recorded in `static/data/core/household.json`. Built by
`pnpm data:household` (`scripts/data/build-household.ts`; the rules are in `household.ts`), from
`api.worldbank.org/v2/country/all/indicator/PA.NUS.PRVT.PP?format=json&per_page=30000&date=1990:2030&footnote=y` and six more series of the same
release used only for checking. The build stops if their releases differ. `--report` lists every year left out.

**Origin of each figure.** `footnote=y` is needed: `obs_status` is always empty. The footnotes and the tier each gets:

| Footnote                                                                             | Tier                                                         |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| "ICP benchmark PPP" (2011, 2017, 2021)                                               | B                                                            |
| "Eurostat-OECD annual PPP"                                                           | B in those three years, otherwise C                          |
| "ICP time series PPP estimate", "Interpolated PPP", "experimental ICP participation" | C                                                            |
| None: carried from a round with consumer prices (World Bank's extrapolation)         | C to ten years from a round, then D                          |
| "Imputed PPP based on a regression model", "Interpolated PPP from imputed … values"  | D                                                            |
| None, and no round for that economy                                                  | D. Romania and Kosovo, on the 2021 round's list, C near 2021 |

A year in which prices more than doubled is D.

**Why ten years.** For economies outside Eurostat and the OECD, carrying one round to the next with consumer prices, against those of the
United States, misses the measured figure by 4% in the middle case over four years (2017 to 2021) and 10% over ten (2011 to 2021), and by
19% and 37% in the worst tenth. After 2021 the World Bank's own unfootnoted figures match that calculation almost exactly (**derived**, with
this app's indices).

**Which money.** The World Bank doesn't say. Its rate for each year (household spending in local currency over the same in US dollars, or GDP) is
compared with the app's market rate for the money in use then, and for each money that one became at a fixed ratio. Only a match counts, and
a second one that is too close rules it out. Where the app's rate is the market's and the World Bank's the official one, they may differ up to ten times
(R-008, 2026-12-24), or Libya 2015–20 would be lost. Most series are stated in today's money throughout: Germany's 1990 in euros,
Turkey's 2004 in new lira, Bulgaria's 2025 in euros though the lev was in use. Those are turned back at the fixed ratio, and the
explanation says so.

**Left out,** with the reason kept in the file and shown to the reader: a unit that can't be matched (45 years) or checked (34); figures in US
dollars for places with their own money (60: Liberia, the Palestinian Territories, Somalia, El Salvador 1990); no record of the money in use
(18); a price level below 0.15 or above 2.2 times the United States' (25: Myanmar, Iraq 1995–2003, the early 1990s in Azerbaijan, Armenia and Bulgaria, and Libya 2017);
more than three times out of line with GDP's factor (19: Libya before 2002, Congo – Kinshasa before 1999); and years that rest on a step more than 25% away from
consumer prices (37: Lebanon 2018–20, Sudan 2018–20, Iraq before 2007, Lesotho before 2009). Japan's 2.09 in 1995 is measured, and kept.

The app gives no figure at all for a year left out.

**Result:** 205 places, 6,118 place-years: 512 B, 4,242 C, 1,364 D. 165 places reach 2025. The step check needs a place's own price index;
places without one (Senegal, Montenegro) are checked in the other ways only.

**Checks:** the six reviewed figures of 2021, their reverses and a route through a third place (`src/lib/domain/household.test.ts`); the rules on made-up
series (`scripts/data/household.test.ts`); and the file's invariants (`scripts/data/validate-household.ts`, part of `pnpm data:validate`).

## Turkey's and Spain's older prices (2026-12-24, R-151, R-152)

- **Turkey 1915–37 (R-151, `sources/turkey-prices.ts`).** Clio Infra dates its Turkish rates a year too early from 1916 to 1963, and its 1915 is the mean of
  1915 and 1916. They are moved to their own years, which Pamuk's chart of yearly inflation and the League of Nations' cost of living in Istanbul (Statistical Year-Book
  1934/35, table 113, p. 232: 1929 is 1,381 on January–June 1914 = 100) both show. 1915–18 are 1.20, 2.13, 6.39 and 15.31 times 1914 (they were 1.49, 4.46, 10.69 and
  9.29), and 1929 is 13.8 times (it was 8.2). Prices to 1914 fall by 29% against later ones. 1915 and 1919–37 are B, 1916 C, 1917–18 D. The pass above on 1918 is superseded.
  Pamuk's chart is a vector drawing: each point's height was read from the PDF's coordinates between the axis's lines for −50 and 250 (1.15 points of the page to 1%), and the 185
  points are 1821–2005. It only checks the years; no value from it is shipped.
- **Spain 1501–1800 (R-152, `sources/castile-prices.ts`).** Reher and Ballesteros (1993), Appendix 1, table 1, pp. 131–134: New Castile's prices, from Hamilton's, weighted as on p. 105.
  They replace Clio Infra's rates, which have the same table from 1801 but before 1650 move with Valencia's prices. The table is in silver, and is put back in vellón by the maravedí's grams of silver
  (Allen–Unger), held from 1738, as the premium was fixed in 1737. Vellón index = silver index × 0.03631 ÷ the year's grams (derived). C, D for 1501–50; 1500 has no figure. An article under copyright, open to read; figures cited as facts.
- **The Cape's prices moved a year (2026-12-24, R-007):** Clio Infra's run for South Africa, 1653–1911, now stands one year later (`sources/cape-prices.ts`), as its
  source's own basket does. 1912 on is unchanged. C, and D for 1903; before 1837 inferred.
- **Liberia's market rates, 1986–94 (2026-12-24, R-016):** 1.4, 1.5, 2.1, 2.4, 5, 8, 6.5, 36 and 47 Liberian dollars to the US dollar, in place of the nominal 1.00 of
  1986–91 and the gaps of 1992–94; C, and D for 1990, 1993 and 1994. A parallel market began in late 1985, and by 1988 the IMF had "a much larger share of
  transactions" at its rate. 1992 is the IMF staff's own average; the other years are worked out from dated rates, 1990 and 1993 by interpolation.
  - **Sources:** the IMF's Executive Board papers on Liberia, 1987–95 (its archives catalogue; IMF copyright, figures and short quotations only), the US Bureau of Mines' _Minerals
    Yearbook_ for 1989 and 1991 (public domain), and AFP and the BBC in FBIS, all read on the page images; and for the end of 1993 a Writenet report on Refworld (1993 was 33 before it was read, on 2026-12-25).
  - **Discounts:** the IMF's percentages are the extra Liberian dollars paid for a US dollar: its "100 percent discount" of May 1988 is 2 to the dollar.
  - **Left out:** the _Minerals Yearbook_ for 1990 (vol. III, Africa, p. 117) prints "well in excess of L$1,000.00" toward the end of 1990. AFP has 8 to the dollar on 25 January 1991, and the
    next yearbook 6 to 10 over 1991, so it is probably a misprint, perhaps for L$10.00. No figure is taken from it.
  - Details: [R-016](investigations/R-016-liberia-market-rates/THIRD-PASS-PROPOSAL.md).

## Clio Infra's misdated years, and Valencia's prices (2026-12-24, R-156, R-157)

- **Moved into their own years (`sources/clio-redated.ts`):** Nicaragua 1948–61 and the Dominican Republic 1943–48 a year earlier, Zambia 1943–59 and Mauritius 1946–57 a year later, as the UN's yearbooks of 1955 (table 155) and
  1962 (table 161) have them. Ireland's 1921 is dropped, as it rested on 1923's rate. The Dominican Republic's 1948, Ecuador's 1952–60 and Mauritius's 1959–60 are the UN's.
- **Australia 1901–21:** the Bureau of Statistics' retail price index, 1945 = 100, by calendar year (Year Book Australia 2003, table 28.4; Creative Commons), at B, joined to the BIS index at 1922. Earlier years keep Clio Infra's
  rates and move with 1901, 10% lower against later prices.
- **Valencia 1413–1785 (`sources/valencia-prices.ts`):** Allen's workbook of Hamilton's prices, in diners a day, as the economy `ES-VC` for the Valencian lliura. No licence stated; figures cited as facts. C, and D to 1503.

## Exchange rates of 1900–51 that no database has (2026-12-24, R-014)

72 years of rates in 48 currencies, in `sources/gap-years-fx.ts`, `sources/midcentury-fx.ts` and `FX_PEGS`. All tables were read on the page images. What is still missing, with the best lead for each, is in
[the list for 1900–59](investigations/R-014-wartime-regional-fx-gaps/2026-12-24-remaining-gaps-1900-59.csv).

- **Prague and Vienna in New York, 1919–20** (C; the krone D): the _Federal Reserve Bulletin_ prints each month’s lowest and highest cable rate, from July 1919. A year is the mean of the months’ midpoints, as for 1921. This replaces
  Clio Infra’s 516 kronen for 1920 with 227: 516 is above the dollar’s highest price in any month (about 455, in December). Budapest wasn’t quoted. Public domain.
- **Belgium and Luxembourg 1915–18** (D, derived): the occupiers’ forced rate, 1 mark to 1.25 francs (League of Nations, _Memorandum on Currency and Central Banks 1913–1925_, vol. II, notes on Belgium), at the mark’s rate in Berlin. The
  same method as occupied Europe in 1941–44. The Belgian Congo’s franc isn’t filled from it.
- **Latvia and Lithuania 1922–24** (B, C for two months of 1923): the same _Memorandum_, vol. I, table I, p. 116, monthly.
- **Ecuador 1914–20:** not used. E. Riofrío’s index of the dollar’s price (_Anales de la Universidad Central del Ecuador_ 39(261), 1927, pp. 107 and 120) is within 3% of the yearly averages the app has from the central bank’s journal
  (R-136), so it only confirms them.
- **Bolivia 1914–19** (C): measured on a chart in the central bank’s _Historia monetaria de Bolivia_, vol. 2, p. 82, from Pacheco (2005), which prints no figures. The chart is a vector drawing, so the bars were read from the PDF’s coordinates.
  1911–13 come within 1% of ours, and 1922 gives 15.16 against 15.24 in the text. **1905–08** (C): the legal rates, 12 and then 12.50 to the pound.
- **Canada and Newfoundland 1900–08** (B, landed first with R-136): par, by gold; the gold points were 1.0008 and 0.9992 (Powell, _A History of the Canadian Dollar_, 2005, pp. 34 and 36).
- **Norway 1914 and 1945** (B): Norges Bank’s yearly averages, 3.80 and 4.76. Its workbook refers to a disclaimer that wasn’t read; two figures are cited as facts.
- **1939–45:** Czechoslovakia 1939 and Yugoslavia 1941 (Federal Reserve, table 173, to the last day quoted); Italy 1944 at the Allies’ 100 lire (D); Greece 1944 at 150 and 1945 at 351 (D, by days: 150 to 5 June, then 500; official, and
  the old drachma of 1944 stays empty); Chile 1945 at 31.10 (UN _Statistical Yearbook 1948_, p. 373); the Belgian Congo, Curaçao and Surinam 1940; the CFA and CFP francs’ last six days of 1945.
- **Fixed rates carried a year or two further:** the Indian rupee and those tied to it in 1915, Portugal’s African reais in 1914, the Angolan escudo in 1928, Somalia’s lira in 1925, the Liberian dollar in 1943, and the East
  German mark in 1948–49 at its official par (D). Also Austria’s schilling and last krone in 1925, Guatemala’s peso in 1925, Hungary’s korona in 1926, Romania’s leu of 1947, and Uruguay in 1950–51.
- **Refused scripts, left alone:** the Peruvian central bank’s _Compendio_, FLACSO Andes, the IADB, core.ac.uk and timarit.is. Venezuela 1915–17 and Iceland 1922–25 wait on them. Peru 1915–18 came from the bank’s data series instead (R-136).
- **More days for currency events (2026-12-24, R-100):** South Africa 1925 and 1974, Australia 1925, Norway and Sweden 1931, Botswana 2004 and 2005, and Turkey's
  devaluation in practice of August 1958. From the South African Reserve Bank, Norges Bank, the Swedish Riksdag's papers, Hansard, Krueger (1971, METU) and
  two newspapers' pages, quoted briefly.

## Tripolitania's military lira, and seven more currencies (2026-12-24, R-155, R-024)

All in `sources/missing-currencies.ts`; the table and the currencies left out are in [BACKLOG.md, R-024](BACKLOG.md#r-024).

- **Tripolitania (`X-LYM`):** 480 lire to the pound sterling, 1943–52, B. Rennell (1948, HMSO; Crown copyright of 1948, expired) for the issue; Libya's Law no. 4 of 1951 for the redemption.
- **Kutch (`X-INB`):** the state's reports give only the year's lowest and highest price of bills on Bombay, in koris to 100 rupees. The app takes the middle (derived, D), for the
  official year from April. Midpoints: 550.5, 461, 467.5, 477, 435 and 436.5 for 1902–07. The Imperial Gazetteer's four to the rupee (vol. XI, 1908) is nominal and isn't used.
- **Travancore (`X-INL`):** the rupee was a unit of account of 28 chuckrams, and the British rupee passed at 28½. The reports' chuckram of 6.74 pies gives the same: 192 ÷ 6.74 = 28.49 (derived).
- **Fiume (`X-ITJ`):** the market's price for November 1919 stands over the official one (40 centesimi), as elsewhere in the app.
- **Terms:** the World Bank's report and the Croatian National Bank's book are under copyright; figures are cited as facts, with short quotes. The others are in the public domain, but for Wikipedia (CC BY-SA) and
  Liganda, which states no terms.
- **Eight more events and four links (2026-12-24, R-100, R-113):** days for Austria 1976, Zambia 1971, Iran 1975, Ghana 1978 and 1990, Chile 1979 and Saudi Arabia 1986, and Ghana's devaluation of
  August 1978. Mostly from Reinhart's _Country Histories, 1946–2001_ (MPRA paper 13191; her classification from Pick's yearbooks and the IMF, so B), with a paper in the Austrian central bank's
  _Workshops_ (A), a Bank of Ghana working paper (its author's views, so B), _Middle East Economic Survey_ and an American Universities Field Staff report. The talonas, the litas and the vatu now
  cite their central banks (A). All in copyright: facts, with short quotes.

## England's harvest years, 1500–1695 (2026-12-24, R-158)

- **Clio Infra's rates for 1500–1660 are moved a year later** (`CLIO_MOVED`). They are Robert Allen's London index, by harvest year named by its first calendar year, as Rogers did (Clark 2003, p. 4, note 1). The BIS index from 1661 is
  Schumpeter's and Gilboy's, named by the second (Schumpeter 1938, p. 33 and table 4, p. 34), and so are Clark's goods to 1499. The dear harvest of 1661 was counted twice.
- **Effect:** prices to 1660 are higher against later ones, by 17% before 1499 and by 16% in the median year after (from −17% in 1594 to +76% in 1587, as dear and cheap harvests change places); conversions from them to later years are that much lower. Scotland's 1209–1618 move where England stands in, by 3% before 1499.
- **1661–95 are C, not B:** five goods.
- **Sources:** Schumpeter's article and Clark's working paper are in copyright: short quotes and facts only.

## Four more currencies, and years without a rate (2026-12-24, R-024)

The tables, the dead ends and the currencies left out are in [BACKLOG.md, R-024](BACKLOG.md#r-024).

- **Ragusa (`X-XRP`):** Živković and Vinaver print the Venetian gold ducat in Ragusan dinars, year by year, from the republic's archives. The app values the ducat by its 3.526 g of gold, and the perpera at 12 dinars
  (derived). Ranges are taken at the middle. The official 182 of 1741–75 was a few dinars under the price paid. Read on the page images for 1331–1572, 1670–1715 and 1791–1804, in the text layer for the rest.
- **Denmark:** Abildgren's database gives kroner to 100 pounds for every year. 2 kroner make a rigsbankdaler, and a third of a krone a rigsdaler courant (derived). It is his own work, not the central bank's.
- **Sweden:** _Exchange rates, prices, and wages, 1277–2008_ (Sveriges Riksbank, 2010), chapters 5 and 6. The app uses the “spot rate” columns from 1789; Clio Infra's figures for 1777–88 are the direct ones, about 1% lower.
- **North Korea:** the CIA worked the rates of 1946–49 out from trade recorded in two currencies. 1946 is left out, as the won began in December 1947.
- **Terms:** Abildgren's site, Hrčak (Živković, Vinaver) and the thesis state none that were found; Klinger, _The World Today_ and the Daily Excelsior are under copyright. All are cited as facts, with short quotes. The
  CIA's reports and the gazetteers are in the public domain.

## Extreme moves settled, Cuba's food prices and Colombia's paper (2026-12-24, R-007)

All in `sources/second-pass-prices.ts`; the verdicts and dead ends are in [BACKLOG.md, R-007](BACKLOG.md#r-007).

- **Cuba, 1903–57 (C; 1932 D):** the food index of Zanetti and García Álvarez (1976), 1883–86 = 100, as printed by Santamaría García, _Revista de Historia Económica_ 18 (2), 2000, pp. 374–376, read from the page
  images. Clio Infra's rates repeat it within rounding, less 1903, 1935 and 1936. Food only, and its authors don't say how it was made (p. 341). Nothing joins it to the GDP deflator that starts in 1970. In copyright, open to
  read: figures cited as facts.
- **Colombia in paper pesos, 1886–1905 (`CO-PAP`; C, D from 1900):** Pardo's index of some goods, 1896 = 100, in Meisel (1994), p. 185, read from the page image. Paper prices rise 59 times from 1899 to 1905, a farm labourer's
  wage 28 times and the dollar 23 times (derived). 1906 is left out, as the paper peso ends in 1905. In copyright: figures cited as facts.
- **Falls confirmed by a second series:** Thailand 1931 (League of Nations), Venezuela 1921 (De Corso 2018) and East Germany 1951 (_Statistisches Jahrbuch_ 1953). Quoted briefly.
- **Pegs to a collapsing currency:** Danzig's mark (1922–23) and the auksinas (1922) are D like Germany's, and Khiva's paper tenga is D in both its years, like the ruble's.

## An audit of 2026-12-24's later rates (2026-12-24)

An independent check of the rates of R-014 and R-008, the moved years of R-156, Valencia's prices and the eight new currencies found no inverted rate and no wrong value. Corrected from it:

- **Uruguay 1952–56** (now C): the app goes from the official buying rate, 1.52, to the free rate in 1952. The audit proposed the free rate for 1949–51 as well (UN _Statistical Yearbook 1955_, p. 462). Not taken: the IMF says the free rate “applies only to
  private invisibles” (_Annual Report_ 1952, p. 67), so goods were traded at the official rates. The note now says what the change is. **Closed the same day:** see “Uruguay's peso” below.
- **Notes:** Ethiopia and Cuba in 2025 say the rate was still rising after the months averaged; Valencia's name the years without a price of mutton; Clio Infra's moved years cite the UN's 14th issue for 1955 on, and say Managua's index to 1954 is of food.
- **Pages:** Romania 1947 and Austria 1949–50 (BIS 1950, pp. 154 and 157), Czechoslovakia 1939 (p. 668), Belgium 1915–18 (vol. II, p. 18) and Danzig (vol. II, p. 34).

## Cuba's prices in the notes of 1872–92, and what the notes were worth (2026-12-24, R-160, R-030)

- **Prices, 1872–97 (C; 1896–97 D):** Santamaría García (2000), appendix 2, p. 374, "IP general", 1883–86 = 100: 32 goods bought by barracks, hospitals and towns, or quoted wholesale. It is in gold pesos (p. 349). For 1872–92 it is
  multiplied by what a gold peso cost in the Banco Español's notes (`sources/cuba-notes.ts`; derived); from 1893 the peso is gold. Not joined to the food index from 1903.
- **The notes, 1885–92, corrected:** Roldán's "Premio oro" (p. 118) is the price of 100 gold pesos from June 1885, not the premium, as the exchange of the notes at 249 for 100 shows (p. 146). The reasons are in
  [BACKLOG.md, R-030](BACKLOG.md#r-030). In 1890 a pound cost 13.0 pesos, not 18.3.

## More years of 1918–44 (2026-12-24, R-014)

21 more years in 11 currencies, in `sources/gap-years-fx.ts`, `sources/lon-fx.ts` and `FX_PEGS`. Printed tables were read on the page images. What was tried for the rest is in
[the list for 1900–59](investigations/R-014-wartime-regional-fx-gaps/2026-12-24-remaining-gaps-1900-59.csv).

- **Austria-Hungary 1918** (C, derived): 10.32 kronen to the dollar, through Zurich: the _Statistisches Jahrbuch der Schweiz_ 1918, p. 110, has monthly averages for Vienna and New York. Each month is crossed, then the twelve are averaged.
- **Hungary 1919–20** (D, derived): 56.3 and 282 korona. The korona's monthly averages in Zurich, worked out by the Hungarian statistical office, are in B. Jankovich, "A papirpénz inflációja és értéke" (_Közgazdasági Szemle_, 1925, p. 115; method, p. 122); the dollar's are in the Swiss
  yearbooks for 1919 (p. 146) and 1920 (p. 136). The same method gives 475 for 1921, where the app has 455; Norway's yearbook gives about 235 for 1920, from the average of values rather than of prices.
- **Latvia 1920–21** (D): 116 and 349 roubles. The pound's monthly rate in Riga, measured on a vector chart in Karnups (p. 26), and the pound's rate to the dollar. The chart has 45 points for 53 months. Its January 1922 is within 4% of the League's.
- **Iceland 1923–25** (C; 1923 D): 6.90, 6.96 and 5.14 krónur. Norway's yearbook gives each currency's value as a percentage of its gold parity, the dollar being 100 (1923, p. 274; 1924, p. 285; 1926–27, p. 236). For 1923 it has October to December only. Its 1926 is within 1% of
  the League's. **Estonia 1920** was from the same table until 2026-12-25: 2.2% of par, 191 marks.
- **Estonia, December 1918** (D, nominal): 1 Estonian mark was 1 German mark (League of Nations, _Memorandum on Currency_ 1913–1925, vol. II, p. 49), at the mark's Zurich rate that month. For 1919–27 see 2026-12-25, "The Estonian mark, by month".
- **Romania 1917–18** (D, derived): 8.75 and 8.59 lei: the occupiers' forced 1.33 and then 1.4285 lei to the mark, by the method used for Belgium. The source gives no days, so the years are inferred.
- **Romania 1942–44** (D, derived): 192 lei, from the Swiss franc's rate with the premium, 44.57 (SEEMHN, table RO 3_A). **1941 is now 201 lei, not 103** (C): the table's rate with the premium, as the app has for 1936–40 and 1945–46. Without it the leu seemed to double in value for
  a year.
- **Morocco 1918–19** (D, derived): the official five French francs to the rial, from October 1917 to October 1919 (_Statesman's Year-Book_ 1922, p. 1115).
- **Lithuania 1922** (C): its parity of ten US cents (League of Nations, _The Course and Control of Inflation_, 1946, p. 123). The auksinas of 1922 isn't worked back from it: 175 to the litas held only in October.
- **Fixed rates:** Albania 1926 by gold (C); Luxembourg 1941 at 10 francs to the mark, to 20 January (D); Serbia 1920 at the Yugoslav dinar's rate, one for one (C).
- **Terms:** the Swiss, Norwegian and League tables are official publications of 1919–46, and their sites' terms weren't read. Karnups is © Latvijas Banka. Figures are cited as facts.

## Uruguay's peso, 1945–59: the rate of trade (2026-12-24, R-014)

The app had the basic official buying rate to 1951 (1.52 pesos to the dollar) and the free market's rate from 1952 (2.75, rising to 10.13 in 1959). The free market was only for private services and transfers (IMF, _Annual Report_ 1952, p. 67;
1954, p. 92). All fifteen years now have the average rate exporters were paid, C (`sources/uruguay-fx.ts`).

- **Source:** U. García Repetto (2004), as drawn by G. Zunino, _Racionalidad de la política cambiaria en el período 1931–1959_ (2009), Gráfico 5, p. 28. The chart is a vector drawing, so the line was read from the PDF's coordinates, to about 0.01.
- **Printed rates agree.** The bank's directed rate was 1.519 buying throughout, and 1.90 selling, 2.10 from 1955; its "free commercial" rate was 2.35, then 4.10 from 1956 (García Repetto 2017, n. 34, p. 72). The main exports had 1.50 at the
  ends of 1952–54, then 1.71, 1.90, 2.16 and 3.46 (UN, 14th yearbook, table 167, PDF pp. 516–517).
- **Trade used them.** The bank bought 80% of its foreign money at the directed rate in 1952, 74% in 1956, 32% in 1958 and 26% in 1959 (García Repetto 2017, Cuadro 4, p. 66; derived).
- **Prices agree.** From 1948 to 1959 Uruguay's prices rose 2.81 times as much as those of the United States, the exporters' rate 2.68 times and the free one 4.3 times (derived).
- **"Reinhart's official rates" of 1957–59 weren't official.** The workbook's "official" 4.16, 7.38 and 10.13 equal its parallel 4.16, 7.41 and 10.11, while the bank's rates were 1.52 to 4.11. They are the free market's. The app no longer uses them.
- **Not used:** the importers' rate (1.90, then 2.10 for essentials and up to 13.20 for luxuries), as no average was found; and the main exports' alone, printed only for the year's end.

| Year                        | 1945 | 1948 | 1950 | 1952 | 1953 | 1954 | 1955 | 1956 | 1957 | 1958 | 1959  |
| --------------------------- | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ----- |
| Before, pesos to the dollar | 1.52 | 1.52 | 1.52 | 2.75 | 3.04 | 3.18 | 3.67 | 3.80 | 4.16 | 7.38 | 10.13 |
| After                       | 1.61 | 1.58 | 1.61 | 1.66 | 1.68 | 1.69 | 1.71 | 2.07 | 2.51 | 3.10 | 4.24  |

- **Terms:** both papers are open to read and state no licence. Figures are cited as facts, with short quotes.

## Sydney's prices, 1851–1900 (2026-12-24, R-159)

- **The Bureau of Statistics' index for Sydney** (Year Book Australia 2003, table 28.4; Creative Commons) replaces Clio Infra's rates for 1851–1900, at C: one city, worked out in 1912 from newspapers. It covers groceries, dairy products, meat and
  rent. It joins the six capitals' index at 1901, as the Bureau links them.
- **Clio Infra's 1851–61** add up the prices of a kilogram of six foods, without weights. From 1862 they come from Global Financial Data, by way of Reinhart. Its note for Australia names only “Reinhart”.
- **Effect:** prices of 1856–99 are up to 25% lower against 1901 (1880), those of 1851–55 up to 27% higher (1853), and those to 1850 6% lower.

## Guinea and the West African CFA franc (2026-12-24)

- **The CFA franc now lists Guinea among its countries,** so the country filter and a search for “Guinea” find it. Guinea used it from 1945 to
  1 March 1960, when its own franc replaced it at par (Banque Centrale de la République de Guinée, 2022, PDF p. 5). CLDR gives Guinea no CFA years.
  Mauritania, which left in 1973, was already listed, from CLDR.
- **Effect:** no conversion changes. The years and the changeover were already in the data.

## Greece, Bulgaria and the months of 1919–20 (2026-12-24, R-007, R-020, R-014; the user's decisions)

- **Greece 1833–1913** (C): Mitrofanis's general price index, in Dertilis's annex, table 6.1, replaces Clio Infra's figures, which follow the whole economy (the GDP deflator).
- **Bulgaria:** prices are joined across the war and the reform of 1952 at D, by 80 goods in the yearbook of 1956 (pp. 78–79). 1948–51 are measured on a chart (Simeonova-Ganeva, Ivanov and Ganev, 2023, p. 248) and fitted between 1947 and 1952 (D, derived).
  The line is dashed, so 1947 and 1949 are read between dashes.
- **Austria and Hungary 1919–20, by month** (C, derived): 1919 through Zurich (_Statistisches Jahrbuch der Schweiz_ 1919, p. 146), and 1920 the same way (p. 136). January and February 1919 are the old
  monarchy's krone. Austria's yearly 1919 is now the mean of the twelve months, 57.2 (D).

## Transnistria's rouble (2026-12-25, R-162; for the user's decision on the terms)

Two currencies, `X-MDK` (1994–2000) and `X-MDR` (from 2001; 1 = 1,000,000 of the old), in `sources/transnistria.ts`, with prices of their own (`MD-SN`), not joined to Moldova's.

- **Rates, roubles to the dollar.** The Transnistrian Republican Bank's yearly averages, A, for 2000–25 (2000 is D by the rule for high inflation). Those of 2001 and 2002 are the mean of the months (derived). 2015 and 2016 are C: the bank wrote later that the rate was held down
  and that dollars were mostly bought for cash (bulletin 228, 2018, pp. 37–39).
- **1995–97:** commercial banks' average rates, from the World Bank's report 17886-MD (1998), table 4.1, p. 17. D, C and B, as the dollar rose about 70 times in 1995 and 2.5 times in 1996. **1994** is December's official average alone, D.
- **1998 and 1999 use the rate of trade, D.** The official rates, 746,000 (derived) and 1,131,000, are in the notes. 1998 is 1,090,000: 650,000 to mid-March and 1,200,000 after (World Bank, p. 17), if that held to December (derived).
  1999 is 3,336,000, the mean of the bank's own auctions from July to December (bulletin 8, pp. 2–3).
- **Prices 1997–2025:** the consumer price index of Transnistria's statistical service, which the bank republishes by month over the December before; chained and averaged by year (derived). 1997 and 1999 are B: the first is worked back
  from yearly changes, the second partly in whole per cent.
- **1995–96 have no prices.** The bank has them rising 401 and 5.5 times from December to December, the World Bank about 134 and 3.3 times (10.4% a month), both from the same service.
- **Current rate:** the bank's official rate, A, fetched by `pnpm data:rates` only.
- **How it is shown:** used in “Transnistria”, a place of its own in the country filter, as Tibet is (R-119): under Moldova the app would have named Moldova as the issuer. A search for “Moldova” finds it. No flag, and no Wikipedia text, as the article's first lines are about status.
- **Terms:** © Transnistrian Republican Bank, no terms of reuse stated. The World Bank's report is © World Bank. Figures are cited as facts, with short quotes.

## Iceland, Colombia's silver peso and Romania's prices (2026-12-25, R-014, R-020)

**Iceland 1922–25.** Statistics Iceland's _Tölfræðihandbók 1984_ (table XIII-18, p. 186, read on the [page image](https://timarit.is/page/6644986) in a browser, as the site refuses scripts) has the yearly average gold value of 100 krónur, from
the bank's selling rates: 64.65, 58.12, 53.00 and 71.41. A króna's gold parity was 3.7315 to the dollar, so the rate is 3.7315 / (value / 100) (**derived**).

| Year | Before   | After    | Dollar at the year's end |
| ---- | -------- | -------- | ------------------------ |
| 1922 | none     | 5.77 (D) | 5.75                     |
| 1923 | 6.90 (D) | 6.42 (C) | 7.04                     |
| 1924 | 6.96 (C) | 7.04 (C) | 6.00                     |
| 1925 | 5.14 (C) | 5.23 (C) | 4.58                     |

- **Why it replaces Norway's percentages:** it is the country's own figure, and it covers all of 1923, where Norway had October to December. For 1924 and 1925 the two are within 2%.
- **Check:** 1926's 81.66 gives 4.57, against 4.56 in the app from another source.
- **1922 is D:** official quotations began in mid-June, at 6.03 (_Iceland 1930_, [Money, Weights, and Measures](https://digi.econbiz.de/viewer/fulltext/1830571079/111/)), so the average may cover only part of the year.
- **1920–21 fall from C to D.** They stand at par with Denmark, but the same book says the króna was quoted lower, "though not officially", from the second half of 1920.
- **Terms:** none found. An official publication; figures cited as facts.

**Colombia's coin peso, 1900–04 (D, derived):** 2.23, 2.31, 2.61, 2.55 and 2.39 to the dollar, from 22.5 g of pure silver at the year's price, as for the other silver coins (`us-mint.ts`). The peso was 0.900 fine and equal to 5 francs, so 25 g
(Ocampo 1994, p. 3). For 1893–99 the method gives 1.77, 2.18, 2.11, 2.05, 2.29, 2.34 and 2.30, against Mejía and Parra-Montoya's 1.69, 2.14, 2.31, 2.22, 2.26, 2.22 and 2.41: within 9%. Paper money, the everyday money inland, is listed separately.

**Romania 1954–60 (D, derived).** Romania "has not so far published any general price indices" (UN, _World Economic Survey 1957_, p. 119, note 9). Two measures were joined, on the UN's index from 1961:

- **1955 and 1960:** average net pay (499, 802 and 880 lei a month in 1955, 1960 and 1962; pension bill of 2023, [annex 7](https://www.ces.ro/newlib/PDF/proiecte/2023/Lege-sistem-public-pensii-Anexa-7.pdf)) over real wages (63, 93 and 100;
  Statistisches Bundesamt, [_Rumänien_, 1967](https://www.statistischebibliothek.de/mir/servlets/MCRFileNodeServlet/DEHeft_derivate_00036604/LB-Rum%C3%A4nien-1967-1.pdf), p. 21).
- **1954 and 1956–58, from 1955:** the average price level rose "about 15 per cent" as rationing ended, fell 3% in 1956 (same note), and rose 8.1% and 1.4% in 1957 and 1958 (_Survey 1959_, table 6-14, p. 237).
- **1959, from 1960:** pay rose 9% and real wages 11% in 1960 (_Survey 1960_, p. 228), so prices fell 1.8%.

| 1962 = 100 | 1954 | 1955 | 1956 | 1957 | 1958 | 1959 | 1960 | 1961  |
| ---------- | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ----- |
| Prices     | 78.3 | 90.0 | 87.3 | 94.4 | 95.7 | 99.8 | 98.0 | 101.0 |

- **Check:** pay over real wages gives 100.9, 102.5 and 103.4 for 1963–65, against the UN's 102.0, 103.1 and 103.1.
- **Weak point:** the rise from 1958 to 1959 (4.3%) is what is left between the two measures, so it is the least certain. The real wage index is printed in whole numbers, which leaves about 1% either way.
- **1948–53 stayed empty** in this pass. 1950–53 were added later the same day (next section).
- **Terms:** UN, Romanian and West German official publications; figures cited as facts. The PDFs of the 1957 and 1959 surveys are damaged, so the script doesn't check their quotes. They were read on the page images.

## Romania's prices, 1950–53 (2026-12-25, R-020)

Added at D, all **derived**. 1952 was left empty until 2026-12-28 (end of this section). The break moves from 1954 to 1950. 1948–49 stay empty, and nothing joins 1947 to 1950.

| 1962 = 100 | 1950 | 1951 | 1952 | 1953 | 1954 |
| ---------- | ---- | ---- | ---- | ---- | ---- |
| Prices     | 77.8 | 80.5 | 81.4 | 77.6 | 78.3 |

- **1950, from 1955:** real wages in 1955 were 128 on 1950 = 100 (UN, [_World Economic Survey 1955_](https://archive.org/details/world-economic-and-social-survey_1955), table 105, p. 199). Net pay rose from 337 to 499 lei (annex 7, as above).
  So prices rose by (499 / 337) / 1.28 = 1.157. The _Economic Survey of Europe in 1956_ (table XXI, p. A-35) gives the same 28%.
- **1951–53, from 1954:** retail trade by value over retail trade by volume. The UN found 1955's 15% in the same way: "the implied price index derived from data on retail trade [...] in current and constant prices".

| 1953 = 100                                                                                                                                | 1948 | 1950 | 1951 | 1952 | 1953 | 1954 | 1955 | 1956 |
| ----------------------------------------------------------------------------------------------------------------------------------------- | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- |
| Volume ([_Survey 1957_](https://archive.org/details/world-economic-and-social-survey_1957), table 39, p. 126)                             | none | 63   | 79   | 79   | 100  | 114  | 125  | 141  |
| Value, used ([_Statistical Yearbook 1959_](https://archive.org/details/united-nations-statistical-yearbook_1959_11), table 151, p. 371)   | 21   | none | 82   | 64   | 100  | 115  | 145  | 160  |
| Value, earlier ([_Statistical Yearbook 1957_](https://archive.org/details/united-nations-statistical-yearbook_1957_9), table 150, p. 390) | 51   | 71   | 89   | 80   | 100  | 116  | 146  | 160  |

- **Why the 1959 yearbook:** it is the later one, and the 1960 and 1961 yearbooks repeat it. Its low 1948 suggests that it leaves out private trade, as the volume does (note d); the yearbooks don't say, so this is an inference.
  From 1954 the two editions agree within 1%.
- **1952 can't come from trade** (review, 2026-12-25; it was left empty until 2026-12-28). The two editions give 81 and 101 (1953 = 100). Their middle, 91, would make 1952 the cheapest year, where the UN judged December 1952 dearer than September 1953 (below).
- **The currency reform:** all the figures are in new lei. Decision 147 of 26 January 1952, article 15, divided pay and "toate prețurile și tarifele în vigoare până la data reformei bănești" by "coeficientul 20"
  ([transcription](https://amintiridincomunism.wordpress.com/2019/01/01/hotararea-nr-147-1952/)). The worse rates, 50 to 400 to 1, were for cash and savings, not for prices.
- **Check on goods:** the _Economic Survey of Europe in 1953_ ([table LIV, p. 281](https://archive.org/details/economic-survey-of-europe_1953)) prices 18 goods in new lei, though not each at every date. Unweighted geometric means:

| Change                     | Ration | Free sale | Mean of the two |
| -------------------------- | ------ | --------- | --------------- |
| June 1950 – December 1952  | ×1.20  | ×0.68     | ×0.90           |
| December 1952 – Sept. 1953 | ×0.78  | ×1.66     | ×1.14           |
| June 1950 – September 1953 | ×0.92  | ×1.11     | ×1.01           |

This fits the figures, but the equal weights are arbitrary: no source gives the share bought on ration.

- **The UN thought otherwise.** It judged that prices in September 1953 were "below that of December 1952" but "considerably above that of June 1950" (_Survey 1957_, p. 119, note 9), without a figure and for lack of weights. The figures here have 1953 level with 1950.
  The earlier edition's value would put 1950 at 87 rather than 78, which is further from the UN's view.
- **Not covered:** shortages and black markets, which grew in 1951 (_World Economic Report 1950–51_, p. 30).
- **1948–49:** the yearbooks give the value of trade but no volume, and no real wage index was found. The UN's cost of living for Bucharest ends in 1947 (_Statistical Yearbook 1949–50_).
- **Other measures, found later the same day and not used** (1950 = 100; the app's figures are **derived** from its series):

| 1950 = 100                                                                                                                                     | Nov. 1947 | 1953 | 1954  | 1956  | 1959  | 1960  | 1963  |
| ---------------------------------------------------------------------------------------------------------------------------------------------- | --------- | ---- | ----- | ----- | ----- | ----- | ----- |
| The app                                                                                                                                        | none      | 99.7 | 100.6 | 112.2 | 125.9 | 129.8 | 132.5 |
| Official index, state shops (Axenciuc 2012, [p. 163, note 9](https://www.cide.ro/Produsul%20intern%20al%20Romaniei%20-1.pdf))                  | none      | 97.3 | none  | 98.4  | 98.3  | none  | 95.2  |
| Retail trade, value over volume (Ciumara and Ciutacu 2004, [table 4.16, p. 84](https://www.cide.ro/IEN%20-%20CERES%20-%20Inflatia%202004.pdf)) | none      | none | none  | none  | none  | 116.3 | none  |
| "Indicele preţurilor de consum" (the same, table 4.24, p. 95; no method given)                                                                 | 1,700     | none | 98    | none  | none  | none  | none  |

- **The official index** is introduced as "Indicii preţurilor de detaliu, în comerţul de stat, au evoluat astfel", from the statistics office's _Dezvoltarea comerţului interior în RSR_ (1966), pp. 284–285. State shops had both ration and free prices, and an index of fixed goods
  would miss people moving from one to the other when rationing ended (an inference). It supports 1953 being level with 1950, and has no 1952.
  Note 10 on the same page cites the statistics office's own study of 1960, which found 1950's prices "mult mai reduse" (much lower) than those of 1955 and 1959. So the app's series is kept.
- **November 1947's 1,700** is in old lei. At 20 to 1 it is 85, so prices rose by 17.6% to 1950 (**derived**: 100 × 20 / 1,700).
- **Terms of these two books:** in copyright, and free to read on the institute's site; facts cited, with short quotes.
- **Terms:** UN publications and a government decision; figures cited as facts. The figures were read on the page images. The scan's text has 1952's volume wrong (7 for 79).

**1952 filled at D (2026-12-28, derived).** The statistics office's own journal prints real wages for each year of 1951–58: M. Demetrescu, "Cu privire la elasticitatea cererii de mărfuri", [_Revista de Statistică_](https://archive.org/details/revista-de-statistica-iulie-decembrie-1963-xii-7-12), February 1961, p. 52
(file "Ianuarie-Iunie 1961", image 137): "Creșterea relativă a salariului real 100 100,3 103,3 111,8 120,3", from 1951. Net pay is in annex 7 (above). Prices are pay over real wages, as already used for 1950, 1955 and 1960.

| 1955 = 100, derived         | 1950 | 1951 | 1952  | 1953  | 1954  |
| --------------------------- | ---- | ---- | ----- | ----- | ----- |
| Net pay, lei a month        | 337  | 365  | 370   | 410   | 456   |
| Real wages, 1951 = 100      | none | 100  | 100.3 | 103.3 | 111.8 |
| Prices, pay over real wages | 86.4 | 88.0 | 88.9  | 95.7  | 98.3  |
| Prices in the app           | 86.4 | 89.5 | 90.4  | 86.2  | 87.0  |

- **1952 is chained to 1951:** 0.8053 × (370 / 365) / 1.003 = 0.8139 of 1962. At 1951 the two methods agree within 2%. 1952 comes out 4.9% dearer than 1953, which fits the UN's view that December 1952 was dearer than September 1953.
- **How far to trust it:** the table is an example in an article on the demand for meat, and gives no source. It fits the official figures: with the UN's 128 for 1955 (1950 = 100), its 1958 comes to 161 (**derived**, 128 × 151.1 / 120.3), and the journal gives 166 for 1959 and 184 for 1960. The years were read on the page image; the scan's text puts them one column late.
- **Another account of 1952** (Montias 1967, p. 40, note 108, read 2026-12-28): "The index of real wages based on 1950 stood at 106.3 in 1951 and at 103.1 in 1952". That would give 84.2 instead of 81.4 (**derived**, 3.4% higher). The journal's figure is kept, as the statistics office's own; the note gives the difference.
  The two agree elsewhere: 106.3 × 1.203 = 127.9 for 1955, the UN's 128.
- **1953 and 1954 don't agree, and aren't changed:** pay over real wages is 11% and 13% above the app, which uses the UN's 15% rise in retail prices in 1955 as rationing ended. National income in current over 1950 prices also puts 1953 near 1955 (63.6 / 54.1 = 1.18, and 75.4 / 61.0 = 1.24;
  Axenciuc 2012, p. 164, note 11), but it covers all goods, not only shops. The UN's figure is about retail prices, so it is kept. Montias's reconstructed deflator of national income (p. 275, table B.7: 119.0, 122.0 and 112.6 in 1953–55, 1950 = 100) also falls in 1955, with the same limit. The reverse choice would raise 1953 to 86.1 and 1954 to 88.5 (1962 = 100).
- **1948–49 stay empty.** Annex 7 has gross pay (293, 335 and 366 lei in 1948, 1949 and 1950), but the journal's volumes for 1961–85 on the Internet Archive have no real wage or price index for 1948–49 (text search).
- **Terms:** no licence stated for the journal; figures cited as facts, with a short quote.

## New South Wales's prices, 1818–50 (2026-12-24, R-161)

- **Butlin, Ginswick and Statham's index** (_Colonial Statistics before 1850_, ANU Source Papers in Economic History 12, 1986, table NSW-B7, p. 27) replaces Clio Infra's rates, at D: eleven foods from Sydney's newspapers. In copyright and open to read; cited as facts.
- **1818–24 are worked out again** from the same prices with the paper's own weights, which it doesn't print (derived). The printed index undercounts goods without a price in those years.
- **Clio Infra's 1819–50** add up nine prices in mixed units, without weights.
- **Joined at 1850** to the Bureau's index for Sydney.

## England's price indices, 1661–1770, compared (2026-12-24, R-164)

- **Used since 2026-12-25 (the user's decision):** Clio Infra's rates, C for 1661–1770, in place of the BIS index. The note says pounds from before 1661 could be worth up to about 7% less.
- **Schumpeter's index (BIS), used until then,** falls 19% from the 1660s to 1701–20. Allen's, Clark's, Phelps Brown and Hopkins's and the GDP deflator fall 0–3%. Her index to 1696 has five goods, counted alike, without beer, meat, bread or rent.
- **Clio Infra's British rates are Allen's London index** in every year of 1501–1913 (equal to ten decimals): CC0, and a harvest year named by its first year to 1759, a calendar year from 1761 (derived).
- **Clark's and Phelps Brown's indices** are in copyright: checks only. The full comparison is in [BACKLOG.md](BACKLOG.md#r-164).

## An independent check of the newest data (2026-12-24, R-014, R-024)

Greece (81 values), Australia (51), Denmark (35), Cuba, Uruguay, Bulgaria, Ragusa, Sweden and the Zurich tables were compared with their sources again. Corrected:

- **Austria 1920:** 249 kronen to the dollar, not 227. The Swiss yearbook for 1920 (p. 136) has the krone's monthly averages, so New York's midpoints, up to 16% lower in a month, are no longer used.
- **Ragusa:** two more ducat prices, 36 dinars in 1434 (Živković, p. 33) and 44 in 1442 (p. 35). The note for 1741–75 now says that buyers paid more by 1754.
- **Morocco 1918–19:** the note says how the source is read. It has the "dollar" equal to the franc, which can only be the peseta.
- **Left as they are:** Lithuania's 1923 (10.05 litai, from two months; Norway's yearbooks would give 10.2 or 10.4), and Uruguay's change of basis in 1945, from the League's rate to the exporters' average.
- **Not checked again:** Romania 1917–18, Luxembourg 1941 and Serbia 1920.

## Chita, the Far Eastern Republic and Biafra (2026-12-25, R-096, R-097)

- **Source for the two roubles:** Pogrebetsky (1924), from the page images; public domain. Quotations by date in
  [far-east-roubles-1920-1921.csv](investigations/R-096-russia-1917-1924/data/far-east-roubles-1920-1921.csv). The OCR text misreads several figures (3 to 5.5 dayans as "8-х до 9,5", p. 234), and the book itself
  prints "June" for July once, and "July" for June and for August; the order of the entries settles each (inference).
- **`X-RUC`, Chita, 1920:** notes of the State Bank's Chita branch for Ataman Semenov's government, 18 February to 17 August 1920. The Chamber of Commerce's market quotations in gold roubles, April to 13 August.
- **`X-RUF`, the Far Eastern Republic, 1920–21:** October 1920 through the Chinese silver dollar at Blagoveshchensk; January to July 1921 in small silver coin at Chita (p. 300), over the month's price of the gold rouble in that coin (p. 303);
  August from the author's statement. Before 1921 the republic's own market at Verkhneudinsk has no figure.
- **To the dollar by gold:** 0.774234 g to the rouble and 1.504632 g to the dollar (derived). Years are means of months, E, as anchors in gold with their ranges. Months are D, or E where they rest on one place or a statement.
- **Months without prices:** until now a month needed a price index. An economy listed in `HYPERINFLATIONS` with rates and no prices now gets a period of high inflation with those months (`buildMonthly`). Only these two use it.
  November and December 1920, inside the republic's span but without a quotation, take the year's rate, and the step says so.
- **`X-NGB`, Biafra, 1970:** 50 to the Nigerian pound, dealers' price after the surrender (Symes 1997), at the Nigerian pound's official $2.80: 17.86 to the dollar, E, with a range from the rumoured 20. 1968 and 1969 have no rate.

## North Korea's markets (2026-12-25, R-008, R-021)

- **Sources:** Lee, Nam and Choi, [_Market Price System in North Korea_](https://www.kdi.re.kr/research/reportView?pub_no=18854) (KDI Research Monograph 2024-06; read from a copy in the user's cache), marked
  "공공누리 제3유형 : 출처표시 + 변경금지" (credit, no changes): figures cited as facts. [KDI's Review of the North Korean Economy, January 2026](https://www.kdi.re.kr/research/monNorth?pub_no=19058), "제1유형 : 출처표시" (credit only).
  Both rest on reports by Daily NK and AsiaPress from people inside the country.
- **2003–09 (D):** table 3-4 (p. 105) has one or two months a year. Two are averaged (derived). These are old won: on 30 November 2009 the state exchanged "a limited amount" at 100 to 1 (Peterson Institute).
- **2010–13:** figure 3-4 (1) (p. 107) draws rice in won and in dollars, the second worked out from the first at the market's rate. The rate is one over the other, month by month (derived). The charts are pictures, read by pixel:
  about 52 won and 0.8 cents a pixel. 2010 is D, as its first months lie near the axis.
- **2014–22 (C):** the dollar line of figure 3-5 (p. 108), 60 won a pixel.

| Check                      | Read off the chart | Printed or worked out from print |
| -------------------------- | ------------------ | -------------------------------- |
| Dollar, average of 2014–19 | 8,145              | 8,150 (table 3-5, p. 116)        |
| Dollar, 2022               | 7,308              | 7,302 (8,332 over 1.141)         |
| Dollar, 2023               | 8,325              | 8,332 (Review, table 1, p. 32)   |
| Rice, average of 2014–19   | 5,047              | 5,029 (table 3-5)                |
| Rice, 2022                 | 5,584              | 5,567 (5,595 over 1.005)         |
| Rice, 2023                 | 5,592              | 5,595 (Review, table 2, p. 37)   |

- **The highest months don't match:** the charts reach 8,950 won for a dollar and 6,440 for rice, where table 3-5 prints 8,774 and 6,087 as the maximum. The report doesn't say why. The averages agree.
- **2023–25 (C):** AsiaPress's yearly averages, 8,325, 13,709 and 28,355 won; Daily NK's are 8,332, 13,120 and 28,966. The monthly tables of the Review (pp. 99–100) give the same averages.
- **Rice (2010–25):** `north-korea-rice.ts`, Daily NK's three cities throughout, for "In rice" only. 2009 is left out, as its prices are in old won.
- **2002 stays official:** 150 won in July, on the market and officially.

## Venice's prices and its lira's silver (2026-12-25, R-153)

- **Source:** Buscemi and Ridolfi (2026), doi:10.1093/ereh/heag002, and its supplement (`Data.xlsx`, `Online Appendix.docx`), read from a copy in the user's cache. The article is CC BY 4.0. The supplement states no terms of its own.
- **Prices (`sources/venice-prices.ts`):** the baseline basket, in grams of silver a year, 1391–1789, divided by the authors' own silver content of the lira (derived). Economies `IT-VE`, for the lira, and `IT-VED`, for the gold ducat
  in the years its value in lire is known. C from 1550, D before. 1430–1449 are left out: about 5% of the cost has prices of its own (figure C4).
- **The lira's silver, 1473–1749:** the authors' table replaces Malanima's (Allen–Unger). The evidence is in [BACKLOG.md](BACKLOG.md#r-153).
- **Lazari (1851)**, public domain, gives the zecchino in lire: 6 lire 4 soldi to 6 lire 10 soldi in 1472–1512, 14 lire in 1623–24, 17 in 1688, 20 lire 5 soldi in 1706 and 22 from 1716.

## The Estonian mark, by month, and the Baltic currencies of 1940 (2026-12-25, R-014)

- **1919 and 1920, by month and by year** (D, derived): 43.3 and 218 marks to the dollar. _Eesti Majandus_, no. 1, January 1921, p. 2 (DIGAR), gives the pound's rate on Tallinn's free market for each month, "roughly", from what many people reported. Each month is
  divided by the pound's average in New York (_Banking and Monetary Statistics_, table 173, p. 681). January and February 1920 are ranges, 400–450 and 375–340: their middles are used.
  - The writer says there was no trade with Britain before April 1919, and that the mark then moved with the German one. The first three months are estimates.
  - The official rate was well below (p. 3): 52 to the pound in May 1919, 230 at the end of the year, against 370.
  - A check: Eesti Pank's history has 150 to the pound in early June 1919; the table has 120 for June.
  - Eesti Pank's paper of 2025 (figure 1, p. 10) charts the same table, with 1,500 for December 1920. The original prints 1,350, and says the rise since November was only 50 marks.
  - 1920 was 190.8, from Norway's table of gold values.
- **1921** (C, derived): 352, in place of the League's 344. _Eesti Statistika_ 1922, no. 3–4, p. 97, has an index of the dollar's monthly buying rate, 1921 = 100, to April 1922. No. 9–11, p. 32, has January to April 1922 in marks. The four months agree on
  the scale within 0.1%. _Eesti Statistika_ of February 1928 (p. 84) prints 361. That doesn't fit its own pound (1,363, or 354 through New York), or the 390 of October 1921 (_Eesti Majandus_ 1921, no. 11–12, p. 2).
- **1922–27** (B): 340, 345, 389, 372, 372, 372, from the same page of 1928, in place of the League's and Clio Infra's (1924 was 396).
- **The months of 1921–24** are in the app too: 1921 (C) and 1922 (B) from _Eesti Statistika_, and 1923–24 (B) from the League's _Memorandum on Currency_ 1913–1925, p. 116, whose means are the office's 345 and 389. Prices weren't rising fast by then, so an
  episode can now be marked `ratesOnly`, and the year slider says that exchange rates are known by the month.
- **1940, Lithuania, Latvia and Estonia** (B): 5.99 litai, 5.40 lati and 4.17 krooni to the dollar, New York's averages for January to September, and January to June for the kroon (League of Nations, _Statistical Year-Book_ 1942/44, p. 207).
  Clio Infra had 5.52, 4.92 and 3.88. It doesn't say why, and New York never quoted them that high after 1939.
- **1941, the same three** (D, derived, nominal): 5.89 litai, 5.30 lati and 4.24 krooni, for January to March: the rates fixed in November 1940 at the rouble's official 5.30 to the dollar. They are within 2% of New York's last averages, so they carry the
  currencies' own old parities. New York no longer quoted them, nobody could exchange freely, and prices had "a marked increase" (BIS, p. 36). The rouble still has no rate. The lats and the kroon now end in 1941, as the litas does.
  Not used: the "3 to 5 roubles" a litas was said to be worth (Wikipedia, no source for a year's rate), and the 10 roubles to the Reichsmark of the German occupation, which came after the litas.
- **The rouble beside them:** the date, 25 November 1940, and the rates now cite the BIS (11th annual report, p. 36) and the League (p. 201).
- **Terms:** the Estonian periodicals are free to read at DIGAR; the League's and the Federal Reserve's tables as before. Figures are cited as facts.

## Somaliland's shilling (2026-12-25, R-165)

- **Yearly rates, 2007–15:** _Somaliland in Figures_ (slministryofplanning.org; `robots.txt` allows all, one request a second). Shillings per US dollar, buying and selling. No terms of reuse found; figures cited as facts.
- **Yearly rates and inflation, 2021–25:** DOOR Center, _Rising Living Costs in Somaliland: Summary Report_ (November 2026), p. 5, from _Somaliland in Figures 2026_. No terms found.
- **Current rate:** the survey's 10,900 for October 2026 (`src/lib/data/rates/fews.ts`, one request for both shillings); the official 11,050 of 2026-08-06, held by hand in `src/lib/data/rates/somaliland.ts`, is the backup. The yearly 2026 is the survey's January to October, 10,808.9 (derived).
- **Yearly rates, 2016–20:** the World Food Programme's _Somalia - Food Prices_ on the Humanitarian Data Exchange (CC BY-IGO), "Exchange rate" in Hargeysa, Burco and Borama; the average of the monthly medians (derived): 7,524.4, 9,045.0, 9,972.7 (11 months), 8,813.2 (11 months) and 8,487.2. Rows labelled SOS there are Somaliland's shilling by their size. The survey starts in January 2012 and ends in November 2021; in 2012–15 it is 0.1–3.2% from the ministry's figures.
- **Yearly rates, 1996–2006:** FSNAU and FEWS NET's survey, "SLS (Somaliland Shilling) per USD", 370 monthly rows from January 1996 to October 2026, all marked "Public" and naming no town. The API refused the whole history (403), so the user downloaded the file on 2026-12-25 (`exchangeratevaluefacts`, CSV, `country_code=SO`); credit and terms as for Somalia's current rate (R-008).
  Averages (derived; months with figures where not twelve): 1996 1,689.3 (10), 1997 3,055.7 (11), 1998 3,774.9, 1999 3,318.1 (10), 2000 3,239.6 (5), 2001 6,150 (December alone), 2002 6,241.1 (7), 2003 7,513.4 (10), 2004 6,779.2, 2005 6,265.2, 2006 6,412.8 (11). Checks: within 2.5% of the ministry's for 2007–15 and of the World Food Programme's for 2016–20; June 1998 and 1999 are 3,850 and 3,528, against FAO and WFP's 3,875 and 3,525.

### Saint Pierre and Miquelon's CFA franc (2026-12-25)

- **Which CFA franc:** the Central African one (`XAF`), at 1 to 1 for 1946–1972 (B); until now the app took the West African (`XOF`). Both had the same value in those years, so no figure changes.
- **Source:** Liganda, "Monetary History: Saint-Pierre and Miquelon". The islands were "attached to the African currency area, creating the Saint-Pierre and Miquelon CFA Franc", and "Overprinted banknotes for French Equatorial African continued to be issued" there. In the war, too, they "received money issued for French Equatorial Africa".
- **An inference:** no source found says "Central African CFA franc" of the islands. It follows from whose notes they used. Wikipedia's "French Equatorial African franc" has the Caisse Centrale de la France d'Outre-Mer, which issued the islands' notes, take over that region's in 1944. The decree of December 1945 was not found.

### The peso fuerte, the Guinean peseta and the Ruanda-Urundi franc (2026-12-25)

Three currencies that articles in the app name and the catalogue lacked. The user chose to add them.

- **Argentine peso fuerte** (`X-ARF`, 1826–1881): 4.90 to the pound for 1864–81 (B; Mulhall 1869, p. 156), and a sixteenth of the gold onza before, 4.96 to the pound (C, derived; Agote 1887, pp. 378–379, prices the onza to 1863 and the peso after). R-129's check of Pillado
  against the onza at 16 pesos agrees in most years. Wikipedia's "17 pesos fuerte equal to one Spanish ounce" is not used. It was a multiple of the paper peso, 25 for 1867–75; the two rates still give 25. It passed into the peso moneda nacional at par (C, Wikipedia).
- **Equatorial Guinean peseta** (`X-GQP`, 1969–1975): the Spanish peseta at par (A; IMF, _Annual Report_ 1972, p. 61, 70 to the dollar). Dates and ratios from the Bundesbank's _Metadata_, p. 79.
- **Ruanda-Urundi franc** (`X-XRU`, 1960–1964): 50 to the dollar (A to 1962; IMF, _Annual Report_ 1962, p. 230), carried to 1964 (B), when Rwanda's and Burundi's francs took it at par and stood at 50. Dates and ratios from the Bundesbank, pp. 41 and 203.
- **The ekwele corrected** (`GQE`, 1975–84): the World Bank and the BIS have the CFA franc's rate for the years before Equatorial Guinea used it, and at the changeover's 4 to 1 the app made that 857 ekwele to the dollar in 1975. The IMF (_Exchange Arrangements_ 1981, p. 152; 1985, p. 193)
  has it at par with the Spanish peseta, 57 to the dollar, until 12 July 1977; 90 to the SDR from 9 April 1979; at par again from 6 August 1979; and half a peseta from 21 June 1980. 1975–76 and 1981–84 are A, 1980 B (1.53, weighted by days, derived), 1977 and 1979 C.
  No rate was found for 1978, when most dealings had stopped: at par, D. The CFA franc of January 1985 at 4 ekwele was therefore a steep devaluation, which the yearly rates now show.

## Borders for the map (2026-12-25, R-166)

What each file under `static/data/map/` comes from (`pnpm data:map`; [spec §4.6](../spec.md#46-map)). Downloads are kept in `.cache/map/`.

- **Cliopatria 0.2.2** (Seshat Global History Databank, [GitHub](https://github.com/Seshat-Global-History-Databank/cliopatria), CC BY 4.0): states from 3400 BCE to 2024, each with its first and last year. Used to 1885.
  - It counts 1 BCE as −1. The app counts it as 0.
  - Rows of the type `RELATION`, and names in brackets, are groups of other rows. They are left out.
  - It has no Katanga, Biafra or Manchukuo by those names, and no separate colony of New York.
- **CShapes 2.0** (ETH Zürich, [page](https://icr.ethz.ch/data/cshapes/), CC BY-NC-SA 4.0): states and colonies from 1886 to 2019, with exact dates. Used to 2011, by the borders of 1 July. It has a file of its own because of its share-alike term.
  - It keeps most occupied countries as they were in 1939–45, but has Estonia, Latvia and Lithuania in the Soviet Union from 1940.
  - It counts Western Sahara to Morocco from 1976, and the West Bank, Gaza and the Golan Heights to Israel from 1967 (with Sinai to 1979).
  - It has one name for each state's whole life. The names of the time are in `scripts/data/map-names.ts`, each change with a quotation.
- **Natural Earth 5.1.2** ([site](https://www.naturalearthdata.com/), public domain): today's borders from its version that follows ISO 3166, with the disputed land that version leaves out given to the country that administers it (`ADMINISTERED` in `scripts/data/map-regions.ts`), Kosovo, and Serbia without it, from its default version and Transnistria and Somaliland from its list of disputed areas. Also the provinces, the disputed areas (90 of its 99) and the towns.
- **Simplified** by triangles' area (topojson-simplify), less for small places, so that islands keep their shape.
- **Dates by country** come from CLDR and `EXTRA_PERIODS`. The Netherlands Antilles' guilder starts in 1940 on every island, as CLDR has it on Aruba.

### The dinars of Republika Srpska and Serbian Krajina (2026-12-25)

- **No entries of their own** (the user's decision): both were equal to Yugoslavia's dinar, so an entry would repeat its values. `YUR` and `X-YUO` carry a note, list Bosnia and Herzegovina, and are found by either name. The map marks Bosnia as used in part. This changes the correction of 2026-12-24, which took Bosnia off `YUR`.
- **Evidence:** the National Bank of Republika Srpska's report for 1992 has its dinar tied to Yugoslavia's, "odnos bio 1:1", as quoted in M. Torkildsen's second expert report for the Hague tribunal (IT-02-54, Serbian version); the bank's report itself was not seen. Liganda calls the notes Yugoslav dinars issued locally at Banja Luka.
  The World Bank wrote that Republika Srpska "does not have its own currency" (_Bosnia and Herzegovina: From Recovery to Sustainable Growth_, on 1996). Wikipedia alone treats it as a currency. The sources differ on whether the issuer was that bank or a branch of Yugoslavia's.
- **Added the same day:** `YUM` lists Bosnia and Herzegovina for 1994–98, with a note. Wikipedia has Republika Srpska use it until the convertible mark came in 1998; Liganda has it introduced there at the end of January 1994. `X-YUG`, the dinar of early January 1994, does not list Bosnia: Liganda says it "did not make it to the Serbian Republic", against Wikipedia, which says it was used. The range ends when the mark came, but the central bank still counted the dinar in Republika Srpska on 30 April 1999.
- **Croat-held areas, added the same day:** `HRD` lists Bosnia and Herzegovina for 1992–94 and `HRK` for 1994–98. The Hague tribunal found that Mostar's Croat authorities introduced the Croatian dinar on 24 July 1992, and that Herzeg-Bosnia made it its official currency (_Prlić et al._, IT-04-74-T, trial judgement, vol. 2, para. 721, and vol. 4, para. 158). The defence disputed that it was official, and Wikipedia calls Bosnia's dinar the official one there.
  At the end of 1995 the IMF has these areas using the kuna, with Bosnia's dinar not legal tender (_Exchange Arrangements_ 1996, p. 63). No source found dates the kuna's start there; 1994 is Croatia's own changeover.
- **The same report's rates, used the same day:** appendix A has _Politika_'s black-market mark for 23 days from October 1991 to June 1993, and the National Bank's official one for 1991–95. Against the values read off Nielsen's graph, 21 of the 23 are within 13% and half within 4%; 1 October 1991 is 34% lower and 28 November 1992 15% lower. The graph's months are kept, at the same tiers: the quotes are single days and stop before the worst months. Each month that has a quote shows it. The yearly rates of 1992 and 1993 stay D, as most of each average comes from its last months.

## Serbia, Romania and Morocco, 1914–20 (2026-12-25, R-014)

In `sources/gap-years-r014.ts`. No exchange abroad quoted these three regularly, so each figure is of the kind its source gives, and the note says which. Read on the page images.
[The list for 1900–59](investigations/R-014-wartime-regional-fx-gaps/2026-12-24-remaining-gaps-1900-59.csv) has what each row still lacks.

- **Serbia's dinar.** Djoulizibaritch, _Le dinar serbe_ (Paris thesis, 1925, [archive.org](https://archive.org/details/IA41547423_0059)), and Krstić and others (_Vojno delo_ 7/2017), after the National Bank's accounts.
  - 1914: 5.17 to the dollar, at par with the franc to July, as notes were exchanged for gold (D). 1915: 6.48, October's 25% premium on coin (D, derived).
  - 1916: 7.16, the National Bank's own rate in exile, 72 drachmas for 100 dinars (D). 1917–18: 6.21 and 6.31, what notes fetched in Corfu and Salonica (C). The official 88 francs for 100 dinars would give 6.56 and 6.39.
  - The occupiers' forced rate, two dinars to the krone or the lev, isn't used: the thesis says that the dinar was worth more, and so was hoarded (p. 85).
- **Belgrade in 1920.** The thesis has the franc on 13 days of 1920, from 125 dinars for 100 (1 July) to 423 (19 March), pp. 159–160. Joined up, they average 221, or about 31 to the dollar at the franc's rate (derived). SEEMHN's 33.69 stays.
- **Romania's leu.** Balan, _Les fluctuations du change roumain depuis 1914_ (Paris thesis, 1925, [archive.org](https://archive.org/details/IA41547423_0049)), p. 51: the free market in Bucharest, 29 and 30.60 lei to the pound in June and December 1915 (6.27 to the dollar, C) and
  30.20 in June 1916 (6.34, D). Paris gives 6.15 for 1915 (111.25 lei for 100 francs). _L'Économiste européen_ of July 1915 (p. 29) has 29 lei to the pound too. The official rate, some 25.25, was for paying debts. The thesis's
  rates of "23 July and 7 August 1915" (p. 50) are July 1914's (p. 49) and weren't used.
- **Morocco's rial**, of five pesetas hassani. Sidbon Beyda, _La question monétaire au Maroc_ (Paris thesis, 1921, [archive.org](https://archive.org/details/IA41552825_0042)), and Goulven, _Traité_ (1921), vol. 2, pp. 236–241. Pesetas for 100 francs: 130 in
  1914, 134 in 1915, 126 in 1916 and 118 in 1917 (C; the last two derived from dated changes). 1920 is the official buy-back at ten francs a rial (D), the rate at which the franc replaced it.
- **Liberia's paper** (`missing-currencies.ts`), from the American Colonization Society's bulletin _Liberia_: half its face in 1903, 40 to 50% below it about 1905–06 (D). The first is of treasury cheques and bills, then the legal tender.
- **Iceland's króna.** Thorsteinsson, the head of its statistical office, in _Island under og efter Verdenskrigen_ (1928, [archive.org](https://archive.org/details/EconomicSocialHi0004Carn_x1l2)), pp. 40–42: the banks sold Danish kroner at par through 1920 and 1921, but rationed them.
- **Two corrections (a commit of their own).** Morocco's rial was given the nominal five francs of Wikipedia to 1913. Lombard, _La Banque d'État du Maroc_ (Montpellier thesis, 1911, [archive.org](https://archive.org/details/IA41534915_0004)), pp. 32–34 and
  118–120, shows it falling with Spanish silver from 1892 and below it from June 1903. So 1892–1903 are five Spanish pesetas, and 1904–13 the market in Tangier (4.08 francs in 1913, 2.92 in 1905). Romania's 1917 is
  the 65 to 75 centimes a leu fetched unofficially in France (Balan, p. 65), 8.24 to the dollar, in place of the occupiers' forced 8.75. 1918 keeps the forced rate, the only one found.

## Belgrade's street dollar by the day (2026-12-25, R-027)

**Source:** _Borba_, a Belgrade daily, table "Devizni barometar" in the issues of 2 December 1993 to 22 January 1994. It has the
dealers' buying and selling prices, in cash, of seven currencies in Belgrade, Podgorica, Novi Pazar and Novi Sad. The heading is "Crna berza" (black market), and from
14 December "Slobodno tržište" (free market). Read on the page images; the table is in `scripts/data/sources/daily.ts`.

- **Archive:** the University Library "Svetozar Marković", Belgrade ([pretraziva.rs](https://pretraziva.rs/)). Its robots.txt, read 2026-12-25, disallows
  only `/download/`, which was not used. The page images come from the viewer it links to, istorijskenovine.unilib.rs, which has no robots.txt (404).
- **Terms:** the page about the project puts its own text under CC BY-SA 4.0. No terms were found for the newspaper, so it is treated as in copyright: figures as
  facts, short quotes, no pictures.
- **Day:** the one printed under each table, not the issue's: "Kurs na slobodnom tržištu važi za dan 09. 01. 1994. godine u 15 sati." That is the day before
  the issue, or the Sunday for Monday's. The table in the issue of 11 December has no date in the scan, and is taken as the 10th (D).
- **Unit:** thousands of dinars in the issues to 16 December, millions from 17 December, thousand millions in that of 31 December. From 4 January, dinars of 1 January 1994
  (1,000 million old to one), and from 17 January thousands of them. The new dinar of 24 January is not in it: that issue has no table, and the next
  one's is still in the old dinar, so it is left out.
- **Which price:** the middle of the dollar's buying and selling prices (derived). Selling was 19% to 79% above buying.
- **Check on the reading:** the middle dollar is 1.62 to 1.72 middle marks on all 40 days. On 3 January the mark's buying price is damaged; the dollar's is clear.
- **Gaps, not filled:** 4, 8, 11, 18, 25 and 31 December; 1, 2, 6, 7, 8, 15, 22 and 23 January.
- **A conflict in the paper:** its review of the month (26 January, p. 10) has the mark sold at 3.5 million on 17 January and 10 million the next day. The tables have 5 and
  6 million, and 3.5 million for the 16th and 11 million for the 19th. The two days are D. The review agrees on 4, 12, 13 and 14 January, and differs by less on
  the 11th (200,000 later in the afternoon, for the table's 150,000) and the 20th (15 million for 18).

**Lyon's 30 million against 5 million.** Neither figure is explained by a redenomination: all are in dinars of 1 January 1994.

| Belgrade, per Deutsche Mark               | Buying     | Selling    |
| ----------------------------------------- | ---------- | ---------- |
| Cash, 17 January                          | 3 million  | 5 million  |
| Cash, 21 January                          | 13 million | 15 million |
| Without cash, issue of 18 January         | 4 million  | 10 million |
| Without cash, issue of 20 January         | 12 million | 30 million |
| Without cash, issues of 21 and 22 January | 15 million | 30 million |

- The National Bank of Serbia's 5 million for 17 January equals the cash selling price. Schrotenboer's 5 million (17 January) and 15 million (21 January), after Dušanić, are
  the cash selling prices too. The bank's grid was used for this comparison only.
- The paper calls the other rate "šticovana prodaja". It was what firms paid banks for marks and put into their prices, usually 50% above the street's (3 November 1993, p. 24). On 25
  December it was about twice the street's, and four times a week before (27 December, p. 2).
- So Lyon's 30 million is probably the rate without cash, a few days later than 17 January. This is an inference: only the abstract of Lyon (1996) was read. Three million, the cash buying price, with a
  nought too many would also give it.
- The app keeps the cash rate: it is what people could get, and what its months use (Nielsen's graph has 3.9 million million at the end of December; _Borba_ 4 to 5 on the 30th).

**Beside _Politika_'s 23 days** (above): no overlap. Its last is 1 June 1993, six months before the first of these. Searches of _Borba_ for 1–3 June and 4–5 May 1993 found no table to set beside it.
The tribunal report's rates for December 1993 and January 1994 are official ones, and its rows marked "NBY" are the central bank's own.

## Belgrade's street dollar, July to November 1993 and February 1994 (2026-12-25, R-168)

The same table as [above](#belgrades-street-dollar-by-the-day-2026-12-25-r-027), in _Borba_'s issues of 2 July to 1 December 1993, and of 31 January to 28 February 1994. It is on the last page, or on page 2 of some Saturdays. The archive's robots.txt was read
again first. Every price was read on the page images, and the dollar's row a second time on fresh cuttings, a few of which cut the row off. The rows are in `scripts/data/sources/daily.ts`.

- **Unit, by issue:** dinars to 17 August ("Kursna lista važi za dan 16. 08. 1993. godine"), thousands from 18 August ("izraženo u 1.000 din"), millions from 14 September to 1 October ("izraženo u 1.000.000 din"), dinars of October 1993 from 2 October,
  and thousands of them from 16 November ("u (000) dinara"). The prices run on across each change: 2,950–3,400 million old dinars on 30 September, 3,700–4,300 new ones the next day.
- **The graph's months hold.** Dinars to the dollar; the paper's average has the days between two tables rising evenly in proportion (derived).

| 1993      | Days | Paper's average | App, off the graph | App over paper |
| --------- | ---- | --------------- | ------------------ | -------------- |
| July      | 25   | 12.2 million    | 13.4 million       | 1.10           |
| August    | 25   | 165.8 million   | 164.6 million      | 0.99           |
| September | 26   | 1,458 million   | 1,481 million      | 1.02           |
| October   | 26   | 32,100          | 36,200             | 1.13           |
| November  | 24   | 11.2 million    | 13.0 million       | 1.16           |

- **Why they differ:** the app takes a month's average between its two ends, rising evenly, and the dollar rose fastest late in October and November. At the ends of the months the two are close: a mark at 45 million on 30 November, and 49.2 million off the graph; 75,000 on 31 October, and
  81,600. Part of the gap is the dollar itself, which cost 1.45 to 1.75 marks on the street and 1.62 to 1.71 abroad. By the mark the gaps are 5%, 9% and 14%.
- **The months are kept.** November stays D: the graph's level can be read to 10–25%. The paper's own average rests on 24 days, with none for the 27th to the 29th, when the dollar tripled.
- **D, 13 days.** No date in print, so taken as the day before the issue: 4, 16, 18, 23 and 25 July, 1 and 15 August, 5 September, 23 November. The issues of 27 and 28 October both still say the 25th, with the same Belgrade prices but others changed: taken as the 26th and 27th.
  7 July: the dollar sold at 4.4 million with the mark at 3.2 million. 9 November: the dollar bought at 600,000 with the mark at 500,000, where Novi Sad has 800,000 for the same mark. Both look like misprints and are kept as printed.
- **Gaps, not filled:** Saturdays (no Sunday issue), 5 July, 8 and 22 August, 28 and 29 November. The issue of 9 August repeats the table of the 6th. No table was found on the last page or page 2 of the issues of 6 July and 23 August. The archive has no issue of 29 or 30 November.
- **The spread** between buying and selling was 2% to 67%, usually 14% to 36%.

**February 1994.** The issues to 11 February still print thousands of dinars of 1 January, 21,000–26,000 for a dollar, under a box: "NBJ - 1 novi dinar = 12.000.000 starih dinara", and the street's mark in new dinars: 1.2–1.4 on 30 January, 1.1–1.2 on the 31st, 1.0–1.2 on 2 February, 1.0–1.1 on the 4th and 8th, and 0.95–1.05 on the 9th and 10th.
From the issue of 14 February the table is in new dinars: a mark 0.95–1.05 and a dollar 1.60–1.80, unchanged to 25 February. The middle, 1.70, is 2% below the app's 1.739 for the month (the official rate, D). No days were added.

- **Two values of the old dinar:** on the street a mark cost 13 to 15 million old dinars but 1.0 to 1.1 new ones, so a new dinar fetched some 13 million old (derived), not the bank's 12 million.
- **Not found:** no table on the last page or page 2 of the issues of 12 and 19 February. The issue of 21 February repeats the date of the 17th.

## The English penny, 899–959 (2026-12-25, R-044)

- **Eadmund, 940–945:** 1.32 g of silver (D, derived; was 1.48 by interpolation). Metcalf (1992, BNJ 62; free PDF, figures as facts) weighed the 1883 hoard of the Roman Forum: "a weight standard of c. 1.55 g was used in most regions, and [...] it persisted into Eadmund's reign" (p. 90).
  He takes the commonest weight (Table 6), not the average, which light and broken coins pull down: 1.44 g for Eadmund's 197 coins (Table 5, p. 77, derived). Silver 85%, from his tests of a selection of the hoard (p. 64).
- **Edward the Elder and Æthelstan, 899–939:** 1.40 g and 1.36 g (D, derived; were 1.54 and 1.48). The user chose the hoard's basis on 2026-12-25: the same 1.55 g, at 90% and 85–90% silver. Metcalf gives the silver's fall over the hoard, not by reign, so its share among
  the reigns is ours. Before, they had Blunt's weights (1974, pp. 58–59), 26 and 25 grains, at an assumed 91.4%.
- **Eadred, 946–955:** 1.22 g; **Eadwig, 956–959:** 1.18 g (D, derived; were about 1.48). Weights are the medians of the British Museum's whole coins in its catalogue of 1893 (Grueber and Keary, vol. II; out of
  copyright; [Internet Archive](https://archive.org/details/catalogueofengli02brit)): 21.5 grains for 107 coins and 20.3 for 32, at 0.0648 g a grain. The range is the quartiles'. Silver from Wikipedia after Naismith (2014), 85–90% and 85–95%.
- **840–845:** 1.11 g (D, derived; was 1.18 to 1.02 by interpolation). Naismith (2017, _Medieval European Coinage_ 8, p. 153; read from a copy in the user's cache; in copyright, figures as facts): Canterbury's silver fell "from the
  beginning of Æthelwulf’s reign: initially to 80–90 per cent pure, but descending to 50–60 per cent pure between the mid-840s and 850s". The weight is Lyon's 1.30 g for the mid-century (1969, p. 213); Naismith (p. 149) finds the older 1.40–1.45 g broadly kept, so that is the upper bound.
- **Eadgar before his reform, 960–972,** stays interpolated (E). Naismith (2017, p. 195) gives medians of 1.42–1.49 g at major mints, but "Fineness is also poorly known", with "considerable variation" under Eadgar and no average: see [R-044](BACKLOG.md#r-044).
- **Naismith against Metcalf, 899–945 (not changed):** Naismith (2017, pp. 193–195) puts Edward the Elder's target near 1.60 g, London's and Winchester's coins of Æthelstan at 1.53–1.54 g, and the silver at 90% or more until Eadwig. That would give about 1.44, 1.39 and
  1.40 g for Edward, Æthelstan and Eadmund, against the 1.40, 1.36 and 1.32 g used. All lie inside D. Metcalf's silver is kept, as it is measured on this hoard; Naismith calls his own set of analyses heavily northern, "and its reliability has been questioned".
- **Kruse and Tate (1992),** _Proceedings of the Society of Antiquaries of Scotland_ 122, read from the Archaeology Data Service's copy; figures as facts. The journal's own site refuses AI agents in its robots.txt: don't fetch from it.

## Prices by month in Continental money, and North Korea's markets (2026-12-25, R-093, R-021)

- **Bezanson (1951)**, _Prices and Inflation during the American Revolution_, read from a copy in the user's cache; in copyright, figures cited as facts. Appendix Table 3 (p. 344), weighted average, 1771–73 = 100, read on the page image.
  The means of its months are 88.3, 122.2, 373.2, 677.3, 3,364.3 and 11,949.1 for 1775–80: 1.131 to 1.133 times Z 557 of _Historical Statistics_. The yearly figures stay on Z 557's base.
- **Bank of Korea, Issue Note 2026-32** (Lim 2026), read from a copy in the user's cache; "All Rights Reserved", figures cited as facts with the credit it asks for. Figure 1 (p. 3) prints the yearly changes of the bank's index of
  North Korean market prices for 2007–09 and 2011–25. Chained (derived): 2010 = 100, 2012 = 578, 2023 = 1,013, 2025 = 1,645. The Korea Development Institute's rice price rises 2.4 times in 2025, the index 1.6 times.

## Market rates held by hand (2026-12-25, R-008)

Single figures for currencies whose market rate appears only in reports and the press (`rates/held-market.ts`, quotations in `sources/held-market.ts`). Units per US dollar. All are under copyright and cited as facts, with short quotes.

- **Ethiopia, 194 birr, end of November 2026 (C):** "the official exchange rate stood at 161.4 birr per U.S. dollar at the end of November", "compared with roughly 194 birr per dollar on the parallel market"
  ([Capital, 23 December 2026](https://capitalethiopia.com/2026/12/23/ethiopias-parallel-market-premium-drops-from-60-6-to-10-edges-up-to-20-in-late-2026/), from the UNDP's _Quarterly Economic Profile_ of December 2026).
  The UNDP's own [page](https://www.undp.org/ethiopia/publications/quarterly-economic-profile-ethiopia-dec-2026) answered 403 and wasn't read.
  - **The official rate isn't enough:** the birr floats since July 2024, but the gap was 13% in August 2026 (World Bank, _Macro Poverty Outlook_, October 2026, p. 2), 16% on 30 September (187 against 160.90, Ethiopian Economics Association) and 20% at the end of November.
  - **To renew it:** the UNDP's profile comes out every quarter.
  - **Not usable:** the World Bank's _Real Time Prices_ (`exchange_rate_unofficial` is 162.44 for August 2026, the official rate) and the World Food Programme's file, which stops in June 2025.
- **Eritrea, 21.1 nakfa, 2025 (D, derived):** "a parallel market exists, which offers higher premiums averaging around 40% above the official rate" (African Development Bank, _Interim Country Strategy Paper 2025–2027_, p. 5; read from a copy in the user's cache),
  on the official 15.075. No date is given, so it isn't held to 100 days but to September 2027; the date shown, 30 September 2025, is that of the paper's own currency table. Accepted by the user on 2026-12-25.
- **Burma, 5,100 kyats, November 2026 (C):** "By November it had weakened further to MMK 5,100 per US dollar, 22 percent weaker than a year earlier" ([World Bank, _Myanmar Economic Monitor_, December 2026](https://thedocs.worldbank.org/en/doc/fc82143cf50037870501ff7cec5cc7f3-0070062026/original/MEM-DEC-2026-Report.pdf), p. 2). The central bank's rate is fixed at 2,100.
  The date given is the last day of the report's chart, about 23 November (5,110). The PDF states no terms of reuse.
  - **Check:** the exiled broadcaster DVB prints its own rate under its articles: "(Exchange rate: $1 USD = 5,390 MMK)" on [18 December 2026](https://english.dvb.no/myanmar-remains-one-of-worlds-worst-jailer-of-journalists-despite-releasing-a-dozen-in-amnesties/),
    and 5,450 to 5,500 in its Burmese news on [21 December](https://burmese.dvb.no/post/313376). So the figure is already about 7% behind.
  - **To renew it:** the World Bank's report comes out twice a year, so a figure from DVB may be needed in between. DVB states no terms of reuse.
  - **Not used:** the central bank's dealers' rate (3,660), as people pay more; its site answered 503.
- **Burma's yearly averages, 2022–25 (C, derived, `market-years.ts`):** 2,448, 3,130 and 4,351 for 2022–24, the mean of the days on the parallel line of figure 64, "Kyat per US dollar", in the [monitor of December 2025](https://documents1.worldbank.org/curated/en/099120625204042781/pdf/P507203-7c4662b6-c1d8-4c3c-9b0c-d4835f2763cb.pdf), p. 34; 4,302 for 2025, from figure 4 of the one of
  December 2026, p. 2. Both are vector charts, read by their coordinates. The run starts after "A parallel exchange rate emerged in August 2021" (monitor of January 2023). The official averages, 1,932.54 and 2,100, are in the notes.

| Check                          | Read off the chart | Printed                          |
| ------------------------------ | ------------------ | -------------------------------- |
| Official rate, average of 2022 | 1,932.9            | 1,932.54 (World Bank, yearly)    |
| Parallel, April–September 2026 | 4,302.98           | 4,303 (p. 2)                     |
| Parallel, October 2025         | 4,023              | 4,023 (read off the other chart) |

- **Turkmenistan, 18 manats, 26 November 2026 (C):** "Последние два месяца курс доллара США на черном рынке Туркменистана держится на уровне 18 манатов за один доллар" ([Chronicles of Turkmenistan](https://www.hronikatm.com/2026/11/the-black-market-exchange-rate-for-the-dollar-has-stabilized-at-18-manats/)). The official rate is 3.5.
  **Terms:** "При использовании материалов ссылка на "Хронику Туркменистана" обязательна" (a link is required), so its figures may be reused with one.
  - **Check:** [Radio Azatlyk, 17 September 2026](https://docs.rferl.org/ru-kz/2026/09/17/pdf/33858012/e36708d87ee345b6a155ed47f156f7aa.pdf), has 16.50 (buying) and 17.50 (selling), and 18 in places, after about 20 "in recent years".
  - **To renew it:** the site reports on the dollar every month or two.
- **Turkmenistan's yearly rates, 2017–25 (`market-years.ts`):** reports for some months, not averages. The EBRD's country assessments (_Transition Report_, p. 2 of each): 6.6 in September 2017 and 16.5 in September 2018 (16 to 17), D; 18 for January to September 2019 (17 to 19), C;
  21 for 2020, halfway between 18.5 in January and 23.5 in September, D; 31.25 for 2021, halfway between 40 in April and 22.5 in October, D; 19 from March 2022, C. The means are derived.
  19.5 for 2023–25, C: "На протяжении нескольких предыдущих лет доллар продавался примерно по 19,50 маната" (the same article). 2016 stays official, as no figure was found.
  - **Lost by it:** Turkmenistan has no household factor for 2018–21, as its price level comes out too low at the market's rate (as Libya's for 2017).

## Cuba's food in 1932 and Colombia's prices in coin (2026-12-25, R-007)

**Cuba 1932 (now C).** The food index falls from 90.3 to 70.0, −22.5%. The Canadian Trade Commissioner in Havana gives Cuba's customs figures in the _Commercial Intelligence Journal_ (Department of Trade and Commerce, Ottawa; read on the page images, archive.org). Values are before duty, and
prices are **derived** as value over weight:

| Import                | 1931                                 | 1932                              | 1933                              | Change in 1932 | Source                             |
| --------------------- | ------------------------------------ | --------------------------------- | --------------------------------- | -------------- | ---------------------------------- |
| Dried cod (some hake) | 8,233,062 kg, $1,132,523: 13.76 c/kg | 5,556,442 kg, $524,797: 9.44 c/kg | 4,490,413 kg, $411,888: 9.17 c/kg | −31%           | no. 1581, 19 May 1934, p. 833      |
| – from Norway alone   | 5,046,013 kg, $635,739: 12.60 c/kg   | 3,927,215 kg, $350,957: 8.94 c/kg | 3,071,428 kg, $286,374: 9.32 c/kg | −29%           | the same                           |
| Onions                | 7,750 t, $262,288: $33.84/t          | 7,558 t, $196,295: $25.97/t       |                                   | −23%           | no. 1545, 9 September 1933, p. 428 |

- **Other prices, from the text layer only:** home-grown Red Bliss potatoes $2.25 per 100 lb in Havana in June 1931, $1.60–1.80 in April 1932; milk down from 15 to 8 cents a quart (November 1932, no first date); “low prices of fresh fish, chickens and other meats” (no. 1522, 1 April 1933,
  p. 478). In 1934 cod had risen “in sympathy with local fresh fish, poultry, and meats” (no. 1581, p. 834), and the index rises 25% that year.
- **Against it:** wheat flour was quoted at about $4.20 a bag c.i.f. in both autumns, with a new tax on top from August 1932.
- **Limits:** two foods, at the port. The index's makers don't say what it is made of, so it may use the same customs figures.

**Colombia in coin, 1886–1904 (C, D from 1899; `sources/colombia-coin.ts`).** Clio Infra's rates are those of the “Reinhart and Rogoff” column in its workbook, and Reinhart's own workbook names Williamson (1999) for 1864–1899 and the Oxford Latin American Economic History Database from 1901.

- **To 1899 they are prices in paper, a year early.** Clio Infra's rates for 1886–1899 are the changes Meisel (1994, table 3.2, p. 164) prints for Pardo's paper index in 1887–1900, to a tenth of a point. The rates for 1881–85 are now moved a year later as well (inferred, from the same run).
- **For 1901–04** the database's source isn't on its archived pages. Its level hardly moves from 1899 to 1905. Ocampo (in Sánchez 1994) and Meisel (table 3.3, p. 165) both have the real exchange rate peaking in 1900 and falling fast after the war, so prices in coin moved a lot.
- **Now (derived):** Pardo's index divided by the paper pesos to a silver peso, from the app's own rates (Mejía and Parra-Montoya 2022, p. 140; the coin's silver for 1900–04). Joined to Clio Infra at 1905, when the peso is gold.
  On Pardo's base: 76.1 in 1898, 54.3, 28.5, 32.9, 58.4, 114.4 and 119.9 in 1904, then 60.2 in gold.
- **A check:** in dollars, prices rise about 40% from 1896 to 1905. With Clio Infra's rates they nearly tripled.
- **The other series:** the food ration of the Hacienda Jonás in Antioquia (Palacios 2009, table 10.3, pp. 348–349, by eye; open access, CC BY-NC-ND 4.0), 0.14, 0.23, 1.15, 2.62, 5.33, 7.45 and 7.15 paper pesos in 1899–1905. In coin it doubles in 1901 and falls 3% in 1902, where Pardo's rises
  16% and 77%. The paper peso went from 42 to 190 to the pound and back to 92 within 1902 (Meisel, appendix 1), so a yearly average can't place the change well. Hence D.

### Earlier years: the Cypriot pound, Djibouti's franc, the VOC's guilder and the Serbian dinar (2026-12-25)

- **Cypriot pound** (`CYP`): starts in 1879, not 1914, at par with sterling (Wikipedia, "Cypriot pound"). B.
- **Djibouti franc** (`DJF`): starts in 1909, with the Bank of Indochina's notes (Liganda). At par with the French franc to 1945, C. Then
  70 to the dollar from 1946, 126 from 25 January 1948 and 214.392 from March 1949, all from the IMF's _Annual Report_ for 1949 (p. 58). The
  lineage note had said parity held to 1949. **Sources differ:** Liganda says Somaliland "did not take over the CFA Franc"; the IMF (1947, p. 74),
  the BIS (1950) and a Djibouti central bank presentation (2025) have it at the CFA franc's 1.70 French francs.
- **Netherlands Indies guilder (VOC)** (`X-IDG`, 1602–1816), a new entry: 20 stuivers of account, a different unit from the guilder of 1817, which was
  rated at 120 duits against its 80. Silver derived from Wikipedia, "Netherlands Indies guilder": 10.71 g in 1608–39, 8.57 g in 1640–50 and
  1655–57 (C), 8.57 g "heavy" or 6.85 g "light" in 1658–1742 (D), and by the Java rupee at 30 stuivers 7.63 g in 1747–99 and 6.94 g in 1800–16 (D).
  No value for 1602–07, 1651–54 or 1743–46. **Not read:** Wolters, "Heavy and light money in the Netherlands Indies and the Dutch Republic",
  _Financial History Review_ 15 (2008), behind a paywall; it would check these.
- **Medieval Serbian dinar** (`X-RSM`): still starts in 1276. The National Bank of Serbia has the name in documents of late 1214, and Radoslav
  (1227–34) as the first king to strike coins, on Byzantine models. No dinar of those years has a known weight. Its passage is now quoted.
  **The document of 1214** is a debt note written at Dyrrachium (Durrës) on 5 December, third indiction, for 140 "yperperos Schlavinie (!) ad
  pondus Ragusii", owed by one citizen of Ragusa to another (Smičiklas, _Codex diplomaticus_ III, 1905, no. 120, pp. 187–188, read in archive.org's
  text, not the page image). It is printed as 1215, but was copied at Ragusa on 15 November 1215 and the indiction is 1214's; the editor notes the
  year may read "quarto". It names no dinar: the perper was a money of account. That "Schlavinia" means Serbia is the numismatists' reading.
  Perpers of 12 dinars, and the first dinars late in Uroš I's reign (1243–76), are from two collectors' pages on Serbian coins.

### The Java rupee and the Genevan franc (2026-12-25)

- **Java rupee** (`X-IDV`, 1747–1816). From 1800, 10.41 g of silver, by a coin of 1803 described as 13.15 g at .792 fine (Heritage Auctions, on Wikimedia Commons), C. Before that 11.44 g, the imported Mughal rupee's silver in Wikipedia, as the first Batavian rupees were of the Surat rupee's weight, D. The tariff of 14 January 1817 (120 duits, against 264 for the Spanish dollar) makes 11.1 g; Kelly (1821, vol. 1, p. 124) prints the same tariff.
  It starts with the first rupee struck at Batavia, though rupees passed there from the 1690s, and none were struck in 1751–63. Its links are one for one: the Mughal rupee by weight (1747), the Indies guilder by the tariff (1817). They replace the direct link between those two.
- **Genevan franc** (`X-CHR`, 1839–1851): 4.5 g of silver by law (Liganda), A. It takes the florin's link to the Swiss franc: 21 florins to 10 francs in 1839, then one for one in September 1851. Wikipedia ends it in 1850; Liganda's date is used.
- **No signs:** neither has one yet, as no document of the time has been read for it.

### The Tibetan srang (2026-12-25, R-166)

- **What it is** (`X-XTS`, 1909–1959): Tibet's unit of 10 sho or 100 skar, struck in silver from 1909, on notes from 1939, and used beside the tangka. Added at the user's word, filed as the tangka is, with Tibet as issuer.
- **Rates.** 1909–1919: 0.45 to the Indian rupee, **derived** as 3 ÷ 6⅔, from Walsh's 3 tangkas to the rupee in 1906 and Wikipedia's 6⅔ tangkas to the srang, C. 1959: 50 to the yuan, the rate at which the notes were called in, C. No rate for 1920–58: Bell has the tangka between 3⅓ and 7 to the rupee in the 1920s, and nothing read gives the notes' rate.
- **Links**, for display only: tangka → srang (6⅔, 1909) and srang → renminbi (50, 1959). They replace the tangka's own link to the renminbi.
- **No sign:** no Tibetan document of the time has been read for one.

### Italian Somaliland's own 5 and 10 lire (2026-12-25, R-167)

**They were struck but not put into circulation.** The note of `X-SOL` had them circulating beside Italy's coins, from Wikipedia. No value or tier changes.

- **The decrees.** R.D. 18 June 1925, n. 1143 (_Gazzetta Ufficiale_, 15 July 1925, n. 162) made the Italian lira the only legal tender from 1 July 1925 and provided for silver coins of 5 and 10 lire, 400,000 and 100,000 of them.
  Their design was approved only on 17 January 1926 ([_Gazzetta Ufficiale_, 27 February 1926, n. 48](https://archive.org/details/19260227_048), pp. 903–904, read on the page image). So they can't have circulated from July 1925.
- **The yearbook.** _Annuario delle Colonie Italiane_, by the Istituto Coloniale in Rome ([archive.org](https://archive.org/details/annuario-colonie-1926-35), 1926–35, open):
  - 1926, p. 386: "sono state coniate e messe in circolazione … nuove monete d'argento da 5 e da 10 lire".
  - 1927, p. 464: "sono state coniate, ma non è stato necessario di porle in circolazione, nuove monete d'argento". The copy is stamped 23 June 1927.
  - The sentence stays in every edition to 1935 (p. 803). The pages of 1926, 1927 and 1935 were read on the page images, the other years in the text layer.
- **How much was struck:** 3,000,000 lire (1928, p. 13, read on the page image), which is the whole order (derived: 400,000 × 5 + 100,000 × 10).
- **Sessa**, "Le politiche monetarie del fascismo in Somalia" (_Diacronie_ 46, 2021), p. 8, and his Genoa thesis, p. 149, say they "non entrarono mai in circolazione". He gives no source for that sentence. He may have it from the same circle of writers, so he is a
  second witness, but perhaps not an independent one.
- **Weak point:** the later editions repeat the sentence of 1927 word for word, so they don't show that anyone checked again. Nothing read covers 1936–41.
- **Terms:** none found for the yearbook; facts cited, with short quotes.

### Iceland's króna in 1921 (2026-12-25, R-169)

**1921 is 6.4503 krónur to the dollar (D), in place of the banks' par with Denmark, 5.69 (D).**

- **Source:** Statistics Iceland's historical database, table [SOG18006](https://px.hagstofa.is/pxis/pxweb/is/Sogulegar/Sogulegar__sogul_peningamal/SOG18006.px), "Skráð sölugengi erlends gjaldeyris, gullgildi og raungengi íslenskrar krónu 1914–2020",
  after Jóhannes Nordal and Ólafur Tómasson, _Frá floti til flots_, pp. 227–229. Read through the database's own API, which is open to scripts. SOG08009, credited to Landsbanki's annual reports, has the same figures.
- **What it is:** a later estimate. "Opinber skráning íslensku krónunnar í erlendri mynt hófst 13. júní 1922. Fyrir þann tíma er gengi hennar reiknað út frá gullgildi." How the gold value was found isn't said.
- **Terms:** content "may be reused, copied and shared in any format or medium for any purpose as long as Statistics Iceland is cited as a source" ([statice.is](https://statice.is/services)).

| Year | Dollar | Pound | Danish krone | Dollar through the pound (derived) | Dollar through the krone (derived) | In the app       |
| ---- | ------ | ----- | ------------ | ---------------------------------- | ---------------------------------- | ---------------- |
| 1920 | 7.3166 | 25.90 | 1.03         | 7.10                               | 6.48                               | 6.29 (C), at par |
| 1921 | 6.4503 | 24.54 | 1.15         | 6.38                               | 6.55                               | 6.45 (D)         |
| 1922 | 5.8506 | 25.96 | 1.18         | 5.86                               | 5.64                               | 5.77 (D)         |
| 1923 | 6.6149 | 29.27 | 1.18         | 6.40                               | 6.38                               | 6.42 (C)         |
| 1924 | 7.1813 | 31.15 | 1.18         | 7.06                               | 7.05                               | 7.04 (C)         |
| 1925 | 5.2600 | 25.33 | 1.10         | 5.25                               | 5.26                               | 5.23 (C)         |

The derived columns are the table's rate times the app's yearly rate of the pound or the Danish krone to the dollar.

- **1921:** the three agree within 3%. A check from the time: Thorsteinsson (1928), pp. 41–42, read on the page images, says that "en stor Del af Valutahandelen" went past the banks "til højere Priser". At the end of 1921 the pound was "26 à 27 Kr." in Reykjavík, against 20.90
  Danish kroner: 1.27 krónur to the Danish krone at the middle (derived). The table has 24 and 1.15 for that day. So the estimate lies between the banks' par and what was paid outside them, and may still be too strong. Hence D.
- **Newspapers, 2026-12-28.** Read on timarit.is in the user's browser, after the user had passed its captcha. The key prices were checked on the page images (marked ✓); the rest are from the site's text layer.

  | Date        | In Reykjavík                                                                                        | Copenhagen (Danish kroner) | Paper                                           |
  | ----------- | --------------------------------------------------------------------------------------------------- | -------------------------- | ----------------------------------------------- |
  | 15 Sep 1920 | 100 Danish kroner cost 105.25 krónur (telegram from Copenhagen)                                     |                            | [Heimskringla](https://timarit.is/page/2157688) |
  | 27 Oct 1920 | Íslandsbanki's board has heard of 5 to 10% on Danish money, and thinks it too much                  |                            | [Dagur](https://timarit.is/page/2639501)        |
  | 8 Jul 1921  | The króna is worth 80 to 90 aurar Danish                                                            |                            | [Morgunblaðið](https://timarit.is/page/1206677) |
  | 12 Aug 1921 | Pounds said to have been sold for up to 28                                                          |                            | [Vísir](https://timarit.is/page/1123178)        |
  | 14 Aug 1921 | Pound 26 ✓                                                                                          | 23.65 ✓                    | [Morgunblaðið](https://timarit.is/page/1206774) |
  | 7 Oct 1921  | The banks take 10 to 20% extra                                                                      |                            | [Alþýðublaðið](https://timarit.is/page/2866)    |
  | 12 Nov 1921 | Pound 25–26 between people, 24 at the banks; in the summer 23–24 and 22.25–22.50 ✓                  |                            | [Morgunblaðið](https://timarit.is/page/1207029) |
  | 16 Nov 1921 | Pound 25 to 26, until lately 24; the króna sells for 77 to 80 aurar in Copenhagen                   |                            | [Morgunblaðið](https://timarit.is/page/1207039) |
  | 13 Dec 1921 | Pound 26–27 ✓                                                                                       | 21.92; dollar 5.28½ ✓      | [Morgunblaðið](https://timarit.is/page/1207112) |
  | 23 Feb 1922 | The finance minister: pounds "selt hjer á 26—28 kr." ✓ (the text layer has "20—28", which is wrong) |                            | [Lögrétta](https://timarit.is/page/2279215)     |
  | 21 May 1922 | An advertisement offers 11,000 krónur for 10,000 Danish                                             |                            | [Morgunblaðið](https://timarit.is/page/1207605) |

  To the dollar (**derived**): 26 ÷ 23.65 × 6.53 (Copenhagen, 8 August, [Vísir](https://timarit.is/page/1123163)) = 7.18 in August; 26.5 ÷ 21.92 × 5.285 = 6.39 in December. The estimate of 6.45 fits. **D stays:** nothing was
  found for January to June, when the banks sold at par but sold little, and on 11 June [Alþýðublaðið](https://timarit.is/page/2467) still wrote of a discount as a proposal. The tables of rates that Vísir and Morgunblaðið print are Copenhagen's, in Danish kroner.

- **1920 is not used.** The dollar makes the króna 14% weaker than the banks' par, the Danish krone only 3%. Thorsteinsson has par held "I hele Aaret 1920", with a lower rate beside it late in the year. Par stays, at C.
- **1922–25 are not changed.** They come from the office's handbook of 1984. The table's dollar is 1–3% higher, but its pound comes to within 2% of the app's figures. For January to June 1922, SOG08010 has only the Danish krone, at 1.

### Quality sweep: the older North Korean won and Haiti's paper gourde (2026-12-25)

A check of every entry for contradictions in dates, changeovers, names, pictures, texts and jumps in value. Most jumps are real and
already explained in their notes. What it changed:

- **North Korean won of 1959–2009** (`X-KPL`), a new entry. The won of 30 November 2009 was worth 100 of them, but one entry (`KPW`) held both, so its
  rates fell from 3,824 to 1,260 to the dollar between 2009 and 2010. The code stays with the new won, as Syria's does. B: Wikipedia ("₩1,000 notes for
  ₩10 notes"); no official text of the reform was found. The rates themselves are unchanged.
- **Haitian gourde** (`HTG`), 1884–1918. The app had the legal par of 5 francs to 1912 (about 1.04 to the dollar), then 5 to the dollar from 1913. Paper
  money was issued again from 1884 (Conant 1915, p. 529) and lost most of its value. Now the par stops in 1883, and the rates are **derived** from
  the premium on American gold:

  | Year       | 1895 | 1904 | 1905  | 1906 | 1907 | 1908 | 1909 | 1910 | 1911   | 1913 |
  | ---------- | ---- | ---- | ----- | ---- | ---- | ---- | ---- | ---- | ------ | ---- |
  | Premium, % | 17   | 400  | 522.5 | 433  | 407  | 642  | 525  | 429  | 345.29 | 325  |
  | To the $   | 1.17 | 5.00 | 6.23  | 5.33 | 5.07 | 7.42 | 6.25 | 5.29 | 4.45   | 4.25 |
  - **1890–1901 and 1916–18, added the same day** from the US consuls (_Commercial Relations_, vol. I) and the Senate's inquiry, read on the page images:

    | Year       | 1890 | 1891 | 1892 | 1893 | 1894 | 1895 | 1896 | 1897 | 1898 | 1899    | 1900 | 1901 | 1916–18 |
    | ---------- | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ------- | ---- | ---- | ------- |
    | Premium, % | 18¾  | 17¾  | 15½  | 12¾  | 16   | 20   | 39   | ~70  | ~140 | 125–200 | ~150 | 125  |         |
    | To the $   | 1.19 | 1.18 | 1.16 | 1.13 | 1.16 | 1.20 | 1.39 | 1.7  | 2.4  | 2.6     | 2.5  | 2.25 | 5       |
    | Tier       | C    | C    | C    | C    | C    | C    | C    | D    | D    | D       | D    | D    | C       |

    1890–96 are a table of averages (1896–97, p. 749); Cape Haitien's consul has 17, 13, 18, 22 and 39% for 1892–96 (p. 760). 1897 and 1898 are averages
    of a few readings (p. 750 of each volume), 1899 the middle of a range (1899, p. 540; Gonaïves has 180–195%), 1900 and 1901 single ports (1901, pp. 580
    and 574). The 20% replaces the yearbook's undated 17% for 1895. For 1916–18, Admiral Caperton wrote in March 1916 "now 5 to 1" (p. 414), and General
    Catlin testified that it had "practically been that ever since" (p. 655).

  - **1897–1900, 1902 and 1914–18, replaced or added later the same day.** The Mint's reports of 1898–1903 and 1916–19 have Haiti too, read on the page images:

    | Year       | 1897 | 1898 | 1899 | 1900 | 1902 | 1914 | 1915  | 1916 | 1917 | 1918 |
    | ---------- | ---- | ---- | ---- | ---- | ---- | ---- | ----- | ---- | ---- | ---- |
    | Premium, % | 72   | 148  | 172¼ | 112  | 138  | 380  | 578.6 | 411  | 400  | 350  |
    | To the $   | 1.72 | 2.48 | 2.72 | 2.12 | 2.38 | 4.80 | 6.79  | 5.11 | 5    | 4.50 |
    | Tier       | C    | C    | C    | C    | C    | D    | C     | C    | C    | D    |

    Pages: 1898, p. 441; 1899, p. 329; 1900, p. 372; 1901, p. 314; 1903, p. 236; 1916, p. 93; 1917, p. 164; 1918, p. 168; 1919, p. 169. They replace the
    consuls' rough figures in the table above for 1897–1900. The twelve months of 1899 average 172¼ (checked). The National Bank of Haiti's table (1900, p. 373)
    has 143 for 1898, 72 for 1897, 37½ for 1896 and the consuls' figures for 1890–95. For 1902 the legation has 118 to 157%. 1914 is one day, 9 June (FRUS 1914,
    document 519): 1½ million gourdes at $312,500, which also shows that a premium of 380% means 4.8. 1915 ran from 430 to 870%; that September the American
    admiral used five (FRUS 1915, document 617). For 1918 the Mint has 300 to 400%, against General Catlin's five, so D.

  - 1903 came on 2026-12-28 from the daily _Le Nouvelliste_ (dLOC, public domain): 53 quotations, a premium of 158.6%; the same paper reprints a French review's average for 1901, 123¾% (R-136, §29). 1884–89 were filled on 2026-12-28 from Deléage and Marcelin (R-136, §28). The Mint's report of 1904 doesn't have Haiti's answers. Nothing for 1884–89 in
    the Mint's reports, _Foreign Relations_, the consuls' _Commercial Relations_ or the Statesman's Year-Book of those years; a law of October 1884 issued two million
    gourdes "to circulate on a par with the silver money" (FRUS 1885, document 340).
  - **Sources:** 1904–11 and 1913, Haiti's answers in the US Mint's annual reports, C. 1895 was first the Statesman's Year-Book of 1896 (p. 664), which doesn't
    name the year, D. 1912, the 4½ gourdes at which the money law of 1913 withdrew the notes, D. All read in archive.org's text, not on the page images.
  - **"400 per cent" means 5 gourdes, not 4.** The report on 1905 puts 1,312,344 gourdes burned at "about $223,000" (5.9) and 1,904,480 burned to August 1906 at
    $342,800 (5.6, above that year's highest premium, 522, read as a price), and the gourde in August 1906 at "about 19 cents" (5.3).
  - **Against it:** the Statesman's Year-Book of 1913 has "at present about 1s. 4d." (3 to the dollar), "average last five years 10d." (4.9).
  - **Five to the dollar** dates from the convention of 12 April 1919 (FRUS 1919, vol. II, document 314). Wikipedia says 1912. American officers had used
    five since 1915, by later testimony to the Senate. A Haitian economist gives 9.50 on 28 July 1915.
  - **Not read:** Frédéric Marcelin's _Le général Nord Alexis_ on Gallica, which refuses automated reading. He was finance minister, and could fill 1903.

- **Quotations** for six entries that had neither an article nor one: `X-BRU`, `X-BZH`, `X-IDV`, `X-ITF`, `X-VAT`, `X-XRP`. The last twelve
  (`X-BZC`, `X-COA`, `X-ETS`, `X-INJ`, `X-INQ`, `X-INS`, `X-ITC`, `X-JPS`, `X-MDT`, `X-TRR`, `X-XWA`, `X-YUL`) were given one the same day, and so were `X-MDK`, `X-MDR`
  and `X-SOH`, as the user then decided: about the money only (docs/sensitivities.md).
- **Ruanda-Urundi franc** (`X-XRU`): still no picture. The American Numismatic Society holds its notes of 1960–61 (1992.117.9592–9598) and 1 franc coins
  (1961.82.1, 1961.182.4), but has no photographs of them. Searched again the same day: Commons' only note
  is the one rejected earlier, its categories for Rwanda, Burundi and Ruanda-Urundi have no other, and a web search found only dealers and Numista.

## Colonial Africa's money on the map (2026-12-25, R-166)

Prepared on the branch `research/africa-money`, for the user to review. The entries are in `ALSO` (`scripts/data/map-regions.ts`), which only the map reads: no value, history or conversion changes.

**Rule used.** Solid where a law or a survey of the time makes the money that of the whole territory. Dotted where it was used somewhere within it, beside other money, or came with an occupying army. A year without a source is left blank, so some entries start with the year of a survey, not with the money.

**How it was read.** Through a page-fetching tool that returns short quotations, not on page images. None of these quotations is in `pnpm data:citations` yet. Those marked † are the tool's paraphrase, with no exact words.

**Sources**

- **Handbook:** US Department of Commerce, _Handbook of Foreign Currency and Exchange_ (1930), [FRASER](https://fraser.stlouisfed.org/docs/publications/bea/handbookForeignCurrencyExchange_1930.pdf). Printed pages. The edition of 1936 is there too, and was not read past Bulgaria.
- **Liganda:** the pages on each territory's units, which list ordinances with their dates (`liganda.ch/ligmohi/NA_ccyunit.html`, and so on), and its sketches (`NA_monhist.html`). Secondary; the ordinances themselves were not read.
- **BCEAO,** [_History of WAMU_, vol. 1](https://bceao.int/sites/default/files/inline-files/Vol.-I_History_of_WAMU.pdf), the central bank's own history.
- **Bian 2018,** [_Balance Sheet Analysis of BAO_](https://sites.krieger.jhu.edu/iae/files/2018/02/Bian-Balance-Sheet-Analysis-of-BAO.pdf), and the study of the [Bank of Madagascar](https://sites.krieger.jhu.edu/iae/files/2020/04/A-Balance-Sheet-Analysis-of-the-Banque-de-Madagascar-et-des-Comores-4-2-20.pdf) (2020), both Johns Hopkins.
- **Nyamunda and Mseba 2023,** "Money in South-Central Africa, 1890–1931", _African Studies Review_ 66(3) ([Cambridge](https://www.cambridge.org/core/journals/african-studies-review/article/money-in-southcentral-africa-18901931-africans-imperial-sterling-and-colonial-economybuilding/A7735C6D3FD600F47F82040E8C1D51EA)).
- **Foreign Office handbooks 125–127** (1920), in [one volume](https://archive.org/details/peace-handb-v20-spanish-italian). Each handbook has its own page numbers.

| Territory                                           | Money, years                                                                                                                        | Evidence                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Confidence                                                                                                                                                      |
| --------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Senegal                                             | `X-FRR` dotted 1826–1906, solid 1907–44                                                                                             | small coins "were declared legal tender" by a decree of 16 August 1826 (BCEAO, p. 137); a decree of 28 January 1907 "forbade the Treasury from receiving cowries" (p. 139)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | medium: solid from 1907 is an inference                                                                                                                         |
| French Sudan, Volta, Guinea, Dahomey, Côte d’Ivoire | `X-FRR` dotted 1898–1906 (French Sudan from 1905), solid 1907–44                                                                    | the poll tax "would be paid in French money" from 1898 (BCEAO, p. 139, no territory named). Around Bobo-Dioulasso: "In 1903 half the taxes were paid in colonial currency", about two thirds in 1904–06, and "In 1908, 98 percent" in five-franc coins ([Şaul 2004](https://mahirsaul.com/wp-content/uploads/2022/01/Money_in_Colonial_Transition_Cowries_and.pdf), pp. 75, 79; read through a summary, page numbers approximate). Around Ouahigouya, "exclusively in francs in practice" after about 1905 ([African Economic History 53.1, p. 89](https://aeh.uwpress.org/content/53/1/89)). All nine colonies "use the French franc of 100 centimes" (Handbook, p. 74). Against it: cowries stayed in markets "until the 1940s" (Şaul, p. 79) | high for the state's money in Volta; medium for the coast, where Côte d’Ivoire seems to have taken English coin for the tax (Mondes 2019/2, p. 203, not opened) |
| Mauritania, Niger                                   | `X-FRR` dotted 1905–29, solid 1930–44                                                                                               | "la pièce de guinée [...] était l'unité monétaire chez les Maures" early in the 20th century ([Monnaie de Paris](https://collectionspatrimoniales.monnaiedeparis.fr/fr/notice/afr-000021-1-2-echantillon-de-tissu-cb93d74b-13aa-4f20-a3c0-c323b9299dec)); the Handbook, p. 74                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | high for 1930; before it only that French rule brought it                                                                                                       |
| French Equatorial Africa                            | `X-FRR` dotted 1917–29, solid 1930–44                                                                                               | "The French franc circulated, together with distinct banknotes from 1917" ([Wikipedia](https://en.wikipedia.org/wiki/French_Equatorial_African_franc)); "employs as its monetary unit the French franc" (Handbook, p. 73)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | high for 1930, low before                                                                                                                                       |
| Madagascar                                          | `X-FRR` 1900–44                                                                                                                     | "The colonial administration introduced French accounting in 1900" (Liganda), from 26 June†                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | high                                                                                                                                                            |
| Comoros, Mayotte                                    | `X-FRR` 1926–44                                                                                                                     | used French coins under the Bank of Madagascar† (2020 study, p. 8)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | medium                                                                                                                                                          |
| German Togoland                                     | `X-DEG` dotted 1886–92, solid 1893–1914                                                                                             | "British and French coins were demonetized in 1893" (Liganda), but the bans "had little effect"                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | medium                                                                                                                                                          |
| Kamerun                                             | `X-DEG` dotted 1886–99, solid 1900–14                                                                                               | "demonetized French and British coins in 1900" (Liganda); a decree of 1886 brought the mark†                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | medium                                                                                                                                                          |
| Togoland and Kamerun, 1915–18                       | `X-FRR` in both and `X-XWP` in Togoland, dotted                                                                                     | French and British money came "without dedicated legislation", about 1915 (Liganda)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | medium                                                                                                                                                          |
| French Togo and Cameroon                            | `X-FRR`: Togo dotted 1919–22, solid 1923–44; Cameroon dotted 1919–20, solid 1921–44                                                 | a decree of 20 May 1921 "Made BAO notes legal tender in Cameroon and Togo" (Bian, p. 24)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | high                                                                                                                                                            |
| British Togoland, Cameroons                         | `X-XWP` 1919–55, 1919–61                                                                                                            | Liganda, as above; formalised in 1938†                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | medium                                                                                                                                                          |
| South West Africa                                   | `GBP` dotted 1893–1901 and 1906–14; `X-DEG` 1901–14; `X-DEP` and `X-ZAP` dotted 1915–18; `X-ZAP` 1919–61                            | British coins "had been declared legal tender in 1893"; South Africa's money the "sole legal tender" from 1 January 1919 (Liganda); "only the notes of the South African Union were officially in circulation" ([Nortje 2025](https://www.wcnumsoc.com/banknotes-of-south-west-africa/an-introduction-to-the-banknotes-of-south-west-africa))                                                                                                                                                                                                                                                                                                                                                                                                   | high                                                                                                                                                            |
| Bechuanaland                                        | `X-GBP-ZA` 1886–1909 (dotted to 1890: [corrected](#africas-money-in-the-19th-century-on-the-map-2026-12-26-r-166)), `X-ZAP` 1910–61 | "adopted the currency of the Cape Colony and later of South Africa" (Liganda); proclamation of 6 October 1885†                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | high                                                                                                                                                            |
| Basutoland                                          | `X-ZAP` 1911–61                                                                                                                     | "extended the South African monetary order to Basutoland" (Liganda); coinage proclamation of 1911†                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | medium                                                                                                                                                          |
| Swaziland                                           | `X-ZAP` 1912–61, `ZAR` 1961–74                                                                                                      | coinage order in force on 13 February 1912† (Liganda); the new decimal coinage on 14 February 1961 ([Hansard, 8 November 1960](https://api.parliament.uk/historic-hansard/written-answers/1960/nov/08/decimal-coinage-system)); "retained the South African Rand" in 1968 (Liganda)                                                                                                                                                                                                                                                                                                                                                                                                                                                             | high                                                                                                                                                            |
| Southern Rhodesia                                   | `GBP` dotted 1891–93, solid 1894–1939; `X-ZAP` dotted 1910–31                                                                       | Ordinance 3 of 1891 made the Cape's coinage the "standard coinage" in Mashonaland; no. 6 of 1894 extended it (Nyamunda and Mseba, p. 620); "the monetary unit is the British pound sterling" (Handbook, p. 27)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | high; the South African pound's last year is uncertain                                                                                                          |
| Northern Rhodesia                                   | `GBP` dotted 1894–1911, solid 1912–39; `X-ZAP` dotted 1912–31                                                                       | as above (p. 629 for Cape and British coins together†)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | medium                                                                                                                                                          |
| Nyasaland                                           | `GBP` dotted 1894–1912, solid 1913–39                                                                                               | "Throughout the Nyasaland Protectorate the monetary unit is the British pound sterling" (Handbook, p. 26); order of 1913† (Liganda)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | high from 1913                                                                                                                                                  |
| Ruanda-Urundi                                       | `X-BCF` 1921–60                                                                                                                     | "Money from Belgian Congo circulated" 1922–52 (Liganda); from 1916 to 1960 by [Wikipedia](https://en.wikipedia.org/wiki/Ruanda-Urundi_franc)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | medium                                                                                                                                                          |
| Spanish Guinea                                      | `ESP` 1920–68                                                                                                                       | "The currency is the Spanish decimal system of pesetas and centimos" (Foreign Office 125, p. 44)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | medium                                                                                                                                                          |
| Eritrea                                             | `ITL` 1922–41; `X-ATT` dotted 1898–1945; `X-EAS` dotted 1941–52; `EGP` dotted 1941–42, `INR` 1941                                   | "the monetary unit is the Italian lira" (Handbook, p. 99); the Maria Theresa dollar was "The coin in general use" (Foreign Office 126, p. 28); ordinance of 7 April 1941† (Liganda)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | high                                                                                                                                                            |
| Libya                                               | `ITL` dotted 1913–29, solid 1930–42                                                                                                 | "now used in the territory occupied by the Italians" (Foreign Office 127, p. 54); "employs as its monetary unit the lira" (Handbook, p. 100)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | high                                                                                                                                                            |
| Ethiopia                                            | `ITL` dotted 1936–41; `X-EAS` dotted 1941–45; `X-ATT` dotted 1894–1945                                                              | "Italian accounting was introduced everywhere" (Liganda); "began using the East African shilling" ([Wikipedia](https://en.wikipedia.org/wiki/East_African_shilling), after Schuler); the thaler, "The current coins of Ethiopia" (Handbook, p. 67)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | medium                                                                                                                                                          |
| British Somaliland                                  | `INR` 1930–40, `X-EAS` 1941–59                                                                                                      | "the monetary unit is the Indian rupee of 16 annas" (Handbook, p. 27); the shilling from 1941 by Wikipedia alone                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | medium, then low                                                                                                                                                |
| Somalia (formerly Italian)                          | `X-EAS` dotted 1942–49                                                                                                              | the somalo of 1950 replaced the shilling (lineage.ts); 1941 by Wikipedia alone                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | low                                                                                                                                                             |
| Zanzibar                                            | `X-EAS` 1936–63                                                                                                                     | "In 1936, Zanzibar joined the currency board" (Wikipedia, after Schuler)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | medium                                                                                                                                                          |
| Liberia                                             | `GBP` 1930–42, `USD` dotted 1935–42 ([corrected](#africas-money-in-the-19th-century-on-the-map-2026-12-26-r-166))                   | "chiefly British gold and silver" (Handbook, p. 109); the dollar "since 1935" (lineage.ts)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | high for 1930, medium after                                                                                                                                     |

**What the border file does to it**

- CShapes 430, French West Africa of 1895–1903, reaches over the Sahara to Morocco and Libya. It is not used, so Mali, Niger, Burkina Faso and Mauritania have no franc until 1904 or 1905.
- CShapes draws Mauritania to 27°40' N until 27 November 1912. France recognised Spain's "pleine liberté d'action" between 26° and 27°40' N by article 6 of the convention of 3 October 1904 ([ICJ, Western Sahara, 1975](https://jusmundi.com/en/document/decision/fr-sahara-occidental-avis-consultatif-thursday-16th-october-1975)), so the map has the later line from 1905 (`REDRAWN`).
- Kamerun of 1912–16 has the land that France ceded in 1911, so the mark shows, dotted, in the rows of Gabon, Congo and the Central African Republic for 1912–14.
- British money in Kamerun during the war is left out: no file has the British part before 1919.

**Where sources differ**

- **South Africa's money in Nyasaland.** Nyamunda and Mseba (p. 631) say that it was legal tender in Southern Rhodesia, "whereas in Northern Rhodesia and Nyasaland it was not". Liganda has an order of 28 June 1920 making it so in Nyasaland. It is not shown there.
- **The end of South Africa's money in Southern Rhodesia.** After 1931 by Nyamunda and Mseba (p. 632); replaced in 1940 by Liganda. The map stops at 1931.
- **The mark in South West Africa.** Wikipedia has the South African pound from 1918; Liganda and Nortje have 1 January 1919.

**Still blank, for lack of a dated source**

- French Equatorial Africa before 1917, West Africa outside Senegal before 1898, the Comoros before 1926, French Somaliland before 1909. The rupee and the thaler were used in French Somaliland, and "recently replaced" by 1930 (Handbook, p. 74), but nothing read says from when.
- Basutoland before 1911, Swaziland before 1912, South West Africa before 1893, Spanish Guinea before 1920, Liberia 1908–29, British Somaliland before 1930.
- Not researched: the Gold Coast 1901–11, the Gambia 1890–1911, Kenya and Uganda before 1906 (the Indian rupee, by the note on `X-KER`), the Seychelles, Saint Helena, Sudan in the 1880s, Spanish Morocco (the Handbook, p. 115, has the hassani peseta there).
- The Foreign Office's other handbooks of 1920 (French Equatorial Africa, Togoland, Cameroon, South-West Africa: HathiTrust) should date several of these. They were not opened.

**Money the catalogue lacks** (proposals only): Madagascar's ariary and cut silver, to 1900; the money of cloth, beads, salt and metal used in much of the continent; the French Equatorial African, Cameroon and Togo francs before 1945 and the Malagasy franc of 1925–45 (all at par with France's, so shown as `X-FRR`).

**Not opened, or no text:** Schuler's _Tables of Modern Monetary History_ (robots.txt unreachable), BIS Papers 17 (only the abstract came), Collings 1978 (paywall), Puddu's paper on Eritrea (needs JavaScript).

## Africa's money in the 19th century, on the map (2026-12-26, R-166)

For the user to review once it is live. The entries are in `ALSO` (`scripts/data/map-regions.ts`), by the same rule as the section before this one; no value, history or conversion changes. Nearly all are dotted. Of 58 African places, blank before and after: 1800, 45 and 41; 1820, 42 and 33; 1840, 37 and 28; 1860 and 1870, 35 and 20; 1880, 34 and 17; 1890, 26 and 7; 1900, 18 and 1; 1914, 5 and 0. A place counts as filled if money was used in some part of it.

**Kept to where the evidence is.** Seven areas are parts of today's countries, not the whole: the coast of Kenya and of Tanzania (thaler, rupee), Kanem and Lake Chad (thaler), the Niger valley and Kong (cowries), Kayes and Guinea's Southern Rivers (franc). They are put together from today's regions (`COMPOSED`), so their edges are the app's own.

**How it was read.** Chalmers and Schuler: in the text (OCR, or converted) of copies in the project's cache, not on page images. Schuler's draft of 2005 often cites others, whom he names and who were not opened; he marks some dates as guesses. The rest: through a page-fetching tool that returns short extracts, so their quotations are as that tool gave them. None is in `pnpm data:citations` yet.

**Sources**

- **Chalmers 1893,** [_A History of Currency in the British Colonies_](https://archive.org/details/historyofcurrenc00chaluoft), pp. 208–240, 363–370. The primary source for British territories: an official of the Treasury, quoting the orders.
- **Schuler 2005,** _Tables of Modern Monetary History: Africa_, third version (`schuler-africa-2005`), “still … a work in progress”.
- **Eagleton 2021,** on the rupee at Zanzibar ([accepted text](https://research-repository.st-andrews.ac.uk/bitstream/10023/28720/1/Eagleton_2021_Rupee_Monetary_AAM.pdf)); **Pallaver 2023,** _African Studies Review_ 66(3) ([Cambridge](https://www.cambridge.org/core/product/C33821B407ED4022D34056FEF268434C/core-reader)); **Pallaver,** “Paying in Rupees, Paying in Cents” ([Bologna](https://cris.unibo.it/retrieve/e1dcb330-a7a3-7715-e053-1705fe0a6cc9/Paying_in_Rupees%2cPaying_in_Cents.pdf)).
- **African Economic History 53.1** (2025): the [introduction](https://aeh.uwpress.org/content/53/1/1), the [article on the upper Senegal](https://muse.jhu.edu/article/962966) (pp. 65–77) and the [view from East Africa](https://aeh.uwpress.org/content/53/1/166).
- **Travellers:** El-Tounsy, [_Voyage au Darfour_](https://www.gutenberg.org/ebooks/79165), ch. IX; Burckhardt, [_Travels in Nubia_](https://www.gutenberg.org/ebooks/71129); Barth, [_Travels_, vol. 2](https://www.gutenberg.org/ebooks/76317); Binger, [_Du Niger au golfe de Guinée_, vol. 1](https://www.gutenberg.org/ebooks/74720); Carbou 1912, [_La région du Tchad et du Ouadaï_, vol. 1](https://gutenberg.org/ebooks/78226).
- **Others:** Gardner, [“The rise and fall of sterling in Liberia”](https://researchonline.lse.ac.uk/id/eprint/88849/1/Gardner_The%20Rise%20and%20Fall%20of%20Sterling_Accepted.pdf), and [“The curious incident of the franc in the Gambia”](https://www.cambridge.org/core/journals/financial-history-review/article/curious-incident-of-the-franc-in-the-gambia-exchange-rate-instability-and-imperial-monetary-systems-in-the-1920s/E248A06E3E3BBF5869F6927B8A5607D8) (abstract only); Rouget 1913, [_L'Afrique équatoriale illustrée_](https://archive.org/details/lafriqueequatori00roug); [Abakar Kassambara 2010](https://publication-theses.unistra.fr/public/theses_doctorat/2010/ABAKAR_KASSAMBARA_Abdoulaye_2010.pdf) and [Maloka 1995](https://open.uct.ac.za/bitstreams/12a3a93e-45bd-4143-9840-ac3868105b48/download), theses; Bonner, _Kings, Commoners and Concessionaires_; [Banque centrale des Comores](https://banque-comores.km/uploads/Histoire%20de%20la%20Monnaie%20du%20Sultanat%20BCC.pdf); [King's College London](https://kingscollections.org/exhibitions/specialcollections/voyage-to-madagascar-thomas-locke-lewis-and-the-anglo-merina-treaty-of-1817/economicissues/coins-and-payment) on Lewis in Madagascar.

| Place                                            | Money, years                                                                                                                           | Evidence                                                                                                                                                                                                                            | Confidence                                                                 |
| ------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| Sierra Leone                                     | `X-XSD` 1800–26, `MXP` 1825–79, `X-FRR` 1843–93, dotted                                                                                | the Spanish dollar "the principal coin in circulation" (Chalmers, p. 208); orders of 1825 and 1843; in 1880 the dollar was demonetised and five-franc pieces left beside British silver (pp. 210–211)                               | high; 1800–21 from Schuler                                                 |
| Gambia                                           | `X-XSD` 1807–26, `MXP` 1825–79, `X-FRR` 1838–1921, `GBP` 1843–1911, dotted                                                             | "had the same currency history" as Sierra Leone from 1807; the five-franc piece "85 per cent, of the total circulation" in 1880 and about 80 by 1892 (Chalmers, pp. 219–220); legal tender from 1843, demonetised in 1922 (Gardner) | high                                                                       |
| Gold Coast, Lagos                                | `GBP` dotted 1875–88, solid 1889–97, dotted 1898–1911; Lagos 1886–1905 dotted; `MXP` 1875–79                                           | proclamation of 5 August 1875; gold dust demonetised by ordinance 9 of 1889; coin "practically confined to sterling" (Chalmers, pp. 212–217)                                                                                        | high to 1897; from 1898 the north and Asante are inferred                  |
| Asante                                           | `X-GHA` 1817–85, solid                                                                                                                 | the state "definitely prescribed one currency—gold dust—and proscribed all others" (AEH, introduction)                                                                                                                              | high for the core, not each province                                       |
| Saint Helena                                     | `GBP` dotted 1800–79, solid 1880–1916; `X-XSD` 1819–26                                                                                 | accounts "were expressed in sterling"; only British coins legal tender from 17 June 1880 (Chalmers, pp. 221–227)                                                                                                                    | high from 1843; before that sterling was mostly for reckoning              |
| Sokoto                                           | `X-NGC` 1805–85, `X-ATT` 1851–85, dotted                                                                                               | land tax "usually paid in money, that is, cowries" (AEH, introduction); at Kano 2,500 to "the Spanish or Austrian dollar" (Barth)                                                                                                   | high for cowries; which cowrie of the catalogue is a choice                |
| Bornu, Chad                                      | `X-NGC` 1849–85 and `X-ATT` 1851–85 in Bornu; `X-ATT` 1851–1912 and `X-FRR` 1913–16 in Chad, dotted                                    | cowries lately introduced, strips of cotton, dollars (Barth, Kúkawa); a tax of "un Thaler par cheval" in 1904 (Abakar Kassambara, p. 168); "de 6 à 12 gabag pour un thaler" (Carbou, note 80)                                       | medium: Chad between 1851 and 1904 is interpolated                         |
| Burkina Faso, Côte d'Ivoire                      | `X-MLC` 1853–1900 and 1888–1900, dotted                                                                                                | 5,000 cowries to 5 fr. 50 near Dori in Barth's time; prices in cowries among the Mossi and at Kong in 1888 (Binger)                                                                                                                 | high                                                                       |
| French Sudan, Guinea, Côte d'Ivoire              | `X-FRR` from 1888, 1882, 1890, dotted                                                                                                  | the change from cloth to coin at Kayes (AEH, pp. 70–71); Guinea and Côte d'Ivoire: Schuler                                                                                                                                          | high, low, medium                                                          |
| Gabon, Congo, Ubangi-Shari                       | `X-FRR` 1878, 1889, 1900–16, dotted                                                                                                    | decree of 1 June 1878 (Schuler, from Mazard); a poll tax of 3 francs in 1900 (Abakar Kassambara, p. 163); "La monnaie légale est la monnaie nationale" (Rouget, p. 33)                                                              | medium; how far it circulated is not known, and goods were the usual means |
| Darfur, the Funj                                 | `X-XSD` 1803–11 and 1814–21, dotted                                                                                                    | "Quatre toukkiyéh de chykéh valent un talari d'Espagne" (El-Tounsy); at Shendi "Austrian dollars are not taken at all" (Burckhardt)                                                                                                 | high for the towns; millet and cloth were the common money                 |
| Ethiopia, Eritrea                                | `X-ATT` 1800–93 and 1800–97, dotted                                                                                                    | "the most widely used coin" (Schuler, from Gill 1991)                                                                                                                                                                               | medium: the first years are approximate                                    |
| Djibouti, Italian Somaliland, British Somaliland | `X-ATT` and `INR` 1885–1920, 1890–1910; `INR` 1887–1929; `X-FRR` 1885–1908, dotted                                                     | order of 21 November 1885 on the three coins at Obock (Schuler, from Mazard)                                                                                                                                                        | medium                                                                     |
| Zanzibar and its coast                           | `X-ATT` 1845–85, `INR` dotted 1863–89, solid 1890–1907                                                                                 | decree of 6 July 1863; "there is no other coin but Rupees" in 1878 (Eagleton, pp. 17, 26)                                                                                                                                           | high                                                                       |
| Kenya, Uganda, German East Africa                | `X-ATT` 1845–85 and `INR` 1884–97 dotted, 1898–1905 solid in Kenya; `INR` 1895–1905 in Uganda, 1886–1903 in German East Africa, dotted | legal tender in 1898 (Eagleton, p. 1); in Uganda cowries were "the chief currency" (Pallaver, p. 298)                                                                                                                               | high for the coast; inland the coin came with the railway                  |
| Madagascar                                       | `X-XSD` 1817–26, `MXP` 1850–85, `X-FRR` 1850–99, dotted                                                                                | dollars cut up and weighed (Lewis); royal decrees of 1872 and 1881; the five-franc piece led "from midcentury" (Schuler, from Campbell 2005)                                                                                        | medium; Campbell not opened                                                |
| Mayotte, Comoros                                 | `X-FRR` 1846 and 1890–1925, dotted                                                                                                     | five-franc pieces "circulated at their full value" (Eagleton, p. 13); the Sultan's coins of 1890 (Banque centrale)                                                                                                                  | medium; Schuler has French money in general use only from about 1908       |
| Seychelles                                       | `X-MUD` dotted 1820–76, `MUR` 1877–1913                                                                                                | a dependency of Mauritius with its currency (Schuler; Chalmers, pp. 368, 370)                                                                                                                                                       | medium; the Indian rupee was the usual coin                                |
| Algeria, Tripoli                                 | `X-FRR` 1831–47 where France ruled; `X-OTK` 1835–43 and `X-OTL` 1844–85 dotted                                                         | order of 7 September 1831; "used Ottoman currency" (Schuler, from Ernest-Picard and Pamuk)                                                                                                                                          | medium                                                                     |
| Equatorial Guinea                                | `X-ESR` 1858–64, `X-ESE` 1865–68, `ESP` 1870–1919, dotted                                                                              | Spanish rule in Fernando Po "brought Spanish currency" (Schuler)                                                                                                                                                                    | low: inferred there from Spain's laws; British money is likely too         |
| Basutoland, Swaziland, South West Africa         | `X-GBP-ZA` dotted 1871–92, solid 1893–1909; dotted 1888–1909; dotted 1884–1900                                                         | "sterling coins monopolise the circulation" (Chalmers, p. 239); concessions paid in pounds (Bonner, p. 186); Schuler                                                                                                                | high for 1893; medium; medium                                              |
| Natal                                            | `X-GBP-ZA` 1846–85, solid                                                                                                              | "the exclusive medium of exchange" (Chalmers, p. 228)                                                                                                                                                                               | high                                                                       |
| Liberia                                          | `GBP` dotted 1880–1911, solid 1912–42                                                                                                  | "the medium of payment was principally British coin" (Gardner, p. 18)                                                                                                                                                               | high                                                                       |

**Corrections to the round before**

- **Bechuanaland.** The proclamation of 6 October 1885 was for British Bechuanaland, the colony south of the Molopo, now in South Africa. The Protectorate, now Botswana, had the Cape's coinage by a proclamation of 10 June 1891 (Chalmers, pp. 239–240). So Botswana is dotted to 1890, and the colony (CShapes 5612) is added.
- **Liberia.** The law of 1935 on the dollar took effect in 1943 (Gardner, p. 29). So sterling goes on to 1942, and the dollar is dotted 1935–42.

**Where sources differ**

- **Uganda's rupee:** official in 1895 (Pallaver 2023, p. 641), in 1898 (p. 642), or in 1906 (Schuler). Dotted 1895–1905.
- **Basutoland and Swaziland:** Schuler applies the proclamation of 10 June 1891 to both. Chalmers prints its limits, the land north of British Bechuanaland, and says that Basutoland had no legal currency.
- **Liberia, 1913–35:** the West African pound (Schuler, inferred), or British gold and silver (Gardner; the US handbook of 1930). The second is shown.
- **Austrian or Spanish dollars:** refused and preferred by turns. Shendi refused the Austrian in 1814; in Bornu in 1851 it was "better liked" (Barth). So the thaler is not carried over Sudan.

**Still blank, for lack of a dated source or of a currency in the catalogue**

- 1870: Botswana, Burundi, the Central African Republic, the Comoros, both Congos, Djibouti, Eswatini, Gabon, Lesotho, Malawi, Mauritania, Namibia, Rwanda, Somalia, South Sudan, Uganda, Western Sahara, Zambia, Zimbabwe. Burton has prices in "dollars" at Zayla and Harar in 1854–55, but not whose. 1890: the Central African Republic, Malawi, Mauritania, South Sudan, Uganda, Zambia, Zimbabwe. 1900: Mauritania.
- Tunisia before 1847, Algeria before 1831, Libya before 1835, Réunion 1811–38: their own money, not in the catalogue. Wadai: nothing read on its money before 1912.

**Existing areas that look too wide or misplaced** (reported, not changed)

- **`X-MLC`** is drawn for 1612–1885 in the last borders of the Mali Empire (1611), on the upper Niger, so Guinea shows it and Timbuktu doesn't. The Massina Empire (1820–61) and today's Mali would fit the Niger Bend better.
- **`X-NGC`** is solid over all of the Gold Coast, Dahomey, Togoland and Nigeria's north in 1886–1900, by default, beside sterling, the mark and gold dust. Hatching is closer to Chalmers.
- **`X-AOM` and `X-MZR`** are solid over all of Angola and Mozambique from 1886, though Portugal held little of the interior. **`X-TZR`** likewise over Ruanda and Urundi from 1891, where a German official came only in 1906 (Schuler).

**Money the catalogue lacks** (proposals only; values as the source has them)

- **Uganda's cowrie and guinée cloth:** added the same day, as `X-UGC` and `X-SNG`; see the next section.
- **Bornu's strips of cotton (gábagá),** to about 1912: 8 cowries, and 4 to the rotl of account; 45 to 100 rotls to the dollar in 1851 (Barth).
- **Madagascar's cut silver and ariary,** to 1900: the ariary at 5 francs; an ox at 2 piastres in 1872 (Schuler).
- **The Algiers budju,** to 1830: 24 muzuna, about 11 g of silver, about 8 g from 1821 (Schuler, with question marks). **The Tunisian piastre before 1847** and **the Tripoli piastre to 1835:** no value read.
- **The Mahdist state's dollar,** Sudan 1885–98 (only an article's notes read). **The Sierra Leone dollar** of 1791–1808: 100 cents, about 8 per cent below Spain's (Chalmers, p. 208).
- **Darfur's cloth (toukkiyéh),** four to the Spanish dollar, and tin rings; **Harar's mahallak;** the **beads and merikani cloth** of the East African interior; **iron bars** in Senegambia and Sierra Leone to about 1800; **sōmpe** ("Kissi pennies") in Guinea and Liberia. No values but the first.
- **Katanga's copper crosses:** not researched.

**Not opened, or no text:** Hogendorn and Johnson 1986, Campbell 2005, Pankhurst 1968, Tschoegl 2001, Kuroda, Gill 1991 and Mazard 1953 (known through others); Nachtigal; Sanchez on Madagascar (refused by the archive's bot check); two papers of the IRD (its site was down).

## Silver and barley as money before coins (2026-12-26, R-166)

The user, 2026-12-26: "For ancient history, you can add barley, silver, rice etc. directly where they were the only currency". On the map only: `ALSO` in `map-regions.ts`, in the borders of the time. Read as abstracts or extracts, not on the page.

- **Sumer and Akkad, silver (the shekel) and barley:** the first silver "used as payment, in conjunction with other commodities (mainly copper, but also barley)" is at Fara, about 2600 BCE; in Early Dynastic IIIb and Old Akkadian texts it "may be used interchangeably with barley as basic money" (Monaco and Pomponio 2009, [abstract](https://ideas.repec.org/a/mul/jrkmxm/doi10.1410-29344y2009i1p19-50.html)). Barley before that: "seems to have been the common standard" ([encyclopedia.com](https://encyclopedia.com/history/news-wires-white-papers-and-books/money-prices-and-banking)). Later Sumer: 300 sila of barley to a shekel under Ur III (Cripps, CDLP 7 and 8). Until then Babylonia's borders of 1800 BCE had stood in for both.
- **Barley from 3300 BCE (the user, 2026-12-27):** the borders of the Sumerian cities go back to 3400 BCE, and barley has values in the app from 3300 BCE. Dotted until 2700 BCE: what there is for those years are accounts of barley from Late Uruk, 3300–3100 BCE ([British Museum tablet, World History Encyclopedia](https://www.worldhistory.org/image/4851/mesopotamian-record-of-barley/)), and that grain “seems to have been the common standard” originally (encyclopedia.com, above), not where or how widely it was paid with.
- **Philistia, Israel, Judah and Phoenicia, silver by weight:** "the most important measure of value and means of payment in the southern Levant", about 1700/1650 to 600 BCE (Eshel and others 2024, [abstract](https://link.springer.com/article/10.1007/s10814-024-09200-x)). Phoenicia is dotted, as only its south is meant. After about 600 silver "practically ended for a century" there.
- **The Hittites, silver by weight:** metal was "the most important mediums of exchange" in Hittite Anatolia (Dönmez, abstract), and the laws of about 1650–1500 BCE set prices in shekels of silver. Dotted.
- **The Neo-Assyrian Empire, silver from 717 BCE:** until Carchemish fell that year, copper was "the most frequently attested currency" ([Radner](https://epub.ub.uni-muenchen.de/26267/1/Karen_Radner_A_Neo-Assyrian_Slave_Sale_Contract%20.pdf)). Dotted. Copper by weight isn't in the catalogue, so the years before stay blank.
- **Left blank, without a source yet:** Middle Assyria, Mitanni, Elam, the Sealand, Urartu, the Neo-Hittite states, the Indus, Minoan and Mycenaean Greece, Shang and Zhou China.
- **Rice and silk:** added the same day; see the next section.

## Rice and silk (2026-12-26, R-166)

Two new currencies, asked for by the user: `X-XRI`, a hectolitre of rice, and `X-XSK`, a bolt of plain silk (221–1149). The points are in `rice-silk.ts`. Read through a page-fetching tool that returns extracts, not on the page images.

**Rice in value:** the World Bank's Thai rice, 5% broken, from 1960, by the tonne; 83 kg a hectolitre from the koku (180.39 litres, about 150 kg of brown rice: Wikipedia, "Koku"). B, as white rice weighs a little differently. No value before 1960: the catalogue's rice at Suzhou, Hanyang, Osaka and Edo serves "In rice" for one currency each.

**Silk in coins** (Tang, coins a bolt of 4 zhang, about 12 m by 54–56 cm; all D). Years between have no value, as it rose twentyfold and fell again.

| Year    | Coins                              | Source                                   |
| ------- | ---------------------------------- | ---------------------------------------- |
| 725     | 210, official                      | Du You, in Tan 2017, note 167, pp. 94–95 |
| 728     | 550, differs by region             | Tang huiyao, the same                    |
| 731–732 | 300, degummed, Turfan              | Hansen and Wang 2013, p. 160             |
| 744     | 200                                | New History of the Tang, in Tan          |
| 745     | 460, a salary reckoned in the west | Dunhuang manuscript, in Tan              |
| 773     | 4,000                              | New History of the Tang, in Tan          |
| 780     | 3,300 (3,000–4,000)                | Lu Zhi and Han Yu, in Tan                |
| 794     | 1,600 (1,500–1,600)                | Lu Zhi, in Tan                           |
| 820     | 800 at market, 1,250 official      | Li Ao, in Tan                            |
| 822     | 800                                | Han Yu, in Tan                           |
| 838     | 667                                | Ennin, in Tan                            |

- **Left out, 743:** 480 for the best juan at Turfan and, as the tool gave it, 170 for degummed silk (Sheng 2013, p. 194), which is likely a misreading of 470.
- **Map, where they were the money** (`ALSO`): grain and silk in Wei from 221, when the five-zhu coins were abolished, until Emperor Ming restored them ([Book of Jin, chapter 26](https://ctext.org/wiki.pl?chapter=410471&if=gb)): to 226, as he reigned from that year. Silk in Northern Wei to 494: "coinage was completely withdrawn from circulation" for long, and minted again in 495 (_Yangdi and His Empire_, p. 173); its taxes were in grain and silk. Cash is no longer shown for these, but now is for the southern dynasties of 420–589, which cast coins from the four-zhu of 430 on ("In the South, the monetary situation was much better", the same page 173). Rice and silk in Japan in 1001–1149: "Foremost were silk and rice", and land was priced in them until the middle of the twelfth century ([course reader](https://www1.udel.edu/History-old/figal/Hist138/Text/er/rjh4.pdf)). Rice in Goryeo in 942–995, while coins were banned (Wikipedia, "Goryeo coinage").
- **Dotted:** silk under the Tang, whose finances "recognised grain, coins and textiles as money" (Hansen and Wang, p. 155), beside cash; rice in Japan before 708, with arrowheads and gold dust (Wikipedia, "Japanese currency").
- **In Japan a roll of silk was about a koku of rice** (SamuraiWiki, "Currency"): not used as a rate, as rice there has no price in metal.
- **Still blank:** Japan's own coins of 708–1000, which the catalogue lacks; hemp cloth, money in Goryeo and Japan; the northern states of 304–439.

## Older states that used another's money (2026-12-27, R-166)

The user asked for more of the grey states before 1886 to be filled in. These used money that the catalogue has already (`ALSO` in `map-regions.ts`). The pages were read through a page-fetching tool, or as search extracts, so the quotations are as those gave them. Wikipedia is cited where its own sources (Hartill, Peng Xinwei, Toda) weren't opened.

- **Kārṣāpaṇa:** by the states of the time, no longer over today's India, Pakistan, Nepal and Bangladesh. Bopearachchi has the first coins minted around the 6th century BC by the Mahajanapadas (Wikipedia, "Punch-marked coins"); Cribb would have them from the mid-4th, so these are dotted. The Reserve Bank of India's museum lists Aśmaka among the janapadas with marks of their own. Under the Mauryas they "continued to be issued in large quantities". Later they circulated in the north to about 1 AD, and longer in the south: dotted for the Shungas, Kanvas and Satavahanas, to the last year that the catalogue has. Gandhāra and Kamboja are left out: the north-west had bent bars of another standard.
- **Greek coins** (Athens, Aegina, Corinth, Solon's ox): over the Greek cities of the time, dotted, not today's Greece. Cliopatria has Athens inside the Peloponnesian League for some years, which it never joined, so that isn't followed. Under the Antigonids (291–226 BCE), over their Macedon, which held Athens and Corinth. In 337–324 and 315–302 BCE, and from 145 BCE, they lie in Alexander's empire, his heirs' or Rome's, whose dots would reach far beyond them: there today's Greece stands in, as before.
- **Dirham:** the Samanids, Buyids and Ghaznavids struck it on the Abbasid pattern with their own names added; in Persia it grew scarce about the start of the 11th century, then vanished (Michael L. Bates, "Dirham", _Encyclopaedia Iranica_). The Buyids to 1000, then; the Ghaznavids dotted to 1027, the date of a dirham of Balkh (AH 418, Khalili Collections 10700).
- **Dirham in the north:** "The Rus' accepted only dirhams in return for their merchandise", and the coins were used in the exchange of domestic goods; imports began about 900 (Kovalev 2002, [Histoire & mesure XVII-3/4](https://core.ac.uk/download/224246464.pdf), pp. 1–2 of the file). Volga Bulgaria: a "means of payment" in trade at home too, with coins of its own from 902 to the 990s (Valeev and Zeleneev 2021, [abstract](https://doaj.org/article/6aa76d4956e94587b0504398a7142648)).
- **Dinar:** the Buyids' of Rayy, AH 398 (British Museum); Mahmud of Ghazna's of Nishapur (998–1030, [ETF III](https://revistas.uned.es/index.php/ETFIII/article/download/24006/21337/60933)). "There are virtually no Saljuq dirhams" (Bates), and gold was the coin: Tughril's of Nishapur, AH 444, and the pale, debased dinars of Sanjar (1118–1157; Metropolitan Museum, 457583), dotted.
- **Cash, the Three Kingdoms:** Shu's coins of 100, over its whole time ([Calgary Coin](https://calgarycoin.com/reference/china/china3.htm)). Wu's of 500 and 1,000 from 236 and 238, stopped in 246 (_Records of the Three Kingdoms_, as quoted in 中国钱币大辞典): dotted, as what else passed isn't said.
- **Cash, 907–979:** bronze "would continue to remain the dominant currency of the countryside", with iron and lead in the towns of the south (Wikipedia, "Qianqian"). The kingdoms that cast coins are Seshat's list ([polity 546](https://seshat-db.com/core/polity/546)), with the Five Dynasties and Former Shu from the lists of their coins. Southern Wu, Jingnan and Northern Han stay blank.
- **Cash, the north:** in the Liao, barter and cloth prevailed until Shengzong's reign (from 983), and by the 12th century Song coins outnumbered its own (Wikipedia, "Liao dynasty coinage"): dotted from 983. Western Xia cast coins from 1053, but "barter remained widely used": dotted. In the Jin, Liao and Song coins, then its own from 1158, were the main medium of exchange beside paper and silver (Wikipedia, "Jin dynasty coinage"): solid.
- **Cash, Đại Việt:** barter was still the rule under the Đinh and Early Lê. Under the Lý Chinese coins came in such numbers that minting stopped for decades; paper money and a ban on coins in 1396 failed; the Dutch sold Chinese-made cash there in 1633–37 (Wikipedia, "Vietnamese cash", from Toda and Barker). Dotted for 1010–1637, beside its own coins, which the catalogue lacks.
- **Cash, Majapahit:** "Around 1300", under its first king, Java's own coins were replaced by imported Chinese cash (Wikipedia, "Economic history of Indonesia"). Dotted, as the evidence is Java's and the empire was wider.
- **Left blank for want of evidence:** Khazaria (hoards of 802 and 805, but nothing read says that dirhams were its money), Anurādhapura, Kalinga, the states of the far south of India, the Northern dynasties of 304–439. **Would need new currencies:** the Timurid tanga, the Ethiopian salt bar, the Hafsid and Marinid dinars, the pennies of Hungary, Norway and the Empire.

## Uganda's cowries and guinée cloth (2026-12-26, R-166)

Two new currencies, approved by the user: `X-UGC`, the cowrie in Uganda (1800–1905, against the Indian rupee), and `X-SNG`, the piece of guinée cloth on the Senegal (1800–1907, against the French franc). The points are in `africa-money.ts`. Years without a rate have no value: nothing is joined between them (`reach: 0`).

**How it was read.** Mage: in the text of Project Gutenberg's edition, and checked by `pnpm data:citations`. The others: through a page-fetching tool that returns short extracts, so their quotations and tables are as that tool gave them, not checked on the page images. They are cited with `read`, which the citation check doesn't open.

### Cowries (`X-UGC`)

| Years   | Cowries to the rupee | Source                                                                                                      | Tier |
| ------- | -------------------- | ----------------------------------------------------------------------------------------------------------- | ---- |
| 1893    | 300                  | Pallaver 2015, table 1, p. 486 (from FO 107/18)                                                             | C    |
| 1894–95 | 200                  | the same                                                                                                    | C    |
| 1896–97 | 800                  | the same, p. 481: "the exchange value was eight hundred cowries to the rupee", dated only as "at this time" | D    |
| 1900    | 800                  | table 1 (FO 2/297), and the hut tax's rate, p. 483. "1£=12,000 cowries" there agrees, at 15 rupees          | C    |
| 1901    | 950                  | table 1                                                                                                     | C    |
| 1902    | 1,000                | table 1 (FO 2/956)                                                                                          | C    |
| 1904    | 1,000                | the same                                                                                                    | C    |
| 1905    | 1,000                | p. 497: "One rupee corresponded to ten kiasa (1,000 cowries)"; Guyer and Pallaver 2018, p. 12               | C    |

- **Source:** Pallaver, K. (2015), ["The African Native Has No Pocket"](https://www.academia.edu/30747439/_The_African_Native_Has_No_Pocket_Monetary_Practices_and_Currency_Transitions_in_Early_Colonial_Uganda), _International Journal of African Historical Studies_ 48 (3).
- **Start:** "Cowries reached Buganda during the reign of Semakookiro (ca. 1800–1812)" and were popular by the mid-19th century (p. 476). So 1800 is the earliest year it could be.
- **End:** refused for taxes from 1 April 1901, import barred after 8 July 1901 (p. 483); in 1902 Buganda's council said that they were no longer of value, but "people everywhere continued to use cowries in their daily transactions" (p. 485). The cents of 1905 were made to replace them. They were "still circulating well into the 1910s" (p. 498). 1905 is the last rate used, not the end of their use. The user kept 1905 (2026-12-26). The 1910s rest on Pallaver alone: that sentence, which has no footnote, and the letter of 21 July 1910 from the district commissioner of Bunyoro (UNA A 46/331, her note 187), by which traders refused the shells. Her chapter of 2025, "Of Paper and Metals", says only that they "were only slowly replaced by coins". No source of the time after 1910 was found.
- **Left out, 1910:** 300 to the rupee in Bunyoro (table 1; p. 498). The text says that the shell's value had "dropped" to this, and that traders refused it, but 300 to the rupee is a rise from 1,000. One of the two is wrong, or the text means something else.
- **Prices, not rates:** under Mutesa a goat was 500 shells and a cow 2,000 (p. 477). No rate to the dollar or to ivory in coin was found for the years before 1893.
- **Kiasa:** a string of a hundred shells (Guyer and Pallaver, p. 8), readable as an amount.
- **Map:** Buganda by today's Central Region (Natural Earth), dotted. Not the rest of Uganda: outside Buganda the text names only Bunyoro in 1910, and tribute in shells from Koki and Kiziba.
- **Checks:** Uganda's first stamps, of 1895, were valued at 200 cowries to the rupee (Wikipedia, "Uganda Cowries"; not used).

### Guinée cloth (`X-SNG`)

The unit is the piece, about 15 metres of blue cotton. Treaties, tolls, tribute and trade counted in pieces: "La pièce de guinée et la barrique de mil constituent les unités de valeur" in the Walo's wholesale trade (Pasquier, p. 288). The metre was only the army's measure in the 1880s.

| Years   | Francs a piece               | Source                                                                                                                                         | Tier |
| ------- | ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ---- |
| 1842    | 15                           | Pasquier 1987, p. 930, note 188: "de 15 F. à 12 F. 12" from 1842 to 1849                                                                       | D    |
| 1843–47 | 17.9, 15.3, 15.2, 15.4, 14.1 | the same, table X, p. 191: 106,000 pieces for 1.9 million francs, 157,000 for 2.4, 269,000 for 4.1, 234,000 for 3.6, 185,000 for 2.6 (derived) | D    |
| 1848    | 13                           | the same, p. 2034, note 81, the customs' valuation. Table X comes to 13.3 (derived)                                                            | D    |
| 1849    | 12.12 (11.8–13.5)            | p. 930; 13.50 on credit, p. 916, note 163; table X comes to 11.8 (derived)                                                                     | D    |
| 1851–52 | 13.95                        | p. 268 and note 36: 52,463 pieces sent to Bakel for 732,109 francs (derived)                                                                   | D    |
| 1855    | 9 (9–15)                     | p. 2034, note 81, the customs' valuation, which Pasquier thinks too low: "devrait se situer entre 14 et 15 F"                                  | E    |
| 1863    | 17.75                        | Mage 1868, the account of his purchases: 60 pieces for 1,065 francs (derived)                                                                  | D    |
| 1864    | 22.50                        | Mage, at Madiga: 40 pieces, "plus de 900 francs" (derived, a minimum)                                                                          | D    |
| 1881    | 10 (10–20.62)                | Masaki 2025, p. 66: about 10 at Saint-Louis, 19.52–20.62 at Médine                                                                             | D    |
| 1884    | 12                           | p. 67: "was set at 0.80 francs per meter", at 15 metres (derived)                                                                              | D    |
| 1887–88 | 9.90 (9.90–19.50)            | p. 68: 0.66 a metre from Bakel to Diamou, 1.30 at Bamako (derived)                                                                             | D    |
| 1893    | 7.50 (7.00–7.50)             | table 3, p. 77: taken for taxes at Matam, and at Podor at 7.00; European makes                                                                 | D    |
| 1895    | 7.50                         | the same, both districts                                                                                                                       | D    |

- **Sources:** Pasquier, R. (1987), _Le Sénégal au milieu du XIXe siècle_, thesis, parts [1](https://www.sfhom.com/sfhom/theserogerpasquierlesenegal1.pdf), [2](https://www.sfhom.com/sfhom/theserogerpasquierlesenegal2.pdf) and [5](https://www.sfhom.com/sfhom/theserogerpasquierlesenegal5.pdf); Mage, E. (1868), [_Voyage dans le Soudan occidental_](https://www.gutenberg.org/ebooks/76506); Masaki, T. (2025), [_African Economic History_ 53 (1)](https://aeh.uwpress.org/content/wpaeh/53/1/60.full.pdf).
- **Mage's misprint.** He prints 27 fr. 75 a piece and 1,065 francs for the 60. At 27.75 they would be 1,665. The account's total, 3,647.90, adds up only with 1,065, so the price was 17.75.
- **One series, several places.** Saint-Louis where there is a choice. The cloth was dearer up the river, by half to double.
- **Left out, 1850:** 1.7 million francs for about 140,000 pieces, because the count was itself worked out from a price. **1847:** the customs' 22 francs, which Pasquier calls an error.
- **Before 1842, only gum:** 50–100 kg a piece in 1817–19, 35–45 in 1820–25, 30–35 in 1826–30, 22–30 in 1832–38 (Pasquier, table XXVI, p. 928, from Duchon-Doris). No price of gum in francs was found with them, so no value is derived.
- **It was money:** "l'unité monétaire au Sénégal" (Pasquier, p. 258); "une véritable monnaie" on the upper Senegal (Mage, note 17); "unité monétaire généralement bien acceptée" in the trade of Galam (Pasquier, p. 275). The Brakna's treaties count in pieces from 1785 to 1891 (Marty 1921, [_Les Brakna_](https://www.gutenberg.org/ebooks/44488), pp. 36, 80–85).
- **Start:** the standard unit of account by the late 18th century (Guyer and Pallaver 2018, p. 5). 1800 is the start of the map, not of the money.
- **End:** in 1907 "the use of commodity currency for tax payments was prohibited in this region" (Masaki, p. 77). Among the Moors it went on: blood money of 340 pieces was fixed in the disputes of 1911–14 (Marty, p. 206).
- **Map,** all dotted: the Senegal valley from Saint-Louis to Bakel, and Trarza, Brakna, Gorgol and Guidimaka, 1800–1907; Kayes 1851–97; Bamako and around 1884–89, where the army paid in it. By today's regions, with straight cuts for Bakel and Bamako, which are the app's own. Not Ségou, where Mage says that it had little value.
- **Pictures:** the cloth as the Moors wore it, from Boilat (1853), and the gum trade at Bakel (2026-12-28, [pictures README](../../scripts/pictures/README.md#goods-and-livestock-2026-12-28)).
- **Not opened** (the site refused or failed): Masaki 2022 on guinée and the French empire, Kobayashi 2017 (abstract only), "Multiple Monies in Senegambia" (its author not seen), Webb and Curtin; Duchon-Doris 1842 and Baillaud 1902 on Gallica. They are the best leads for values before 1842 and after 1895.

## The steppe in antiquity: sheep and horses (2026-12-29, R-175)

Asked for by the user: keep trying to fill the blank places, also those that a note explains, and see whether sheep can go to the steppe peoples of antiquity. They can, for four states (three since 2026-12-31, when the Wusun's horses were [taken off](#payment-among-themselves-2026-12-31-r-175)). No new currency: a sheep (`X-XOV`) and a horse (`X-XHO`), as rice and silk are drawn elsewhere. All dotted. The histories were read in Chinese Wikisource's punctuated texts.

| Good          | Drawn                                                                                                    | Evidence                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ------------- | -------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Sheep `X-XOV` | the Xiongnu, 208 BCE – 105 CE (to 153 until 2026-12-31; [why](#the-xiongnus-own-taxes-2026-12-31-r-175)) | Their subjects the Wuhuan sent them cattle, horses and sheep every year: 常歲輸牛馬羊 (Wang Chen's _Wei shu_, in [_Sanguozhi_ 30](<https://zh.wikisource.org/wiki/三國志_(維基文庫點校本)/卷30>)); [_Hou Han shu_ 90](<https://zh.wikisource.org/wiki/後漢書_(維基文庫點校本)/卷90>) has 歲輸牛馬羊皮, which can be read as their skins. People and herds were counted each autumn (課校人畜計, [_Shiji_ 110](<https://zh.wikisource.org/wiki/史記_(維基文庫點校本)/卷110>)). In 84 CE the northern Xiongnu drove over 10,000 cattle and horses to trade with Han merchants ([_Hou Han shu_ 89](<https://zh.wikisource.org/wiki/後漢書_(維基文庫點校本)/卷89>)) |
| Sheep `X-XOV` | the Xianbei, 60–237                                                                                      | Among the Wuhuan, bride-prices were cattle, horses and sheep (送牛馬羊畜，以為娉幣), and a killing could be redeemed in them (聽出馬牛羊以贖死). The Xianbei's customs were the same (其言語習俗與烏桓同): _Hou Han shu_ 90                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Horse `X-XHO` | the Wusun, 170–145 BCE and 66 BCE – 22 CE                                                                | A bride-price of 1,000 horses to the Han about 105 BCE (烏孫以馬千匹聘), and of 1,000 horses and as many mules about 64 BCE: [_Han shu_ 96B](<https://zh.wikisource.org/wiki/漢書_(維基文庫點校本)/卷096下>). The map's source has no borders for 144–67 BCE                                                                                                                                                                                                                                                                                                                                                                                                    |
| Horse `X-XHO` | the Göktürks, 555–583; the Eastern Göktürks, 587–632                                                     | An injury to a limb was paid for in horses (折支體者輸馬, [_Sui shu_ 84](<https://zh.wikisource.org/wiki/隋書_(維基文庫點校本)/卷84>)); taxes were in livestock, counted by notches on wood (科稅雜畜，輒刻木為數, [_Zhou shu_ 50](<https://zh.wikisource.org/wiki/周書_(維基文庫點校本)/卷50>))                                                                                                                                                                                                                                                                                                                                                                |

- **What it shows, and doesn't:** herds as payment. No text read has the steppe reckoning prices in them, as Levshin says of the Kazakhs. The notes beside the map say so.
- **Sheep stand for all livestock** where the texts name all three animals, and horses where they name only those.
- **One price, E:** a sheep at 250 coins on the Han frontier in the 1st century BCE, sixteen to the horse of 4,000 (derived). An [essay on the slips](https://www.jianshu.com/p/650e7b9fa3be) lists 250, 900, 975 and 1,000. Search extracts add 羊二頭直五百, two for 500, and word the 900 and the 1,000 in 泉, the name for coins under Wang Mang (9–23 CE), so 250 is taken for the century before (inference). The slips themselves (one is EPT51.223) were not read. Elsewhere there is no value.
- **The Xiongnu's note is gone,** as they are drawn now: Chinese coins found in their graves, worn on belts ([_The Silk Road_ 16](https://edspace.american.edu/silkroadjournal/v16_2018_kulinovskaya_leus/)).
- **Blank states** fell from 31.9% to 29.7% of the map's area times years to 1885 (derived; those with a note count as blank).
- **Looked at and left:**
  - Scythia: no payment in livestock found. The _Toxaris_ of Lucian was not read, nor Khazanov.
  - The Yuezhi before 127 BCE: nothing. (A king of the Rong paid for silks in livestock in the 3rd century BCE, _Shiji_ 129, but he is not theirs.)
  - The Rouran: the _Wei shu_ 103 has livestock only as gifts and booty.
  - The Kimek-Kipchaks: Rubruck has the poor trading sheep and skins for millet and flour in 1253, but under the Mongols ([Rockhill's translation](https://depts.washington.edu/silkroad/texts/rubruck.html)).
  - The Türgesh cast coins of their own, which would be the better answer.

## The steppe after antiquity: sheep and horses (2026-12-29, R-175)

The second round, on the medieval steppe. The horses of the Kipchaks and the Four Oirats were [taken off](#payment-among-themselves-2026-12-31-r-175) on 2026-12-31. The same two goods, all dotted, and no new price. Texts on Wikisource were read there; the others at the pages linked.

**Sheep (`X-XOV`):**

- **The Yenisei Kyrgyz, 618–762 and 793–907** (the Tang's years; the map has no borders for them between). Bride-prices were in sheep and horses, by the hundred or thousand among the rich: 昏嫁納羊馬以聘，富者或百千計 ([_Xin Tang shu_ 217B](<https://zh.wikisource.org/wiki/新唐書_(維基文庫點校本)/卷217下>)). Their tax was in sable and squirrel (內貂鼠、青鼠為賦).
- **The Northern Yuan, 1375–1570, and the Tümed, 1547–70.** No account read is of those years. Two stand on either side:
  - The 1230s: "their trade is by sheep and horses, gold and silver, and silks" (其貿易，以羊馬、金銀、縑帛), and the Mongols bartered sheep and horses for goods brought to the steppe (韃人以羊馬博易之): [_Heida shilüe_](https://zh.wikisource.org/wiki/黑韃事略).
  - An account of the Mongols north of Datong, of the 1590s: bride-gifts were cattle, horses and other livestock, and "lately" cloth too (其聘儀則取牛馬諸畜，近亦知具布帛). "Formerly" the theft of an ox, sheep, horse or camel cost a fine of three to seven nines (曩時有盜若牛、羊、馬駝者，止罰七九，至三九之數耳): [_Yisu ji_](https://zh.wikisource.org/wiki/夷俗記). It names the year 1592. It is usually given to Xiao Daheng and to 1594, which was not checked.
  - That the custom held between them is an inference. The _bodo_ takes over in 1571.
- **The Nogai Horde, 1500–1634.** Anthony Jenkinson, there in 1558: "Use of money they have none, but do barter their cattle for apparel and other necessaries" ([text](https://depts.washington.edu/silkroad/texts/jenkinson/bukhara.html)). "Cattle" then meant livestock at large. Trepavlov thinks "no money" too strong, but has sums more often put in livestock (R-166 report, sections 22 and 31, whose years these are). The old note stays for the years before and after.

**Horses (`X-XHO`):**

- **The Oghuz, 900–1055** (the Arabic is cited in the next section). Ibn Fadlan, there in 922: a bride-price was so many garments of Khwarazm, and sometimes camels, horses or the like (А иногда калымом бывают верблюды или лошади или иное подобное). A copy of a [Russian translation](https://proza.ru/2022/10/10/35) was read, which doesn't name its translator. The span about 922 is a choice of ours.
- **The Kimek-Kipchaks, 1055–1235, and the map's Cuman-Kipchaks, 1056–65.** The thinnest of these (more in the next section). Taken by the Rus in 1103, the khan Belduz offered "gold and silver, horses and livestock" for himself (начал давать за себя окуп — золото и серебро, коней и скот: [Solovyov](<https://ru.wikisource.org/wiki/История_России_с_древнейших_времён_(Соловьёв)/Том_II/Глава_III>), after the chronicle). It was refused. An offer to an enemy is not money among themselves, but the Oghuz before them and Rubruck's poor of 1253 after paid in animals too. The Rus first met them in 1055 ([Wikipedia](https://en.wikipedia.org/wiki/Cumans)). Their note, that hardly any money was used, stays for 750–1054.
- **The Four Oirats, 1402–74.** In 1449 Esen, who had sought a marriage with the Ming court, sent horses with the words "this is the bride-gift" (貢馬，曰：「此聘禮也。」: [_Mingshi jishi benmo_ 32](https://zh.wikisource.org/wiki/明史紀事本末/卷32)). The court denied that it had agreed.

**Of it all:**

- **It shows payment, not a measure of price,** as before; the Nogais are the exception (next section). The notes beside the map say so.
- **The note on the Mongols of 1375–1570 is gone** ("No currency of its own from the mid-14th century. Silver by weight, brick tea, sheep and silk are known as money from later times", [_Religions_ 8](https://mdpi.com/2077-1444/8/11/240)).
- **Blank states** fell from 29.7% to 27.9% of the map's area times years to 1885 (derived; those with a note count as blank).
- **Left out:**
  - The Kazakhs of 1468–1599: search extracts have them trading livestock for cloth in the towns of the Syr Darya, and a ban on selling them cloth under Shaybani Khan, after Ibn Ruzbihan. His text was not read.
  - The Kimeks before 1055: Gardizi is said to have them giving sable for salt. No text of him would open.
  - Prices: a horse that Jenkinson was given in 1558 and put at 7 roubles, a sultan's gift; the four pieces of cotton a horse that the Ming paid the Uriankhai in 1414 (_Ming shi_ 328); and the Ming's rates of 1405, whose silk and cotton have no value here yet.

## The steppe again, and Tibet before 1000 (2026-12-29, R-175)

The third round, asked for by the user: firmer ground for the Kipchaks, the Oghuz and the Nogais, then Tibet.

**The Nogais reckoned in sheep, and have a price.** V. V. Trepavlov, _История Ногайской Орды_, 2nd edition (Kazan, 2016), open at the [Institute of Russian History](https://iriran.ru/publications/2602), pp. 527–529, from the Russian embassy books:

- In 1557 the envoy Maltsov reported that for a Nogai killed in a clash they took from him "in Moscow goods, seven hundred sheep, in clothes and stuff" (московским товаром семь сот овец платьем и рухлядью), bought in Moscow for 30 roubles. Trepavlov makes a sheep a little over 4 kopecks: **30 ÷ 700 = 0.043 roubles** (derived), entered at **E** for 1557. The goods were probably dearer on the steppe, so a sheep may have been worth more (inference).
- He thinks it may have been easier for the Nogais to count prices in livestock (даже удобнее было исчислять цены и различные стоимости скотом), and that sums were more often put so.
- In 1551 the _nuradin_ Ismail bought a Russian captive's freedom, at a price of 200 roubles, with two slaves of his own, three horses, a camel and a marten coat. No value is taken from it.
- The Volga's ferrymen were told to take the toll from Nogais without money in horses, cows and sheep, "comparing them to the price" (сличая в цену).
- **Against the price:** Uraz-Muhammad asked 500 roubles of Ivan IV for a debt of 1,000 sheep and 100 horses. With horses at 1.75 roubles, a sheep would be 0.33 (derived), eight times more. But he was asking for a gift. A letter of 1587 recalls a toll of about 1400 on Nogai livestock for sale: 6 _dengi_ on a horse, 3 on a cow and 1 on a sheep (p. 75).
- Giles Fletcher, in 1591, says of the Tartars at large: "Of money they have no use at all" ([text](https://distantreader.org/stacks/earlyprint/txt/A00947.txt)).

**The Oghuz: the Arabic is read.** Ibn Fadlan: وربما كان المهر جمالا أو دواب أو غير ذلك, "and sometimes the bride-price is camels, or riding animals, or other things" ([OpenITI](https://raw.githubusercontent.com/OpenITI/0325AH/master/data/0309IbnFadlan/0309IbnFadlan.Rihla/0309IbnFadlan.Rihla.Masaha004121-ara1)). This takes the place of the Russian copy cited above. The years are still a span of ours about his visit of 922. Search extracts have the Oghuz near Balkh owing Sultan Sanjar 24,000 sheep a year before 1153, which is after the map's Oghuz.

**The Kipchaks: better, but still only payment to others.**

- 1103, in the chronicle's own words: "and Belduz began to give for himself gold, and silver, and horses, and livestock" (нача Белдузь даяти на собѣ злато, и сребро, и конѣ, и скотъ: [_Primary Chronicle_](<https://ru.wikisource.org/wiki/Повесть_временных_лет_(Нестор)/1997_(ДО)>)).
- Before the battle on the Kalka (1223; Solovyov has 1224), the khan Kotyan gave the princes of Rus many horses, camels and buffaloes for their help ([Solovyov](<https://ru.wikisource.org/wiki/История_России_с_древнейших_времён_(Соловьёв)/Том_II/Глава_VI>)). So animals are named near both ends of the years drawn.
- They drove livestock to the towns of the Crimea and got cloth, wine and craftsmen's goods there ([Pletneva, ch. 7](https://historylib.org/historybooks/Svetlana-Pletneva-_Polovtsy/8)).
- Nothing was found on a bride-price, a fine or a price in animals among themselves. The UNESCO chapter on the Oghuz, Kimek and Kipchak would not download.
- A lead, not used: Abu Hamid al-Gharnati, at Saqsin on the lower Volga about 1131–53, has tin as money among the Ghuzz there, and a ram at half a _danik_ when the "caravans of unbelievers" came ([Bolshakov's translation](https://rushrono.ru/istochniki_vos_032.html)). Whether the _danik_ is of silver or gold changes the price about tenfold, so it isn't entered.

**Tibet (`XAU`, `X-XBL`), both dotted:**

- **Gold by weight on the Tibetan Empire, 640–799.** It sent the Tang 5,000 _liang_ of gold as the bride-gift, just before the marriage of 641 (獻黃金五千兩，它寶稱是，以為聘: [_Xin Tang shu_ 216A](<https://zh.wikisource.org/wiki/新唐書_(維基文庫點校本)/卷216上>)), and 1,000 horses and 2,000 _liang_ about 702 to ask for another (獻馬千匹、金二千兩以求婚: [_Jiu Tang shu_ 196A](<https://zh.wikisource.org/wiki/舊唐書_(維基文庫點校本)/卷196上>); the year is the R-166 report's). Gold vessels went in 658 and gold and silver ones in 736. This is payment between courts. Nothing read shows gold as money inside Tibet then. Silk takes over in 800, as before.
- **Barley on the Tibetans, 850–999.** No account read is of those years, so this is an inference from one on either side:
  - A monastery's register from Dunhuang under Tibet, before 848, has sums in _srang_ changed for barley and livestock, at 3.2–3.52 _khal_ of barley to the _srang_ ([Hatate 2025](https://www.jstage.jst.go.jp/article/ilcaajaas/2025/109/2025_89/_article/-char/en), abstract).
  - The realm of Dong Zhan, in the north-east in the 11th century, "mostly keeps Tibet's old customs", and its trade used "the five grains, frankincense, sal ammoniac, felt, and horses and cattle" (其國大抵吐蕃遺俗也 … 市易用五穀、乳香、硇砂、罽毯、馬牛以錢帛: [_Song shi_ 492](https://zh.wikisource.org/wiki/宋史/卷492)). This copy ends 以錢帛, "with coin and silk"; the sense may be "in place of" them, and another edition should be checked. Barley for the five grains is an inference, from the register.
- **The note** ("Most trade was by barter") stays for 623–639 only.
- **The _srang_ is not entered.** The Empire's laws set fines and blood money in it ([Dotson 2007](https://www.kingship.indologie.uni-muenchen.de/_assets/articles/dotson2007divination.pdf)), and laws were first written down in 655. He doesn't say of which metal. As a unit of account it was not plain silver by weight. It would be the better answer for 655–848 once it has a value.

**Blank states** fell from 27.9% to 27.1% of the map's area times years to 1885 (derived; those with a note count as blank).

## Sibir, and Tibet again (2026-12-29, R-175)

The fourth round, asked for by the user: firmer ground for the weak ones of the third, and the Khanate of Sibir.

**Sibir: a new good, the sable skin (`X-XSB`), 1429–1587, dotted, and Russian kopeks (`X-RUM`) beside it, 1555–87, dotted.**

- **Tribute in furs, to the khans:** the Khanty and Mansi "paid tribute to Siberian Tatars in the form of sables and other furs" ([Naumenko and others 2019](https://www.sociostudies.org/journal/articles/2091073/)). No date is given, and the authors are not writing about the khanate itself.
- **And from them, by the head:** in 1555 the envoys of Yediger, the ruler of Sibir, offered Moscow a sable and a squirrel a year for each common man, of whom they said there were 30,700 (давати государю со всякого чёрного человека по соболю, да дороге государеву по белке с человека: the Nikon Chronicle, in [a study on DrevLit](https://drevlit.ru/docs/russia/XVI/1560-1580/Ivan_IV/1/text.php)). What came was 700 sables in 1556, 1,000 in 1557, and 1,000 from Kuchum in 1571.
- **A unit, but under Moscow:** in gathering the fur tribute, "sable" meant fur at large. Three beavers were entered as eight sables, and other skins were counted in sables ([Kostomarov 1857](<https://ru.wikisource.org/wiki/Очерк_торговли_Московского_государства_в_XVI_и_XVII_столетиях_(Костомаров)>), after _Акты исторические_ IV, 53). Nothing shows the khanate doing so.
- **The years:** those of its borders on the map. The evidence is of 1555–71, so the start in 1429 is an inference.
- **The price, E:** at the end of the 16th century sables cost 10 roubles for forty at Perm and 25 at Kholmogory (Kostomarov, after the Trade Book). So **a skin is 0.25 rouble, or 16.3 g of silver** at 65.28 g to the rouble (derived), and up to 40.8 g. It is entered for 1580–87, the khanate's last years. It is a price at the edge of Siberia, not in it. Later ones are far higher: 1.25 roubles each at Novgorod in 1608, and 86 roubles for forty at Yeniseysk in 1647.
- **The kopeks:** [Adamov 2015](http://www.gramota.net/materials/3/2015/12-1/1.html), pp. 13–16, counts 53 silver coins of Ivan IV from recent work at Isker, the capital, beside coins of Central Asia. Only 6 of the 77 coins he counts are pierced for wear. He holds that Russian coins passed there long before Yermak came. **Against him:** Sobolev, that Siberia had no money before the Russians and the coins were merchants' or ornaments, and Bustanov, that money was very little used (both as Adamov cites them); Maslyuzhenko and Tataurov think that Yermak's Cossacks may have brought some of the finds ([2015](https://zaimka.ru/maslyuzhenko-isker/)). The start in 1555, with the tribute to Moscow, is a choice of ours. It holds for the capital, hence the dots.
- **The eastern coins** are not drawn: the ones named are late Jochid and Central Asian, of several rulers, and no one coin stands for them.
- **The old note is gone** ("Eastern coins and Russian kopeks have been found at its capital…"). What it said is in the note on the sable.

**Tibet:**

- **Gold was paid inside the Empire too.** The Old Tibetan Annals for 708–709: "They gathered many gold taxes from the subjects" ('bangs la gser khral mang po bsdus: [Dotson 2009](https://austriaca.at/0xc1aa5572%200x00223ce8.pdf), p. 105). Dotson notes that "from" is his reading of _la_. This is a good deal better than the bride-gifts, which went to another court.
- **Horses beside the barley, 960–999** (`X-XHO`, dotted). In the first years of the Song, Tibetans were among those from whom it got its horses (招馬唯吐蕃、回紇、党項…). It paid the frontier peoples in copper coin until 983, when officials said that they melted the coins down for vessels, and then in cloth, tea and other goods (先是，以銅錢給諸蕃馬直。八年，有司言戎人得錢，銷鑄為器，乃以布帛茶及他物易之: [_Song shi_ 198](<https://zh.wikisource.org/wiki/宋史_(維基文庫點校本)/卷198>)). So there is now an account of the 10th century itself, that these peoples, Tibetans among them, had no use for coin as coin. It is of the north-eastern border. It shows horses sold for goods, not horses as money.
- **Barley, 850–999, is still an inference.** Nothing new was found for it. Taxes in the Empire were in barley, wheat, millet and peas (PT 1111, in [Dotson 2009](https://austriaca.at/0xc1aa5572%200x00223ce7.pdf), "Land and Taxation").
- **The _srang_:** Takeuchi's guess that a _srang_ of _dmar_ was a string of 1,000 coins is confirmed as his (Dotson 2009, note 104, after Takeuchi 1995, p. 26).

**The Kipchaks: nothing firmer.** Two more searches, for bride-prices, fines and taxes among them and among the Cumans in Hungary, found nothing. Golden's essay on the _Codex Cumanicus_ would not load. Next would be Berend's _At the Gate of Christendom_ on the Cuman laws of 1279, and the Codex's own word lists.

**Blank states** fell from 27.1% to 26.4% of the map's area times years to 1885 (derived; those with a note count as blank).

## The Kipchaks, and furs in Sibir (2026-12-29, R-175)

The fifth round. The user asked whether sable was used inside Sibir as money or only as tribute, pointed to the _Codex Cumanicus_, and asked for more on the Kipchaks.

**Sibir: a tax inside the khanate, but not known as money.**

- **The tax:** most of the people were "black people" (_kara khalk_), who had to pay the khan a yearly _yasak_, "mostly in furs" (обязанные платить хану ежегодный ясак (главным образом пушниной): [Great Soviet Encyclopedia](https://www.booksite.ru/fulltext/1/001/008/101/862.htm); the [Soviet Historical Encyclopedia](https://geohyst.ru/node/2839) says the same). So furs were paid by the khan's own subjects, and not only by the peoples of the north and to Moscow. Neither work names its source, and both say furs, not sable.
- **As money:** no account was found of furs paid between the khanate's people, or of prices in them. The note beside the map now says so.
- **Squirrel, a lead not used:** a popular book ([wikireading](https://history.wikireading.ru/194512)) says that Siberia reckoned in squirrel skins from the oldest times, and that _tiyen_ is both "squirrel" and "kopek" in Siberian Tatar, by way of Giganov's dictionary. [Giganov 1804](https://archive.org/details/giganovislovarrossijskotatarskijspb9), pp. 36–37 and 242, has neither a squirrel nor a kopek where they should stand (its other pages were searched only by a poor text layer). Tatar does have the one word for both, but that is Kazan's and Bulgaria's history as much as Siberia's, and undated. Giganov's grammar and word list of 1801 were not seen.

**The Kipchaks: more of the same kind, all with outsiders.** The years and the good are unchanged.

- **A ransom in horses, about 1100:** in the tale of St Nicholas and the Polovtsian, a man of Kiev lets a captive go home to fetch his ransom, and he drives back one herd for his master and another for the church ([Petrov 2016](https://paleorosia.ru/wp-content/uploads/%D0%926-2016-16.-%D0%9F%D0%B5%D1%82%D1%80%D0%BE%D0%B2.pdf), p. 301; he holds, p. 304, that its events are no later than the first quarter of the 12th century). [Golubovsky 1884](https://archive.org/details/pechenegitorkiipolovtsydonashestvijatat44), p. 85, takes from it that Polovtsians brought herds of horses for their freedom, as goods valued in Rus. It is a miracle tale, and its old text was not read: neither article quotes the word for horses. But it is of a common man, not a khan as in 1103.
- **Barter at Sudak, before 1223:** Ibn al-Athir calls it the Kipchaks' city, where ships came with clothes, and bought and bartered them for slaves and for the fox, beaver and squirrel of their land (Golubovsky 1884, pp. 249–250, in Russian).
- **No use for gold, 1253:** some days north of the Crimea, William of Rubruck "could find nothing to buy with gold and silver, but only with linen or other tissues", and people smelt his gold coins to see if they were copper ([Rockhill's translation](https://depts.washington.edu/silkroad/texts/rubruck.html)). It is the Kipchaks' old land, but he is writing of the Mongols who then ruled it, and after 1235.
- **The _Codex Cumanicus_** ([Kuun 1880](https://archive.org/details/codexcumanicusbi00kuunuoft); [Grønbech 1942](https://archive.org/details/gronbech-k.-komanisches-worterbuch.-turkischer-wortindex-zu-codex-cumanicus.-kop) indexes its words). Its merchants' list has buying and selling, a broker, earnest money, payment (_tolamac_) and coin, and _acca_ is "money" (Kuun, pp. 91, 105–106); _alisturmac_ is "exchange" (p. 14). No word for a bride-price, a fine or a tax in animals was found, by searching a poor text layer. It was written about 1300, for Italian and German use, in towns that had the Golden Horde's silver, so it can't speak for the steppe before 1235.
- **Read without result:** Pletneva 1958 and Golubovsky 1884, searched for bride-price, coin, exchange and ransom. Pletneva's bride-price is the Oghuz', from Ibn Fadlan.
- **Not found:** the text of the Cuman laws of 1279, or Berend on them.

## What rests on inference (2026-12-29, R-175)

The sixth round. The user's rule: an inference may stay where specific evidence supports it, and one from general knowledge may not. Every good drawn in the five rounds above was gone through. The horses of the Kipchaks, the Four Oirats and the Wusun, kept here, were [taken off](#payment-among-themselves-2026-12-31-r-175) on 2026-12-31.

**Taken off:**

- **Barley and horses on the Tibetans, 850–999** (the user). The barley had no account of those years, and the horses were sold for goods, which doesn't make them money. The note "Most trade was by barter…" is back.
- **Horses on the Kipchaks, 1055–1102, and on the map's Cuman-Kipchaks, 1056–65.** The start was the year when Rus first met them, which says nothing of payment. They now start with Belduz's offer of 1103. The note on the steppe's lack of money is back for 1055–1102.

**Kept, and what each rests on:**

| Drawn                                     | Inferred                              | Rests on                                                                                                                                                                                                                                                                                                                                                                                                                     |
| ----------------------------------------- | ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Sable, Khanate of Sibir, 1429–1587        | the years before 1555                 | the next section                                                                                                                                                                                                                                                                                                                                                                                                             |
| Kopeks in Sibir, 1555–87                  | the start                             | Ivan IV's coins from the capital's soil, and the first tribute to Moscow. Whether they passed as money there is disputed (Adamov for, Sobolev against)                                                                                                                                                                                                                                                                       |
| Sheep, Northern Yuan and Tümed, 1375–1570 | the custom between two accounts       | the accounts of the 1230s and 1590s, the second of which speaks of "formerly" too. New, from inside the years: in 1551 Altan asked to give cattle and horses for grain and beans (俺答復請以牛馬易粟豆), and Arughtai sent the Ming horses as tribute once or twice a year in the 1410s and again from 1424 (自是，歲或一貢，或再貢，以為常): [_Ming shi_ 327](<https://zh.wikisource.org/wiki/明史_(維基文庫點校本)/卷327>) |
| Horses, Four Oirats, 1402–74              | the years about 1449                  | New: tribute in horses from 1408, and "from then one tribute a year" (自是，歲一入貢: [_Ming shi_ 328](<https://zh.wikisource.org/wiki/明史_(維基文庫點校本)/卷328>))                                                                                                                                                                                                                                                        |
| Horses, Oghuz, 900–1055                   | the years about 922                   | one account, but of a standing custom, the bride-price. No second one was found. A [survey of their government](<https://humanitiesinstitute.org/__static/f2edf2571546159ac7a20ab062c82b0f/oghuz-government(4).pdf>) has tribute gathered from settled people and nomads, but not in what                                                                                                                                    |
| Horses, Kipchaks, 1103–1235               | the years between, and use among them | three accounts of payments to outsiders, about 1100, in 1103 and in the 1220s                                                                                                                                                                                                                                                                                                                                                |
| Gold, Tibetan Empire, 640–799             | the years after 736                   | gold as a tax in 708–709 and as gifts in 641, 702 and 736, and gold by weight in Tibet again from 1000                                                                                                                                                                                                                                                                                                                       |
| Sheep, Xianbei, 60–237                    | their bride-prices                    | the text itself, that their customs were the Wuhuan's                                                                                                                                                                                                                                                                                                                                                                        |
| Sheep, Nogais, 1500–1634                  | the years about 1551–58               | Trepavlov, on their whole history                                                                                                                                                                                                                                                                                                                                                                                            |

The Xiongnu, the Wusun, the Türks and the Yenisei Kyrgyz are drawn for the years that the histories cited cover.

**Sibir: the khan's tax in sable, in the chronicle's words.**

- **After the loss of the capital, in the spring** (of 1583, by Trepavlov's account), Kuchum sent his steward Kutugai to the town of Tarkhan "to gather from his subjects sables and foxes and other animals and fish" (с подданных своих збирати соболи и лисицы и прочих зверей и рыб: the Remezov chronicle, in [Trepavlov and Belyakov 2018](https://royalhouseofsiberia.org/wp-content/uploads/2018/07/%D1%81%D1%86.pdf), p. 33). A [modern Russian version](https://xn----dtbdzdfqbczhet1kob.xn--p1ai/2019/03/27/istoriya-sibirskaya/) of the chronicle has it as the yearly time for the _yasak_. The chronicle is of about 1700.
- **The tax was old.** They hold (p. 33) that it was most likely paid in produce of farming, herding and hunting, and that the system had been fully formed over the centuries of the Horde and of the Siberian Tatar states. So furs were a part of it. This is the best support for the years before 1555.
- **Furs for goods:** they think (p. 34) that the furs, unlike the fish, were meant to be exchanged with traders for goods. That is their supposition.
- **An older legend:** Taibuga, the founder of the line that ruled Sibir before Kuchum, made the Ostyaks of the Ob pay _yasak_ to the Tatars ([Miller, vol. I](https://drevlit.ru/texts/m/Miller_2/text1.php), § 51, after the chronicles). It doesn't say in what. Miller himself (§ 75) thinks that only the Ostyaks of the Irtysh paid the khans, and that the Voguls of Pelym and Berezov probably didn't, so the tax may not have covered all the land drawn.
- **Money:** still no account of furs paid between the khanate's people.

**Blank states** rose from 26.4% to 26.9% of the map's area times years to 1885 (derived; those with a note count as blank).

## Payment in coins, a twelfth round (2026-12-31, R-175)

The user asked to go on filling and strengthening. The same rule holds: payment among themselves, or to their own rulers.

**New currencies**

| Currency                       | Drawn over                                                                               | Evidence                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Value                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ------------------------------ | ---------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Alexander's drachma `X-XAL`    | the Macedonian Empire, 335–292 BCE, dotted                                               | He struck on the Attic standard, and paid his army in it ([Attic weight](https://en.wikipedia.org/wiki/Attic_weight), [Tetradrachm](https://en.wikipedia.org/wiki/Tetradrachm))                                                                                                                                                                                                                                                                                                                                                                                                                                      | 4.31 g of silver, as the Athenian and Seleucid drachms (D)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| Japan's imperial coins `X-JPK` | Nara and Heian Japan, 710–1000, dotted                                                   | The state paid with them, and trust in them fell away by the 10th century ([Bank of Japan](https://www.imes.boj.or.jp/cm/history/content/)). Little used beyond the home provinces ([皇朝十二銭](https://ja.wikipedia.org/wiki/皇朝十二銭), which has records of their use to the early 11th century)                                                                                                                                                                                                                                                                                                                | In silver: a hundred to the _liang_ in 721 (以銀一兩當一百錢, [book 8](https://zh.wikisource.org/wiki/續日本紀/卷第八)) and two hundred in 722 (其用二百錢。當一兩銀, [book 9](https://zh.wikisource.org/wiki/續日本紀/卷第九)), at the Tang's 37.3 g. In rice: six _shō_ of grain to the coin, set in 711 (以穀六升當錢一文, [_Shoku Nihongi_ 5](https://zh.wikisource.org/wiki/續日本紀/卷第五)). The Japanese article makes the early coin worth 2 kg of rice; by about 850 it bought 1/150 ([Kocho Junisen](https://en.wikipedia.org/wiki/Kocho_Junisen)). E: the court's rates, not the market's, and the _liang_ and _shō_ of the time are uncertain |
| Rasulid dirham `X-YER`         | the Rasulids, 1236–1458, dotted from 1427                                                | "Principally of silver dirhams to a standard of about 1.85g" ([Album 2011](https://www.stevealbum.com/pdfs/ChecklistOfIslamicCoins3rdEdition2011Free.pdf), p. 123). From about the 830s AH Mamluk dirhams from Syria "presumably formed the basic currency" (p. 125)                                                                                                                                                                                                                                                                                                                                                 | 1.85 g, taken as fine: a ceiling, as no test was found (E)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| Siam's cowrie `X-THC`          | Sukhothai 1300–1458 and Lan Na 1300–1563; Ayutthaya 1400–1768, beside silver; all dotted | "Cowries were not just ornamental, but were a currency used for purchase and sale", in inscriptions of the 14th–15th centuries ([Vickery 1995](https://thesiamsociety.org/wp-content/uploads/1995/03/JSS_083_0j_Vickery_Piltdown3RamKhamhaengInscription.pdf), p. 117). Lan Na's land taxes were almost always set in them ([Penth 2003](https://thesiamsociety.org/wp-content/uploads/2003/03/JSS_091_0d_Penth_RiceAndRicefieldsInOldLanna.pdf)). In Siam they "serve as money" (海𧴩當錢使用, [Ma Huan](https://zh.wikisource.org/wiki/瀛涯勝覽)). Ram Khamhaeng's inscription isn't used, as its date is disputed | 500 to 800 to the fuang in 1690 (Kaempfer, [quoted here](https://www.ayutthaya-history.com/Misc_Currency1.html)): 4,000–6,400 to the tical (D). Vickery has their value constant for centuries, but no earlier rate was read                                                                                                                                                                                                                                                                                                                                                                                                                               |
| Arakan's tanka `X-MMA`         | Mrauk U, 1500–1784                                                                       | Silver coins "of around 10 gm. weight from the late fifteenth or early sixteenth century right up to the Burmese conquest of 1784" ([Robinson, ONS 77](https://orientalnumismaticsociety.org/archive/ONS_077.pdf))                                                                                                                                                                                                                                                                                                                                                                                                   | 9.4 g: one early coin tested at 94% silver, another at 13% ([ONS 81](https://orientalnumismaticsociety.org/archive/ONS_081.pdf)) (D)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |

**Money the app had, drawn further, all dotted**

| Money             | Where                                                                 | Evidence                                                                                                                                                                                                                                                                                                                                                                                     |
| ----------------- | --------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Gold              | the Ghana Empire, 1000–1100                                           | Its king took a dinar of gold on each load of salt brought in and two on each sent out, five mithqals on copper and ten on other goods, and left the gold dust to the people ([al-Bakri](https://www.bu.edu/africa/outreach/teachingresources/history/k_o_ghana/), writing in 1068). At Awdaghust "their transactions are in gold, and they have no silver"                                  |
| Chinese cash      | Sunda 1500–1578, Demak 1475–1551, Cirebon 1482–1589, Banten 1529–1589 | Pires, about 1515: in Sunda, "for small money, cash from China"; in Java "all the trade is done with these", and it "has no coinage of gold or silver" ([_Suma Oriental_](https://archive.org/details/McGillLibrary-136385-182), pp. 170 and 181). They stop where lead coins came in, [about 1590](https://epress.nus.edu.sg/sitereports/samis/content/12.%20Banten-an-Early-Islamic-Port/) |
| Chinese cash      | Palembang, 1459–1599                                                  | Its markets used "Chinese copper cash, and cloth" (市中交易亦使中國銅錢并布帛之類, Ma Huan, about 1416, before the sultanate's own borders). An inference to its first tin coins, which copied Chinese ones, [about 1600](https://en.wikipedia.org/wiki/Palembang_pitis)                                                                                                                     |
| Silver            | Champa, 1434–1515                                                     | Pires, p. 114: "Cashes from China are used for the small money, and in trade gold and silver"                                                                                                                                                                                                                                                                                                |
| The Abbasid dinar | the Habbarids of Sind, 900–1010                                       | Ibn Hawqal on Mansura, in the 10th century: "They likewise use dinars", beside coins of Kandahar and Tatari dirhams ([Elliot, vol. 1](https://archive.org/details/historyofindiaas01elli), p. 35). Their own small dammas have no value found                                                                                                                                                |

**Notes only:** Malacca, 1402–1510, whose tin blocks of set weight were its money (Ma Huan), and for which no value in use was worked out; the Tahirids of Yemen, 1459–1515, who used Mamluk dirhams (Album).

**The Xiongnu's sheep, tested again:** [_Han shu_ 94B](<https://zh.wikisource.org/wiki/漢書_(維基文庫點校本)/卷094下>) calls what the Wuhuan paid them a "hide and cloth tax" (皮布稅), taken by old custom, and has them demand horses, livestock, hides and cloth for captives (持馬畜皮布來贖之). It makes the tax regular, but favours the reading of _Hou Han shu_ 90 as hides. Only Wang Chen's _Wei shu_ names live sheep. Nothing was found in this round of the Xiongnu paying each other or their own _chanyu_; settled since ([below](#the-xiongnus-own-taxes-2026-12-31-r-175)).

**Not found:** a fineness for Rasulid silver; a price of the 860s in Japan's _Sandai Jitsuroku_; the weight of Aceh's gold _mas_, four to the Spanish dollar under Iskandar Muda ([BiblioAsia](https://biblioasia.nlb.gov.sg/vol-19/issue-3/oct-dec-2023/acehnese-chinese-gold-coins/)), which would give it a value.

**Blank states** fell from 24.9% to 24.3% (derived, as before).

## Payment among themselves (2026-12-31, R-175)

The eleventh round. The user asked for the case for the Kipchaks' horses, and then to take off all that fail the same test: is there a source for people paying each other in the good, or paying it to their own rulers? Ransoms, gifts and tribute to foreigners don't count.

**Taken off, with a note in place:**

- **The Kipchaks, 1103–1235.** Their four known payments went to outsiders: a captive's herds to a man of Kiev and a church, about 1100; Belduz's offer to the princes of Rus in 1103, which named gold and silver first; furs and slaves for clothes at Sudak; and Kotyan's gifts of 1223 (the sections below).
  - [Fedorov-Davydov](https://historylib.org/historybooks/German-Alekseevich-Fedorov-Davydov_Kochevniki-Vostochnoy-Evropy-pod-vlastyu-zolotoordynskikh-khanov/18) has coins in 4% of the steppe's graves from before the Golden Horde, and very few coins in circulation there from the 11th century.
  - Petachia of Regensburg, who crossed their land in the 12th century, tells of food, oaths and mourning, and of no payment ([Benisch's translation, 1856](https://archive.org/details/travels-of-rabbi-petachia-of-ratisbon)).
  - Berend, _At the Gate of Christendom_ (Cambridge, 2001), read from a copy in the user's cache, has no fine, bride-price, tax or price in animals among the Cumans. Their economy "was based on tending animal herds and raiding" (p. 70). In Hungary they "bought and sold land, sometimes paying in money instead of goods" (p. 139); which goods isn't said.
  - What is known to have passed between them is gold and silver. In Joinville's story of a burial, told to Louis IX, the lords each gave some to the man who was to die with his master, to be given back "when I come into the other world" ([text](https://sourcebooks.web.fordham.edu/basis/joinville.asp); Berend, p. 245). It is one story at second hand, of a funeral, so silver isn't drawn either.
- **The Wusun, 170–145 BCE and 66 BCE – 22 CE.** Both bride-gifts of horses went to the Han court, which had asked for the first: "there must first be betrothal gifts, and then we send the lady" (必先內聘，然後遣女). The same chapter has them share the Xiongnu's customs (與匈奴同俗), but the Xiongnu's own evidence is of tribute from a subject people and of a count of herds, so it doesn't settle this.
- **The Four Oirats, 1402–74.** Tribute and one bride-gift, all to the Ming court.

**Kept:** the Göktürks (damages and taxes), the Yenisei Kyrgyz and the Oghuz (bride-prices), the Xianbei (bride-prices and blood-money, by customs that the source says they shared with the Wuhuan), the Nogais (sums in livestock), and the Northern Yuan and the Tümed (between the accounts of the 1230s and the 1590s). The Xiongnu stay too, but are the thinnest: livestock every year from the Wuhuan, their subjects, and people and herds counted each autumn.

**A dead end:** the "second Cuman law" of 1279 is a forgery of the 18th century; only the first text is genuine (Berend, pp. 89–92). By her account that one is about conversion, settlement and how their courts were to inquire, and she mentions no fines (pp. 92, 100).

**Blank states** rose from 24.3% to 24.9% of the map's area times years to 1885 (derived; those with a note count as blank).

## The Xiongnu's own taxes (2026-12-31, R-175)

The thirteenth round. The user asked for the case for the Xiongnu's sheep, by the test of the eleventh: did they pay each other, or their own rulers, in livestock? **Kept for 208 BCE – 105 CE, and taken off 106–153** (the user's decision).

**Miller, _Xiongnu: The World's First Nomadic Empire_** (Oxford University Press, 2024), read from a copy in the user's cache:

- p. 189, on the later empire: "Local taxes as well as distant tribute came predominantly in the forms of sheep, pelts, and wool." No source is given.
- p. 80: "most wealth accrued by elites was perpetuated through taxes regularly extracted from the herds of subordinate households". None is given for this either; the next sentence cites the autumn count of people and herds (_Shiji_ 110).
- p. 66: "Xiongnu lords extracted taxes from herds throughout the Mongolian grasslands". The nearest note is to the _Yantielun_ (ch. 46, 匈奴據河、山之險，擅田牧之利), which has them hold the profit of fields and pastures and names no tax.
- p. 86 and note 54: women's "dowries of livestock", from _Hou Han shu_ 90 on the Wuhuan. The Chinese has the groom's side give the animals.
- p. 82 renders 以計課其人眾畜物 (_Shiji_ 110, under the _chanyu_ Jiyu) as "calculate and take note of". His [thesis of 2009](https://repository.upenn.edu/edissertations/12/) (p. 102) had "account and levy taxes on".

So it is a specialist's inference, mostly from passages already read, and none of them records such a tax directly.

**Against:** Kradin, ["Stateless Empire"](https://archive.org/stream/Xiongnu/Xiongnu_djvu.txt): "the chanyu did not collect taxes from the pastoralists"; he has an "unsuccessful attempt to introduce taxes" under Jiyu. The laws in _Shiji_ 110 list no fine in animals.

**208–111 BCE is firmer.** To 111 BCE the drawn borders take in the usual sites for the home of the Wuhuan, the Xiongnu's subjects, who paid bride-prices, blood-money and a yearly tax in livestock (Wang Chen's _Wei shu_, in [_Sanguozhi_ 30](https://zh.wikisource.org/wiki/三國志/卷30); [_Hou Han shu_ 90](https://zh.wikisource.org/wiki/後漢書/卷90), where the tax may be hides). Both were written centuries later and give the customs no year. From 110 BCE those sites are outside the borders, and the entry rests on Miller.

**What changed in 91:** in the third year of Yongyuan the northern _chanyu_ was beaten and "fled, no one knows where" (逃亡不知所在, [_Hou Han shu_ 89](https://zh.wikisource.org/wiki/後漢書/卷89)). The Xianbei then moved in and held his land (鮮卑因此轉徙據其地), and the more than 100,000 tents of Xiongnu left there all called themselves Xianbei (皆自號鮮卑, ch. 90). In 92 the Han only gave his brother a seal as _chanyu_, at Lake Pulei.

**92–105:** Cliopatria's borders keep Mongolia with the Xiongnu to 105, without their western lands from 91, and give it to the Xianbei from 106, with the Xiongnu left near Lake Balkhash. By ch. 90 the people of Mongolia in those years were counted as Xianbei, whose livestock payments are drawn. So sheep stay on it, dotted, for the Xianbei there and not on evidence of the Xiongnu (an inference; the user's decision). The Xiongnu near Lake Balkhash, 106–153, have a note.

### Han coins among the Xianbei: not drawn

The user asked what the Xianbei used as money, and whether they used the Han's coins. **No use of coins as money was found, so they keep their sheep, dotted, and no coins.**

- **They were paid coins.** From about 58 CE the provinces of Qing and Xu "gave coins, 270 million a year, as a regular thing" (青徐二州給錢歲二億七千萬為常, [_Hou Han shu_ 90](https://zh.wikisource.org/wiki/後漢書/卷90)). It is a payment from outside, and the passage doesn't say what they did with them. For the Southern Xiongnu, [ch. 45](https://zh.wikisource.org/wiki/後漢書/卷45) puts the yearly supply at a "cost" of 100.9 million (費直歲一億九十餘萬; given here as 190 million until 2027-01-01, a misreading), so a sum in coins need not mean coins; the Xianbei's text does say coins.
- **What they came for was goods.** Ying Shao, against hiring Xianbei horsemen: they submit only for the frontier markets, and "only want China's precious goods" (唯至互巿，乃來靡服。苟欲中國珍貨, [ch. 48](https://zh.wikisource.org/wiki/後漢書/卷48)). That the coins were spent there is an inference; no text read says so.
- **Yü Ying-shih, [_Trade and Expansion in Han China_](https://archive.org/details/tradeexpansionin0000yuyi)** (1967), the pages on the Xianbei and on coins, read 2027-01-01 on loan from the Internet Archive:
  - He takes the 270 million as a yearly payment in cash, for about thirty years (p. 56), and doesn't say what became of the coins.
  - Xianbei horsemen, hired against the Qiang, wouldn't leave until they could exchange their pay for iron (p. 109). The Chinese has them buy iron "with goods" (得賞旣多，不肯去，復欲以物買鐵, ch. 48), not with coins; what they threatened to burn was silk.
  - In 222 they brought some 70,000 cattle and horses to trade with Wei (p. 110). Herding "probably still played the leading role" in their economy at the start of the 3rd century (p. 89).
  - Of the more than 300 graves dug at Zhalainuoer in 1959–60, probably theirs, he names mirrors, lacquer, pottery and silk, and no coins (pp. 110–111).
  - "Both coins and silk were used by the Chinese as media of exchange" in the trade with foreigners (p. 195). His examples are purchases in the Western Regions.
- **Few coins in graves.** The 50 graves at Sandaowan (late 2nd century) gave "a small number" of coins ([_Inner Mongolia Daily_, 2020](http://nm.people.com.cn/n2/2020/1217/c196687-34479572.html)). Five wuzhu by a search extract of a local-history site that refuses scripts (not read). Most of the graves had been robbed. Coins at Shijiagou are given to the Southern Xiongnu there ([_Palace Museum Journal_ 2024/1](https://www.dpm.org.cn/Uploads/File/2024/01/17/u65a7341942fb9.pdf)).
- **Later:** in the Northern Wei, the state of the Tuoba Xianbei, coins "circulated nowhere" from its start to the Taihe years, 477–499 (魏初至於太和，錢貨無所周流, [_Wei shu_ 110](https://zh.wikisource.org/wiki/魏書/卷110)). The map has silk there to 494.
- **Not read:** the excavation reports of Sandaowan, Dongdajing and Zhalainuoer; Ma Changshou, _Wuhuan yu Xianbei_ (1962), pp. 177–184, whom Yü cites on their economy and trade. A count of coins by grave, with their place on the body, would show whether they were ornaments.

## Early pennies, and more of the largest blanks (2027-01-01, R-175)

**Early pennies, or sceats: a new currency (`X-XSC`), 675–799, dotted.** Small silver coins of both shores of the North Sea, before the broad penny of the 760s (`X-XEP`).

| Where                                         | Years   | On what                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| --------------------------------------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kent, Sussex, Mercia, Wessex and East Anglia  | 675–760 | Phases of c. 675–680, 680–710 and 710–760 ([Op den Velde and Metcalf 2003](https://jaarboekvoormuntenpenningkunde.nl/jaarboek/2003/2003a.pdf), PDF p. 9). First minted in the south and south-east, later across the country, though few are found in the northern Midlands, the north-west and the south-west ([_Internet Archaeology_ 25](https://intarch.ac.uk/journal/issue25/2/3.4.1.html)), so dotted                                                                                                |
| Northumbria                                   | 685–790 | "Northumbrian issues continued until c. 790" (_Internet Archaeology_). From Aldfrith's reign, 685: the choice of the first year is ours                                                                                                                                                                                                                                                                                                                                                                    |
| Frisia                                        | 690–760 | "Silver coins of one denomination, weighing around 1.2 g" were the money of all the Netherlands about 700–710 (Op den Velde and Metcalf, PDF p. 9); minted there "throughout this period" (_Internet Archaeology_)                                                                                                                                                                                                                                                                                         |
| Denmark, in the minor kingdoms of Scandinavia | 725–799 | Ribe's own were "a local monopoly coinage from c. 725 ce until the change to pennies c. 820/830" ([Birch and others 2026](https://ora.ox.ac.uk/objects/uuid:a3851c94-0804-4ae1-bfcf-55963c002c3f/files/rnc580q34d), p. 1). Lost singly all over the site, so "in common use among the people who lived in the oldest town" (almindelig brug: [Bendixen, _Hikuin_ 11](https://tidsskrift.dk/Hikuin/article/download/151099/193820/333409), p. 35). That they were struck at Ribe is widely held, not proved |

- **Value:** 1.2 g at 93% silver for 675–710 (D). For 711–760, East Anglia's middle stage, 0.80–0.90 g at 60–75% (E), between 1.15 g at 90% and 0.70 g at 7% (PDF p. 16). No value after 760: Ribe's and Northumbria's silver was not found in a source that could be read.
- **East Anglia, 761–799:** the broad penny, as its kings' own coins from Beonna on are found thickly there (_Internet Archaeology_). The app's penny starts in 765.
- **Not done:** the gold shillings of England before 675, in which the laws of Kent set their fines.

**Gold and silver by weight**

- **The Cholas, 907–984 and 1018–1118 (`XAU`).** Under Parantaka I, 30 _kalañju_ of gold lodged with a village assembly, which owed a lamp's ghee daily for it ([Andanallur](https://www.wisdomlib.org/south-asia/book/early-chola-temples/d/doc210249.html)); 60 more from his son in his 30th year ([Tiruvorriyur](https://www.wisdomlib.org/south-asia/book/early-chola-temples/d/doc210275.html)). Later, a fine of 25 _kalañju_ set by a village ([Manimangalam, no. 27](https://www.whatisindia.com/inscriptions/south_indian_inscriptions/volume_3/no_27_manimangalam.html), of the 11th century by its place among the others: an inference), and gold paid to free land from tax on 25 January 1118 ([no. 31](https://www.whatisindia.com/inscriptions/south_indian_inscriptions/volume_3/no_31_to_33_manimangalam.html)). Rajaraja's own coin stays for 985–1017.
- **Funan, 265–499 (`XAG` and `XAU`).** "Its taxes are in gold, silver, pearls and incense" (貢賦以金銀珠香, [_Jin shu_ 97](https://zh.wikisource.org/wiki/晉書/卷097), on 265–420); it traded in "gold, silver and silk" (貨易金銀綵帛, [_Nan Qi shu_ 58](https://zh.wikisource.org/wiki/南齊書/卷58), on 479–502). The years between the two are an inference. Coins follow from 500.

**Notes on the map, without a currency**

- **Makuria, 347–1100.** Ibn Selim al-Aswani, sent there about 975: above the cataracts "no money or dinars are here current", only "mutual exchanges of cattle, slaves, camels, iron and grain"; money served in trade with Muslims below it ([Burckhardt, _Travels in Nubia_](https://www.gutenberg.org/ebooks/71129), appendix III). Dinars are still drawn from 1101 only, as trade with foreigners isn't use among themselves.
- **Scythia:** arrowhead money "circulated widely among the Scythians, Thracians, and Greeks"; its makers are disputed ([Stolyarik 2018](https://numismatics.org/pocketchange/scythians/)). No value was found.
- **The Tuyuhun:** no regular tax, levies on rich households and merchants, and fines in goods (國無常賦，須則稅富室商人以充用焉; 餘則徵物以贖罪, [_Wei shu_ 101](https://zh.wikisource.org/wiki/魏書/卷101)).
- **Northumbria, 791–865:** debased silver, then brass from about 837 ([Moore 2025](https://etheses.whiterose.ac.uk/id/eprint/38329/), pp. 152, 159).
- **The Xianbei:** the sheep's note now says that China paid them in coins, and that no use of these as money is known.

**Weak entries**

- **Sheep, the Northern Yuan and the Tümed: firmer.** The code of Altan Khan, ruler of the Tümed, about 1588, fined a suspect with an earlier conviction three sheep for denying his guilt, then a horse (штраф в количестве трех овец: [Pochekaev 2021](https://mongoloved.kigiran.com/jour/article/download/602/470), p. 13). That is payment in livestock to their own rulers, by a law of their own, 18 years after the span ends. The code itself was not read.
- **Searched without result:** the Oghuz (Kashgari's dictionary on bride-prices), the Rasulid dirham's fineness, Alodia, the Lakhmids, and the Maya before 600, whose earliest tribute in cacao and cloth is still of 691.

**The British Colonial Empire isn't a blank of that size.** The ranking counts only the borders of past states. Most of that land is drawn by today's countries or by regions: Australia, New Zealand, Jamaica, Guyana, Quebec, Nova Scotia, Rupert's Land. What is left is mostly Newfoundland before 1825.

## The weak ones reviewed (2026-12-31, R-175)

The blank share stays at 24.3%: what Wadai, Saba and Qataban fill is about what the Avars give back. The user's rule: a well-supported inference may stand, a vague one may not, and payment from outside isn't use as money.

**Last round's weak entries**

| Entry                              | What was found                                                                                                                                                                                                                                                                                                                                                         | Now                                                                                                      |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Solidi, Avars, 574–626             | [Bollók, _A Century of Gold_](https://real.mtak.hu/138885/1/A%20Century%20of%20Gold.pdf), p. 84: of roughly 6.3 million solidi paid, "fewer than one hundred gold coins minted before 626" come from secure Avar contexts, and a part of the payments never came as coins. R-166 had already left them out                                                             | **Taken off**, with a note in their place                                                                |
| Silver, Medes, 615–551 BCE         | The British Museum calls its share of the Nush-i Jan hoard "[part of a hoard of silver currency](https://artsandculture.google.com/asset/part-of-a-hoard-of-silver-currency/BQF4skKbp5o0oQ)". A search extract of the Metropolitan Museum's page has silver bullion as the primary form of money in Iran before coins; the page itself refused scripts and wasn't read | Kept. It is still one hoard, and Vargyas's reviewer still doubts it                                      |
| Pyu coin, Funan, 500–627           | [Harris and others 2025, _Antiquity_](https://www.cambridge.org/core/product/D230C1E8E1D8F71B8E4E5B7D31885C91/core-reader): more than 500 whole coins and cut fractions from Oc Eo and Angkor Borei, "most likely functioning both as currency and as stores of bullion value"; the design is of about the 5th century, and Funan's sites of the 1st to the 7th        | Kept, and the dates no longer rest on the Pyu cities alone                                               |
| Pyu coin's value                   | The same: "a typical silver purity … of 80–90 per cent"                                                                                                                                                                                                                                                                                                                | **7.65 g in place of 9 g**, which had counted it as pure                                                 |
| Hemp cloth, Unified Silla, 682–935 | The village registers give each of four villages a hemp field of about 1 _gyeol_, whose crop is taken to have gone to the state as cloth ([Encyclopedia of Korean Culture](https://encykorea.aks.ac.kr/Article/E0017433)). They are dated to 695, 755 or 815 by different scholars (search extract of LibreTexts)                                                      | Kept, now on evidence from within the years: a tax in cloth, as in Goguryeo. No price in cloth was found |

**New, dotted**

- **Wadai cotton strip, _tekaki_ (`X-TDT`), 1811–1885.** El-Tounsy (p. 65) has the sultan Sabun, who died in 1811, send him a load of strips "used as money". In 1873 Nachtigal was given 50, worth about 8 Maria Theresa thalers (p. 67), hired six men for four (p. 121), and saw taxes reckoned in them (p. 125). Value: 6.25 to the thaler, D; hardly more than 6 on the market (p. 162), and 10 by his price of milk (p. 161). He says they did the work of a fixed measure "only very imperfectly", as sellers often wanted beads. El-Tounsy's translator notes (p. 165) that trade was by exchange, or priced in enslaved people, and that gold and silver were little used.
- **South Arabian silver unit (`X-YES`), Saba 325–150 BCE, Qataban 325–67 BCE.** About 5.5 g ([CoinWeek](https://coinweek.com/coinweek-ancient-coin-series-ancient-coinage-of-yemen/)); 86.5% silver in the copies of Athens's old owls and 99.7% in those of the new style ([Kirfel and others 2011](https://d-nb.info/1231947721/34), p. 947). D. That Qataban's later coins are of the second group is an inference: CoinWeek says it copied the new style. Qataban's didrachm of about 350–320 BCE (8.38 g) is on another standard, so the start is Saba's.

**Notes only:** the Avars, 574–626; the Hadhramaut, 300 BCE – 305, whose coins were of bronze, with no value found.

**Looked for, not found:** Alodia (nothing on how people paid; a search extract has the southern kingdoms trade by barter, but the page it names doesn't say so); the Kipchaks once more (only the customs of later peoples); the Minaeans' own coins. Heidelberg's journal pages (Zapolska 2017, on the Avars' solidi) are behind a bot check and weren't opened.

## The largest blanks (2026-12-29, R-175)

**Corrected on 2026-12-31** in [the section above](#the-weak-ones-reviewed-2026-12-31-r-175): the Avars' solidi were taken off, and the Pyu coin's value lowered.

The blank share goes from 25.4% to 24.3%. Everything added is dotted, except the first years of Mali's cowries. No free picture was found for the four new currencies.

**New currencies**

- **Korean hemp cloth (`X-KRC`), 244–1391.** Taxes in cloth: from Okjeo to Goguryeo by the 240s (貊布, [_Sanguozhi_ 30](https://zh.wikisource.org/wiki/三國志/卷30)); five bolts from each person in Goguryeo ([_Sui shu_ 81](https://zh.wikisource.org/wiki/隋書/卷81)); cloth, silk, hemp and rice in Baekje ([_Zhou shu_ 49](https://zh.wikisource.org/wiki/周書/卷49)). In Silla's capital a bolt fetched 30 or 50 seok of rice in 654–661 ([_Samguk yusa_ 1](https://zh.wikisource.org/wiki/三國遺事/卷第一)). In Goryeo it was money: coarse cloth was banned in favour of coins until 1002, a bolt was put at 8 mal of rice in 1014, and in 1391 cloth alone was "used as money" ([_Goryeosa_ 79](https://zh.wikisource.org/wiki/高麗史/卷七十九)). Value: 8 bolts to the liang of silver in 1356 (D), and "a hundred and more" to the one-catty silver bottle before that (E). The liang of 40 g is taken from China. Unified Silla, 682–935, is an inference between the two. For 1260–1362 the map has no Goryeo, so today's Koreas stand in.
- **Pyu silver coin (`X-MMP`), 500–832.** "The Piao country uses silver coinage" (_Man shu_, 863), and "gold and silver are made into money, shaped like a half-moon" ([_New Tang History_ 222C](https://zh.wikisource.org/wiki/新唐書/卷222下)). About 9 g; in circulation from the 5th century ([_Lost Kingdoms_, pp. 88–89](https://resources.metmuseum.org/resources/metpublications/pdf/Lost_Kingdoms_Hindu_Buddhist_Sculpture_of_Early_Southeast_Asia.pdf), which doubts that it was money in the modern sense). D, counted as pure. **Funan, 500–627:** 11 whole "rising sun" coins and 68 cut segments from Oc Eo ([Wicks 1985](https://angkordatabase.asia/libs/docs/publications/the-ancient-coinage-of-mainland-southeast-asia/numismatic-ricks.pdf)), who questions whether Funan struck them. The date there is taken from the Pyu coins.
- **Himyarite silver (`X-YEH`), 1–199.** The Raydan series, "early first to late second century CE", 88% silver on average ([Kirfel and others 2011](https://d-nb.info/1231947721/34)); 2–3 g ([CoinWeek](https://coinweek.com/coinweek-ancient-coin-series-ancient-coinage-of-yemen/)). E: weights vary, and half-units of 1.35 g are common. Saba's and Qataban's earlier silver is not done.
- **Cotton strips of Kanem and Bornu (`X-NGK`), 1337–1885.** "Their currency is a cloth that they weave, called dandi", other money being "valued in terms of that cloth" (al-Umari, in [African History Extra](https://www.africanhistoryextra.com/p/a-forgotten-african-empire-the-history)); taxes taken in gabaga in the 17th century ([Dewière 2017, ch. 7, § 50](https://books.openedition.org/psorbonne/30178), after Candotti); at a village market in 1851 people "refused to accept shells … and wanted gábagá" (p. 212), while in the capital the strips were giving way to cowries (p. 311; [Barth, vol. 2](https://www.gutenberg.org/files/76317/76317-h/76317-h.htm)). Value for 1851 only: 180 to 400 to the thaler, D.

**Money the app had, now drawn further**

| Drawn                       | Evidence                                                                                                                                                                                                                                                                                                                                  |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Silver, Elam, 1900–1600 BCE | Fields sold, let and pledged for shekels of silver at Susa, in texts of the Shimashki and Sukkalmah dynasties ([Mirashe and others 2016](https://journals.pan.pl/Content/100593/PDF/FoliaOrientalia%2053-16%2018Mirashe,Niknami,Firouzmandi.pdf))                                                                                         |
| Silver, Medes, 615–551 BCE  | The cut silver of Nush-i Jan, about 600 BCE: "a very first phase of monetary use" for Vargyas, which his reviewer [doubts](https://journals.openedition.org/abstractairanica/39464?lang=en)                                                                                                                                               |
| Silver, Champa, 1280–1433   | Ma Huan: trade in "pale gold of seven parts in ten, or silver" ([_Yingya shenglan_](https://zh.wikisource.org/wiki/瀛涯勝覽)); the _History of the Song_ has the same before 1279                                                                                                                                                         |
| Chinese cash, Liao, 911–982 | "Old coins were not enough", so the state cast its own under Jingzong; Abaoji is said to have used his father's ([_Liao shi_ 60](https://zh.wikisource.org/wiki/遼史/卷60))                                                                                                                                                               |
| Solidus, Avars, 574–626     | 80,000 to 200,000 a year from the empire ([wars](https://en.wikipedia.org/wiki/Avar%E2%80%93Byzantine_wars), [Avars](https://en.wikipedia.org/wiki/Pannonian_Avars)); mostly solidi among the coins in graves ([Somogyi 2017](http://files.archaeolingua.hu/2017O/Upload/Somogyi_E17O.pdf)). What they bought among the Avars isn't known |
| Cowries, Mali, 1337–1351    | Al-Umari has them as money, before Ibn Battuta ([Economics of State Operation](https://www.encyclopedia.com/history/news-wires-white-papers-and-books/economics-state-operation))                                                                                                                                                         |

**Made firmer:** the rupaka `X-INZ`. The Anjaneri plates' [edition](https://whatisindia.com/inscriptions/kalachuri-chedi/kalachuri-chedi-part1/incriptionsofthedynastyoftheharischandra2.html) (Mirashi, no. 31) has now been read: taxes for a temple in 710–711 are "stated in Krishnarājarūpakas". Its fineness is still unknown.

**Notes only, on the map**

- **Dali, 947–1259.** Still no cowries. The _New Tang History_ (222A) gives Nanzhao silk and shells, 16 to a _mi_, and Li Xun is quoted for Yunnan's shells "used as money"; but the _Man shu_ of 864 has silk only, Pelliot doubts the Li Xun quotation, and Zhou Qufei in 1178 has Dali wear shells on armour. The _Yuan shi_ (125) has them as money by 1276.
- **Zhou, 1000–771 BCE.** Prices of 80 and 20 strings of cowries on the Qiu Wei he, and 50 on the Kang ding, where the shells were handed over. No value in metal. Since 2026-12-31 a currency without a rate, `X-CNS`, 1042–900 BCE (the user's decision; R-178).
- **Middle Assyria, 1350–1050 BCE.** _Annaku_, probably lead, in place of silver (Rosa 2011). No rate to silver was found, so no currency.
- **Kazakhs, 1468–1599.** Ibn Ruzbihan has sheep, horses, camels and furs exchanged at Sighnaq in 1509. That is trade in goods, not payment in them, so no sheep.

**Looked for, not found:** the Kimeks (Gardizi has salt given for sable, by outsiders); the Kipchaks and Oghuz (nothing beyond what is recorded; the Cuman article by Lyublyanovics has taxes in kind only from 1577, in Hungary); the Maya before 600 (Baron starts in 691); Lahore's jital by reign; Wadai's cloth; the Tuyuhun (fines "in goods", which goods isn't said). Not opened, as the sites refuse automated reading: Gale, helios.eie.gr, scispace.

## The Deccan and Sri Lanka, and firmer coins (2026-12-29, R-175)

The blank share goes from 25.6% to 25.4%: about 0.35 points were filled, and 0.15 given back for Chu.

**Last round's weak ones**

| Entry                    | What was found                                                                                                                                                                                                                                                                                                                                                         | Now                                                                                                                                                                                         |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Lahore jital `X-PKJ`     | [Album, _Checklist_, p. 178](https://www.stevealbum.com/pdfs/ChecklistOfIslamicCoins3rdEdition2011Free.pdf): "a copper alloy that usually contains a few percent of silver"                                                                                                                                                                                            | **Lowered.** 18% only for 1031–1048; then 3%, or 0.1 g, for "a few percent"; both E. The year 1048, Mawdud's last, is a choice: the collector gives 18% to "the following Ghaznavid rulers" |
| Deccan gadyāṇa `X-INU`   | [Pherū, 1318, v. 59](https://srsarma.in/pdf/mybooks/The_Dravyapariksa_of_Thakkura_Pheru.pdf), p. 62: Singhana's and Mahadeva's gold is 10¼ parts in 12, the Rāmabāṇa coins' 9¾                                                                                                                                                                                         | **3.25 g of gold in place of 3.8 g**, D for 1200–1271 and E for the rest. Pherū gives no weight, so 3.8 g stays from Lakdiva                                                                |
| Chu's gold               | Baoshan slips [103–119](https://zh.wikisource.org/wiki/包山楚簡): the king's officers lend gold by the yi, 7 to 30 at a time, to buy seed (以翟穜), in the year the text dates to [322 BCE](https://www.xinfajia.net/2144.html). [Chinese Wikipedia, 金版](https://zh.wikipedia.org/wiki/金版) holds that the stamped sheets began not much before the 3rd century BCE | **Starts in 322, not 475 BCE.** The earlier start had only a museum's caption                                                                                                               |
| Satavahanas, 125         | [Wikipedia](https://en.wikipedia.org/wiki/Gautamiputra_Satakarni): the victory over Nahapana is put after 71 (Fynes), at 78 (Bhandare) or about 124 (Dhavalikar)                                                                                                                                                                                                       | Kept. By every one of these datings, the restriking had begun by 125                                                                                                                        |
| Bactria's silver `X-AFB` | [Glenn 2016, p. 9](https://hellenisticfareast.wordpress.com/wp-content/uploads/2016/10/glenn-2016-hfe-numismatic-bibliography.pdf): "the results of very few analyses have been published"; nine small coins were tested, the details in an unpublished thesis (Buckley 1982)                                                                                          | Kept at D, counted as pure                                                                                                                                                                  |

- **A false lead:** a search extract gave "18–23% silver" for Ghaznavid coins of 1061 and 1067–8. The text itself (Davidovich, UNESCO's _History of Civilizations of Central Asia_ IV, p. 404) says it of the Karakhanids' coins of Ferghana.

**New, all dotted outside the empire**

- **Indo-Greek drachm (`X-XIG`), 126–78 BCE:** 2.45 g, the "Indian standard" of all the kings after Apollodotus I ([CoinIndia](https://coinindia.com/galleries-apollodotus1.html)); D, counted as pure. The kingdom's later years (50 BCE – 13 CE) stay blank: the last coins were debased by an unknown amount ([Wikipedia, Strato II](https://en.wikipedia.org/wiki/Strato_II)).
- **Krishnaraja's rupaka (`X-INZ`), 550–711:** 29 grains of silver, E, as its fineness isn't known. His coins are found from Salsette to Satara, and the Anjaneri plates of 710–711 still count in "Krishnaraja-rupaka" ([Wikipedia](https://en.wikipedia.org/wiki/Kalachuris_of_Mahishmati), after Mirashi). The plates' own words weren't seen: the [edition online](https://whatisindia.com/inscriptions/kalachuri-chedi/kalachuri-chedi-part1/incriptionsofthedynastyoftheharischandra.html) lacks the passage. Drawn on Maharashtra to 609, then on the Chalukyas of Badami, who held the region after the last Kalachuri record (609–610).
- **Rashtrakutas from 843, the dramma (`X-INC`):** gifts of drammas at Kanheri in 843 and 853–854 for worship, repairs, books and robes, 160 of them lent out at interest ([Brancaccio](https://unora.unior.it/bitstream/11574/237960/1/PDF%20Views%20From%20the%20Black%20Mountain%20-%20The%20Rock-Cut%20Mahavihara%20at%20Kanheri-Krishnagiri.pdf), pp. 79–80; Altekar 1934, p. 372), and 3.2 million given away in 930. That this dramma was the gadhaiyā kind is an inference from Wikipedia, which has that coinage current among the Rashtrakutas. No value before 940. Altekar's 65 grains is a presumption from Greek coins ("we may presume"), so it isn't used.
- **Nummus (`X-XRN`), 395–641:** 7,200 to the solidus by the official rate, D ([Wikipedia](https://en.wikipedia.org/wiki/Nummus)). Drawn on the empire, and on **Anurādhapura, 425–637**: thousands of worn Roman bronzes and local copies, in hoards laid down from the 5th century ([Weerakkody](https://ir.lib.pdn.ac.lk/server/api/core/bitstreams/79c055b5-edfd-4ed5-b4a7-a8ae4a1af9ae/content), pp. 20–22). The end is Codrington's, "probably the first half of the 7th century"; the start is mine, for "well into the fifth century". What they bought there isn't known.

**Left blank:** the Chalukyas after 711 and the Rashtrakutas before 843 (a gadyāṇa is named in 733, but no coin or weight of that time was found); the Eastern Karakhanids (the 47 dirhams to a mithqal of gold in Davidovich, p. 404, are Samarkand's, in the other khanate); the Indo-Parthians (only Numista has a fineness, and it refuses automated reading).

## Coins first (2026-12-29, R-175)

**Corrected the same day** in [the next section](#the-deccan-and-sri-lanka-and-firmer-coins-2026-12-29-r-175): the values of the jital and the gadyāṇa, and the start of Chu's gold.

States that struck their own coins, and were blank. The blank share of the map goes from 26.9% to 25.6%.

**Five new currencies.**

| Currency                | Years       | Value                                                                                       | Source                                                                                                                                                                                                                                                                            |
| ----------------------- | ----------- | ------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Ban liang `X-CNO`       | 336–119 BCE | 0.027 g of gold, 221–207 BCE; 0.0245 g, 206–186 BCE; D                                      | [Wakae 2014](https://ehime-u.repo.nii.ac.jp/record/2000381/files/AN10579404_2014_37-1.pdf), pp. 2 and 9: 576 coins to a liang of gold in Qin's laws, 10,000 to a catty in the early Han's. The start is from [Shiji 6](https://zh.wikisource.org/wiki/史記/卷006): 立二年，初行錢 |
| Bactrian drachm `X-AFB` | 247–127 BCE | 4.03 g of silver, 230–200 BCE; D                                                            | [Wikipedia, Euthydemus I](https://en.wikipedia.org/wiki/Euthydemus_I): a tetradrachm of about 16.13 g, counted as pure                                                                                                                                                            |
| Lahore jital `X-PKJ`    | 1031–1186   | 0.58 g of silver; E                                                                         | [A collector](https://ancient-indian-coins.blogspot.com/2018/05/bull-horseman-jitals.html): 3.2 g, about 18% silver, no assay named                                                                                                                                               |
| Deccan gadyāṇa `X-INU`  | 1015–1351   | 3.8 g of gold; E                                                                            | [Lakdiva](https://lakdiva.net/nupam/maratha1.html): coins of 3.72, 3.8 and 3.88 g; [Wikipedia, Hoysala Kingdom](https://en.wikipedia.org/wiki/Hoysala_Kingdom): 62 grains. No fineness was found, so it may be too high                                                           |
| Crimean akçe `X-UAC`    | 1441–1774   | 2 to the Ottoman akçe in the 1480s (D) and, as paid out, in the 1540s (E); 9–10 in 1570 (D) | Pamuk 2000, pp. 97, 105–106 and 185–186                                                                                                                                                                                                                                           |

- **Ban liang:** solid under the empire and the Han, dotted in Qin before it, which had few coins and used cloth as well (Kakinuma 2014, in the report, section 9). An exercise in the Suan shu shu, buried about 186 BCE, has [315 coins to a liang](https://hpmsociety.tw/wp-content/uploads/hpmletters/hpm3%2811%29.pdf); it is the high end of the range. [Lin Yide](http://www.clegalhistory.org/upload/download/attach/20220303152327.pdf) quotes the Qin slip itself (金一朱直錢廿四, 24 to a zhu), but the site has no https address, so the app cites Wakae.
- **Liang and catty:** Qin's are taken as the Han's (245 g; Peng, p. xl). Wakae says that the weights were the same.
- **Crimea:** Pamuk's table 6.2 heads the row "Crimean akçe in akçes, 9–10". His text has as many as eleven to one Ottoman akçe, so it is read as so many Crimean ones to one. In 1441–1449 it is drawn on today's Crimea, as the map has the khanate from 1450. Its kuruş after 1774 isn't added.

**Areas for money the app had, all dotted:**

- **Chu, 475–224 BCE, gold (`XAU`).** Sheets stamped in squares, broken up and weighed at each exchange (Peng, pp. 73–74); 94–98% gold ([Henan Museum](https://www.chnmus.net/sitesources/hnbwy/page_pc/WeeklySelection/YingYuanGoldCurrency/list1.html)). Peng would have them made only after 241 BCE, as none had then been found in Hubei; the museum lists later finds there, at the old capital, and starts them before the Warring States. The start is that period's.
- **Satavahanas, 125–196, the Western Satraps' drachm (`X-XWS`).** Gautamiputra Satakarni restruck Nahapana's coins (the Jogalthembi hoard, already cited), and his successors struck silver after the Satraps' pattern ([thesis, University of Washington](https://digital.lib.washington.edu/server/api/core/bitstreams/05bb1486-378e-4b3a-a7fd-dd471340f59b/content)). His dates are disputed; 125 is within the latest. Yajna Satakarni, whose reign Wikipedia ends in 196, is the last named as striking silver.
- **Türgesh, 692–749, Chinese cash (`X-CNW`).** Kai yuan coins were used "widely as a means of circulation" in the Chu valley, and the khagans' own coins, from the early 8th century, were cast on their pattern ([Kamyshev 2002, summary](http://www.charm.ru/kamyshev.shtml)).
- **Cholas, 985–1017, the gold kahavanu (`X-XKH`).** Rajaraja's own hold 47–48% gold at 4.3 g, and one type is found only on the mainland ([Lakdiva](https://coins.lakdiva.org.lk/medievalindian/rajaraja_chola_kahavanu_au.html)).

**Notes, not drawn:** Zhao, Wei and Han cast spades, and Qi and Yan knives (Peng, p. xxvi). Nothing read gives them a value in silver or gold. The Satavahanas' lead and copper, 1–124 and 197–223, likewise.

**Left blank:**

- **Chagatai Khanate after 1370, and Moghulistan:** one silver tanga of Kashgar, 1450, is all that was found, in a search extract.
- **Cholas after 1017:** a kasu of Rajendra's holds 28% gold ([Lakdiva](https://coins.lakdiva.org.lk/medievalindian/rajendra_chola_au.html)): one coin.
- **Kakatiyas:** whose the coins are is disputed.
- **To look for:** the fineness of the gadyāṇa and of Bactria's silver; an assay of the Lahore jital (Deyell is said to give about 25%); the Indo-Greeks' lighter drachm, about 2.4 g; prices in spades or knives.

## The to-do list of the blank states (2026-12-28, R-166)

From [the report's section 15](incoming/2026-12-27-R-166-money-in-blank-states.md#15-to-do-what-is-ready-and-what-is-pending), whose sections give the evidence for every area. What carries a value was opened again through a page-fetching tool; most areas rest on what the report's author read, some of it search extracts only.

**Eleven new currencies.** All dotted but the last three.

| Currency                   | Years         | Value                                                          | Source                                                                                                                                                                                                                                                                                                                                                           |
| -------------------------- | ------------- | -------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Gold kahavanu `X-XKH`      | 853–1017      | 1.5–3.3 g of gold; D                                           | [Lakdiva](https://coins.lakdiva.org.lk/medievalgold/kahavanu_omrs.html) for 33–75% gold; [Stephens](https://lakdiva.com/coins/stephens/GraemeStephens_LankaCoins.pdf) for 4.4–4.5 g                                                                                                                                                                              |
| Yuezhi tetradrachm `X-XYU` | 127 BCE–29 CE | 12.9 g of silver, 1–29 CE; D                                   | [MacDowall](https://www.iranicaonline.org/articles/heraus/)                                                                                                                                                                                                                                                                                                      |
| Masud Beg's dirham `X-XMD` | 1271–1317     | 1.68 g of silver; D                                            | [Davidovich and Dani](https://www.yumpu.com/en/document/view/16564758/history-of-civilizations-of-central-asia-v-4-the-age-of-achievement-/395). In 1271–93 dotted in today's Uzbekistan and Kyrgyzstan, as the khanate has no borders of its own yet                                                                                                            |
| Bodo `X-XBD`               | 1571–1699     | 287 g of silver, 1571; D                                       | [The Precious Summary](https://dokumen.pub/the-precious-summary-a-history-of-the-mongols-from-chinggis-khan-to-the-qing-dynasty-9780231556736.html), from Serruys. A horse was five wethers at Urga in 1805 ([Lai 2014](https://www.mh.sinica.edu.tw/MHDocument/PublicationDetail/PublicationDetail_1581.pdf), p. 35). Not drawn on the Dzungars: no price there |
| Sheep `X-XKS`              | 1700–1847     | 31 g of silver, 1827; E                                        | [Levshin 1832](https://vostlit.narod.ru/Texts/Dokumenty/M.Asien/XIX/1820-1840/Levschin/text18.htm), pp. 376, 396; paper roubles are an inference                                                                                                                                                                                                                 |
| Yarkand pul `X-XYP`        | 1635–1756     | 0.75 g of silver, 1700–56; D (0.355 g since 2027-01-01, R-189) | [Shaanxi library](https://www.sxlib.org.cn/dfzy/sczl/wwgjp/qt_5799/201808/t20180806_929563.html): 50 to a tenge, or tael; [Schuster](https://www.orientalnumismaticsociety.org/archive/ONS_241.pdf) for the first named coins                                                                                                                                    |
| Darfur's cloth `X-XDF`     | 1793–1876     | 6.1 g of silver, 1803–11; D                                    | [El-Tounsy](https://www.gutenberg.org/ebooks/79165), ch. IX                                                                                                                                                                                                                                                                                                      |
| Brass at Aksum `X-XBR`     | 1–269         | 5.5 g of silver to the Roman pound; E                          | [Diocletian's edict](https://kark.uib.no/antikk/dias/priceedict.pdf), at Rome in 301; that it was money, from the _Periplus_, § 6                                                                                                                                                                                                                                |
| Dirham of Córdoba `X-XCO`  | 772–1031      | 2.67 and 2.59 g of silver to 886, 2.1 and 1.97 g from 961; D   | [Tonegawa Collection](https://feluses.ucm.es/tone_nota5), on analyses of the 19th century that it calls very few. None for 887–960                                                                                                                                                                                                                               |
| Nabataean drachm `X-XNB`   | 96 BCE–105 CE | 2–3 g of silver under Aretas IV, 1.7 g under Malichus II; D    | [Barkay](https://www.academia.edu/11133189/The_Coinage_of_the_Nabataean_King_Malichus_II_40_70_AD_), p. 111; [Forum](https://www.forumancientcoins.com/catalog/roman-and-greek-coins.asp?vpar=976&pos=102&iop=10&sold=1), after Schmitt-Korte and Price                                                                                                          |
| Macedonian stater `X-XMK`  | 498–336 BCE   | 7.9 g of silver, 413–399; 14.2 g, 356–336; D                   | [Laslett 2020](https://ora.ox.ac.uk/objects/uuid:b07e4257-ccd4-4e82-9d11-0eb4e67824e2/files/dwh246s12d), pp. 163, 188; [Kantarelou and others 2011](https://www.sciencedirect.com/science/article/abs/pii/S0584854711001686)                                                                                                                                     |

**Areas for currencies the app had:** every row of the report's part 2, of its sections 27 to 30 too, but for those below. Bengal's cowrie `X-INW` now begins in 850, with no value before 1669: the Palas and Senas, then beside the sultans' silver, for small purchases, in 1205–1576 ([Deyell 2010](https://econpapers.repec.org/RePEc:sae:indeco:v:47:y:2010:i:1:p:63-106)); that it went on from 1577 to 1668 is an inference.

**Notes:** the Khmer Empire's, Kamarupa's and Sibir's say what coins were found; the Tibetans' ends in 999, and those of the Mongol states in 1570. **Label:** the "Protectorate of the Western Regions" is now "Tarim Basin (Western Regions)".

**Left out, and why:**

- The rows the report calls low: Eastern Ganga (`X-INW`), the Great Seljuks from 1158 (`X-XAD`), the Funj (`XAU`), the Dzungars' bodo.
- The Yenisei Kyrgyz (`X-CNW`) are low.
- The Lakhmids (`X-XSN`): nothing was read on al-Hira itself.
- Mali's cowries from 1337 (`X-MLC`): al-ʿUmari's text has still to be read.
- The ban liang: its official prices are in grain, cloth and labour, and one value can't serve while the coins grew lighter. The other 39 new currencies have no value yet.

## Livestock as a measure (2026-12-28, R-166)

Agreed by the user: conversion through livestock, beside grain and the metals. Three goods, each a head: a sheep (`X-XOV`), cattle (`X-XCT`) and a horse (`X-XHO`), in `scripts/data/sources/livestock.ts`. [The report](incoming/2026-12-27-R-166-money-in-blank-states.md), sections 31 to 37, and its [table of prices](incoming/2026-12-28-R-166-livestock-prices.csv) are the ground for it. Every price below was read again on its page, but for the Ming fair's and Levshin's, read for the bodo and the Kazakhs' sheep.

| When and where                  | Sheep                    | Cattle                           | Horse             | Source                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ------------------------------- | ------------------------ | -------------------------------- | ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Hittite laws, 1650–1500 BCE     | 1 shekel                 | 7–12 shekels                     | 14 shekels        | [DergiPark](https://dergipark.org.tr/en/download/article-file/782107), at 12.4 g; [Fordham](https://sourcebooks.web.fordham.edu/ancient/1650nesilim.asp); D                                                                                                                                                                                                                                                                                                                 |
| Athens, 594 BCE                 | 1 drachma                | 5 drachmas                       |                   | Plutarch, _Solon_ 23; E                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Athens, 440–400 and 377–350 BCE |                          | 40–50; 70–90 drachmas            |                   | [Attic Inscriptions Online](#the-ox-at-athens-in-its-inscriptions-2026-12-31-r-089); D and C                                                                                                                                                                                                                                                                                                                                                                                |
| Han frontier, 1st century BCE   |                          |                                  | 4,000 coins       | [essay on the slips](https://www.jianshu.com/p/2dffb3a89d20); E                                                                                                                                                                                                                                                                                                                                                                                                             |
| Roman Empire, 301               | 400 denarii              | 2,000, and 10,000 a pair of oxen |                   | [the edict](https://kark.uib.no/antikk/dias/priceedict.pdf), at 6,000 to the pound of silver; E                                                                                                                                                                                                                                                                                                                                                                             |
| Dunhuang and Turfan, 742–755    |                          |                                  | 6,900–9,200 coins | [Ding Juntao](https://www.sohu.com/a/618783254_121124715); D                                                                                                                                                                                                                                                                                                                                                                                                                |
| England, 924–939 and 1194       | 5d; 6–10d                | 20–30d; 48d                      |                   | [Curtler](https://www.gutenberg.org/files/16594/16594-h/16594-h.htm); D                                                                                                                                                                                                                                                                                                                                                                                                     |
| Law of Rus, 12th century        | 5 kuny                   | 40–50 kuny                       | 60 kuny, a mare   | [Klyuchevsky](<https://ru.wikisource.org/wiki/Русская_Правда_(Ключевский)>); E, sums owed for theft                                                                                                                                                                                                                                                                                                                                                                         |
| England, 1263–1582, by decade   | 17–92d                   | 74–1,030d                        |                   | [Fitch](https://tudorcook.co.uk/blog/wp-content/uploads/2016/01/Meat-and-Status-R-Fitch-Final-V2.pdf), after Thorold Rogers; C                                                                                                                                                                                                                                                                                                                                              |
| Delhi, 1303–16                  | 10–12 jitals             | 3–4 tankas                       |                   | [Wikipedia](https://en.wikipedia.org/wiki/Market_reforms_of_Alauddin_Khalji), after Barani; E, fixed by the sultan                                                                                                                                                                                                                                                                                                                                                          |
| Golden Horde, about 1333        |                          |                                  | 50–60 dirhams     | [Ibn Battuta](https://www.vostlit.info/Texts/rus5/Battuta_2/text1.phtml?id=12573); D                                                                                                                                                                                                                                                                                                                                                                                        |
| Russia, Nogai horses, 1501–1550 |                          |                                  | 1.5–2 roubles     | [Trepavlov](https://www.reenactor.ru/ARH/PDF/Trepavlov.pdf); D                                                                                                                                                                                                                                                                                                                                                                                                              |
| Nogais, 1557                    | 0.043 roubles            |                                  |                   | [Trepavlov 2016](https://iriran.ru/publications/2602), p. 529; E                                                                                                                                                                                                                                                                                                                                                                                                            |
| Ottoman Empire, 1555 and 1570   | 24–26 and 28 akçe        |                                  |                   | [Kiel 1987](https://isamveri.org/pdfsbv/D007414K/1987/1987_KIELM.pdf); D                                                                                                                                                                                                                                                                                                                                                                                                    |
| Tümed and Ming, 1571            |                          |                                  | 7.7 taels         | as for the bodo; D                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| Cape Colony, 1782–1813, by year | median at auction        | the same                         |                   | [Cape Historical Data Repository](https://github.com/leapstellenbosch/cape-historical-data), CC BY 4.0; C                                                                                                                                                                                                                                                                                                                                                                   |
| Kazakhs, 1827                   | 6.50 roubles             |                                  |                   | Levshin; E                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Southern Russia, 1882           | 3.50 roubles             | 43–55 roubles                    | 55 roubles        | Klyuchevsky, as above; C                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| United States                   | 1867–1970, 2004–05, 2025 | 1867–1970, 1985–2016, 2025       |                   | [Historical Statistics](https://www2.census.gov/library/publications/1975/compendia/hist_stats_colonial-1970/hist_stats_colonial-1970p1-chK.pdf), K 565 and K 569; [Texas A&M](https://agecoext.tamu.edu/wp-content/uploads/2016/06/USLivestock.pdf); USDA [2005](https://esmis.nal.usda.gov/sites/default/release-files/02870v85d/bz60cz79r/2r36v1431/MeatAnimPr-04-28-2005.pdf) and [2026](https://esmis.nal.usda.gov/sites/default/release-files/795793/agpr0226.txt); B |

- **The American sheep were read twice** from the scan, by two rounds of research apart from each other: all 104 years agree.
- **Horses reach no price of today.** They range too far, from a farm horse to a warhorse, so they link old moneys to each other only, as the report advises.
- **Nothing is joined or carried forward.** A result is D at best, and the methods are only ever chosen.
- **Left out for now:** prices whose page could not be read or cited: the Dzungars' and the Han frontier's sheep, Urga's of 1805, Byzantium's, France's and the Ming's of 1405 to the 1430s (the Chinese Text Project asks tools not to read it); the Cape's before 1782, when the app's rix-dollar begins; Virginia's, whose terms of use are unchecked; and what a state paid far above the market.

**Notes on the map:** the Xiongnu, the First Bulgarian Empire, the Kimek-Kipchaks, Ethiopia and the Nogai Horde, each worded to what was read on the page linked. Not done: the Tibetan Empire's and the Northern Yuan's new wording, whose sources would not open, and Scythia's, which has none.

**Iberia and Albania in the Caucasus** (`X-XRD`, `X-XPA`, dotted): reviewed in docs/sensitivities.md. Roman and Parthian coins in Albania by the [National Museum's collection](https://en.wikipedia.org/wiki/Numismatic_Fund_of_the_National_Museum_of_History_of_Azerbaijan); in Iberia, Roman money until the 3rd century by [Dundua 2006](https://phasis.tsu.ge/index.php/PJ/article/download/2204/2163/2644), and both by the report's section 29 and the title of [Sherozia 2002](https://zenon.dainst.org/Record/000645636/Access).

## Novgorod's denga, Pegu's ganza and Laos's silver ingots (2026-12-28, R-166)

Read as search extracts or through a page-fetching tool, not on the page images.

- **Novgorod denga** `X-NVD`, 1420–1478, solid; D. 0.73 g of silver: 0.76 g by the standard of the first ones, at 96%, the fineness of almost all that Sotnikova examined ([Khan 2015](https://nkhan.ru/glava-iz-monografii-denezhnyie-sistemyi-drevney-rusi-i-zolotoy-ordyi-v-kontse-xiii-pervoy-polovine-xv-vv-vzaimovliyanie-i-protivostoyanie/), who cites her; her own work was not read). Range 0.60–0.78 g: 0.63 g ([Numista 353827](https://en.numista.com/353827)) to 0.81 g (Khan, after 1446), at 96%. Russian Wikipedia has about 0.94 g for the first ones, 216 from 204 g, which no weighed coin found comes near. The kuna was given up in 1410 ([HSE](https://publications.hse.ru/en/view/896371109)); what was used from 1400 to 1419 isn't shown.
- **Ganza** `X-XGZ`, 1569–1727, dotted over the Toungoo state; D, one value. Federici in 1569: a viss was worth half a ducat; Fitch in 1586: half a crown or somewhat less; Hamilton in 1727: it passed "all over the Pegu Dominions".
- **Silver by weight** in Lan Xang, 1501–1708, dotted: ingots called tiger tongues, 16th to 18th century ([MoneyMuseum](https://www.moneymuseum.com/en/coins?&id=1308)).

Looked at and not shown:

- **Dali, cowries:** Pelliot finds no sure word of them as money in Yunnan between the 8th century and the Mongols: the _Man shu_ of 864 has silk, and Zhou Qufei in 1178 says it was "in ancient times" ([Notes on Marco Polo](https://dsr.nii.ac.jp/toyobunko/III-2-F-c-104/V-1/page/0560.html.en)).
- **Middle Assyria, silver:** "seldom attested"; another metal, probably lead, took its place ([Rosa 2011](https://ideas.repec.org/a/mul/jrkmxm/doi10.1410-34283y2011i1p111-130.html)).
- **Pala Bengal, cowries:** the everyday money, with no coins struck ([Dutta 2012](https://ir.nbu.ac.in/bitstreams/20b3dc38-dccb-4a8a-92a7-e6afa32394a0/download)), but the app's Bengal cowrie begins in 1669, and no value was found for one so early.
- **Pagan, silver:** only Wikipedia's box says so; no source of its own found yet.

## Bukhara's tanga, and money in Rus', Armenia, Nubia and Bulgaria (2026-12-27, R-166)

One new currency, `X-XSH`, the tanga of the Shaybanid and Janid khans of Bukhara, 1507–1784, solid; D. All of it is from [Davidovich, _History of Civilizations of Central Asia_ V](https://en.unesco.org/silkroad/sites/default/files/knowledge-bank-article/vol_V%20silk%20road_monetary%20systems%20and%20prices.pdf) (pp. 433–450), read through a page-fetching tool, not on the page images.

| Years   | Silver in one | From                                                                |
| ------- | ------------- | ------------------------------------------------------------------- |
| 1507–10 | 5.15 g        | average weight; fineness not given                                  |
| 1511–39 | about 4.7 g   | the standard of 4.8 g, and averages of 4.55–4.7; fineness not given |
| 1583–98 | 4.5 g         | average weight, 1583; pure at Bukhara                               |
| 1605–14 | 4.32 g        | 4.8 g at 90% (table 4)                                              |
| 1615–55 | about 3.36 g  | 4.8 g at 60–80% (table 4)                                           |
| 1680–98 | about 1.14 g  | 4.8 g at 22.5–25% (table 4)                                         |
| 1753–58 | about 0.95 g  | 2.4–3.9 g at about 30%                                              |

No value for 1540–82 (three standards at once), 1656–79 (35 to 70% in turn) and 1699–1752 (the coins of 1708 were melted, and one made into four of 9%).

Known money in more states:

| Currency                                                                                    | Added                                                       | Evidence                                                                                                                                                                                                                                                                                                                                          |
| ------------------------------------------------------------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Grivna `X-RUG`                                                                              | 22 principalities of Rus', 1101–1350, solid, as Novgorod is | [Wikipedia, Money of Kievan Rus'](https://en.wikipedia.org/wiki/Money_of_Kievan_Rus%27): the "coinless period" from the 12th century, in silver bars, to the middle of the 14th; [MoneyMuseum](https://www.moneymuseum.com/en/moneymuseum/archive/coin-catalogue?&id=925)                                                                         |
| Seleucid drachm `X-XSE`, Parthian drachm `X-XPA`, denarius `X-XRD`, Sasanian drachm `X-XSN` | Armenia, 188–78 BCE, 100 BCE–223, 1–259, 224–428, dotted    | [Mousheghian 2019](https://journals.ur.edu.pl/anabasis/article/view/10379): Seleucid, Parthian, Roman and Armenian coins to the end of the first century BCE; [Ashmolean, ROCCAA](https://ashmolean.org/node/1401961): Parthian, later Sasanian, and Roman coins spread after it, to 428                                                          |
| Fatimid dinar `X-EGF`                                                                       | Makuria, 1101–71, dotted                                    | [Khan 2024](https://books.openbookpublishers.com/10.11647/obp.0391.06.pdf): gold dinars of al-Amir, al-Hafiz and al-Adid in letters and deeds from Qasr Ibrim                                                                                                                                                                                     |
| Solidus `X-XRS`                                                                             | the First Bulgarian Empire, 900–1017, dotted                | [Pennas 1990](https://ora.ox.ac.uk/objects/uuid:02e4cf82-a638-4bd2-a45b-09c17c585dc8/files/m60ba62e1abf8adb4f668bd6a86278121): Byzantine coins were "the only currency which existed in the Balkans"; how much they were used is argued over ([Curto Pelle](https://uni-muenster.de/Ejournals/index.php/byzrev/article/download/5887/5999/15690)) |

- **Not shown:** solidi among the Avars, which came as tribute and are found in graves.

## Inner Asia, India and Angkor on the map (2026-12-27, R-166)

No new currency: money already in the app, in more of the states that used it. Dotted unless said. Read as search extracts or through a page-fetching tool, not on the page images.

| Currency                             | Added                                                                                   | Evidence                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ------------------------------------ | --------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Silk `X-XSK`                         | the Rouran, 460–488; the Tibetan Empire, 800–848; Qocho, 860–1000                       | [Hansen and Rong 2013](https://history.yale.edu/sites/default/files/files/VALERIE%20HANSEN%20and%20XINJIANG%20RONG.pdf), p. 286: rugs, carpets and bolts of silk were money together at Turfan, in lists of 460–488; [Hansen](https://history.yale.edu/sites/default/files/files/VH%20BAI%20paper%2009.pdf): "at Dunhuang in the ninth and tenth centuries purchasers exchange silk or grain". The map's borders give Turfan to the Rouran and Dunhuang to the Tibetans, then to Qocho |
| Sasanian drachm `X-XSN`              | the Göktürks and the Western Göktürks, 584–640                                          | Hansen and Rong, pp. 283, 287: at Turfan, in contracts from 584; by 600 they "circulated in large quantities"                                                                                                                                                                                                                                                                                                                                                                          |
| Gujarat gadhaiyā dramma `X-INC`      | the Chaulukyas, 947–1249, solid, in place of today's Gujarat; the Rashtrakutas, 940–989 | Deyell, as for the currency itself; [Wikipedia, Indo-Sasanian coinage](https://en.wikipedia.org/wiki/Indo-Sasanian_coinage): current in states "such as the Rashtrakuta, Chaulukya and Palas"                                                                                                                                                                                                                                                                                          |
| Dinar `X-XAD`                        | the Ghaznavids, 1059–99                                                                 | [Fitzwilliam Museum](https://data.fitzmuseum.cam.ac.uk/id/object/107407): a gold dinar of Ibrahim, Ghazna, 4.93 g; [Baldwin's](https://www.baldwin.co.uk/product/ghaznavid-ibrahim-ah-451-492-1059-1099-ad-gold-debased-dinar) has one that is debased                                                                                                                                                                                                                                 |
| Rice `X-XRI`, silver by weight `XAG` | the Khmer Empire, 1296–97                                                               | Zhou Daguan's visit, by [Ancient History Sites](https://www.ancient-history-sites.com/khmer/context/economy/trade/): rice for small purchases, then cloth, gold and silver for the largest. Khmer inscriptions have no prices in money after the late 8th century ([Lustig](https://www.econbiz.de/Record/money-doesn-t-make-the-world-go-round-angkor-s-non-monetisation/10015382731)), so no longer span is claimed                                                                  |

And in the Cape, Korea, the north and Assyria:

| Currency                                        | Added                                                                                                                                                | Evidence                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ----------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Sterling in southern Africa `X-GBP-ZA`          | the Cape Colony, 1826–85, and Natal, 1846–85, solid, in place of today's South Africa; the Orange Free State and the South African Republic, 1856–85 | [Wikipedia, Transvaal penny](https://www.wikipedia.org/wiki/Transvaal_penny): paper rixdollars circulated "until 1 January 1826 when British currency became the sole legal tender"; [Bergman](https://www.wcnumsoc.com/_files/ugd/3e597b_a6123ba0eea6495d80c2bec5ee01b392.pdf): in Natal British money was legal tender from the start; [Wikipedia, South African pound](https://en.wikipedia.org/wiki/South_African_pound): other authorities' money was "equivalent to sterling" |
| Cape rixdollar `X-ZAR`                          | the Cape Colony by its borders of the time, 1782–1825, solid                                                                                         | as for the currency itself                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| Rice `X-XRI`                                    | Goryeo, 996–1259; Joseon, 1395–1632                                                                                                                  | [World History Encyclopedia](https://www.worldhistory.org/Korean_Coinage/): coins "never really gained wide circulation" before the 17th century, and value was counted in grain, rice and cloth; [Korean study of commodity money](https://journal.kci.go.kr/hksh/archive/articleView?artiId=ART003297782): rice for very small sums, cloth for others. Cloth, which came first, isn't in the app                                                                                  |
| Silver by weight `XAG`                          | Scandinavia, 960–1002; Norway, 866–1045; Iceland, 936–1271                                                                                           | [Wikipedia, Viking coinage](https://en.wikipedia.org/wiki/Viking_coinage): "predominantly a bullion economy"; [Nordic laws](https://dhi.ac.uk/san/nordic/5da46c31b2a5e462270328.pdf), appendix D1: the mark and eyrir of weighed silver, and in Iceland an eyrir of 6 ells of cloth                                                                                                                                                                                                 |
| Silver by weight `XAG`                          | Assyria, 1800–1718 BCE                                                                                                                               | [Erol, _Belleten_](https://belleten.gov.tr/eng/full-text/398/eng): silver was used "especially as a currency" in the texts of Kültepe, about 1972–1718 BCE                                                                                                                                                                                                                                                                                                                          |
| Spanish dollar `X-XSD`, Portuguese real `X-PTR` | the Iberian Union, 1582–1639                                                                                                                         | Spain and Portugal were parts of it                                                                                                                                                                                                                                                                                                                                                                                                                                                 |

- **Not shown:** gold by the zho in Tibet before 1642, whose source gives no first year; the Kazakhs, whose towns had coins of the 16th century from Tashkent and Turkestan, of no currency in the app. For the Xiongnu, the Kipchaks and the Northern Yuan no source for a money was found.

## Two old coins, and more states for known money (2026-12-27, R-166)

Two new currencies, D: a weight, for the years it is given for. Read as search extracts, not on the page images.

| Currency                          | Years        | Silver in one                     | Source                                                                                                                                                                                                                         |
| --------------------------------- | ------------ | --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Indo-Scythian tetradrachm `X-XIS` | 57 BCE–20 CE | 9.6 g, 51–35 BCE, counted as pure | [Berlin](https://smb.museum-digital.de/pdf/object/144991.pdf?lang=en); later debased ([Wikipedia](https://en.wikipedia.org/wiki/Indo-Scythians))                                                                               |
| Western Satraps' drachm `X-XWS`   | 43–409       | 1.9 g: 2.2 g at 80–94%            | [National Museum of Finland](https://www.kansallismuseo.fi/en/digitaalinen-kokoelma/tutkijan-valinta/antiikin-rahoja/lantisten-satraappien-drakma-intiasta), [Bud](https://escholarship.org/content/qt4hf6h077/qt4hf6h077.pdf) |

The Satraps' drachm is solid: "popular as a means of exchange" (Bud). Known money, all dotted:

| Currency                                                          | Added                                                       | Evidence                                                                                                                                                                                                                                                                                                            |
| ----------------------------------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Solidus `X-XRS`, Sasanian drachm `X-XSN`                          | the caliphates, 633–696/7                                   | [Heidemann 1998](https://www.aai.uni-hamburg.de/voror/personen/heidemann/medien/heidemann-iran-1998-merger-ocr.pdf): Syria's gold was the solidus until the reform of 696; [Wikipedia, Islamic coinage](https://en.wikipedia.org/wiki/Islamic_coinage): Sasanian types went on in the east                          |
| Prague groschen `X-CZG`                                           | Lithuania, 1380–1449                                        | [Orbis Lituaniae](https://www.ldkistorija.lt/?p=8707): the foreign coin that "circulated in the Grand Duchy of Lithuania in the 15th century most widely", in number from the end of the 14th                                                                                                                       |
| Zürich gulden `X-CHZ`, Rhenish gulden `X-XRG`                     | the Swiss Confederation, 1425–1779 and to 1600              | Zürich was a member; the Rhenish gulden led until about 1530 and is still found after it ([HLS, Krone](https://hls-dhs-dss.ch/articles/013674))                                                                                                                                                                     |
| Catalan lliura `X-ESB`; Danish and Swedish marks `X-DKM`, `X-SEM` | the Crown of Aragon, 1169–1515; the Kalmar Union, 1402–1525 | Catalonia, Denmark and Sweden were parts of them                                                                                                                                                                                                                                                                    |
| Golden Horde dang `X-XGH`                                         | 1411–94                                                     | [Dema coins](https://dema-coins.com/2021/04/Dang-Golden-Horde.html): dangs of 1311–1494                                                                                                                                                                                                                             |
| Abbasid dirham `X-XAH`                                            | Khazaria, 800–965                                           | [Noonan, _Hikuin_](https://tidsskrift.dk/Hikuin/article/download/151100/193821/333411): dirhams came north "across the Caucasus into Khazaria" from about 800; the end is that of the state                                                                                                                         |
| Chinese cash `X-CNW`                                              | Srivijaya, 750–1293; Johor, 1529–1826; Brunei, 1363–1868    | [Gold and tin coins of the Malay States](https://icomon.mini.icom.museum/wp-content/uploads/sites/20/2019/11/Gold_and_tin_coins_of_the_Malay_States.pdf): brought "in bulk" from the 8th century, the chief money of most of the archipelago; [Wikipedia, Brunei pitis](https://en.wikipedia.org/wiki/Brunei_pitis) |
| Spanish dollar `X-XSD`                                            | Johor and Brunei, 1575–1826; the Funj, from 1699            | [Borneo History](https://borneohistory.net/?p=4779): in Southeast Asia's trade from 1575; [Wikipedia, Funj Sultanate](https://en.wikipedia.org/wiki/Funj_Sultanate): Poncet saw Spanish reals at Sennar in 1699                                                                                                     |

- **To look for:** the fineness of Azes's coins; the Ghaznavids' dirham after 1030 (about 3.2 g, then billon); the Cholas' gold kasu (one of 3.87 g, its fineness unclear); the Rashtrakutas' dramma, known from inscriptions; the batzen, from 1492; gold by the zho in Tibet's early documents.

## Known money in more states (2026-12-27, R-166)

No new currency: money already in the app, shown in more of the states that used it, all of it dotted ("somewhere within"), as none of the sources says how far it reached there. Read through a page-fetching tool or as search extracts, not on the page images.

| Currency                                                                                   | Added                                                                                                                   | Evidence                                                                                                                                                                                                                                                                                                          |
| ------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Portuguese real `X-PTR`, Brazilian real `X-BRS`                                            | the Portuguese Empire, 1619–21 and 1640–1823; the Brazilian from 1747, in place of the later Empire of Brazil's borders | [Lima 2012](https://www.ie.ufrj.br/images/IE/TDS/2012/008_2012_IE_TD_008.pdf): sugar in Brazil was priced in the "Portuguese unit of account (real)" (p. 5), from 1614                                                                                                                                            |
| Rhenish gulden `X-XRG`                                                                     | the German states and the Swiss Confederation, to 1530 there                                                            | [Historical Dictionary of Switzerland](https://hls-dhs-dss.ch/articles/013675): "Leitmünze nördlich der Alpen" from the end of the 14th century; its article [Krone](https://hls-dhs-dss.ch/articles/013674) has it lead until about 1530                                                                         |
| Reichsthaler `X-DEI`, thalers `X-DEN`, South German gulden `X-DES`, Viennese pfund `X-ATP` | the states of the time, in place of today's Germany, Austria and Czechia, to about 1750                                 | as for the currencies themselves                                                                                                                                                                                                                                                                                  |
| Chinese cash `X-CNW`                                                                       | Japan, 1150–1332                                                                                                        | [Wikipedia, Japanese currency](https://en.wikipedia.org/wiki/Japanese_currency): the standard currency "from the 12th to the 17th century"; 1150 is inferred                                                                                                                                                      |
| Nepalese mohar `X-NPM`, Tibetan tangka `X-XTB`                                             | Tibet, 1650–1791 and 1763–93                                                                                            | [Wikipedia, Historical money of Tibet](https://en.wikipedia.org/wiki/Historical_money_of_Tibet): Nepal struck its silver coins "from about 1640 until 1791"                                                                                                                                                       |
| Mughal rupee `X-INM`                                                                       | the Marathas, 1718–1819; the East India Company, 1757–1834                                                              | [Oxford thesis](https://ora.ox.ac.uk/objects/uuid:65060fed-7eaa-4dee-948c-f64c8a59c932/files/m6a53864ee3a8b926e83463a610bec3d3): Maratha rupees "bearing the name of the Mughal emperor"; [CoinIndia](https://coinindia.com/galleries-bombaypresidency.html): the Company's in the Mughal style from 1717 to 1835 |
| Indian rupee `INR`                                                                         | the East India Company, 1835–58, in place of the later Raj's borders                                                    | the unified coinage of 1835 (CoinIndia)                                                                                                                                                                                                                                                                           |
| Netherlands Indies guilder `X-IDG`                                                         | the Dutch East India Company, 1602–1799, in place of today's Indonesia                                                  | as for the currency itself                                                                                                                                                                                                                                                                                        |
| Mesoamerican cacao bean `X-MXC`                                                            | the Maya states, 600–1546, in place of today's Guatemala and Belize                                                     | [Baron 2018](https://core.tdar.org/document/444284/making-change-currency-use-and-social-transformation-among-the-classic-maya): marketplaces and currency "began in the 7th century" in the lowlands                                                                                                             |
| Roman and Byzantine solidus `X-XRS`                                                        | the Visigoths, 426–583                                                                                                  | [Wikipedia, Visigothic coinage](https://en.wikipedia.org/wiki/Visigothic_coinage): their first coins, about 420–440, "imitate those minted in Ravenna by Honorius"                                                                                                                                                |
| Sasanian drachm `X-XSN`                                                                    | the Hephthalites, 474–560                                                                                               | [Wikipedia, Hephthalites](https://en.wikipedia.org/wiki/Hephthalites): Sasanian designs, or countermarked Sasanian coins, from the tribute of 474                                                                                                                                                                 |
| Lydian stater `X-XLY`                                                                      | the Achaemenid Empire, 545–500 BCE                                                                                      | [Wikipedia, Achaemenid coinage](https://en.wikipedia.org/wiki/Achaemenid_coinage): Cyrus "continued to strike Lydia's lion-and-bull Croeseid coinage"                                                                                                                                                             |
| Abbasid dirham `X-XAH`                                                                     | Scandinavia, 800–959                                                                                                    | [Jonsson 2009](https://arkiv.sigtunamuseum.se/wp-content/uploads/2015/03/SD2009KJ.pdf): imported from about 800, "greatly reduced after the 950s"; used by weight                                                                                                                                                 |

- **To look for:** sugar as Rio de Janeiro's legal money from 1614 and Bahia's (Lima, pp. 4–5), which would be a currency of its own; Spanish silver in Brazil (patacas, p. 7); the Prague groschen in Lithuania, which Wikipedia's article does not have; the Swiss after 1530; the Khmer.

## Medieval money for the map (2026-12-27, R-166)

Eight new currencies, for states that the map had without any money, asked for by the user; and the Ethiopian salt bar from 1520. The points are in `older-money.ts`. All are D: a weight, counted as pure metal where no fineness is given, and only for the years it is given for. Read through a page-fetching tool that returns extracts, not on the page images.

| Currency                         | Years     | Metal in one                                                                           | Source                                                                                                                                                                               |
| -------------------------------- | --------- | -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Timurid tanga `X-XTT`            | 1392–1507 | 6.2 g of silver; 5.65 from 1406; 5.15 from 1424; 4.78 from 1490                        | [Ancient History Sites](https://www.ancient-history-sites.com/timurid/context/economy/coinage/), after the _Iranica_                                                                 |
| Chagatai dinar `X-XKB`           | 1318–1370 | about 8 g of silver, 1318–26                                                           | [Noble Numismatics](https://www.noble.com.au/auctions/lot/?id=35595)                                                                                                                 |
| Mongol balish `X-XBA`            | 1218–1312 | 500 mithqals of silver, 2,125 g                                                        | [Yule 1866](https://dsr.nii.ac.jp/toyobunko/III-2-F-b-2/V-1/page/0390.html.en)                                                                                                       |
| Hafsid and Marinid dinar `X-XHF` | 1229–1574 | 4.78 g of gold, 1229–49; 4.75, 1435–88                                                 | one coin each: [CNG](https://commons.wikimedia.org/wiki/File:Abu_Zakariyya%27_Yahya_I_-_Hafsids_AV_Double_Dinar_10000506.jpg), [Berlin](https://smb.museum-digital.de/object/256927) |
| Norwegian penny `X-NOP`          | 1047–1387 | 0.81 g of silver in 1047, 0.27 in 1066                                                 | [University of Oslo](https://www.dokpro.uio.no/umk_eng/tidsreise/1055.html)                                                                                                          |
| Hungarian denár `X-HUA`          | 1020–1325 | about 0.35 g of silver, 1095–1116                                                      | [CoinWeek](https://coinweek.com/world-coins/coins-of-medieval-hungary-part-i/)                                                                                                       |
| German pfennig `X-DEO`           | 962–1400  | 1.25–1.5 g of silver, 983–1050, Saxony's                                               | [Wikipedia](https://en.wikipedia.org/wiki/Otto_Adelheid_Pfennig)                                                                                                                     |
| Javanese massa `X-XMA`           | 800–1299  | 2.4 g of silver in the ninth century; "the quality of the silver quickly deteriorated" | [Wikipedia](https://en.wikipedia.org/wiki/Early_Nusantara_coins), [Fishman](https://www.ma-shops.com/fishman/item.php?id=45217)                                                      |

- **Map, solid:** the tanga under Timur; Norway, where Harald Hardrada's coins were "used and hoarded throughout the country"; Hungary from about 1020, when regular coinage began; the Hafsids and the Marinids; Ethiopia, where salt "in all the country is current as money" (Álvares, 1520–27, chapter 44).
- **Dotted:** the tanga after 1405, when copper took its place in Transoxania and eastern Khorasan; the Chagatai dinar and the balish, in lands mostly of nomads (after 1293 in the Yuan's): the Mongols' silver unit "was not accompanied by a popular circulation of silver items" ([Kim 2023](https://www.cambridge.org/core/books/cambridge-history-of-the-mongol-empire/economic-exchange/4C8D54B19333D2648F55A2DE8FF1BF0D)); the pfennig, which each mint of the Empire had of its own; Java, and Srivijaya from 1000, as coins were first struck in Sumatra in the 11th century.
- **Left out:** single coins' weights of the other Árpád kings (0.19–0.83 g), which vary too much to be a standard; a drachm of gold for six or seven bars of salt at the Ethiopian court (Álvares), as the drachm's weight there is not known.
- **To look for:** the _Iranica_'s "Coins and coinage", which refused the tool; the fineness of all of them; Hóman and Huszár for Hungary; Skaare for Norway after 1066.
- **Still blank for want of evidence read:** the Khmer, whose market took rice, cloth and silver (Zhou Daguan, 1296–97, only for Angkor), Tibet, the Maya, and the steppe peoples.

## Known money, third round, and states without coins (2026-12-27, R-166)

No new currency: money already in the app, in more of the states that used it (`ALSO` in `map-regions.ts`). The evidence, with its quotations, conflicts and what was not found, is in [the report](incoming/2026-12-27-R-166-money-in-blank-states.md); its sections are given here. It was read as search extracts or through a page-fetching tool, not on page images, and none of it is in `pnpm data:citations`.

| Currency               | Added                                                                                      | Evidence                                                                                                                                  |
| ---------------------- | ------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Silver by weight `XAG` | the Pagan Kingdom, 1196–1293; the Toungoo Dynasty, 1649–1750                               | §2: Wicks, pp. 132–154; royal orders in ticals                                                                                            |
| Silk `X-XSK`           | Nanzhao, 850–864                                                                           | §3: the _Man Shu_, by Wicks, pp. 47–48. The years are those about the book                                                                |
| Dinar `X-XAD`          | the Aghlabids, 826–909, solid; the Khwarezmids, 1094–1220, and the Kara-Khitans, 1126–1219 | §5: dated coins; §7: gold in the silver crisis. That the Abbasid dinar stands for eastern gold is an inference, as it was for the Seljuks |
| Dirham `X-XAH`         | the Karakhanids, 991–1045                                                                  | §7. Its silver fell, so its value here is too high towards the end                                                                        |
| Fatimid dinar `X-EGF`  | the Zirids, 1056–1148, solid                                                               | §6: coins in the Fatimids' name                                                                                                           |
| Delhi tanka `X-INT`    | the Bahmanis, 1352–1491                                                                    | §5: 10.5–11 g, against Delhi's 11.2                                                                                                       |
| Grivna `X-RUG`         | Novgorod, 1400–1409                                                                        | §5: the kuna was given up in 1410                                                                                                         |
| Denarius `X-XRD`       | Mauretania, 20 BCE – 42 CE                                                                 | §6: Juba II's coins, 2.90 g                                                                                                               |
| Kārṣāpaṇa `X-INA`      | Anurādhapura, 250 BCE – 1 BCE                                                              | §6. Used longer by one source, but the currency ends there                                                                                |

All dotted unless said. Armenia and Makuria, found here too, are as the section on Bukhara's tanga above has them.

**States without coins.** Grey meant one thing, "money not in the app". Fourteen states now say that they struck no coins, or had none in general use, and how people paid (`STATE_NOTES`), only where a source read says so. `checkMap` fails if a currency is drawn in a state in the years of its note. Wampum isn't drawn for the Haudenosaunee: its use as money was the colonists'.

**Left out of the report's proposals**

- **Bengal's cowries `X-INW`** under the Palas and Senas: the currency starts in 1669, and the map can't draw it earlier until its first year in the catalogue is moved.
- **The new currencies (28, with those found since).** Each needs a catalogue entry, a value and pictures.
- **Notes for the Xiongnu, Uyghurs, Kazakhs, Oirats, Dzungars and Kimek-Kipchaks:** the evidence is of trade across their borders, or of later times. The Dzungars minted copper at Yarkand.

**How it was built.** Without CShapes, the Newberry atlas and the ice, which this session couldn't reach. The builder was run on Cliopatria and Natural Earth, with the other borders read back from the committed files. Before the change it gave the committed areas and timeline exactly for every currency changed here; only those currencies' entries were then replaced. A full `pnpm data:map` should give the same files.

## Silk and rice in Balhae (2026-12-28, R-166)

Balhae (Chinese: Bohai, 渤海; Russian: Бохай) lay in parts of today's China, North Korea and Russia. Korean and Chinese historians each place it in their own country's history; the map takes no side, and names it “Balhae (Bohai)” (the user, 2026-12-28). So it is with “Goguryeo (Gaogouli)”. The user asked for commodity money for it.

Two currencies already in the app are drawn there, dotted, in 705–925, the years of Cliopatria's borders: rice `X-XRI` and silk `X-XSK`.

- **What served as money:** rice, cloth including silk, and the furs of wild and domestic animals. Barter prevailed. Coins of China and Japan were known, but few are found: nine kaiyuan tongbao, a wadō kaichin and a coin of Northern Zhou in north-east China. By [Ivliev 2024](https://ildtistu.elpub.ru/jour/article/download/226/223), pp. 48 and 60–61, after Liu Xiaodong, _Research on Bohai Culture_ (2006), in Russian and read through a page-fetching tool.
- **Its own goods:** the cloth of Xianzhou, the silk floss of Wozhou, the silk of Longzhou and the rice of Lucheng are among those most prized ("顯州之布，沃州之綿，龍州之紬 … 廬城之稻", [New Book of Tang, chapter 219](https://ctext.org/wiki.pl?if=en&chapter=264075), from a search extract). It says that they were prized, not that they were money.
- **Disputed:** a Korean history has millet and cloth as the main money, and perhaps coins; Wei Guozhong treats the question as open ([Wei 1986](https://r.cnki.net/kcms/detail/detail.aspx?dbcode=WWBJ&dbname=WWBJTOTAL&filename=XXTS198601022&v=), from a search extract of its abstract). So grain may have been millet more than rice.
- **Values:** the bolt's are Tang China's, for 725–838. No price from Balhae was found.
- **Not shown:** Chinese cash, as too few coins are found; hemp cloth and furs, which aren't in the catalogue (the [report](incoming/2026-12-27-R-166-money-in-blank-states.md), section 11).

## Thin pages and missing rates (2026-12-28)

**Pages.** An audit of the 381 currencies added since 10 December found 78 with less than 400 characters of text. Longer passages were added from the sources already
cited, each checked against the source again: `X-COA` and others that have only a law or a table stay short.

- **Languages:** the Russian, Chinese, French and Spanish passages for `X-XKS`, `X-XYP`, `X-XDF` and `X-XCO` were marked as English. Each now has its own.
- **Aksumite brass `X-XBR`:** the words quoted from Wikipedia's "Aksumite currency" weren't in the article. Replaced with what it says.
- **Not reached again (the site refused):** Ancient History Sites (`X-XTT`), Encyclopædia Iranica on Heraus (`X-XYU`), Yumpu (`X-XMD`), Academia (`X-XNB`). Their quotations are as they were.

**Hong Kong dollar and Macanese pataca, 1912–15 (C) and 1919–20 (D).** By the silver in the dollar, as in 1895–1911. The US Mint's report for 1921 (p. 138, read on the
page image) gives the value of 371¼ grains of silver as $0.47543 in 1912, 0.46760, 0.42780, 0.40135 in 1915, 0.86692 in 1919 and 0.78844 in 1920. The Federal Reserve's own
table (_Banking and Monetary Statistics_, p. 672) starts in 1916 and has no quotations from January 1919 to May 1921. In 1916–18 the same sum gives 5% and 10% more than the
market's rate, then 2% less (derived), so 1919–20 are D.

**Egyptian pound, 1891–92 (C).** Clio Infra has no figure. The tariff's 97.5 piastres to the sovereign, as for 1885–89. Its 1890 and 1893 are within 1% of it.

**The Siamese baht, 1903–07,** was filled the same day from newspapers of the time: see [R-174](#exchange-rates-for-years-that-lacked-one-2026-12-28-r-174).

**The Heraus coins' date is disputed.** The Yuezhi tetradrachm (`X-XYU`, to 29 CE) has its value in 1–29 CE from MacDowall's article on Heraus. Bracey's
_Kushan Dynasty iv_ (pp. 6 and 11) gives the same coins to the Kushan king Kujula Kadphises, in the "mid-late 1st century", after Cribb (1993), who has about 30–80 CE. If so, the
value belongs to the first Kushan reign, not to the Yuezhi before it. Nothing was changed: the value stays D, and the entry's dates need MacDowall's article read again. The page now quotes
Wikipedia's "Heraios", which gives the same doubt.

**Golden Horde dang `X-XGH`:** Grierson (1999, p. 37) on the Dobruja hoard of 23,000 aspers and 92 sommi was added to its page.

**More passages from Wikipedia** were added to eight thin pages: `X-XYU`, `X-XNB`, `X-XTT`, `X-XIK`, `X-NOP`, `X-SEM`, `X-CHZ` and `X-ETS`. About 110 articles were
tried for some 50 pages. Thirty failed at first, nearly all because Wikipedia limited the requests; asked again ten seconds apart, all answered. They gave passages for `X-XSH`, `X-XMK` and `X-XGH`; several titles have no article.

**The three pages with nothing on their money** were filled from other sources:

- **Masʿud Beg's dirham `X-XMD`:** Biran (2008, p. 35, read on the page image) on the reform of 1271. She has Kebek's coins `X-XKB` too.
- **South Russian rouble `X-RUV`:** Bechhofer (1921, pp. 100 and 209), and Russian Wikipedia's "Юг России". The citations of Bechhofer led to the Internet Archive's
  `in-denikins-russia-and-the-caucasus-1919`, which isn't the book: a later resetting with a mock publisher ("Hen, Rooster & Co."), American spelling and a changed text. They now
  lead to Google's scan of the 1921 edition, at Abkhaz World. All the quotations already used agree with it, pages included. Russian Wikipedia's 150 roubles to the French
  franc at the end of 1919 has no source there, and wasn't used.
- **Primorye rouble `X-RUP`:** Pogrebetsky (1924), whose text was already in hand: the notes ordered in America, and the yen at 1,938 roubles in November 1920 and 1,760 in
  December. The app's rate was the mean of
  June to 9 September only, 78 to the yen. It is now the credit office's average of the market for 6 June to 1 November 1920, 430 to the gold rouble (p. 120), D, with the months from
  June to December beside it. His dated prices, averaged by month, give about 410 to the yen for June to October (derived), so the two agree. Counting November and December, when the
  government no longer paid in the notes, the mean would be about 820. The assembly's finance commission let taxpayers reckon 540 (p. 121). Pages 90, 120 and 121 were read on the
  images: the OCR text misreads 540 as 940. The quotations are in
  [primorye-rouble-1920.csv](investigations/R-096-russia-1917-1924/data/primorye-rouble-1920.csv).

**A second round on the shortest pages.** 54 had less than 300 characters of text. Fifty pages now have more, and 11 are still under 300:

- **Books already in hand:** Kelly's _Cambist_ (`X-MUL`, `X-INQ`, `X-CHZ`, `X-XRP`, `X-MAM`), Chalmers (`X-MUL`, `X-BZC`, `X-DMC`), Peng (`X-XSK`), Kaliński (`X-TRR`), Bolzon (`X-YUL`), Mage (`X-SNG`).
- **Sources already cited, read further:** Slatin on the Mahdi's and the Khalifa's coins (`X-SDM`), the Baroda gazetteer, pp. 354 and 356 (`X-INS`), the 1947 report on Manchuria's
  currencies, pp. 1–2 (`X-CNE`), and Brock, p. 221 (`X-MDT`). The last two were read on the page images, their text layers being poor.
- **Wikipedia,** for the others. A page with less than 400 characters of text now gets a further section of its article whatever its grade (`SHORT_PAGE` in `build-details.ts`):
  the documentation score counts facts, not length, so one-sentence pages could already be graded A.
- **Left out:** Wikipedia's "equal to 1,000 old rubles" for Transnistria's rouble of 1994 (`X-MDK`). The bank's own chronology, which the app uses, has 100.
- **Not reached:** the Shaanxi library's page (`X-XYP`) and dokumen.pub (`X-XBD`) didn't answer. World Bank report EMA-25a (`X-YEM`) has no text layer.

**A third round, on the pages still under 300 characters,** with sources new to the app:

- **Bodo `X-XBD`:** Tyukhteneva (2017), an article on the bodo itself. Its p. 132 has the _Ikh Tsaaz_ of 1640: a bodo is a horse, a cow or five sheep, and a camel is two. That is the
  entry's "five sheep", which had no source on the page.
- **Yarkand pul `X-XYP`:** Klimeš (2004), pp. 111–121: struck from about 1700, 6.3–8.2 g, and exchanged by the Qing at two to the new cash in 1760–62.
- **Uruguay's units `UYI` and `UYW`:** the laws that define them. The UI began by Decree 210/002 of 12 June 2002, at 1 peso on 1 June 2002 (method corrected by Decree 233/002 of 24 June); Law 17.761 of 2004 "creates" it
  again, at 1.2841 on 1 August 2003. That was no reset: the INE's daily series has 1.2839 on 31 July 2003 and 1.2841 the next day. Its averages for June–December 2002 (1.104764) and 2003
  (1.274844) are the app's own.
- **Modenese lira `X-ITC`:** Liganda says that the restored duchy struck no coins, and that the lira it decreed in February 1859 was never issued. This agrees with the entry's picture note. The
  value, by Noback, is that of the money of account.
- **Tanga `X-XSH`:** more of Davidovich. UNESCO's address for the chapter now leads to its home page, so the citations go to the Internet Archive's copy, and "the third stage" is on p. 445, not 444.
- **Aksumite brass `X-XBR`:** the _Periplus_ in Schoff's translation, in place of Wikipedia's extracts from it.
- **Also:** Moldpres on the end of the cupon (`MDC`), and Wikipedia's "Rice broker" (`X-JPS`) and "History of money" (`X-XCT`).

### Six more weak pages (2026-12-28)

- **Timurid tanga:** Clavijo's embassy in Markham's translation (1859), read in the Internet Archive's text layer: tangas scattered over the ambassadors, and a bag of 1,500, "each piece worth two silver rials".
- **Swedish mark:** the Pope's collectors refuse bad coins in 1363 (Edvinsson, p. 80). **Montserrat:** its cut dollars (Chalmers, p. 76). **Moroccan mithqal:** the falus floated from 1862 (Wikipedia, after Pennell).
- **Peso argentino:** _La Nación_ on its highest note, from 100 to 10,000 in two years, and the notes stamped "un austral". **Portuguese Guinea's real:** Liganda on its bank's notes from 1903.
- **Not used:** Carlos Pereira's _La Guinée portugaise_ (1914) has the hut-tax rule, payable in Portuguese money, French coin at 18 centavos the franc or produce; it belongs to the escudo of 1914, not the real.
- _El Cronista_ (2010) says peso argentino notes went to a million in 1983; those were pesos ley (_La Nación_).

### Better passages for 17 weak pages (2026-12-28)

- **From books in hand:** the Haikwan tael (Morse, p. 151: "a purely fictitious and non-existent currency"), Philip II's gold (Hill, p. 9), Japanese notes in Burma (Huff, pp. 85, 105, 110), the Bahamas' wrecks and
  pirates (Chalmers, p. 161), the Prussian mark (Foltz), the horse in Athelstan's time (Curtler).
- **Newly read:** Käthe Kollwitz's diary of 1922–23 (GHDI) and the _Historisches Lexikon Bayerns_ on Berlin's prices, for the Papiermark; the _Financial Express_ on Hargeisa's money market (only its description is
  used: its account of the rate calls a rise a fall); Rapson's British Museum catalogue (1908) on the Jogalthembi hoard, from the Distant Reader's text layer, not the page image.
- **From Wikipedia's articles in hand:** the Hejaz riyal, Zambian pound, Genevan franc, Java rupee, Ragusan perpera, inca, manat and the Tuscan lira of 1859.
- **Still weak:** Montserrat's pound, the Peruvian paper sol, the Timurid tanga, the peso argentino and Portuguese Guinea's real. Wikipedia's API refused new articles (429).

### A reading of every page's History (2026-12-28)

All 646 pages with quoted passages or an added section were read whole, for the order of their texts and for what each passage says.

- **Order:** the article comes first where it introduces the currency, the passages first on the pages in `ARTICLE_LAST`. Passages were put in order of time on 90 or so pages.
- **Taken out:** about 90 passages that were cut off from their subject, about another currency, repeated on the page, or bare lists of denominations.
- **Mended:** cut-off passages quoted again with the words before them (Corinth, Nevis, New York, South Carolina), and superscripts and fractions that plain text loses ("10¹²", "2⅔").
- **Added:** passages on the page's own subject for pages that had none: Iraq's "Swiss dinars", North Korea's revaluation of 2009, Burma's demonetisation, Liberia's $5 coin, Danzig's mark, Trinidad's
  dollar of 1935, Colombia's UVR (Ley 546 of 1999), the massa, the kahavanu, the Indo-Scythian coins and Solon's price of an ox.
- **Contradictions seen, then checked (2026-12-28).** The wrong statements are no longer quoted:
  - _Greek phoenix_, "6 phoenixes = 1 kuruş": it was a sixth of the Spanish dollar (Athens Voice, on the coin's history), which its 3.75 g of fine silver bears out. The changeover from the kuruş used the
    wrong figure, 0.17 kuruş to the phoenix; it is now about 2 (derived: 12.29 kuruş to the dollar in 1828, over 6), tier C. The phoenix's yearly value, by the drachma, was right and is unchanged.
  - _Continental dollar_, "1,000 to 1" in ten colonies' articles: the Funding Act of 4 August 1790 (1 Stat. 140) took the bills "at the rate of one hundred dollars in the said bills, for one dollar in specie",
    now quoted there. The changeover already had 100.
  - _Uzbek sum_, "at par" for the rouble in July 1994: 1,000 sum-coupons to the sum, by the decree the changeover cites.
  - _Chile's gold standard_ of "1885": the conversion law is of 11 February 1895, at 18 pence (Memoria Chilena).
  - _Albania's gold_, sent to Berlin after the Italian invasion: German officials took it from Rome in September 1943 (Bank of Albania, _Historia_, p. 63; the ICJ's Monetary Gold case). The Bank gives 8,062,826.90
    francs, not 300,000.
  - _Solomon Islands dollar_, "following independence" in 1977: independence came on 7 July 1978 (CIA World Factbook, 1990). Those words are left out.

### The Japanese mon and the Oceanian occupation pound (2026-12-25)

The last two catalogue currencies with neither a value nor a link that converts.

- **Mon** (`X-JPC`): Edo's market rate to the gold ryō for 1733 and 1736–1867, C, from Shimbo (1976), "Zeni sōba no hendō, 1736–88 nen", _Kokumin keizai zasshi_ 133 (6), Table 1, column E, pp. 4–5 ([Kobe University](https://doi.org/10.24546/00172002)). It is valued through the ryō's gold.
  The figures are the middle of each year's highest and lowest: "江戸銭相場のばあいは定位金貨と銭貨の交換比率で，金１両につき銭何貫文として表示されている" (p. 3).
  - **What changed:** the mon had no value because its rate floated and no open source of a market rate was known (R-038). R-150 found and transcribed this table. All values were read again on the page images.
  - **Osaka for four years** (1851, 1856, 1865, 1866), which Edo lacks: column C, turned from silver into ryō by Shimbo, D.
  - **R-150's three doubtful years are kept at C.** 1759: the cities' ratio is printed 1.062, not 1.052, and fits. 1761: Table 2's index is misprinted (64.9 for 60.9), and the ratio confirms the rate. 1805: Table 2 confirms Edo's rate; Osaka's column is at fault.
  - **1843–50** is 6,500 throughout, probably an official rate (inference).
  - **1694–1732 and 1734–35, Edo's rate:** the middle of the lowest and highest in [Coin Walk's year table](https://coin-walk.site/J063.htm), which lists 『日本史資料総覧』 (1986, not seen) among its sources. C from 1719, as its 1733, 1736 and 1737 are Shimbo's exactly; D before, as Osaka's prices differ from it by 1–27%.
    **The rates of 1710–18 are for the light _kenji_ ryō of 1710**, so they are valued by its gold: "但新金一兩に付元祿金乾金各二兩也" ([Takekoshi 1920](https://dl.ndl.go.jp/pid/930917/1/116), vol. 8, p. 33).
  - **1605–93, from prices in silver (D):** **derived**, the ryō in monme × the mon to a monme. Cash is Kyoto's in 1605–24 and 1639 ([Iwahashi 1998](https://www.imes.boj.or.jp/research/papers/japanese/kk17-3-1.pdf), Table 1, p. 62, all worn coins) and Osaka's from 1625 ([_Dokushi biyō_](https://dl.ndl.go.jp/pid/1915733/1/398), pp. 755–759). The two agree within about 10% where both have a year, except 1638 (18%), the low mon of 1634–38 included, which Iwahashi puts down to a shortage before the coinage of 1636.
  - **The ryō in silver** is recorded for 1606, 1610–12, 1616–19, 1621, 1645, 1650, 1663, 1669, 1684 and 1693: _Dokushi biyō_, Takekoshi, Coin Walk, the shogun's household's bills in [Suzuki 2023](https://www2.econ.osaka-u.ac.jp/econ_society/dp/2204R2.pdf), and Cocks's diary ([vol. 1](https://archive.org/details/diaryofrichardco01cock), pp. 173 and 234; [vol. 2](https://archive.org/details/diaryofrichardco02cock), p. 101). Other years to 1621 take the nearest; later ones 60, with 56–63.1 as the range. **The Dutch 68 of 1664 on isn't a market price:** "幕府ノ定制ハ金壹兩ニ銀六十目ナリ", the 8 above it being Nagasaki's profit (Suzuki 2023, PDF p. 8).
  - **1622 and 1628, koban changed into cash (D):** 22,648 mon for 6¼ ryō (3,624) and 25,800 for 6¾ (3,822), from a courtier's diary in _Dokushi biyō_, p. 755. Each year is the middle of that and the price in silver (4,125 and 3,275).
  - **1704, 1706–07 and 1712–13, Osaka's rate (D),** from its prices of the Genroku ryō and of cash in silver (_Dokushi biyō_, pp. 760–761).
  - **1336–1598, by weight of gold:** Kamiki (1985), Table 4, p. 126 ([Kobe University](https://doi.org/10.24546/00173513)), D to 1543 and E after. Other years to 1540 take his level: "金１両＝銭3,000文という水準を維持し", and "14世紀においても金１両は，ほぼ銭3,000文であった" (p. 128), E. The ryō is 4.5 monme (4.4 from 1550). **Its fineness (revised 2026-12-28):** 88% to 1572, with 81–94%, and 82% from 1588, with 72.1–94%. No price says how fine its gold was, but gold of the time has been measured. Fourteen gold pieces from Fukuji in Kai, buried between about 1425 and 1600, are 86.1–94.0% by density, on average 88.4% (**derived**; [Yamanashi Prefectural Museum report 8](https://dl.ndl.go.jp/pid/10266664), Table 3, p. 58). River gold from eleven places in Iwate and Miyagi is 83.2–90.5%, on average 88.2% (**derived**; [Iwate Prefectural Museum](https://www2.pref.iwate.jp/~hp0910/kenkyu/data/kenkyu30/no30p13.pdf), Table 1, p. 17). Parting silver from gold is known in Japan only from the 1590s ([Izawa and Nakanishi 2014](https://www.jstage.jst.go.jp/article/isijinternational/54/5/54_1098/_article), p. 1105). The lower limit is the Takeda's stamped coins, 81–83% ([Currency Museum](https://www.imes.boj.or.jp/cm/exhibition/2007/mod/07kosyu.pdf)). From 1588, 82% is still **an assumption**, between that gold and a ten-ryō piece: 73.9% by the Mint's assay ([Kobata 1970](https://doi.org/10.24604/chusei.15_1), p. 6), about 80% by X-ray and 72.1% by tradition ([Kurokawa Institute](https://www.kurokawa-institute.or.jp/pages/69/)), which also has ten ryō as 44 monme.
  - **1593 and 1598 (E):** 3,300–3,600 worn coins to the ryō (_Dokushi biyō_, p. 753); and 10,000, **derived** from 385 monme for 11 ryō and Kyoto's 285.7 mon to the monme.
  - **Left empty:** 1544–48 and most years of 1550–1604; 1607, 1619, 1664–66, 1682–83, 1685–92, 1703, 1711 and 1716. Kyoto's cash prices of 1597 and 1601–03 aren't used, as gold's price then isn't known. No quotation was found. The figures and checks are in [the note on the mon before 1733](investigations/R-038-japanese-ryo/2026-12-25-mon-before-1733.md).
  - **1868–70, 10,200, 10,866 and 10,494 to the ryō (D):** the middle of the highest and lowest Tokyo quotations, as Shimbo takes Edo's, **derived** from Table 373 of _Meiji Taishō kokusei sōran_ (1927), p. 352 ([National Diet Library, image 217](https://dl.ndl.go.jp/pid/1269537/1/217)), "上表は大日本貨幣史に據る". Read on the page image. D, as each year has only a few days.
    1868, by the lunar date: 9,728 (1.25), 10,592 (3.22), 9,800 (7.5), 9,600 (10.17), 8,000 (11.10), 12,400 (12.28); their mean is 10,020. 1869: 12,664, 12,264, 12,364, 12,732 and 9,000, then 10,000 after 25 June. 1870: 10,460 and 10,528. 1871: 10,976, 11,264 and 10,176, so the market stood a little above the official 10,000 used from that year.
    The quotations are for 100-mon coins; Bunkyū coins stood at 12,320 and 12,400 in 1868. Osaka in 1868 gives about 10,070 in January and 11,640 in May (its silver price of gold over that of cash), and 10,430–10,730 in August.
  - **Two checks:** the _Chūgai shinbun_ of 15 May 1868 has "今日天保錢金一兩に付十貫九百三十二文、文久錢は十四貫二百文", and says cash was falling daily ([_Shinbun shūsei Meiji hennenshi_ 1](https://dl.ndl.go.jp/pid/1920323/1/51), p. 40). The Yokohama daily's first issue has 10,348 on 28 January 1871 ([Coin Walk](https://coin-walk.site/J090.htm)).
  - **The official rate of 1869:** "天下一般銭相場、金一両ニ付十貫文ニ、御定ニ相成候間" ([_Dajōkan nisshi_, Meiji 2, no. 81](https://nisshifull.boshinjls.net/m20081/), 17 August 1869), an event. It wasn't kept to: the order of 2 November ([no. 104](http://nisshifull.boshinjls.net/m20104/)) complains of "私ノ相場".
  - **1871–91, 10,000 to the yen (C):** the order of 1869, and one ryō to the yen in 1871: "新貨条例は1両を1円としたから、1円＝鉄銭10貫文となり" ([Fujimoto 2022](https://www.postalmuseum.jp/publication/research/research_13_07.pdf), p. 72, note 34). It ends in 1891, as the app's mon did already.
  - **The link to the yen was 1,000 and is now 10,000.** 1,000 is right for a copper _coin_ of 1 mon, not for the unit of account. By the tariff of 28 January 1872 (Dajōkan proclamation 658) the coins of 1, 4, 4 (Bunkyū) and 100 mon were 1, 2, 1½ and 8 rin, so 10, 20, 15 and 80 mon.
    These, and their values of June 1868 (12, 24, 16 and 96), are now units of the mon. The proclamation is cited from [Coin Walk](https://coin-walk.site/Z025.htm), which has it from a magazine of January 1872; its own text wasn't found online.
  - **The coins outlived 1891:** the 100-mon coin passed until 1896 and the iron coins until 1897 (Coin Walk). The rest ended with all money under a yen on 31 December 1953 ([Law no. 60 of 1953](https://www.shugiin.go.jp/internet/itdb_housei.nsf/html/houritsu/01619530715060.htm), article 3).
  - **Not used:** Kobe's Early Modern Database, whose terms forbid changing or passing on its data. Medieval figures (R-150, MON.md) are single accounts in uncertain weights.
  - **Against silver:** 1,000 mon of 1840 make 14.8 monme by the two coins' metal, against 9.08 in Osaka's market, as silver coins passed above their silver. The ryō has the same gap.
  - **Terms:** in copyright, open access, no licence stated; figures cited as facts.
- **Oceanian occupation pound** (`X-XOP`): par with the Australian pound in 1942, C, from Schuler's _Tables of modern monetary history: Australia_ (Nauru and Kiribati): "Oceanic shillings were substituted for Australian pounds at 20 Oceanic shillings = 20 Australian shillings". It was thought to have no source; the page was cached, but not searched for this.
  - **The yen:** "2 Japanese Oceanic shillings" to the yen, officially from 1943 (after Bányai 1974, p. 8, not read), is an event, not a rate: the yen has no rate for 1942–45. 10 yen to the pound at the yen's rate of 1941 is about $2.34, against $3.23 by the Australian pound.
  - **1942 only,** as for Burma's and Java's notes. The peg to the yen ran to 1945, but nothing found says what the notes bought.
  - **Not found:** a market rate, prices, or any redemption. Searched: Huff (2020), Wong (2025), the library's index and the web. The Australian archives' war-claims files are unread.
  - **Its places (the user's decision):** Guam, Palau, Micronesia and the Northern Marianas are taken off the list and the map. Wikipedia names them, but they used the yen. Guam: the Japanese "made Japanese yen the only valid currency" ([US National Park Service](https://www.nps.gov/articles/000/currency-on-the-world-war-ii-home-front.htm)), and Schuler agrees.
    The other three were Japan's from 1914: a US directive of December 1943 for the mandated islands provides only for "Japanese yen currency" ([FRUS 1944, vol. V, no. 1183](https://history.state.gov/historicaldocuments/frus1944v05/d1183)); Schuler has the yen too, but "no specific information". No banknote catalogue was seen.
  - **After the war:** Wikipedia has it "replaced by the Australian pound or the US dollar depending on the territory", without a rate, so no link says so.

## Fourteen currencies from the collectors' catalogues (2026-12-28, R-171)

The [scan of the collectors' sites](investigations/R-171-collector-sites/REPORT.md) found currencies the app lacked. The twelve strongest gaps are now filled, at the user's request, as fourteen new entries; the [handoff](investigations/R-171-collector-sites/HANDOFF.md) has every rate, link and source.

- **Added:** Yemen's silver riyal, Algeria's budju, the Mahdist dollar, China's customs gold unit and Northeast yuan, Okinawa's B yen, the livre of the Isles of France and Bourbon, the Azerbaijani rouble, Armenia's two roubles, the Tuvan akşa, the West Irian and Riau rupiahs, and North Vietnam's first đồng.
- **Extended:** the Yemeni rial from 1964 (market rates to 1972 from the World Bank, then the UN's), and Yemen's prices from 1972 (the World Bank's reports of 1978, 1989 and 1992: Sana'a, then the northern towns).
- **Corrected:** the đồng of 1951 replaced ten old ones, not a hundred; the 26 rials to the South Yemeni dinar are now cited to the IMF.
- **Years without a source are empty.** Nothing is joined across them: the Northeast yuan has no rate for 1945, for example.
- **Rough by nature:** the Caucasian roubles lost most of their value within each year of 1920–22. Their notes give the date of each rate and the range.
- **Terms:** no terms of use were found for the archives of Okinawa and Taiwan, the Georgian parliamentary library or the reports held by archive.org. Their figures are cited as facts, with short quotations.
- **Numista** was used through its API to look up names only. Nothing of its catalogue is stored.

## Indonesia's rupiah in 1963–64 (2026-12-28, R-172)

The app had the official 45 to the dollar for 1963 and 198.75 for 1964, from Reinhart and Rogoff. Their monthly figures keep 45 to March 1964 and have 250 from April, so they miss the 315 that applied in between.

| From        | Rupiah per US$ | What it applied to                                                                    | Source                                                                                                                                                                                                                               |
| ----------- | -------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1959-08-25  | 45             | the official rate, on paper to 1965                                                   | IMF, _Annual Report_ 1960, p. 130                                                                                                                                                                                                    |
| 1963-05-27  | 315            | exports, services, and imports of the most needed goods                               | [Perpres 5/1963](https://pasal.id/peraturan/perpres/perpres-no-5-tahun-1963), articles 1, 2 and 7 (45 + 270); [_International Commerce_](https://archive.org/details/sim_international-commerce_1963-06-24_69_25), 1963-06-24, p. 22 |
| 1963-05-27  | 540 and 810    | other imports: less needed goods, and luxuries, before duty                           | the same page                                                                                                                                                                                                                        |
| 1964-04-17  | 250            | exports and imports, before the exporters' certificates                               | [Perpres 13/1964](https://peraturan.bpk.go.id/Read/73359/Perpres%20No.13%20Tahun%201964.pdf), articles 1 and 6; [Perpu 5/1964](https://peraturan.bpk.go.id/Read/43185/PERPRU%20No.%20005%20Tahun%201964.pdf), articles 1 and 5       |
| 1964, April | 520            | visitors and diplomats; exporters in all (250, and a fifth of their dollars at 1,350) | [_International Commerce_](https://archive.org/details/sim_international-commerce_1964-05-25_70_21), 1964-05-25, p. 20                                                                                                               |

- **Used at first, replaced the same day (next section):** the visitors' rate, which is also about what exporters made. By days, 1963 is (146 × 45 + 219 × 315) / 365 = 207, and 1964 is (107 × 315 + 259 × 520) / 366 = 460.1 (both derived). The start of 520 is taken as 17 April, the decrees' date; the magazine gives no day.
- **Why not 250 for 1964:** the decree's own explanation says the 250 and the certificates belong together, and that 315 was already far too low for exporters.
- **Checks:** the US Treasury reckoned at 315.0 on 30 June 1963, and went from 314.6 to 516.9 on 23 April 1964 ([amendment](https://www.govinfo.gov/content/pkg/GOVPUB-T63_100-3465e27acacbf9fdf8a34d53fa976aac/pdf/GOVPUB-T63_100-3465e27acacbf9fdf8a34d53fa976aac.pdf)). The IMF kept its own books at a provisional 315 on 30 April 1964 and 1965 (_Annual Reports_, pp. 152 and 146).
- **Tier D for both,** as before: on the parallel market a dollar cost about 1,460 in 1963 and 3,000 in 1964 (Reinhart and Rogoff's monthly figures, averaged), seven times as much.
- **Weak point:** before 27 May 1963 exporters also had certificates. The magazine says 350 with every incentive was "almost 40%" more than before (1963-09-23, p. 27), so about 250 (derived). The official 45 is kept for those months, as for 1959–62.
- **Read how:** the magazine on page images; the decrees in the text layers of the government's and pasal.id's copies.
- **Not read:** "Multiple Exchange Rates: The Indonesian Experience" (IMF _Staff Papers_, 1966), behind a human check; Perpres 6/1963, on imports, behind a sign-in.

## Indonesia's rupiah in 1963–66 (2026-12-28, R-172)

This replaces the figures of the section above and extends them to 1966. The app had Reinhart and Rogoff's official rates for 1965 (1,062.5 old rupiah) and 1966 (10 new), at which little was paid.

The rates are column 1 of table 5.10 in Pitt, "Alternative trade strategies and employment in Indonesia" (1981), [p. 201](https://www.nber.org/system/files/chapters/c8734/c8734.pdf): the yearly average a dollar of rubber exports earned, "summing the values of all trade policy instruments", certificates, retained dollars, taxes and premiums included (p. 200).

| Year | Before R-172 | First pass | Used now | Free market (Pitt, column 4) | Unit       |
| ---- | ------------ | ---------- | -------- | ---------------------------- | ---------- |
| 1963 | 45           | 207        | 320.55   | 1,456                        | old rupiah |
| 1964 | 198.75       | 460.07     | 788.35   | 3,004                        | old rupiah |
| 1965 | 1,062.5      | –          | 2,683    | 14,083                       | old rupiah |
| 1966 | 10           | –          | 36       | 105.67                       | new rupiah |

- **Why rubber:** Pitt calls its rate "an adequate proxy for an average EER, weighted by the value of exports" (p. 200). Rubber was about 57% of exports other than minerals in 1950–69.
- **What was wrong with 460:** it took the 520 of April 1964 to hold to December. The certificates (SPP) went from 1,350 to 5,000 to the dollar by late November ([1965-01-18](https://archive.org/details/sim_international-commerce_1965-01-18_71_3), p. 34). With a fifth of the dollars in certificates that is 520 rising to 1,250, and about 758 for the year (derived, a straight line between the two dates).
- **1965:** certificates sold privately at 6,750 at the end of April ([1965-07-05](https://archive.org/details/sim_international-commerce_1965-07-05_71_27), p. 25). [Perpres 20/1965](https://peraturan.bpk.go.id/Read/73335/Perpres%20No.20%20Tahun%201965.pdf) abolished them on 21 December and paid 9,750 on top of the 250: 10,000 old, or 10 new. It is now a dated event for `IDR`.
- **1966:** the surrender rate stayed at 10. Exporters also got bonus certificates ([Perpres 4/1966](https://peraturan.bpk.go.id/Read/73302/Perpres%20No.%204%20Tahun%201966.pdf), in force 11 February), worth about 75 to the dollar on 9 June ([1966-07-18](https://archive.org/details/sim_international-commerce_1966-07-18_72_29), p. 34) and 120 to 130 in October ([1966-11-07](https://archive.org/details/sim_international-commerce_1966-11-07_72_45), p. 25).
- **Weak point, 1965:** the certificates alone give about 1,600 for the year (derived), not 2,683. Pitt also counts the dollars exporters could keep, which explains it (next section); his 1977 thesis, with the working, was not read.
- **Tier D for all,** as the free market's rate was three to five times as high.
- **Other rates for 1966, not used:** the US Treasury reckoned at 35.80 on 31 March, 95 on 30 June and 122 on 30 September and 31 December ([reports](https://www.govinfo.gov/content/pkg/GOVPUB-T63_100-b8e9fea1b3806032f899251fd40bb96f/pdf/GOVPUB-T63_100-b8e9fea1b3806032f899251fd40bb96f.pdf)). They are rates for its own accounts, near the free market's.
- **Neighbouring years:** 1962 and 1967 were changed later the same day (next section).
- **Read how:** Pitt's table and the decrees on screen in a browser, at zoom; the magazine and the Treasury's reports on page images. Pitt's price-adjusted index (column 3) agrees with columns 1 and 2 to within 1% for 1963–67.
- **Not used:** Grenville's thesis (Australian National University, 1976) gives free-market averages for these years. Woo and Nasution's table 2.1a prints 235 for 1965–67, from the IMF, without allowing for the new rupiah.

## The rupiah in 1962 and 1967, and a check on 1965 (2026-12-28, R-172)

| Year | Was    | Now    | Unit       | What it is                                                            |
| ---- | ------ | ------ | ---------- | --------------------------------------------------------------------- |
| 1962 | 45     | 136.50 | old rupiah | Pitt's average for rubber exports, as for 1963–66                     |
| 1965 | 2,683  | 2,683  | old rupiah | unchanged, now checked                                                |
| 1967 | 149.58 | 135.21 | new rupiah | the central bank's certificate (B.E.) rate, the mean of twelve months |

- **1962:** from 5 March exporters could sell certificates (SIVA) for 15% of their dollars to the highest bidder ([GATT BOP/26](https://www.wto.org/gatt_docs/English/SULPDF/90360133.pdf), p. 3). That is why the measure changes here and not earlier. In 1961 Pitt has 40.50, the official 45 less a 10% export duty (the same paper, p. 1), so 45 stays for 1959–61.
- **1967, what was wrong:** the BIS has 137 for every month from January to July, and the World Bank's 149.583 is the mean of its twelve months. The central bank had 94 in January and 105 in April ([World Bank AS-143a](https://documents1.worldbank.org/curated/en/341901468266149276/pdf/multi0page.pdf), table 43; also [AS-132, vol. 2](https://documents1.worldbank.org/curated/en/157251468260113447/pdf/multi0page.pdf), table 52). July's rate had been carried back.
- **1967, months:** 94, 97, 112.5, 105, 139, 137, 137, 143, 147, 150, 163, 198, each for one day in mid-month. They replace the BIS's in the monthly data, and the app now offers the months of 1967, by rate only, as it has no monthly prices for that year. With the BIS's own August to December the year would be 138.1 (derived).
- **1967, why this rate:** the report calls it "the basic rate for foreign trade operations". From 1967 it could be bought openly, so it is used instead of what exporters kept after tax. The free ("D.P.") rate averaged 149.6, which matches the World Bank's figure by chance.
- **1967, exporters:** they earned less, 103.38 (Pitt). Before 28 July part of their dollars was taken at 10, and after it a quarter was taxed (AS-132, vol. 2, tables 35 and 36). So 1966 and 1967 are not on quite the same measure.
- **A check on Pitt's method (derived):** the share of rubber's earnings that came from dollars above the official check price, rebuilt from table 43 and Pitt's margins (table 5.8, p. 197), is 31.9, 41.8, 19.5 and 12.8% for the quarters of 1967. Pitt prints 31.9, 42.1, 19.9 and 12.9%. The year rebuilds to 97.8, against 103.38.
- **1965, January to June (derived):** 250, a fifth in certificates at about 5,950 and 6,750, and Pitt's shares for the dollars exporters could keep (50.4 and 42.5%), give 2,200 and 2,240. That implies the kept dollars sold at about 4,500 and 4,900. Visitors' dollars, sold on the same market, fetched 4,250 in March ([1965-03-29](https://archive.org/details/sim_international-commerce_1965-03-29_71_13)).
- **1965, July to December (derived, weaker):** there are no certificate prices. If kept dollars went on fetching 51% of Reinhart and Rogoff's parallel rate, as in January to June, the quarters are about 2,240 and 4,290, and the year about 2,740. Pitt has 2,683. The 1,600 from certificates alone left the kept dollars out.
- **Tier D for all three:** the free rate was over five times as high in 1962 and 1965, and prices more than doubled in 1967. The months of 1967 are C.
- **Read how:** table 43 and AS-132's table 35 on page images; tables 36 and 52 and the GATT paper in their text layers.
- **Other rates for 1967, not used:** the US Treasury reckoned at 122 on 31 March and 30 June, and 179 on 31 December ([reports](https://www.govinfo.gov/content/pkg/GOVPUB-T63_100-0f6bf56c53116165b41c6ac230f1d518/pdf/GOVPUB-T63_100-0f6bf56c53116165b41c6ac230f1d518.pdf)).

## Exchange rates for years that lacked one (2026-12-28, R-174)

The rates are in `sources/gap-years-r174.ts`, with a verbatim quotation for each. Yearly figures made from other figures are derived. Figures were read on page images unless marked "text layer".

| Currency | Years         | Rate                                                                      | Tier                             | Source                                                                                                                                                                                                                   |
| -------- | ------------- | ------------------------------------------------------------------------- | -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `THB`    | 1903–07       | 18.67, 18.03, 17.24, 15.34 and 13.91 to the pound                         | C; 1905 D                        | [_Hong Kong Telegraph_](https://archive.org/details/NPTG19060323), 1906-03-23, p. 5; _Board of Trade Journal_, 1907-12-26, p. 627; [_Japan Times_](https://archive.org/details/japan-times-1909-12-11), 1909-12-11, p. 5 |
| `SAR`    | 1929–38       | riyals to the gold pound: 10, 10, 14.1, 18, 22, 23.5, 19.5, 19.25, 20, 22 | C; 1929–31, 1935 and 1938 D      | British Legation, Jedda, in [FO 406/68–77](https://archive.org/details/eastern-affairs)                                                                                                                                  |
| `SAR`    | 1939–45       | 3.22, 3.21, 3.33, 3.71, 3.33 (as before), 3.33 and 3.08 to the dollar     | C; 1940, 1941 and 1945 D; 1943 B | [_Middle East Journal_ 1(2)](https://archive.org/details/sim_middle-east-journal_1947-04_1_2), pp. 171–173; the US Legation's telegram of 1943-06-22                                                                     |
| `SAR`    | 1946–51       | 3.77, 3.99, 4.27, 4.40, 4.46 and 3.70 to the dollar                       | B                                | Young, [_Middle East Journal_ 7(3)](https://archive.org/details/sim_middle-east-journal_summer-1953_7_3), table III, p. 368                                                                                              |
| `X-IRQ`  | 1913, 1915–20 | krans to the pound: 54.4; 61.4, 43.5, 32.5, 27.75, 26.25 and 29.9         | C                                | Spalding (1924), pp. 149–150; [_The Near East_](https://archive.org/details/neareast1919julytodec), 1919-08-29, p. 234, and weekly in 1920                                                                               |
| `X-OTL`  | 1915          | the gold lira, $4.40                                                      | C                                | Giraud & Co. in _The Near East_, 1919-07-11, p. 51                                                                                                                                                                       |
| `X-OTL`  | 1916–18       | paper to the gold lira: 1.54, 3.65 and 4.54                               | D                                | Pamuk (2005), table 4.4, p. 129                                                                                                                                                                                          |
| `X-OTL`  | 1919–20       | 365 and 433 piastres to the pound                                         | C                                | _The Near East_, 1919-07-11, p. 51, 1919-12-12, p. 680, and weekly in 1920                                                                                                                                               |
| `X-BCF`  | 1915–18       | 25.50 to the pound                                                        | B                                | National Bank of Belgium, [_Bulletin_](https://www.nbb.be/doc/ts/publications/economicreview/1952/1952.06.01-bull.pdf), June 1952, p. 317                                                                                |
| `X-INO`  | 1951–59       | 7 to 6 Indian rupees                                                      | C                                | Wikipedia, "Hyderabadi rupee"                                                                                                                                                                                            |
| `X-INL`  | 1945–49       | 1.018 to the Indian rupee                                                 | B to 1947, then C                | [_Travancore Administration Report_](https://archive.org/details/pli.kerala.rare.42602) for 1946–47, p. 5                                                                                                                |

- **Siam:** the averages are for Siam's years, April to March, so a calendar year is a quarter of one and three of the next. None was found for 1905–06; the government's 16 to the pound took effect in January 1906.
- **Corrected, the riyal in 1933:** from 4.50 to 3.60 to the dollar (C). The Statesman's Year-Book of 1934 calls 23 in December 1933 a rate for the pound _sterling_. The Legation has about 21 to the _gold_ pound in 1933 (FO 406/71, p. 77) and 22 to 25 in 1934, so the 23 was for the gold pound too. As the app has no gold price for 1933, the gold pound is taken at 124.21 French francs, which kept their gold value.
- **The riyal in the war:** 1943 and 1944 have the official 30 cents. In the market a riyal was worth about 50 cents in 1943, as coins were scarce. The rate a pilgrim or merchant met was the market's; the oil company and the legations had the official one. In 1940 a sovereign cost 36 rupees in Jidda against 29 elsewhere (FO 406/78, p. 134), so 1940 and 1941 are estimates.
- **Persia in 1915:** the Legation kept to 54 for the year to March 1916; Spalding's dated quotations run from 54½ to 69. The quotations are used. In 1919 a bank reckoned 30 by the end of October (text layer), against the Legation's 26.
- **The Ottoman lira of 1915–20 is the paper one.** Giraud's premiums on gold (95% in December 1916, 525% at the end of 1917, 470% in 1918) are higher than Pamuk's for 1917–18; Istanbul's are used. For 1920, Smyrna's letters go to May and London's weekly table from June.
- **The quotations of 1919–20** are in [near-east-1920.csv](investigations/R-174-missing-rates/data/near-east-1920.csv) and [smyrna-1919-20.csv](investigations/R-174-missing-rates/data/smyrna-1919-20.csv), most from the text layer. Nine of the 26 weekly tables and four of Smyrna's figures were read on the page: the text layer had every one right but for a figure it left out.

**A second pass, the same day.** Filled:

| Currency | Years                                       | Rate                                                                 | Tier           | Source                                                                                                                                                                                                                                                                               |
| -------- | ------------------------------------------- | -------------------------------------------------------------------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `X-IRQ`  | 1886–89, 1891, 1893                         | krans to the pound: 33.5, 33.7, 33.9, 33.25, 34.75 and 47            | C; 1887 D      | [_Statesman's Year-Book_ 1896](https://archive.org/details/statesmansyearbo1896londuoft), p. 814                                                                                                                                                                                     |
| `X-IRQ`  | 1895–96                                     | 51.5 and 51.1 to the pound                                           | C; 1896 D      | [Consular reports nos. 1671 and 1662](https://archive.org/details/diplomaticconsul1657grea) (1896), pp. 10 and 3                                                                                                                                                                     |
| `X-IRQ`  | 1827–33, 1835–41, 1843, 1849–50, 1855, 1865 | the middle of Clio Infra's nearest rates                             | D              | derived                                                                                                                                                                                                                                                                              |
| `X-OTL`  | 1845–48, 1851–52, 1854, 1865–67, 1872       | the same                                                             | D              | derived                                                                                                                                                                                                                                                                              |
| `X-INO`  | 1868–77                                     | to 100 Indian rupees: 116.9 to 1875, 114.8 in 1876, 115.4 in 1877    | C; 1874–75 D   | [Resident's administration reports](https://archive.org/details/india.history.resource.108167), 1873–74, p. 95, and 1876–77, pp. 76 and 84                                                                                                                                           |
| `X-INO`  | 1878–1903                                   | 116.9 to 1892, 122 in 1893–94, 119.5 to 1898, 116.9 to 1903          | D              | [_Modern Hyderabad_](<https://en.wikisource.org/wiki/Modern_Hyderabad_(Deccan)/Chapter_17>), p. 142; [Mines report](https://archive.org/details/india.history.resource.108642) 1894, p. 61; [_Bombay Gazette_](https://archive.org/details/india.history.resource.21018), 1904-11-21 |
| `X-RSN`  | 1868–72                                     | par with the French franc                                            | 1868 D, then C | [Gnjatović (2015)](https://www.casopisbankarstvo.rs/Portals/0/Casopis/2015/2/UBS-Bankarstvo-2-2015-Gnjatovic.pdf), p. 27                                                                                                                                                             |
| `X-REF`  | 1853, 1856–73, 1876–77, 1938–43             | premium on Paris of 1.7, 5.2, 16.5 and ½%, the middle of the nearest | D              | derived                                                                                                                                                                                                                                                                              |
| `NPR`    | 1935–36, 1940                               | 1.37 and 1.38 to the Indian rupee, the same                          | D              | derived                                                                                                                                                                                                                                                                              |

- **Persia:** the year-book's table was read on the page. Its tomans divided by its pounds give back every rate. It leaves out 1887–88, taken as 33¾. Qatar Digital Library's report for that year has 33½ to 35¼, seen only in a search result, so it isn't cited.
- **Hyderabad:** the page of _Modern Hyderabad_ prints the official rate as "Rs. 16-14-6"; the Resident's reports have 116-14-6. A famine report took the rupee of late 1877 at 20% below the Indian (table 60), a round figure. The _Bombay Gazette_ and _Modern Hyderabad_ were read as text, not on the page. The earlier decision to leave out 1901–02, as the rate swung, is replaced by the middle of the swing.
- **Taken out the same day, and put back in the fourth pass:** `THB` 1946–47 and `MNT` 1929, which both passes had filled against the user's decisions of 2026-12-10 and 2026-12-17 (R-013). For the baht, Sakharet's thesis has an [open-market rate](https://ruor.uottawa.ca/bitstreams/c8c5e780-acb9-4a8e-8d32-a3d96d1bd1c4/download) (p. 77) that wasn't known on 2026-12-10: 27 to the dollar at the start of 1947, 19 at its end, 24 on average. It joins 1948's 19.975 without a false step.

**Without a rate after the second pass, and what was searched** (the fourth filled most):

- **`MNT` 1930–42:** the Bank of Mongolia's history says the rate fell in 1930–33, without a figure. The _Statesman's Year-Books_ of 1930 and 1934 and Russian and English web searches have none.
- **`X-RUV` 1919 and 1920** stay E: no dated market series turned up.
- **`X-LRL`:** the _Statesman's Year-Books_ of 1878–95 give no market rate. Those of 1881–86 turn paper dollars into pounds at 5, a fixed rule, so they are not used.
- **`X-HNP` 1863–65:** the copper peso of 1862 was worth about a sixty-fourth of the silver money of 1866, too far to estimate between. 1866–69 were filled later (R-136, §33), and 1863–65 with a rough estimate, E (R-136, §34).
- **`X-INO` 1854–67:** nothing before the official rate of 1868.
- **`X-OTL` 1856–61:** Pamuk (2000, p. 211) has the paper kaime at 200–220 to the gold lira in the Crimean War and 400 in 1861, but the rates on either side are for coin, so an estimate would mislead.
- **`THB` 1942–45:** the baht was at par with the yen from 1942, but the yen has no rate to the dollar in these years. Shenoy in the IMF's _Staff Papers_ (1950) is refused to automated reading.
- **Refused automated reading, and left alone:** the Johns Hopkins paper on Siam, Qatar Digital Library, core.ac.uk, Hong Kong's newspaper texts (histsyn), De Gruyter, Global Financial Data, the IMF eLibrary and Gallica's text of Haupt.

**A third pass, the same day:** the longest gaps since 1900.

| Currency | Years              | Rate                                                                                                     | Tier                    | Source                                                                                                                                                                                     |
| -------- | ------------------ | -------------------------------------------------------------------------------------------------------- | ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `X-INB`  | 1908–17            | koris to 100 rupees, the middle of each year's range: 433, 405, 390, 390, 340, 297½, 287, 282½, 258, 250 | D                       | Cutch State's reports for [1909–15](https://archive.org/details/india.history.resource.108971) and [1915–18](https://archive.org/details/india.history.resource.108972)                    |
| `X-INB`  | 1881–92            | 379 to 100 rupees, carried on from 1879                                                                  | D                       | [_Gazetteer_](https://archive.org/details/in.ernet.dli.2015.546999), 1880, p. 111                                                                                                          |
| `X-AFR`  | 1899–1909          | 2 to the Indian rupee                                                                                    | 1899 and 1908 C, else D | [Kakar (1979)](https://archive.org/details/governmentsociet0000kaka), p. 236; [_Imperial Gazetteer_](https://archive.org/details/in.ernet.dli.2015.206984), 1908, p. 41                    |
| `X-AFR`  | 1910–16            | 7 annas 9 pies, 2.06 to the Indian rupee                                                                 | C, from 1912 D          | [Trade report 1910–11](https://archive.org/details/india.history.resource.108032), p. 31                                                                                                   |
| `X-AFR`  | 1917–18            | the coin's 8.18 g of silver, as for 1919–22                                                              | D                       | [Jewett (1948)](https://archive.org/details/an-american-engineer-in-afghanistan), p. 305                                                                                                   |
| `X-XTB`  | 1881–1905, 1909–37 | tangkas to the Indian rupee: 3 to 1908, 3½, 3 in 1919, 5 in 1923, 9 in 1928, 24 in 1932, 25 in 1937      | C and D                 | [Rhodes (1979)](https://archive.org/details/tibetan-studies-in-honour-of-hugh-richardson), p. 267; his table of 1983 in [Bertsch (2009)](https://go.gale.com/ps/i.do?id=GALE%7CA242017328) |
| `X-XTS`  | 1909–37            | the tangka's, over 6⅔                                                                                    | the same                | derived                                                                                                                                                                                    |
| `X-XTS`  | 1947               | 15 to the Mexican silver dollar, by silver                                                               | D                       | [Bertsch (1996)](https://d1i1jdw69xsqx0.cloudfront.net/digitalhimalaya/collections/journals/bot/pdf/bot_1996_03_01.pdf), p. 12                                                             |
| `X-VNO`  | 1956–57            | 2,940 to the dollar                                                                                      | D                       | Wikipedia, "North Vietnamese đồng"; derived                                                                                                                                                |
| `X-VNH`  | 1970–75            | 3.27 to the Soviet rouble                                                                                | D                       | the same; derived                                                                                                                                                                          |
| `X-VNH`  | 1976, 1977, 1978   | 2.79, 2.54 and 2.17 to the dollar                                                                        | C; 1978 D               | [World Bank (1980)](https://documents1.worldbank.org/curated/en/528371476731163921/pdf/2503-WP-A2I-request-PUBLIC-green.pdf), PDF p. 44                                                    |
| `X-VNL`  | 1978               | 1.74 to the dollar                                                                                       | D                       | the same, PDF p. 75; derived                                                                                                                                                               |

- **Changed, Tibet 1909–18:** from 3 tangkas to 3½, and the srang from 0.45 to 0.525 to the rupee. The old figure carried Walsh's of 1906 forward. Bertsch (1996, p. 2) still has 3 for 1912; Rhodes, who gives dated changes in two works, is preferred.
- **Tibet from 1930:** the fall from 9 to 24 is dated only "by 1932", so 1930–31 are the middle, and could be a third out. 1938–46 and 1948–58 stay open: the rates found (5, 6, then 15 srang to the rupee) are recollections without dates, and "around 8 to the rupee until 1942" is for the silver coins.
- **The Kabuli rupee:** the trade reports print 7 annas 9 pies unchanged to 1919–20, though the coin "almost doubled in value because of the rise in silver" in the war. So they are used only to 1916. The figure of 1898, twelve pence, is the Amir's own; Kakar has the market at half an Indian rupee in 1899, so the step between them is partly one of source.
- **Kutch:** all ten ranges were read on the page: the text layer has 460 for 450 (1908) and 235 for 265 (1917). 1893–1901 stay open, as India closed its mints to silver in 1893, and so do 1918–48: the state's later reports, the _Memoranda on the Indian States_ and the census of 1931 have no rate, and the 3½ koris on collectors' sites has no source.
- **North Vietnam:** 1955 stays open. The rate of 1,470 to the yuan was agreed on 25 November; a year earlier 30 went to the piastre, about 1,050 to the dollar. 1953 lies between 66.9 and 30 to the piastre and has none.

**A fourth pass, the same day, after the user set the rule.** The user's words (2026-12-28): "I basically never say leave rates empty for the sake of leaving them empty. It's until there's better data. The exception is when there were basically no real conversions able to be conducted at the stated rate." So "left empty by decision" in older notes means _waiting for better data_. Filled:

| Currency         | Years                                   | Rate                                                                               | Tier           | Source                                                                                                                                                                                                                                                                                          |
| ---------------- | --------------------------------------- | ---------------------------------------------------------------------------------- | -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `X-SUB`, `X-SUL` | 1930–46, 1947–49                        | to the dollar: 1.943, 1.609 in 1933, 1.165, 1.153, 5.054 in 1936, 5.217, then 5.30 | D              | [State Bank's rates](https://web.archive.org/web/20130203063808/http://www.cbr.ru/currency_base/OldDataFiles/USD.xls)                                                                                                                                                                           |
| `MNT`            | 1929–42                                 | par with the rouble                                                                | 1929 D, then E | [Liganda](https://liganda.ch/ligmohi/MN_ccyunit.html)                                                                                                                                                                                                                                           |
| `X-CNU`          | 1942–46                                 | to the dollar: 31.8, 69.2, 257, 1,350 and 2,615                                    | D              | FRUS [1944](https://history.state.gov/historicaldocuments/frus1944v06/d683), [1945](https://history.state.gov/historicaldocuments/frus1945v07/d561) and [1946](https://history.state.gov/historicaldocuments/frus1946v10/d686); [Xu](https://qks.sufe.edu.cn/J/PDFFull/A160824008680.pdf), p. 2 |
| `X-GRR`          | 1942–44                                 | to the gold sovereign: 130,870, 486,053 and 294 million                            | D; 1944 E      | [SEEMHN (2014)](https://bankofalbania.org/Publications/SEEMHN/SEEMHN_Data_Volume), Data_3_GREECE.xlsx, GR7C_A and GR7C_M                                                                                                                                                                        |
| `THB`            | 1946–47                                 | 27 and 24 to the dollar, open market                                               | D, C           | [Sakharet (1957)](https://ruor.uottawa.ca/bitstreams/c8c5e780-acb9-4a8e-8d32-a3d96d1bd1c4/download), p. 77                                                                                                                                                                                      |
| `HKD`, `PHP`     | 1945                                    | 16 to the pound; 2 to the dollar                                                   | C              | Wikipedia, "Hong Kong dollar" and "Philippine peso"                                                                                                                                                                                                                                             |
| `X-ICP`          | 1941, 1945                              | 10 French francs                                                                   | D              | Wikipedia, "French Indochinese piastre"                                                                                                                                                                                                                                                         |
| `X-CNM`, `X-CNJ` | 1935, 1937                              | par with the yen                                                                   | D              | the League's yearbooks, as for later years                                                                                                                                                                                                                                                      |
| `X-VNL`          | 1975, 1977                              | 1.51 to the dollar; 2.131 to the SDR                                               | D              | [Liganda](https://liganda.ch/ligmohi/VNVS_ccyunit.html)                                                                                                                                                                                                                                         |
| `X-INO`          | 1854–67                                 | 1868's 116.9 to 100 Indian rupees, carried back                                    | D              | as for 1868                                                                                                                                                                                                                                                                                     |
| `X-VNO`          | 1953, 1955                              | the middle of the years on either side                                             | D              | derived                                                                                                                                                                                                                                                                                         |
| `X-XTS`, `X-XTB` | 1938–46 and 1948–58; 1938–41            | an even fall between 1937, 1947 and 1959                                           | D              | derived                                                                                                                                                                                                                                                                                         |
| `X-OTL`          | 1856–61                                 | the coin lira, about 1.20 to the pound                                             | D              | derived                                                                                                                                                                                                                                                                                         |
| `X-INB`          | 1893–1901, 1918–48                      | 4.57 and 3.08 to the Indian rupee                                                  | D, E           | derived                                                                                                                                                                                                                                                                                         |
| `X-ETS`          | 1901–28                                 | 5.7 to the thaler                                                                  | D              | derived                                                                                                                                                                                                                                                                                         |
| `X-LRL`          | 1863–74, 1880–92, 1894–1902, 1904, 1907 | 1.21, 2, 2.83, 1.91 and 1.82 to the gold dollar                                    | D; 1880–92 E   | derived                                                                                                                                                                                                                                                                                         |

- **The rouble:** people did convert at the official rate: foreigners "were required to exchange their currency for paper rubles at the high exchange rates fixed by the government" (Arnold, 1937, p. 447). The black market gave far more roubles, and the note says so. 1936 is the mean from 1 April, when the rate went from 1.14 to 5.06; the first three months are left out of it.
- **The tögrög:** the Bank of Mongolia's history says it fell in 1930–33, without a figure; the CIA has 0.96 rouble in 1929 and 1.314 from 1943.
- **China:** 1942–44 are averages along straight lines between dated rates. For 1945 only December's is used: July had 3,000 and September 800. Xu's text layer garbles 542.2 as "1l542,2". 1946 weights the Central Bank's 2,020 and 3,350 by days. 1948 (E) is the geometric mean of Shanghai's eight monthly rates to August, 1.08 million. These are free China's yuan; Kunming's rates were up to 70% higher.
- **Greece:** the sovereign's price is a month-end one to 1944, and the year is the mean of the twelve. For 1944 the volume's yearly mean, 3.8 trillion, is November's figure in effect, so the geometric mean of January to October is used. **Gold is valued at the US price, $35 an ounce,** so a sovereign is $8.24. That is close to what the coin sold for: in May 1945 it "sells for 25,000 drachmas in Athens as against $8.40 in New York" ([FRUS 1945, vol. VIII, document 190](https://history.state.gov/historicaldocuments/frus1945v08/d190)), 2% more. No wartime price of the coin in dollars was found. `monthly.json` has the month-ends of January 1942 to October 1944. (Changed in the fifth pass, below:) 1941 keeps the Bank's official rate; the sovereign went from 1,063 drachmas in April to 21,130 in December, so the two years don't join.
- **Tried for monthly rates, and not read:** Young (1965) and Chang (1958) are for borrowers only on archive.org; a Michigan State thesis on China refused automated reading; Makinen (1986) is behind a paywall. The _China Handbooks_ of 1937–45 and 1950, searched as text, have no market rate for the dollar in Chungking.
- **Kutch 1918–48** lies between the last rate found, 2.50, and the 3.79 at which the state reckoned: an order of magnitude.
- **The paper kaime** isn't in the lira of 1856–61: see Pamuk (2000, p. 211), above.

**Notes on the pages (R-128, 2026-12-29):** 13 currencies of Japan's wartime zone now say why they have no rate, `X-CNN` why its official one isn't used, and `JPY` that 1943–45 are estimates from prices. In Schuler, "1 Indochinese piastre = 0.976 Japanese yen" (general text) is the reverse of his table for Indochina, "0.976 Indochinese piastre = 1 Japanese yen"; Huff's shares of GDP at wartime and 1937 rates (p. 90) favour the table. Wong's "1 yen equalled 18 CRB yuan" (p. 70) is reversed too: Takagi has 18 military yen to 100 yuan.

**Still empty.** Nobody could change these into dollars:

- **The yen, and money tied to it, 1942–45** (`JPY`, `X-TWY`, `X-KRY`, `X-CNM`, `X-CNJ`, `X-CNF`, `THB`; `X-CNN` was filled in the fifth pass, below): no rate to the dollar after 7 December 1941 (R-013). In 1943 Japan set parities among them, but "convertibility between any pair of currencies was restricted" ([Schuler, 2005](https://web.archive.org/web/20060113080122/http://users.erols.com/kurrency/asia.htm)).
- **The Indochinese piastre 1942–44** (`X-ICP`, `X-VNQ`) and the Hong Kong dollar and Philippine peso 1942–44, under Japanese occupation.
- **Malaya, Sarawak, North Borneo and Burma, 1942–44** (`X-MYD`, `X-SKD`, `X-MYN`, `X-MMR`): the old dollars "soon went out of circulation because they were hoarded" (Schuler).
- **Occupation money** (`X-NIG`, `X-MMJ`, `X-IDJ`, `X-XOP`): at par with the yen or the old money by decree only.

And these for other reasons:

- **`X-DER` 1945–48:** 1946–48 were filled in the fifth pass, below. **`X-YUF` 1945–54:** the user's decision (R-015); 1947 and 1952–54 were filled in the sixth pass, below.
- **`X-HNP` 1863–65:** copper gave way to silver worth about 64 times as much, at a date nobody gives. Later filled with a rough estimate, E (R-136, §34).

**A fifth pass, the same day: neutral currencies, gold and free markets.** The user's words: "for the empty ones or big jumps, can you look for a rate to any neutral economy that would be realistic, and then convert from there?" Only prices people really dealt at count, not clearing or decreed rates.

| Currency | Years   | To the dollar     | Tier | Steps (all derived)                                                                            | Source                                                                                                                                                                  |
| -------- | ------- | ----------------- | ---- | ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `X-CNN`  | 1942    | 35.5              | D    | 7.955 and 8.5733 yuan a Swiss franc (3rd and 4th quarters) × 4.30 francs                       | FRUS [1943, III, 939](https://history.state.gov/historicaldocuments/frus1943v03/d939); [1944, V, 1045](https://history.state.gov/historicaldocuments/frus1944v05/d1045) |
| `X-CNN`  | 1943    | 130               | D    | 38.2 (1st quarter), 93.4 (2nd), 100 (August) and 433 (February 1944), joined by straight lines | the same, and [1944, V, 1042](https://history.state.gov/historicaldocuments/frus1944v05/d1042)                                                                          |
| `X-CNN`  | 1944    | 1,132             | D    | 433 in February × gold's average for the year over February's, 357,197 / 136,586               | the same; 上海解放前后物价资料汇编 (1958), p. 118                                                                                                                       |
| `X-CNN`  | 1945    | 52,800            | E    | gold's average, January to September, at the $50.5 an ounce of 8 September                     | [1945, VII, 873](https://history.state.gov/historicaldocuments/frus1945v07/d873); the same book, p. 119                                                                 |
| `X-CNU`  | 1945    | 1,590 (was 1,350) | D    | 542, 3,000 (July), 800 (September) and 1,350 (December), joined by straight lines              | as in the fourth pass                                                                                                                                                   |
| `X-GRR`  | 1941    | 1,199 (was 138)   | D    | 9,876 drachmas a sovereign, at $8.24                                                           | SEEMHN, GR7C_A                                                                                                                                                          |
| `X-GRC`  | 1945    | 3,076 (was 351)   | D    | 25,348 drachmas a sovereign, at $8.24                                                          | SEEMHN, GR7C_A                                                                                                                                                          |
| `X-DER`  | 1946–48 | 236, 207 and 220  | D    | the workbook's 23.58, 20.71 and 22.0 (January to May) × 10                                     | Reinhart and Rogoff, sheet "black"                                                                                                                                      |

- **The Reichsmark's "tenfold" disagreement (R-014) was one of units.** Reinhart and Rogoff's official rate for Germany is 1.0 until the reform, where the Allies' rate was 10 marks, so their column counts in tens. That is an inference, checked against a separate source: a US survey of Bavaria's black markets found an average of 242.23 marks to the dollar in 66 districts on 1 July 1947 (40 to 600), and 13.99 Deutsche Marks in 72 on 30 June 1948 ([Bignon, 2009](https://hal.science/hal-04140893/document), table 1, pp. 18–19). The workbook has 200 for June and July 1947, and 20 and 15 new marks for June and July 1948.
- **Don't use MeasuringWorth's rates for Germany in the 1940s:** its 574.713 for 1948 and 588.582 for 1949 are the Italian lira's, and its 19.723 for 1941 is wrong too.
- **The Swiss franc is taken at 4.30 to the dollar,** the rate at which the US legation counted 2,150,000 francs as $500,000 in April 1944. Dollar notes sold for less in Switzerland (as low as 2 francs in spring 1942, BIS), so by banknotes a dollar would be fewer yuan. The telegram doesn't call its francs of 1942–43 a market rate, but they aren't the decreed one, about 5.4 yuan a franc (18.36 francs to 100 yuan, [1944, V, 1030](https://history.state.gov/historicaldocuments/frus1944v05/d1030)), and the Swiss consulate was then buying yuan "on free market" (the same).
- **Shanghai's gold gives a check on `X-CNN`:** at $35 an ounce, a dollar would be 70 yuan in June to December 1942, 184 in 1943 and 1,024 in 1944. Gold was dearer than $35 in Shanghai in 1942–43 and in 1945 ($80 an ounce in July). The 1958 book's own 20 yuan for 1942–45 (p. 116) is a nominal rate.
- **`X-GRR` 1941 by month:** the official 152.5 to April, then the sovereign from May. The official 126.25 of July to November is left out.
- **`X-GRC` 1945:** the US embassy made it "nearly 3,000 drachmas per dollar in contrast to the official rate of 150" on 24 May. The official mean, 351, is in the note.

**Searched in the fifth pass, and still empty:**

- **The yen 1942–45, and money at par with it** (1943–45 were estimated from prices later, below): Takagi (2026) says Shanghai's parallel yen market "disappeared in December 1939". The Bern telegrams' 98.05 yen to 100 Swiss francs, and 18 yen to 100 Nanking yuan, were decreed. Web searches found no price for yen notes in Macau, nor for gold on Tokyo's black market. Lead: Gunn, _Wartime Macau_.
- **`X-CNF`:** the Bank of Japan's index for Beijing in 1945 follows gold in Tianjin (Table 56, note 1), but its base is unclear: Shanghai's, made the same way, doesn't match the gold prices on its stated base. Not used.
- **Hong Kong's old notes** sold in Shanghai at about 11 to the US dollar on 8 September 1945 (93,000 / 8,500, derived). One city's price after the surrender, so `HKD` 1945 keeps its official rate.
- **`X-DER` 1945:** the workbook starts in January 1946, at 330 marks. No dated market rate for 1945 with a source was found; Wikipedia's "200 per dollar" at V-E Day has none we have read. Filled 2027-01-01 from [the US Army's history](#the-mark-and-the-baht-in-1945-and-uganda-in-198689-2027-01-01-r-174).
- **`X-YUF` 1945–54** (1947 and 1952–54 were filled in the sixth pass, below): _Time_ of 7 January 1952 says the dinar was "pegged at a phony rate of 50 to $1 while its free market value dropped as low as 700 to $1" ([_Time_](https://content.time.com/time/magazine/article/0,9171,815782,00.html)). A low point without a date, so nothing was added; the user's decision (R-015) stands.
- **`X-HNP` 1863–69:** web searches found no quotation in London or in a neighbour's money. 1866–69 were filled later the same day (R-136, §33).
- **Banknotes in Switzerland:** the BIS annual reports for 1941–48 chart them as a percentage of the official rate, without a table. The Swiss National Bank's bulletin of March 1948 has only official and clearing rates; its annual report of 1945 returned 404. Jerchow (1982) on the mark's external rate has no black-market series.
- **Jumps from an official to a market rate that remain** (some closed in the sixth pass, below): `ITL` 1945–46, `BGO` 1945–46, `X-ROE` 1944–45, `X-FRR` 1947–48 and `X-IDP` 1951–52. No market rate for the official year was found in this pass.
- **The yen of 1946–48 takes the black market's rate** (the user's decision, 2026-12-28): 180.5, 215.25 and 282.5 to the dollar (D), the averages of Reinhart and Rogoff's monthly figures, 1946's from March. The official averages were 15, 44.17 and 160, and practically nobody could convert at them. 1948 is included because 215 followed by 160 would show a rise in the yen that didn't happen. 1949 stays official at 337.5: the single rate of 360 began that April, and the market's average, 478, was about 40% higher.

**The yen, 1943–45: an estimate from black-market prices (the user's decision, 2026-12-28; tier E).** 6.3 yen to the dollar for 1943, 17.5 for 1944 and 70 for 1945, all derived.

- **Prices:** [Shizume (2018)](https://www.imes.boj.or.jp/research/papers/english/18-E-17.pdf), table 4, p. 18, read on the page image: rice, sweet potatoes, potatoes, eggs and sugar on city black markets, 1934 = 1.
- **Method:** each food's price over its price in February 1946; the geometric mean of the five; times 160 yen, the workbook's first black-market rate, March 1946 (it has none for January or February). Between the dated figures each food follows a straight line of logs, and a year is the mean of its twelve months. 1943 is October to December only, so it stands for the end of the year. 1942 has no prices and stays empty.
- **Sweet potatoes** have no figure for June 1945: the line from July–September 1944 to September 1945 gives it.
- **By single foods:** 1943 comes to 4.3–10 yen, 1944 to 12–23 and 1945 to 42–113.
- **The starting rate matters more.** Reinhart's country histories (2002) give "black market 875 to the dollar on February 1946" ([MPRA 13191](https://mpra.ub.uni-muenchen.de/13191/1/MPRA_paper_13191.pdf), p. 70), which would make every figure 5½ times as large. Working forward from 1934 at 3.4 yen to the dollar gives about 39 for late 1943, six times as many. The workbook's 160 is used because it is the start of a monthly series (160, 180, 160, 180) and because 1946–48 use the same series; 875 is a single remark. So the figures could be several times too low, and the note says so.
- **Only the yen:** the estimate is added after the pegs (`R174_YEN`), so the money tied to the yen by decree (`X-TWY`, `X-KRY`, `X-CNM`, `X-CNJ`, `X-CNF`, `THB`, `X-ICP`) has no rate for 1942–44 from it.

**A sixth pass (2026-12-31): the last jumps, and the dinar.** The user asked for all the gaps to be worked on.

| Currency | Year       | Was             | Now               | Tier | From                                                                                                         |
| -------- | ---------- | --------------- | ----------------- | ---- | ------------------------------------------------------------------------------------------------------------ |
| `X-FRR`  | 1945       | 49.53           | 190               | D    | _Time_, 3 September 1945: 130 to 250 francs on the black market; the middle (derived)                        |
| `X-FRR`  | 1946–47    | 119             | 312, 260          | D    | Reinhart and Rogoff's workbook; the US ambassador has 225 to 268 in June 1947                                |
| `ITL`    | 1945       | 100             | 296               | D    | Southard (1946), p. 4, read on the page image: four days in Rome, April to June (derived)                    |
| `X-IDP`  | 1950–52    | 3.8, 3.8, 10.77 | 10.13, 11.4, 11.4 | C    | what importers paid, the official rate and the exchange certificate (GATT W.7/16; Hansard, 22 February 1951) |
| `X-YUF`  | 1947       | –               | 250               | D    | the US embassy: a fifth of the official price outside the country (derived)                                  |
| `X-YUF`  | 1952, 1953 | –               | 600, 1,266        | D, E | Stojanović (2008), p. 206: the firms' market opened in mid-1952; 1953 lies between two figures (derived)     |
| `X-YUF`  | 1954       | –               | 667.7             | C    | Banka Slovenije, §5: the settlement rate, by days (derived)                                                  |

- **The rupiah isn't at the black market's rate** (24.5, 16.2 and 19.6 in 1950–52): trade really paid 11.40, so the project's rule for 1962–67 applies, and a switch would only have moved the jump to 1953. Exporters received about 7.56 (IMF, _Annual Report 1952_, p. 73). That report dates the certificates from 3 March 1950, which the 1950 average uses; other works say 13 March.
- **The dinar 1952–54** was left empty because practically nobody could convert at the official rate. Firms did buy and sell dollars on the market opened in 1952, so these years no longer meet that test. 1946 and 1948–51 stay empty: _Time_ (7 January 1952) has only "as low as 700 to $1", undated.
- **Money fixed to the franc follows it:** the CFA francs, Algeria, Morocco, Tunisia, Saint-Pierre, Réunion, the piastre, and Djibouti (now by its 1.70 French francs; it was 70 to the dollar). The pound of Syria and Lebanon doesn't: it had a free market of its own, and keeps 2.19.
- **Still official before the jump:** `BGO` 1945 and `X-ROE` 1944. The central banks' data volumes (tables BG and RO) have no market rate. Leads: a series of the lev's black-market rate from 1947 (ResearchGate, 375768762, not read), and a US memorandum of January 1945 on Bucharest (CIA reading room, BISHOP, ROBERT_0068; the server gives a web page instead of the document).
- **Nothing found:** `THB` 1942–45, `X-DER` 1945, and the piastre, Malaya, Burma and the Philippine peso 1942–44. For Hong Kong, Snow's _The Fall of Hong Kong_ (pp. 228–9, as quoted on gwulo.com) has 1 to 2 military yen to the Hong Kong dollar from June 1943, but the military yen has no dollar rate there.

**A seventh pass (2026-12-31): wartime notes in Switzerland, 1941–44.** The user's decision: all six currencies, at tier D. The BIS's _Fourteenth Annual Report_ (p. 44; the _Thirteenth_, p. 42, has the earlier years for five) charts what bank-notes fetched in Switzerland as a percentage of the clearing or official rate.

| Units per dollar | 1941 | 1942 | 1943 | 1944 | Was               |
| ---------------- | ---- | ---- | ---- | ---- | ----------------- |
| `X-DER`          | 8.62 | 9.77 | 22.1 | 34.6 | 2.50              |
| `X-FRR`          | 141  | 161  | 198  | 213  | 50                |
| `BEF`            | 70.9 | 81.7 | 90.5 | 111  | 31.25             |
| `NLG`            | 5.22 | 5.77 | 7.87 | 13.3 | 1.88              |
| `ITL`            | 40.2 | 49.6 | 156  | 346  | 19.7, 19, 19, 100 |
| `X-HUP`          | 8.06 | 6.78 | 21.4 | 22.2 | 5.06, then 4.13   |

- **How they are worked out** (derived): the year's mean price of the note, over the year's mean price of a dollar note in the same market. The percentages were read at mid-month on the page image, to about one point; the readings are in `gap-years-r174.ts`. They become Swiss francs by the Swiss National Bank's rates (_Monatsbericht_, December 1944, tables 7 and 8, pp. 12 and 14): per 100, 173.01 for the mark, 10 for the French franc, 13.84 for the Belgian (69.20 to 100 belgas), 229.58, 22.68 (22.45 to 4 June 1941) and 104.21 (85.25 to 18 October 1941); 4.29 to 4.31 to the dollar.
- **How sure:** the mark and lira of 1943–44 stood at 3 to 8 points, so a point is a large part of them. 1944 is January to September. The market was in notes that, as a rule, couldn't be sent home, so it rated them low; and dollar notes were themselves at 52 to 78% of the official rate in 1942. Paris's black market had 340 francs in November 1942 and 288 in August 1944, higher than here but of the same size.
- **1941 too:** New York quoted the mark and the lira officially until 14 June, but at a rate few could use, and the six should be on one basis.
- **Money fixed to the mark, the French franc or the lira doesn't follow** (`R174_LINKS`): the koruna, złoty, lev, kroner and others keep their official dollar rates, since these prices are for other notes. Each is still converted to and from the mark, franc or lira at its fixed rate, by a point kept for that pair (`ownHub`). So a koruna by way of marks is worth less in dollars than directly: both were true.
- **Not used:** the peseta and the pound, on the same graph. Both have rates people traded at.
- **Checked against** the _Thirteenth Annual Report_'s own graph (p. 42, to mid-1943): the same lines at the same levels for the mark, French franc, lira and dollar.

**An eighth pass (2026-12-31): official rates far from the market's.** Every yearly rate of 1946–98 was compared with Reinhart and Rogoff's black-market column. Some official rates were rated A or B though a dollar cost up to 5.8 times as much on the black market (Iraq 1988): Ilzetzki, Reinhart and Rogoff didn't flag a dual market that year (Guinea 1970–71 and 1975–80, Iraq 1986–88, Rhodesia 1971 and 1976–79, Haiti 1992–95, Ghana 1963–70), or the source was the Federal Reserve or Clio Infra, which the rule passed over (the pound 1946, the guilder and the krone of Denmark 1946–48, Finland and Austria 1946–48). A premium over 50% now rates such a year C by itself, with the note. Values didn't change. Money fixed to one of these takes the lower tier too. Smaller gaps with only one study behind them stay as they were.

- **For a decision:** in about 130 currency-years the black market's dollar cost at least three times the official rate the app shows, among them Austria 1946–48, Ghana 1977–83, Guinea 1972–85, Uganda 1973–88, Suriname 1985–93, Iran 1981–86, Iraq 1984–90 and Algeria 1981–94. The app keeps the official rate, C or D. **Evidence gathered the same day**, with the pros and cons for each currency: [who could use the official rate](investigations/R-174-missing-rates/OFFICIAL-RATES.md). **Decided by the user:** `GHC` 1977–82, `GNS` 1981–85 and `UGS` 1975–80 have the black market's rate, D, averaged from the workbook's months; the rest wait. The cedi's months of 1977 and 1981–82 have the workbook's black-market figures too; those of 1983 stay official. **Then the second legal rates,** with their yearly averages: `EGP` 1985–90 (CIA World Factbook 1991), `NGN` 1995–98 (Central Bank of Nigeria), `GTQ` 1985–86 (US Treasury; Banco de Guatemala), `SVC` 1985 and `HTG` 1990–91 (US Treasury). C, or D where a few dated rates are averaged. Syria and Haiti 1989 keep the official rate.
- **Bolivia, Korea and Austria (2026-12-31):** `BOL` 1950–52 has the average rate importers paid, from the shares in the central bank's history (vol. 2, p. 153), C; 1953–56 has the legal free market's, yearly and by the month, from the central bank in Martner (1962, p. 612), C or D. `KRO` 1946–53 and `KRH` 1953 and 1955 have the workbook's black-market figures, D, and `KRH` 1954 the middle of importers' bids (Irwin 2025), D. The curated official won rates of 1946–49, from Wikipedia, are gone. `ATS` 1946–48 stays at 10. The reasons are in the [evidence report](investigations/R-174-missing-rates/OFFICIAL-RATES.md).
- **Nothing found for 1945:** the guilder and the Belgian franc (official, B), the lev and the leu. The app's lev of 1945 already mentions the premium of 14 December. **Leads:** Rosen, M. (1947), "The Demand for Cigarettes in Austria", _Southern Economic Journal_ 14, pp. 186–91, has a series of Vienna's black-market dollar in 1945 (cited in an EconomiX working paper, 2009-02; not read); the WIFO's monthly reports of 1945–49 (the links found give a "not found" page).

## New England's paper pounds (2026-12-28, R-136)

Five books on archive.org, all in the public domain, give the paper money of Massachusetts, Connecticut, Rhode Island and New Hampshire
year by year: Davis (1901), Felt (1839), Belknap (1813), Potter and Rider (1880) and Bronson (1865). They print the
price in shillings of an ounce of coined silver, or of a Spanish dollar, for 1703–64, and scales of depreciation for 1777–80. The figures were read on
the page images, as the scanned text garbles the tables. Choices between them, and the readings:
[R-136, §30](investigations/R-136-silver-pesos/REPORT.md#30-new-englands-paper-pounds-170364-and-177780-2026-12-28).

## Virginia's tobacco, the Bahamas and Dominica (2026-12-28, R-136)

_Journal of the Board of Trade_ and _Calendar of State Papers, Colonial_ (British History Online, which calls both public domain), Hening's _Statutes_ vol. 4 (1820) and the Nelson letter book (_William and Mary Quarterly_ VII, 1899), all public domain: prices of Virginia tobacco between 1720 and 1736, and the Bahamas' piece of eight at 4s sterling in 1722–28. All D.
[R-136, §31](investigations/R-136-silver-pesos/REPORT.md).

## Costa Rica's cacao peso (2026-12-28, R-136)

The Archivos Nacionales' _Índice de los protocolos de Cartago_, vols. 1–5 (1909 on, archive.org), in the public domain: summaries of notaries' deeds, 1607–1817. Those that state an amount in cacao and in silver give the rate of `X-CRM`, 1699–1817, C and D. The scanned text garbles some year headings, so the years were read on the page images. The money itself is described in Chacón Hidalgo (_Diálogos_, 2008).
[R-136, §32](investigations/R-136-silver-pesos/REPORT.md).

## Mexico City's cacao, 1718–77, and Honduras's silver, 1866–69 (2026-12-28, R-136)

- **Quiroz (2014)**, _Secuencia_ 88, Cuadro 5, p. 53: yearly retail prices of cacao in Mexico City, reales a pound, by kind, from the city's archive. CC BY-NC; figures cited as facts. Used for `X-MXC`, 1718–35, D, at 320 beans to the pound.
- **Miño Grijalva (2013)**, _El cacao Guayaquil en Nueva España_, El Colegio de México: free to download, © Colmex; figures cited as facts. The market's rule of 80 beans to the half real at 2 reales a pound (p. 161), and Viera's 128 to the real in 1777 (p. 162), C.
- **Covarrubias (2000)**, _La moneda de cobre en México_, UNAM: free to read online, © UNAM; figures cited as facts. 160 beans to the real in 1763–68, C. The site leaves out an intermediate certificate, so `curl` needs GlobalSign's added to its list; verification stays on.
- **Zepeda Ordóñez (2024)**, _La Tribuna_, with the text of the decree of 22 October 1866; read in a browser, since the site refuses scripts. With Swett (1868) and Watkins (1867), both in the public domain, for `X-HNP`, 1866–69, C and D.

[R-136, §33](investigations/R-136-silver-pesos/REPORT.md).

## Carolina's deerskins, Chumash beads and Pittsburgh's skins (2026-12-29, R-136)

The evidence and what was left out are in [R-136 §38](investigations/R-136-silver-pesos/REPORT.md).

- **In copyright, figures cited as facts:** the South Carolina archives' three volumes on the Indian trade and Indian affairs (McDowell, ed., 1955, 1958 and 1970), free to read on the archives' site. The documents themselves are of 1716–65.
- **CC BY 4.0:** Fauvelle 2025. Its figure for the beads comes from Woodward 1934, which was not read.
- **Public domain:** the Pittsburgh Waste Book, a manuscript of 1759–60. The University of Pittsburgh marks its copyright "undetermined". The site checks for browsers, so its pages were read in one.

## The Fort Wayne trading house's deerskins, 1806–11, and Belém's cacao (2026-12-31, R-136)

- **Griswold, ed. (1927)**, _Fort Wayne, Gateway of the West_, in the public domain: the account book of the United States trading house, with the prices it gave for skins in 1806 and its inventories to 1811. Used for `X-USK`, C in 1806 and D after. Read in a 1973 reprint that archive.org lends.
- **Alden (1976)**, _Proceedings of the American Philosophical Society_ 120(2), in copyright, figures cited as facts: the price of cacao loaded at Belém, 1730–1822, from the customs registers. Used for `X-BRK`, 1730–50, C. Read on JSTOR.

[R-136, §40](investigations/R-136-silver-pesos/REPORT.md).

## Charles Town's prices of skins, 1732–57, and two others (2026-12-29, R-136)

- **_The South-Carolina Gazette_** (archive.org, 1,325 issues of 1732–66), in the public domain: a weekly list of prices in South Carolina's money, with skins by the pound. Used for `X-USS`, C. The OCR misreads many figures, so each one used was read on the page image.
- **Hudson (1897)**, _Overland Monthly_, in the public domain: 120 Pomo beads to the silver dollar. Used for `X-USB`, D.
- **Matos (2019)**, UFPA thesis, in copyright, figures cited as facts: cacao's price in Pará in the 1750s. Cited for `X-BRK`, 1750.

[R-136, §39](investigations/R-136-silver-pesos/REPORT.md).

## Buckskins, the Creek chalk, Franklin's money and Pará's cacao (2026-12-29, R-136)

Four rates for goods and units of account in the Americas. The evidence is in [R-136 §37](investigations/R-136-silver-pesos/REPORT.md).

- **Public domain:** _The Papers of Sir William Johnson_ vol. 5 (1927), Hildreth 1848, Howe 1852, Biggs 1922, Swan's report in Schoolcraft 1855, Hawkins's letters (1916), Haywood 1823 and Ramsey 1853.
- **In copyright, figures cited as facts:** the Ohio Historical Society's booklet of 2003 (its price list names no source), and Lima 2006, now also for Pará's cacao.

## Corn, skins, shells, pearls, sugar and cloth as money in the Americas (2026-12-29, R-136)

Seven more goods with a recorded rate. The evidence and what was left out are in [R-136 §36](investigations/R-136-silver-pesos/REPORT.md).

- **Public domain:** the Massachusetts Bay colony's _Records_ (Shurtleff's edition, 1853–54), Felt 1839, Zeisberger 1910, Biggs 1922, Houck 1908, Billon 1886, Powers 1877, and Weiser's journal in Thwaites 1904.
- **In copyright, figures cited as facts:** Chaunu 1959 (open to read at OpenEdition), Lima 2012 on sugar, Lima 2006 on Maranhão's cloth, Galante 2009 (for Vieira's words) and Coimbra 1959 on Brazil's coin.

## American goods as money, and Mexico's wages (2026-12-29, R-136)

Nine goods with a recorded rate, and day wages for "In days of work". The evidence and what was left out are in [R-136 §35](investigations/R-136-silver-pesos/REPORT.md).

- **In copyright, figures cited as facts:** Rojas 1987, Hosler 2003, Bakewell 1989 (as tabulated by Peru's central bank), Saguier, Urbina 2011, Vanegas Durán 2016 and 2018, Harlow 1926, Borah and Cook 1958 (read as page previews on archive.org), and Arroyo Abad and others 2012 with its data file.
- **CC BY-NC 3.0 ES:** Spanoghe 1997; figures cited as facts.
- **Public domain:** Chalmers 1893, Powers 1877, Yates 1877.

## The Quijos' and Pastos' bone beads, and Mexico's axe-money (2026-12-31, R-136)

The evidence and what was left out are in [axe-money.md](investigations/R-136-silver-pesos/axe-money.md).

- **In copyright, figures cited as facts, with short quotes:** Oberem 1980 (_Los Quijos_, free from its publisher), with Oberem 1974 and Hartmann 1971 (read as page previews on Google Books), for `X-ECQ`, about 1595, D, and E for 1577–94 and 1596–1604; Gutiérrez Marín 2002 (free from the University of New Mexico's repository), for the strings given in 1604; Oberem 1958 (_Zeitschrift für Ethnologie_ 83, read on EVIFA's page images), for Ortegón's report of 1577 and the day's work in beads; Salomon 2011, read from a copy in the user's cache, for `X-COQ`, 1558–1616, D and E; Calero 1997, read the same way, for the end of `X-COQ` and a day's work in it, E; Ospina 1992 (_Procesos_ 3), for its note; Cobb and others 2022 (on ResearchGate) and Márquez Lorenzo 2021 (_Desacatos_), for the text on `X-MXH`.
- **Public domain:** Motolinía's _Memoriales_ (1903 edition) and Ixtlilxochitl's _Obras históricas_ (1891 edition), for the text on `X-MXH`, whose rate is unchanged; and the _Relaciones geográficas de Indias: Perú_, vol. III (1897), for what a tomín was worth at Quito, the range on `X-ECQ`, and the fineness of tribute gold, for `X-COQ`.

## Tabasco's cacao at Veracruz, 1701–1818 (2026-12-28, R-136)

- **Ruiz Abreu (1994)**, in _Historia general de Tabasco_, II, p. 13; the same table is in his thesis (UNAM, 1993, Cuadro 2, p. 20), free to read online, all rights reserved; figures cited as facts. Prices in pesos by the carga (to 1761) and the fanega (from 1784), mostly from Mexico's national archive. Used for `X-MXC`, 39 years, D and E, with 1741 from Miño Grijalva (2013, p. 127), E.

[R-136, §34](investigations/R-136-silver-pesos/REPORT.md).

## Units of account and the coins pictured with them (R-128, 2026-12-29)

Every page whose text calls its currency a unit of account, or says it was never coined, was compared with its
pictures, and so was every page none of whose captions names the currency's own unit. The pictures are of the right
coins; some captions did not say how the coin counted in the unit, and two texts were wrong.

- **Majorcan lliura (`X-ESY`).** Catalan Wikipedia says that the lliura "mai tingué expressió monetària". Feliu (1991,
  p. 464 and Quadre VIII, p. 473) has a gold real worth one lliura (240 diners), created in 1343 and replaced in 1508
  by a ducat of 32 sous. The article's opening is left out, and Feliu is quoted instead. The captions' values are his:
  the silver real 16 diners in 1300 and 24 from 1343, the ducat 32 to 34 sous in 1508–56.
  The treseta was 6 diners: Boada Salom, “Intent fallit de batre moneda a Mallorca el 1769”, _Acta Numismàtica_ 47
  (2017), whose list of the coins planned in 1769 has “Treseta (6 diners)”, and the Museu de Menorca's coin of 1722,
  marked 6.
- **Livre parisis (`X-XLP`).** Wikipedia says that Louis IX stopped minting it. Deniers parisis of Philip IV and
  Charles V survive (the Bibliothèque nationale's, pictured), and Philip IV's _masse d'or_ was issued at one pound
  parisis. The sentence is left out (`GARBLED`). Encyclopædia Universalis gives the end in 1667; in copyright, short quote.
- **Wallachian leu (`X-ROW`).** The pictures are Ottoman coins, as no leu was struck before 1867. The captions now say
  so, and Arcuș-Jantovan (2020, p. 40) is quoted on Ottoman silver in both principalities.
- **Viennese pfund (`X-ATP`).** The page did not say what a pfund was. AEIOU's encyclopedia does: 240 pfennigs, a unit
  of account. Free to read, all rights reserved; short quote.
- **Captions given the coin's share of the unit:** the Teutonic Order's schilling (60 to the mark) and Halbschoter
  (48, twice Foltz's 24 Skot), the Flemish groat (240 to the pound), and the Valencian dieciocheno (18 diners, Mateos
  Royo 2011, p. 212).

## Quotes that call something obvious (R-128, 2026-12-29)

The Western Satraps' page quoted "These coins were obviously popular as a means of exchange" (Bud), without the reason.
It is replaced by Rapson (1908, public domain, page images on archive.org): the coin's name and weight, its rate of 35
to the gold coin, and a cave inscription at Nasik recording money lent to a guild of weavers to clothe monks. Every
quoted passage was then searched for such words in the main languages quoted. Five were cut to the fact alone
(`X-EGA`, `X-EGG`, `X-GPF`, `X-ING`, `X-MMS`). Three were kept, as the passage gives its reason: `X-CNB` (the prices
follow), `X-SDM` (the confiscations follow) and `X-XOX` (the victims were choice ones).

## The silk page (R-128, 2026-12-29)

The user called it weak: it was seven clipped phrases. It now runs in order of time: Wei's edict of 221
and the frauds that followed, boots sold for 20 bolts in the 5th century (all Peng 1994), the
Tang's grain, coins and textiles and a soldier's accounts from a tomb at Turfan (Hansen and Wang 2013), the emperor's
letter to the Uighur khan about 500,000 bolts owed for horses (808; Tan 2013, _Journal of Chinese Studies_ 57), Bai
Juyi's charcoal-seller paid in silk (Waley 1918, public domain), and silk giving way to coins in eastern Japan.

- **Not used as rates:** the horse for two bolts (before 673), the 40 or 50 bolts of the horse trade, which was a treaty
  as much as a sale (Tan 2013, pp. 64–69), and Peng's _dou_ of rice for a bolt in the famine of about 627.
- **Not found:** a picture of a bolt marked as tax. Wikimedia Commons' search was too busy to answer.

## Goods that were money (R-128, 2026-12-29)

The user called the silk page weak and asked about rice and the other goods. The earlier audit had missed them:

- **It counted characters, with a bar of 400.** Silk had 483, in seven clipped pieces averaging 69.
- **It held a page without an article to the same bar as one with.** Goods have no Wikipedia article of their own.
- **The later review of order and relevance judged what was there,** not what was missing.
- **The American goods were added after it,** each with the one clause that proves its rate.

The passages of 21 goods are now in `scripts/data/sources/goods-histories.ts`, rewritten in order of time, and the
guinée's in `histories.ts` are fuller. The rule is in the sourcing guide and a test keeps the floor. New sources, all
public domain or short quotes: Plutarch's _Poplicola_ (Project Gutenberg 674), Joyce 1913 p. 277, Acosta in Grimston's
translation of 1604 (Hakluyt Society, 1880), the Commissioners of the Indian Trade's table of rates (1718), and Felt
1839 pp. 16, 21, 41 and 243; Hildreth 1848 p. 138 (a certificate for "seven bucks and one doe"). None of it changes a rate.

- **Slips put right:** Chaunu's web edition has “camicería”, “pulperfas” and “cou” for “carnicería”, “pulperías” and
  “con”; Medina's scan has “(pie” for “que”. Rojas was read on the page images.

### 2026-12-31: The other pages the same measure calls weak (R-128)

The measure used for the goods, length and how clipped the quotations are, picked out 41 more pages. All but three
are now fuller, and in order of time: the sheep of the Kazakh steppe (`X-XKS`), the Lucca franc (`X-ITF`) and the Dzungar
pul (`X-XYP`) gained nothing, as nothing more was found that was sourced and to the point. None of it changes a rate.

- **Costa Rica's cacao peso** rests on Chacón Hidalgo 2008 in full (read 2026-12-31): a witness of 1703, the governor's
  order of 1709, meat prices of 1790, and the beans' rotting after two years. Its picture is now its own: beans grown and
  dried in Costa Rica, a modern photograph, and says so. The beans beside Spanish coins, shared with Mexico's page, are second.
- **A page number put right:** Wolbers's account of the first issue of card money is on p. 263, not p. 265.
- **Slips put right in scans:** Ramsey 1853 has “raade”, “omcers” and “mhik” for “made”, “officers” and “mink”.
- **Read on the page images:** Pogrebetsky 1924 pp. 37–38 (an Osaka court clears two men of forging Siberian notes, as Omsk
  was no state), 62 (shops shut in protest) and 254 (the Chita notes' nicknames, “doves” and “sparrows”).
- **New sources:** De Cola's thesis on Eritrea's money (Bologna, 2021, p. 44), Symes on the Libyan Currency Commission,
  Spain's law of 26 June 1864 in the _Gaceta de Madrid_, and the Vietnamese central bank's newspaper on the đồng of 1946.

### 2026-12-31: Twelve more short pages, and pictures for Himyar and the Crimea (R-128)

Texts put in order of time and given dated incidents: `X-BBC`, `X-JMC`, `X-VGC`, `X-GDC`, `X-KNC`, `X-BZC`, `X-BZH` (Chalmers, 1893), `X-XIK` (Iranica, "Dirham", p. 3; Pamuk, p. 7), `X-XBA` (von Glahn, p. 56), `X-YEH` and `X-YES` (CoinWeek) and `X-NVD` (Wikipedia, "Russian ruble"). Two openings that only praised a currency's interest were taken out (`X-BBC`, `X-JMC`). Chalmers's scan has a garbled text layer in places: those passages were read on the page images.

Pictures, both from Commons: a coin of ʿAmdan Bayyin for `X-YEH` (Classical Numismatic Group, CC BY-SA 3.0) and coins with the khans' tamga for `X-UAC` (CC BY-SA 4.0). Its uploader names only the khanate, so the caption gives no reign or denomination. No picture used for: `X-YES` (the Commons coins are described as "probably Hymiarite" or Himyarite), `X-USY` and `X-USB` (nothing found that is the string or bead itself). The Metropolitan Museum's collection service answers 410 (gone).

### 2026-12-31: What "Mexican dollar" means, and four more short pages (R-128)

There was no Mexican currency before independence called the Mexican dollar. Until 1821 the dollars struck at Mexico City were Spanish dollars (`X-XSD`); English books sometimes named them after the mint: "a Mexico dollar" (Jackson 1809, p. 247), "Mexican and Pillar Dollars" (Kelly 1821, p. 102). Independent Mexico struck the same coin of eight reales on its own account, "its successor, under Mexican independence, the Mexican dollar or peso" (Kemmerer 1916, pp. 467–468), and divided the peso into 100 centavos from 1863. So the name means `MXP` from 1822 and `X-XSD` before.

- **Name:** `MXP` was "Mexican Silver Peso (1861–1992)", CLDR's years, though its data here start in 1822. It is now "(1822–1992)", can be searched as "Mexican dollar", and it and `X-XSD` have a note on the name.
- **Links:** every "Mexican dollar" in the app's texts was checked against its date. One was wrong: Jackson's of 1809, on the Moroccan mithqal's page (`X-MAM`), now goes to `X-XSD`.
- **Pages:** `MXP` (the old peso's following in Mexico, Kemmerer p. 469), `X-CNO` (the coin cut by 80 percent in 182 BCE and Jia Yi's protest, von Glahn p. 35), `X-TDT` (a sultan of Wadai made to give up a coinage, El-Tounsy p. xv; what a strip bought, Nachtigal p. 269) and `X-SUA` (its end in the rouble of 1923, Yurovsky p. 48; a clause quoted without its subject was taken out).

### 2026-12-31: Ten more short pages, from sources read in full (R-128)

Each gained dated incidents from the work it already cited. None changes a rate.

- **Maranhão cloth** (`X-BRP`, Lima 2006, pp. 51 and 132–134): soldiers paid 10 varas; in 1725 a judge paid in balls of yarn stuffed with rotten thread, old hammocks and rags; in 1748 rolls of 100 varas that held 80, and a proposal to burn false cloth in the square.
- **Pará cacao** (`X-BRK`, Lima, pp. 36 and 41): tools from Portugal paid for in 1736 with 17 sacks; a clerk's pay in cacao, "good money".
- **Creek chalks** (`X-USH`, Swan, p. 261): John Kinnard's letter of August 1790 to the Spanish governor, over cattle taken for a debt of 170 chalks. Swan's own abuse of Kinnard is not quoted.
- **Darfur cloth** (`X-XDF`, El-Tounsy 1845, ch. IX): onions and iron hoes for small purchases, cloth above that. The chapter also gives a price for people in cloth; left out of the quotations.
- **Chita rouble** (`X-RUC`, Pogrebetsky, pp. 262, 277 and 278, read on the page images): the press ran short of ink, so the notes changed colour; only 15 percent were ever called in. **Primorye rouble** (`X-RUP`, p. 61): the chamber of commerce's appeal to support the notes. In the Internet Archive's scan, the leaf is the page number plus 15.
- **Others:** `X-CLT` (Lima's market for Chiloé boards, and the forests used up by 1743, Urbina p. 62), `X-VER` (the council's request of 1603 for marked coin that would not leave, Chaunu nn. 89–90), `X-XKS` (Levshin, pp. 375 and 395) and `X-XBD` (a dowry of ten bodo; the code of 1640 named, Tyukhteneva p. 132).
- **Four more, the same day:** `X-HUA` (the coronation denar with the Holy Lance; two quotations that said "this reign" and "this adventure" now name Coloman and Andrew II's crusade), `X-MDR` (the composite coins of 2014), `X-YEM` (Imam Yahya's five-sided coins) and `X-XYP`, the Dzungar pul (Klimeš 2004, pp. 111 and 112: 6.3 million called in at two for one, and cannons melted with them).
- **Quotations that opened without a subject:** 15 began "They", "His", "Its" or "At that time" and never said who or when. Each now starts with the words before it in the same source: `X-CNN`, `BZD`, `X-PEP`, `X-KRY`, `X-XWP`, `ILS`, `X-YEM`, `X-NGK`, `X-BRA`, `X-XSH`, `X-INU`, `X-XRN`, `X-XIK` and `X-SUD`, with `X-HUA` above. The World Bank's "that date" for Yemen is 1964, when paper money began (EMA-25a, p. 33, read on the page image).

### 2026-12-31: Pictures for the 21 currencies that had none (R-128)

Each now has its own icon. The files, licences and photographers are in [scripts/pictures/README.md](../../scripts/pictures/README.md#the-last-21-currencies-without-a-picture-2026-12-31). None of it changes a rate.

**Shown by a stand-in, as the thing itself was not found:**

- **Wadai's strips (`X-TDT`):** the home of Sabun, who sent El-Tounsy a load of them (first a loom in Cameroon, replaced the same day). Nothing in Commons's categories for Chad's weaving, Abéché and Wadai. Leiden's photographs of Abéché in 1962 show markets, not weaving.
- **Bornu's strips (`X-NGK`):** a cotton shirt from Bornu (first weavers in Cameroon, replaced the same day). The Pitt Rivers rolls 1932.73 are Bura-Pabir, not Bornu, and its terms page can't be read (403). Vienna's currency cloth (Weltmuseum 627514) is for private use only. The British Museum's
  Af1926,0705.5 couldn't be read. Berlin has three shirts from Bornu given by Nachtigal in 1876 (III C 15328–15330, CC BY-NC-SA 4.0). They are embroidered all over, so the plain cloth hardly shows; one is used all the same, being from Bornu.
- **Maranhão's cloth (`X-BRP`) and the Muisca manta (`X-COT`):** cotton from each place. Surviving mantas are mostly from burials, so none was sought there. Commons's text search was too busy on the day to be relied on, so its empty answers prove little.
- **The Creek chalk (`X-USH`):** a deer. The painting of Benjamin Hawkins with Creek people (about 1805, public domain) shows farming, not the deerskin trade, and was not used.

**Not used:** Commons's photographs of the "Trilha do Cacau" at Belém, which show the river and no cacao; shell money at the Smithsonian marked "usage conditions apply"; and the kernels on p. 167 of Weatherwax's _Story of the Maize Plant_ (1923), too small for an icon.

**Six more, the same day:** `X-XAL`, `X-MMA`, `X-JPK`, `X-YER` and `X-THC` have pictures of the coins or the shell itself ([list](../../scripts/pictures/README.md#six-more-currencies-without-a-picture-2026-12-31)).
`X-ECQ` had a stand-in, a necklace from the Napo river, until the user allowed the Musée du quai Branly's photograph of bone beads from the Quijos' country on 2027-01-01. Before that, these were searched without a find: Berlin's Ethnological Museum (Ecuador, Napo, Quijos, chaquira and bone beads) and Commons's categories for bone beads, Quijos and
the older art of Ecuador. The American Numismatic Society has four Rasulid dirhams, none with a photograph.
`X-COQ`, the Pastos' beads, has no main picture. Since 2027-01-01 its gallery has a string of shell beads attributed to highland Nariño (Museo del Oro, K01110), which isn't shown to be the money. Two plates of 1912 show beads from graves in their country. They are left out, as it isn't reasonably certain that they are the money (the user's rule, 2027-01-01; [what was searched](../../scripts/pictures/README.md#six-more-currencies-without-a-picture-2026-12-31)).

### 2026-12-31: One sentence alone is a weak passage (R-128)

The user's rule for quotations and Wikipedia extracts alike; it is in the [sourcing guide](sourcing-guide.md), and
`thin-passages.test.ts` holds the count.

- **Quotations:** 105 sources gave their page one short sentence; 59 still do. The others run on into the sentences beside it. The
  test lists the rest, which need their source read again: the Mesoamerican axes, New France, the Buenos Aires peso and
  others.
- **Second batch, the same day (43 left):** read again and extended: the Californian beads and dentalia (Kroeber,
  Fauvelle), the North Russian rouble, the Central American real, the Nepalese mohar, the Buenos Aires peso, Uganda's
  cowries, the Peruvian inca, Abyssinian salt, the Canadian livre, Maryland's tobacco, the Portuguese libra and Pegu's
  ganza. The Kalachuri quotation said the coins "were plainly" the king's; the endowment of a hundred rupakas replaces
  it. Danish Mønt's page (Galster) now answers 404, so X-DKM's quotation could not be read again.
- **Articles:** 44 pages had an article that opens with one sentence. Another 18 now show the section on their own
  period (`SECTION_FOR`). Passages that such a section contains are shown there, not twice.
- **Sections cut short:** a last line that led to a list or a heading ("at the following rates:", "Older Coins") is dropped.
- **Wrong links found on the way:** "BBS" (Babylonian Boundary-Stones) opened Barbados sugar on 32 mentions, "MMA" (the
  Maldives Monetary Authority) the Arakan tanka, "XRP" the Ragusan perpera, and Parma's "Italian lira" of 1860 Tuscany's
  provisional lira.

**A currency's only picture is from its own region** (the user, the same day). Of the 155 with one picture, twelve were from elsewhere or from a place not known, and were replaced
([list](../../scripts/pictures/README.md#pictures-from-the-wrong-region-replaced-2026-12-31)). Bornu's strips, first shown by a shirt, have had a British Museum cloth of three such strips since later that day; Wadai's were shown by a sultan's home until the user allowed the Musée du quai Branly's photograph of one, the same day ([list](../../scripts/pictures/README.md#the-goods-themselves-and-sichuans-notes-2026-12-31)).

### 2026-12-31: Who gathered Paraguay's yerba (a note for `X-PYH`)

- **Used:** Ruiz de Montoya, _Conquista espiritual_ (Madrid, 1639; public domain), ff. 8–9, read on the page images of the Internet Archive's copy, as its text layer garbles the long s. He saw the
  yerba forests of Maracayú himself. He gives the tribute as five pesos huecos, or a month's labour, later doubled to ten, or two months. Perusset (2011) and
  Pastore (1990, n. 11) agree that settlers used encomienda labour for yerba; Pastore, p. 11, has the missions' deaths and their plantations.
- **A rate for 1639, C:** "por vn patacon de ocho reales de plata dan tres pesos huecos, en frutos de la tierra" (f. 2). It is the rate that Saguier gives for 1621 from Garavaglia, so 1622–38
  are joined, at E (`X-PYH`, reach 18). Nothing is given for 1640–1788. The year is the book's; Montoya had left the province a little before.
- **Not used:** Gortari (2017, _Transatlantic Studies Network_ 3, p. 41) writes of the "masiva esclavización" of Guaraní, citing Garavaglia, whose book was not seen. Perusset and Pastore describe the
  labour as the encomienda, which the law kept apart from slavery, though Pastore says that one form of it (the _originaria_) disguised slavery. The note says "forced".
- **Not found:** a source on who gathered the yerba late in the 1700s. Gortari (p. 46) quotes a bishop's report of 1761 on the hardships of the _peones_ who carried it.

### 2026-12-31: Morocco's copper falus (R-177)

`X-MAF`. The app had two mentions of the falus and no explanation; its account of the floating rate rested on one sentence of Wikipedia.

- **The word:** the plural of _fals_, the general Arabic name for a copper coin (Pamuk, p. 38). Only Morocco's is this currency, so the Afghan, Bukharan, Tunisian and Mamluk
  pages don't link to it. The Afghan page has a note.
- **Two counts:** Kelly (1821) and Noback (1858) have 24 falus to the blanquil or mouzouna, Noback as six _quartes_ of four. The American consul in 1879 has six, so the quarte
  had taken the name. Foucauld's coin of a sixth of a mouzouna agrees. Erckmann (1885) still counts the old way: his piece of 16 is the coin catalogued as 4 falus. Each rate
  counts the falus of its time.
- **Rates:** ounces or mithqals of copper to the dollar, times that count. 1879 is the best: a consul's report in copper ounces. 1877 is al-Nasiri's, 63 ounces at Marrakesh and
  53 at Fez, dated by the lunar eclipse of 23 August 1877. Beyda's 1873 and 1893 were read on the page image; the scan's text garbles them.
- **Empty:** 1853–72, as no source says when the count changed. Wikipedia dates the floating rate to 1862, after Pennell, whose book was not seen.
- **Moved:** the two pictures of copper falus on the mithqal's page are now on the falus's own.
- **Not found:** Michaux-Bellaire, _Archives marocaines_ XI. The Internet Archive's set of the journal lacks a labelled copy.

### 2026-12-31: The falus's empty years (R-177, second part)

- **1853–72, now filled.** Godard (1860): 24½ to 25 ounces to five francs in trade, 19 by tariff. Rohlfs at Fez (1861–62): 20 centimes pass for an ounce, and six falus make a
  mouzouna. Leared (1872): 32½ ounces by decree, at times 36, and 24 falus to the ounce. The US consul's report of 21 April 1871 also has 32½, and 34¼ for the Spanish dollar (the
  scan's text says 34½; the page image 34¼).
- **When the count changed:** between 1852 (Noback: 24 to the blanquil) and 1854 (Durrieu: a falus of four maravedis, which is the old quarte). The series puts it at 1853. Torrijos
  (1859) still has the old falus at one maravedi, so both counts were in print for a time.
- **The decree of 1852** is in al-Nasiri (pp. 188–189, letter of 14 Rabi II 1268): 20 ounces to the pillar dollar, 19 to the other, 4½ mouzounas to the small dirham. It matches Noback.
  He also has 16 ounces in AH 1258 and 1261 (1842 and 1845).
- **The 1700s:** Windus (1721), Chénier (to 1782) and Lempriere (1789–90) all count 24 to the blanquil and value the blanquil in their own money. Chénier's gives about 770 to the
  Spanish dollar, less than the 864 of 1767; he may have rounded.
- **Not used:** Godard's 4 centimes to the mouzouna, which doesn't fit his own 25 ounces (5 centimes would). Braithwaite (1729): the scan has 20 falus to the blanquil, the only
  source that does. Pidou de Saint-Olon (1693) has 24.
- **Read without a rate:** the US Commercial Relations volumes of 1863, 1865, 1866, 1872 and 1873; Tate (1874), which repeats Noback; Richardson (1860); Hooker (1878).

### 2026-12-31: The mithqal from the same books (R-177, third part)

- **1853–78:** the falus's sources give ounces to the five-franc piece or the dollar, and ten ounces are a mithqal. These are copper ounces, as the figure for 1879 already was.
- **1690–1790, new:** Beyda (about 1700 and 1767), Windus (the ordinary ducat of ten ounces at 6s. 8d.), Chénier and Lempriere. 1722–66 stays empty.
- **1837–45:** al-Nasiri has 16 ounces in 1842 and 1845, so the rate now holds to 1845 instead of rising on a line from 1837.
- **The changeover to the rial (1882)** is 10 mithqals, tier C, from Erckmann, where it had been 5.25 taken from 1879, with a note that no source gave one.

## The ox at Athens, in its inscriptions (2026-12-31, R-089)

The user asked why the ox (`X-XOX`) had one year, and for firmer ground. It rested on Plutarch alone. Athens's own inscriptions give what cattle for sacrifice cost, read in S. D. Lambert's translations through a page-fetching tool.

| Date (BCE)        | What                                                                                                                | Drachmas a head           | Used                    |
| ----------------- | ------------------------------------------------------------------------------------------------------------------- | ------------------------- | ----------------------- |
| 440–400 (?)       | [Thorikos's calendar](https://atticinscriptions.com/inscription/OR/146), twice                                      | 40–50                     | 45, D                   |
| 410/9             | [Payments of Athena's treasury](https://www.atticinscriptions.com/inscription/AIO5/pp-1-11): 5,114 for the hekatomb | 51, if 100 head (derived) | In the note, as a check |
| 377/6–374/3       | [109 head for the festival on Delos](https://atticinscriptions.com/papers/aiuk-3), 1 talent 2,419                   | 77.2 (derived)            | C, for 377–350          |
| 363/2             | [The Salaminioi](https://atticinscriptions.com/inscription/RO/37)                                                   | 70                        | Its low                 |
| about 375–350 (?) | [Marathon's calendar](https://atticinscriptions.com/inscription/AIO1/2), several times                              | 90                        | Its high                |
| 329/8             | [Eleusis](https://epigraphy.packhum.org/text/3897), l. 290: three at 400 each                                       | 400                       | No: a shortage          |

- **Silver:** at the drachma's 4.31 g, 194 g and 333 g (derived).
- **Between them, nothing:** 593–441 and 399–378 BCE stay empty, and no point is joined to another.
- **Limits:** animals fit for a god, so perhaps dearer than others. Thorikos's date is disputed; some put it at 385–370. Where the Delos cattle were bought isn't said. The shortage of 329/8 is [Bubelis's reading](https://classicalstudies.org/annual-meeting/144/473bubelis).
- **Not used:** 90 to 100 drachmas in the later 4th century BCE, an estimate of the editors of [CGRN 92](http://cgrn.ulg.ac.be/file/92/); Athens's own calendar, whose prices can't be matched to its animals; and "about 50" in a book on cavalry, which gives no better ground.
- **Under Cattle (`X-XCT`), not the ox.** The user asked whether the two should be one. The ox was a measure of worth before Athens had coins; these are prices in coins. The Greek _bous_ is a cow or an ox.
- **The ox's own years** now begin in 750 BCE, for Homer, with Draco about 621 (Ridgeway 1892; [Semenova 2011](https://www.researchgate.net/publication/227371073), search extract, puts the poems in the 9th–8th centuries). No price in metal was found before Solon's.
- **How the data was written:** the full build needs sites that this workspace can't reach. The points were written with the builder's own code into `history.json`, `catalog.json` and `details.json`, and the summary was built as usual. The next full build may put the new notes and source in another order.

## Cattle as money (2026-12-31, R-181)

Asked for by the user: other early uses of cattle that deserve a currency, why each is one, and whether they can be unified.

**What makes one a currency here:** people reckoned debts or payments in it; the source says so; and it has its own value, place and years. A price of a cow isn't enough: that goes under Cattle.

| Currency             | Years       | What was reckoned in it     | One animal                                     | Sources                                                                                                                                                                                                                         |
| -------------------- | ----------- | --------------------------- | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Early Greece `X-XOX` | 750–594 BCE | Worth of goods; fines       | 21.5 g of silver in 594; E                     | Above                                                                                                                                                                                                                           |
| Early Rome `X-XRB`   | 454–430 BCE | Fines                       | 100 lb of bronze, 269 g of silver (derived); E | [Gellius 11.1](https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Gellius/11*.html); [Frank 1923](https://penelope.uchicago.edu/Thayer/E/Roman/Texts/secondary/FRAAHR/5*.html) for 120 to 1                                     |
| Ireland `X-IEB`      | 600–1500    | Fines, rents, honour prices | 1 ounce of silver; D                           | Kelly 1997 (R-089)                                                                                                                                                                                                              |
| Wales `X-GBB`        | 945–1284    | The price of a life         | 60 pence, 3 ounces; D                          | [The laws](https://www.maryjones.us/ctexts/laws_hywel_dda.html); [Seebohm 1902](https://www.gutenberg.org/ebooks/56145)                                                                                                         |
| Scotland `X-GBK`     | 1124–1304   | The price of a life         | 3 ores, 48 pence; D                            | Seebohm 1902, the Old French text; [_Scotland in the Middle Ages_](https://electricscotland.com/history/middleages/chapter6.htm), ch. VI, for 16 pennies an ore                                                                 |
| Iceland `X-ISG`      | 1186–1500   | Tithes, leases, sales       | 120 ells of cloth; D, C from 1301              | [_Lexicon of Medieval Nordic Law_](https://books.openbookpublishers.com/10.11647/obp.0188/appendixD1.xhtml); [Sigurdson 2011](https://etheses.whiterose.ac.uk/id/eprint/2610/1/Erika_Sigurdson_Thesis_2011.pdf), search extract |

**All are local, and can't be one currency.** Each law set its own value: a Welsh cow was three Irish ones, and a Scottish cow 48 pence to the Welsh 60. One "cow" for all would have no single value.

**What unites them is the animal.** One of each is now one head of the good Cattle, for conversions "in cattle" only (`SAME_CATTLE`, by `ownHub`), and the Kazakh sheep one head of Sheep. So an ox of Homer's, which has no price, can be followed to today. Other money's prices of cattle are untouched.

**One head for one head isn't equal worth** (the user's point, 2026-12-31). So the link is E, says that it counts animals, and is used only when chosen. What one cow or ox came to, by the app's own data (derived; some places use another's wages or wheat):

| Place               | Days of unskilled work | Hectolitres of wheat |
| ------------------- | ---------------------- | -------------------- |
| Ireland, 1000       | 14                     | 1.2                  |
| Scotland, 1275      | 24                     | 2.2                  |
| Wales, 1275         | 30                     | 2.8                  |
| Iceland, 1300       | 34                     | 3.3                  |
| Athens, 363 BCE     | 52                     | 7.7                  |
| England, 1275       | 61                     | 5.6                  |
| United States, 2025 | 14                     | 98                   |

- **Rome's** pound of 322.8 g and 120 to 1 are of later centuries. Festus and others differ on which law set the values; either gives the same figure.
- **Scotland's** date is argued over: some put the laws before David I, and [one study](https://www.researchgate.net/publication/326625223) links them to Galloway.
- **Left that day, and done on 2027-01-01** ([below](#cattle-as-money-the-rest-2027-01-01-r-181)): Iceland's value by date, the Welsh quotations, India, the Germanic laws, the Avesta and the pictures.
- **The map's** new areas and places were worked out from the original borders (Cliopatria 0.2.2, Natural Earth 5.1.2). The same code gave 247 of 248 countries' rows exactly as the full build has them.

## Cattle as money: the rest (2027-01-01, R-181)

What the first pass left. The test is the same: people counted or paid in cattle, and a source says so. Three more places pass.

| Currency                       | Years          | What was reckoned in it                                                              | One animal                             | Tier |
| ------------------------------ | -------------- | ------------------------------------------------------------------------------------ | -------------------------------------- | ---- |
| Ancient India `X-INX`          | 1000 BCE – 600 | Prices where no unit is named, “probably the cow”; gifts and penances                | corrected by R-187, below              | E    |
| Sasanian Iran `X-IRO`          | 224–651        | The “ox-contract”; healers' fees by the worth of an ox; cleansers' fees in livestock | 12 istīrs, 48 drachms, in 501–651 only | D    |
| Old Saxony `X-DEY`, a yearling | 797–803        | The Saxons' solidus: a year-old ox, or grain, honey or 12 pence                      | 12 Frankish pence                      | C    |

**Iceland, by date.** McCooey (2017), _Farming practices in pre-modern Iceland_, [University of Birmingham](https://etheses.bham.ac.uk/id/eprint/7371/), pp. 80–83. Copyright: read from a copy in the cache, for figures and short quotations.

- The cow-value “became fixed at this value”, 120 ells, in the first half of the 14th century. So 1301–1500 is 120 ells, C.
- Before, charters have 72 to 120 ells, and the Árnes assembly's list of about 1200 has 33 ounces, or 198 ells at 6 to the ounce (derived). So 1186–1300 is 120 with 72 to 198 as its range, D.
- It was a unit of account: a man in _Sturlunga saga_ has “a hundred kúgildi” invested, and “this does not mean that the character had under his control 100 cows”.

**Wales.** Both quotations stand, and were read on the page images of [_Welsh Medieval Law_](https://archive.org/details/welshmedievallaw00howeuoft) (1909): p. 168 (six kine and six score kine) and p. 218 (three score pence).

**India.**

- [_Vedic Index_](https://archive.org/details/vedicindexofname01macduoft) I (1912), p. 196: ten cows for an image of Indra, and “the unit was probably the cow”.
- Kane, _History of Dharmaśāstra_ IV, pp. 128–129: cows could be given in place of a penance, and their price in place of cows. His page also gives 360 cows for the penance for the gravest sins, killing a Brahmin first among them. That is in effect a sum for a killing, so it isn't used or quoted. Kātyāyana has 32 paṇas a cow, and 16 paṇas are a purāṇa. Another rule has 1 purāṇa for a cow and 3 for one in milk, which is the range.
- Kane III, p. 121, note 162: a purāṇa of about 57.6 grains. Kane dates the jurist Kātyāyana to the 4th to 6th century (vol. I, read as a text on the web), and says that “several works were ascribed to Kātyāyana, though they were composed by different persons”.
- **Not certain:** that the verse on the price, known from a later writer's quotation, is by that Kātyāyana. So E. Kane himself turns the 32 paṇas into about 26 tolas of copper; the silver here is by his 16 paṇas to a purāṇa.
- **Withdrawn the same day** ([R-187](#what-cattle-were-worth-by-place-and-date-2027-01-01-r-187)): the verse is from a ritual list of the 10th to 16th century.
- The passages in vols. III and IV and the _Vedic Index_ were read on page images.

**The Avesta.** _The Vendîdâd_, [Sacred Books of the East IV](https://archive.org/details/MullerSacredBooksOfTheEastVolIV1880TheZendAvesta) (1880), pp. 35, 85 and 129, on page images.

- The Avestan text has the contracts and fees. The value, 12 istīrs or 48 dirhems, is in the Pahlavi commentary.
- **The commentary's date** is put between the 6th and the 9th century. That comes from a search extract of the Encyclopaedia Iranica, whose site refused the request. The page itself would settle it.
- The years are the Sasanian empire's. The text is older, by how much is disputed.

**The Germanic laws.** From Seebohm (1902), chs. VI and VII, with the Latin.

- **Saxony counted in cattle.** The capitulary of 797 and the Law of the Saxons define the solidus as the animal, so it is a unit. A list added to the law has a year-old calf at one solidus, a four-year-old ox at two and a good ox at three, so two yearlings are taken as a head.
- **The Ripuarian Franks only priced them.** Title XXXVI lists what may be given for a sum in solidi owed for a killing: an ox is 2. So it is a price, under Cattle, for 630–675, D.
- **The Alamans only priced them too:** 5 tremisses for the best ox. Not added, as it gives the best ox only.

**No price of a person is used.** These laws set cattle beside compensation for a killing, and the Vendidad has a contract “to the amount of a man”. None of those sums is a rate here, and they aren't quoted for the three.

**Pictures** come from each currency's own country, all free: an ox on cast bronze (Rome), a Welsh Black at Dolgellau, Highland cattle, a cow in Iceland, a relief at Mahabalipuram, a Persian seal, and red upland cattle in Westphalia. The seal is 700 years older than the Sasanians, and its caption says so. The Metropolitan Museum's service no longer answers, so no Sasanian seal was found.

**The map:** `X-IRO` takes the empire's borders to 643, then today's Iran, as the empire fell. `X-INX` is over today's India and Pakistan, dotted, to 600 BCE, as no borders of its states are known before. Then it follows the northern states of each time, as the punch-marked coins do. The texts don't say how far counting in cows went.

## The Persian governors' stater of Tarsus (2027-01-01, R-182)

Asked for by the user, as the Parthian drachm's page names “Achaemenid satrapal coinage”.

**Which coins are meant.** Wikipedia's sentence rests on Rezakhani (2013), p. 767. [That chapter](https://www.academia.edu/3983852) takes the soft cap of Arsaces I's obverse from a coin of Tiribazus, and the seated figure with a bow of the reverse from one of Datames. Datames's were struck at Tarsus. The link is the design, so the drachm has no changeover from the stater.

**Weight and years**, from [Veselý's tables](https://dismountingrider.info/weight-analyses/comparative-analyses/comparative-analyses-aspendos-tarsos-cilicia-trachea/), read on the page:

| Governor    | His dates (BCE) | Coins | Median, g | Used for (BCE) | Silver at 94%, g (derived) | Tier |
| ----------- | --------------- | ----- | --------- | -------------- | -------------------------- | ---- |
| Tiribazus   | 388–380         | 35    | 10.22     | 386–381        | 9.61                       | D    |
| Pharnabazus | 380–374/3       | 87    | 10.64     | 380–374        | 10.00                      | C    |
| Datames     | 384–361/0       | 104   | 10.50     | 373–362        | 9.87                       | D    |
| Mazaeus     | 361/0–334       | 102   | 10.75     | 361–334        | 10.11                      | C    |

- **The start:** 386, when [Lewis](https://cccrh.org/publications/wp-content/uploads/2019/03/2019-02-coins-of-tarsus-part-1-web.pdf) has Tiribazus first strike at Tarsus. Veselý has about 388. Tarsus had struck staters before, not for a governor by name; they aren't in the entry.
- **The end:** 334, before Alexander took the city. His governor Balacrus went on with the same kind of coin to about 323 (62 coins, median 10.82 g). Alexander's drachma follows here, as he struck his own coins there.
- **Fineness:** 94.2% for a coin of Pharnabazus's kind and 93.4% for one of Mazaeus, struck at Tarsus ([von Rauch 1874](https://archive.org/details/dli.ministry.24989), p. 38, read on the page; [more below](#governors-byblos-arwad-and-orodes-ii-2027-01-01-r-182-r-184)). Wikipedia gives 94–95% for the siglos by the middle of the century. 94% lies between.
- **Two sigloi:** [SILVER](https://silver.kbr.be/Tarsus) calls it a double siglos on the Persian standard. By the app's figures it was worth 1.9.
- **The map** shows today's Mersin, Adana and Osmaniye, dotted: how far the coin went isn't known.
- **How the data was written:** with the builder's own code, as the full build can't run here. The area was made from Natural Earth's provinces with the map's own code and added to `today.json`. The next full build may order these entries differently.

## The shekels of Tyre and Sidon under Persia (2027-01-01, R-184)

Asked for by the user, from the Parthian drachm's page, which names the Attic and Phoenician standards.

**Which coin each standard opens** (`currency-links.ts`):

- **Attic:** Athens's drachma.
- **Phoenician:** the Ptolemaic drachm, 3.55 g. [Wikipedia](https://en.wikipedia.org/wiki/Ptolemaic_coinage) has “Phoenician weight, also known as Ptolemaic weight”. “The Phoenician” alone opens it only where the same sentence has spoken of a standard and nothing follows the name.
- **The quotation is of 1911.** [Sellwood (1983)](https://www.cambridge.org/core/books/abs/cambridge-history-of-iran/parthian-coins/8983096E4998F18E4F7824939FE82340) derives the Parthian standard from the Attic, and [Tandon](https://people.bu.edu/ptandon/Paratarajas.pdf) shows it growing lighter. The page now says so.

**Weights** are medians in the KBR's [SILVER](https://silver.kbr.be/Tyre) database, read on its pages. **Silver** is from [Elayi (2016)](https://open.rstfen.cnr.it/index.php/rsf/article/view/46), pp. 77–78, and [Duyrat and Ponting](https://ora.ox.ac.uk/objects/uuid:d012fdb4-bd65-4a73-ae9b-db8fcaaf40d4), p. 10, both read through a page-fetching tool.

| Coin                 | Years (BCE) | Weight, g | Silver                             | Silver, g (derived) | Tier |
| -------------------- | ----------- | --------- | ---------------------------------- | ------------------- | ---- |
| Tyre, shekel         | 450–426     | 13.60     | “Very pure”, taken as 97%          | 13.2                | D    |
|                      | 425–394     | 13.40     | Between very pure and 65.9%: 82.5% | 11.1                | D    |
|                      | 393–358     | 13.30     | Often 25–30% copper: 72.5%         | 9.6                 | D    |
|                      | 357–333     | 8.60      | 99%                                | 8.5                 | C    |
| Sidon, double shekel | 435–402     | 28.00     | 0.51–6.6% copper: 96.5%            | 27.0                | C    |
|                      | 401–373     | 27.60     | The same                           | 26.6                | C    |
|                      | 372–368     | 27.60     | Falling; about 93%                 | 25.7                | D    |
|                      | 367–366     | 27.60     | 74.2%, one coin                    | 20.5                | D    |
|                      | 365–333     | 25.70     | 99%                                | 25.4                | C    |

- **Sidon's two accounts agree** (settled the same day). Duyrat and Ponting's “0.51 to 6.6%” copper and Elayi's 74.2% silver rest on one table, in Elayi and others (2007). Duyrat and Ponting chart its 20 coins (p. 11, Fig. 12, looked at on the page): the ninth has about 24.6% copper, which is Elayi's coin, and the sentence leaves it out. No coin lies between it and the next, at about 7% copper and lead. So the years of decline are taken at 93%, and only 367–366 at 74.2%. The chart gives no dates for its coins.
- **Two cities, two currencies.** From 357 BCE Sidon's shekel weighed 12.8 g and Tyre's 8.6.
- **The early Tyrian shekel isn't the later one** (`X-XTY`, 126 BCE – 66 CE). Tyre struck the coins of Alexander and of later kings between them. The later weight came with the kings' second coinage at Tyre, “no longer Attic, but approximates to the Ptolemaic”, and went on “even after Tyre regained its freedom” ([Rogers 1927](https://numismatics.org/digitallibrary/ark:/53695/nnan66206), read on the page).
- **Ends:** Alexander's coins replaced both in 333/332 BCE.
- **The map** shows today's South Lebanon, dotted, for both.
- **How the data was written:** with the builder's own code, as the full build can't run here.

## The Parthian drachm's silver by reign (2027-01-01, R-184)

Asked for by the user. It replaces one value for every year, 3.85 g taken as fine. Orodes II's row was changed later the same day, from [Caley's hoard](#governors-byblos-arwad-and-orodes-ii-2027-01-01-r-182-r-184).

**Sources:**

- **[Gordus (2008)](https://www.parthia.com/parthia_stats_gordus.htm)**, 194 drachms in American collections, each with its king, its weight and its silver by neutrons. The table was read in a browser. Taking the coins of 2.5–6 g with one king and more than 10% silver gives exactly his 194. Four are under Arsaces II, at 55–85% silver; they look misplaced, so they aren't used.
- **Caley (1955)**, 37 chemical assays, as [NumisWiki](https://www.forumancientcoins.com/numiswiki/view.asp?key=Silver+Content+of+Parthian+Drachms) lists them. The book was later read on [the American Numismatic Society's page](https://numismatics.org/digitallibrary/ark:/53695/nnan27892); Table XVIII has the same figures.
- **[Tandon](https://people.bu.edu/ptandon/Paratarajas.pdf)**, p. 32, for the first kings' weight.

Each value is the median, over a reign's coins, of weight times silver (derived). The range is the middle half. The kings named are those whose coins were measured; they stand for the years shown.

| Years       | Kings                                     | Coins | Weight, g | Silver, % | Silver, g | Range, g  | Tier |
| ----------- | ----------------------------------------- | ----- | --------- | --------- | --------- | --------- | ---- |
| 247–172 BCE | Arsaces I and after                       | –     | 4.1       | 94.6      | 3.88      | 3.69–4.03 | D    |
| 171–139 BCE | Mithridates I                             | 16    | 4.05      | 92.2      | 3.73      | 3.47–3.97 | C    |
| 138–124 BCE | Phraates II                               | 12    | 3.67      | 85.3      | 3.12      | 2.80–3.31 | C    |
| 123–88 BCE  | Mithridates II                            | 45    | 3.97      | 88.3      | 3.45      | 3.26–3.61 | C    |
| 87–58 BCE   | Sinatruces, Phraates III, Mithridates III | 28    | 3.90      | 79.0      | 2.99      | 2.78–3.19 | C    |
| 57–39 BCE   | Orodes II                                 | 144   | 3.85      | 62        | 2.40      | 2.07–2.84 | C    |
| 38–3 BCE    | Phraates IV                               | 20    | 3.83      | 68.8      | 2.69      | 2.38–2.77 | C    |
| 2 BCE – 39  | Phraates V, Vonones I, Artabanus II       | 13    | 3.70      | 81.0      | 2.89      | 2.85–2.97 | C    |
| 40–50       | Vardanes I, Gotarzes II                   | 14    | 3.64      | 74.9      | 2.81      | 2.69–2.84 | C    |
| 51–104      | Vologases I to Pacorus II                 | 12    | 3.60      | 69.5      | 2.44      | 2.25–2.64 | C    |
| 105–190     | Mithridates IV, Vologases IV, Osroes II   | 23    | 3.74      | 73.1      | 2.62      | 2.47–2.83 | C    |
| 191–224     | The last kings                            | 7     | 3.71      | 62.0      | 2.33      | 2.15–2.40 | D    |

- **Why the neutron figures.** They are near Caley's chemistry: 92.2% against 91.7% for Mithridates I, 74.9% against 77.6% for Gotarzes II. Gordus's other method, from a streak of metal, reads 4–22 points higher, by reign.
- **Orodes II** has no good neutron figures. His value is the median of 144 coins of one hoard, which Caley measured in another way.
- **Against an older view.** [Alram](https://www.kavehfarrokh.com/iranica/parthian-era/professor-m-alam-parthian-coinage/) has weight and fineness almost unchanged for four centuries outside the north-eastern mints. The coins measured don't bear that out.
- **Limits.** The kings are those of Sellwood (1971), and some types have since been given to others. Collections favour good coins. Phraates II's one assay by Caley, 70.9%, is below Gordus's.
- **Links** that compare silver were worked out again: Babylonian shekel, Seleucid drachm and Sasanian drachm. The Sasanian held about 1.7 times the last Parthian.

**Pictures** of the Tarsus stater, both Phoenician coins and the Lydian silver stater (R-182) now show on their pages, from Commons. Their small icons need the full build.

## Governors, Byblos, Arwad and Orodes II (2027-01-01, R-182, R-184)

The open parts of both tasks. Two currencies were added and three values changed.

**Byblos and Arwad**, from [Elayi (2016)](https://open.rstfen.cnr.it/index.php/rsf/article/view/46), pp. 74 and 78–79, and [Duyrat and Ponting](https://ora.ox.ac.uk/objects/uuid:d012fdb4-bd65-4a73-ae9b-db8fcaaf40d4), pp. 9–11:

| Coin                     | Years (BCE) | Weight, g | Silver                         | Silver, g (derived) | Tier |
| ------------------------ | ----------- | --------- | ------------------------------ | ------------------- | ---- |
| Byblos, shekel (`X-XBY`) | 450–431     | 9.42      | Not given; taken as 98%        | 9.23                | D    |
|                          | 430–421     | 13.66     | The same                       | 13.4                | D    |
|                          | 420–401     | 14.21     | Falling to 91.6%; 94.5%        | 13.4                | D    |
|                          | 400–333     | 13.18     | “More than 99%”                | 13.0                | C    |
| Arwad, shekel (`X-XAW`)  | 440–411     | 10.48     | “High-quality”; taken as 98.5% | 10.3                | D    |
|                          | 410–341     | 10.48     | Falling to 94.8%; 96.5%        | 10.1                | C    |
|                          | 340–333     | 10.07     | 98.9%                          | 9.96                | C    |

- **A misprint.** Elayi, p. 78, has Byblos's first rise in weight “vers 335-325”. Page 74 has 435–425 for the same coins, and the kings that follow need it, so that is used.
- **Byblos before 420.** Duyrat and Ponting say the coins of the end of the century were the most alloyed, with 1.4–5.7% copper. The earlier ones had less, so 98% is taken.
- **Arwad's weight is the Persian one,** as in Cyprus and Cilicia ([Head 1911](https://snible.org/coins/hn/syria.html), p. 773), and not the Phoenician.
- **Arwad's last king, Gerashtart.** His dated coins have the years 10 to 17 (Head, p. 788). If the last is 333/332 BCE, the first is 340/339 (derived). Dealers read the dates otherwise and start him as late as 339.
- **Weights checked** against the medians in SILVER: for Byblos 9.40, 13.20, 14.30, 13.30 and 13.00 g, in order. It has none of Arwad's coins before Alexander.
- **Ends:** Alexander's coins replaced both (Head, pp. 773 and 789). Both kings went over to him with their ships (Arrian 2.20).
- **The map** shows today's Mount Lebanon and Tartus provinces, dotted.

**The assayed coin of Mazaeus was struck at Tarsus.** [Von Rauch (1874)](https://archive.org/details/dli.ministry.24989), p. 38, was read on the page image. No. 30 is “Cilicia. Tarsus”, a seated Jupiter and a lion tearing a bull, 934. No. 29 is a Persian satrap of Cilicia, a helmeted head and a seated Jupiter, 942. That is the kind SILVER gives to Pharnabazus at Tarsus, so his value is now C. The prices he prints, 18½ and 16½ Silbergroschen, come to 10.3 and 9.2 g of silver (derived), so both were staters. [Hammer (1907)](https://archive.org/details/kpbc.umk.pl.Magazyn_376_08_nr_1-2_269321), p. 84, repeats both figures and calls the second coin small, which its price doesn't bear out.

**Mallus, Issus and Soli** struck the same stater for Tiribazus, 388–380 BCE. SILVER's median is 10.60 g for each. They are in the Tarsus stater's first period, as the top of its range. No assay of theirs was found.

**Orodes II** now has 2.40 g of silver, C; it was 2.57 g, D. [Caley (1955)](https://numismatics.org/digitallibrary/ark:/53695/nnan27892), Table XLIII, has 144 of his coins from one hoard, weighed in air and in water, which shows their silver. Ten were also assayed, and agreed. The table's averages are 3.84 g, 620 fine and 2.38 g. The medians, worked out here, are 3.85 g, 62.5% and 2.40 g. Table XVIII's thirteen assayed coins average 607 and 2.32 g. Ten of them are from the hoard, and Caley says that poor coins were chosen. Sellwood's coins, at about 74%, are the top of the range. One hoard may not stand for the whole reign.

**Looked for and not found:**

- **Caria and Lycia: no measured silver,** so no currency. Hammer (1907) has none, and searches for analyses found only later coins. The weights are known, as medians in SILVER:

  | Coin                                                        | Years (BCE) | Weight, g |
  | ----------------------------------------------------------- | ----------- | --------- |
  | Hecatomnus, Mylasa, tetradrachm                             | 392–377     | 14.50     |
  | Mausolus, Idrieus and Pixodarus, Halicarnassus, tetradrachm | 375–335     | 15.20     |
  | Orontopates, tetradrachm                                    | 336–334     | 15.00     |
  | Lycia, stater with a boar                                   | 520–480     | 9.10      |
  | Lycia, Kuprlli                                              | 450–425     | 9.50      |
  | Lycia, Kherei, Kheriga and Erbbina                          | 450–390     | 8.20–8.40 |

  An analysis of any of these coins would settle it. Kraay and Emeleus (1962), _The Composition of Greek Silver Coins_, wasn't read.

- **When Tyre's silver fell.** Duyrat and Ponting's chart (p. 12, Fig. 13) has 39 coins in order without dates: seven good ones, four at about 9–19% copper and lead (one of them at 56%), eight mostly at 27–34%, three at 6–15%, then nearly pure ones. So it fell in steps, but the years aren't there. Elayi and others (2008), _Numismatic Chronicle_ 168, p. 20, Table I, would settle it. It is on JSTOR, for a fee. The values stay.
- **Parthian silver before Mithridates I.** The one assay, 94.6%, is von Rauch's no. 22 (p. 37), a coin he gives to Arsaces I. Caley says “the correctness of this attribution is very much in doubt”. Its price, 7²⁄₁₀ Silbergroschen, comes to about 4.0 g of silver (derived), near the value used. [Khademi Nadooshan and others (2009)](https://eijh.modares.ac.ir/) start with Mithridates I, at 90.9–96.3%. Analyses of Sellwood's types 1–7 would settle it. The value stays D.
- **Quotations on Academia.edu:** checked later the same day, in copies the user supplied; [see below](#three-papers-and-the-later-sigloss-silver-2027-01-01-r-182).

**Pictures:** Arwad's and Byblos's are coins in the Bibliothèque nationale de France, in the public domain, from Commons.

## Three papers, and the later siglos's silver (2027-01-01, R-182)

The user supplied the three papers that Academia.edu keeps behind a check for robots. Each was read on the page.

- **The quotations are right.** Rezakhani (2013), pp. 766–767, has both borrowings by the Parthian drachm: the soft cap from Tiribazus, the seated figure with a bow from Datames. Sheedy's words on Tarsus are on p. 465 of a chapter in _Byzantium to China_ (Brill, 2022), pp. 461–482. Petac, Niculescu and Georgescu is _Numismatic Chronicle_ 171 (2011), pp. 1–5.
- **Von Rauch's two coins.** Petac and others (p. 1) also give them to Pharnabazus, 94.2%, and Mazaeus, 93.4%. That confirms the tiers above.
- **The Persian siglos, 400–330 BCE, held less silver than the app had.** It was 94.5% throughout, from Wikipedia. Petac and others list six measured coins:

  | Measured by      | Silver, %  | Years they give (BCE)     |
  | ---------------- | ---------- | ------------------------- |
  | Lenormant, 1870s | 94; 93     | About 400, or soon after  |
  | Von Bibra, 1873  | 90.1; 88.4 | The same                  |
  | Petac and others | 78.25      | About 370                 |
  | Petac and others | 92.48      | About 350–340, from Ionia |

  So 400–361 BCE now has the middle of the first five, 90.1%: 4.96 g of silver. 360–330 has 92.5%: 5.09 g. Both stay D. The authors themselves call the evidence “extremely limited in scope”. Before 400 nothing changes: the Persian coins they list have 96.1–98.1%, and the app 97.5%.

- **The Ionian coin isn't a currency of its own here.** It weighs 5.39 g and has a map on its back. The authors say it is a royal issue or a governor's, and that its mint is disputed. It is a siglos either way.
- **Links:** a siglos was worth 1.18 Attic drachmas at the end, not 1.21.

## The yearly rebuild (2027-01-01, R-183)

The full build, run twice: first on the cache as it was, then with the yearly files downloaded again.

- **First run:** every historical rate and price came out as committed, with the entries added without a full build (`X-XLS`, `X-XRB`, `X-GBB`, `X-GBK`, `X-ISG`, and `X-XOX`'s new name). The siglos gained the colour it lacked, and a few lists their usual order.
- **No yearly figure for 2026 came with it.** The IMF has 2026's months to October for most countries and November for some, and the ONS to November. None has the whole year.
- **New for 2025:** the deflators of Bermuda and Monaco.
- **Restated by the World Bank:** Lebanon 2020–23 (its conversion factor; 27,309 to 30,477 pounds to the dollar in 2022), Iran 2025 (742,604 to 718,243 rials), and Monaco's deflator, 2016–24, by up to 0.3%. Tanzania, Mauritania, Bosnia, Gambia and Vanuatu 2025 by less than 0.2%.
- **Syria's conversion factors** are now in the pound of 2026 for every year, a hundredth of before. The build read them as the old pound, so `UNIT_FIXES` names the unit. Its rates are as they were.
- **Kept from before:**
  - `wb-FP.CPI.TOTL.json`, of 2026-11-29. The newer file still lacks Nepal 2017–2025 and Libya 2025, and its Equatorial Guinea 2021–23 averages months that jump by 9% in July 2021 ([R-115](investigations/R-115-yearly-prices/2026-12-18-recent-years.md)).
  - The four `bis-*` files, of 2026-11-29 and 2026-12-03: the BIS's service answered 503 for over half an hour. Tried again below.
- **Prices for 2025, added by hand** (the user's decision), as the databases end in 2024 and conversions to today would be rated D:
  - **Gambia:** +7.8%. The IMF's months to October, then the statistics office's [178.00 for December](https://www.gbosdata.org/downloads/117-cpi-2023) and 177.28 for November (Trading Economics; the office's own 6.9% for the year to November agrees).
  - **Somalia:** +3.7%, [the office's average for 2025](https://nbs.gov.so/wp-content/uploads/2026/02/CPI-December-2025.pdf). The IMF's outlook has the same.
  - **South Sudan:** +107.1%, D. The official index stops in May 2025: the World Bank says “CPI publication stopped due to lack of resources” ([2025 report](https://documents1.worldbank.org/curated/en/099707205122633739/pdf/IDU-ba6a66c4-a6d0-429e-8505-d3a52dff27df.pdf)). June to December follow REACH's basket (median, SSP): May 640,551, then 678,767, 674,571, 677,527, 730,484, 616,072, 603,490 and 568,294. From August 2024 to May 2025 it rose 83%, the official index 89%. The IMF's outlook has +98% for 2025, WFP's prices matched by item and market +100%, and the World Bank's food index +114%. REACH's general terms reserve all rights, so only these figures are cited.
  - **Cuba, 2021–24:** household consumption at current prices over the same at 1997 prices (ONEI, _Anuario 2024_, table 5.2), C, in place of the GDP deflator: 54,345 / 30,364 in 2020, then 286,781 / 29,556, 391,842 / 30,166, 672,820 / 31,083 and 985,863 / 31,125 million pesos. 2021 is +442%, as in [Vidal and Luis](https://doi.org/10.1017/lar.2023.59). Prices rise 17.7 times from 2020 to 2024; the GDP deflator has 10.1 and the consumer index about 3.
  - **Cuba, 2025:** +17.1%, D, the yearly average of ONEI's consumer index, from its bulletins and press reports of them. Pavel Vidal puts the real rise at about 70%.
  - **The note** on Cuba, Bermuda and Monaco said that no consumer price index was found. Cuba and Bermuda publish one, so it no longer says so.
  - Cuba before 2020 and South Sudan's 2026 are [below](#rates-and-prices-for-2026-2027-01-01-r-183).
- **A test:** the check that the last year and today are on one basis (R-008) compared nothing once today's rates were of 2027. It now goes by the newest year with yearly rates.

## Dutch prices, 1800–1899 (2027-01-01, R-185)

The guilder gave a third of what British prices did (R-179). Its exchange rate was not at fault: it stays at 11.0–12.7 to the pound over 1795–1915. Its
price index was. Clio Infra's yearly rates for 1800–1899 have Dutch prices falling to 0.24. British prices fall to 0.66 over the same years.

- **The index now used:** van Riel, [Commodity, product and factor prices in the Netherlands, 1800–1913](https://doi.org/10.24416/UU01-DTZOGY) (Utrecht University, 2021; CC BY 4.0), "consumer price indices.csv",
  1913 = 100. It has every year from 1800. The file agrees with the printed appendix table F.9 (pp. 708–709) in all 114 years.
- **Which of his indices:** "adaptive manual worker", which he calls his standard (p. 691): retail prices, weighed by what working families' budgets show they spent in 1853–63, 1886–97 and 1910–11. Before 1853 the weights stay the same.
  His index for all households ("macro-expenditure") stands higher, joined the same way: 5% in 1800, 27% in 1824 and 11% in 1850 (**derived**).
- **How it is joined:** at 1900 to the BIS's index (B). Before 1800 Clio Infra's rates are kept, rescaled to the new 1800 (C).

| Change in prices | Clio Infra | Smits and others | Van Riel | Britain |
| ---------------- | ---------- | ---------------- | -------- | ------- |
| 1825–1838        | 0.77       | 0.95             | 1.12     | 0.94    |
| 1838–1850        | 0.60       | 0.94             | 0.94     | 0.89    |
| 1850–1862        | 1.11       | 1.25             | 1.15     | 1.20    |
| 1862–1863        | 1.44       | 0.97             | 0.93     | 0.95    |
| 1870–1880        | 0.85       | 1.04             | 1.05     | 0.96    |
| 1800–1899        | 0.24       |                  | 0.56     | 0.66    |

**An older index, used for a few hours on 2027-01-01 and replaced:** Smits, Horlings and van Zanden, [Dutch GNP and its Components, 1800–1913](https://nationalaccounts.niwi.knaw.nl/pdf/newgnp1.pdf) (Groningen, 2000), Table E.1. It has no
figure for 1809–1814 and states no licence. Van Riel collected the prices it is made from. He says it used "a preliminary selection of wholesale price series" from his study (p. 670). The book itself speaks of retail prices (p. 62).

**Other evidence, used as checks only:**

- The food prices of Statistics Netherlands ([table 80345ned](https://opendata.cbs.nl/statline/#/CBS/nl/dataset/80345ned/table), CC BY 4.0). From 1830 to 1850, in five-year averages, coffee keeps 0.93 of its price, bread 0.98,
  butter 1.00 and cheese 1.08. Sugar (0.67) falls most of the eight foods compared. Clio Infra has all prices falling to 0.53, and van Riel to 0.87.
- Dutch prices of 1500 are now 12.0 (1913 = 100), against England's 11.9. They were 26.1.
- **Not independent:** the Macrohistory database's Dutch prices for 1870–1899 are those of Smits and others: the two differ by less than 1 in every year. Its agreement says nothing more about them.

**What it changes:** a guilder of 1505–1785 comes to 2.2 times as much in today's money. British prices now give 1.41 times the guilder's own result, where they gave 3.06 (**derived**).

**Getting the files:** the dataset's site checks for bots, so scripts can't download it. They were downloaded in the user's own browser, where the check clears by itself. The copies are in `.cache/books/van-riel-2021/`.

**Not checked:** Clio Infra's Dutch rates for 1499–1799. Van Zanden's own index for those years was on the IISH's site, which is now closed.

## Rates and prices for 2026 (2027-01-01, R-183)

No database has a whole 2026 yet. These figures come from central banks, market surveys and statistics offices, and give way to the databases' own as those come out.

**The BIS.** Its service still answers 503, but [its bulk files](https://data.bis.org/bulkdownload) can be downloaded. They have no yearly figure for 2026: monthly rates and prices reach November. Every yearly figure for earlier years is in our four `bis-*` files already, and the same but for rounding in old Argentine, Brazilian and Peruvian money. So the files stay as they are.

**Exchange rates, 139 currencies.** `derive/frankfurter-years.py` takes Frankfurter's monthly averages of central banks' daily rates. Formula: the sum of the twelve monthly averages / 12 (**derived**).

- The same sum for 2025 is within 0.5% of the official yearly average for 118 currencies: A.
- Where it wasn't, or couldn't be checked, the currency's own central bank is used: Angola, Belarus, Botswana, Congo, Fiji, Gambia, Iraq, Laos, Lebanon, Liberia, Mozambique, Samoa, Tanzania, Tonga and Vanuatu, A. Liberia and Vanuatu have no official average for 2025 to check against.
- B: Afghanistan (3% above the World Bank's estimate for 2025), Guyana (1%), Papua New Guinea (0.6%), the Caribbean guilder (0.6% above its fixed 1.79), Syria (new pounds; the first days' old ones divided by 100) and Vietnam. Vietnam's is 4% above the State Bank's central rate, which earlier years have, so 2025 to 2026 shows a rise that is partly the change of basis.
- C: Iran. Its official rate went from about 42,000 to over a million in December 2025, and the sum for 2025 is 18% below the World Bank's estimate.
- Gibraltar's pound takes sterling's rate. Gold and silver wait for the World Bank: Frankfurter's were 2% and 5% off in 2025.

**Market rates, where the official one isn't what people pay** (all **derived**: the mean of the twelve monthly means).

| Currency  | 2026 per dollar | From                                                                                    | Check                                                                | Official |
| --------- | --------------: | --------------------------------------------------------------------------------------- | -------------------------------------------------------------------- | -------: |
| Venezuela |         805.233 | [xjp.cl](https://xjp.cl/), daily closes                                                 | The same sum gives the 43.711 and 189.449 used for 2024 and 2025     |   650.04 |
| N. Korea  |        60,560.4 | [AsiaPress](https://www.asiapress.org/korean/nk-korea-prices/), 50 weekly reports       | The same sum gives KDI's printed 13,709 and 28,355 for 2024 and 2025 |      130 |
| Cuba      |         604.117 | [Central Bank of Cuba](https://www.bc.gob.cu/tasas-de-cambio), “Segmento III”, 336 days | January to September average 531, as ECLAC has (through the press)   |       24 |

Cuba's earlier years are the informal market's, which ECLAC puts at 583 for January to September 2026, 10% above the floating rate. The floating rate is the one the app uses for today.

**Prices, eight countries.** The rise of the yearly average on 2025:

| Country     | Rise | Tier | Source and words                                                                                                                                                                                                                                                                                       |
| ----------- | ---: | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| South Korea | 2.74 | A    | [Statistics ministry, 2026-12-31](https://mods.go.kr/boardDownload.es?bid=213&list_no=448762&seq=2), p. 12: “2026년 소비자물가지수는 102.74(2025=100)로 전년대비 2.7% 상승”                                                                                                                            |
| Slovenia    |  3.1 | A    | [SURS, 2026-12-30](https://www.stat.si/StatWeb/News/Index/14860): “povprečna letna rast cen pa 3,1-odstotna”                                                                                                                                                                                           |
| Uganda      | 4.35 | A    | [UBOS, December 2026](https://www.ubos.org/wp-content/uploads/publications/12_2026CPI_Publication_December_2026.pdf), PDF p. 27: calendar years, 136.60 and 142.54                                                                                                                                     |
| Peru        | 3.96 | A    | **Derived.** [INEI's resolution](https://busquedas.elperuano.pe/dispositivo/NL/2588490-1), the national index by month: 116,02 116,72 119,20 119,97 119,67 119,83 120,18 120,37 120,54 121,21 122,42 124,11. Joined to the IMF's 2025 by their common months (1.4337, the same from January to August) |
| Belgium     | 3.62 | B    | **Derived.** The IMF's months to November; December is December 2025 × 1.0515. [Statbel, 2026-12-23](https://statbel.fgov.be/nl/nieuws/de-inflatie-bedraagt-515): “De inflatie stijgt in december van 5,09% naar 5,15%”                                                                                |
| Kenya       | 6.20 | B    | **Derived.** The IMF's months to September, then KNBS's 157.60, 158.30 and 159.40 over its 156.47 for September, as [The Star](https://www.the-star.co.ke/news/2026-12-31-annual-consumer-price-inflation-rises-to-77-in-december-knbs) and other papers give them                                     |
| Zambia      | 6.85 | B    | **Derived.** The IMF's months to October, then the same months of 2025 × 1.064 and × 1.069. [News Diggers, 2027-01-01](https://diggers.news/business/2027/01/01/inflation-closes-year-at-6-9/): “increased by 0.5 percentage points to 6.9 percent from 6.4 percent”                                   |
| South Sudan | 17.1 | D    | **Derived.** REACH's basket, below                                                                                                                                                                                                                                                                     |

**South Sudan.** REACH's basket (“Median Cost of MSSMEB”, SSP), January to December 2026: 547,995, 531,555, 561,565, 655,283, 634,729, 737,608, 782,787, 906,023, 804,633, 840,000, 881,214 and 1,010,749 ([December's factsheet](https://repository.impact-initiatives.org/document/impact/d242c2bd/REACH_SSD_Factsheet_JMMI_December-2026.pdf)).

- February is March less the 30,010 that [March's factsheet](https://repository.impact-initiatives.org/document/impact/b67b5d6f/REACH_SSD_Factsheet_JMMI_March_2026.pdf) prints. January is February / 0.97, from the 3% fall reported; its own factsheet wasn't found. Half a point either way changes the year by 0.04%.
- Formula: the mean of 2026's baskets, 741,178, over 2025's mean on the same footing, where January to May are the official index, joined to the basket in May.
- WFP's prices rose 34% to November. The two surveys differ that much, hence D.

**Cuba's household prices, 1996–2020**, C, in place of the GDP deflator. Formula: household consumption at current prices / the same at 1997 prices × 100. In million pesos, current / 1997 prices:

- [_Series de Cuentas Nacionales 1996–2007_](https://istmat.org/files/uploads/46605/cuba_series_cuentas_nacionales_1996-2007.pdf), pp. 6 and 9 of 15, “Hogares”: 14,897 / 15,153; 15,503 / 15,503; 16,246 / 15,794; 17,590 / 16,602; 18,558 / 16,949; 19,180 / 17,597; 19,608 / 17,972; 20,983 / 19,086; 21,007 / 19,380; 22,560 / 19,453; 29,430 / 23,093; 30,299 / 23,443.
- _Anuario 2013_, table 5.14, p. 150 (2008–09): 29,830 / 23,030; 29,858 / 23,234. _Anuario 2015_, table 5.14 (2010–12): 32,369 / 25,061; 36,469 / 25,412; 39,755 / 26,239.
- _Anuario 2018_, tables 5.2 and 5.10, PDF pp. 13 and 21 (2013–18): 41,878 / 27,593; 44,432 / 28,858; 48,554 / 30,980; 51,029 / 32,263; 54,221 / 32,804; 55,987 / 33,540.
- _Anuario 2023_, table 5.2, PDF p. 12 (2019–20): 56,540 / 33,253; 54,345 / 30,364.

Prices rise 79% from 1997 to 2020; the GDP deflator had 112%. All were read in the Internet Archive's copies. Before 1996 the GDP deflator stays.

**A consequence.** Most rates of 2026 are now out, so the rule for a year just ended no longer fills 2026 with today's rate. Currencies still without a 2026 average have no result for 2026 until it is added: [R-183](BACKLOG.md#r-183) lists them. Most prices of 2026 aren't out, so conversions that need them still use the latest, with the note.

### 2027-01-01: The last thin quotes, and a page for Ghana's second cedi (R-128)

- **The cedi of 1967–2007 (`GHC`)** had only its article's introduction, which is about the other cedis. It now has the
  Bank of Ghana on the notes of 1967 and the exchange of March 1979, Harrell-Bond (1978) on the devaluation and the
  coup of 1972, Tsamenyi (1983) on _kalabule_, a newspaper column written while the notes were being changed, and the
  bank's report for 2007. Wikipedia's figure of ₵2.80 to the dollar isn't quoted: the official rate was 2.75.
- **Passages that were never shown:** a currency known by several codes has one page, which read only the newest code's
  passages. Those filed under 30 earlier codes (`GHC`, `ROL`, `X-GRR` and so on) were in the details file but on no
  page. The build now puts a family's passages on its one page, oldest code first, without repeats (`byPage`), and a
  test fails if a code without a page has any.
- **Single-sentence quotes:** 42 thin ones are now 9, four of them the axe-money's. Most were lengthened from the same source, and a few that only repeated the page
  were taken out or replaced.
- **Corrected:** the Dubrovnik document of 1214 that counts in _yperperos Schlavinie_ is on p. 137 of Smičiklas,
  vol. III, not p. 187. The scan's text layer reads the next page's number, 138, as 188. It is a loan made at Durrës,
  due back at Easter. The surviving copy, of November 1215, dates it 1215; the editor corrects this to 1214 by the
  indiction.
- **Not reached:** Masaki (2025) answered 429, Dansk Mønt's page on Galster is gone, and Wikipedia's API refused after
  four articles, so those pages keep what they had or use the cached copies.

## A string of Zhou cowries in bronze (2027-01-01, R-178)

**Result:** one specialist gives a rate, and it isn't used. Cai Yunzhang makes a string (朋, _peng_) worth one _lüe_ (寽) of bronze, but his sum rests on the price of enslaved people and joins two reigns. `X-CNS` stays unvalued unless the user decides otherwise.

**Cai's rate** (added 2027-01-01, from a copy in the user's cache): 蔡运章, 西周货币购买力浅论, in 甲骨金文与古史新探 (增订本) (Beijing: 科学出版社, 2012), pp. 280–289; first printed in _中国钱币_ 1989/1. Read from the page images.

- **The rate:** “一个奴隶的价格是20朋贝或20寽铜，可见当时一朋贝和一寽铜块的购买力是相同的” (p. 288): a slave cost 20 strings or 20 _lüe_, so a string and a _lüe_ bought the same. He finds a guess by 非斯 (1936), that a string was about a _lüe_, close to right.
- **In bronze:** the 20 _lüe_ are on the Hu ding, 100 for five people (p. 286). He dates it to King Xiao's first year.
- **In cowries:** no inscription gives the 20 strings. He works them out in four steps.
  1. Land, from the Qiu Wei he (King Gong, year 3): a field is taken as 100 _mu_, so a string buys 12.5 or 15 _mu_ (p. 282).
  2. A horse, from the Ge Bo gui (King Gong): 30 fields for four horses is 750 _mu_ each, or 50 strings at 15 _mu_ (pp. 282–283). **Derived:** at 12.5 _mu_ it would be 60.
  3. A bundle of silk is taken to be worth a horse, from the order in which gifts are listed. He calls this a conjecture: “如果这种推测不错的话” (p. 285).
  4. On the Hu ding a horse and a bundle of silk were first offered for the five people: (50 + 50) ÷ 5 = 20 strings (p. 285).
- **Why it isn't used:** it is a price of people on both sides, and it puts cowrie prices of King Gong's reign beside a bronze price of King Xiao's. **Derived:** at 60 strings a horse, a string would be 0.83 _lüe_.
- **His _lüe_** is 1.25 kg, from a bronze jar and coins of the Warring States, centuries later (p. 285).
- **His price in grain:** 4.62 _jin_ a string, or 2.31 modern _jin_ (p. 284). It too uses the price of people, and it is from a famine. The formula prints 60 × 120 where six _shi_ need 6 × 120; the result is right for 6.
- **Prices that involve no people:** a large turtle at 10 strings, from the _Changes_; the Ju Bo Huan gui at 14; a jade at 80; a field at 8; a good horse at 50 (p. 286). None is metal, grain or another money, except the vessel, which he dates to King Cheng without raising the doubt about it.
- **Shells on a string:** ten, which he thinks can be taken as settled (p. 281).

**The vessels that bear on it**

| Vessel                  | Date                                       | What it says                                                                            | Why it gives no rate                                                       |
| ----------------------- | ------------------------------------------ | --------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| Kang ding 亢鼎          | Early Western Zhou                         | A jade for 50 strings; the seller then gives the messenger 2 _jun_ of bronze (“金二匀”) | The bronze is a guest's gift to the messenger, not the price of the shells |
| Ren ding 任鼎           | Early or middle                            | The king “buys” (買) all that was offered, and gives meat, drink and herbs              | No cowries or bronze are counted                                           |
| Geng Ji zun 庚姬尊      | Early                                      | 30 strings and 20 _lüe_ of another thing, given together                                | Two gifts side by side, not one for the other                              |
| Ju Bo Huan gui 遽伯睘簋 | King Cheng, or the end of the Western Zhou | “用貝十朋又四朋”, 14 strings used for the vessel                                        | Includes the work as well as the metal, and may not be ancient (below)     |
| Qiu Wei he 裘衛盉       | King Gong, year 3                          | Goods at 80 and 20 strings; 10 and 3 fields given                                       | The size of a field isn't known. **Derived:** 8 and 6.7 strings a field    |
| Hu ding 曶鼎            | Middle or late                             | Five people for 100 _lüe_                                                               | A price of people, and from another reign than any price in cowries        |

Texts: [Gong 2026](https://doi.org/10.5281/zenodo.24329683), a preprint, pp. 11–12, 19 and 21–25; [Chinese Wikipedia, 朋](<https://zh.wikipedia.org/wiki/朋_(貨幣單位)>) for the Geng Ji zun and the Ju Bo Huan gui.

- **The Ju Bo Huan gui** is the only text that sets cowries against something of bronze.
  - Li Xueqin reads the 14 strings as what it cost ([a copy of an article](https://kknews.cc/zh-cn/culture/5vgzzn8.html): “李学勤先生认为‘用贝十朋又四朋’是记录了这件簋的造价”). Tang Lan has them pay for “铸器所用原料等费用”, the materials and other costs ([Liu Yuan](https://news.qq.com/rain/a/20230328A06TZH00)).
  - Li Yung-ti says it “is almost certainly not ancient; it is an archaistic bronze” (2003, seen only as a search engine's extract). A post on Toutiao says that tests have since shown it genuine, with no source.
  - Guo Moruo dates it to “西周末年”, the end of the Western Zhou ([text](http://guomoruo.cssn.cn/gmr/gmr_zxyd/zxyd_sxwzxd/201610/t20161028_3254791.shtml)). Others say King Cheng. So no weight of it was used to work out a rate.
- **The weight of the _lüe_** ranges too widely to use. [ChinaKnowledge](http://www.chinaknowledge.de/History/Zhou/zhou-econ-currency.html) gives 7.5 g “in the Yellow River plain and in the southern Zhou empire”, 104 g in the north, about 1,280 g under the Warring States, and about 1,400 g in another paragraph.
- **Shells on a string.** Ten is the usual view, after Wang Guowei; 2, 5 and 200 have been argued.
  - Kakinuma finds no fixed number: “编成一朋的宝贝种类、数量都很不规则” ([Ōnishi 2025](https://ccj.pku.edu.cn/Article/DownLoad?id=670640169799749&type=ArticleFile), p. 9). A [report of his talk](https://www.xianqin.org/blog/archives/1960.html) says the finds show no rule. The note in the app now says so.
- **Was it money?** Liu Yuan has cowries used in exchange as a measure of worth, but Zhou gifts of them not simply as money. Kakinuma has them priced and exchanged without being true money (Ōnishi, p. 9). A [review of von Glahn's history](https://www.cuhk.edu.hk/ics/journal/articles/v66p220.pdf) (p. 223) has them as “a measure of value”, not “a means of exchange”.

**Rates met and not used**

- **1 _lüe_ = 1½ strings:** [a blog](https://www.jianshu.com/p/d3b7cfc1f5bc), with no source, and with five shells to the string.
- **1 _lüe_ = 1 string:** the collectors' article already ruled out. It joins two reigns and rests on prices of people, as Cai's does (above).
- **9.49 shells to a _jin_ of bronze:** an answer on Zhihu, from the Ju Bo Huan gui's weight; seen only in search results.

**Not reached**

- **Yang Chong 2022.** [Abstract](https://openurl.ebsco.com/contentitem/gcd:157826341): a set of farm tools held 1,250 g of bronze, worth over three months of a slave's net income by “the bronze prices provided by the inscriptions”. In which money isn't said. The full text is free at the [National Center for Philosophy and Social Sciences Documentation](https://www.ncpssd.cn/) to those who register.
- **Zhu Fenghan 2007, the best lead:** 朱鳳瀚, 西周金文中的「取□」與相關諸問題 (□ stands for a character that has no usual printed form), in 陳昭容 (ed.), 古文字與古代史 1 (Taipei: 中央研究院歷史語言研究所, 2007), from p. 191. [Its abstract](https://www1.ihp.sinica.edu.tw/storage/publishBookItem/第一輯_09朱鳳瀚_摘要.pdf) says that the _lüe_ had a fixed rate against the cowries then used as money: “「寽」是金（銅）的重量單位，與當時作貨幣使用的貝有固定的換算關係”. It doesn't give the rate or what it rests on.
  - The publisher puts only abstracts online, and the book is sold out. The paper is reprinted in his 甲骨與青銅的王朝 (上海古籍出版社, 2022), vol. 2, pp. 489–502 ([contents](https://fdgwz.org.cn/Web/Show/10942)).
- **Zhu Fenghan's talk of 19 October 2021:** no recording, slides or printed version was found (searched 2027-01-01: the web in Chinese and English, Bilibili, YouTube and the museum's pages). It had 15 minutes, as 由国博藏亢鼎、任鼎谈“買” ([programme](https://www.chnmuseum.cn/yj/yjxshjl/hy/qtqxshyth/qtqxsh2021/)). It isn't among the papers in the 2022 collection, which mostly stop at 2019.
- **Zhou Xiang 2019**, on the Qiu Wei he and the Kang ding: the [free page](https://m.fx361.com/news/2019/0404/11515621.html) stops after the first inscription.
- **Sites that refused:** Zhihu asks for a check, so it was left. Scribd has a copy of Li that its publisher didn't put there, and it wasn't opened.

## The Kyrgyz and their sheep (2027-01-01, R-180)

Added: **Sheep (Kyrgyz)**, `X-KGK`, 1856–1857, 18 g of silver, D. The horse and the lambskin were left out.

**That it was a unit of account.** Two people who were there say so, apart from each other:

- **Valikhanov, among the Bugu of Issyk-Kul in 1856** ([_Записки о киргизах_](https://silkadv.com/en/content/zapiski-o-kirgizah), “Мена и торговля”; an unpaged web text). For a sheep, "который принимается за единицу" (which is taken as the unit), traders gave 4 arshins of velveteen or 10 of nankeen. A robe was 4 sheep, a cauldron of 11 spans 8, an axe a young sheep, a bull 6.
- **Semenov-Tyan-Shansky, July 1857** ([_Путешествие в Тянь-Шань_](<https://ru.wikisource.org/wiki/Путешествие_в_Тянь-Шань_в_1856-1857_годах_(Семёнов-Тян-Шанский)>); p. 311 of the edition of 1947, by Ploskikh's reference). The Bugu and the Sarybagysh were to settle what each owed the other by customary law: the losses were turned into sheep, "служивших в то время как бы монетной единицей при денежных расчётах".
- **Ploskikh**, [_Киргизы и Кокандское ханство_](https://www.krsu.kg/upload/iblock/1d5/aibzt0pnimfekh70exzjvd1ao7becex9/KyrgyzKokandskoe%20Hanstvo%20Tom%20II.pdf) (2nd ed., 2014), pp. 101–103, follows Semenov. He adds that coins were used too, mostly Kokand's, and that few of them reached the Kyrgyz.

**Which people.** Both write of the "дикокаменные киргизы" or "каракиргизы", today's Kyrgyz, and call the Kazakhs "кайсаки" or "киргиз-кайсаки".

**What it was worth:**

| Source                         | A sheep                                      | In silver roubles (derived)   |
| ------------------------------ | -------------------------------------------- | ----------------------------- |
| Valikhanov, in the Kyrgyz auls | "баран принимается за 1 р. сер."             | 1.00, used                    |
| Valikhanov, at Kashgar         | 8 tenga on average, 5 to 10; 6 to the rouble | 1.33; the range, 0.83 to 1.67 |
| Valikhanov, and Radloff p. 533 | 3 sheep to a gold tilla (taxes)              | 1.27, at 3.80 to the tilla    |
| Velyaminov-Zernov (1856)       | 8 tanga in the Khanate of Kokand             | 1.60, at 20 kopecks           |

Radloff's and Velyaminov-Zernov's figures were read in Ploskikh, pp. 135 and 103, and so was the value of the tilla and the tanga (p. 103). The rouble held 18 g of silver. A lamb was 50 kopecks.

**The years** are those of the two accounts. Early in the century Siberian merchants traded with the Kyrgyz by the fox skin (Ploskikh, p. 101), so the sheep isn't carried back. No account after 1857 was found that calls it a unit. Schuyler, at Tokmak in 1873, has a single Kyrgyz judge hear cases of up to "one hundred rubles, five horses, or fifty sheep" ([_Turkistan_ II](https://archive.org/details/turkistannotes02schu), p. 140): 2 roubles a sheep and 20 a horse (derived). That is a limit set under Russian rule, not a unit of trade, so it is only a lead for later years.

**Left out:**

- **The horse.** Nothing read shows prices or payments counted in horses. They were given in bride-gifts, fines and prizes, among other things. Those aren't prices, and none is used here. Schuyler's five horses, above, are a judge's limit.
- **The lambskin.** Nothing read says that it was used as change. Valikhanov has 12 sheepskins to a sheep, as a rate for goods.
- **Davies's and Einzig's "Kirghiz".** Davies's source wasn't checked. Einzig's was ([_Primitive Money_](https://archive.org/details/primitivemoneyin0000einz), 1966, read 2027-01-01 in a borrowed copy). On p. 107: "Until recently, horses and sheep were the money of the Kirghiz. Wolf and lamb skins were used as small change." By his sources these are the Kazakhs, so nothing here changes the Kyrgyz sheep:
  - His note gives Haxthausen, _Studien_ II, p. 371, by way of Roscher. That is a slip: [that page](https://archive.org/details/studienberdiei02haxt/page/371) is about the Nogais, who reckoned in cows. [Roscher](https://www.gutenberg.org/ebooks/27698) gives Pallas for the Kirghiz, and Haxthausen for the sentence after it.
  - **Pallas**, [_Reise_ I (1771), p. 390](https://archive.org/details/11450093bsb/page/390), 17 August 1769: "Weil sie keine Münzen unter sich haben, so schätzen sie alles nach Pferden oder Schaafen; ihre Scheidemünzen aber sind Wölfe, Korsaken und endlich Lämmerfelle." They had no coins, valued everything in horses or sheep, and used wolf, corsac fox and lamb skins as change. He gives no value there. His "Kirgisen" are the Kazakhs of the Junior (Little) Zhuz: on p. 395 he names "die hier gränzende kleine Kirgisische Horde", with its khan appointed from the Russian side. The passage is now on the page of the Kazakh sheep (`X-XKS`).
  - Einzig's other notes point the same way: Levchine's book is on the "Khirgies-Kazaks", and Ratzel's Kirghiz are on the upper Irtysh.
  - On p. 274 are Kirghiz of the Pamirs, of whom one hunter "counted his wages as representing so many sheep". Einzig's text gives this to Rubruck, but his note to Sykes, _The Quest for Cathay_ (1936), p. 103, which wasn't read. These may be Kyrgyz. It is a lead for later years, with no value for a sheep.
- **Golubev (1867)**: "единицей ценности служил баран и соответствовал 1 рублю серебром" ([reprint](https://silkadv.com/ru/node/12869)). He writes of the Kazakhs. It agrees with Valikhanov's rouble, but isn't used for the Kyrgyz.
- **Radloff's prices**, 1 to 3 roubles by age, are for the steppe between Semipalatinsk and Verny, so the Kazakhs' too (_Aus Sibirien_, 1884).
- **The yearly surveys of Semirechye, 1882–84**, searched by OCR: no price of a sheep was found.

**Map:** dotted over today's Kyrgyzstan, as the map has no borders for the Kyrgyz then. **Picture:** sheep on the southern shore of Issyk-Kul, 2009 (Commons, CC BY-SA 2.0).

### Prices for Bermuda and Monaco, and Ghana's 1983 rate (2027-01-01, R-174)

The World Bank's GDP deflator stood in for both places' prices, with a note that no consumer index was found.

**Bermuda has one.** It was "discontinued in Bermuda at the end of World War II but re-introduced in 1961" ([Department of Statistics, 2016](https://www.gov.bm/consumer-price-index), p. 6). Now at B from 1961, each row read on the page image:

| Years     | Source                                                          | Base             |
| --------- | --------------------------------------------------------------- | ---------------- |
| 1961–67   | UN Statistical Yearbook 1968, table 181, p. 541                 | 1963 = 100       |
| 1968–72   | UN Statistical Yearbook 1974, table 179, p. 592                 | 1970 = 100       |
| 1973–81   | ILO Year Book 1982, table 22, p. 592                            | as printed       |
| 1982–86   | ILO 1987, table 23, p. 869                                      | 1980 = 100       |
| 1987–91   | ILO 1992, table 23, p. 948                                      | 1980 = 100       |
| 1992–93   | ILO 1999, table 7A, p. 1041                                     | 1990 = 100       |
| 1994–2002 | ILO 2003, table 7A, p. 1245                                     | 1990 = 100       |
| 2003–06   | UN Statistical Yearbook, 53rd issue, table 30                   | 2000 = 100       |
| 2007–15   | The department's printed annual averages (2016 booklet, p. 15)  | April 2015 = 100 |
| 2016–25   | The mean of the twelve months in its December reports (derived) | April 2015 = 100 |

- **Later the same day** 1961–71 moved to the quarterly index, and Monaco's prices back to 1960: see the next R-174 note.
- **Checks:** neighbouring runs agree where they overlap. The means for 2016–25 are within 0.12 points of the yearly changes the department prints; 2022 is furthest off (3.89% against 4.0%).
- **The ILO's 1999 edition** has the Falklands' and Saint Helena's figures a year early (R-021). Bermuda's are in the right years: they equal the 2003 edition's for 1993–98.
- **Effect:** prices rise 9.8-fold from 1970 to 2025; the deflator had 21-fold, with 29% in 1996 alone.
- **Limits:** 1961–72 are whole numbers, so a year can be half a point off. 1960 keeps the deflator, joined at 1961 (C).
- **Terms:** the government's site states none for reuse. The figures are cited as facts with credit, as the user accepted for Saint Helena in 2026.

**Monaco has none that could be found.** Its statistics office prints France's index among the "Principaux indices français utilisés en Principauté" ([Monaco en chiffres 2026](https://imsee.mc/en/publications/monaco-in-figures-2026), annexes, pp. 250, 252). It takes inflation out of GDP with the index "for France published by INSEE" ([GDP 2025](https://imsee.mc/en/thematics/economy/publications/gdp-reports), p. 13). So the World Bank's "Monaco" deflator was France's too, within 0.4 points a year except 2004 (−0.24% against 1.63%). France's consumer prices now stand in, 1970–2025, at C. They can't show where Monaco's own prices moved differently, rents above all.

**Ghana 1983:** 41.83 cedis per dollar (D), not 8.83: the black market to April, then the legal rates with their surcharges ([OFFICIAL-RATES.md](investigations/R-174-missing-rates/OFFICIAL-RATES.md)).

### 2027-01-01: Passages for twelve pages that had only an article (R-128)

- **Continental dollar:** an almanac of 1777 on the notes' emblems, the forgers' advertisement of April 1777, and the
  end in May 1781, all from Phillips (1866), pp. 70–71 and 185–186 read on the page images.
- **Nzimbu, Vijayanagara's pagoda:** eyewitnesses. Pigafetta after Lopes (1591, the translation of 1881) and Domingo
  Paes (about 1520, in Sewell 1900), both read on the page images.
- **Spanish-Filipino peso:** Kemmerer (1916). The scan in `cite.ts` lacks pp. 248–249 and 252–253, so those are cited
  from Cornell's copy.
- **St Helena and Tobago:** Chalmers (1893). **Malaya's occupation dollar:** Huff (2020).
- **From their own articles, past the opening:** Colombia's paper peso, Curaçao's guilder, Armenia's two roubles and
  the occupation's Oceanian pound. Better sources for these five are still wanted.
- **Large currencies with little of their own:** the pound (the Anglo-Saxon Chronicle on 1124, Macaulay on clipping),
  Chinese cash (Lu Bao's satire, in Peng) and the Sichuan notes (the memorial that made them official, in Peng); the
  Soviet rouble's reform of 1947 and the đồng's of 1985 from their articles. The US dollar:
  Jefferson (1784), and the act of 2 April 1792 from
  [_Coinage Laws of the United States, 1792 to 1894_](https://archive.org/details/cu31924013814359) (Senate report
  235, 1894), pp. 3–6, read on the page images. The Mint's own page refuses automated reading (403).
- **Ten more short pages (2027-01-01):** Chardin (1720) on Persia's money bags; Nalivkin (1889) on Kokand, in
  Dozon's French; Munro (1904) on Japan's weighed silver; Grierson (1999), p. 38, on the asper; Chalmers (1893),
  p. 235, on sterling at the Cape; Symes on Guinea-Bissau's exchange of 1976. Bosnia, Aksum, the Visigoths and the
  Yugoslav dinar of 1992 use later parts of their Wikipedia articles. **Left out:** Grierson's p. 37 gives a gift of
  1374 to "Alexius II" of Trebizond, but Alexios III reigned then; and the article's claim that Aksum's was the
  first cross on any coin has no support here.
- **Nine more (2027-01-01):** Georgia's coupon (the Library of Congress country study, and the _Moscow Times_ of
  11 August 1994); the Georgian rouble (Arnold 1937, p. 144; Buxton 1926, pp. 38 and 43); Armenia's Soviet rouble
  (Elliott 1924, p. 284); Curaçao's guilder (Teenstra 1836, pp. 205–206; van Dissel 1857, p. 113); the Cilician tram
  (Langlois 1863, pp. 95 and 98); Zanzibar's ryal (Newman 1898, pp. 36 and 67); the quan (Shortland 1875, p. 224);
  the lev of 1952 (Simeonova-Ganeva et al. 2023, p. 241); the Portuguese libra (Henriques 2008, pp. 69–70).
  **Left out:** Bechhofer's _In Denikin's Russia and the Caucasus_ (1921) has a good account of Batum's money, but
  the Internet Archive's free copies are a modern retyping with changed wording; the 1971 reprint can only be
  borrowed.
  **Rates in these, not used yet:** 800,000 Georgian roubles to the pound in December 1921 (Buxton, p. 38); the
  coupon at 5,569, then 12,629 and 42,000 to the dollar by October 1993 (country study), and 1.51 million on
  10 August 1994 (_Moscow Times_).

### Who used lambskins as money (2027-01-01, R-180)

**The Kazakhs of the Junior (Little) Zhuz, near Orenburg, in 1769.** One traveller who was there says so, and the later books that were read repeat him:

- **Pallas, _Reise_ I (1771), p. 390** (above): wolf, corsac fox "und endlich Lämmerfelle" (and lastly lambskins) were the small change, below the horse and the sheep.
- **Pallas, [p. 235](https://archive.org/details/11450093bsb/page/235), July 1769**, on the price of a hunting eagle at the Orenburg exchange: a Kazakh may give a good horse for one, and for another not even a sheep "oder ein Korsakenfell, welches bey ihnen eine der geringsten Scheidemünzen ist". So the corsac skin was among the smallest change too.
- **Roscher** cites Pallas, and **Einzig** follows Roscher, with the wrong note. Neither is a second witness.

**Others checked, who have lambskins as goods, not as money:**

- **Georgi**, [_Rußland_ I (1783)](https://archive.org/details/10691431bsb), in the chapter on the Kazakhs (pp. 218–221): they bring "Lämmerfelle (Merluschki)" to the Russian exchanges with horses, cattle and sheep.
- **Pallas, p. 150**: Tatar dealers get lambskins on the Yaik from Kazakhs and Kalmyks by barter, and Christian Kalmyks at Samara tan them and sew them into furs. He doesn't say that the Kalmyks used them as change.
- **Valikhanov** on the Kyrgyz, in 1856: 12 sheepskins to a sheep, a rate for goods.
- **Levshin** (1832), pp. 375–376: the Kazakhs price things in sheep. The chapters read (the site's texts 16 to 19) have no word of lambskins as change.

- **Falk**, [_Beyträge_ III (1786)](https://archive.org/details/falkjpbeytragezurtopographischenkenntn54), on the Kazakhs in about 1770, pp. 545–548: lambskins go to Orenburg as goods, with horses, sheep, hides and felts. His section on them was searched for money and payments, and has no skins used as change. Mowers sent to teach the khan's people were paid in sheep (p. 545). "Ein Kameel wird im Preise gegen 6- bis 10 Pferde gerechnet, welches an Gelde von 40 bis 60 Rubl. betragen würde" (p. 545): a camel was reckoned at 6 to 10 horses, or 40 to 60 roubles. That makes a horse 6 to 7 roubles (derived), and bears out Pallas on the horse.

Searches in Russian and English found no other witness.

**No lambskin is added.** No source gives its value as change, or says how many went to a sheep. Pallas is evidence for the Kazakh sheep's page only.

## Where digital assets were allowed, and seizures (2027-01-01, R-176)

The digital assets' map (spec §4.6) is made by `pnpm data:asset-map` from R-176's tables, the one copy of the facts: [status.csv](investigations/R-176-digital-asset-legal-status/data/status.csv) (164 rows, 80 places),
[stablecoins.csv](investigations/R-176-digital-asset-legal-status/data/stablecoins.csv), [seizures.csv](investigations/R-176-digital-asset-legal-status/data/seizures.csv) (54), [named.csv](investigations/R-176-digital-asset-legal-status/data/named.csv) and
[areas.csv](investigations/R-176-digital-asset-legal-status/data/areas.csv). To correct a rule, change its row there and build again.

- **Licence:** the sources are laws, orders, court papers, official statements and press reports at 141 addresses, with different terms or none stated. Their terms were not read one by one. The app carries none of their text:
  only facts, sentences of ours, the citation and the link. The quotations stay in the research tables, one short one a row.
- **Tiers** are the tables' own, each with its reason there.
- **Outlines:** the currency map's (Natural Earth, public domain), drawn flat at 960 × 480 and simplified.

## Late antique wheat, 300–700 (2027-01-01, R-186)

Wheat for 600–624 rested on one price, 5.8 g of silver a hectolitre, between medians of 16.7 and 12.4 g. Through British prices, 48 Sasanian drachms came to $1,134 in 501 and $4,082 in 600 (2024 dollars).

**The price of 609 is left out.** It is CPR X 1 (22 July 609; [Duke Databank](https://papyri.info/ddbdp/cpr;10;1), CC BY 3.0), an order on a collector of Ptolemais from Stephanos, "slave of our mistress the Mother of God", so of a church or monastery of hers. Six
servants who stay in its service are each to have 12 artabas of wheat for 10 carats, "ὑπὲρ λοιπῶν βεστίων τῆς παρελθούσης" indiction: for what was still owed of last year's clothing. Large households gave their staff clothes or money for them each year, as part of their keep: CPR XIV 41
(6th–7th century) is catalogued as an "[Account of a Clothing Allowance for Estate Staff](https://aquila.zaw.uni-heidelberg.de/hgv/37203)", though its text was not seen. So the wheat settles a debt inside a household, at one rate for all six: 28.8 artabas a solidus, where the cheapest other price in the sheet is 21.3.
That this is not a market price is our inference; the papyrus doesn't say how the rate was set. Parts of lines 1–2 are restored by the editors, and "of the past" indiction is a later correction (BL IX 71); the 12 artabas for 10 carats stand unrestored in the list. The edition's introduction was not seen.

**Prices count for all their papyri's years.** Harper's sheet gives each price an earliest and a latest date, and one year between them. The app used the one year. But his six prices at 650 are all dated "7C", so they say as
much of 600–624. From 375, a quarter-century now takes every price whose dates reach into it. C needs three prices dated within 50 years; otherwise D. Only quarters where Harper puts a price are filled, so the normal ranges of R-090 stay for 475–499, 625–649 and 675–698.
The same price can count in several quarters, so neighbouring quarters are not independent. This was chosen over taking all prices within 50 years of the middle, which would use prices dated outside the quarter.

| Years   | Before (g of silver a hectolitre) | Now    | Prices now | Tier     |
| ------- | --------------------------------- | ------ | ---------- | -------- |
| 375–399 | 14.9 g                            | 14.9 g | 1          | D        |
| 400–424 | 14.5 g                            | 15.2 g | 4          | D        |
| 425–449 | 19.4 g                            | 16.7 g | 4          | D        |
| 450–474 | 16.7 g                            | 15.2 g | 3          | D        |
| 500–524 | 20.9 g                            | 18.6 g | 16         | C        |
| 525–549 | 19.4 g                            | 16.7 g | 15         | C        |
| 550–574 | 14.4 g                            | 15.2 g | 17         | C        |
| 575–599 | 16.7 g                            | 16.7 g | 16         | C        |
| 600–624 | 5.8 g                             | 12.4 g | 7          | D        |
| 650–674 | 12.4 g                            | 12.4 g | 6          | D, was C |

**What moves:** 48 drachms are now $1,270 in 501 and $1,913 in 600. In a sample of twelve years from 390 to 660, 13 currencies move through British prices: by −5% to +16% before 600, and to 0.47 of their old value in 600–624.

**Other prices, 600–649:** none usable. Harper marks P.Ness. 3.40 (600–625) as not usable, and CPR VIII 74–75 (698) is a penalty clause. The Chronicon Paschale (ed. Dindorf, Bonn 1832, [archive.org](https://archive.org/details/chroniconpascha00dindgoog), read in its OCR text) has two notices of bread at Constantinople:

- **618** (p. 711): holders of bread rights were charged "καθ᾽ ἕκαστον ἄρτον νομίσματα γ´", 3 coins for each loaf, and in August the free bread ended. That is a levy on the right, not the price of a loaf.
- **626** (p. 716): "γ´ φόλλεων πιπρασχομένου τοῦ ψωμίου", the loaf selling at 3 folles; John Seismos wished to make it 8, and failed. The loaf's weight is not given. At the app's 7,200 nummi a solidus (D, 6,000 to 12,000), that is 60 loaves a solidus, so a loaf would have to weigh 5.5 kg to match Egypt's wheat
  (3.3 to 6.6 kg; **derived**, a kilogram of bread taken as one of wheat). Bread in the capital in the year of its siege was dearer than that, by an unknown amount.

**Sasanian Iraq:** one market price, not used. In the Babylonian Talmud, [Bava Metzia 65a](https://www.sefaria.org/Bava_Metzia.65a), Abaye (died 337, by Wikipedia) sets a case: "וקא אזלי חטי ארבעה גריוי בזוזא בשוקא", wheat going at four _griva_ to the _zuz_ in the market. It is an example in a legal
argument, not a record. Steinsaltz's commentary glosses the _griva_ as a _se'ah_ ([Nedarim 66b](https://www.sefaria.org/Nedarim.66b)), and the translation of this passage does the same, but the _se'ah_'s size is disputed: 7.3 to 14.3 litres (Wikipedia). With a coin of about 4 g (Ajdler), that is 7 to 14 g of coin silver a hectolitre (**derived**). Egypt's 12 to 19 g of 375–674 is of the same order, so Egypt goes on standing in.

**India, 300–600:** no price found. Maity's _Economic Life of Northern India in the Gupta Period_, searched by its OCR text, says prices "were not always stable" (p. 127) and gives none for grain in the passages found. Two gifts at Sanchi are a check on Egypt's wheat, not a price (Fleet, _Corpus Inscriptionum Indicarum_ III,
[OCR text](https://archive.org/details/qtsf-corpus-inscriptionum-indicarum-vol-iii-inscription)):

- **450–451** (no. 62, p. 262): the interest of 12 dinars is to feed one monk every day.
- **412–413** (no. 5, p. 33): 25 dinars, "with half" of which five monks are to be fed and a lamp lit. A village or plot went with the gift, and the words "the interest of the dinars" are restored, so the sum may not be the whole.

No rate of interest is given. At the 9 and 12% a year of Nasik's weavers' guilds in the 2nd century (an inscription known here from secondary sources only), with a kilogram of wheat a day and all the money spent on it, the gifts allow 1.6 to 2.2 g of gold a hectolitre in 450 and 0.3 to 0.5 g in 412 (**derived**). Egypt's 1.05 to 1.16 g lies between them.
So Egypt's wheat is of the right order for India, and nothing closer can be said.

**Followed up the same day:** two sets of prices outside Egypt, and the size of the Persian measure. No figure in the app changes; [R-190](BACKLOG.md#r-190) has what is left.

**Edessa, 494–505:** dated market prices, in the _Chronicle_ ascribed to Joshua the Stylite, written in 507 (Wright's translation of 1882, [archive.org](https://archive.org/details/chronicleofjoshu00josh), read in its OCR text). Edessa lay on the Persian frontier. A "dinar" here is the solidus (Wright's note, p. 17).

| When                     | Wheat for a solidus | At a modius of 8.62 L | At 12 L | Page |
| ------------------------ | ------------------- | --------------------- | ------- | ---- |
| 494–495                  | 30 modii            | 25 g                  | 18 g    | 17   |
| April 500, after locusts | 4 modii             | 188 g                 | 135 g   | 28   |
| After the harvest of 501 | 5 modii             | 151 g                 | 108 g   | 34   |
| 501–502, still a dearth  | 4 modii             | 188 g                 | 135 g   | 35   |
| 502, within 30 days      | 12 modii            | 63 g                  | 45 g    | 35   |
| After the harvest of 505 | 6 modii             | 126 g                 | 90 g    | 69   |

The grams are of silver a hectolitre, at a solidus of 4.51 g and gold at 14.4 times silver, as Harper's are (**derived**). The modius is the Roman one, or the 22 _xestai_ that Epiphanius gives in 392 ([_On Weights and Measures_](https://www.tertullian.org/fathers/epiphanius_weights_03_text.htm), §3), at 0.546 litres each. Morrisson and Cheynet (2002, p. 822, Table 5) have the first price too, marked "abundance".

- **494 agrees with Egypt.** Egypt's normal range for 475–499 is 14 to 21 g, its middle 16.7 g. Edessa in a good year is 18 to 25 g.
- **500–505 is famine, then war,** with armies fed from the city. These years say how far a price could rise, about sevenfold, and not what wheat was normally worth. They are not used.

**Persia, 682/3:** wheat at one _grīw_ to the silver dirham, in a Middle Persian tax document from the region of Qom, Berk. 154: "gandum ī pad pahrist ī g[rīw] 1 pad drahm 1" ([Invisible East](https://www.invisible-east.org/corpus/1062/); edited by Weber, discussed by Benfey, [_BSOAS_ 87 (2024)](https://doi.org/10.1017/S0041977X24000016), CC BY 4.0). The wheat is put at 38 _stēr_ and 3 dirhams, which is 155 dirhams.

- **It is a valuation for tax, not a market price.** Lentils stand at the same round rate. Benfey takes the _pahrist_ as perhaps a list "giving the official cash values of various crops"; Weber takes it as a store.
- **Its date** counts year 31 from Yazdgerd III's death, as Benfey and the corpus do.
- **Two more price lists** under the same heading, Berk. 46 and Berk. 97, were not seen.

**The _grīw_'s size is still open.** We take it to be the Talmud's _griva_, and so a _se'ah_: the word is the same, but the two are 350 years and a country apart.

- It held 10 _kabīz_: 15 days at 2 _kabīz_ of barley make 3 _grīw_ (Weber 2019, [Sasanika Papyrological Studies 3](https://bpb-us-e2.wpmucdn.com/sites.uci.edu/dist/c/347/files/2019/11/Sasanika_PS03_Weber-002.pdf), document 2).
- Epiphanius has the _se'ah_ as "an overfull modius", a modius and a quarter. On his modius that is 15 litres (**derived**), above the 7.3 to 14.3 recorded above. He writes of Palestine and Syria, not of Babylonia.
- Ajdler (2023, [_B.D.D._ 37](https://www.biupress.org/index.php/bdd/article/download/118/103)) gives a _log_ of 0.305 or 0.546 litres, so a _se'ah_ of 24 _log_ of 7.3 or 13.1 litres (**derived**), and says the Roman standards were forgotten in Babylonia.

With a coin of 4 g, the price of 682 is then 27 to 55 g of silver a hectolitre, and the Talmud's is 7 to 14 g (**derived**). Egypt's middle for 675–698 is 15.2 g. So the two Persian figures lie on either side of Egypt's, and differ fourfold from each other whatever the measure held, if it stayed the same. They don't show that Egypt's wheat is wrong for Persia, nor that it is right.

**The _grīw_ was probably about 10 litres, 8 to 13** (**derived**, R-190). No source read gives it in litres. It is reckoned from what people ate:

- **A day's bread was one _kabīz_ of wheat**, a tenth of a _grīw_: Weber (2009), as summarised in his Festschrift (Macuch 2024, p. XXIV, [publisher's preview](https://api.pageplace.de/preview/DT0400.9783447395793_A50106807/preview-9783447395793_A50106807.pdf)). His article itself was not seen.
- **So a _grīw_ fed one person for ten days.** At 0.8 kg of wheat a day, Dagron's maximum for early Byzantium (24 kg a month; "The urban economy", in _The Economic History of Byzantium_, 2002, p. 446), and 77 kg a hectolitre, that is 10.4 litres. At 0.6 to 1 kg it is 7.8 to 13.0. The ration's weight is our assumption.
- **The _se'ah_ comes out alike.** The Mishnah's food for two meals is a loaf bought for a _pundeyon_, a 48th of a _sela_, "when four se'a of wheat are sold for a sela" ([Eruvin 8:2](https://www.sefaria.org/Mishnah_Eruvin.8.2)). At two meals a day a _se'ah_ is then 12 days' food, 12.5 litres at the same ration (**derived**). That speaks for the larger of Ajdler's two sizes, 13.1, over 7.3.
- **Ten _kabīz_ to the _grīw_** is confirmed by Asefi and Mirfakhraie ([_Persian Language and Iranian Dialects_ 8/2](https://zaban.guilan.ac.ir/article_7834_57db0f5d2c523a36c0021e4e03448a70.pdf), PDF pp. 13–14), who read the _grīw_ as the later _jarīb_ of ten _qafīz_. They also cite a modern measure of ten _qafīz_ in south-west Iran, 12 kg of wheat.
- **The Arab _jarīb_ may have been larger.** Umar had one of meal baked, fed thirty men one meal with it and then did the same in the evening, and set two a month for each person (al-Baladhuri, tr. Murgotten 1924, p. 254, [archive.org](https://archive.org/details/in.ernet.dli.2015.175259)). That is 15 days' food, not ten. So the later _jarīb_'s litres can't be carried back to the _grīw_.

At 10.4 litres, the valuation of 682 is 38 g of silver a hectolitre (31 to 51), and Abaye's market price is 10 g (8 to 13). The first is two to three times Egypt's 15.2 g, the second below it.

**Recommended: leave the app as it is.** One figure is a round rate for tax, at which lentils cost the same as wheat. The other is an example in a legal argument. They differ fourfold, and no market price joins them. Persia's own wheat would rest on weaker evidence than Egypt's does.

**Constantinople, 626:** Morrisson and Cheynet (2002, pp. 829–830) put the year's price of "political bread" at 4 solidi in 578 and 3 in 618, for a daily ration which they estimate at "ca. 1 kg of second-quality bread", and set the 3 and 8 folles of 626 beside it. So they read the 3 coins of 618 as a yearly price, where the text above calls it a levy. If the loaf of 626 was that ration, bread cost about five times Egypt's wheat by weight (**derived**, from the 5.5 kg above). That is their estimate of the ration, not a recorded weight of the loaf, and it prices baked bread in a capital at war. It is not used.

**India, 300–600:** two more searches found no grain price in coin.

- **Eight more pages with period voices:** the solidus (Cosmas on the two coins shown to the king of Ceylon), the US
  dollar (Jefferson in 1784, in Watson 1899), the Neapolitan ducat (Swinburne 1783, page images), the medieval
  pfennig (Luschin 1904: 16 old pennies for 12 new), the Korean won (McKenzie 1908, Hulbert 1906), the Burmese kyat
  (more of Yule), and the huizi and baochao (Xin Qiji and the decree on forgers, in Peng). The OCR's long s is written
  as s, and "fs" as ß. **Not read:** the Sachsenspiegel's article on recalled pennies (II 26, p. 150 of the 1848
  edition): its text layer is garbled and the page image answered 502.

### Context lines for three quotations (2027-01-01, R-188)

Each line stands under its passage without a link, so its sources are here. All were read on 2027-01-01.

**`X-XSB`, the embassy of 1555.** “This is Moscow’s own account of an embassy from the Khanate of Sibir; the “black people” (чёрные люди) were the khanate’s ordinary taxpayers.”

- **The word, for Sibir itself:** "Основную массу населения составляли «чёрные люди» (кара халк), обязанные платить хану ежегодный ясак (главным образом пушниной) и поставлять воинов для феодального ополчения" ([Mukhamedyarov, "Сибирское ханство"](https://www.booksite.ru/fulltext/1/001/008/101/862.htm), an encyclopaedia article, no page). The mass of the people were "black people" (_kara khalk_), who owed the khan a yearly tax, chiefly in furs.
- **Whose account:** in the later 1550s the Nikon Chronicle, compiled under Moscow's metropolitan, "был соединён с материалами официальной историографии", was joined to the official histories ([Wikipedia](https://ru.wikipedia.org/wiki/Никоновская_летопись)). The Great Russian Encyclopedia's article refused the download.
- **The misreading is real:** a web page found in the search turns the phrase into "с каждого темноволосого человека", from each dark-haired person. It was seen in a search result only.

**`LUF` and `X-LUR`, 1940–41.** “Germany invaded Luxembourg on 10 May 1940 and set the franc’s rate to the Reichsmark, at first 8 francs, not 4; the occupiers then abolished the franc by an ordinance of 29 January 1941, not on 20 January.”

- **The date:** "German troops crossed the border on 10 May 1940" ([Luxembourg's government](https://luxembourg.public.lu/en/society-and-culture/history/second-world-war.html)).
- **Who did it:** "one of the first measures they put into effect was the exchange of the Luxembourg money at the rate of 10 Luxembourg francs to 1 mark. This was the subject of the ordinance of 26 August 1940"; "by the Ordinance of 29 January 1941, the Reichsmark was introduced as the only legal tender" ([Nuremberg trial, vol. 6, 22 January 1946](https://avalon.law.yale.edu/imt/01-22-46.asp), pp. 17–18, the French prosecution).
- **The first rate was 8 francs, not 4:** the Bank for International Settlements' [11th Annual Report](https://www.bis.org/publications/annual-report-1941.pdf) (1941), p. 30, in a table of "the rates fixed for the territories occupied by Germany in the spring and summer of 1940", has Luxembourg at 8.00 francs, then 10.00, "Altered to this rate on 22nd July 1940 in accordance with new Belgian rate" (page image). [Manas (2020)](https://books.openedition.org/psorbonne/85494), pp. 105–118, working from these reports, has "10 mai 1940 … 1 franc lux. = 0,125 RM", and "Le 10 mai 1940, le cours de change du mark fut arrêté vis-à-vis des monnaies française, belge, luxembourgeoise et néerlandaise".
- **It fits Belgium's:** 2 belgas, or 10 Belgian francs, to the mark, at 1.25 Belgian francs to the Luxembourg franc, is 8 (derived). Wikipedia's 4 fits nothing found.
- **The last step was on 29 January 1941,** not Wikipedia's 20th: the BIS, p. 34, "From 29th January 1941 the Reichsmark alone was made legal tender", and the Nuremberg record. The link from `X-LUR` to the Reichsmark and the rate for 1941 are corrected to it. No value changes.
- **When 10 francs began:** the BIS has 22 July 1940 for the occupation notes; Manas's table has 26 August, the day of the decree that made the Reichsmark legal tender. The line gives neither.

**`X-XYP`, the pul's “reclamation”.** “The Qing were replacing the money of the Dzungar (Junggar) Khanate, which they had just conquered; in that conquest most of the Dzungars were killed by the Qing army or died of smallpox.”

- **The deaths:** Perdue, _China Marches West_ (2005), p. 285, puts the Zunghars at 600,000 from Wei Yuan's _Shengwuji_ and quotes him: "Of several hundred thousand households, 40 percent died of smallpox, 20 percent fled to the Russians and Kazakhs, and 30 percent were killed by the Great Army." Killed or dead of smallpox: 70% (derived). All rests on Wei Yuan's estimate, made "after the Zunghars had vanished as a people" (p. 48).
- **The conquest:** "The Zunghars disappeared as a state and as a people, and the Zungharian steppe was almost completely depopulated" (p. 285). The emperor "ordered the massacre of all Zungharian captives" (p. 283); Perdue writes of a "deliberate use of massacre" (p. 284).
- **The replacing** is in the passage itself (Klimeš 2004), and in Perdue, p. 393: the Zunghars had been "trying to collect all pul in circulation, melting it down, and replacing it with new coin. The Qing followed Zunghar practice in 1759, starting up the mint in Yarkand and creating a new coin".
- **How it was read:** in the book, from the user's library, on 2027-01-01, after the line had landed. [Upshur's review](https://www.miwsr.com/2009/downloads/20091105.pdf), used at first, calls Wei Yuan's book "a contemporary official history"; Perdue doesn't.
- **The wording** follows the user's decision of 2026-12-28, with "by the Qing army" added by their decision of 2027-01-01.

### Bermuda's first index, Monaco from 1960 and Ghana's 1980 (2027-01-01, R-174)

At the user's request: fix Bermuda's 1960, and improve Monaco and Ghana where possible.

**Bermuda, 1961–71 (B).** The British government's reports print the index itself, January 1961 = 100, to one decimal: every quarter to 1969, every month from 1970 ([1959–70](https://archive.org/details/report-bermuda-1959), [1971](https://archive.org/details/report-bermuda-1971)). All read on the page images. Reports for 1961–62 p. 10, 1963–64 p. 14, 1965–66 p. 13, 1967 p. 9, 1968 p. 11, 1969 p. 11, 1970 p. 15, 1971 p. 32. Their means (derived) replace the UN's whole numbers.

- **Check:** with 1963 = 100 they give 97.9, 98.5, 100, 101.1, 102.2, 104.9 and 107.4 for 1961–67; the UN prints 98, 98, 100, 101, 102, 105 and 108.
- **Filled dates:** July 1965, January and July 1966 ("No data collected"), November and December 1970, December 1971. Each is taken from its neighbours.
- **1972** is still the UN's whole number, chained at 1971.

**Bermuda, 1960 (C).** No consumer index can exist: "There had been no index of price changes since the war and post-war years" (1959–60, p. 8). The deflator stays, joined to the better 1961: 99.3 on the scale where January 1961 is 100. Two checks:

- The year ended at the index's first value, 100, as far as January stands for December.
- Foods in the same units at the end of 1960 (1959–60, pp. 8–9) against 1957–58 (that report, pp. 10–11) rose by a median of 10%, or 5% without fresh produce (derived, about ten items). That is 2–3% a year, so 1960's average was about 98.3–99.1. It is too rough to use, but it is near.

**Monaco, 1960–69 (C).** France's prices now reach back to 1960, where the Monégasque franc starts here. Monaco's government says that parity of minimum wages with "la région économique voisine" was first ordered on 10 July 1945 ([bill 777](https://legimonaco.mc/projet/777/res/PL777_Projet-de-loi.pdf), p. 1), and its franc was worth France's. Searches for an index of Monaco's own, or INSEE's for Nice, found none; the Journal de Monaco of the 1940s and 1950s has price orders for single goods. Most of its issues were seen in search results only.

**Ghana, 1980: 16.70, not 15.87 (D).** Pinto (1985), [World Bank CPD Discussion Paper 1985-56](https://documents1.worldbank.org/curated/en/382921492044661333/pdf/CPD8556000Fisc0arism0in0the0tropics.pdf), table 3, p. 13 (page image), has the yearly change of the World Currency Yearbook's black-market average. The workbook's months agree everywhere but in 1980:

| Year | Paper   | Here, before | Here, now |
| ---- | ------- | ------------ | --------- |
| 1978 | −2.71%  | −2.67%       | −2.67%    |
| 1979 | 73.85%  | 73.79%       | 73.79%    |
| 1980 | 7.33%   | 1.96%        | 7.31%     |
| 1981 | 57.18%  | 65.43%       | 57.18%    |
| 1982 | 134.92% | 134.92%      | 134.92%   |
| 1983 | 24.18%  | 24.19%       | 24.19%    |

February 1980 is 6.67 in the workbook, between 14.29 and 16.67. Read as 16.67, both wrong years come right. So the correction is inferred, but firmly.

**Ghana, 1983: 41.83 stands.** The market's whole-year mean, 76.58, is the figure the paper prints (p. 35, note 4). Its official rate for 1983, with the surcharges, is 2.75 × 6.8 = 18.70; weighing our legal rates by days gives 19.29 (derived). The same note has Accra's Daily Graphic at 150 for 1983, so the black market may have been dearer still.

**Ghana, 1977–80: the licence.** That few could buy at the official rate was inferred. It now rests on Jebuni, Oduro and Tutu (1994), p. 11: the licence to import with one's own dollars was restricted in 1977, withdrawn in 1978 and back in 1980. **Against the black market's rate:** their table 2 has letters of credit for 1,083 to 1,478 million cedis a year in 1977–79, so the official rate still paid for much of the recorded imports. The user's decision of 2026-12-31 is kept.

## What cattle were worth, by place and date (2027-01-01, R-187)

Asked for by the user. The [report](investigations/R-187-cattle-worth/REPORT.md) has every figure, the quotations, the test and the dead ends.

**Corrected:**

- **Ireland:** no cow sold for a shilling in 1497. The annal has “for two in-calf cows and for a shilling or more”, in a famine (_Annals of Ulster_ III, p. 423). The link is now 4 cows to the Irish pound in 1471.
- **India:** the 32 paṇas are from a ritual list of the 10th to 16th century (Kashikar 1994, p. 54), not of 301–600. An ox at 12 kahāpaṇas, in [Jātaka 257](https://ancient-buddhist-texts.net/English-Texts/Jataka/257.htm), takes their place: 40 g of silver (derived), 300 BCE – 400 CE, E. The coin's metal is disputed.

**Added:**

| What              | Years         | Value                             | Tier | Source                                                                                                                                                                                                         |
| ----------------- | ------------- | --------------------------------- | ---- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Irish cow         | 1295–1314     | 5 shillings, median of 59         | C    | Calendar of the Justiciary Rolls, [I](https://archive.org/details/calendarofjustic01irel), [II](https://archive.org/details/calendarofjustic02irel), [III](https://archive.org/details/calendarofjustic03irel) |
| Irish cow         | 1460–1483     | 5 shillings Irish, among 44       | D    | [Dublin wills](https://archive.org/details/registerofwillsi00royarich), 1898                                                                                                                                   |
| Cattle, Babylonia | 1683–1651 BCE | 7.9 shekels (ox 10.23, cow 5.50)  | D    | Farber 2021, pp. 92–93                                                                                                                                                                                         |
| Cattle, Babylonia | 556–539 BCE   | 9 shekels, Jursa's own assumption | D    | Jursa 2010, p. 574                                                                                                                                                                                             |
| Cattle, Delos     | 190–169 BCE   | 70 to 120 drachmas, taken as 95   | D    | [Pritchett 1956](https://www.ascsa.edu.gr/uploads/media/hesperia/147037.pdf), p. 257                                                                                                                           |
| Cow, Roman Egypt  | 124–128 CE    | 87 drachmas, mean of three        | D    | [P.Sarap. 10](https://aquila.zaw.uni-heidelberg.de/hgv/17024) and [11](https://aquila.zaw.uni-heidelberg.de/hgv/17025)                                                                                         |

- **Wales and Scotland hold.** A cow at Ruthin in 1295 was 5 shillings, the law's 60 pence. The king of Scots sold 40 at 60 pence and took 20 at 36 in 1264–66, around the law's 48.
- **Weight:** today's animal gives about twice the meat of an English ox of 1548, and “in cattle” now says so.

**Ireland's gaps, filled from its own records (same day).** The user asked for real prices before any rule. In silver, at the sterling penny's own (derived):

| Years     | A cow                                 | Silver  | Tier | Source                                                                                                                                                                                 |
| --------- | ------------------------------------- | ------- | ---- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1161      | 2.7 ounces, nine tenths of an ox at 3 | 76 g    | E    | [Annals of Ulster II](https://archive.org/details/annalauladhannal02magu), 1893, pp. 138–139; [Four Masters II](https://archive.org/details/annalsofkingdomo02ocleuoft), 1856, p. 1143 |
| 1210–1212 | 40 pence, median of seven             | 54 g    | C    | [Irish Pipe Roll of 14 John](https://www.jstor.org/stable/20608697), 1941, pp. 17, 39, 55, 65 and 71                                                                                   |
| 1260–1261 | 40 pence                              | 54 g    | D    | [Ulster's pipe roll](https://archive.org/details/jstor-20608757), 1855, p. 158                                                                                                         |
| 1276–1294 | 60 pence, median of nine              | 80 g    | C    | [36th](https://archive.org/details/op1255031-1001) and [37th](https://archive.org/details/op1255032-1001) Reports of the Deputy Keeper; Sweetman II and IV                             |
| 1318      | 80 pence, to 120                      | 107 g   | D    | [St Mary's Abbey I](https://archive.org/details/chartulariesofst0001john), pp. 261–262                                                                                                 |
| 1337–1343 | 72 pence, nine tenths of an ox at 80  | 96 g    | D    | [Holy Trinity](https://archive.org/details/accountrollofpri00holy), pp. 22–23, 35–36                                                                                                   |
| 1356–1358 | 80 pence                              | 86 g    | D    | [Ormond Deeds II](https://www.irishmanuscripts.ie/product/ormond-deeds-2/), pp. 46, 49                                                                                                 |
| 1402–1404 | 80 pence, five of seven               | 86 g    | D    | The same, pp. 256–258, 272, 275                                                                                                                                                        |
| 1428      | 60 pence                              | 54 g    | D    | [Ormond Deeds III](https://www.irishmanuscripts.ie/product/ormond-deeds-3/), p. 63                                                                                                     |
| 1452      | 80 pence                              | 72 g    | D    | The same, p. 169                                                                                                                                                                       |
| 1537–1540 | 120 pence Irish                       | 51–58 g | D    | [St Mary's Abbey II](https://archive.org/details/chartulariesofst0002john), pp. 82, 88                                                                                                 |

- **The rest is filled, at E:** between two values of one society, in silver, as for other moneys. The longest gap is 1107–1160. On Ireland's own prices of 1356–1452 it would have been 1.01 to 1.75 times out.
- **1107–1209 has no price of a cow itself,** only the oxen of 1161. The _Calendar of Ormond Deeds_ I (1172–1350) prices no cow, and a royal settlement of 1237 for 600 cows is no price (the report).
- **The Pipe Roll of 1211–1212** is under copyright and was read online on JSTOR. Only figures and short quotations are used.
- **First and last values are carried 50 years, at E:** Greece 644–595 BCE, Iran 451–500, India 350–301 BCE and 401–450. No price was found there.
- **The Sasanian ox is the lowest of three grades:** 12, 14 or 30 stērs (Gignoux, [Dirham i](https://www.iranicaonline.org/articles/dirham/dirham-i-in-pre-islamic-iran/)). 120 drachms is now the high figure.
- **Licence:** the _Calendar of Ormond Deeds_ is the Irish Manuscripts Commission's, free to read. Only figures and short quotations are used.

### Georgia's coupon and its rouble of 1921 (2027-01-01, R-174)

From leads found in R-128.

**`GEK`, 1993–95, by month.** Revised the same day: the first version had quarter days only, filled in between.

- **September 1993 to September 1995 (C):** the National Bank's official rate averaged by month, in the World Bank's [Statistical Handbook 1996](https://documents1.worldbank.org/curated/en/849321468753273923/pdf/multi0page.pdf), table 7-1, pp. 189–190 (page images). Its twelve months of 1994 average to 1,073,327, the year's figure in the handbook of 1995. The bank's own [daily rates, 1993–2000](https://web.archive.org/web/20101221230231/http://www.nbg.gov.ge/uploads/exchangeratesunglisurad/official_daily_exchange_rates_19932000eng.xls) agree within 2% from January 1994 (April 4%) and within 10% in late 1993.
- **August 1993 (C):** 6,845, the average of the daily rates from the 7th, where the file begins (derived). The handbook has 5,181.8, below the lowest rate in the file, so it isn't used.
- **The exchange offices' rate, April 1993 to September 1995.** Wang, [IMF Working Paper 99/65](https://www.elibrary.imf.org/view/journals/001/1999/065/article-A001-en.xml) (read from a copy in the user's library), table 5, p. 25, has its change each month in percent, and chart 2, p. 31, its gap from the official rate from June 1994 (page images). Chained from December 1994 (1.28 million official, 17.3% more at the offices), they give its level at each month's end (derived): [georgia-coupon-offices.csv](investigations/R-174-missing-rates/data/georgia-coupon-offices.csv). Three checks hold. The table's official column, chained the same way, gives the bank's own month-end rate within 0.15% in 21 of 26 months; the others are October to December 1993 (7%, 10% and 1%), June 1994 (3%) and November 1994 (16%). The ratios printed in the table all fit but for rounding. September 1994 comes to 3.41 million, and the text (p. 10) has 3.4 million.
- **April to July 1993 (D):** the official rate valued a coupon as a rouble. The handbook of 1995 has 12,280.4 for the year, which leaves 5,443 for the sum of January to July; the BIS's averages for the rouble sum to 5,444. The offices asked 1,302, 2,454, 5,109 and 6,810 at the months' ends, up to six and a half times the official rate, so theirs is used. Each month is midway between two ends (derived), April from the par of 684. June also counts the black market's 6,000, 7,000 and 4,500 in Tbilisi ([IGPI](https://web.archive.org/web/20251101085907/http://igpi.ru/monitoring/1047645476/jun1993/gruzia.html)).
- **From August 1993 the official average is kept (C).** The offices were open to everyone, but their rate is known only for month ends, and the two were mostly within a fifth of each other. The offices asked 39% more in August 1994, 45% in September, 17% in December and 2% in September 1995; in April 1994 they asked 24% less.
- **Years (D):** 1993 is 17,470, the average of the nine months (derived). 1994 is the published 1,073,327.
- **Kommersant's cash rates ran higher** in late 1994: 1.9–2.1 million on 20 December, where the offices come to 1.50 million at the month's end. From February to August 1995 its table repeats 3.1–3.55 million unchanged, so it was stale. The IMF's figures are used.
- **Correction.** The first version said that market rates in early 1994 were up to three times the official ones. That set the World Bank's 1.2 million for April against the official rate of 1 April. By 30 April the official rate was 1,025,000.
- **Correction, 2027-01-01.** An earlier version of this entry said that cash dollars cost far more than the official rate from late 1994. It rested on Kommersant's table.
- **Not read:** _Georgian Economic Trends_ (GEPLAC), behind a browser check.

**`X-GEA` 1921 (E).** Buxton, [Trans-Caucasia](https://archive.org/details/transcaucasia00buxtuoft) (1926), p. 38 (page image): 800,000 Georgian roubles to the pound in December 1921. One date in a collapse, so an order of magnitude, with a range from the 1,150 of a year before.

**`X-AZR` 1922 unchanged.** The same book (p. 79, page image; the scan's text says "44") has about 4½ million Azerbaijani roubles to the pound in Baku, on a journey of the winter of 1921–22. That is about 1 million to the dollar, half the lowest figure in R-171's range for 1922 and six times its rate to the pound for 1921. It fits between them, at the turn of the year, and doesn't change either.

### Bermuda before 1961, Monaco's rents and who got Ghana's official dollars (2027-01-01, R-174)

At the user's request: can we assemble Bermuda's 1960 index, or adjust France's for Monaco's rents, ourselves; is there academic work; and what happened in Ghana in 1977–80.

**Bermuda, 1960 (C, unchanged).** An index can be estimated, not assembled: the food lists have no weights, and no prices of rent or services were found. Each stand-in was tested on 1962–67, against the index's own yearly changes (derived):

| Stand-in                                                   | Mean miss, points | Largest | 1960, January 1961 = 100 |
| ---------------------------------------------------------- | ----------------- | ------- | ------------------------ |
| American consumer prices                                   | 0.39              | 0.63    | 99.2                     |
| GDP deflator (in use)                                      | 0.47              | 1.08    | 99.3                     |
| American, British and Canadian, by imports (62, 28 and 10) | 0.78              | 1.43    | 98.6                     |

With the foods' 98.3–99.1, all are within about 1%. The deflator stays: it is Bermuda's own, and the best alternative moves the year by 0.1%.

**Bermuda, 1939 and 1946–59 (D, new).** There was a wartime index, June 1939 = 100: 158.39 in December 1945, 187.06 in December 1946 and 197.1 in December 1947 ([reports for 1946, p. 5, and 1947, p. 4](https://archive.org/details/colonial-report-bermuda-1946), page images). 1946 and 1947 are each the mean of two Decembers. American prices carry 1948–59 and join the two indices. They missed Bermuda's by 0.3 points a year on average in 1962–67, which were calm years, so the join over thirteen years could be out by several per cent. 1940–45 stay empty: the [Blue Books](https://archive.org/details/bermuda-blue-book-1944) of 1944, 1946, 1947 and 1948 have wages under "Wages and cost of living", and no index.

**Monaco (C, unchanged).** An index cannot be built from what is published. Its statistics office publishes sale prices, and no rent series or household budget survey was found, so there is neither a market rent nor a weight. The nearest thing is the ceiling rent for the state's rent allowance, set each year in the Journal de Monaco: a studio at €670 in [2007](https://journaldemonaco.gouv.mc/Journaux/2006/Journal-7776/Reglement-relatif-a-l-Allocation-Differentielle-de-Loyer-2007), €1,260 in [2022](https://journaldemonaco.gouv.mc/Journaux/2021/Journal-8561/Reglement-relatif-a-l-Allocation-Differentielle-de-Loyer) and €1,880 in [2027](https://journaldemonaco.gouv.mc/Journaux/2026/Journal-8829/Reglement-relatif-a-l-Allocation-Differentielle-de-Loyer). The first three sizes together rose 93% from 2007 to 2022, when France's prices rose 24% (derived). It is an administrative limit, not what tenants pay, and many pay regulated rents. So France's index probably understates Monaco's rise for a private tenant. What would settle it: a rent series and household budget weights from the statistics office (IMSEE).

**Academic work.** Searches found no study of Bermuda's prices before 1961, nor of Monaco's cost of living or rents. Bulmer-Thomas's Caribbean dataset starts in 1960; whether it covers Bermuda was not checked. Ghana has several, below.

**Ghana, 1977–80 (D, the black market's rate kept).** Both rates were real; they served different people.

| Year | Official | Black market | Rate that kept pace with prices | Letters of credit, % of recorded imports | Parallel economy, % of official GDP |
| ---- | -------- | ------------ | ------------------------------- | ---------------------------------------- | ----------------------------------- |
| 1977 | 1.15     | 9.20         | 2.37–6.40                       | 82                                       | 5.2                                 |
| 1978 | 1.51     | 8.96         | 3.35–8.75                       | 70                                       | 7.4                                 |
| 1979 | 2.75     | 15.56        | 4.64–11.78                      | 60                                       | 11.5                                |
| 1980 | 2.75     | 16.70        | 5.96–14.85                      | 36                                       | 24.5                                |

- **Sources:** [Stryker (1990)](https://documents1.worldbank.org/curated/en/796831468749710093/pdf/multi-page.pdf), table 2-3, p. 288 (official rate, and four ways of carrying 1958's rate forward with prices); [May (1985)](https://documents1.worldbank.org/curated/en/377061468749381424/pdf/multi0page.pdf), table 11, p. 89, and imports from table B1, p. 127; letters of credit from Jebuni, Oduro and Tutu (1994), table 2, p. 11. The first three tables read on the page images; the percentages of imports are derived.
- **For the official rate:** it paid for most recorded imports to 1979. Adding goods approved on collection gives 95, 103, 74 and 60%. May's parallel economy was a small part of output until 1980, though he calls his figures "at best, broad indications of trends".
- **For the black market's:** official dollars went by licence and favour. Stryker (p. 107) has chits that "provided access to foreign exchange, import licenses", with the goods sold on "for at least five times the controlled price" by 1976. In each year the black market was nearer, by ratio, to the middle of the range that kept pace with prices. That matters most here, since the app compares what money bought.
- **Against both:** the truth for prices lies between them. 40,000 to 50,000 tonnes of cocoa a year were thought to be smuggled out in 1976/77–1978/79, against 265,000 to 320,000 recorded (May, table 5, p. 69, guesses by officials and traders).
- **1980 confirmed:** May's quarters (table B1, from Pick's) average 16.70, the corrected figure. Stryker prints 15.87, with the misprint.

### Cotton cloth in the Dzungar Khanate (2027-01-01, R-189)

Added as `X-XZD`, “Dzungar cotton cloth”: 2.07 g of silver, D, 1723–1756, dotted over the khanate. All passages were read on the page images.

- **The measure of prices:** G. F. Müller, "Nachricht von der Handlung in Sibirien", [_Sammlung Russischer Geschichte_ III](https://archive.org/details/mullergfsammlungrussischergeschichte42) (1758), pp. 599–600 (found later the same day, through [Potanin 1868](https://archive.org/details/potaningnokaravannojtorgovlesdzhungars57), pp. 26 and 32, who takes it from the Russian version in _Ежемѣсячныя сочиненія_, 1755–56, and says the cloth served "вмѣсто денегъ"). At the camp, "in Ermangelung des gemünzten Geldes", goods were priced in the small _zenden_, ¾ arshin by 8 to 9: "Nach Rußischem Gelde wird eine Mata auf 10 Copeken gerechnet." In Siberia, with the carriage, 20 to 30. Müller was there from 1733 to 1743, while the khanate stood. Whether Falk's equal figure is independent of his isn't known.
- **Prices in mata** (Müller, pp. 600–609; those after p. 600 read in the scan's text only): the large _zenden_ 2; _cham_ 3 to 5, the long kind 8 to 10; a wolf 5 to 6; a corsac fox 3; a lynx 7 to 10; a wild cat 1.
- **Small change:** Falk, [_Beyträge_ III (1786)](https://archive.org/details/falkjpbeytragezurtopographischenkenntn54), pp. 506–507, on _Kitschik Bojak_, the cheapest cloth, 8 ells by ½: "Es ward nicht nur in der Bucharey, sondern auch in der Urga oder dem Hoflager des Soongorischen Chans als Scheidemünze, das Stück ohngefähr einem Rußischen Grieven (10 Kop. 3 Gl. 4 Pf.) gleich, genutzet." Other cloths were counted in it: _Kitschik Basma_ and _Schang Basma_ at 3 pieces, _Orda Cham_ at 6.
- **Who told him:** he travelled in about 1770, after the khanate's end. The editor's preface to vol. 1 ([2nd scan](https://archive.org/details/falkjpbeytragezurtopographischenkenntn19), p. 360, OCR text only) names his informants: among them a baptised Kalmyk who grew up at the camp, and the smith Titow, who had seen herds there under "Galdan Tscherin" (vol. 3, p. 293, OCR text only), so in 1727–45.
- **Prices and a hire, March 1723:** Unkovsky's [journal](https://archive.org/details/1722-1724) (ed. Veselovsky, 1887). P. 73: a pair of hides or a beaver at 36 _zenden_ and printed cloths, an otter at 31. P. 78: a camel at 150 and 160 _zenden_, which he calls very dear. P. 79: ten camels and five horses hired for three stages, "а заплатили 75 зенденей".
- **Tribute, 1732–33:** Ugrimov, in the same volume, pp. 234–235: Yarkand, Kashgar and Khotan paid the Dzungar ruler in cloths besides gold; Aksu in copper and some _zenden_.
- **The value:** 10 kopecks at the rouble of 1718–63, 20.74 g of silver: 2.07 g (derived). At 18 g, the rouble of Falk's own day, it would be 1.8 g.
- **A check from 1722:** the embassy's goods cost, in Moscow, 2.25 roubles for a pair of hides, 1.80 and 2.10 for a beaver, 1.10 and 1.40 for an otter (p. XXIV). Divided by the prices of p. 73, a piece comes to 6.3, 5.0–5.8 and 3.5–4.5 kopecks (derived). Carriage to the Ili would raise that.
- **Which cloth was Unkovsky's _zenden_? Not settled.** The note first said "probably the larger"; Müller weakens that. For the larger: the Dzungar ruler's own caravan of 15 June 1733 lists small ones apart, "2300 зенденей, 1100 выбоек, 500 зенденей малых, 600 хамов" ([Ziyaev, ch. on the Irtysh line](https://statehistory.ru/books/17/Ziyaev-KH-Z-_Ekonomicheskie-svyazi-Sredney-Azii-s-Sibiryu-v-XVI---XIX-vv-/5)), and the small kind was seldom sent to Siberia (Müller, p. 600). For the small: it was the one prices were counted in at the camp. A camel of 150 to 160 is then 15 to 16 roubles in the small, or 30 to 32 in the large at Müller's 2 mata (derived); Falk has 40 to 60 among the Kazakhs (p. 545).
- **Tier:** kept at D. Two writers agree, but on one round figure, carried over 33 years.
- **Years:** from the first prices found to the conquest. The use is surely older; no earlier text was found.
- **Before 1723, searched without a find inside the khanate.** At Lake Yamysh in 1705, furs were exchanged for cloth: "326 белок на 50 зенденей и выбоек"; and Tobolsk paid its soldiers in it that year: "900 зенденей, 850 выбоек" (Ziyaev, ch. on Tobolsk). The first is trade with outsiders and the second is Russia's own pay, so neither starts the currency earlier.
- **Cloth and pul:** Millward, _Beyond the Pass_ (1998), pp. 71–72, after Wang Xi and Lin Yongkuang, read in the user's copy. The Qing bought cloth, in pul a bolt, at:

  | Year    | 1762 | 1763 | 1764 | 1765 | 1766 | 1767 | 1783 | 1785 |
  | ------- | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- |
  | Yarkand | 38   | 33   | 30   | 28   | 28   | 25   | 26   | 26   |
  | Khotan  | 48   | 33   | 30   | 25   | 25   | 28   | 24   | 24   |
  | Kashgar |      |      | 28   |      |      |      |      |      |

  Dyeing cost 8 to 14 more. At 100 to 110 pul to the tael, 38 pul is 13 to 14 g of silver (derived), about 6 of Müller's mata. The prices are from after the conquest, when Millward has the region recovering from war.

- **The same purchases at first hand:** the Qing's official history 平定準噶爾方略, 續編. In the third month of 1762 cloth at Yarkand is "每疋只需普爾四五十文", 40 to 50 pul ([ch. 16](<https://zh.wikisource.org/wiki/平定準噶爾方略_(四庫全書本)/續編卷16>)); later that year 40 pul at Kashgar ([ch. 17](<https://zh.wikisource.org/wiki/平定準噶爾方略_(四庫全書本)/續編卷17>)) and at Yarkand ([ch. 18](<https://zh.wikisource.org/wiki/平定準噶爾方略_(四庫全書本)/續編卷18>)). On its arrival at Ili: "葉爾羌布每疋二丈計値銀四錢一二分", two _zhang_ long and worth 0.41 to 0.42 tael; Kashgar's was shorter and thinner (ch. 18). An edict of the 1820s has the same length, and 0.4 tael ([Veritable Records, Daoguang, ch. 109](https://zh.wikisource.org/wiki/宣宗成皇帝實錄/卷109)).
- **The size matches Müller's small _zenden_; the price doesn't.** Two _zhang_, at 32 cm to the _chi_, is 6.4 m; Müller's 8 to 9 arshins are 5.7 to 6.4 m (derived). The width isn't given. But 0.415 tael is 15.5 g of silver, 7.5 times Müller's 10 kopecks (derived). Not explained: a wider or better cloth, prices after the war, or a low reckoning by Müller. The app keeps Müller's figure, as the only kind that speaks of the khanate itself, and states the other in the entry.
- **The width, and a later price (2027-01-01):** Forsyth, _Report of a Mission to Yarkund in 1873_ (1875), read from the page images. P. 479, Kashgar: "a Thân of Kám, 6 yards long and 18 inches broad, sells for from 6 to 8 annas". P. 449, Khotan: _kám_, 7 yards by half a yard, 1 tanga 30 phools. So the local cloth was 46 cm wide, and 5.5 to 6.4 m long, as in Müller and in 1762. At 10.69 g of silver to the rupee, 6 to 8 annas is 4.0 to 5.3 g (derived): twice to two and a half times Müller's figure, a third of 1762's or less. It is 130 years later, so it settles nothing, but it makes 1762 look dear.
- **Cloth as a tax under the Dzungars:** 回疆通志 (1804), ch. 12, quoting 西域瑣談: each household gave a bolt of cloth, or some sheepskins, at every seventh-day bazaar ("每七之巴雜爾交布一疋，或羊皮數張", [an OCR text](https://www.shidianguji.com/zh/book/NLG312001080623/chapter/1ll3pyv8jy1pl), not checked on the page image). No price.
- **Siberia, before 1723:** Ziyaev, _Экономические связи Средней Азии с Сибирью в XVI–XIX вв._ ([chs. 2 and 3](https://statehistory.ru/books/17/Ziyaev-KH-Z-_Ekonomicheskie-svyazi-Sredney-Azii-s-Sibiryu-v-XVI---XIX-vv-/4)), counts zendens by the thousand in Tobolsk's customs books, in three sorts (дюменди, семенди, пурбени). In 1705 the customs at Tobolsk paid servicemen's wages partly in them, and at Lake Yamysh 142 squirrel skins went for 10 zendens and printed cottons. He gives no price in money for a zenden. Burton, _The Bukharans_ (1997), is reported to compare Siberian zenden prices: not read.

- **No rate of cloth to pul from before the conquest was found.** Also searched: the Qing gazetteer 西域圖志, chapters [34](<https://zh.wikisource.org/wiki/欽定皇輿西域圖志_(四庫全書本)/卷34>) (Aksu's 568 bolts in place of grain, with no price), 35, 39 and 42; Onuma's studies of Altishahr's merchants and of the Kazakh trade; Pochekaev 2019; Beishenaliev 1990; Perdue, _China Marches West_ (2005), which has the Dzungars' trade in cloth but no price of a piece; and Fletcher in the _Cambridge History of China_ 10, pp. 61 and 80–81, by search of a borrowed copy. Kim, _Borderland Capitalism_ (2016): the copy to hand was a web preview without the pages its index gives for textiles and the Dzungars' tribute (34–35, 52–53). Not read: Wang Kejie (_清史研究_ 2020/1, pp. 104–112), and Wang Xi and Lin Yongkuang (_新疆社会科学_ 1987/5, pp. 113–132).
- **Yarkand's pul corrected (`X-XYP`):** 0.75 g to 0.355 g, D. The old value took the 50 pul to a tael of 1759. Millward (p. 66) says that the Qing set that rate by equating the tenge of 50 pul with the tael, and that it "underestimated by half the value of silver on local markets". In 1760 two officials reported 100 to 110 on the market. The cloth of 1762, 40 pul and 0.41 to 0.42 tael, gives 95 to 98 (derived), which agrees. His table 2 (p. 68) has 120 at Yarkand in 1760, which would give 0.31 g. Perdue (p. 394) has the same parity and its adjustment. The rate that trade paid is used, as elsewhere. The two-for-one exchange of old pul for new was a levy, and the two weighed the same (Millward, p. 65), so it isn't used as a rate.
- **Pictures:** two cotton cloths from Xinjiang in the Etnografiska museet, Stockholm, acquired in 1907, CC BY 4.0. They show the kind of cloth, and the captions say so. Passed over: the V&A's cottons from Yarkand of 1873–74 (2012(IS) is plain blue), as its terms allow a website only five years.

### The shortest pages: passages for eight more (2027-01-01, R-128)

At the user's request, the pages with the least text about their own currency. None of this changes a rate.

| Page    | Added                                                                                                                                                                                                                                                       | Read                                           |
| ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| `LAK`   | The 1979 reform, and kip, baht and dollars used side by side in spite of a decree of 1990: [Savada (1995)](https://archive.org/details/laoscountrystudy00sava), pp. 186–187                                                                                 | The scan's text                                |
| `YUN`   | The dinar convertible on demand in 1990: [Curtis (1992)](https://archive.org/details/yugoslaviacountr00curt_0), p. 156                                                                                                                                      | The scan's text                                |
| `WST`   | What a family paid in cash for titles, and orators asking for more tālā: [Tuimaleali’ifano (2006)](https://press-files.anu.edu.au/downloads/press/p55871/mobile/ch19.html), sections "Where did this cash come from?" and "The gifting". Names are left out | The web page                                   |
| `BRB`   | The old notes' new values, and the stamp printed on them: [Banco Central, Resolution 47](https://www.bcb.gov.br/pre/normativos/res/1967/pdf/res_0047_v3_L.pdf) of 1967                                                                                      | The bank's PDF                                 |
| `MXV`   | Debtors' distrust of the UDI, and bank staff who couldn't explain it: [a UNAM thesis of 1996](https://ru.dgb.unam.mx/bitstream/20.500.14330/TES01000236721/3/0236721.pdf), p. 28                                                                            | The scan's text                                |
| `COU`   | Why the court struck at the UPAC, which the UVR replaced: [judgment C-383 of 1999, as quoted in C-700](https://www.corteconstitucional.gov.co/relatoria/1999/c-700-99.htm)                                                                                  | The court's page                               |
| `UYW`   | Who the unit is for, insurers that pay pensions: [the ministry's statement of 2019](https://www.gub.uy/ministerio-economia-finanzas/node/1564), § 2.1                                                                                                       | The web page                                   |
| `X-JPK` | Rice priced in cash in 711, rank offered to savers of coin, travellers told to pay in it, old and new coins made equal in 772: [Munro (1904)](https://archive.org/details/coinsofjapan00munr_1), pp. 36–38 and 46                                           | The scan's text, with its stray marks left out |

**Not found:** anything on how the notes of `X-XOP` were used in New Guinea or the Solomons (Papers Past refused automated reading).

**`ECV`, added later the same day.** The Universidad Andina's repository checks for bots, so this was read from a copy in the user's cache: Arroba Gómez (1996), _El derecho a la vivienda, un problema nacional_ (thesis, Quito), pp. 68, 70 and 73, on the page images. It says why buyers took to the UVC in its first year and savers left it after that. It also gives a value, 16,036 sucres in May 1995 (p. 68), up 60.36% from the first 10,000. The app's yearly average for 1995, derived from the unit's rule (R-136), is about 16,131 sucres, 0.6% more, so nothing changes. An average should stand further above May's value, since the unit rose all year, so the derived series may be a few per cent low. That is within tier C.

## Six more short pages (R-128, 2027-01-01)

| Page    | Added                                                                                         | Read                                                                  |
| ------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| `X-INA` | The monks of Vesālī ask for a kahāpaṇa, or half a one, and Yasa objects: Cullavagga XII, 1, 1 | Rhys Davids and Oldenberg (1885), p. 387, page image                  |
| `X-CNU` | Several kinds of silver dollar in one package, and small change in Peking                     | Gamble (1921), p. 215, page image                                     |
| `PLN`   | "In 1994 all Poles were millionaires"; the first days of the new złoty                        | Money.pl from the Polish Press Agency, 1 January 2015                 |
| `YUM`   | Why the run on the new dinar didn't come                                                      | The Moscow Times, 24 March 1994                                       |
| `X-DZB` | How Algiers counted its money                                                                 | Shaler (1826), p. 246, page image                                     |
| `GYD`   | The street rate and "Wall Street", 1989–90                                                    | Library of Congress country study, as reproduced by countrystudies.us |

Shaler lists "the budjo of forty-eight messoons". The rates here rest on a budju of 24 mazuna (Pamuk 2000, p. 183), so his
coin is probably the double budju (an inference). The sentence is left out of the page.

Not found: a passage on Dominica's own money in Atwood (1791), or on Armenia's own notes in Elliott (1924) and Buxton.
Temple (1830) on the Potosí mint says little of Bolivia's own coin.

### Chile, Bolivia and Suriname at the rates people paid (2027-01-01, R-174)

The last of the official rates that were far too strong. The evidence for each, and for those kept, is in
[OFFICIAL-RATES.md](investigations/R-174-missing-rates/OFFICIAL-RATES.md).

- **`X-CLS` 1945–59 (C):** pesos per dollar from [Wagner and Díaz (2008)](https://economia.uc.cl/wp-content/uploads/2022/10/dt_328.pdf), table 5.2.2, p. 89, read on the page image: 37.18, 38.27, 36.55, 39.52, 40.72, 55.40, 63.11, 71, 94, 137, 246, 463, 653, 808 and 1,056. They replace an official rate of 31 to September 1953, and the databases' averages after it. 1938–44 keep the League of Nations' export rate.
- **`BOP` 1982–85 (D):** Reinhart and Rogoff's monthly market rate from April 1982 to August 1985, with their official rate before and after. The years are the averages of the months (derived): 164.8, 802.5, 9,898 and 727,967. The official averages were 64, 232, 3,136 and 440,029.
- **`SRG` 1993–94 (D):** the same workbook's market rate from June 1993, when it became legal, to June 1994, and the official one on either side. The years are 42.2 and 197.1 (derived).
- **An error found:** the World Bank and the BIS have 178.5 guilders to the dollar for January to June 1994. It was 1.785 by the IMF's report and by Reinhart and Rogoff's official column.
- **Another:** in Reinhart and Rogoff's workbook, Libya's "parallel" months of 1955 fall in a straight line from 3.69 to 0.37. The app's note of a parallel market that year was taken from them and is gone. Kenya 1967–69 and Libya 1956–69 are filled in the same way, between figures a year apart, and were left: their premiums are small.

### Kabul's bazaar, Philippine exporters and Bermuda's food prices (2027-01-01, R-174)

From the IMF's Thirteenth Annual Report on Exchange Restrictions (1962), read in the user's borrowed copy on [archive.org](https://archive.org/details/annualreportonex0000inte), and the World Bank's reports on Afghanistan. All tables were read on the page images.

**The afghani (`AFA`), 1953–76: the legal free market, in place of the official 16.80, 20 and 45.** The bazaar was legal, and open to everyone. By the end of 1961 the official 20 was a "Budget Rate" for the state and "a few imports" (IMF 1962, pp. 20–22). From March 1963 the official 45 covered karakul, wool and cotton exports and the state's imports, and the free rate "applied to all other transactions except those under bilateral accounts" ([1969](https://documents.worldbank.org/curated/en/325641468184761990/pdf/multi0page.pdf), PDF p. 60). By 1976 the 45 was "used only for transactions with the IMF" and a few of the state's ([1976](https://documents.worldbank.org/curated/en/593491467990981099/pdf/multi0page.pdf), p. 2).

| Years   | Tier | Source, all from Da Afghanistan Bank                                                                                                                                                                                                          |
| ------- | ---- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1953–58 | D    | Ten dates from January 1953 to February 1958: [Michel (1959)](https://archive.org/details/DTIC_AD0225909), table 63, p. 406. 1954, 1955 and 1958 have one date each                                                                           |
| 1959–66 | C    | Monthly, April 1959 to October 1966: [World Bank 1967](https://documents.worldbank.org/curated/en/540181467995632715/pdf/multi0page.pdf), table 15                                                                                            |
| 1967–68 | C    | Afghan years' averages, and the months from April 1968: World Bank 1969, table 9                                                                                                                                                              |
| 1969–70 | C    | January 1969 from the same table, April 1969 to April 1970: [World Bank 1971](https://documents.worldbank.org/curated/en/888281467994629554/pdf/multi0page.pdf), table 1.10. February and March 1969 are missing                              |
| 1970–75 | C    | Monthly from May 1970, selling rates: World Bank 1976, table 3.3                                                                                                                                                                              |
| 1976    | C    | Monthly, middle rates: [World Bank 1978, vol. 2](https://documents.worldbank.org/curated/en/533081467996721391/pdf/multi-page.pdf), table 3.16. February's middle, 55.44, is misprinted: taken as 55.74, between its buying and selling rates |

- **Years:** the Afghan year starts on 21 March. Each calendar year is the average of its own months (derived).
- **Check:** the averages of the months equal the yearly ones printed beside them to the last digit or two. The exception is 1971/72: 84.73 printed, 85.23 from its months.
- **Limits:** the tables mix buying, middle and selling rates, which differ by about 1%. 1950–52 stay at the official 16.80, and 1951–52 may have been far from the market, which asked 36.50 in January 1953. From 1977 the official rate stays: early that year the bazaar's was about 47, within 5% of the official 45. The World Bank's reports of 1979 were not read.

**The Philippine peso, 1961 (C): 2.75, was 2.02.** From 2 March exporters were paid "25 per cent at the official rate and 75 per cent at the free market rate" (IMF 1962, p. 285). The free rate is 3.00, from the import rates of 2.50 and 2.75, which mix it with 2.00 in halves and quarters (derived). Importers also paid a margin of 15%, 20% before March. 1960 stays at 2.015: the free market, opened that April, took a quarter of exports.

**South Vietnam's piastre (`X-SVP`), 1962–65:** still 60, now from the IMF's own statement of the rate for nearly all trade (p. 363) and not from the BIS's year-ends. 1956–61 stay at 35: in 1961 exporters got about 48, and some imports paid a tax of 39 to 50 piastres a dollar. No shares were found.

**Kept:** Venezuela at 3.35 (essential imports and the state; other imports at 4.58) and Egypt (a premium of 10% in 1961, 20% in 1962).

**Bermuda after 1947: no index.** The report for 1948 has the wages paragraph of 1946 and 1947 without the index; the UN's yearbooks of 1948, 1955, 1957 and 1959 have no table for Bermuda. The series ended with December 1947. The American stand-in for 1948–59 was tested on the food prices printed in Bermuda's own reports (derived):

| Foods                                           | Bermuda                   | The app                   |
| ----------------------------------------------- | ------------------------- | ------------------------- |
| Six staples, 1947 = 100: 1946, 1948, 1949, 1950 | 91.3, 106.8, 108.1, 122.8 | 89.9, 107.7, 106.6, 107.8 |
| 28 foods, end of 1952 = 100: 1954, 1956, 1958   | 101.6, 101.6, 108.5       | 100.7, 102.0, 108.3       |
| Five staples, 1950 to the end of 1952           | +9.4%                     | about +10%                |

So 1948–49 and 1952–58 agree within about 2%. In 1950, the year after sterling's devaluation, Bermuda's six staples rose about 14% and the stand-in 1%. They are six foods out of a whole budget, so the values stay, at D, but the join between the two indices could be out by about a tenth, not by several per cent as said above.

### Second legal rates in Egypt, Sri Lanka and Jamaica, and Guinea's black market, 1968–80 (2027-01-01, R-174)

From the IMF's Annual Reports on Exchange Restrictions of [1977](https://archive.org/details/annualreportonex0000inte_s0k2) and [1978](https://archive.org/details/annualreportonex0000inte_n7e8), read in the user's borrowed copies, and World Bank reports. Egypt's rates, Jamaica's rules and rates at the end of 1977, and Sri Lanka's table were read on the page images; the rest is from the text layer.

**The Egyptian pound (`EGP`), 1976–78 (C): the legal parallel market, in place of the official 0.391.** It opened in September 1973. 1974–75 keep the official rate (C), with the market's 0.597 in the note.

| Dates                 | Buying   | Selling  |
| --------------------- | -------- | -------- |
| To 18 February 1976   | 0.586957 | 0.606522 |
| From 19 February 1976 | 0.645653 | 0.665218 |
| From 20 May 1976      | 0.680870 | 0.700435 |
| From 27 November 1976 | 0.700    | 0.714    |
| From 3 January 1978   | 0.700    | 0.707    |

- **Values:** midway between buying and selling, with 1976 weighted by days (derived): 0.671, 0.707 and 0.7035.
- **Who used it:** tourists, people sending money home and private payments abroad. Its share of imports of goods was 5.5% in 1974, 5.8% in 1975, 42.4% in 1976 and 71.3% in the budget for 1977 ([World Bank 1977](https://documents.worldbank.org/curated/en/260081468248085882/pdf/multi-page.pdf), table 1.7, PDF p. 21). So in 1974–75 nearly all trade was still official. They first had the market's rate, like 1985–90, and went back to the official one the same day by the user's decision.
- **A slip in that report:** it dates the change of February 1976 to 1975. The IMF and the World Bank's report of 1978 have 1976.

**The Sri Lankan rupee (`LKR`), 1968–77 (C): with exchange certificates, in place of the official rate.** From 6 May 1968 most imports and payments abroad needed a certificate, which added 44%, then 55% from June 1969 and 65% by 1973. It "applied to about 35% of current receipts of foreign exchange and 60% of current payments" ([World Bank 1978](https://documents.worldbank.org/curated/en/590361468308384082/pdf/multi0page.pdf), PDF p. 2). Tea, rubber and coconut exports, and imports of food and fertiliser, stayed at the official rate.

- **Values:** that page's yearly averages for 1970–76. Derived: 1968, 5.95 and then 8.57, by days; 1969, 8.57 and then 9.22, by months, as the day in June isn't known; 1977, 13.01 and then the single rate of 16 from 15 November, by days.
- The same page gives 9.22 for 1969 as a whole. The World Bank's report of [1970](https://documents.worldbank.org/curated/en/685771468115458836/pdf/multi0page.pdf) (PDF p. 31) dates the rise to June.

**The Jamaican dollar (`JMD`), 1977–78 (C): the "special" rate while there were two.** From 27 April 1977 it was 1.25, from 21 October 1.28 and from 14 January 1978 1.35. The basic rate was 0.909, then 1.05. One rate of 1.55 replaced both on 9 May 1978 (the World Bank says 10 May). 1977 is weighted by days. 1978 averages the months, with the single rate from Reinhart and Rogoff's official column (derived).

**Guinea's syli (`GNS`), 1972–80: the black market, in place of the official 19–23.** The values are Reinhart and Rogoff's months, averaged. 1972 takes October to December, as the syli began on 2 October.

- **Why E to 1977:** the World Bank's report of [1977](https://documents.worldbank.org/curated/en/307391676071393207/pdf/Guinea-Medium-Term-Macro-Econonic-Framework-Special-Study.pdf) has the syli "exchanged in the parallel market at little more than one tenth of its official exchange rate" (PDF p. 15), so near 200 to the dollar. The months average 56 to 91. April and May 1974 stand at 250, and the months around them at 65. Nothing found says which is right.
- **1978–80 (D):** about 30 to 42. No second source was found.

**Unchanged:** Ghana 1976 ([why](investigations/R-174-missing-rates/OFFICIAL-RATES.md)), Uganda, and Afghanistan from 1977: the bazaar's rate was 42.18 to 42.48 at the end of that year, within 7% of the app's 45.

### The mark and the baht in 1945, and Uganda in 1986–89 (2027-01-01, R-174)

Read on the page images for the baht and Uganda's ministry; the mark's figure is in the web edition's text.

| Code    | Years   | To the dollar                            | Tier | Source                                                                                                                                             |
| ------- | ------- | ---------------------------------------- | ---- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `X-DER` | 1945    | 200 (none before)                        | D    | [Ziemke (1975)](https://webdoc.sub.gwdg.de/ebook/p/2005/CMH_2/www.army.mil/cmh-pg/books/wwii/occ-gy/ch18.htm), p. 336                              |
| `THB`   | 1945    | 14.88: 60 to the pound (none before)     | D    | [Tarling (1987)](https://thesiamsociety.org/wp-content/uploads/1987/03/JSS_075_0i_Tarling_AnAttemptToFlyBritishAndSiameseRice.pdf), p. 152         |
| `THB`   | 1946    | 24.875 (was 27)                          | D    | [Sakharet (1957)](https://ruor.uottawa.ca/bitstreams/c8c5e780-acb9-4a8e-8d32-a3d96d1bd1c4/download), p. 53: two and a half times the official 9.95 |
| `UGS`   | 1986–87 | 4,583 and 17,479 (1,400 and 4,284)       | D    | Reinhart and Rogoff's months, averaged                                                                                                             |
| `UGX`   | 1987–89 | 174.8, 470.8, 598.6 (42.8, 106.1, 223.1) | D    | The same                                                                                                                                           |

- **The mark:** "after the surrender, the value of the Reichsmark on the black market had dropped to 200 to the dollar". It stands for the year from May. In April the mark sold in Spain for about 4½ cents, or 22 to the dollar (p. 276; the fraction is garbled in the web text). The black market of 1946 averaged 236. The rate is added after the pegs, so the koruna, the złoty and others fixed to the mark take nothing from it.
- **The baht in 1945:** the 4d. is what British officials reckoned with, not a market's rate. A paymaster's memoir ([BBC People's War](https://www.bbc.co.uk/history/ww2peopleswar/stories/87/a3699787.shtml)) has the same 4d. for the 50 million baht that Siam gave the Allied forces. Tarling (PDF p. 31) also has London saying that it wasn't worth even that. Before that the baht was fixed to the yen, which practically nobody could change into dollars, so 1942–44 stay empty.
- **Uganda:** the planning ministry's [discussion paper of August 1989](https://economics.mit.edu/sites/default/files/inline-files/Discussion%20Paper%201.pdf) (PDF p. 6) says that "only negligible amounts are available for allocation to the private sector" at the official rate. In 1988 licences for imports without official exchange came to $96 million (PDF p. 10). The World Bank's [report of 1987](https://documents1.worldbank.org/curated/en/169341468110057350/pdf/multi-page.pdf) (PDF p. 14) has import prices, petrol apart, "effectively set at the parallel market rate".
- **Uganda's other years:** 1981–85 and 1990 keep the official rate. The auction of 1982–84 sold dollars to private buyers, and the gap in 1985 and 1990 was 50 to 63%. Exchange bureaus were legal from July 1990. So the rate falls from 599 in 1989 to 429 in 1990. 1973–74 keep it too: no account of those years was found.
- **Rhodesia 1976–78 keeps the official rate.** [Nyamunda's thesis](https://scholar.ufs.ac.za/bitstreams/670820b0-1f6f-44f5-a156-794607322240/download) (2015) describes importers competing for licences at the official rate, and gives no market rate or share.

## Six more short pages, second batch (R-128, 2027-01-01)

| Page    | Added                                                                                                     | Read                                                       |
| ------- | --------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| `X-CNT` | The bean merchants' silver behind the 98-for-100 convention; the tael replaces the Carolus dollar in 1856 | Kann (1926), p. 256, page image                            |
| `MNT`   | Silver carried by camel before the tögrög; herders still counted in animals                               | Forbáth (1936), pp. 218 and 235, the scan's text           |
| `X-TZZ` | Clove picking on the rupee notes, and a picker's daily pay                                                | Pearce (1920), p. 300, page image; p. 301, the scan's text |
| `X-BOS` | The debased coin, still in use after 1869, which nobody wanted to take                                    | Aramayo (1871), p. 43, page image; p. 34, the scan's text  |
| `X-STR` | How islanders counted réis                                                                                | Almada Negreiros (1895), p. 321, page image                |
| `X-IDJ` | The page's first quote: the notes' pictures, and "banana money"                                           | Huff (2020), p. 87                                         |

Page 322 of Almada Negreiros, which went on with the island's count of money, is missing from the Internet Archive's scan.
Its catalogue gives the author's dates as 1893–1970, which can't be right for a book of 1895.

Nothing usable: two books on Venice in 1848–49 (Manin, Pepe) speak of gifts in lire without saying which lira;
Squier (1855) describes Honduras's money, not El Salvador's; Redhouse's translation of al-Khazraji, volume I, doesn't
describe the Rasulid dirham.

The app attaches a section of the Wikipedia article only while a page is short, so the new quotes dropped those of `X-TZZ` and
`X-IDJ`. Both are now chosen by name in `SECTION_FOR` (`scripts/data/build-details.ts`).
