# R-017: Prices in Thailand before 1943 and Colombia, 1931–37

Research report for ChronoFX | 2026-12-08 | ChatGPT (GPT-6.2)  
Status recommendation: **open; partial evidence, not ready for production integration**.  
Repository: https://github.com/budjmt/chrono-fx  
Task: `docs/research/BACKLOG.md`, R-017; methodology: `docs/research/PROTOCOL.md`, `docs/spec.md` §§4.2, 6.1, 6.3 and D11. Suggested destination: `docs/research/investigations/R-017-prices-thailand-colombia/REPORT.md`.

Conventions: A Official; B Secondary; C Uncertain; D Rough; E Order of magnitude. **Derived** means arithmetic, not a published observation. **Image-checked** means the scanned page was inspected visually. **Text-only** means the PDF's searchable extraction was read, but its page image could not be inspected successfully; these figures are provisional transcriptions and must not be integrated on this report alone. **Baseline** means supplied by the task, not independently transcribed here. Years are Gregorian unless specified. All price levels are dimensionless index points; ratios are not exchange rates. Retrieval date for web material: 2026-12-08. No source PDF is bundled and no repository or production changes were made.

## 1. Headline findings

1. **Thailand's 1940–41 gap has documented Bangkok cost-of-living observations.** An image-checked 1950 IBRD report gives 113 and 131 against the financial year ending March 1939 = 100. A separate scholarly transcription of a wartime Thai government table gives 132.00, 176.99 and 291.56 for 1941–43 on 1938 = 100. The 1941 values nearly agree numerically but do not establish identical baskets or reference periods. These are substantive new candidates, not a validated linked annual series.
2. **Do not join the Thai wartime table to the supplied UN series yet.** Assuming the supplied UN values 11 and 13 correspond to 1942 and 1943, their implied growth is 18.18%, compared with 64.73% in the wartime table. Ordinary integer rounding cannot explain the difference. A published study explicitly identifies mixed whole-year and December observations in another historical Thai price table. The original Thai statistical tables and definitions are necessary.
3. **Earlier Thailand series located:** Jeffrey G. Williamson's annual cost-of-living reconstruction starts in 1820 and continues through 1941. However, 1820–64 uses Indonesian rice prices; the Thai-input part begins in 1865. It is a narrow proxy, not a continuously observed Thai official CPI. It sharply disagrees with the IBRD series in 1941. No earlier official annual general cost-of-living series is verified here.
4. **Colombia's doubtful +10% in 1932 is contradicted by several price measures.** Contemporary Banco de la República tables provisionally indicate a 16-town food-price decline of 18.57%, and Bogotá food prices a decline of 28.69%. A retrospective construction-materials index independently corroborates the direction, not the magnitude of household inflation. The Colombian contemporary PDF images failed to render, so the food numbers remain text-only candidates.
5. **A Colombian same-year comparison exists in 1937 and 1938**, between the old multi-town food index and the new Bogotá workers' cost-of-living index. Their 1937–38 movements are close, but their baskets and geographic coverage differ. A separate 1934 overlap between two publications of the food series reveals a discrepancy. Retain the declared break or explicitly prevent cross-break conversions until the original League and Colombian series are reconciled. Do not change the established endpoint series on present evidence.
6. **All 12 requested country-years have a disposition below.** None is recommended for immediate insertion as a new production CPI value. The source and licence gaps, image verification failures, and lack of a pinned app dataset prevent closure of R-017. This is an actionable partial research handoff, not an exhaustive audit.

## 2. Source and licence register

The app is non-commercial but publicly redistributes bundled data. Public online reading, a public-disclosure stamp, or the age of a publication does not by itself establish redistribution permission. In this table, “benchmark” means limited research comparison and citation, not bundling a dataset or reproducing scans. Unknown licences are not affirmative permission. A final legal/terms review is required for any new shipped source. Source IDs below identify exact editions, URLs and locators; a page suffix is a one-based PDF viewer page, not the printed pagination.

| Key | Bibliographic reference and locator | Access / licence / proposed use |
|---|---|---|
| T1 | International Bank for Reconstruction and Development (IBRD), A. Basch (1950, May 26). *Economic Report on Thailand*, E-89A, printed pp. 15–16, PDF pp. 25–26. https://documents1.worldbank.org/curated/en/902711468119358584/pdf/669970SR0Box260c0report0on0Thailand.pdf#page=25 | Image-checked data pages; public disclosure, specific redistribution licence unknown. Benchmark and potential transcription after clearance. |
| T2 | Batson, B. A. (1974). The fall of the Phibun government, 1944. *Journal of the Siam Society*, 62(2), p. 96, PDF p. 8, note 12. https://thesiamsociety.org/wp-content/uploads/1974/03/JSS_062_2e_Batson_FallOfPhibunGovernment1944.pdf#page=8 | Image-checked. Secondary reproduction of Thai government figures. Licence unknown; benchmark only for now. |
| T3 | Anamwathana, P., & Huff, G. (2022). Financing Japan's Greater East Asia Co-Prosperity Sphere in Thailand. *Financial History Review*, 29(1), 1–28, table 1 note and source list. https://doi.org/10.1017/S0968565021000202 | HTML narrative and table note read; table image not successfully retrieved. Exact licence for data reuse not established; benchmark for methodology. |
| T4 | Williamson, J. G. (1998). *Real Wages and Relative Factor Prices in the Third World 1820–1940: Asia*. Harvard Institute of Economic Research Discussion Paper 1844, appendix, pp. 58, 61 (PDF pp. 58, 61). Catalogue: https://seadelt.net/Working_papers/?ID=116 ; appendix: https://seadelt.net/Asset/Source/Paper_ID-117_No-01.pdf#page=61 ; author mirror https://scholar.harvard.edu/files/jwilliamson/files/1844appendix.pdf | Appendix methodology and table image-checked. No explicit reusable-data licence verified. Benchmark only. |
| T5 | Thailand National Statistical Office (2004). *Statistical Yearbook Thailand 2004*, Price Statistics, printed p. 607 (HTML page 441). https://www.nso.go.th/public/e-book/Statistical-Yearbook/SYB-2547/files/assets/basic-html/page441.html | Publisher HTML read. Licence unknown; methodological evidence only. |
| T6 | *Memorandum, 28 March 1952 (2495)*, in the Prince Wiwat memorial collection (วิวัฒนไชยานุสรณ์), online text, price table. https://vajirayana.org/วิวัฒนไชยานุสรณ์/เสถียรภาพแห่งค่าของเงินบาท/memorandum-28-march-1952-2495 | Archival transcription read, original image and specific rights unverified. Benchmark for timing only. |
| T7 | United Nations Statistical Office. *Statistical Yearbook 1958*, table 159, cost-of-living index, Bangkok. Archive https://unstats.un.org/unsd/publications/statistical-yearbook/past-issues/ | Baseline only; original page not retrieved and verified in this pass; licence unknown. No new distribution recommendation. |
| T8 | Thai monetary memorandum, เรื่อง การสถาปนาระบบเงินตราใหม่ภายหลังสงคราม, table 4, in วิวัฒนไชยานุสรณ์. https://vajirayana.org/วิวัฒนไชยานุสรณ์/ระบบเงินตรา/เรื่อง-การสถาปนาระบบเงินตราใหม่ภายหลังสงคราม | Online transcription read; original and licence unknown. Wholesale prices only, benchmark, not CPI. |
| C1 | Banco de la República (1933, November). *Revista del Banco de la República*, no. 73, statistical section, printed p. 417, PDF p. 18. https://publicaciones.banrepcultural.org/index.php/banrep/article/download/19824/20251/39811#page=18 | Text-only; catalogue detail URL failed on reopening. Licence unknown; benchmark, no shipping yet. |
| C2 | Banco de la República (1935, December). Series estadísticas de la economía colombiana, diciembre 1935. *Revista del Banco de la República*, 8(98), 427–447, printed p. 440, PDF p. 14. Record https://publicaciones.banrepcultural.org/index.php/banrep/article/view/19684 ; PDF https://publicaciones.banrepcultural.org/index.php/banrep/article/download/19684/20113/39559#page=14 | Catalogue and text layer read, image retrieval failed. Licence unknown; benchmark only until verified. |
| C3 | Banco de la República (1939). *Revista del Banco de la República*, statistical section, printed p. 307, PDF p. 10, repository article ID 19594 (issue month not confirmed; latest observations July 1939). https://publicaciones.banrepcultural.org/index.php/banrep/article/download/19594/20022/39381#page=10 | Text-only; includes tables compiled by the central bank and the Contraloría. Licence unknown; benchmark only. |
| C4 | Departamento Administrativo Nacional de Estadística (DANE). *Histórico IPC*, historical account, undated HTML. https://www.dane.gov.co/files/investigaciones/ipc/historicoIPC/index.html | Publisher narrative read. Licence not verified for historic underlying data; methodology only. |
| C5 | Banco de la República. *Series históricas: precios e inflación*, historical series and metadata landing page. https://banrep.gov.co/es/estadisticas-economicas/series-historicas/precios-inflacion ; viewer https://uba.banrep.gov.co/htmlcommons/SeriesHistoricas/precios-inflacion.html ; project https://banrep.gov.co/es/estadisticas-economicas/series-estadisticas-historicas-colombia | Landing pages read; actual dataset/record keys not retrieved. No data-use licence verified. |
| C6 | Grupo de Estudios del Crecimiento Económico (GRECO) (1999). *El desempeño macroeconómico colombiano: series estadísticas (1905–1997), segunda versión*. Borradores de Economía 121, annex 1c, PDF p. 62, record `Archivo Nuevo Creci33, Hoja Anexo 1c - 6/12/99`. https://www.banrep.gov.co/sites/default/files/publicaciones/pdfs/borra121.pdf#page=62 | Image-checked. Historical construction-materials price series; licence unknown; benchmark only. |
| C7 | Hernández Gamarra, A. *Cien años de inflación en Colombia: evolución y control*, table 4.14, printed p. 295, PDF p. 43. https://repositorio.banrep.gov.co/bitstreams/7daad3d1-732f-4dab-a904-ad04a874a2fe/download#page=43 | Image-checked table; cites GRECO (1999); not independent of C6. Edition/year not verified in this pass; licence unknown. Benchmark only. |
| C8 | Williamson, J. G. (1999, discussion paper 1853, Latin America), appendix, Colombia cost-of-living reconstruction, pp. 14, 16 (PDF pp. 14, 16), citing Pardo (1972), *Geografía económica y humana de Colombia*, Bogotá: Ediciones Tercer Mundo, pp. 190–221, cuadro 107. https://scholar.harvard.edu/files/jwilliamson/files/1853appendix.pdf#page=16 | Text-only; page image retrieval failed. Pardo original not read; full author-work title/edition needs bibliographic confirmation. Licence unknown, benchmark only. |
| B0 | User's R-017 brief; supplied ChronoFX `BACKLOG.md` R-017, `CONTEXT.md`, `PROTOCOL.md`, `spec.md`. | Project baseline; Clio Infra is identified as CC0 in spec §6.2; specific Clio export version, records and licence not independently reopened. Existing League and Bogotá values not retrieved from app JSON. |

## 3. Thailand pilot: 1938–42

### 3.1 Definitions and source observations

T1, printed p. 15, heads its table “Cost of Living (Annual Average)” and marks the 1938/39 base with the footnote “Financial year ending March 31.” Printed p. 16 identifies Bangkok. The 1938/39 anchor is a financial-year average (April 1938–March 1939, not a separate observation for each calendar year). No basket composition, weight scheme, income class, sample size, or precise transition from fiscal to calendar years was established from those pages. Later rows are labelled single years. Treat the 1940 and 1941 observations as reported annual averages, but verify their exact period boundaries before mapping them to the app's Gregorian annual values. The report is an official international assessment, not necessarily the original statistical producer.

T2, p. 96, states “1938 as the base year (=100)” and identifies a wartime government statistical presentation. Batson's source is Direk Chaiyanam, *Thai kap Songkhram Lok Khrang Thi 2* (ไทยกับสงครามโลกครั้งที่ 2), Bangkok, 1966, vol. 1, p. 303 (not accessed). It concerns Bangkok cost of living in the government's case concerning wartime economic conditions. The excerpt does not establish weights, covered household type, coverage of controlled versus market prices, or whether the year labels are full-year averages or end-of-year observations. Do not assume that the similar magnitudes in 1941 prove equivalence. T2's 1938 base is a reference, not a demonstrated set of separate calendar-month observations.

| Period as printed | T1 IBRD, base FY 1938/39=100, p.15 | T2 Batson, base 1938=100, p.96 | Evidence status / proposed tier if used |
|---|---:|---:|---|
| 1938/39 | 100 | — | Image-checked; B for published historical Bangkok reference, C if treated as a country proxy; not two annual points. |
| 1938 | — | 100 (base) | Image-checked reference; B for source reference, C at best as national proxy; annual timing unresolved. |
| 1940 | 113 | — | Image-checked; B city series, C national proxy. |
| 1941 | 131 | 132.00 | Both image-checked; B city series, C national proxy; definitions unresolved. |
| 1942 | — | 176.99 | Image-checked secondary transcription; C pending original/timing. |
| 1943 | — | 291.56 | Same; outside pilot, necessary join check. |
| 1944 | 470 | — | T1 image-checked annual; T2 separately gives monthly January 301.12, February 327.46, March 409.07; not annual overlap. |
| 1945 | 902 | — | T1 image-checked, B city series. |
| 1946 | 1070 | — | Same. |
| 1947 | 1250 | — | Same. |
| 1948 | 1250 | — | Same. |
| 1949 | 1200 | — | Same. |

The numeric cells in the table above are the short original table excerpts, with printed and PDF locators in T1/T2. No 1942 or 1943 figure occurs in T1's annual table. No independent origin for the two sources' underlying official numbers has been established.

### 3.2 Annual changes and overlap diagnostics (derived)

Use `growth(a,b) = 100 × (P_b/P_a − 1)`. Rebase a run `S` to run `L` at an overlap year `j` using `S_t × L_j/S_j`, only after the definitions and periods are demonstrated compatible. Calculations below diagnose rather than authorize linking.

| Comparison | Inputs | Derived change or factor | Meaning |
|---|---|---:|---|
| T1 FY 1938/39 → 1940 | 113/100 | +13.00% | Not a strict calendar-year YoY rate. |
| T1 1940 → 1941 | 131/113 | +15.93% | Reported annual averages. |
| T2 1938 reference → 1941 | 132/100 | +32.00% | Cumulative, not annual growth. |
| T2 1941 → 1942 | 176.99/132 | +34.08% | Timing caveat. |
| T2 1942 → 1943 | 291.56/176.99 | +64.73% | Timing caveat. |
| Exact labelled T1/T2 overlap: 1941 | 132/131 | +0.76% level difference | Same labelled year, but not established same reference interval or basket. |
| Hypothetical 1941 rebase to T1 | 131/132 | 0.992424 | Would produce 1942 ≈175.65 and 1943 ≈289.35 in T1 units; not recommended as data. |

**UN comparison (baseline only):** Interpret the brief's 6, 11, 13 as the 1938/39 reference, 1942 and 1943 respectively, pending checking the original column headings and notes. The exact labelled same-year intersections with T2 would be 1942 and 1943, not an assumed overlap between fiscal 1938/39 and calendar 1938. On this interpretation, UN 1942→43 is `13/11−1 = 18.18%`, 46.55 percentage points below T2. T2's 1942–43 multiplier is 39.39% greater than the UN multiplier. The implied T2-to-UN scales are `11/176.99 ≈ 0.06215` in 1942 and `13/291.56 ≈ 0.04459` in 1943. They are not a constant.

If UN values were rounded to nearest whole point, the possible 1943/42 ratio is approximately `12.5/11.5` to `13.5/10.5`, or +8.70% to +28.57%; T2's +64.73% falls outside. This is conditional on the baseline mapping and conventional rounding. The UN 1942/FY-reference ratio is `11/6 = 1.8333`; T2's 1942/1938 ratio is 1.7699. Even their relatively close cumulative changes cannot establish a compatible base period or series.

**Period-definition warning:** T3, table 1 note, explicitly distinguishes “whole year” for 1938, 1941, 1942 and “December of each year” for 1943–57. This proves mixed observation periods exist in the historical literature; it does **not** prove T2 or T7 uses the same table. T3 also discusses wartime price measurement problems, including the role of rice and unofficial-market transactions. The article cites the Bank of Thailand's Economic and Financial Reports (see unresolved sources). T6 confirms another convention: its table reads “End of year” and “April 1938-March 1939 = 100”; the 1949 cell is 1190, versus T1 annual 1200 (−0.83% relative to annual). Equal base labels therefore do not guarantee interchangeable time aggregation.

### 3.3 One disposition per Thailand target year

App baseline: all five years currently lack an accepted pre-1943 price index. The exact current data file and commit were not inspected.

| Year | Current | Best evidence in original units | Locality, basket, households / period | Disposition |
|---|---|---|---|---|
| 1938 | Missing | T2 100 reference; T1 FY 1938/39 100; T4 80.5 | Bangkok COL, weights/households unknown; T4 narrow reconstructed proxy, see §4 | **Keep missing.** Preserve fiscal anchor and calendar reference separately; no standalone annual general index verified. |
| 1939 | Missing | T1 FY 1938/39 100; T4 76.9 | Same; FY ends March, not calendar 1939 | **Keep missing.** Do not copy FY point into both years. |
| 1940 | Missing | T1 113 | Bangkok COL annual average; exact interval and household/basket unknown | **Candidate, hold.** B city/C national if definitions, rights and join verified. |
| 1941 | Missing | T1 131; T2 132.00 | Bangkok COL; overlap label but differing reference bases, timing unresolved | **Candidate, hold.** Prefer T1 for explicitly annual average; retain T2 as cross-check. |
| 1942 | Missing | T2 176.99; UN baseline 11 | Bangkok COL; T2 period and household/basket unresolved | **Candidate, hold.** C at best until original table and 1943 discrepancy resolved. |

Proposed shipped additions now: zero. Candidate single-year level observations for eventual joining: 1940, 1941, 1942. No verified independent same-year join with the actual 1943-start app run. Do not extend the app with artificial 1938 and 1939 values or interpolate through a methodological break.

## 4. Earlier Thai annual series: first year and applicability

T4 appendix p. 58 describes the Thailand cost-of-living reconstruction using rice for food and shirting for clothing, with expenditure weights approximating a worker basket using agricultural household information; the methodology draws on Feeny, D. (1982), *The Political Economy of Productivity: Thai Agricultural Development 1880–1975*, University of British Columbia Press. The underlying Feeny tables were not reopened. These are reconstructed prices and weights, not a contemporary survey of Bangkok household expenditure. The early segment substitutes Indonesian rice prices; the Thai-price portion starts in 1865. Treat this as a narrow historical series and do not call it a general national CPI. Exact original market locations and coverage of non-food goods need source tracing. Appendix p. 61 gives annual observations, including 1820 and 1865; first-year identification refers to the earliest series located in this search, not a claim that no older reconstruction exists.

| Year | T4 appendix p.61, index (1915=100), cell | Status |
|---|---:|---|
| 1820 | 54.9 | First annual reconstruction observation; Indonesian proxy, D at best, do not ship as Thai CPI. |
| 1865 | 94.3 | First Thai-input year identified from method; C/D narrow reconstruction, not national CPI. |
| 1938 | 80.5 | Benchmark. |
| 1939 | 76.9 | Benchmark. |
| 1940 | 99.3 | Benchmark. |
| 1941 | 164.1 | Final annual observation in the located table; benchmark. |

The appendix table images were checked. Coverage 1820–1941 (122 year labels inclusive), Thai-input section 1865–1941 (77 labels inclusive); these counts describe coverage, not individually verified observations. The underlying 1820–64 proxy is not Thai data. **Derived:** 1938→39 −4.47%; 1939→40 +29.13%; 1940→41 +65.26%. T1 for 1940→41 is +15.93%, a difference of 49.33 percentage points. T4 1938→41 = `164.1/80.5−1 = 103.85%`, versus T2's +32%. Exact year-label overlap T4/T1 = 1940 and 1941; T4/T2 = 1938 reference and 1941, plus T4/T7's ambiguous base reference. No defensible constant rebase. Retain T4 only as a research lead for earlier price reconstruction, with separate provenance and explicit scope.

T5, printed p. 607, records the history of the cost-of-living and retail price indices published from 1948, and their discontinuation in 1962 with introduction of the CPI. This concerns the office's publication history, not proof no earlier official price observations existed. Its wholesale-price history is not a consumer series. T8 table 4 has the Thai heading “ราคาขายส่ง” (wholesale prices), base Buddhist year 2481 (1938) = 100 and 1938–42 cells 100, 115.8, 170, 224.7, 249.2. These indicate a quite different wartime price path, not missing CPI observations. No new official general annual series earlier than the 1938/39 reference has been verified.

## 5. Colombia: 1931–37

### 5.1 What the sources measure

DANE C4 identifies “A partir de 1937” and the “Encuesta sobre gastos de la clase obrera en Santafé de Bogotá”; expansion to other cities followed, rather than a national all-household CPI existing throughout the interval. C5 likewise describes earlier price statistics from 1923 and the 1937 Contraloría lineage. Its exact historical download and metadata are still needed: a retrospective series may already include splices or proxy series rather than consistent annual household observations.

The contemporary C1/C2/C3 tables have separate types of observations:

- C1, printed p. 417: Bogotá food price index, base first semester 1923 = 100, annual average row “Promedio”. No household survey weights established. It is not the 1937 workers' all-items index.
- C2, printed p. 440: multi-town food index, base 1923 = 100, summary row “Total”. The 15 food products include grains, coffee, animal products, panela/sugar, plantain, potato and cassava. No household expenditure weights or detailed temporal coverage of each annual observation established. The 1935 entry is a partial-year figure, not an annual average.
- C3, printed p. 307: older multi-town food index; 16 towns listed, including a separate Bogotá column. Footnote 4 describes “Cantidades iguales de granos, productos animales y otros artículos”. Equal quantities are not worker expenditure weights. The same page separately gives the Bogotá working-class cost-of-living index, base “Febrero de 1937=100”, with components food/drinks/tobacco, housing, fuel, clothing and miscellaneous. Compiler identified as the Contraloría General de la República's Centro de Estudios. The 1937 figure may be a partial first year starting in February; precise annual coverage and survey weights require original documentation. C3 is contemporaneous evidence for this distinction, but its page image remains unchecked.

### 5.2 Main table: reported index cells (provisional, text-only)

All cells in the C1–C3 columns are provisional original table-cell transcriptions. Dashes mean not located in that source, not zero. Source page and URL are specified in §2. No displayed decimal precision has been added to integer observations.

| Year | C2 multi-town food (1923=100), p.440 | C3 multi-town food (1923=100), p.307 | C1 Bogotá food (1st half 1923=100), p.417 | C3 Bogotá food, p.307 | C3 Bogotá workers COL (Feb 1937=100), p.307 |
|---|---:|---:|---:|---:|---:|
| 1930 (check) | 83 | — | 140 | — | — |
| 1931 | 70 | — | 122 | — | — |
| 1932 | 57 | — | 87 | — | — |
| 1933 | 58 | — | — | — | — |
| 1934 | 84 | 81 | — | 124 | — |
| 1935 | 84 (partial year) | 84 | — | 130 | — |
| 1936 | — | 90 | — | 141 | — |
| 1937 | — | 91 | — | 136 | 100.6 |
| 1938 (check) | — | 102 | — | 146 | 113.3 |

The C3 1937 workers' component cells are food/drinks/tobacco 98.7, housing 108.0, fuel 101.3, clothing 100.0, miscellaneous 99.9. They demonstrate why a food-only measure cannot be silently substituted for a full household basket. Tier recommendation after image/definition/rights clearance: B for historical multi-town food statistics **as food statistics**, C at best if used as a household-price proxy; B (or official A for precisely its surveyed population) for the Contraloría worker index, C when generalized beyond the covered population. No production tier assigned to provisional cells.

### 5.3 Derived changes, overlap and candidate splice

| Run | Period | Calculation | Change |
|---|---|---|---:|
| C2 national/multi-town food | 1930→31 | 70/83−1 | −15.66% |
| C2 | 1931→32 | 57/70−1 | −18.57% |
| C2 | 1932→33 | 58/57−1 | +1.75% |
| C2 | 1933→34 | 84/58−1 | +44.83% |
| C3 later food run | 1934→35 | 84/81−1 | +3.70% |
| C3 | 1935→36 | 90/84−1 | +7.14% |
| C3 | 1936→37 | 91/90−1 | +1.11% |
| C3 | 1937→38 | 102/91−1 | +12.09% |
| C1 Bogotá food | 1931→32 | 87/122−1 | −28.69% |
| C3 Bogotá food | 1936→37 | 136/141−1 | −3.55% |
| C3 Bogotá food | 1937→38 | 146/136−1 | +7.35% |
| C3 Bogotá workers COL | 1937→38 | 113.3/100.6−1 | +12.62% |

**Overlap 1 (older food publications):** exact common full-year label **1934**, C2 84, C3 81. C3 is 3.57% below C2 at nominally the same base. Possible revision, differing averages/weights or transcription error; cannot settle without images and footnotes. The 1935 values both read 84 but C2 is partial-year and C3 annual, so 1935 is not an exact-period overlap. Do not silently concatenate these runs or average their levels. If the original editions prove the same index and a change of scale/revision permits linking, the purely illustrative 1934 factor is `84/81 = 1.037037` to put C3 into C2 units. This would yield the cumulative 1931→37 food multiplier `(84/70) × (91/81) = 1.348148` (+34.81%). This is a conditional calculation, not a proposed household CPI.

**Overlap 2 (old food versus new workers' COL):** common published year labels **1937 and 1938** (1937's observation window needs verification). In 1937 the cross-index scaling factor would be `100.6/91 = 1.105495`; in 1938 it is `113.3/102 = 1.110784`. The latter is 0.48% larger. Growth differs by 0.54 percentage points. For the Bogotá-only food series, 1937→38 growth differs from the worker COL by 5.27 percentage points. Numerical consistency of the multi-town food and city worker indices over one transition does not equate their geographic populations, baskets or weights; it could be coincidental. C3's 1937 worker anchor is 100.6 on February 1937=100, not 100 just because it is the first year.

**Overlap 3 (existing app/League to the food run):** the task says League 16-town series ends in **1931**. The proposed C2 food series has a 1931 cell 70. The exact same-year comparison must be `League_1931 / 70`, using the verified printed League series definition and its original base. Its numerator and the League basket were not obtained in this pass; consequently the scale factor is unknown. If League and C2 are actually the same central-bank index, they would be publications of the same underlying data, not independent measurements. No verified exact same-year link to the actual app-normalized 1937 Bogotá value has been calculated either.

### 5.4 Additional checks, and dependence of sources

C6 annex 1c, PDF p. 62, sheet record cited above, shows a column `PMAT` for construction materials and `CV` for cost of living. PMAT has 1923=100. Image-checked cells: 1931 97, 1932 78, 1933 77, 1934 90, 1935 88, 1936 97, 1937 109, 1938 110. The 1932 decline is `78/97−1 = −19.59%`. This is a different commodity basket with no consumer household population; use as corroboration of the deflationary direction only. The 1937 and 1938 CV cells are 100 and 113.3, not identical to C3's original 1937 base-period convention; verify the metadata rather than rebase by assumption.

C7 table 4.14, printed p. 295, has the 1928=100 price values 59.87 (1931), 48.14 (1932), 47.51 (1933), 55.54 (1934), 54.32 (1935). They are arithmetically the C6 PMAT sequence divided by approximately 162 and multiplied by 100 (e.g. `78/162×100 = 48.15`, small rounding difference). C7 cites GRECO. Do not count it as independent CPI evidence or mistake its pre-1937 index for a consumer basket. Its direction agrees with C2, but no household-price magnitude follows from that agreement.

C8 appendix p. 16 (text-only) reproduces a Bogotá historical price reconstruction based on Pardo's cuadro 107. Base 1913=100, food and fuel, with historical worker-household budget weights described in appendix p. 14; underlying local price coverage and weights not independently validated. Provisional cells: 1930 98.1, 1931 79.2, 1932 58.5, 1933 72.6, 1934 105.7, 1935 114.2, 1936 115.1, 1937 111.3, 1938 114.2. Derived 1932 decline `58.5/79.2−1 = −26.14%`. This is another candidate comparison, but it is not safe to assert independence from the contemporary Colombian food tables until Pardo's sources are traced. It is not a replacement for the workers' all-items CPI.

In short: the contemporary food measures share potential source inputs; GRECO construction materials are a different measure; C7 is a re-expression of GRECO, not an independent check. Evidence supports suspicion of the current 1932 movement but does not justify an exact national household deflator or a seamless national-to-city join.

### 5.5 One disposition per Colombia target year

| Year | App now (supplied baseline, not pinned JSON) | Provisional evidence and scope | Disposition |
|---|---|---|---|
| 1931 | League 16-town endpoint; exact value/tier unknown | C2 food 70, C1 Bogotá food 122; no original League comparison yet | **Retain existing endpoint.** Candidate same-year overlap, verify League base and basket. |
| 1932 | Clio bridge C; ~+10% from 1931 | C2 food 57 (−18.57%); Bogotá C1 87 (−28.69%); C6 materials −19.59% | **Reject unqualified bridge.** Hold replacement; preserve or enforce break and make crossing unavailable pending verification. |
| 1933 | Clio bridge C | C2 food 58 (+1.75%), C8 Bogotá proxy 72.6 | **Hold replacement;** food-only evidence, maintain break. |
| 1934 | Clio bridge C | C2 food 84 vs C3 81; later Bogotá food 124 | **Hold replacement;** resolve conflicting same-year food values before splicing. |
| 1935 | Clio bridge C | C3 food 84 annual; C2 84 partial; Bogotá food 130 | **Hold replacement;** later food run candidate, not annual CPI join. |
| 1936 | Clio bridge C | C3 food 90 (+7.14%); Bogotá food 141 | **Hold replacement;** no household all-items observation. |
| 1937 | Bogotá start according to brief; possible Clio boundary overlap | C3 food 91, Bogotá food 136, worker COL 100.6 | **Retain Bogotá endpoint.** Verify original first-year coverage, underlying app value and declared break; no automatic join. |

Affected observations: five interior years 1932–36 are suspect bridge observations, plus the 1937 boundary must be inspected if the app also stores a Clio entry there. No recommendation to overwrite 1931 or 1937. If current implementation deliberately retains an isolated C-tier segment, it may remain available within its verified domain, but must not masquerade as a validated link; assess whether any within-segment Clio values are independently justified. Do not use null gaps alone if the engine can interpolate across them.

## 6. Comparison with the app and representative conversions

The app-side `history.json`, its exact commit and corresponding source segments/breaks were not retrieved, so this is a baseline comparison, not a measured regression report. `spec.md` §4.2 defines source-economy inflation for inflate-then-convert (ITC), target-economy inflation for convert-then-inflate (CTI), US-price fallback, no CPI step for same-period conversions, and log-linear interpolation for short gaps. §6.1 includes `AnnualSeries.breaks`, changes of base which no ratio may span. The app team must verify the precise break convention in code. No fabricated normalized app index or claimed live results are supplied here.

| Check | Existing baseline | Derived candidate/benchmark | Implication |
|---|---|---|---|
| 100 THB 1940 → 1941 THB | No Thai pre-1943 CPI | `100×131/113 = 115.93` THB in T1 Bangkok prices | Newly measurable on a local basis if T1 accepted; no valid current percentage difference (missing). |
| 100 THB 1941 → 1942 THB | Missing | `100×176.99/132 = 134.08` THB in T2 prices | Conditional on same year timing and basket. Not a live app result. |
| 100 THB 1942 → 1943 THB | Missing starting index | T2 `164.73`; UN baseline `118.18` | T2 result 39.39% greater, potential material join error. |
| 100 COP 1931 → 1932 COP | Approx. 110 COP (inferred from brief, not app run) | C2 food `100×57/70 = 81.43` COP | −28.57 percentage-point difference in inflation; candidate amount ~25.97% below baseline. Not equivalent to a complete CPI. |
| 100 COP 1932 → 1931 COP | Approx. 90.91 COP | C2 food `100×70/57 = 122.81` COP | ~35.09% greater than baseline, reverse of the same multiplier comparison. |
| 100 COP 1937 → 1938 COP | Unknown app normalized values | C3 workers `100×113.3/100.6 = 112.62` COP; C3 food 112.09 | Candidate benchmark for preserving the new official worker series. |

All computations are arithmetic from the cited cells; currency amounts are illustrative, not contemporaneous nominal transactions. For cross-currency ITC conversions that use precisely the affected domestic ratio, the same proportional change would carry through if target-year FX and all other steps were fixed. CTI using the other economy's CPI would not change solely because this source country's CPI changes; CTI using Thailand or Colombia as the target economy can change. Same-year FX must be identical before and after a CPI-only correction. The default method might switch when one path becomes unavailable or more reliable, so the final user-visible amount cannot be inferred simply by multiplying the old output. A US-price fallback is not domestic purchasing power and cannot repair a break for one currency across time.

The representative Colombian 1932 calculation contrasts two different baskets and a rounded baseline. It quantifies sensitivity, not a verified error magnitude for the household CPI. For the Thai values, no valid percent difference from a missing value exists.

## 7. Research decision and proposed integration constraints

**Thailand:** preserve current pre-1943 gap for production. Prioritize the Bank of Thailand original reports and annual statistical yearbooks, and compare the actual 1943–49 app source series with T1 (possible overlap years 1944–49) and T2 (1943). The first candidate segment is T1 1940–41, then 1942 only if an annual-compatible source and join is established. A two-point segment without a validated link to 1943 should remain a separate benchmark rather than supply apparently linked modern purchasing-power values. Do not use T4's Indonesian proxy or wholesale prices as CPI.

**Colombia:** recommend the conservative break rather than a new numerical bridge until image and source-definition checks are complete. If the current app already declares a break, keep it; if not, propose enforcing a break between the verified League and Bogotá regimes with the exact code-side semantics checked. Reject interpolating across it. The provisional C2/C3 food sequence could become a C-tier proxy only after (a) source images are read, (b) a 1931 League overlap is established, (c) 1934 revision is settled, (d) the 1937 worker-index overlap is established and (e) an explicit scope/permission decision is recorded. A choice to use food as an approximation would be a project decision, not proof the basket equals household CPI.

Suggested notes, only if later integrated:

- Thailand: `Historical Bangkok cost-of-living index; limited urban coverage; original base and reference periods documented. No link across incompatible annual and December observations.`
- Colombia: `Early series measures multi-town food prices, later series Bogotá workers' cost of living; baskets and populations differ. No purchasing-power ratio across the unverified break.`

Potential integration locations (per supplied project context, not verified against a live checkout): `scripts/data/sources/` (yearbook/primary transcriptions, `YEARBOOK_CPI` if applicable), `scripts/data/curation.ts` (existing CPI treatment/joins), `static/data/core/history.json` (generated series and segments), `src/lib/data/source-context.ts` (scope and caveats). Do not directly edit generated values from this report. No exact production patch is warranted yet. Use `null` for genuinely missing observations and a separately enforced break when the source change cannot be linked. Do not downgrade to E: this is an unresolved modern CPI question, not a deep-history order-of-magnitude measure.

### App-side verification checklist (measurements not performed)

1. Pin repository commit and extract both economy IDs, `start`, each target value, segment source/tier/note, `breaks`, and all anchor values through at least 1949 (Thailand) and 1939 (Colombia). Record whether the baseline already changed. Locate exact existing `CPI_JOINS` or equivalent and source version.
2. Reopen T7 table 159 image and record actual year headers, footnote, annual/end-period convention, household/basket and rounding. Compare all same-year Thai overlaps on common periods, including 1943 and 1944–49. Get T1/T2 original statistical sources and terms. Compute overlap ratios per year and residuals, not merely one matching level.
3. Reopen C1–C3 images, verify every quoted cell and row/column heading, 1935 partial coverage, 1934 revision and 1937/38 windows. Reopen original League table and monthly bulletin; compare exact 1931 levels after rebasing, and check every annual overlap available. Inspect Banrep data download and Clio export records with explicit definitions and licences.
4. Run representative same-currency conversions and reverses for each target year to endpoints, ITC and CTI cross-currency cases with fixed FX, and both auto methods. Record old/new numerical results, chosen method, missing-result behavior, tier, and notes. Assert a declared break cannot be crossed by interpolation or fallback disguised as local CPI. Test valid post-break and pre-break conversions separately.
5. Check same-year FX (no changes expected), Thai conversions entirely from 1943 onward and Colombian conversions entirely from 1937 onward (ratios should remain unchanged if endpoint series and scale are preserved). Run existing golden tests, add source-specific benchmarks only when verified, `pnpm data:validate`, `pnpm data:citations`, and summary/coverage rebuild if integrated. Inspect every changed conversion's data provenance and tier. Exact counts of affected conversions, slider years, and golden-test changes require the app-side run.

## 8. Unresolved items and access paths

These are distinct from the findings. A catalog record or a citation in another paper is a lead, not a data observation. A manual download here is a proposed user/reviewer action, not a claim that access requires payment.

| Lead / publisher | What was tried or found | What would settle it |
|---|---|---|
| Bank of Thailand, *Economic and Financial Report*, 1943 p.6, 1944 p.15, 1946 p.24; 1947 p.8, 1948 p.7, 1949 p.9, 1950 p.7, as referenced by T3 | Read T3's citations/table note; searched BOT annual-report archive https://www.bot.or.th/en/research-and-publications/reports/annual-report.html ; no 1940s original report retrieved. | Obtain scans of cited pages and statistical appendices through BOT library/archive; inspect original table title, annual/monthly definitions, 1938 base, household/basket and market coverage. **Download (manual step):** archive URL above or request historical report scans; suggested filenames `.cache/sources/bot-economic-financial-report-YYYY.pdf`. |
| Thailand Central Service of Statistics, *Statistical Year Book Thailand 1939–40 to 1944* | SEADELT catalogue https://seadelt.net/Documents/?ID=359 ; legacy viewer http://service.nso.go.th/nso/nsopublish/pubs/e-book/SYB-2482-2487/index.html#202 ; inferred replacement viewer https://www.nso.go.th/public/e-book/Statistical-Yearbook/SYB-2482-2487/files/assets/basic-html/toc.html failed; print catalogue https://ci.nii.ac.jp/ncid/BA82465225.amp?l=en ; verify edition/date (catalogues differ). | **Download (manual step):** NSO archive https://www.nso.go.th/nsoweb/nso/ebook?set_lang=en or library print copy; `.cache/sources/thailand-yearbook-1939-1944.pdf`. Inspect prices/cost-of-living section and fiscal-year convention. |
| Thai prewar yearbooks, *Statistical Year Book Thailand 1937–38 & 1938–39* and earlier | SEADELT index https://seadelt.net/Thailand/Documents/ and catalogue https://seadelt.net/Documents/?pn=6 ; earlier annual general COL table not inspected. | Obtain price chapter of each relevant edition; search ราคาขายปลีก (retail prices), ค่าครองชีพ (cost of living), and ดัชนีราคา (price index), identify first annual general index, not just commodity prices. |
| Direk Chaiyanam (1966), ไทยกับสงครามโลกครั้งที่ 2, vol.1 p.303 | T2 footnote 12 found; original not retrieved. | Thai library scan of p.303 plus adjacent pages and any quoted 1944 government original; clarify whether the 1943 value is December, annual average or other. |
| IMF (1950), *The Currency, Banking, and Exchange System of Thailand*, table 3 | https://www.elibrary.imf.org/view/journals/024/1950/002/article-A006-en.xml ; access unsuccessful. | Retrieve full article and inspect price table and references; compare timing and origin, not automatically independent. |
| UN *Statistical Yearbook 1958*, table 159 | Archive catalogue https://unstats.un.org/unsd/publications/statistical-yearbook/past-issues/ ; original table not successfully retrieved; task supplied values only. | **Download (manual step):** choose 1958 issue at the archive, save `.cache/sources/un-statistical-yearbook-1958.pdf`, inspect table 159 page image and all Thailand notes. |
| Feeny (1982) and T4 underlying data | Williamson appendix inspected; Feeny and original price observations not reopened. | Verify first Thai year, rice and shirting prices, location, weights, substituted Indonesian observations and redistribution rights. Obtain tabulated data before any further Thai reconstruction. |
| Banco de la República contemporary tables C1–C3 | Opened PDF text layers; screenshot requests did not return usable images. C2 catalog confirmed; C1/C3 catalog reopening inaccessible. | **Download (manual step):** use exact C1–C3 PDF URLs above; `.cache/sources/banrep-1933-prices.pdf`, `banrep-1935-12-prices.pdf`, `banrep-1939-prices.pdf`. Render PDF pp.18,14,10 respectively. Confirm printed 417,440,307 and all row values, edition labels and notes. |
| Contraloría General, *Anuario General de Estadística* (1938), DANE library | Catalogue/search lead https://biblioteca.dane.gov.co/biblioteca/books/758/ ; prices chapter reportedly p.171, Bogotá workers p.172; original page not retrieved. | **Download (manual step):** record URL above, `.cache/sources/colombia-anuario-1938.pdf`; inspect p.171–172 and survey methodology. Compare C3 1937/38 and exact coverage. Also obtain 1931–37 yearbooks, not just 1938. |
| Banco de la República historical data project C5 | Viewer opened but actual data file/iframe contents not retrieved. | Download the historical price workbook from C5 viewer; capture release date, sheet/series keys, original vs spliced values, missing-value conventions, licence and methodology. It may settle 1923–37; do not treat landing-page coverage as dataset verification. |
| League of Nations, *Monthly Bulletin of Statistics*, 1931–38, and original 16-town index | Catalogue routes https://libguides.bodleian.ox.ac.uk/ln/mjb ; https://libguides.northwestern.edu/league ; https://digital.nls.uk/league-of-nations/archive/190072032 ; searched for Colombian annual/cost-of-living tables, periodical archive found but no target table read. Earlier Siam yearbook negative result is the supplied baseline, not a new exhaustive search. | Obtain 1931–38 issues, particularly early 1932 and 1938 annual summaries; inspect Colombia/Siam entries and notes. Verify whether League old series is food only, identify original publisher, record 1931 same-year level and any discontinued-series notes. |
| Pardo (1972), cuadro 107, and Williamson appendix C8 | Appendix text read but image failed; Pardo original not found in accessible form. | Retrieve original pp.190–221 including source notes, determine whether underlying Banco de la República prices are reused and whether series is genuinely independent. |
| Clio Infra specific Colombian series and app build | Licence and current behavior known only from project brief/spec; exact exported records not inspected. | Extract source release, country/indicator IDs, annual growth observations and provenance, check 1932 blank versus recorded value, and pin app build commit. This is needed to quantify all changed annual levels. |
| Licence clearance | No specific redistribution terms established for newly located historical data. | Record terms of each publisher and underlying dataset, including rights for small original factual transcriptions versus bulk dataset distribution; obtain clearance or use benchmark-only. |

Search terms used in the investigation included Thailand/Siam cost of living Bangkok 1938, 1940, 1941, 1942; Bank of Thailand historical price statistics; Thai yearbook historical costs; ดัชนีค่าครองชีพ and wartime price terms; Colombia índice costo de vida 1931–1937, precios artículos alimenticios, 16 ciudades, Contraloría, DANE histórico IPC, and League monthly bulletin. Searches targeted the central bank publications archives, NSO/DANE, UN/League catalogues and economic-history literature. The negative results in this report are limited to the routes and documents described above; no exhaustive issue-by-issue or catalogue audit was completed.

## 9. Acceptance status and handoff

- S1: Partial. Thai T1/T2/T4 and Colombian C6/C7 figures are image-checked. Colombian C1–C3/C8 are explicitly provisional. Exact original definitions and redistribution permissions remain incomplete.
- S2: Partial. Arithmetic and overlap diagnostics are supplied; app comparison uses the user baseline, not a pinned actual build. Independent origins not established for all sources.
- S3: Proposed tiers and reasons provided for candidate uses; no unverified source promoted to production.
- S4: All 12 target years disposed of; access failures and next actions recorded.
- S5: User requested one Markdown report, so integration recommendations and handoff are consolidated here, rather than separate `REPORT.md` and `HANDOFF.md`. No branch, backlog or index changes were made. Claude Code/user should retain `open` or mark the specific missing-file work `blocked` as appropriate; only they may close the task.

**Research judgement:** Do not ship a pre-1943 Thailand CPI or silently replace/link Colombia's bridge on the current evidence. The important new evidence is the Thailand 1940–41 annual-average table, the 1942 wartime candidate and its incompatible 1943 growth, the 1820/1865 distinction in the earlier reconstruction, and the Colombian contemporary food series pointing in the opposite direction from the doubtful 1932 increase. The next verification pass can target exact original documents and overlaps rather than repeat broad searches.
