# R-036: English prices before 1330 — research report (2026-12-08)

For ChronoFX (https://github.com/budjmt/chrono-fx), task R-036, early interval only. Researcher: ChatGPT GPT-6.2. Recommended disposition: **partial handoff / blocked on original table images and observation-level provenance; not done.** No application data, code, repository status or licences changed. This document can be placed in `docs/research/investigations/R-036-english-prices/REPORT.md` (suggested path, not an existing branch or commit).

Scope: English nominal prices, 1259–1329 inclusive; seven complete decades plus one partial year. No wage or bullion conversion. Later 1209–1258 and 1330–1498 work deferred. Baseline: supplied task values, not an independently pinned `history.json` revision. Conventions: A Official, B Secondary, C Uncertain, D Rough, E Order of magnitude. “Image-checked” means a rendered page of the identified publication was actually read. “Text-checked” does not meet that standard for printed numerical tables. All modern Clark numbers here are research/check-only, not proposed redistributable app data. No source PDF stored in this report or repository.

## 1. Headline findings

1. The stated 11–20% shortfall is not reproduced across these decades when both series are anchored to 1320–29. Clark's own 2009 macroeconomic draft (published in 2010) supplies distinct domestic-expenditure and cost-of-living series. Neither may be silently substituted for the other. The 1310s even reverse the sign of the supposed shortfall. This is a test of relative shape, not of the long-run anchor to 1499 or today.
2. All 70 full-decade years have published Clark wheat estimates; a separate Rogers-derived 1917 table is available for seven **one-year-shifted** intervals, not the requested decades. These broadly track the early price pattern, but neither is a new independent source of observations. Clark explicitly incorporated Rogers and Farmer's records. No direct Rogers or Farmer numerical table was successfully image-checked in this session.
3. Clark's meat estimates often proxy meat with livestock prices; direct beer is absent in his macro appendix in this interval. His 2007 drink category runs below the app in every earlier decade on the local anchor. Rent is especially sparse and partly estimated; even Clark's successive publications differ materially. Missing meat, ale and rent are plausible coverage limitations, not an established explanation of a uniformly low early index.
4. Retain D for 1259–1329 pending source-level verification, with review of methodology and user-facing description. No numeric correction, promotion to C, or new years justified. No conclusion about the existing C tier from 1330 onward is made here.

## 2. Sources, provenance and rights

| Key | Full reference and exact locator | Evidence status and lineage | Rights / use |
|---|---|---|---|
| R1 | Rogers, J. E. Thorold (1866). *A History of Agriculture and Prices in England, from the Year after the Oxford Parliament (1259) to the Commencement of the Continental War (1793)*, vol. I, 1259–1400. Oxford: Clarendon Press. Cornell scan: https://archive.org/details/cu31924013979244 ; Cambridge reprint https://doi.org/10.1017/CBO9781139094771 . Printed pp. 165–168 measures (text only); pp. 236–244 possible grain price summary locator (unverified). | Original historical compilation of accounts, text layer accessible, page image inaccessible. No original cells transcribed. Rogers is upstream of Clark. | 1866 original text public domain US/UK; Cornell scan text statement: “There are no known copyright restrictions in the United States on the use of the text.” Verify scan-specific terms before republishing images; use original figures, not modern Cambridge editorial matter. |
| R2 | Rogers (1866), same title, vol. II, 1259–1400. Clarendon Press. https://books.google.com/books?id=dfmVsQj5I2AC ; alternate catalogue https://books.google.com/books?id=akU2AQAAMAAJ ; Cambridge chapter grain https://doi.org/10.1017/CBO9781139094788.002 ; full contents https://www.cambridge.org/core/books/a-history-of-agriculture-and-prices-in-england/B427E8FDDA181678C4E6F263CFCCBEB1 . | Catalogue/contents checked: grain pp. 1–170, stock pp. 181–270, produce pp. 335–406, materials pp. 407–674. No transaction cells or table headings inspected. | Original public domain US/UK; Cambridge online copy access-controlled; do not distribute modern scans without checking terms. |
| F2 | Farmer, D. L. (1988). Prices and wages. In H. E. Hallam (Ed.), *The Agrarian History of England and Wales*, vol. II, 1042–1350 (chapter begins p. 715/716 depending on catalogue; ends p. 817). Cambridge University Press. https://books.google.com/books/about/The_Agrarian_History_of_England_and_Wale.html?id=XSE9AAAAIAAJ . Statistical appendix pp. 788–791 candidate sale-price locator (not image-checked). | Catalogue and secondary references, not chapter tables. Clark uses Farmer's underlying records as well as published series. | Copyright; no open redistribution licence established. Check-only unless rights separately cleared. |
| F3 | Farmer, D. L. (1991). Prices and wages, 1350–1500 (pp. 431–525); also Marketing the produce of the countryside, 1200–1500 (pp. 324–430). In E. Miller (Ed.), *The Agrarian History of England and Wales*, vol. III, 1348–1500. Cambridge University Press. https://books.google.com/books?id=qQ93gEFS9PcC . | Catalogue/bibliographic lead. Main price chapter is outside this interval, marketing chapter may document earlier transaction definitions; neither table inspected. | Copyright, check-only. |
| B17 | Bradley, H. (1917). *The Enclosures in England: An Economic Reconstruction*. New York: Columbia University / Longmans, Green & Co. Ch. II, Table I, after p. 26 (parallel pagination 182); n. 14 cites Rogers vols. I and IV, 1866–1902. https://www.gutenberg.org/files/29258/29258-h/29258-h.htm . | Text-checked Project Gutenberg transcription, not page image. Secondary aggregation of Rogers, no independent observations. | 1917 work public domain US; Gutenberg terms at https://www.gutenberg.org/policy/license.html ; extract historical numbers rather than branding; verify other jurisdictions if needed. Check-only for now. |
| C04 | Clark, G. (2004). The price history of English agriculture, 1209–1914. *Research in Economic History*, 22. https://doi.org/10.1016/S0363-3268(04)22002-X . Author draft https://www.econ.ucdavis.edu/faculty/gclark/papers/Agprice.pdf ; PDF pp. 36–37 annual wheat table, pp. 2–3 method. | Image-checked annual wheat cells and method; reconstructed multi-source price, not fresh archival check. | No open licence established for Clark's paper/data. Check-only, notwithstanding accessibility. |
| C07 | Clark, G. (2007). The long march of history: Farm wages, population, and economic growth, England 1209–1869. *Economic History Review*, 60(1), 97–135. https://doi.org/10.1111/j.1468-0289.2006.00358.x . Author copy https://faculty.econ.ucdavis.edu/faculty/gclark/papers/echr2006.pdf ; printed pp. 107–108, Tables 4–5 (PDF pp. 12–13). | Image-checked cost-of-living components and weights. Only prices used here. Shared Clark inputs. | Check-only; copyright, no open licence established. |
| C10 | Clark, G. (2010). The macroeconomic aggregates for England, 1209–2008. *Research in Economic History*, 27, 51–140. https://doi.org/10.1108/S0363-3268(2010)0000027004 . **2009 author draft** https://www.econ.ucdavis.edu/faculty/gclark/papers/Macroagg2009.pdf ; Table 27 PDF pp. 73–74; Appendix A1 PDF pp. 84, 88, 90, 94; method §§18–19 and COL weights Table 31. | Table 27 and cited Appendix pages image-checked; method text checked. Draft not asserted identical to final edition or BoE variant. | Check-only; no open redistribution licence established. |
| AU | Allen–Unger Global Commodity Prices Database, https://doi.org/10.17026/dans-zsu-xavf ; description https://doi.org/10.1163/24523666-00401006 . | Project identifies the shipped English series as 22 Clark-associated commodity series; exact downloaded files, rows, lineage and transformations not retrieved. | CC0 per project context; verify exact dataset/version and upstream attribution separately. |
| BAHS | British Agricultural History Society, Crop Yields Database, chronologies: https://www.bahs.org.uk/crop-yields-database/chronologies/ . | Text-checked context: Farmer price series transformed to inverse, advanced one year to compare yields. Not raw price data or independent evidence. | Website terms not established; check-only. |
| F-ARCH | University of Saskatchewan, University Archives and Special Collections, David Farmer fonds MG 145, finding aid: https://memorysask.ca/downloads/david-farmer-fonds.pdf ; collection route https://librarytest.usask.ca/archives/collections/manuscripts-and-collections/history-and-classics.php . | Catalogue text only; archival materials not examined. | Repository access and reproduction permission to be established. |
| BOE | Bank of England, *A millennium of macroeconomic data* (project prior check); source discussion in A. Bailey (2023), *A measure of wheat for a penny*, https://www.bankofengland.co.uk/-/media/boe/files/speech/2023/november/a-measure-of-wheat-for-a-penny-speech-by-andrew-bailey.pdf . | Prior baseline not rerun; no BoE numerical data used in calculations. | Check-only by explicit project policy. |

PDF page locators are one-based viewer pages, not invented printed folios. Where a book could not be opened to the relevant page, the cited locator is an acquisition request, not a verified original quotation. No bulk source tables or scans are proposed for publication. Public-domain status of an older transcription does not establish the independence or quality of its underlying evidence.

## 3. Main seven-decade register: matched wheat check

The unit in C04 is shillings per bushel (s./bu.). The annual estimates are published reconstructions across sources, not individual contemporaneous transactions. The following means are derived from the displayed annual prices (10 values per complete decade, equal weight across years); underlying raw transaction counts by decade are unknown. A printed decimal such as 0.45 s./bu. (1260) is 5.4 d./bu., not 45 pence. If a quarter contains eight comparable bushels, 0.45 × 12 × 8 = 43.2 d./quarter = 3s 7.2d. Historical local bushel capacity must be checked before comparing levels; no physical kg conversion assumed. C04 estimates source effects and price differences across observations; original transaction types, localities, estates and dates are pooled in the annual result. C04 explicitly draws on Farmer manuscripts, Rogers and other sources, so this is an internal/overlapping series cross-check, not an independent one.

Let A[d] be the supplied app decade index; W[d] the arithmetic mean of the ten displayed C04 annual wheat levels. All matched comparators X are rebased as R[d] = 100 × X[d]/X[1320–29]. Signed difference Δ = R−A (index points); relative difference = 100 × (R/A−1). Positive means candidate above the app. If the question is “app below candidate”, use 100 × (1−A/R), a different denominator. App values retain supplied precision; derived comparisons rounded only at display. Source precision limits interpretation.

| Years | App D | C04 wheat mean s./bu. | Wheat rebase | Δ points | Δ % vs app | Annual n | R1/R2 direct | F2 direct |
|---|---:|---:|---:|---:|---:|---:|---|---|

| 1260–69 | 69.316 | 0.468 | 60.31 | -9.01 | -12.99% | 10 | Gap | Gap |
| 1270–79 | 85.781 | 0.702 | 90.46 | +4.68 | +5.46% | 10 | Gap | Gap |
| 1280–89 | 77.699 | 0.590 | 76.03 | -1.67 | -2.15% | 10 | Gap | Gap |
| 1290–99 | 88.282 | 0.757 | 97.55 | +9.27 | +10.50% | 10 | Gap | Gap |
| 1300–09 | 85.539 | 0.601 | 77.45 | -8.09 | -9.46% | 10 | Gap | Gap |
| 1310–19 | 110.878 | 0.923 | 118.94 | +8.07 | +7.27% | 10 | Gap | Gap |
| 1320–29 | 100.000 | 0.776 | 100.00 | +0.00 | +0.00% | 10 | Gap | Gap |

Every row is from C04 annual wheat table, PDF pp. 36–37, wheat (s./bu.) column, image-checked. For an audit example, the published 1260 cell is 0.45; 1322 is 1.47; 1329 is 0.73. The 1320s mean is calculated from the displayed annual observations, not a new primary-source estimate. No equivalent app wheat-only values were supplied, so comparison to app's basket measures shape and relative commodity movement, **not error in the app wheat input**. Candidate status: B as a reputable published reconstruction of wheat; at best C/D if misused as a broad consumer-price proxy; not a shippable proposal.

### Partial 1259

App: one year, tier D; actual annual level not supplied. C04 wheat cell for 1259 blank. R1 begins its period in 1259 but original transaction pages not checked; F2 table not checked. The 1250s rows in C10 are decade summaries, not 1259 data. A lead for the harvest of 1259 is Creighton, C. (1891), *A History of Epidemics in Britain*, vol. I, https://dev.gutenberg.org/cache/epub/42686/pg42686-images.html (text mentions wheat sales; exact estate, page and Rogers antecedent to verify). No rebasing or gap-filling for 1259, no full-decade label.

## 4. Rogers-derived check, nonmatching decade boundaries

Bradley B17 Table I has the column “Wheat, per quarter” and describes actual-sale evidence from Rogers; n. 14 cites vols. I and IV. Original table below is text-checked only. Native money is £sd (1s = 12d, 1£ = 240d); no additional quantity conversion for the relative comparison. Ten labelled years per row but counts of contributing years, transactions, quantities, and exact weights not given in the table. Year definition (harvest, account ending or calendar) and institution mix not established. Rebase **only to Bradley's 1321–30**, not to 1320–29. The shifted endpoints cannot be equated to the app endpoints without the annual boundary prices.

| Bradley interval | Native s./d. per quarter | Derived d./quarter | Shifted index 1321–30=100 | Matched app comparator? |
|---|---|---:|---:|---|

| 1261–1270 | 4s 8⅝d | 56.625 | 67.71 | No: shifted one year |
| 1271–1280 | 5s 7¾d | 67.750 | 81.02 | No: shifted one year |
| 1281–1290 | 5s ⅞d | 60.875 | 72.80 | No: shifted one year |
| 1291–1300 | 6s 1⅛d | 73.125 | 87.44 | No: shifted one year |
| 1301–1310 | 5s 7¼d | 67.250 | 80.42 | No: shifted one year |
| 1311–1320 | 7s 10¼d | 94.250 | 112.71 | No: shifted one year |
| 1321–1330 | 6s 11⅝d | 83.625 | 100.00 | No: shifted one year |

The qualitative pattern (rise in the 1270s, fall in the 1280s, rise in the 1290s, fall in the 1300s, surge in the 1310s and retreat in the 1320s) resembles the app and C04 wheat. It is a useful triangulation of published construction, not a matched numerical comparison or a separate ledger. Do not report point/percentage differences against unmatched app periods. To shift a true equal-year mean from 1261–70 to 1260–69 one needs both boundary observations and confirmation of equal-year weighting: M_new = M_old + (p1260−p1270)/10; analogous for all rows including the base. With quantity or transaction weighting one instead needs the quantities and source estimator. Do not derive Bradley corrections from Clark boundaries because that creates a synthetic hybrid.

## 5. Direct Clark basket comparisons (check-only)

C10 Table 27 (PDF pp. 73–74) reports decade price indices, with 1860s=100 as confirmed on the continuation. DE is domestic expenditures; COL is workers' cost of living. They are already aggregated published values, not ten raw observations: one printed estimate per decade, annual and transaction counts not available from Table 27. The draft's expenditure weighting changes with period and component availability; see §19 and weights Tables 14–21 and COL Tables 29–31. The two series are not the same object. The prior BoE-based comparison may have a different base, revision or aggregate; it cannot be reproduced from the task summary alone.

| Years | App D | C10 DE original | Rebase | Δ points | Δ % vs app | C10 COL original | Rebase | Δ points | Δ % vs app |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|

| 1260–69 | 69.316 | 9.33 | 74.17 | +4.85 | +7.00% | 9.46 | 72.94 | +3.62 | +5.22% |
| 1270–79 | 85.781 | 11.09 | 88.16 | +2.37 | +2.77% | 11.63 | 89.67 | +3.89 | +4.53% |
| 1280–89 | 77.699 | 10.01 | 79.57 | +1.87 | +2.41% | 10.40 | 80.19 | +2.49 | +3.20% |
| 1290–99 | 88.282 | 11.26 | 89.51 | +1.23 | +1.39% | 11.61 | 89.51 | +1.23 | +1.40% |
| 1300–09 | 85.539 | 11.07 | 88.00 | +2.46 | +2.87% | 11.20 | 86.35 | +0.81 | +0.95% |
| 1310–19 | 110.878 | 13.59 | 108.03 | -2.85 | -2.57% | 14.14 | 109.02 | -1.86 | -1.67% |
| 1320–29 | 100.000 | 12.58 | 100.00 | +0.00 | +0.00% | 12.97 | 100.00 | +0.00 | +0.00% |

C07 Table 5 (printed p. 108, PDF p. 13) is a different earlier cost-of-living reconstruction (1860–69=100). The source's weights (Table 4, p. 107) extrapolate later expenditure budgets backwards: e.g., wheat 40%, barley 3%, oats 2.5%, peas 2.5%, meat 10.5%, bacon 1%, beer 4.7%, housing 6%. This is an assumed basket, not observed medieval household budget shares. One aggregate estimate per decade; transaction count not reported in this table. C07 and C10 cannot count as independent empirical sources.

| Years | App D | C07 COL original | Rebase | Δ points | Δ % vs app |
|---|---:|---:|---:|---:|---:|

| 1260–69 | 69.316 | 10.6 | 71.62 | +2.31 | +3.33% |
| 1270–79 | 85.781 | 12.1 | 81.76 | -4.02 | -4.69% |
| 1280–89 | 77.699 | 11.3 | 76.35 | -1.35 | -1.73% |
| 1290–99 | 88.282 | 13.3 | 89.86 | +1.58 | +1.79% |
| 1300–09 | 85.539 | 12.6 | 85.14 | -0.40 | -0.47% |
| 1310–19 | 110.878 | 15.8 | 106.76 | -4.12 | -3.72% |
| 1320–29 | 100.000 | 14.8 | 100.00 | +0.00 | +0.00% |

### Representative price change, 1260–69 to 1320–29

Formula: £100 × later mean / earlier mean, **not** mean of annual conversion ratios. App endpoints are supplied decade means; candidate endpoints are published wheat years or decade indices with the caveats above. The change is within the same nominal £ unit, not FX, wage or bullion.

| Measure | Earlier endpoint | Later endpoint | Later cost of £100 earlier | Difference from app | Relative difference |
|---|---:|---:|---:|---:|---:|

| App basket | 69.316 | 100.000 | £144.27 | £+0.00 | +0.00% |
| C04 wheat (s./bu.) | 0.468 | 0.776 | £165.81 | £+21.55 | +14.93% |
| C10 domestic expenditure | 9.330 | 12.580 | £134.83 | £-9.43 | -6.54% |
| C10 cost of living | 9.460 | 12.970 | £137.10 | £-7.16 | -4.97% |
| C07 cost of living | 10.600 | 14.800 | £139.62 | £-4.64 | -3.22% |

The local-base differences against C10 DE run from -2.57% to +7.00% (candidate/app); for COL they run from -1.67% to +5.22%. These cannot substantiate a uniform 11–20% deficit on this base. A common reference forces 1320–29 to agree and removes any constant multiplicative difference across the early segment. Thus this is not a disproof of a shortfall relative to a later benchmark. Obtain the original prior comparison with its exact year range, anchor, percent denominator and Clark release/column before revising the backlog statement.

## 6. Missing categories: test, not assumption

### 6.1 Meat and drink: matched source-native quantities

C10 Appendix Table A1, PDF p. 84: Cattle (s.) and Hens (d.) are animal-price series; p. 88: Cider (d./ga). Use their own price units, no livestock-to-meat yield or retail markup assumed. Cattle and hens are nominal prices per animal as indicated by their individual item series (no weight denomination in the headings); cider is per gallon, not a standardized modern litre conversion. These are already aggregated reconstruction values, one per decade; count of accounts, annual values, specific locality, institution and accounting/harvest dates unknown. They do not establish identical transactions or quality in Rogers/Farmer. Cider is not ale. The purpose is to check whether potential omitted goods necessarily lie above the app.

Each cell below presents original, rebased level, Δ points and Δ % vs app; same definitions as §3. No claim that a commodity equals the whole basket.

| Years | Cattle s. | Rebase | Δ points | Δ % | Hens d. | Rebase | Δ points | Δ % | Cider d./gal | Rebase | Δ points | Δ % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|

| 1260–69 | 9.26 | 63.04 | -6.28 | -9.06% | 2.58 | 67.72 | -1.60 | -2.31% | 0.465 | 51.84 | -17.48 | -25.21% |
| 1270–79 | 10.70 | 72.84 | -12.94 | -15.09% | 2.60 | 68.24 | -17.54 | -20.45% | 0.718 | 80.04 | -5.74 | -6.69% |
| 1280–89 | 9.69 | 65.96 | -11.74 | -15.10% | 2.74 | 71.92 | -5.78 | -7.44% | 0.651 | 72.58 | -5.12 | -6.59% |
| 1290–99 | 9.48 | 64.53 | -23.75 | -26.90% | 3.01 | 79.00 | -9.28 | -10.51% | 0.622 | 69.34 | -18.94 | -21.45% |
| 1300–09 | 10.70 | 72.84 | -12.70 | -14.85% | 3.16 | 82.94 | -2.60 | -3.04% | 0.827 | 92.20 | +6.66 | +7.78% |
| 1310–19 | 14.27 | 97.14 | -13.74 | -12.39% | 3.57 | 93.70 | -17.18 | -15.49% | 0.881 | 98.22 | -12.66 | -11.42% |
| 1320–29 | 14.69 | 100.00 | +0.00 | +0.00% | 3.81 | 100.00 | +0.00 | +0.00% | 0.897 | 100.00 | +0.00 | +0.00% |

Example: 1260s cattle 9.26s = 111.12d, 1320s 14.69s = 176.28d. This is a per-animal price comparison only. C10 method §19 explains that early beef/mutton prices are inferred from live animal prices and that constant animal weight is an assumption; early pork column is blank on PDF p. 84. A sheep or steer is not a pound of edible meat. Compare equivalent age, sex, condition and sale type or exclude. In the appendix beer d./gallon is blank for all seven decades; the first nonblank decade in that column is 1400s. C10 COL drinks weighting (Table 31, text-checked) assigns early weights 0.25 cider, 0.25 wine, 0.50 barley: a barley proxy, not observed ale. An institutional price of strong ale, a weak ale allowance, a regulated retail price, a brewery production cost, and barley sold by quarter are different objects.

### 6.2 Category indices and housing sensitivity

C07 Table 5, printed p. 108: category indices, native base 1860s=100; one aggregate per decade, raw observation counts unavailable. C07 housing has missing early decades. C10 Table A1 p. 94 lists house-rent index cells for 1260s and 1280s but no 1270s value; method §19 says constant-quality housing estimates start in the 1290s and earlier housing used in the aggregate is estimated by scaling the 1290–1349 average with the relative general price level. These are not independent earlier housing prices. The apparent earlier appendix cells and method need reconciliation before using them as observations. Distinguish dwelling rent, agricultural land rent, customary tenure dues, rent in kind, and lease premiums; none are interchangeable. C07/C10 housing variants not spliced.

| Years | C07 meat raw | Rebase | Δ points | Δ % | C07 drink raw | Rebase | Δ points | Δ % | C07 housing raw | Rebase | Δ points | Δ % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|

| 1260–69 | 7.0 | 70.00 | +0.68 | +0.99% | 16.2 | 44.88 | -24.44 | -35.26% | — | — | — | — |
| 1270–79 | 7.5 | 75.00 | -10.78 | -12.57% | 20.4 | 56.51 | -29.27 | -34.12% | — | — | — | — |
| 1280–89 | 7.8 | 78.00 | +0.30 | +0.39% | 20.7 | 57.34 | -20.36 | -26.20% | 10.5 | 64.81 | -12.88 | -16.58% |
| 1290–99 | 8.0 | 80.00 | -8.28 | -9.38% | 20.8 | 57.62 | -30.66 | -34.73% | 24.0 | 148.15 | +59.87 | +67.81% |
| 1300–09 | 8.9 | 89.00 | +3.46 | +4.05% | 22.7 | 62.88 | -22.66 | -26.49% | 21.2 | 130.86 | +45.33 | +52.99% |
| 1310–19 | 10.8 | 108.00 | -2.88 | -2.60% | 22.5 | 62.33 | -48.55 | -43.79% | 19.7 | 121.60 | +10.73 | +9.67% |
| 1320–29 | 10.0 | 100.00 | +0.00 | +0.00% | 36.1 | 100.00 | +0.00 | +0.00% | 16.2 | 100.00 | +0.00 | +0.00% |

C10 category revision sensitivity: Appendix A1 pp. 84 and 90, meat and drink index (1860s=100). Same display and difference conventions; check-only, not an independent source.

| Years | C10 meat raw | Rebase | Δ points | Δ % | C10 drink raw | Rebase | Δ points | Δ % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|

| 1260–69 | 3.91 | 62.26 | -7.05 | -10.18% | 11.38 | 68.89 | -0.43 | -0.62% |
| 1270–79 | 4.63 | 73.73 | -12.05 | -14.05% | 14.56 | 88.14 | +2.35 | +2.74% |
| 1280–89 | 4.41 | 70.22 | -7.48 | -9.62% | 12.33 | 74.64 | -3.06 | -3.94% |
| 1290–99 | 4.35 | 69.27 | -19.01 | -21.54% | 14.64 | 88.62 | +0.34 | +0.38% |
| 1300–09 | 4.63 | 73.73 | -11.81 | -13.81% | 14.44 | 87.41 | +1.87 | +2.19% |
| 1310–19 | 5.89 | 93.79 | -17.09 | -15.41% | 18.43 | 111.56 | +0.68 | +0.62% |
| 1320–29 | 6.28 | 100.00 | +0.00 | +0.00% | 16.52 | 100.00 | +0.00 | +0.00% |

**Hypothesis verdict:** mixed and insufficient. C07 meat lies above the app in some decades and below in others; C10 meat is lower across the earlier decades on this anchor. C07 drink is below the app for every earlier decade. C10 drink is closer, mixed in sign, and its direct beer input is absent. Housing may move some decades upward but observed sample coverage and quality controls are missing, and the earliest component is partly inferred from the index itself. Neither drink nor meat provides a consistent upward correction on the specified base. No primary Rogers/Farmer meat, ale or housing transaction sample was verified; §8 specifies the outstanding requests.

For a transparent fixed-base arithmetic basket sensitivity only, if s is the omitted category's share of **reference-decade expenditure**, and A and M are both normalized to 100 in that decade, adding that category gives B[d]=(1−s)A[d]+sM[d], so B−A=s(M−A). For example, using C07 drink as an illustrative category and s=0.047 (C07 beer weight, **not** a measured medieval drink share or app weight), the 1260s drink index is 44.88; the mixed index becomes about 68.17, below 69.316. This directional illustration is not a reconstruction: drink includes more than beer, and the app's actual weighting and chain procedure are not known. For an app geometric or chained index repeat the actual algorithm with identical matched observations and denominator. Do not paste this formula into production as a correction.

C10 also estimates bread from input costs including skilled labour rather than only observed loaf prices. That is a limitation of the published basket check; no wage series is used as a deflator or independent comparator in this report.

## 7. Independence and methodological controls

- Provenance chain: medieval sale/estate/institution records → Rogers and Farmer archival compilations → Clark reconstructed annual commodity series → Allen–Unger export → ChronoFX weighted index. Clark C04 PDF pp. 2–3 explicitly describes using “underlying data from the Farmer series” and combining it with other sources including Rogers. Bradley explicitly derives her figures from Rogers. This establishes shared upstream material, not necessarily identical weighting or identical coverage.
- A re-transcription of the same estate roll is useful to detect decimal, year, unit or weighting mistakes, but is not another observed price. Use archive reference + manor + account period + folio + line/item + transaction ID to deduplicate. Match Clark source IDs before designating a held-out comparison.
- Dates: do not silently treat a Michaelmas-to-Michaelmas account (29 September endpoints), harvest-year sale, and calendar year as equivalent. Preserve native date or range and Clark's assigned year; test both start/end-year mappings if ambiguous. No date convention for the underlying observations in the current report has been independently established. This matters acutely in the 1310s and 1320s.
- Units: store original £sd, quarter/bushel/gallon or animal count, quantities and transaction side. Monetary normalization: pence = 240£ + 12s + d; unit price = total pence / original quantity. Standard grain quarter often eight bushels (R1 text pp. 165–168), but local measures may differ; identify original capacity before applying this factor. No inflation adjustment or silver-weight correction to nominal prices.
- Selection: separate sale and purchase, market and in-kind valuation; remove duplicated entries, transfers at accounting values and clearly different product grades or unit capacities. Compare one matched staple first, then other genuinely comparable goods.
- Weighting: calculate annual source/location-stratified unit values, record n transactions and distinct estates and total quantities; show equal-year mean and separately quantity-weighted pooled price if possible. Report sensitivity to balanced panel and leave-one-estate-out. For a decade, record actual n years, no filling just to reach ten. If either endpoint has no comparable evidence, do not compute a change.

### What the cereal-only check can establish

Broad relative staple-price movement, reproduction of decimal and £sd calculations, potential year alignment and response to scarcity, and agreement/disagreement of a published wheat series with a multi-commodity index. It cannot establish that the 22-item app basket is wrong, that missing categories account for a gap, or that CPI reliability rises. If actual app wheat-only values are retrieved, compare them directly against C04 first; then reconstruct Rogers and Farmer on identical date/unit terms. Agreement with C04 is not independent confirmation.

### What a basket-level correction needs

Actual weights and item coverage each year; balanced food, drink and other relevant consumption categories with provenance; independently observed or explicitly estimated housing; a stated target consumer/household or general expenditure concept; alternative reasonable weights; and overlap with the original chain anchor. Compare early and later normalization separately. Keep any source-bound uncertainty explicit; do not infer missing observations from a published category index without its inputs.

## 8. Exact acquisition requests and unresolved gaps

| Priority | Request / route | Deliverable and acceptance |
|---|---|---|
| 1 | **Download (manual step):** https://archive.org/details/cu31924013979244 — original Rogers vol. I (1866), save as `.cache/books/rogers-1866-vol1.pdf`; obtain original image of title/edition, measures pp. 165–168, grain summary around pp. 236–244 (confirm actual table locator), relevant price discussion incl. ch. XVIII pp. 396–454 and source inventory. | Image-check year headings, units, price aggregates, n/weighting; verify exact pages. Don't rely on OCR of fractions. |
| 2 | **Download (manual step):** https://books.google.com/books?id=dfmVsQj5I2AC — Rogers vol. II (1866), save as `.cache/books/rogers-1866-vol2.pdf`; if unavailable use library copy via Cambridge contents URL in R2. Request pp. 1–170 grain (identify wheat rows for 1259–1329), 181–270 stock, 335–406 produce, relevant ale/rent entries indexed pp. 675–714; title, preface pp. v–xviii. | Image transcribe all 71 labelled years if possible. Identify actual record dates, institution, manor, sale/purchase, commodity grade, local measure and sample counts; mark explicit blanks. Obtain one genuinely comparable non-grain category, ideally hens by count or comparable livestock, not assumed retail meat. |
| 3 | **Download (manual step):** request Farmer vol. II 1988, chapter pp. 715/716–817 via institutional library or interlibrary loan; priority appendix pp. 788–791 and all methods, notes, legends and source lists. Save private lawful copy `.cache/books/farmer-1988-prices-wages.pdf`. Catalogue F2 above. | Confirm exact page/table titles, annual wheat/barley sale prices, estate/region, unit, harvest/account year, transaction counts, weighting and any livestock/ale/rent tables covering 1259–1329. If only grouped tables, specify exact intervals; no invented annual interpolation. |
| 4 | **Download (manual step):** Farmer vol. III 1991, marketing chapter pp. 324–430, and prices chapter methodological introduction pp. 431ff; catalogue F3. Save `.cache/books/farmer-1991-marketing-prices.pdf`. | Check whether earlier material and definitions actually cover the requested years. Main price appendix (grain pp. 502–505 lead) is post-1350 and not a substitute for F2. |
| 5 | Request David Farmer fonds MG 145, University of Saskatchewan, finding aid F-ARCH. Ask archivist for price-source registers and relevant Winchester Pipe Rolls transcription runs covering 1226/27–1299/1300 and 1300/01–1338/39 (finding aid volume leads 21–22), and associated manuscript price files for 1259–1329, original shelfmarks and reproduction rights. | Catalogue only; confirm box/folder and gaps, particularly around 1259. Obtain exact ledger folios, not a duplicate aggregate; separate Clark-used and genuinely held-out material. |
| 6 | Request pinned ChronoFX Git commit and `static/data/core/history.json` annual England values, source registry, derivation script and 22 input series IDs/files, their original values and source/weight metadata, interpolation and chaining rules, prior BoE comparison workbook tab/column/version/anchor. Repo https://github.com/budjmt/chrono-fx . | Recompute supplied app means, identify actual wheat-only curve, 1259 value and any nonobserved years. Retrieve the exact Clark/Allen–Unger files and record dataset version and rights. |
| 7 | Request Clark C04 observation-level source key or raw source mapping and Clark (2002) rental-value study underlying C10, including exact price/housing data source identifiers and dated observations. Obtain rights in writing if any series is to be shipped. | Deduplication and reconciliation of C07/C10 rent, drink and meat construction. Do not assume open rights. |

### Searches and dead ends

- Rogers Cornell digitization and Wikimedia scan route: text retrieved but page-image rendering failed. Google Books vol. II catalogue and Cambridge table-of-contents reachable; specific original price-page images not obtained; Cambridge chapter access requires login. Biodiversity Heritage Library catalogue route https://www.biodiversitylibrary.org/bibliography/18868 surfaced but did not provide a usable image in this session. Do not repeat the failed image route without a local lawful scan or another viewer.
- Farmer volumes II and III: catalogue, bibliographic references, and BAHS chronology found; original table images not obtained. BAHS comparison transforms price reciprocals and advances them one year, so it cannot be read as an unmodified original price series. Farmer finding aid text available, rendered archive pages not obtained.
- Clark author-hosted PDFs: usable image checks for the cited tables. Repository direct public URL attempts did not establish a readable pinned version. Container network resolution did not support downloading the books; no local original copies obtained. Source titles/locators above are explicit for a subsequent agent.
- No claim of exhaustive archive search. Zero of seven requested decades has a verified **direct** Rogers/Farmer matched numerical comparator. Seven of seven have a Clark wheat/basket diagnostic and a Rogers-derived shifted comparator. 1259 remains unmatched. No primary non-grain comparator verified.

## 9. Proposed decision and handoff

**Do not change production numbers or coverage.** Retain tier D for the full existing 1259–1329 segment. The direct Clark results justify a review of the *explanation* of the early gap, not an automatic index replacement. In particular change the research wording from a causal statement about missing meat, ale and rent to a testable hypothesis. Suggested user-facing note, subject to verification of the app's actual category list:

> Reconstructed medieval English commodity prices; the early basket is incomplete and source coverage varies. Comparisons with broader historical price indices share some underlying records. Estimates before 1330 are rough; they do not measure a complete household cost of living.

No data-tier promotion from D to C just because a familiar published series agrees. A prospective C review is appropriate if a pinned reproduction verifies annual data/weights, original images confirm comparable observations in all seven decades (or explicitly justify gaps), provenance is deduplicated, at least one meaningful held-out source or sensitivity check is established, and residual basket differences and year convention are documented. Independently validated wheat could improve confidence in a wheat-only method without improving CPI confidence. A tier change would be a reliability improvement over existing years, **not new year coverage**. New years added: 0. Proposed numerical changes: 0. No claim about 1330 or later tiers.

Suggested regression diagnostics (not production fixtures): recompute the supplied endpoint from decade means; distinguish DE vs COL; ensure 1259 is one year; never match shifted decades silently; check annual grain unit and year mappings; show differences after both local and historical chain anchoring; record unknown counts rather than assigning zero. The app team chooses tolerances and verifies impact. Any future new data row must carry exact source page/cell or verbatim supporting quote, licence, provenance, proposed tier and original/current values per project protocol.

Acceptance: seven-decade register and explicit original-source gaps delivered; partial 1259 accounted for; original Clark images and numeric diagnostics delivered; source/rights inventory delivered; hypothesis tested directionally; original Rogers/Farmer page transcriptions, locality/transaction-level counts, pinned app commit, independent basket confirmation and exact prior comparison remain outstanding. S1–S5 only partially met; this report is not a claim of task completion. No separate HANDOFF file created because the user requested a single standalone report; the handoff is contained here. No automatic integration.

