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

  The clio-infra.eu site itself states no license. Its disclaimer asks users to consult the underlying sources named in each dataset's working paper (for FX: Denzel 2010, Schneider/Schwarzer/Denzel 1994–97, IMF IFS), so we cite those alongside Clio Infra. **Used.**

- **IMF (IFS / IMF Data):** free reuse with attribution ("Source: International Monetary Fund, <database>" + link); only commercial use needs permission. **Usable** as a fill, but WB and BIS already redistribute the same IFS series, so it's only needed for gaps.
- **Jordà-Schularick-Taylor Macrohistory** (CPI and USD FX, 18 economies, 1870+): CC BY-NC-SA 4.0. Non-commercial is satisfied, but **share-alike** would force any data pack containing it onto CC BY-NC-SA. **Used for pipeline validation only**: cross-checking our series in tests, not shipped. That keeps the shipped data free of the SA obligation.
- **MeasuringWorth:** "may be used for non-profit educational purposes if proper credit is given". A free non-commercial app arguably fits, but "educational" is ambiguous and the data is all-rights-reserved otherwise. **Validation only** (golden tests in M2/M5), not shipped.
- **ECB Area-Wide Model database** (euro-area back data from 1970): CC BY-SA 4.0 and frozen since 2017. Not needed, because the synthetic index can be built from national CPIs.

## Findings by need

### Current rates (M1)

- **Coverage:** Frankfurter (200 currencies incl. crypto) and fawazahmed0 (339) **both cover all 153 current catalog currencies**. The spec's "fawazahmed0 may fill coverage gaps" doesn't hold today. Its value is purely an independent backup.
- **CORS:** All three endpoints send `access-control-allow-origin: *`: Frankfurter, jsDelivr and the `currency-api.pages.dev` mirror. **The browser can fetch rates directly, so a daily snapshot job isn't needed** (see the README §5.3 diagram).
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
- **Decision: hand-curate lineage** in `scripts/data/lineage.ts`, one record per link: `{from, to, date, ratio, primary?, tier, source, citation, url?, note?}` (README §6.1), tiered by citation (README §6.3).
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

### How each source reports units (found while building M2)

`scripts/data/build-history.ts` stores every exchange rate in the currency actually in use that year. The sources follow different conventions, and each one breaks its own:

| Source     | Convention                                                                                                                                                                                                          | Exceptions found by cross-checking                                                                                  |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| World Bank | Restates the past in the country's latest _national_ currency. Doesn't restate across a switch to the euro or the US dollar (HRK, ECS, SVC), but _does_ restate into the CFA franc (Mali 1984, Guinea-Bissau 1997). | Turkmenistan 1996–2001 is in TMM, not restated (fixed explicitly).                                                  |
| BIS        | Restates up to the reporting currency it names: euro members in EUR even before 1999; El Salvador still in SVC; Mauritania and São Tomé still in their pre-2018 units.                                              | Sierra Leone is labelled SLL but the values are SLE (fixed explicitly).                                             |
| Clio Infra | Units of the time until 1951, then IMF IFS restated into a later national unit (see below).                                                                                                                         | Portugal's pre-1952 scale disagrees with IFS and the BIS by about 10×, so its Clio series is dropped automatically. |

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

## Gaps to plan around (M2)

1. **Dissolved states before ~1992:** SUR, YUM, CSK, DDM have no WB or BIS FX/CPI. Official Soviet/GDR rates are administrative and not market rates. Options: hand-curate the official rates (tier C), or treat these as unavailable with a clear message. _Proposed: curate SUR, YUM, CSK and DDM official rates as tier C; no CPI, so the inflation steps go through the successor where the user pins a later year._
2. **FX 1900–1959:** Clio Infra (CC0) covers ~37–40 countries between the wars, but only 13–15 before 1920. Others stay unavailable with a clear message. The Federal Reserve's _Banking and Monetary Statistics_ (1914–1941, public domain, on FRASER) remains a manual-extraction option for specific gaps. _Proposed: M2 covers 1900+ wherever Clio Infra or BIS has data, tier B._
3. **High-inflation detail** (M6) is unaffected; annual WB/BIS values suffice for M2's "annual average, tier D in episodes".

## Resolved decisions

- **Commercial status:** non-commercial (README D11). IMF is usable; JST and MeasuringWorth are used only for validation.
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
