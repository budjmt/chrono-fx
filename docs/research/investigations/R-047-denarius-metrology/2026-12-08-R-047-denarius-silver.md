---
task: R-047
source: ChatGPT (GPT-6.2)
received: 2026-12-08
status: untriaged
scope: pilot, 64–100 CE
---

# R-047: The Roman denarius’s silver, 64–100 CE

Research report for ChronoFX, 2026-12-08. **Disposition: partial handoff; no production changes recommended yet.** The supplied task narrows the older BACKLOG.md R-047 entry (64–300 CE) to a pilot. The five supplied app anchors supersede the older backlog description for comparison purposes; the deployed JSON, exact source expression and commit could not be independently retrieved. No repository writes made. Recommended incoming path: `docs/research/incoming/2026-12-08-R-047-denarius-silver.md`.

Conventions: all dates CE; mass in grams per physical denarius. Ag = elemental silver; bullion = Ag+Au+Pb+Bi in the Butcher–Ponting convention. NA = unavailable/not verified, not zero. Derived figures are arithmetic in this report, not quoted measurements. Image-checked means the printed page itself was seen. Tiers A–E follow spec §6.3. The numerical standard benchmarks below are C as approximate historical standards, not new fine-Ag anchors; the unverified specimen transcriptions are check-only (D pending page verification). A verified scholarly sample summary can be B as evidence of those particular coins, but not A, and the app's deep-history metal conversion remains E under the supplied specification.

## 1. Headline findings

1. Butcher and Ponting's original **Appendix 1, p. 701** is publicly visible as a publisher-supplied page image. It distinguishes Nero's first 80% standard and final 90% standard, Galba and early Otho (90%), late Otho and Vitellius (80%), the Flavians before Domitian's reform (80%), Domitian's 82–85 restoration (100% nominal bullion), 85–96 (90%), Nerva (two weights) and early Trajan (90%). Peripheral mints are expressly excluded. These figures are approximate standards, not per-coin elemental assays. Do not replace the shipped series with them directly.
2. The authors' original specimen dataset is located: **Ponting & Butcher (2015), ADS DOI 10.5284/1035238**, with individual elemental measurements, catalogue IDs, mint, donor, hoard and corrosion comments. It is the most valuable route to more detailed values. The download could not be retrieved in this environment. The documentation warns that mass is recorded only for certain specimens, so a complete matched Ag/mass register is not guaranteed even after download. Its bespoke reuse terms require clarification for public app distribution.
3. A genuinely separate laboratory/sample programme exists: **Woytek et al. (2007), Rodrigues et al. (2011)**, market-acquired Vienna project specimens. It confirms the early Trajan/Nerva standard and a reform at COS III, 100 CE, not 107. The two papers reuse the same specimens; count them once. For 100 CE the four 2007 table-text pairs give a provisional mean of **2.562 g Ag**, versus the app's 2.66 (−0.098 g, −3.69%, −9.82 g for 100 denarii). The printed specimen table was not visually accessible, so this is a benchmark awaiting image verification, not a replacement. The paper's sample is not a random circulation sample.
4. Otho's 26 core assays and separate weight evidence give a much finer issue classification; a bulk-bullion rather than elemental-silver series is printed in the article's narrative. The apparent debasement is robust even after corrosion screening. The 2009 study, first-century overview and ADS deposit belong to the shipped Ponting family, not independent replications.
5. The biggest missing distinctions in the supplied broad anchors are late Nero, Galba, early Otho, and provincial mints; the 69 CE and 85 CE boundaries mix different issues. Domitian's nominal 100% bullion at 3.55 g is 0.31 g above the app's 3.24, but this does not establish a 0.31 g fine-silver error without elemental Ag and matched weights.
6. Duncan-Jones's 103 denarii per pound is not cleared for use as fine silver. The original p. 227 table is inaccessible; a thesis cites both 103 and a target of 3.36 g, which cannot be the same direct quotient for a 325 g pound. This is a definition problem rather than evidence of a different observed fine content.

## 2. Sources and reuse inventory

All URLs consulted on 2026-12-08 unless labelled a lead. Access to text/preview does not imply permission to republish a dataset. No PDFs or workbooks retained in the repository.

| Key | Reference and locator | Access / licence | Use |
|---|---|---|---|
| BP15 | Butcher, K., & Ponting, M. (2015). *The Metallurgy of Roman Silver Coinage: From the Reform of Nero to the Reform of Trajan*. Cambridge University Press. ISBN 9781107027121. https://doi.org/10.1017/CBO9781139225274 ; Appendix 1 https://doi.org/10.1017/CBO9781139225274.027 | Publisher dates print 2015 (sometimes cited 2014). Appendix p. 701 image read; remainder restricted. No open reuse licence verified. | Check only; short factual cells and calculated benchmarks. |
| BP11 | Butcher, K., & Ponting, M. (2011). The denarius in the first century. In N. Holmes (Ed.), *Proceedings of the XIV International Numismatic Congress*, pp. 557–568. International Numismatic Council. ISBN 9781907427176. https://wrap.warwick.ac.uk/id/eprint/48165/ ; full author-hosted paper https://warwick.ac.uk/fac/arts/classics/intranets/staff/butcher/publications/butcher_ponting_complete.pdf | Text read; images of pp. 562, 565 seen; other screenshots attempted and failed. Warwick dates 2011; ADS/Liverpool cite 2012. No redistribution grant verified. | Same-family evidence. |
| BP05 | Butcher, K., & Ponting, M. (2005). The Roman denarius under the Julio-Claudian emperors: Mints, metallurgy and technology. *Oxford Journal of Archaeology*, 24(2), 163–197. https://doi.org/10.1111/j.1468-0092.2005.00231.x ; https://wrap.warwick.ac.uk/id/eprint/37877/ | Abstract read; text mirror located; printed Table 1 pp. 175ff not image-checked. No open licence confirmed. | Same family; 78 Julio-Claudian denarii total (not 78 post-reform Nero coins). |
| BPM09 | Butcher, K., Ponting, M., & Muona, J. (2009). The denarii of Otho: A stylistic and compositional study. *Rivista Italiana di Numismatica*, 110. https://www.forumancientcoins.com/articles/10Butcher-Ponting-Muona.pdf | Accessible text, page screenshots failed. Linked copy headed pp. 291–310; BP11 and ADS bibliography cite 297–316. Use printed pages in linked copy here, confirm final edition pagination. No open reuse grant seen. | Same-family original assays and separate metrology. |
| ADS15 | Ponting, M., & Butcher, K. (2015). *Analysis of Roman Silver coins, Augustus to the reform of Trajan (27 BC – AD 100)* [Data set]. Archaeology Data Service. https://doi.org/10.5284/1035238 ; https://archaeologydataservice.ac.uk/archives/view/coins_lt_2005/downloads.cfm | Metadata and methods read; workbook not fetched. Copyright depositors; ADS bespoke terms, see §7. | Conditional; not yet cleared to ship. |
| WPB23 | Wood, J. R., Ponting, M., & Butcher, K. (2023). Mints not mines: A macroscale investigation of Roman silver coinage. *Internet Archaeology*, 61. https://intarch.ac.uk/journal/issue61/10/full-text.html | Full text §3.2 read. Reuses ADS15; no separate permission assumed for underlying data. | Check, not independent. |
| W07 | Woytek, B. E., Uhlir, K., Alram, M., Schreiner, M., & Griesser, M. (2007). The denarius under Trajan: New metallurgical analyses. *The Numismatic Chronicle*, 167, 147–163. https://www.jstor.org/stable/42666937 ; readable text mirror https://www.academia.edu/144314250/The_Denarius_under_Trajan_New_Metallurgical_Analyses | Table 1 text pp. 158–159 read; original page images unavailable. JSTOR terms; no open licence verified for article. | Independent of ADS family; provisional exact-pair benchmarks only. |
| R11 | Rodrigues, M., Cappa, F., Schreiner, M., Ferloni, P., Radtke, M., Reinholz, U., Woytek, B., & Alram, M. (2011). Further metallurgical analyses on silver coins of Trajan (AD 98–117). *Journal of Analytical Atomic Spectrometry*, 26, 984–991. https://doi.org/10.1039/C0JA00252F ; author deposit https://doi.org/10.5281/zenodo.7997691 | Text read, screenshots failed. Zenodo rights field CC BY 4.0; PDF printed RSC copyright 2011. Confirm authority/scope before reusing figures; cite both. | Independent relative to BP; follow-up on W07 coins, not a new population. |
| W76 | Walker, D. R. (1976). *The Metrology of the Roman Silver Coinage, Part I: From Augustus to Domitian*. BAR Supplementary Series 5. Oxford. ISBN 0904531376. https://books.google.com/books/about/The_Metrology_of_the_Roman_Silver_Coinag.html?id=KXYHxQEACAAJ ; Part II, *From Nerva to Commodus*, BAR 22, https://books.google.com/books/about/The_Metrology_of_the_Roman_Silver_Coinag.html?id=Ktwa0gEACAAJ | Bibliographic records, not original tables; copyright/no open terms found. | Independent historical surface-analysis benchmark only. |
| DJ94 | Duncan-Jones, R. (1994). *Money and Government in the Roman Empire*. Cambridge University Press, ch. 15, pp. 213–237, table 15.6 p. 227. https://doi.org/10.1017/CBO9780511552632.016 | Chapter landing page, not table. Copyright/no open reuse found. | Check only; denominator unresolved. |
| RB24 | Ross, J., & Bettenay, L. (2024; online 2023). Gold and silver: Relative values in the ancient past. *Cambridge Archaeological Journal*, 34, 403–420. https://doi.org/10.1017/S0959774323000355 | Article located, supplied workbook fetch failed. Workbook-specific licence not established. | Concordance only; not independent of BP15 for specified rows. |

## 3. Main register: reconstructed mainstream mint standards (image-checked)

**Source:** BP15 Appendix 1 p. 701, publisher page image: https://static.cambridge.org/content/id/urn%3Acambridge.org%3Aid%3Abook%3A9781139225274/resource/name/firstPage-9781139225274apx1_p701-703_CBO.jpg . The caption explicitly states: “All figures are approximate.” It excludes peripheral issues. Column names are Weight, Fineness, Weight of silver. The source-family convention is bullion, not chemically pure Ag (see BP11 p. 557; BPM09 p. 301; ADS15 definitions). The numbers below are factual cells selected from that page. Do not treat a reconstructed target or rounded product as a law or as a measured mean. BP15 may use more detailed definitions elsewhere; obtain chapters to verify. All rows are physical denarii, mainstream Rome issues, inferred mint standards (not legal enactments); N for the assays underlying the estimates is not given on p. 701. `Ag` is NA throughout this table; the last numeric column is the authors' printed approximate silver weight, NOT a verified fine-Ag amount. Tier C check-only across table, same-family. Difference calculations follow in §5.

| Issue/date as printed | Gross target g | Nominal fineness | Printed silver-weight g | Disposition |
|---|---:|---:|---:|---|
| Nero first standard, 64–68 | 3.45 | 80% | 2.76 | Existing broad period; distinguish revised issue. |
| Nero revised standard, 68 | 3.45 | 90% | 3.11 | New issue distinction, same assay family. |
| Galba, 68–69 | 3.45 | 90% | 3.11 | Split from Nero/69–81; Rome only. |
| Otho, 69 | 3.45 | 90% | 3.11 | Issues 1–2; see BPM09. |
| Otho post-reform, 69 | 3.4 | 80% | 2.72 | Issue 3 PONT MAX; see BPM09. |
| Vitellius, 69 | 3.45 | 80% | 2.76 | Rome; distinguish western issues. |
| Vespasian, 69–79 | 3.4 | 80% | 2.72 | Rome; peripheral coins separate. |
| Titus, 79–81 | 3.45 | 80% | 2.76 | Existing regime; modest target weight distinction. |
| Domitian pre-reform, 81–82 | 3.4 | 80% | 2.72 | Separate pre-reform from the restoration. |
| Domitian post-reform I, 82–85 | 3.55 | 100% | 3.55 | Restoration to nominal pure bullion, not pure Ag. |
| Domitian post-reform II, 85–96 | 3.45 | 90% | 3.11 | Existing late Domitian interval; transition ambiguous. |
| Nerva, 96 | 3.45 | 90% | 3.11 | New weight distinction; needs specimen crosswalk. |
| Nerva, 97–98 | 3.3 | 90% | 2.97 | Near supplied anchor; W07 sample is 97 only. |
| Trajan pre-reform, 98–99 | 3.4 | 90% | 3.06 | Independent fineness confirmation in W07/R11. |

The 90% rows with gross 3.45 g yield 3.105 g before rounding (printed 3.11). Other products match the printed precision. The original p. 701 ends at 98–99; do not invent the p. 702 row for 100. R11 p. 986 independently reports the 80% standard for 100; the gross standard remains a separate question.

### 3.1 Reign and mint register: assay coverage and exclusions

Each line below concerns denarii, not provincial tetradrachms or drachms. All BP-family analytical lines use drilled core sampling, AAS for Ag/Cu and ICP-AES for trace elements (BP11 p. 557, ADS15 Methods). Reported fineness in BP11 figures is bullion wt%, and the values below are therefore not usable as Ag%. The standard gross masses for the central issues are in §3; they are not paired specimen masses. NA in this register means no verified issue-level count, gross weight, or elemental fine mass found. Where only a plotted range is available it is qualitative or approximate, not a new observation.

| Date / authority | Mint / issue | Sample count and selection | Fineness evidence and locator | Gross / fine Ag and disposition |
|---|---|---|---|---|
| 64 Nero | Rome, first post-reform issue MacDowall 1a | n=1; selection unspecified in overview | BP11 p. 561 n. 1: about 97% bullion | NA/NA. Single exceptional specimen; no new standard. |
| 64–68 Nero | Rome, main post-reform issues | n NA; BP05 total 78 across Julio-Claudians, not this subgroup | BP11 pp. 561–562, Fig. 3, about 80% | See standard above; retain broad app anchor pending matching BP05/ADS individual rows. |
| 68 Nero | Rome, MacDowall 3b | n NA; late substantial issue | BP11 p. 562, approximately 90% | NA paired; separate issue within 68, not all coins of 68. |
| 68–69 Galba | Rome | n NA; museum/collection sample | BP11 p. 562 Fig. 5 (image-checked): ordinary cluster about 89–90%; low outlier ~57%, high ~92% | NA paired; separate Rome regime. Low assay may be irregular, do not automatically discard. |
| 68–69 Galba | traditionally Gaul and Spain | n NA | BP11 p. 562 Fig. 5: Gaul roughly 96–99%, Spain ~98–99%, lower outlier ~95% | NA/NA; separate peripheral benchmark, not a Rome anchor. Mint assignment provisional. |
| 68–69 anonymous | western mints, some associated with Galba/Vitellius | n NA | BP11 p. 562, frequent very fine bullion; plated and heavily debased specimens also observed | NA/NA; preserve anonymous attribution and irregular category. |
| 69 Otho | Rome, issue 1a/1b | n=11, BPM09 catalogue nos. 1–11 | 91.6% raw bullion; 89.6% screened | Separate metrology and assay populations, §4.1. |
| 69 Otho | Rome, issue 2 | n=8, nos. 12–19 | 91.7% raw bullion; 90.1% screened | Separate metrology; §4.1. |
| 69 Otho | Rome, issue 3 PONT MAX | n=7, nos. 20–26 | 85.4% raw bullion; 82.9% screened | Separate metrology; §4.1. |
| 69 Vitellius | Rome | n NA | BP11 pp. 563–564, Figs. 7–8: about 80% | NA paired; approximately represented by supplied 69–81 anchor. |
| 69 Vitellius | Lyon, Spain (traditional) | n NA | BP11 p. 564 Fig. 7: higher than Rome; p. 562 discussion, often very fine | NA/NA; no numerical anchor. |
| 69–79 Vespasian | Rome, dated issues | n NA | BP11 pp. 563–564 Fig. 8: about 80%, not new debasement by Vespasian | NA paired; retain. |
| 69–79 Vespasian | Lyon and Spanish mint(s) | n NA; Fig. 9 shows sparse plotted points | BP11 p. 565, western denarii ~92–96% | NA/NA, mint-specific only. |
| 69–79 Vespasian | Antioch / Syria | n NA | BP11 p. 565 prose suggests high fineness, but image Fig. 9 also shows points ~76–98%; not a uniform high standard | NA/NA; resolve attribution and issue from ADS, do not assign western standard. |
| 69–79 Vespasian | so-called Illyricum | n NA | BP11 p. 565 Fig. 9, near fine bullion | NA/NA; traditional attribution, not secure. |
| 69–79 Vespasian | Ephesus Φ/EPHE | n=7 in prose subset; graph includes additional Ephesian points | BP11 p. 565, as low as ~45%, variable; plot spans ~45–95% | NA/NA; not enough to infer a common mint standard. |
| 69–79 Vespasian | O mint (possibly Ephesus) | n NA | BP11 p. 565 Fig. 9, near 80% | NA/NA; unresolved mint identity; preserve O mint label. |
| 69–79 Vespasian | uncertain groups UG3 and UG5 | n NA | BP11 p. 565 Fig. 9; caption RIC II 1348–1364 / 1380–1389; high bullion | NA/NA; no confident mint assignment. |
| 79–81 Titus | Rome | n NA | BP11 p. 566, about 80% | NA paired; retain supplied interval, not independent. |
| 81–82 Domitian | Rome, pre-reform | n NA | BP11 p. 566, about 80% | NA paired; 82 is mixed issue year. |
| 82–85 Domitian | Rome, restoration | n NA; low-output phase, at least one worked sheet/plate flan | BP11 p. 566 Fig. 10; effectively pure bullion, not 100% Ag | NA paired; existing restoration period; important weight disagreement to resolve. |
| 85–96 Domitian | Rome, second reform | n NA | BP11 p. 566: reduction during 85–86 to ~90% | NA paired; 85 transition not an annual average. |
| 96 Nerva | Rome | n NA | BP15 p. 701, 90% nominal; no independent 96 specimen identified | NA paired; keep as separate reconstructed weight, do not impute W07. |
| 97–98 Nerva | Rome | BP n NA; W07 independent n=3 all dated 97 | BP15 p. 701; W07 p. 158 nos. 1–3; R11 p. 986 mean ~88% Ag | Independent 97 benchmark §4.2. No 98 Nerva observation identified. |
| 98–99 Trajan | Rome, COS II, issues 1–3 | W07 n=8 independent market coins; BP n NA | W07 p. 158; R11 p. 986 ~88% Ag | §4.2 paired results; separate issue dates. |
| 100 Trajan | Rome COS III | W07 n=4 independent market coins | W07 p. 159 nos. 12–15; R11 p. 986 80% standard | §4.2 paired results; retain 100 date; provisional alternative. |

BP11 p. 562 and p. 565 were visually checked, other figure pages not verified by screenshot. Counts are not inferred from overlapping plot markers. The western/Asian mint data are new detail relative to the broad supplied model, not demonstrably new coins beyond the Ponting research family. The ADS workbook is necessary to count them.

## 4. Primary assay benchmarks

### 4.1 Otho, 69 CE: same family, independent weight measurements within the study

BPM09 printed pp. 298–300 catalogue lists the 26 selected coins: Muona collection, Winterthur, Manchester and hoard specimens (Shapwick, Laurence Weston). Counts by catalogue groups are 11, 8, 7. Assay technique: drilled edge, AAS/ICP-AES; three sectioned coins M16, M19, M23 for structural investigation. Pp. 302–304 give numerical results in prose (not digitized table cells). Weight sample is from collections and sales catalogues, high-condition coins; authors say 87 overall, but reported group counts 55+17+16=88. Flag discrepancy; don't silently reconcile. Raw and screened means below are bullion not elemental silver. The authors' separate high-condition mass series is not matched to the assay coins.

| Issue | Assay n raw → screened (derived from listed exclusions) | Bullion mean % raw (SD pp) | Bullion mean % screened (SD pp) | Weight n, mean / median / mode g | Derived mean weight × screened bullion fraction (proxy, g) |
|---|---|---|---|---|---:|
| 1 | 11 → 7 | 91.6 (2.9) | 89.6 (0.9) | 55; 3.42 / 3.39 / 3.37 | 3.0643 |
| 2 | 8 → 6 | 91.7 (3.3) | 90.1 (1.2) | 17; 3.44 / 3.43 / 3.39 | 3.0994 |
| 3 | 7 → 5 | 85.4 (4.5) | 82.9 (1.9) | 16; 3.33 / 3.32 / 3.36 | 2.7606 |

Locator: BPM09 pp. 302–304; excluded M14, M16, M18, M21 (group 1), M28, MCHR4 (2), LW3, MCHR5 (3). Independent metrology within BPM09 p. 304 n. 22: mean weights 3.44 (34), 3.42 (31), 3.32 (14), respectively, using extremely fine coins. Overlap with main metrology sample not documented here. The article's prose estimates issues 1–2 at ~3.1 g and issue 3 ~2.7 g in its bullion sense. The derived proxies are not mean specimen fine-silver masses. They exceed the 2.66 app model by 0.404/0.439/0.101 g (15.2%/16.5%/3.8%; 40.4/43.9/10.1 g per 100 denarii). **No production proposal:** need elemental Ag, matched gross mass and authenticated specimens.

Example of selection bias: BPM09 p. 303 compares M16 (94.4% bullion, copper leaching throughout) and M19 (89.7%, relatively intact core). M16's original bulk composition cannot be reconstructed from that assay. A high result is not necessarily a higher mint standard; microscopy determines whether a measured sample is representative. The source dates the third issue to March/April 69; no precise day inferred.

### 4.2 Independent Austrian specimens: Nerva and Trajan, 97–100

W07 and R11 used market-acquired coins, deliberately covering successive issues. The 2011 study reanalysed 65 Trajan and three Nerva denarii, not 68 additional independent coins. The 15 in-scope specimens are W07 Table 1 nos. 1–15 (pp. 158–159); W07 results use XRF on polished cross-sections (core spot readings), rather than external surface XRF. R11 used micro-XRF and synchrotron micro-XRF plus SEM/EDX, with two spot analyses in the cross-section and Ag by difference from quantified other metals for the synchrotron method. Core results approximate bulk composition where homogeneous; corrosion and heterogeneity prevent equating every spot result to whole coin Ag.

**Verification level:** original W07 table text via mirror, NOT page images. The original JSTOR PDF did not resolve to an accessible image; R11 screenshot calls also failed. All exact pairs below are provisional transcriptions for an independent verifier, not accepted numerical anchors. In text extraction `3.3 lg` was interpreted as `3.31 g` for nos. 8 and 12 (verify visually). The R11 narrative p. 986 independently corroborates approximately 88% elemental Ag for the Nerva and COS II groups and an 80% standard at COS III. It does not print the following precise gross/Ag pairs.

| W07 no. | Date / issue | BMC ref | Gross g | Core Ag wt% | Derived g Ag (gross × Ag/100) | Flag |
|---:|---|---|---:|---:|---:|---|
| 1 | 97, Jan–Sep | 24 | 3.63 | 87.0 | 3.1581 | — |
| 2 | 97, Jan–Sep | 37 | 2.69 | 93.2 | 2.5071 | High reading; possible altered core |
| 3 | 97, Jan–Sep | 48 | 3.28 | 86.2 | 2.8274 | — |
| 4 | 98 early COS II-1 | 47 note | 3.33 | 85.3 | 2.8405 | — |
| 5 | 98 COS II-2 | 9 | 3.28 | 86.3 | 2.8306 | — |
| 6 | 98 COS II-2 | 9 | 3.12 | 85.5 | 2.6676 | — |
| 7 | 98 COS II-2 | 14 | 3.36 | 88.9 | 2.9870 | — |
| 8 | 99 COS II-3 | 42 | 3.31 | 88.5 | 2.9293 | Mass text ambiguous; verify |
| 9 | 99 COS II-3 | 42 | 2.88 | 86.8 | 2.4998 | — |
| 10 | 99 COS II-3 | 42 | 2.78 | 93.7 | 2.6049 | SEM-confirmed heterogeneous core |
| 11 | 99 COS II-3 | 42 | 2.56 | 94.0 | 2.4064 | High reading; outlier |
| 12 | 100 COS III | 64 var. | 3.31 | 79.1 | 2.6182 | Mass text ambiguous; verify |
| 13 | 100 COS III | 64 | 3.15 | 78.3 | 2.4665 | — |
| 14 | 100 COS III | 72 | 3.45 | 77.9 | 2.6876 | — |
| 15 | 100 COS III | 72 | 3.21 | 77.1 | 2.4749 | — |

Example exact provisional cell pair: W07 p. 159, no. 14, 3.45 g, 77.9% Ag (reported analytical spread ±0.7 percentage points). Derived 3.45 × 0.779 = 2.68755 g. This is a sample estimate, not a target weight. The precision of the products below is arithmetic; do not present it as accuracy.

| Sample subset | n | Mean gross g | Mean Ag % | Mean paired g Ag | Median g Ag | Range g Ag | App g Ag | Δ g/coin | Δ % | Δ g / 100 |
|---|---:|---:|---:|---:|---:|---|---:|---:|---:|---:|
| Nerva 97, all | 3 | 3.200 | 88.80 | 2.831 | 2.827 | 2.507–3.158 | 2.99 | -0.159 | -5.32% | -15.92 |
| Nerva 97, sensitivity omit no. 2 | 2 | 3.455 | 86.60 | 2.993 | 2.993 | 2.827–3.158 | 2.99 | +0.003 | +0.09% | +0.27 |
| Trajan 98–99, all | 8 | 3.078 | 88.62 | 2.721 | 2.749 | 2.406–2.987 | 2.99 | -0.269 | -9.00% | -26.92 |
| Trajan 98–99, omit high nos. 10–11 | 6 | 3.213 | 86.88 | 2.792 | 2.836 | 2.500–2.987 | 2.99 | -0.198 | -6.61% | -19.75 |
| Trajan 98, issues 1–2 | 4 | 3.272 | 86.50 | 2.831 | 2.836 | 2.668–2.987 | 2.99 | -0.159 | -5.30% | -15.86 |
| Trajan 99, issue 3, all | 4 | 2.882 | 90.75 | 2.610 | 2.552 | 2.406–2.929 | 2.99 | -0.380 | -12.71% | -37.99 |
| Trajan 100 COS III | 4 | 3.280 | 78.10 | 2.562 | 2.547 | 2.466–2.688 | 2.66 | -0.098 | -3.69% | -9.82 |

Sensitivity subsets remove high Ag readings, not automatically forgery; they cannot restore missing metal or original weight. The W07 text describes copper depletion and atypical microstructure for no. 10, and considers high outliers likely sampling artefacts; no. 2 is a possible outlier, not proven. Keep all records and separate flags. R11 reports high post-reform outliers are not a second contemporary standard. Sample means describe surviving selected objects, not original issue-population means or annual averages. The four COS III coins are sufficient to corroborate a step but not enough to estimate population uncertainty. The 100 CE paired mean is lower than 2.66 largely because surviving gross masses are smaller than a notional standard and Ag is ~78%, not exactly 80%. A 3.4 g standard × 0.78 would yield 2.652 g, illustrating compatibility with the app's 2.66; this is only a sensitivity calculation, not a historical target confirmed for 100.

## 5. Comparison with supplied app baseline

The comparison values are from the user-supplied baseline, not a pinned repository commit. No app tier per anchor was supplied, and the actual `history.json`/`ancient.ts` was not retrieved. App benchmark values: 64–68 2.82; 69–81 2.66; 82–84 3.24; 85–99 2.99; 100 2.66 g fine Ag. These are model intervals. For BP15 the comparison below intentionally uses the printed nominal bullion proxy against the app's fine Ag; the difference is diagnostic and not a like-for-like correction. For mixed boundary years, show both possible comparisons, not a year-weighted rate. Formula: Δ = candidate − app; Δ% = 100 × Δ/app; Δ100 = 100 × Δ.

| BP15 p.701 issue | Compared date | App g fine Ag | Printed proxy g | Δ g/coin | Δ % | Δ g for 100 |
|---|---|---:|---:|---:|---:|---:|
| Nero first standard, 64–68 | 64–68 | 2.82 | 2.76 | -0.06 | -2.13% | -6.0 |
| Nero revised standard, 68 | 68 | 2.82 | 3.11 | +0.29 | +10.28% | +29.0 |
| Galba, 68–69 | 68 | 2.82 | 3.11 | +0.29 | +10.28% | +29.0 |
| Galba, 68–69 | 69 | 2.66 | 3.11 | +0.45 | +16.92% | +45.0 |
| Otho, 69 | 69 | 2.66 | 3.11 | +0.45 | +16.92% | +45.0 |
| Otho post-reform, 69 | 69 | 2.66 | 2.72 | +0.06 | +2.26% | +6.0 |
| Vitellius, 69 | 69 | 2.66 | 2.76 | +0.10 | +3.76% | +10.0 |
| Vespasian, 69–79 | 69–79 | 2.66 | 2.72 | +0.06 | +2.26% | +6.0 |
| Titus, 79–81 | 79–81 | 2.66 | 2.76 | +0.10 | +3.76% | +10.0 |
| Domitian pre-reform, 81–82 | 81 | 2.66 | 2.72 | +0.06 | +2.26% | +6.0 |
| Domitian pre-reform, 81–82 | 82 | 3.24 | 2.72 | -0.52 | -16.05% | -52.0 |
| Domitian post-reform I, 82–85 | 82–84 | 3.24 | 3.55 | +0.31 | +9.57% | +31.0 |
| Domitian post-reform I, 82–85 | 85 | 2.99 | 3.55 | +0.56 | +18.73% | +56.0 |
| Domitian post-reform II, 85–96 | 85–96 | 2.99 | 3.11 | +0.12 | +4.01% | +12.0 |
| Nerva, 96 | 96 | 2.99 | 3.11 | +0.12 | +4.01% | +12.0 |
| Nerva, 97–98 | 97–98 | 2.99 | 2.97 | -0.02 | -0.67% | -2.0 |
| Trajan pre-reform, 98–99 | 98–99 | 2.99 | 3.06 | +0.07 | +2.34% | +7.0 |

## 6. Cross-checks and denominator audit

### Duncan-Jones: 103 per pound (Vespasian)

DJ94, chapter 15, table 15.6, p. 227 is the required original. The user-supplied 103 is a benchmark, not a verified quotation from that table. A secondary lead is Paunov's 2013 Cardiff doctoral thesis, https://orca.cardiff.ac.uk/id/eprint/47428/1/2013paunovephd.pdf#page=341 (search extract only; not image-checked): it associates 103 denarii per silver pound with a target of 3.36 g and cites DJ94 table 15.6 in note 32. Neither the original table nor its denominator has been verified. The following calculations are conditional, not observations:

| Hypothesis | Calculation | g fine Ag or proxy per coin | Difference from 2.66 | Difference for 100 |
|---|---|---:|---:|---:|
| 325 g gross alloy pound, 103 coins | 325 / 103 | 3.1553 gross only | Not comparable | Not comparable |
| Same gross pound, hypothetical 80% elemental Ag | 325 / 103 × 0.80 | 2.5243 | −0.1357 (−5.10%) | −13.57 g |
| 325 g fine elemental silver pound, 103 coins | 325 / 103 | 3.1553 fine Ag | +0.4953 (+18.62%) | +49.53 g |
| 327 g gross pound, 103 coins | 327 / 103 | 3.1748 gross only | Not comparable | Not comparable |

The 325 g pound is a user-provided conversion assumption. W07 p. 154 discusses a 327 g Roman pound and a standard of 96 coins to the pound (327/96 = 3.40625 g), but this is not evidence for the meaning of DJ94's denominator. The thesis's 3.36 × 103 = 346.08 g also cannot be reconciled as the direct quotient of a 325 g pound; the target weight could be a separate estimate. Nor is BP15's 80% bullion identical to 80% elemental Ag. Obtain DJ94 pp. 226–228 including headings, footnotes, and definitions earlier in ch. 15, before drawing a conclusion. **Disposition: check-only, D pending verification; no anchor.**

### Walker: independent historical measurements, not equivalent bulk assays

Walker Parts I–II are not directly available in this session. BPM09 discusses Walker's 3.18 g and 93.59% for Otho; conditional product 3.18 × 0.9359 = 3.1582 g (not a verified paired bulk mean), +0.4982 g or +18.73% versus 2.66, +49.82 g/100. BP05 and BP11 explain why Walker's generally higher surface-derived fineness is not a reliable substitute for sampled cores. In particular, a copper-depleted surface reads artificially silver-rich. The fact that Otho's reconstructed early standard is higher than the broad 69 CE app value does not vindicate Walker's surface method. Original tables and sample selection are needed before even the historical benchmark can be quoted as a direct observation.

### Independent Trajan reform check

The W07/R11 group shift from about 88% core Ag to about 78% core Ag at 100 is roughly a 10 percentage point decline. The supplied app anchors shift from 2.99 to 2.66 g (−0.33 g, −11.04%). The provisional independent paired means shift from 2.721 to 2.562 g (−0.159 g, approximately −5.85%); screening the two high 99 CE readings raises the early mean to 2.792 g and produces a decline of approximately 8.25%. Neither calculation controls for differing gross weights, wear or sample selection. Agreement in direction and reform date is stronger than agreement in exact weight. No independent corroboration of a precise annual average follows.

## 7. Problems in sources, independence and redistribution

- **Metal definition:** ADS15 distinguishes its elemental Ag field from the bullion field. BP11's bullion definition includes minor associated metals. Use only matched elemental Ag wt% and gross mass in the app's fine-metal method. A reported rounded 100% bullion does not imply 100% Ag. Do not use a universal subtraction for trace elements.
- **Surface enrichment and manufacture:** depletion of copper near the surface, whether deliberate or due to corrosion, biases surface XRF and surface-sampling assays. BP-family drilling discards the initial approximately 1 mm of drilling; drilled samples still require corrosion, plating and porosity screening. R11's cross-sectional microanalysis describes enriched layers about 100–200 μm thick. The depth of a sample and representativeness of the core must be documented. Core material altered by corrosion is not automatically reliable, even with an apparently precise assay.
- **Survival and selection:** surviving worn specimens' gross mass is not the mint target. Market-selected and museum specimens need not represent circulating populations or output shares. Preserve separate weights for specimens and independent metrological samples; never assign an average gross weight to an individual assay. Product of separate group means is an explicitly modelled proxy, not mean paired fine mass. A mean of paired products, if available, is preferred for a sample-level estimate.
- **Outliers and forgery:** WPB23 §3.2 starts with 1,076 coins of several denominations, retains 1,053 after initial screening, and uses 714 denarii in its analysis (whole coverage, not pilot counts). It identifies BM008, BM010, BM022 and BM026 as plated/probable forgeries or irregular specimens and excludes uncertain mint assignments from some comparisons. Zero trace-element values are excluded for specific compositional statistics, not proof that the Ag measurement is false. Adopt flags, not blanket deletion; check specific coin identities against ADS15. BPM09's screening prose and footnote counts also need reconciliation (the count implied by the enumerated issue-1 exclusions differs from the wording). Preserve raw and screened versions.
- **Provenance:** BP05, BPM09, BP11, BP15, ADS15 and WPB23 are one linked research family. Not all papers necessarily include identical subsets, but no coin should be counted as independent without a catalogue-ID crosswalk. Ross–Bettenay's supplied rows are derived from BP15 and do not constitute a replication. W07 and R11 are a genuinely separate project relative to BP, but R11 explicitly follows the same 68 coins as W07; count the 15 pilot coins once. Walker is a separate historical analytical programme, but possible overlap of particular museum specimens with later studies is unresolved. No independent sample should be inferred solely from a different publication date.
- **Terms:** ADS dataset copyright is attributed to depositors. The ADS terms page (https://archaeologydataservice.ac.uk/about/policies/use-access-to-data/ads-terms-of-use-and-access/) describes attribution and derivative use, but the common access agreement also has restrictions on supply to other parties and derivative access. The relationship between those clauses and public redistribution of a transformed spreadsheet is not resolved here. Obtain written confirmation from ADS/depositors permitting public non-commercial redistribution of derived issue-level aggregates, and ask separately about specimen rows. Do not assume free download is an open licence. R11's Zenodo metadata states CC BY 4.0, while the deposited article bears RSC copyright: verify that the licensor is authorised and which material is covered. No blanket open licence was established for W07, Walker, the Cambridge monograph or the Ross supplement. Limited factual comparison and short quotations in this report are not a grant to ship a complete extracted database. The app's non-commercial status alone is insufficient.

## 8. Measured coverage, proposed treatment and handoff

**Coverage actually established:** 37 calendar years are in scope (64 through 100 inclusive), but these are not 37 independently measured annual observations. All nine named emperors have a disposition in §3.1, with separate issue regimes where the evidence supports them. The only independent paired specimen register transcribed here has 15 coins dated 97–100 (four calendar years), and it remains text-only, pending original table images. Otho's 26 same-family assays and separate gross mass series provide additional issue evidence in 69; their elemental Ag×gross pairs are not verified. Other assay evidence is plotted or reported as bullion, or a reconstructed standard. The original Appendix 1 covers mainstream standards through 99, not each year's average; peripheral mints are excluded. No additional verified paired elemental mass coverage has been demonstrated for 64–96. No interpolation has been performed or proposed as measured evidence.

**Integration recommendation:** do not replace the five supplied anchors yet. Do not promote the app's tier. In `scripts/data/sources/ancient.ts` and `static/data/core/history.json`, have Claude Code locate and quote the exact existing source and verify whether the current anchors are already elemental Ag products, measured sample averages, rounded standards, or some other definition. Compare against R12 in `docs/research/m5/golden-refs.md` at the pinned repository commit. Preserve the current distinction between measured support and interpolation; apply tier E to the app's deep-history conversion as required by spec §6.3. No exact production entry is proposed because no newly established candidate meets the full evidence and licensing gates. Proposed note, subject to review: “Representative metal-content estimates for issues, not annual circulation means; Nero and civil-war issues, and Domitian's reforms, may differ substantially within a calendar year.”

After acquiring the datasets, use a normalized evidence register with these fields: `source_id, sample_id, museum_or_collection_id, denomination, mint_as_published, mint_certainty, ruler, issue, date_from_ce, date_to_ce, weight_g, ag_wt_pct, bullion_wt_pct, method, specimen_condition, plating_flag, corrosion_flag, exclusion_reason, source_page_or_cell, reuse_status, fine_ag_g`. Leave unavailable cells null. Derive `fine_ag_g = weight_g * ag_wt_pct / 100` only for eligible paired records. Preserve original precision; report n measured, n with weight, n paired, n excluded and reasons. Compute paired mean, median, range and sensitivity to flagged specimens within issue/mint; no artificial annual replicates. Match museum IDs and analytical sample IDs across papers before pooling. Keep inferred standard and observed specimen registers separate. If annual series require one representative issue in mixed years (68, 69, 82, 85, 96, 98), document the representative-choice rule; without output/circulation weights do not fabricate a weighted average. Record each validated source as a separate attribution, and require a golden test for g Ag per 100 denarii plus the app's metal unit conversion. Verify exact units/direction of the XAG hub rather than storing g in a troy-ounce field.

## 9. Later packets: high-value leads only, not additional observations

| Packet | Lead | Why / next action |
|---|---|---|
| 101–243 | W07 and R11, remaining specimens through 117; W07 Table 1, pp. 158–162 | Exact masses and bulk Ag; original images and sample flags. Same 68 coins, not two datasets. |
| 101–243 | Butcher & Ponting, “The beginning of the end? The denarius in the second century” (2012), *Numismatic Chronicle*, 172; https://www.researchgate.net/publication/289008277_The_beginning_of_the_end_the_denarius_in_the_second_century | Seek original article and associated deposit; establish sample identity and terms. Not read for this packet. |
| 101–243 | Gitler, H., & Ponting, M. (2003). *The Silver Coinage of Septimius Severus and his Family (193–211 AD): A Study of the Chemical Composition of the Roman and Eastern Issues*. Milan. | High-value mint-specific analyses; seek library copy, catalogue and deposit. Verify separation of denarii and any other denomination. |
| 101–243 | Walker Parts II–III (Nerva–Commodus; Pertinax–Uranius Antoninus, BAR 22 and 40 respectively) | Surface benchmark; not a replacement for core assays. Obtain precise tables, correction history and original sample definitions. |
| 267–300 | “Marks of Value (Certain and Possible) on Late Roman Coins with Intrinsic Values (from Aurelian),” Oxford Handbook chapter/table, https://academic.oup.com/edited-volume/27945/chapter/211896969 | Locate physical denarii of Aurelian/Severina (Rome, 274–275, RIC 71–74 and 5–6 as leads); confirm numbering, attribution, denomination and assays independently. Mark of value is not proof of a fine-metal valuation relation. |

No figures for the excluded 244–266 antoniniani, no gold:silver ratio calculations, and no production anchors for later packets are offered. For 267–300, an accounting denarius is not a physical coin; no metal mass may be assigned from another denomination without independent evidence of the contemporaneous conversion relationship. Diocletian's 301 edict is outside this packet and cannot itself establish a pre-301 rate.

## 10. Gaps and exact acquisition route

1. **BP15 full monograph:** use institutional Cambridge Core access via https://doi.org/10.1017/CBO9781139225274 or library interloan by ISBN 9781107027121. Publisher contents https://www.cambridge.org/core/books/metallurgy-of-roman-silver-coinage/89B866D37B1F59EF4F7ED9EDCB921B6C. Request pp. 53–89 (ch. 3), 90–99 (ch. 4), 100–129 (ch. 5), 201–238 (ch. 9), 239–266 (ch. 10), 267–320 (ch. 11), 321–376 (ch. 12), 377–408 (ch. 13), 409–433 (ch. 14), 434–460 (ch. 15), and especially Appendix 1 pp. 701–703 and Appendix 2 pp. 704–705; request the irregular-coin appendix and methods chapter too. p. 701 image already read. p. 702 is needed for Trajan 100 and p. 704 for the Ross concordance; do not reconstruct their cells from other sources. The replacement evidence establishes approximate regimes and the 100 reform date, not the exact original table cells or full sample definitions.
2. **Download (manual step):** ADS15 downloads page https://archaeologydataservice.ac.uk/archives/view/coins_lt_2005/downloads.cfm ; exact workbook URL https://archaeologydataservice.ac.uk/catalogue/adsdata/arch-429-2/dissemination/xlsx/Denarii_JC_to_Trajans_reform_final.xlsx ; save as `.cache/sources/ads-1035238/Denarii_JC_to_Trajans_reform_final.xlsx`. Read dataset overview and methods at https://archaeologydataservice.ac.uk/archives/view/coins_lt_2005/overview.cfm. Download failure in this environment, not proof of an inaccessible archive generally. Request missing recorded gross weights from depositors or museum object records using precise inventory numbers, not matching by ruler alone. Seek explicit redistribution clearance as described in §7.
3. **Download (manual step):** Ross–Bettenay supplementary workbook https://static.cambridge.org/content/id/urn%3Acambridge.org%3Aid%3Aarticle%3AS0959774323000355/resource/name/S0959774323000355sup001.xlsx ; save `.cache/sources/ross-bettenay/S0959774323000355sup001.xlsx`. Inspect sheet `Au|Ag_from_coins_29BCE-100CE`, rows 14–21, and underlying formula cells rather than display values. The sheet name and row numbers are user-supplied, not independently inspected. Compare each silver input with BP15 pp. 701 and 704; record direct values versus formula-derived quantities. No exact workbook-cell quote or disagreement is verified here. No ratio analysis needed.
4. **W07:** JSTOR https://www.jstor.org/stable/42666937 or library copy of *Numismatic Chronicle* 167 (2007), pp. 147–163. Obtain printed Table 1 pp. 158–159 for nos. 1–15; confirm W07 no. 8 and 12 mass digits, all row references, spreads and dates. Recalculate §4.2 from the images. For R11 obtain publisher PDF via DOI and Zenodo deposit; check pp. 985–989 methods, outlier discussion, figures and licence. The independent text confirms the timing and scale of fineness change, but not all printed exact pairs to the required visual standard.
5. **Walker:** library interloan or BAR publisher/catalogue by Part I title, BAR Supplementary Series 5, ISBN 0904531376, and Part II title, BAR 22. Part II is cited as 1977 in W07; some catalogue metadata differs. Ask for full volumes, including methods, index and reign tables. BPM09 points to Part I pp. 17, 85 (nos. 742–744), 111 as page leads; W07 cites Part II p. 55. Verify these leads from the originals rather than presuming they contain a complete reign sample. Needed: gross weights, counts, selection, definition of measured percentage and surface technique. Secondary BP discussion can establish the methodological issue, not Walker's full primary register.
6. **DJ94:** institutional Cambridge Core ch. 15, https://doi.org/10.1017/CBO9780511552632.016 ; library scan pp. 226–228 and definition of pound/weight basis in full ch. 15 (pp. 213–237). Verify whether the 103 refers to coined gross alloy, fine bullion, observed weight or a reconstructed mint output count; note rounding and pound in grams. Do not substitute a modern assumed pound. The conditional audit in §6 is the maximum support now available.
7. **Existing source/benchmark:** local repository at https://github.com/budjmt/chrono-fx ; pin commit and inspect `scripts/data/sources/ancient.ts`, `scripts/data/cite.ts`, `static/data/core/history.json`, and `docs/research/m5/golden-refs.md` R12. Current raw repository retrieval failed in this session. App baseline and scope provided by the user were used as authoritative for the comparison, rather than the older backlog's Wikipedia characterization. Confirm existing cited page and sample definitions, especially the 3.24 g restoration anchor.

## 11. Searched without adequate result; acceptance status

Searches and access attempts included Cambridge Core monograph and appendix previews (p. 701 success; p. 702/p. 704 not available), Google Books bibliographic records for Walker Parts I–II, JSTOR/author text mirrors for Woytek, Warwick and author-hosted copies for BP05/BP11, the Otho article mirror, ADS dataset landing/methods/downloads and direct workbook, Cambridge static Ross supplement URL, Duncan-Jones Cambridge chapter preview, and public museum/author assay leads. Public museum weights alone did not supply a new matched bulk assay register. No exact new museum assay pairs beyond the independent Vienna study were established. This is a targeted pilot, not an exhaustive inventory of museums or all published denarii. Several PDF screenshots failed; no OCR/text transcription is labelled image-checked. The container could not resolve external download hosts. No source access restrictions were bypassed.

| Acceptance item | Status |
|---|---|
| S1: source, original locator, units, quote/cell and terms | Partial: Appendix 1 image verified; exact assay table images and redistribution clearance outstanding. |
| S2: app and independent/consistency comparisons | Partial: supplied anchors compared quantitatively; repository commit/tier not verified; independent sample results provisional. |
| S3: proposed tiers | Provided for evidence and app-use disposition; no production replacement. |
| S4: coverage, gaps, negative results | All named rulers disposed; open acquisitions and missing paired coverage explicit. |
| S5: report and handoff | Single portable Markdown report per pilot request, with embedded handoff; no repository write/claim/commit. |

**Recommended status:** keep R-047 open/blocked on the specified primary acquisitions and permissions; mark this incoming report untriaged. Do not mark the wider R-047 complete. The concrete value of this pilot is the image-verified standard concordance, issue/mint differentiation, independently corroborated 100 CE reform, provisional specimen-level comparison, and explicit separation of bullion versus elemental silver. The next verification pass must resolve the gaps before any app change.
