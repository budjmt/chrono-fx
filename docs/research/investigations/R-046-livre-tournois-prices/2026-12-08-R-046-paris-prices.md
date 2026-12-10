---
task: R-046
source: ChatGPT (GPT-6.2)
received: 2026-12-08
status: untriaged
---

# R-046: Prices for the livre tournois — Paris, 1600–1750

Research report, 2026-12-08. For ChronoFX. Builds on the supplied CONTEXT.md, PROTOCOL.md, BACKLOG.md (R-046, R-055), REPORT-TEMPLATE.md and spec.md (§4.2, §6.3, D11, Q1). Research only; no repository or production-data changes. Recommended disposition: **blocked for source retrieval and annual concordance; useful partial evidence for internal benchmarking.** The user or integration agent determines final status.

Conventions: LT = livre tournois, nominal money of account; A Official, B Secondary, C Uncertain, D Rough, E Order of magnitude. Image-checked means actually read from the page image. Derived values are arithmetic, not independent observations. All URLs consulted or located on 2026-12-08 unless otherwise stated. No raw workbook or book scan retained. Bibliographic leads are not equivalent to verified data.

## 1. Headline findings

1. The best first commodity is **high-grade wheat (froment) at the Halle de Paris**, not bread or a national grain average. The Paris mercuriale tradition supplies a long market series, but a genuinely independent institutional purchase series in the target years has not yet been verified. The actual Paris rows of Allen–Unger and Hoffman’s GPIH workbook could not be obtained in this session.
2. Four dated nominal prices from Boyer, Jaoul-Grammare and Rivot (2017, p. 35) are readable in prose: 11.94 LT/setier (1640), 22 (1700), 8.32 (1707), 26.63 (1726). On that secondary source alone, 100 LT in 1700 buys the same quantity of wheat as **121.05 LT in 1726** or **37.82 LT in 1707**. These are a preliminary check, not an independently validated annual series. Do not mistake the numbers for retail bread prices or for general inflation.
3. Hoffman et al. (2002), Table 4A–B, pp. 344–345, provides actual image-checked published **decadal** cost-of-living and relative-price indices, with markedly different outcomes for different social classes. The 1650s→1700s implies 76.52 LT for the urban-worker basket versus 84.75 LT for the elite basket per 100 initial LT, in the paper’s price-level convention. The urban-worker basket is not a surveyed Paris household budget; its 1764 weights are from Abbeville. Do not ship this as France CPI or as an annual Paris index.
4. Hoffman explicitly uses Baulant for wheat and d’Avenel for several basket components. D’Avenel also used Paris mercuriales. Agreement between those reconstructions can be a transcription check, not necessarily independent evidence. Allen–Unger provenance must be traced row by row before counting it independently.
5. Original d’Avenel volume II (1894) is located; its contents list grain tables, bread prices, and annual grain averages. Its actual printed table pages were not accessible for image reading. An alternative work by d’Avenel identifies Paris mercuriale archival references for 1615–1643. These justify a **provisional retrieval target of 1615–1624**, ten calendar years, not a confirmed overlap. Zero years in that window have all three rows verified.
6. Licence metadata for Allen–Unger is version-sensitive: legacy DANS metadata says CC0, whereas migrated DANS and indexed IISH metadata say CC BY-SA 4.0. Pin the exact deposit and bytes before shipping. GPIH has no verified redistribution grant here; original public-domain d’Avenel text is promising but digitization terms and exact edition need checking. No candidate annual values are cleared for public integration by this report.

## 2. Source inventory and reuse verdicts

The three requested datasets are H, D and A below. Other sources are supporting evidence, not replacements for the requested concordance. Citation (identifying the work and limited supporting quotation), internal benchmarking (lawfully accessed data), and public redistribution (including bundled JSON in a noncommercial app) are separate.

| Key | Source and locator | Native period / coverage known at this stage | Citation and internal benchmark | Public redistribution verdict |
|---|---|---|---|---|
| H | Global Price and Income History Group (GPIH), UC Davis, datafile list, Paris 1380–1870; workbook linked as `Paris_1380-1870.xls`. https://gpih.ucdavis.edu/Datafilelist.htm ; https://gpih.ucdavis.edu/files/Paris_1380-1870.xls | Catalogue range 1380–1870, not a claim of continuous commodity or basket coverage. Workbook cells, units and individual series years inaccessible. | Cite list and paper; benchmark workbook after retrieval under applicable terms. | HOLD. No explicit workbook redistribution licence located. Ask custodians for permission for raw and transformed values, public static deployment and repository. |
| HP | Hoffman, P. T., Jacks, D. S., Levin, P. A., & Lindert, P. H. (2002). Real inequality in Europe since 1500. *Journal of Economic History*, 62(2), 322–355. https://doi.org/10.1017/S0022050702000529 . Author copy: https://inequality.stanford.edu/sites/default/files/media/_media/pdf/Reference%20Media/Hoffman%2C%20Jacks%2C%20Levin%2C%20and%20Lindert_2002_History%20of%20Inequality.pdf | Table 4A/B decadal indices, published selected decades from 1500 onward. This report extracts 1600s, 1650s, 1700s and reference 1750s. | Limited quoted evidence and internal check. Table 4A/B page images inspected. | Check only; no permission verified to republish their reconstructed series. |
| D | d’Avenel, G. (1894–1926). *Histoire économique de la propriété, des salaires, des denrées et de tous les prix en général depuis l’an 1200 jusqu’en l’an 1800* (7 vols.). Vol. II, Paris: Imprimerie nationale, 1894, Lyon library scan. https://books.google.com/books?id=R5cD3MBq748C | Work’s stated 1200–1800 scope; vol. II annual grain averages heading 1601–1800. Individual Paris series and observations not verified. | Cite contents; benchmark only after page images and source notes acquired. | Original 1894 text likely public domain (author died 1939); independently transcribed historical facts promising for shipping after edition/holding terms review. No blanket permission for modern scans or re-edited tables. |
| A | Allen, R. C., & Unger, R. W. (2018). *Allen–Unger Global Commodity Prices Database*, IISH, V1. https://hdl.handle.net/10622/3SV0BO ; legacy DANS https://doi.org/10.17026/DANS-ZSU-XAVF ; migrated DANS https://doi.org/10.34894/IPVXMW | Database wide historical coverage, but actual Paris first/last years, raw units, products, row counts and gaps NOT verified. Secondary leads suggest wheat coverage extending through 1700 and beyond; not sufficient evidence of native rows. | Cite repository and method paper; benchmark exact version once lawfully obtained. | Conditional: historical DANS metadata CC0-1.0; migrated record CC-BY-SA-4.0; indexed IISH V1 CC BY-SA 4.0. No licence inheritance assumption. |
| AM | Allen, R. C., & Unger, R. W. (2019). The Allen-Unger Global Commodity Prices Database. *Research Data Journal for Humanities and Social Sciences*, 4, 1–10. https://doi.org/10.1163/24523666-00401006 ; dataset description https://datasets.iisg.amsterdam/api/access/datafile/13679 | Methodology, not Paris data. | Cite method; description text retrieved, no image-checked numerical table. | Article CC BY 4.0; not a licence grant for separately deposited data. |
| B | Boyer, J.-D., Jaoul-Grammare, M., & Rivot, S. (2017). *Prix du blé, régulations et croissance économique : L’analyse cliométrique permet-elle de trancher le débat sur les blés des années 1750 ?* AFC Working Paper 11; BETA 2017-29. https://www.cliometrie.org/images/wp/AFC_WP_11_2017.pdf ; https://ideas.repec.org/p/ulp/sbbeta/2017-29.html | Reconstructed wheat run 1431–1814 with multiple temporal and geographic seams (see §3); four in-scope nominal values read from p. 35 prose. | Internal check, source and arithmetic explicit. | HOLD for dataset redistribution; no grant established. Short factual examples in research report, not a release of their annual series. |
| M | Baulant, M. (1968). Le prix des grains à Paris de 1431 à 1788. *Annales ESC*, 23(3), 520–540. https://doi.org/10.3406/ahess.1968.421930 ; https://www.persee.fr/doc/ahess_0395-2649_1968_num_23_3_421930 | 1431–1788 reconstructed series, different source regimes; 1520–1698 regular mercuriale period. Annual table pp. 538–539 lead only, not image-checked. | Source provenance read; data not independently checked. | HOLD; no open-data permission established. |
| MM | Baulant, M., & Meuvret, J. (1960, 1962). *Prix des céréales extraits de la mercuriale de Paris (1520–1698)*, I (1520–1620), II (1621–1698). Paris: SEVPEN; EHESS reissue. https://www.editions.ehess.fr/ouvrages/ouvrage/prix-des-cereales-extraits-de-la-mercuriale-de-paris-1520-1698-1/index.html | Native 1520–1698; detailed grain quotations, harvest-year distinctions must be preserved. | Catalogue verified; request pages. | HOLD; no public dataset licence established. |
| I | Baulant, M. (1976). Prix et salaires à Paris au XVIe siècle. Sources et résultats. *Annales ESC*, 31(5). https://www.persee.fr/doc/ahess_0395-2649_1976_num_31_5_293762 | Sixteenth-century institutional accounts, some extend to 1600, not proof of a 17th-century series. | Provenance and metrology text check. | HOLD for compiled series; original archives potentially usable subject to rights. |
| E | European State Finance Database, UK Data Service study 3098, guide. https://doc.ukdataservice.ac.uk/doc/3098/mrdoc/pdf/guide.pdf | Metadata for g098ind7.tab, g098ind8.tab, g098ind9.tab. Actual data files not obtained. | Internal benchmark subject to terms, and citation. | Citation requirement is not a positive redistribution grant. HOLD. |

### Licence evidence and exact issues

* A: legacy metadata mirror https://b2find.eudat.eu/dataset/b8e296aa-07ea-5dd3-b177-851be45216f6 indexed `CC0-1.0`; migrated mirror https://b2find.eudat.eu/dataset/322ed5f6-1df5-562c-9f89-9ee94f8cd5fb indexed `CC-BY-SA-4.0`. The old IISH indexed record identifies “Creative Commons Attribution-ShareAlike 4.0 International License.” These are metadata findings, not verification of a downloaded deposit. The old handle redirected to a generic collection and DOI landing retrieval failed. Record file checksums, accession/version, dataset licence text and whether it covers the particular files. If BY-SA applies, retain attribution, licence and share-alike for adapted database material as applicable; do not assume it is incompatible or automatically compatible with the app. See https://creativecommons.org/publicdomain/zero/1.0/ and https://creativecommons.org/licenses/by-sa/4.0/ .
* D: Gallica’s published conditions https://gallica.bnf.fr/accueil/fr/html/conditions-dutilisation-de-gallica include “La réutilisation non commerciale de ces contenus est libre et gratuite” and require source credit. That statement is relevant to a Gallica-held public-domain scan, not automatically to the Google Books copy or third-party material. No exact Gallica volume permalink was established. Original 1894 printing is a strong public-domain candidate in France and the US, but confirm the specific copy and any special rights. Ship independently transcribed facts with attribution, not entire scan files.
* H: a freely linked XLS is not equivalent to an open licence. The GPIH list has separate `Paris 1380-1870` and `France 1450-1789, misc non-Paris` entries. Do not use the latter as Paris. Ask GPIH about both raw price observations and derived basket indices, and their respective rights holders.
* E: guide states “The contents of this data file may not be reproduced without citation of the ESFDB dataset name.” Necessary attribution is not necessarily sufficient permission.

## 3. Native provenance and comparability

### 3.1 Wheat: select the Halle de Paris series first

B p. 35 identifies the best-quality wheat at the Paris Halles, in nominal livres tournois per setier. This is a market quotation/market-based annual reconstruction, not a household retail purchase or a verified individual invoice. B pp. 14–15 describes different annualization regimes: 1431–1478 annual means, 1479–1519 Saint-Martin observations, 1520–1788 four-season averages, 1789–1800 a Paris series from Husson, and 1801–1814 Strasbourg. The latter is not a Paris series. The four figures below are inside one stated period of annualization. Exact inputs for each annual mean were not read; verify high-grade selection and any missing seasons in M/MM. Distinguish calendar year, crop year ending in a given year, and Saint-Martin snapshot. Pontoise or Chaumont are not substitutes for Paris.

M p. 520 cites “Arch. nat. KK 962 à 1001.” Its mercuriale period has weekly then twice-weekly registered price ranges, and later sources are joined. A mercuriale market record is not a realized household expenditure series. B and HP are likely to reproduce M observations, and their differences may reflect aggregation or corrections, not independent markets.

H paper HP p. 345 notes “The wheat prices before 1790 are from Baulant”. The paper refers to corrections in Hoffman (1996), *Growth in a Traditional Society: The French Countryside, 1450–1815*. Princeton University Press, pp. 337–338 (not obtained). Its pre-1750 bread series is spliced from wheat, and other grain and residual food are represented by wheat. Do not count three basket columns as three independent commodities.

A description p. 1 explains that the database retains “the numbers reported in the indicated published source, and prices in grams of silver per litre”. Its grain normalizations can use assumed weight/volume density (0.8 kg/L) and adjustments for measures. A native nominal quote must be extracted together with local currency, physical unit, quality and source ID. A standardized silver price is NOT an LT nominal price. Secondary leads suggest A’s Paris wheat series may involve Hauser (1936); until actual rows and his sources are checked, that is unverified.

### 3.2 d’Avenel: table scope and archival dependence

D vol. II, 1894, Google Books contents inspected (not the page images themselves):

| Printed page | Contents heading | What it might establish |
|---|---|---|
| 1 | Note sur les tableaux de prix | Original money and measurement conventions, aggregation, conversion |
| 413 | Note sur le tableau des prix du froment et du blé | Grain table method and terminology |
| 842 | Prix du pain | Potentially distinct bread data, check tariff vs actual sale |
| 901 | Moyennes annuelles du prix des grains de 1601 à 1800 | Annual aggregation, locality not confirmed; do not presume Paris |

An additional source, d’Avenel, G. (1895). *Richelieu et la monarchie absolue*, t. II, *La noblesse et sa décadence (suite)*, Paris: Plon, appendix tables I/I bis, provides archival provenance. https://www.mediterranee-antique.fr/Fichiers_PdF/ABC/Avenel/Richelieu_2.pdf . Its searchable text identifies 1615–1643 as drawn from Paris mercuriales (KK 986–991; 1615 detail KK 987), with the phrase “D’après les Mercuriales de Paris”. The table image did not render; no cells transcribed. The surrounding prose distinguishes maximum legal prices, provisions contracted by government, and Paris market quotations. A 1626 peak and a municipal contract ceiling, even if both quoted in LT/setier, are not comparable annual means. Do not use the alternative book as if it were the requested Histoire économique.

### 3.3 Institutional or retail comparator

I describes Hôtel-Dieu purchase-account material c. 1505–1600, with gaps (1557 and 1590) and sparsity after 1590; Blancs-Manteaux material ends in 1600. Collège de Beauvais has wheat material from 1500, but target-year extent not established. These are **leads at the early seam**, not a documented ten-year overlap after 1600. The Allen–Unger source dictionary lists references H3 2445 (Collège Louis-le-Grand), H3 2552/A (Louis-le-Grand and other colleges) and H3 2785/59-62-65 (Collège de Beauvais); the row/source associations, years and transaction nature remain unknown. Obtain the finding aid and actual vouchers/accounts; verify Paris recipient, delivery versus purchase date, quantity, grain grade, transport, tax, contract or actual payment. A bulk institutional price is a different transaction channel, so comparison should report its premium/discount, not treat agreement as exact equality.

Bread retail prices from D might form a later distinct commodity series; official assizes can fix price while changing loaf weight. A price per loaf alone is not comparable through time. Flour extraction and baking yields cannot be assumed. For this pass retain wheat as the first commodity.

### 3.4 Independence map

| Candidate relation | Independence assessment |
|---|---|
| HP wheat ↔ M/B | Known shared Baulant lineage; B is not independent confirmation of HP wheat. Verify differing annualizations and corrections. |
| D Paris mercuriale ↔ M/MM | Known shared archive family in the alternative d’Avenel work; exact observations and weights need matching. |
| H GPIH ↔ HP | Same research group; workbook versions and correspondence unresolved, no independence assumed. |
| HP beef, clothing, early wine, fuel ↔ D | Explicit d’Avenel dependence for several components; not independent confirmation of D. |
| A ↔ M/D/Hauser | Unknown until source IDs and original pages checked. Different compilation authors alone do not imply independent observations. |
| Collège/Hôtel-Dieu purchase ↔ Halle mercuriale | Potentially independent if actual paid invoices and different archives, not prices copied from mercuriales or administrative tariffs. No in-scope matched run verified. |

## 4. Units and normalization

1. Money: retain source text exactly; nominal LT decimal = livres + sols/20 + deniers/240, conditional on a confirmed tournois account. A livre weight is not the money livre. Do not equate an unspecified livre parisis with LT. The conventional ratio 1 livre parisis = 1.25 LT would require an explicit local/date source before applying (R-045 also tracks it). B explicitly identifies LT; no gold/silver or exchange conversion is needed for its within-series ratios.
2. Volume: the Paris grain setier, boisseau, muid and wine measures must be tracked by city, commodity, date, struck versus heaped convention. I p. 956 (https://www.persee.fr/doc/ahess_0395-2649_1976_num_31_5_293762?pageId=T1_956) discusses a change in the Paris setier sometime between 1573 and 1586; do not carry a modern measure backwards over that seam. A commonly cited Paris setier is 156 L (Office québécois de la langue française, https://vitrinelinguistique.oqlf.gouv.qc.ca/fiche-gdt/fiche/18598553/setier). Académie française, 5th ed., entry *Setier*, https://dictionnaire-academie.fr/article/A5S0749 gives 12 boisseaux and a wheat weight convention. D’s alternative work uses 144 L and 220 weight livres under Louis XIII. These differ; no 156-L conversion is accepted as verified for these particular observations. Conditional LT/hL = LT/setier × 100/156; under 144 L it is ×100/144, 8.33% higher. Constant factor cancels in a same-unit endpoint ratio, but a change of measure over time does not cancel.
3. Mass: I p. 955 (https://www.persee.fr/doc/ahess_0395-2649_1976_num_31_5_293762?pageId=T1_955) discusses the Paris weight livre of 489 g. The Académie’s 240 weight livres would be 117.36 kg; 220 would be 107.58 kg. Neither is a general actual wheat density or guaranteed contract weight; moisture and grain quality vary. Do not convert volume into mass unless the actual measure/density convention is documented. The A convention of 0.8 kg/L must be kept as its own transformation, not silently substituted for a historical weight equivalence.
4. Metal normalization: if A reports S grams fine silver/L, and its original conversion used m grams fine silver/LT, then P in LT/setier = S × V_L / m, only if both m and V_L (including density/heaping adjustments) are established for that exact source row and date. The app’s 1700 7.264 g/LT is not evidence that A used that factor. Prefer A’s native price field. Do not use a metal-based relative price as nominal inflation.
5. Keep full precision in internal arithmetic, round for display. Do not infer years, fill missing rows with zero or interpolate a commodity price through years of dearth or monetary disturbances. Mark unverified measurements, quality and calendar convention as null rather than silently harmonizing them.

## 5. Observations and comparisons

### 5.1 Dated nominal wheat prices — secondary evidence only

Source B, p. 35 (prose, text read directly; page screenshot attempt failed, not image-checked). Quotation identifying the figures: “11,94 Livres tournois en moyenne en 1640 ; 22 en 1700 ; 8,32 en 1707 ; 26,63 en 1726”. The preceding sentence identifies superior-quality wheat, Paris Halles, setier. These are not table-cell transcriptions; no original mercuriale or Hoffman workbook cell was verified. The units retained here are the source’s nominal LT per Paris setier, and the index assumes the same physical and quality convention throughout. **Tier D, provisional benchmark only**, because primary source inputs, exact annualization and measurement have not been checked. A credible reconstruction after review might earn B for the specific market price, C for a reconstructed proxy; not an A CPI.

| Year | Original value (French notation) | Nominal LT/setier | Conditional LT/hL at 156 L (not approved) | Index, 1700=100 | Source |
|---:|---:|---:|---:|---:|---|
| 1640 | 11,94 | 11.94 | 7.653846 | 54.272727 | B p. 35 |
| 1700 | 22 | 22.00 | 14.102564 | 100.000000 | B p. 35 |
| 1707 | 8,32 | 8.32 | 5.333333 | 37.818182 | B p. 35 |
| 1726 | 26,63 | 26.63 | 17.070513 | 121.045455 | B p. 35 |

Derived index denominator explicitly P(1700) = 22 LT/setier. Index(t) = 100 × P(t)/22. Example: 100/22 = 4.54545 setiers in 1700; same nominally defined quantity in 1726 costs 100 × 26.63/22 = **121.04545 LT**, +21.04545%. In 1707, 100 × 8.32/22 = **37.81818 LT**, −62.18182%. The 1640→1700 comparison gives 184.25461 LT per 100 starting LT, conditional on unchanged measure and quality. None is a broad purchasing-power estimate. Annual volatility is plausible, not proof of the quoted annual values; these comparisons cannot establish a continuous time series.

Spreadsheet-ready CSV (UTF-8; decimal point; conditional volume column intentionally named; original quotations above apply to each row):

```csv
calendar_year,place,commodity,grade,transaction_basis,currency,native_measure,nominal_price,conditional_LT_per_hL_156L,index_1700_100,source,locator,tier,public_release
1640,Paris Halles,wheat,superior,market_annual_reconstruction,LT,setier,11.94,7.653846,54.272727,B,p35,D,hold
1700,Paris Halles,wheat,superior,market_annual_reconstruction,LT,setier,22,14.102564,100,B,p35,D,hold
1707,Paris Halles,wheat,superior,market_annual_reconstruction,LT,setier,8.32,5.333333,37.818182,B,p35,D,hold
1726,Paris Halles,wheat,superior,market_annual_reconstruction,LT,setier,26.63,17.070513,121.045455,B,p35,D,hold
```

### 5.2 Annual matched window — failure recorded, not estimated

Provisional retrieval target chosen by the researcher: **1615–1624**, ten inclusive years, because it straddles the division of MM’s two volumes and is within the archival 1615–1643 period identified by d’Avenel. A and H native Paris row coverage, the requested D volume’s specific Paris observations, and independent institutional years all remain unknown. This is an audit target, not evidence of an overlap. No ratio is calculable and no matching year is verified.

```csv
year,H_LT_per_setier,D_LT_per_setier,A_LT_per_setier,institution_LT_per_setier,A_over_H,D_over_H,institution_over_H,status
1615,,,,,,,,not_verified
1616,,,,,,,,not_verified
1617,,,,,,,,not_verified
1618,,,,,,,,not_verified
1619,,,,,,,,not_verified
1620,,,,,,,,not_verified
1621,,,,,,,,not_verified
1622,,,,,,,,not_verified
1623,,,,,,,,not_verified
1624,,,,,,,,not_verified
```

For an alternative window around B’s known dates, 1700–1726 inclusive has 27 candidate years and only three B values recovered. Missing B observations in this report: 1701–1706 and 1708–1725 (24 years). All 27 years lack verified matched A/H/D and institutional rows. Missing means not retrieved in this investigation, not absent in the original source. Across the entire 1600–1750 interval (151 years inclusive), only 4 dated wheat values were recovered from B; 147 years remain untranscribed here; zero years meet the requested multi-source annual verification.

Once retrieved, match same commodity/grade/locality/currency/measure/annual period. Define H as provisional comparison denominator only if its row is comparable; then discrepancy A versus H (%) = 100 × (A/H − 1), D versus H similarly. Institutional premium = 100 × (institution/H − 1). Compare each source's own endpoint indices using a common base year; distinguish systematic level differences from growth differences. Record both signed and absolute discrepancies, median and maximum, archive independence flags, sample count and missing years. No discrepancy statistic can presently be calculated. Do not treat a blank as zero or a disagreement of decadal proxies as an annual independent discrepancy.

### 5.3 Existing basket: published decadal benchmarks, image-checked

HP Table 4A and 4B, printed pp. 344 and 345 (PDF zero-based pages 22 and 23), read directly from screenshots. Table 4B base = 1750–1759 = 1.00, not 1750 alone. Table 4A commodity entries are relative to the urban cost of living, not nominal prices. HP table note identifies “Prices are decennial averages of available data”. Other years in the publication are not transcribed here. Original index entries below are dimensionless, not LT or silver/kg; normalized columns are arithmetic. The 1750s row is the source reference period and extends outside the requested endpoint 1750; it is not used as an in-scope single-year comparison.

| Native decade | Table 4B urban worker (1764 weights), nominal basket index | Table 4B elite (1788 weights), nominal basket index | Table 4A other grain, relative index | Derived implicit grain nominal index = worker × other grain |
|---|---:|---:|---:|---:|
| 1600–1609 | 1.06 | 1.23 | 1.16 | 1.2296 |
| 1650–1659 | 1.32 | 1.18 | 1.32 | 1.7424 |
| 1700–1709 | 1.01 | 1.00 | 1.23 | 1.2423 |
| 1750–1759 | 1.00 | 1.00 | 1.00 | 1.0000 |

Source and locator for every row: HP Table 4B p. 345, urban worker and elite columns; Table 4A p. 344, other grain column. The product is derived from rounded published figures; 4 decimal places are arithmetic, not historical precision. The underlying price proxy is wheat; this is not a separate observation of grain prices. Proposed tier C for reconstruction as a benchmark, D if repurposed as a Paris household proxy (not recommended). No public series reuse granted.

```csv
period_start,period_end,base_period,urban_worker_index,elite_index,other_grain_relative_to_urban,derived_grain_nominal_index,source,locator,tier,public_release
1600,1609,1750-1759,1.06,1.23,1.16,1.2296,HP,Tables4A-4B pp344-345,C,hold
1650,1659,1750-1759,1.32,1.18,1.32,1.7424,HP,Tables4A-4B pp344-345,C,hold
1700,1709,1750-1759,1.01,1.00,1.23,1.2423,HP,Tables4A-4B pp344-345,C,hold
1750,1759,1750-1759,1.00,1.00,1.00,1.0000,HP,Tables4A-4B pp344-345,C,hold
```

Illustration, 1650s→1700s, 100 units starting nominal LT purchasing power under each reconstructed index:

| Measure | Formula | Equivalent LT | Change |
|---|---|---:|---:|
| Urban worker basket | 100 × 1.01 / 1.32 | 76.52 | −23.48% |
| Elite basket | 100 × 1.00 / 1.18 | 84.75 | −15.25% |
| Implicit wheat proxy | 100 × 1.2423 / 1.7424 | 71.30 | −28.70% |

The elite and worker results differ by 8.23 LT per 100 initial LT, or 10.75% relative to the worker result; the implicit grain result is about 6.82% below the worker result. These are **basket sensitivities**, not independently matched source discrepancies. The comparisons are between decade levels, not individual years 1650 and 1700. Do not combine this result with B’s 1700 point to produce a conversion across decades or across sources.

### 5.4 Can the basket support broader comparison?

HP constructs class-specific cost-of-living measures using expenditure shares (geometric/Cobb–Douglas aggregation). Table 1, p. 328, and Table 4 source notes (pp. 345–346; p. 346 text only) provide the following limitations:

| Item | Underlying evidence or proxy | Risk to Paris scope |
|---|---|---|
| Bread, other grain, residual food | Wheat from Baulant before 1790; pre-1750 bread spliced | Multiple categories driven by one market commodity; not distinct independent retail prices |
| Beef | D vol. IV p. 586, broad 25-year averages before 1790 | National/period aggregation, little annual Paris information |
| Stockings, shoes | D vol. IV pp. 596–597, similar long-period averages | Product quality and location vary; imputed timing |
| Wine | Before 1620 D vol. IV pp. 181–241 Paris-area retail; from 1620 Lachiver’s Argenteuil wholesale series with certain taxes but not Paris entry tax | Transaction and fiscal seam; not uninterrupted Paris retail |
| Butter | Hauser pp. 136–138, plus Baulant-related material | Check retail scope and duplication |
| Wood, candles | D vol. V pp. 467–793 and 436–448, among other sources | Physical measures, quality and transaction shifts |
| Housing/services | Institutional lease records, servants' wages proxies | Different consumers and expenditure definitions |
| Weights | Urban worker 1764 Abbeville budget; elite 1788 Saulx-Tavannes budget/assumptions | Not contemporary representative Paris household weights for every decade |

A documented class-specific historical cost-of-living benchmark is supportable at published decadal points, but no annual broad Paris consumer price index is established. Decadal smoothing, imputation, missing data, differing diets and non-Paris components make it unsuitable as general France CPI. If H workbook later supplies annual indices, first establish what is observed versus imputed and whether the paper’s basket version matches. Preserve basket definitions and base periods rather than choosing weights to make the sources agree.

## 6. Comparison with the app and recommended integration disposition

Baseline supplied by the task owner, not checked against a pinned repository commit:

| Period | Current result / coverage | Research comparison | Difference / disposition |
|---|---|---|---|
| 1700 | 7.264 g fine silver/LT; 100 LT = £6.5233 by metal | 1700 wheat quote 22 LT/setier (B) | Different quantity and method; numerical discrepancy not meaningful. No change to metal rate. |
| 1700→1726 | No dedicated early LT price series | 121.05 LT per 100 starting LT by B’s wheat quote | New candidate local commodity benchmark only. No prior domestic price result to compare; cannot calculate percentage error against app. |
| 1650s→1700s | No dedicated early LT price series | HP basket equivalents 76.52 or 84.75 LT, depending on weights | Decade benchmarks; do not map to year pins or generic CPI. |
| 1600–1750 | 151 calendar years in requested scope | Four secondary wheat years; three in-scope basket decades, plus a reference decade extending past 1750 | Newly approved annual app observations: **0**; matched years: **0**. |

S2 remains incomplete: no direct `static/data/core/history.json` commit/annual baseline inspection performed in this pass. The supplied metal benchmark is not a price baseline. No change to lineage or market FX is proposed; commercial bills deliberately excluded.

Recommended next integration, only after verification and rights approval:

* Represent Paris wheat as a local commodity series distinct from `history.cpi` for France and from bullion. Consider the existing `wheat` method (F9), with explicit city and commodity metadata (R-055 / spec Q1); check actual current schema with the implementation agent. No exact patch or `AnnualSeries` entry is authorized by this report.
* Store original LT/setier separately from any LT/hL conversion. Use `null` for missing raw data; do not apply generic CPI interpolation to annual grain quotes. If unit equivalence remains unresolved, allow only same-source, same-measure comparisons with documented stability; otherwise leave the result unavailable.
* Suggested explanatory text: “Paris, high-grade wheat at the Halles; reconstructed market prices, not the cost of living. Local purchasing power in this commodity can move differently from the value of silver.” Display source years, original units and tier for each input.
* Add a test for the endpoint formula only after the two source rows are verified: 100 LT at 1700 → LT at 1726, commodity method, candidate 121.0454545; inverse should recover 100. This is not a golden reference yet. Check that selecting the metal method still returns the supplied 1700 metal benchmark (at the same data version) and that absence of a local series does not silently substitute France CPI. No tolerance is justified until matched discrepancies are calculated.
* If a broad basket is ultimately released, label population, city/region proxy, time period and weights; do not override or relabel the bullion path. A user seeing 121 LT as a local wheat equivalent and £6.5233 by silver is seeing answers to different questions. Neither correct figure validates the other.

## 7. Exact retrieval requests and outstanding verification

1. **Download (manual step):** https://gpih.ucdavis.edu/files/Paris_1380-1870.xls from https://gpih.ucdavis.edu/Datafilelist.htm → `.cache/sources/gpih/Paris_1380-1870.xls`. The direct workbook retrieval failed. Obtain the complete unmodified workbook, including notes/hidden sheets, cell formulas, currency and measure headers, publication references and copyright notice. List each Paris commodity/basket tab, first/last non-null observations, exact dates and cell coordinates for 1600–1750; request written permission for the exact release. Check Hoffman (1996) pp. 337–338 for wheat corrections.
2. **Download (manual step):** D vol. II https://books.google.com/books?id=R5cD3MBq748C → `.cache/books/davenel-1894-v2.pdf` (original Lyon copy or equivalent original edition). Google download returned a CAPTCHA; individual page images not accessible. Request title/edition pages, pp. 1ff (general methods), 413–661 (wheat table and legends, isolating Paris entries from other locations), 842–881 (bread), 901–908 (annual grain averages and notes). Check exact table ends against the actual copy. Also request vols. IV pp. 181–241, 586, 596–597 and V pp. 436–448, 467–793 with title pages and legends, as identified by HP, rather than assuming all prices are local. Gallica or a holding library may supply scans; cite the actual stable permalink and holding terms. Alternative Google Books records to investigate: https://books.google.com/books?id=JXreS3vJrSkC and https://books.google.com/books?id=hQdXT-OBdm4C (edition/page matching not verified).
3. **Download (manual step):** A original and migrated deposits https://doi.org/10.17026/DANS-ZSU-XAVF ; https://doi.org/10.34894/IPVXMW ; https://hdl.handle.net/10622/3SV0BO → `.cache/sources/allen-unger/<deposit-version>/`. Request complete commodities, currencies, measures and description files, original Paris rows and associated archive/source dictionary, licence statement and checksum. The exact current filenames/column headers could not be read and should not be guessed. A possible migrated IISH DOI https://doi.org/10.80227/PDVNL/UICDQY was located through https://whatitcostbackthen.com/sources (third-party lead; not verified against the deposit, do not substitute the derivative website). Compare both legacy and migrated versions for changed values/licence; if the app already has a cached CC0 copy, recover its original provenance and verify actual Paris rows there.
4. **Download (manual step):** M https://www.persee.fr/doc/ahess_0395-2649_1968_num_23_3_421930 → `.cache/books/baulant-1968.pdf`, especially pp. 520–540, annual table pp. 538–539 and notes; source text was partly accessible, table images were not. MM I 1600–1620 pages plus method, and II 1621–1624 pages plus method and p. 157 Table I (locator lead), via EHESS or library. Request actual AN KK 962–1001 mercuriale folios, specifically KK 986–991 for 1615–1643 and KK 987 detail, with folio dates and measure convention. Do not use OCR as authority for numeric cells.
5. **Download (manual step):** E UKDS study 3098: https://doc.ukdataservice.ac.uk/doc/3098/mrdoc/pdf/guide.pdf → request `g098ind7.tab` (178 harvest-year records, end-year 1521–1698; 1600/01 = 1601), `g098ind9.tab` (358 calendar-year records 1431–1788, derived from M pp. 538–539), and `g098ind8.tab` (1701–1817, mixed geography: France averages 1701–1755 and 1791–1817; Paris 1756–1790). Those are guide descriptions, not verified observations. Only the calendar-year Paris series is a potential direct join; harvest and national series cannot be treated as Paris calendar-year data. Obtain the actual data access agreement.
6. **Independent institution search:** Archives nationales H3 2445, H3 2552/A, H3 2785/59-62-65 as printed in A description; obtain finding aid and account folios for 1615–1624, determine whether actual wheat purchases exist and which are Paris. If the first continuous in-scope ten-year purchase run is elsewhere in 1600–1750, use that window instead and preserve selection reasoning. Request each item’s date, amount, quantity, grade, supplier and payment/tariff basis; compare at least two readers’ transcriptions. If no run, report actual matched isolated years rather than a synthesized decade.
7. **Hauser lead:** Hauser, H. (1936). *Recherches et documents sur l’histoire des prix en France de 1500 à 1800*. Paris. BnF collective catalogue https://ccfr.bnf.fr/portailccfr/ark%3A/16871/0014846331 . Request pp. 173–177 (Paris wheat lead), pp. 135–145 (retail/butter/candles leads), table headings and source notes. Secondary references located at https://www.nuffield.ox.ac.uk/Users/Studer/Studer%20JEH.pdf (Studer, 2008) and https://www.lse.ac.uk/Economic-History/Assets/Documents/WorkingPapers/Economic-History/2009/WP129.pdf suggest Paris wheat periods, but are not evidence of the exact A row span. Verify Hauser’s original archival series before claiming independence.
8. For HP page 346 and B p. 35, retain actual page images when acquired, even though this report used their text. For original printed tables, perform image-based dual transcription, including header, footnotes and unit legends. The report’s only image-checked numeric printed tables are HP 4A/4B.

## 8. Early and Revolutionary seams — leads only

* GPIH Paris catalogue starts 1380; M begins 1431, and B distinguishes 1479–1519 Saint-Martin observations from later seasonal means. I records institutional prices into 1600 and a late-sixteenth-century setier change. Separate native series, do not manufacture annual continuity from the livre’s 1258 metal starting date.
* GPIH also lists Poynder’s Paris monthly Halles series, 1549–1698; likely another mercuriale derivative, workbook not read. Useful calendar versus crop-year check, not independent by default.
* After 1698, check the specific Paris source transition in M and B rather than assuming the mercuriale cadence continues unchanged. ESFDB national-price file is not Paris before 1756.
* B identifies Husson for Paris 1789–1800: Husson, A. (1875), *Les consommations de Paris* (edition/price-table locator to verify). Obtain the underlying table and verify payment medium (specie, assignats, accounting units), dates and grain measures. No conversion across the Revolution is proposed. The change to the franc does not prove equivalence of prices paid in paper or specie. Strasbourg 1801–1814 in B must not be joined as Paris.

## 9. Search record, blockers, and handoff checklist

Searches performed across GPIH datafile list and direct XLS; IISH old handle and data description; DANS legacy and migrated DOI/metadata mirrors; Google Books original d’Avenel volume and download; Gallica conditions and original volume search; Persée Baulant articles and page IDs; EHESS catalogue; ESFDB UKDS guide; B and HP publisher/author PDFs; French terms `mercuriale Paris froment setier`, `prix blé Paris 1615 1643 d'Avenel`, and archival/institutional price leads. Container direct network retrieval unavailable. Several PDF screenshot attempts failed; no OCR used to fill printed-table cells. A successful screenshot of HP pp. 344–345 supplies the only verified printed numerical tables. Search-index metadata and contents pages are explicitly not treated as downloaded datasets. This is a targeted search, not an exhaustive survey of archives.

Decisions made without explicit user selection: choose high-grade Halles wheat; choose 1615–1624 only as a retrieval target; choose 1700 as the denominator for the four B observations because it is the user’s baseline date; use 1650s→1700s for the published basket illustration; keep 156 L calculations conditional; exclude all unmatched annual values from app proposals. These choices can be changed without altering the underlying reported observations.

Acceptance against protocol S1–S5 and the user's first assignment:

| Requirement | Status |
|---|---|
| Three-source inventory and distinct reuse verdict | Partial: all three addressed, exact workbook/data version licences and original table rights outstanding |
| Native coverage, original currency, grade, transaction basis and table/cell evidence | Partial: B/HP verified as described; H/A cells and original D observations unavailable |
| Image-check original printed tables | Not met for D/M; met for HP only |
| Ten-year matched annual run and independent institution/retail comparator | Not met; zero verified matched annual years; 10-year audit target explicitly null |
| Normalized observations and representative conversion | Partial: four secondary nominal quotes and derived ratios; conditional volume only; three published in-scope decade indices |
| Cross-check against app, independent source and numerical discrepancies | Partial: supplied baseline described, no pinned commit, no matched source discrepancy available |
| Broader basket disposition and early/Revolution seam leads | Met as feasibility assessment, no annual regional CPI approved |
| Proposed tiers and explicit gaps | Met for reported candidates; none ready to ship |
| Portable report/handoff | Single self-contained Markdown file per user request; no separate HANDOFF.md or repository commit made |

**Handoff:** first obtain H/A raw files and D/M page images, then resolve source IDs and independent institution availability; only afterward choose a verified common window and recompute concordance. Retain the report as untriaged evidence. If no independent purchase run or permission is available, preserve the local market reconstruction as a benchmark and leave public annual conversion unresolved. Do not mark R-046 done.
