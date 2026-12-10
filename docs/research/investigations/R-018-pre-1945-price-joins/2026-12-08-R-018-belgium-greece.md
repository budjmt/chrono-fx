---
task: R-018
source: ChatGPT research
received: 2026-12-08
status: untriaged
---
# R-018: Belgian and Greek wartime price-index joins

Research report, 2026-12-08 · ChronoFX · Belgium and Greece only. Researcher: ChatGPT (GPT-6.2).

**Disposition:** partial handoff, not completed acceptance. No production changes or repository commit made. Baselines are the values supplied in the commission, not an independently fetched `history.json` commit. The other five R-018 economies are out of scope. Tiers A–E follow ChronoFX spec §6.3. Numbers marked derived are calculations, not new source observations. All PDF tables below are **text-extraction checked only**: the screenshot service failed for the relevant pages; no page-image verification is claimed. The League table itself could not be opened. Do not ship the proposed additions before visual and methodological review.

## 1. Headline findings and decisions

- **Belgium: no continuous wartime CPI join.** A conditional dated prewar-to-postwar retail-price comparison is possible through Statbel's historical series. Its official monthly observations stop in April 1940 and restart in January 1947. A 1952 parliamentary annex reproduces two Leuven indices for 1939 and 1945–48; these support endpoint comparisons, not a continuous path through occupation. The official retail series matches the shipped 1947–48 movement extremely well (about 0.02 percentage points difference). Use 1947 as the *validation anchor*, not as proof of a wartime link. Keep 1940–45 annual gaps; also retain the app's 1946 value pending source audit. If a detached prewar segment is eventually added, place a no-crossing break at 1946 (first shipped postwar annual year); if adding a separate 1945–48 historical benchmark, its break is at 1945. Do not interpolate across either gap.
- **Greece: retain the 1944 break.** The SEEMHN Bank of Greece compilation explicitly changes reference period at 10/11 November 1944; it also separates pre-reform and post-reform annual/partial-year entries. It supplies two genuinely new printed annual Athens observations, 1942 and 1943, which are promising Tier D pre-reform additions after verification. Its 1941 full-year observation materially differs from the app, because the app agrees with the January–November value instead. Its post-reform run has three annual overlaps, 1945–47; 1946–47 agree much more closely than 1945–46. The November 1944 post-reform observation is not a full-year CPI and may explain the shipped 1944 value. No single multiplier has been established across the reform.
- **Rights:** Statbel open data CC BY 4.0 and the SEEMHN compilation has express attributed non-commercial reuse permission. Other sources are check-only until their particular rights are confirmed. Licensing is separate from statistical compatibility.
- **New annual points eligible today:** zero under the protocol's page-image requirement. Conditional candidates: two Greek annual points (1942–43); Belgium one 1939 official annual retail-price benchmark and one 1945 Leuven annual candidate (the latter's annual averaging and rights unverified), not a continuous CPI extension. Do not count repeated overlap years, April 1940 or November 1944 as additional annual observations.

## 2. Source inventory and rights

| Key | Bibliographic reference / locator | URL | Rights and disposition |
|---|---|---|---|
| L | League of Nations (1945), *Statistical Year-Book 1942/44*, Table 95, reported pp. 196–199 | https://www.istmat.org/node/49924 ; price section https://www.istmat.org/files/uploads/49924/11_strany_mira_-_ceny.pdf | Index page opened, PDF failed, table and rights unverified; lead only. |
| U1 | United Nations Statistical Office (1949), *Statistical Yearbook 1948*, first issue, sales no. 1949-XVII-1, Table 138, pp. 364, 367–368 | https://unstats.un.org/UNSDWebsite/Publications/StatisticalYearbook/SYB1.pdf | ILO-supplied series; text read, images failed. UNdata site terms (https://data.un.org/Host.aspx?Content=UNdataUse) allow redistribution of data on that site with attribution; extension to these historical ILO tables not established. Check only. |
| U2 | United Nations Statistical Office (1950), *Statistical Yearbook 1949–50*, second issue, sales no. 50.XVII.3, Table 147 pp. 400–405 | https://digitallibrary.un.org/record/3845698 ; https://digitallibrary.un.org/record/3845698/files/ST-STAT-058-57-2-E-F.pdf | Contents and introduction read; full price rows not recovered, image requests failed. Check only, rights unresolved as U1. |
| B1 | Statbel, historical monthly CPI, be.STAT table (retrieved 2026-12-08) | https://bestat.statbel.fgov.be/bestat/crosstable.xhtml?view=6afce1bb-9d0b-422a-bd58-48fd0b8aa897 | Statbel CC BY 4.0: https://statbel.fgov.be/en/cc-40 ; attribute Statbel, link licence and identify averaging/rebasing. |
| B2 | Statbel / Administration du Commerce, *Statistiques sociales*, 1993 no. 1, historical CPI table, PDF p. 9 | https://doc.statbel.fgov.be/publications/S321.A4/S321.A4N_Soc_stat_1993_1.pdf#page=9 | Text read; image failed. Prefer B1 as licensed distribution source; confirm archival publication rights separately. |
| B3 | Belgian Chamber of Representatives (1951–52 session), parliamentary document 475, Annex 2, p. 7, PDF p. 7, Institut de Recherches Economiques de Louvain | https://www.dekamer.be/digidoc/OCR/K3146/K31461142/K31461142.PDF#page=7 | Two historical indices; underlying institute rights not verified. Check only. |
| B4 | Statbel (2020), *100 ans d’indice, une rétrospective* | https://statbel.fgov.be/fr/nouvelles/100-ans-dindice-une-retrospective | Official methodology retrospective, open-data licence not necessarily prose licence; cite rather than reproduce. |
| B5 | IBRD, *Economic report on Belgium*, Table V, PDF p. 40 (1949-era report; cover date not verified) | https://documents1.worldbank.org/curated/en/652661468206685525/pdf/Economic-report-on-Belgium.pdf#page=40 | Contemporary secondary reproduction, text checked, image failed; archival rights not established. |
| B6 | *La nouvelle expérience belge*, Études et conjoncture, 1946, 1(2), p. 188 | https://www.persee.fr/doc/estat_1149-3747_1946_num_1_2_9271?pageId=T1_188 | Search-index passage only; dated market benchmark lead, not cleared. |
| G1 | Lazaretou, S. (2014), “Greece: from 1833 to 1949,” in *South-Eastern European Monetary and Economic Statistics from the Nineteenth Century to World War II*, Bank of Greece, Bulgarian National Bank, National Bank of Romania, Oesterreichische Nationalbank. Tables GR5.1_A (printed p. 168, confirm folio) and GR7_A (chapter PDF p. 70; full-volume PDF p. 172); §2.5.1 and wartime notes | https://www.bankofgreece.gr/RelatedDocuments/III.%20GREECE.pdf ; https://www.bankofgreece.gr/RelatedDocuments/SEEMHN%20Data%20Volume%202014.pdf#page=172 | Publisher terms expressly permit attributed non-commercial reproduction; https://www.bankofgreece.gr/en/publications-and-research/research/research-networks/seemhn/the-seemhn-data-volume . Table extraction read, image not verified. |
| G2 | Varvaressos, K., memorandum to Acheson, Bank of Greece Historical Archives, archive ID A4S1Y5F17T1, printed p. 117 / PDF p. 121 | https://www.bankofgreece.gr/RelatedDocuments/A4S1Y5F17T1_Varvaressos_Memorandum_to_Acheson.pdf#page=121 | Text read; image failed. Rights not confirmed, check only. |
| G3 | Greek Ambassador Diamantopoulos (14 Nov 1944), note 4111, FRUS 1944 vol. V doc. 232, archive 800.515/11–1444 | https://history.state.gov/historicaldocuments/frus1944v05/d232 | Official diplomatic record, quote used as evidence; underlying foreign-authored note not automatically a US government copyright-free work. |
| G4 | Bank of Greece, *Drachma banknotes*, historical currency reform account | https://www.bankofgreece.gr/en/the-bank/history/drachma/drachma-banknotes | Official secondary account, legal instrument itself not inspected. Quote/link only. |
| G5 | Agapitidis (1945), “The inflation of the cost of living and wages in Greece during the German occupation,” *International Labour Review* 52(6), 643–651, Table II p. 645 | Prior research in commission; signed PDF search result not durable. Search ILO library by journal/title/volume/pages. | Reuse unresolved, not retranscribed. |
| C1 | *European consumer price indices since 1870*, Cliometrica (2024), DOI 10.1007/s11698-024-00283-6, §2.1.1 and appendix 3 | https://doi.org/10.1007/s11698-024-00283-6 | Methodological check; no data taken for redistribution. |

All sources accessed on 2026-12-08. Printed versus PDF numbering must be verified against actual scans before registering a book citation. No PDFs retained; container DNS prevented local download. G1's publisher gives the short rights clause: “Reproduction for non-commercial, educational and scientific purposes is permitted provided that the source is acknowledged.”

## 3. Belgium: evidence, definitions and join calculations

### 3.1 Official retail series versus broader cost of living

B4 reports that the initial index used 56 mainly food products and 59 localities. In 1939 definitions of 13 products changed, three localities were added and population-based locality weighting introduced. This is not modern household-expenditure weighting. B4 dates inclusion of rent to 1976. C1 describes Scholliers' alternative Brussels series (118 products including housing, one month of each year) and explicitly interpolates the official gap from May 1940 to 1946; that is not actual occupation evidence. B1 skips May 1940–December 1946 altogether. The historic 1947–48 annual retail index in B2 is based on 1936–38=100, with explicit annual mean. Money throughout is Belgian francs; the 1944 Gutt operation blocked balances, not a universal denomination divisor. No currency-unit factor is warranted for price ratios here.

B3 distinguishes an unweighted/simple retail price index from a cost-of-living index. Both use 1929=100; no original household type, market weights, rationing treatment or month-averaging procedure has yet been located. Both should remain historical endpoint checks, particularly given that the annex was used in a pension debate. B3's contemporaneous text says official index publication was interrupted in 1945–47. B5's December observations are **not annual averages**. B6's indexed passage suggests that in September 1944, overall retail, rationed official food and basic-food black-market prices were at very different levels (275, 186.9, 1,150 on 1936–38=100 respectively). Verify the original passage before use; the market and commodity baskets differ, so do not turn those ratios into a CPI correction.

### 3.2 Annual evidence table (all requested years)

Original numeric cells in B3 are transcribed as shown in its bilingual annex (p. 7); B2 annual mean cells are from PDF p. 9. B1 is a live HTML table, not a printed scan. Dashes below mean absence or ineligible annual coverage, not zero. All B3 figures proposed C as dated retail/COL benchmarks only; B2/B1 B as historical retail series with scope caveat; no production tiers assigned to gaps.

| Year | B1 monthly mean (native linked scale) | B2 old-base annual | B3 simple retail (1929=100) | B3 cost of living (1929=100) | App level/tier |
|---|---:|---:|---:|---:|---|
| 1939 | 16.505 | — | 88 | 92 | absent |
| 1940 | — (Jan–Apr only) | — (Jan–Apr only) | — | — | absent |
| 1941 | — | — | — | — | absent |
| 1942 | — | — | — | — | absent |
| 1943 | — | — | — | — | absent |
| 1944 | — | — | — | — | absent |
| 1945 | — | — | 277 | 236 | absent |
| 1946 | — | — | 277 | 253 | 11.0982 B |
| 1947 | 53.475833 | 342.9 | 286 | 271 | 11.7164 B |
| 1948 | 61.357500 | 393.4 | 326 | 326 | 13.4445 B |

B1 inputs (ordered Jan–Dec; calculations use only complete years):
- 1939: 16.50, 16.28, 16.16, 16.08, 16.05, 16.08, 16.14, 16.11, 16.20, 17.17, 17.53, 17.76.
- 1940 partial: 18.00, 18.37, 18.39, 18.59; B2 corresponding cells 115.4, 117.8, 117.9, 119.2 (1936–38=100). Do not use these as a full year.
- 1947: 51.86, 51.73, 51.39, 51.48, 51.83, 52.09, 52.73, 54.87, 55.05, 55.91, 55.94, 56.83.
- 1948: 57.11, 60.39, 61.34, 61.81, 62.10, 61.87, 61.68, 62.35, 62.82, 61.68, 61.50, 61.64.

B1 native base label not independently recovered; retain exact table view ID and verify base metadata. Since only ratios are used, its common scale cancels. B2 confirms the postwar pattern on its stated historical base. B5 Table V reports retail price 111 (December 1939), 333 (December 1946), 361 (December 1947), and monthly 1948 values; the footnote identifies those early cells as December. Therefore B5 cannot establish a 1946 annual anchor.

### 3.3 Test of 1947 anchor (derived, not integration)

Define `S_t=A_1947 * N_t/N_1947`, `yoy_t=100*(N_t/N_(t-1)-1)`, `delta_pp=yoy_source-yoy_app`. App annual growth 1947 = 5.5703%; 1948 = 14.7494%. Each source anchored separately to 11.7164, no mixing of baskets.

| Source | Year | Rebased level | Source YoY % | App YoY % | Difference pp |
|---|---:|---:|---:|---:|---:|
| B1 | 1939 | 3.616198 | — | — | — |
| B1 | 1947 | 11.716400 | — | 5.5703 | — |
| B1 | 1948 | 13.443250 | 14.7387 | 14.7494 | -0.0107 |
| B2 | 1947 | 11.716400 | — | 5.5703 | — |
| B2 | 1948 | 13.441912 | 14.7273 | 14.7494 | -0.0221 |
| B3 retail | 1939 | 3.605046 | — | — | — |
| B3 retail | 1945 | 11.347702 | — | — | — |
| B3 retail | 1946 | 11.347702 | 0.0000 | — | — |
| B3 retail | 1947 | 11.716400 | 3.2491 | 5.5703 | -2.3212 |
| B3 retail | 1948 | 13.355057 | 13.9860 | 14.7494 | -0.7634 |
| B3 COL | 1939 | 3.977523 | — | — | — |
| B3 COL | 1945 | 10.203212 | — | — | — |
| B3 COL | 1946 | 10.938189 | 7.2034 | — | — |
| B3 COL | 1947 | 11.716400 | 7.1146 | 5.5703 | +1.5444 |
| B3 COL | 1948 | 14.094267 | 20.2952 | 14.7494 | +5.5458 |

At the 1947 anchor B3 retail is +2.25% above the app's 1946 level and -0.67% below 1948; B3 COL is -1.44% below 1946 and +4.83% above 1948. B2 1948 is -0.019% from app. B1/B2 likely share an underlying official series, so not independent confirmation. B3 is a different index compilation but may draw on common price quotations. Three overlaps for Leuven; two for Statbel; no comparable wartime annual overlap. The B1/B3 prewar-to-postwar agreement cannot establish rationed/open-market access or wartime weights.

### 3.4 Purchasing power and decision

Conditional endpoint comparisons of the stated baskets (not a national CPI seam): 100 BEF at B1 1939 mean requires 324.00 BEF in 1947 or 371.75 in 1948; B3 retail gives 325.00 and 370.45 respectively; B3 COL gives 294.57 and 354.35. B3 retail gives 314.77 for 1945 and 1946; B3 COL gives 256.52 and 275.00. These use `100*N_later/N_1939`. At the currently shipped 1946–48 app interval, 100 BEF becomes 121.14 BEF. Before 1946 the app has no result; the proposed actual continuous result remains undefined. The 1939 to 1947 official series endpoint comparison is best presented as a historical retail-price benchmark, with caveat about missing war years and inaccessible goods. It is not a claim that one could actually buy the basket in occupation.

**Decision BE:** do not add a continuous chain or replace 1946. Conditional candidate benchmark B1 1939 anchor at 1947 (formula above); if represented in CPI structure, break at 1946, and do not pretend the rebased 1939 value licenses a cross-break conversion. Prefer a separately labelled comparison outside normal CPI until metadata is acquired. Proposed note: “Historical retail-price index, limited basket; no observations May 1940–December 1946; occupation market and rationing conditions prevent a continuous annual comparison.”

## 4. Greece: evidence and the monetary reform

G1 distinguishes GR5A_A (1914–1941, 2009=100) from GR7B_A_I (wartime, base Sept 1938–Aug 1939=100 before reform, 1938=100 afterwards). From 1929 GR5 measures Athens, with 52 foods, 16 clothing items, controlled rent, heating/electricity and five variable items. Pre-1929 GSSG index had 24 items across seven cities, so that earlier series cannot be treated as the wartime basket. G1 footnote 93 explicitly explains the 1941 GR5 value uses January–November, and reporting resumed January 1945. GR7 is weighted across five broad groups (food, clothing, housing, electricity/heating and miscellaneous); detailed period-specific weights, household budgets and how rationed versus black-market prices entered are not supplied. Wartime observations rely on Delivanis and Cleveland (1949) and Delivanis (1946); postwar observations draw on Bank of Greece statistical bulletins. The text distinguishes monthly nonseasonally adjusted annual averages, with a timing discussion of end-month versus daily averages primarily in the monetary/sovereign context; do not assume daily CPI quotations without original methods. December 1944 CPI is missing. 1944 pre-reform mean ends November 10; post-reform November starts November 11. The two should not be averaged into a calendar year.

G2 gives a separate subsistence index (1940=100, month-end) for May–December 1945. Its footnote describes a revision from 2,300 to 2,550 calories with additional clothing and explicitly limits it to minimum needs. It is not G1's general weighted index; black-market alternative quoted in G2 applies to its commodity index, not automatically the subsistence index. Original selected COL cells: May 637, June 623, December 5222. No annual average proposed. G5's 48 months are a distinct unresolved reuse/definition candidate; do not repeat previous monthly research or substitute it for G1 without basket reconciliation.

### 4.1 Date and unit ledger

| Date/period | Observation / unit | Interpretation |
|---|---|---|
| 1940–10 Nov 1944 | occupation/old drachma; GR7 pre-reform index base Sep 1938–Aug 1939=100 | dimensionless index of old-unit prices; no scaling of within-segment ratios |
| 10/11 Nov 1944 | Law 18, ratio 50,000,000,000 old drachmas per new | Bank of Greece banknotes page dates law 10 Nov; GR7 splits at 10/11 Nov. Exact gazette issue uninspected. |
| 12 Nov 1944 | G3 reports new notes entered circulation | diplomatic note of 14 Nov: “50 billion old drachmas for a new drachma”; distinguish law/series cutoff/circulation |
| Nov 11–30 1944 | GR7 post-reform observation 394.6 (1938=100) | partial month, not annual; separate base and money unit |
| 1945–47 | post-reform drachma; GR7 annual COL index 1938=100 | no further redenomination within comparison; no FX devaluation factor in CPI |
| 1944 Belgium | Belgian franc throughout | no price-unit conversion; blocked-money operation affects access to balances, not denomination |

Exact rule: Let pre-reform index `I_o = 100*P_o/B_o`, post-reform `I_n = 100*P_n/B_n`, with basket-price bases expressed in their respective numerical conventions. If and only if same basket/base cost is established, define `q=B_n/B_o` in those numerical conventions. Then equivalent purchasing power in new drachmas is `M_n=M_o*(I_n/I_o)*q`. If `q=1` because both denominator values use the same historical nominal numeric baseline and the price numerator switches money units, the currency conversion is already embodied in the cross-index ratio. Equivalently convert `P_o` to new units by dividing by `R=5e10` and divide `M_o` by R, then apply the normalized price ratio. Never divide the resulting amount by R a second time. If indices already use a constant monetary unit, use lineage R once. The documented GR7 change of base period means q is **not verified**; market/basket comparability is also unverified. Hence the formula is diagnostic only, not authorization to join.

### 4.2 Annual / dated observation table

G1 Table GR7_A, chapter PDF p. 70 / full-volume PDF p. 172. The exact table cells below include parentheses and brackets with their original meaning (not confidence ranges). GR5 Table GR5.1_A gives 2.402 and 4.360 exactly. All printed values are extraction-only pending scan. App tiers per commission.

| Year | G1 GR7 original cell(s) | App level | Interpretation / candidate tier |
|---|---|---:|---|
| 1940 | 111.2 (2.4) | 2.402 B | annual old-unit Athens; GR5 same underlying source |
| 1941 | 309.3 [201.9] (4.4) | 4.36 B | 309.3 full-year incl. D&C December; 201.9 Jan–Nov; D for full-year hyperinflation comparator |
| 1942 | 6787.6 | absent | published annual, old-unit Athens; D |
| 1943 | 28613.4 | absent | published annual, old-unit Athens; D |
| 1944 | 1731907751492.3*; 188500000000000.0 on Nov 10; 394.6** (8.6) in late Nov | 0.00843786 B | pre-reform partial-year mean; dated endpoint; post-reform partial month; no valid annual value |
| 1945 | 1895.7 (41.4) | 0.0405776 D | post-reform annual; D |
| 1946 | 14522.5 (317.5) | 0.300274 D | post-reform annual; D |
| 1947 | 17462.7 (381.8) | 0.357083 B | post-reform annual; B local source |

G1 notes: * through November 10; ** November starting November 11; December 1944 missing. Bracketed 1941 value is Bank of Greece Jan–Nov; parenthetical series is on base 2009=100. The parenthetical figures are not a proof of a continuous price level across November 1944: the reform and base-period discontinuity remain. Source published 1942/43 annual means are accepted as candidate observations, not generated here by selective averaging.

### 4.3 Pre-reform overlap test and proposed conditional additions

Anchor to app 1940, `S_t=2.402*GR7_t/111.2`, only on old-unit segment. Proposed 1941 discrepancy is sensitive to inclusion of December:

| Period | Native | Derived app scale | Growth % | App growth % | Difference pp |
|---|---:|---:|---:|---:|---:|
| 1940 | 111.2 | 2.402000 | — | — | — |
| 1941 Jan–Nov | 201.9 | 4.361185 | 81.5647 | 81.5154 | +0.0493 |
| 1941 full year | 309.3 | 6.681103 | 178.1475 | 81.5154 | +96.6321 |
| 1942 (vs full 1941) | 6787.6 | 146.617043 | 2094.5037 | — | — |
| 1943 | 28613.4 | 618.070025 | 321.5540 | — | — |

If the existing partial 1941 is retained, growth from it to 1942 would instead be 3261.86%, a mixed-period comparison; do not call it clean annual inflation. Full 1941 candidate is +53.24% above app 1941 level. Two overlaps confirm the scale for the same Jan–Nov statistic (not independent, because same source). Recommend review of 1941 before installing 1942–43, with monthly pin encouraged. Conditional `YEARBOOK_CPI` or separate SEEMHN source segment, 1942/43 as D, preserve old-unit index, exact 1940 anchor; optional replacement of 1941 only after checking D&C December value and policy for annual periods. Proposed note: “Athens weighted cost of living, reconstructed wartime observations; annual averages during hyperinflation conceal extreme within-year changes; 1941 source coverage differs.”

Within old-unit segment only, 100 old drachmas at 1940 prices corresponds to 6,103.96 in 1942 and 25,731.47 in 1943 using the G1 index. App currently has no actual observations for those years; no new app output is guaranteed. Within 1940–41 app result is 181.52, while full-year G1 gives 278.15. Do not silently replace partial with full without labeling.

### 4.4 Post-reform overlap test

Choose 1947 for validation as stable B and independently compute `S_t=0.357083*GR7_t/17462.7`. No across-reform scaling. 1944 post-reform partial month is included only to diagnose app value.

| Period | Native | Derived app scale | App now | Source growth % | App growth % | Difference pp |
|---|---:|---:|---:|---:|---:|---:|
| Nov 1944 partial | 394.6 | 0.00806891 | 0.00843786 | — | — | — |
| 1945 | 1895.7 | 0.03876389 | 0.0405776 | — | — | — |
| 1946 | 14522.5 | 0.29696083 | 0.300274 | 666.0759 | 639.9994 | +26.0764 |
| 1947 | 17462.7 | 0.35708300 | 0.357083 | 20.2458 | 18.9191 | +1.3268 |

Derived values vs app: 1945 −4.47%, 1946 −1.10%, 1947 zero by construction. Ratios `app/native`: Nov 1944 0.0000213833; 1945 0.0000214051; 1946 0.0000206765; 1947 0.0000204483. Near equality of first two is a strong *diagnostic* that app 1944 may reflect late-November rather than annual price level; source mapping must be checked in repo. Relative rise from Nov 1944 to annual 1945 is 380.41% versus app 380.90%, not annual YoY because the first observation is partial. 100 new drachmas in 1945 requires 921.17 in 1947 under G1 versus 880.00 on app scale (+4.68% relative). 100 at post-reform November 1944 corresponds to 480.41 at 1945 annual G1 prices, not an annual conversion. Post-reform source adds zero new annual years within commission. Keep existing values pending investigation of upstream Clio/BIS chains; G1 merits validation and possible later replacement, not proof of a cross-reform join.

### 4.5 Reform seam: why undefined

The nominal legal exchange of 100 old drachmas gives 2e-9 new drachmas; it is not a purchasing-power conversion. Comparing G1's Nov 10 point to the late-Nov average solely as a unit sanity check: dividing 188500000000000 by 5e10 yields 3770 on the old-base numeric index expressed in new-money convention. 394.6/3770=0.1046684. **Only under unverified equal historical numeric base and basket** would 100 old drachmas' purchasing equivalent be `100/R * 394.6/3770 = 2.09337e-10` new drachmas (or `100*394.6/188500000000000` directly, not both conversions). This is not a valid app result: the points have different reference periods, one is a dated observation and the other a partial-month mean, and market/basket comparability is not established. It could reflect real price falls after reform as well as definitions. Do not infer a missing bridge from the legal ratio or from the 1944 app level. Across 1943→1944 or 1940→1947 the existing Greek domestic price result is undefined under the explicit break, and remains undefined after proposed additions.

**Decision GR:** retain `breaks:[1944]` (conceptual; check actual existing array and do not overwrite other breaks). The conditional 1940 anchor only extends within the old segment; the 1947 anchor only validates within the new segment. Proposed note: “November 1944 currency reform and reference-period change; occupation and post-reform Athens index levels cannot yet be linked; late-1944 observation is not a calendar-year mean.” Review whether the shipped 1944 B should be demoted to D or replaced with a dated monthly point after provenance confirmation. No change to lineage ratio based on this report alone.

## 5. Yearbook findings and source conflicts

- L: the requested original table not read. Mirror's price-section link returns inaccessible; same with non-www URL. Northwestern collection is linked by UNSD's past-issues page https://unstats.un.org/unsd/publications/statistical-yearbook/past-issues/ ; additional catalogue: https://access.heinonline.com/HOL/homeHolTitles?c=United-Nations-Law-Collection&t=Statistical+Year-Book+of+the+League+of+Nations (volume 17). Do not assert the user's reported coverage as verified. No League-native cells entered.
- U1: table 138, base 1937=100, ILO origin. Belgium p. 367 footnote 17 identifies retail prices. Greece p. 368 footnote 5 identifies 44 cities in 1931–36, Athens in 1937–48. These differ from the earlier GSSG seven-city index described by G1. Text extraction for multi-column rows has inconsistent column counts (some omit blank cells); country/column mapping cannot safely be transcribed without the images. Greek postwar large values in the extracted rows appear near G1, but no numeric UN data assigned to a country as verified. U1 images requested for PDF indices 367/368 failed. Original table note must be visually checked including any horizontal rules and footnotes, not just heading base. U2 confirms in its introduction that horizontal rules can indicate splicing of series from different bases; Table 147 spans 1930–49 and begins p. 400. Images failed; OCR accessible excerpt did not expose target table. No U2 annual cells claimed. No separate 1949 edition: second issue is 1949–50.
- B4 and C1 document weighting/coverage changes, and C1 explicitly interpolates the missing wartime interval; this supports rejecting a synthetic annual path, not declaring the war data nonexistent in all archives.
- G1 sources are not fully independent of the app's early series. U1's ILO compilation and G2's provisional subsistence index require original definitions before they can be independent annual cross-checks. Neither nominal gold prices nor FX are a CPI replacement.

## 6. Ranked acquisition requests / blockers

1. **Both economies: obtain original yearbook page images.** Download (manual step): L price section https://www.istmat.org/files/uploads/49924/11_strany_mira_-_ceny.pdf to `.cache/sources/R018/league-1942-44-prices.pdf` (or Northwestern/Hein/library volume 17, Table 95 pp. 196–199). U1 https://unstats.un.org/UNSDWebsite/Publications/StatisticalYearbook/SYB1.pdf to `un-syb-1948.pdf`, pp. 364, 367–368; U2 https://digitallibrary.un.org/record/3845698/files/ST-STAT-058-57-2-E-F.pdf to `un-syb-1949-50.pdf`, Table 147 pp. 400–405. Record the actual PDF folios, row/column positions, footnotes, breaks and any legal reuse notice. U1/U2 access to full price pages via image is the explicit unmet requirement.
2. **Greek source and annual correction:** download G1 chapter https://www.bankofgreece.gr/RelatedDocuments/III.%20GREECE.pdf and Greek statistical database (publisher landing page in G1, under Greece), to `.cache/sources/R018/`. Verify GR7_A p. 70 and GR5.1_A; compare GR7 monthly file to published annual means, verify parenthetical units and exact base relationship. Obtain Delivanis, D. and Cleveland, W. C. (1949), *Greek Monetary Developments 1939–1948*, and Delivanis (1946), references in G1. Request original basket weights, observations on either side of Nov 10, treatment of black-market and rationed prices, and December 1944 evidence. Exact 1946/47 postwar BoG bulletins and Governor's 1947 annual report (1941, 1944, 1945, 1946) are named in G1; ask Bank of Greece Historical Archives https://www.bankofgreece.gr/en/the-bank/culture/historical-archives/archives . Seek original Law 18 gazette with issue date. ELSTAT digital collection https://www.openarchives.gr/aggregator-openarchives/portal/collections/elstat?language=el located, no relevant original price pages recovered; request national statistical bulletins/yearbook for 1945–50.
3. **Belgian 1945–46:** request NBB annual reports and contemporary statistical bulletins, archive https://www.nbb.be/nl/artikels/jaarverslag-2001-0 (catalogue located; direct open failed), and NBB historical study vol. 4 https://www.nbb.be/doc/ts/publications/historical/study_1940_1971/2005-3e%20Deel-Volume4.pdf (open failed). Ask Statbel for the 1939–47 official index worksheets, 1945–46 unpublished estimates, price controls and rationing methodology, including locality weights and whether rebasing spans a break. Obtain Leuven's original 1945–48 tables and methodology rather than pension annex alone; check publication rights. Download B3 and B2 (URLs above) for visual verification. Request B6 original page, and comparable rationed/open-market food observations at common dates, not a blanket inflation multiplier.
4. **Repository checks and rights:** retrieve `history.json` and source tables at named commit, identify Greek 1944 as annual vs late November, verify unit-conversion order in `inflation.ts` and lineage, audit B3/G1 cross-check independence. Verify UN/ILO historical rights explicitly; use Statbel open dataset and SEEMHN licence for any cleared additions. Secure exact primary sources for Belgian blocked cash treatment and Greek reform law before adding legal claims to the app.

Searches without a usable original: Northwestern/UNSD League catalogue and Russian mirror; Oxford, Princeton, Chicago and Hein catalogue results; UN yearbook 1948/1949–50 indexed PDF searches and screenshot calls; NBB historical study and annual archive; Greek ELSTAT/OpenArchives and BoG bulletin/annual-report queries. These searches do not exhaust the archives. No acquisition was requested from any archive or librarian on the user's behalf.

## 7. Handoff and acceptance status

- S1 partial: original cells and URLs provided for national compilation and official series, but no PDF image verification; several exact printed folios, basket definitions and rights remain unknown. S2 partial: baseline supplied by commissioner, numerical comparison done; no repository commit verified. S3 proposed tiers by evidence/period. S4 blockers and acquisition routes recorded. S5 this portable report includes handoff; no repository write or status change. Keep R-018 open or blocked pending manual acquisition; broader five economies untouched.
- No change to production data now. Once G1 is image checked and the 1941 coverage decision made, consider 1942/43 as separate Tier D Athens entries on old segment, exact proposed normalized values 146.61704317 and 618.07002518 (rounded only at pipeline convention), citation original cells `6787.6` and `28613.4`, G1 GR7_A. Existing values null. Require source notes and no interpolation across 1944. Keep Belgian CPI untouched; optionally make B1 benchmark available under an explicitly limited retail comparison, without automatic interpolation. Do not implement the hypothetical Greek seam.
- Suggested validation tests (not run): B1 ratio 1948/1947 about 1.147387, existing app 1.147494; GR7 old 1943/1942 about 4.21554; GR7 new 1947/1946 about 1.202458. Test that Greek cross-break purchasing power returns unavailable and that Belgian prewar detached benchmark does not activate gap interpolation. Test that a synthetic constant-unit index across a legal redenomination uses R exactly once; an already unit-switched price ratio uses no additional factor. No FX, gold or US price fallback should be presented as the missing domestic CPI result.
