---
task: R-033
source: ChatGPT (GPT-6.2)
received: 2026-12-08
status: untriaged
---

# R-033 — Gold:silver ratios, 100–300 CE and 200–47 BCE, and late drachma comparability

Research report, 2026-12-08. For ChronoFX. Builds on `docs/research/m5/gold-silver.md`, `m5/golden-refs.md`, the supplied R-033 brief, CONTEXT, PROTOCOL and spec §§4.2, 6.3, D11. Research and proposed dispositions only; no production edits. Public sources accessed 2026-12-08. No downloaded source binaries are distributed with this report.

## 1. Headline findings and dispositions

1. **100–300 CE — retain the default bullion gap.** A recent peer-reviewed, CC BY 4.0 synthesis (Ross & Bettenay, 2024) supplies a Roman regional benchmark of **11–12 g silver per g gold**, but not a continuous series or a set of independently verified market transactions for these centuries. The authors explicitly distinguish Roman coinage-derived ratios from other estimates. The late-third-century Egyptian documentary evidence supports investigating a roughly 12–12.5 ratio near the monetary reform, but the contemporaneous *silver* price is not yet verified for 293–300. Do not infer it from a fixed aureus tariff. The 11–12 range is useful as a tier E sensitivity benchmark only; no default production anchor recommended for this window yet.
2. **200–47 BCE — dated legal evidence found.** The Roman–Aetolian peace settlement of 189 BCE (Polybius 21.32.8–9, Livy 38.11) permits part of a silver indemnity to be paid in gold by weight at **10:1**. This is a real ancient contractual/legal equivalence, not an observed bullion sale. It supports a single restricted legal proxy (proposed D, conditional on implementation and verification), not a general market rate for the 154-year gap. Keep all other years unfilled. Caesar's reported gold disposal price is another promising, but insufficiently dated, candidate.
3. **Late Athenian drachma — no verified local gold linkage.** The treaty uses an Attic silver-quality benchmark, not an Athenian gold:drachma transaction. Egypt's chrysous and drachma were not interchangeable with the Attic unit. Keep the existing silver-weight model separate. A Greek regional range of 10–14 is a research sensitivity benchmark (E), not evidence that any particular late Attic drachma exchanged for a particular quantity of gold.
4. The most useful new scholarly source is Ross & Bettenay's article, which is genuinely open-licensed. Its supplementary source-level observations could materially improve R-033, but the appendix was not retrieved in this investigation. The 238–244 CE high estimates and the precise evidential basis of other Roman points remain unresolved.
5. The shipped anchors were inspected in the repository, not assumed from the brief. The two target gaps represent **355 named calendar years** (201 CE + 154 BCE), not 355 proven missing conversion results. No production values are proposed for unconditional insertion. Preserve the 301 CE 12:1 edict comparator and the existing adjacent Roman anchors. Test lookup reach/interpolation before introducing even one new point.

**Conventions.** `R = mass of fine Ag equivalent in value to 1 unit mass of fine Au` (g/g or troy oz/oz, dimensionless). Historical literature often writes gold:silver as 1:12; here `R=12`. A coin's gross weight is not fine-metal weight. `fAg` and `fAu` denote mass fractions. An observed transaction, legal equivalence/maximum, accounting tariff, and modern derived estimate are different evidence categories. A primary text's existence does not make its use as a market proxy tier A. E denotes order of magnitude, not a precise low-confidence estimate. All arithmetic below is derived, not an observation. No date interval is implied by a single point.

## 2. Sources and licence register

Keys in the evidence tables refer to the bibliographic entries below. “Check” means cite/consult for research; it does not confer permission to redistribute a source's edition, images, or database. No general legal clearance for third-party databases is inferred from non-commercial status. Short quotations and factual values are distinguished from copying tables or entire works.

| Key | Reference, edition and locator | Licence / proposed reuse | URL |
|---|---|---|---|
| RB | Ross, J., & Bettenay, L. (2024). Gold and Silver: Relative Values in the Ancient Past. *Cambridge Archaeological Journal, 34*(3), 403–420. Published online 28 November 2023. Fig. 6 p. 408; Table 1 and discussion p. 414; n. 34. | **CC BY 4.0**, publisher explicitly permits reuse with attribution. Article values may be cited/reused subject to attribution; supplementary-file contents and embedded third-party material require separate inspection. | https://doi.org/10.1017/S0959774323000355 ; https://www.cambridge.org/core/journals/cambridge-archaeological-journal/article/gold-and-silver-relative-values-in-the-ancient-past/406D8B078C66ACB266932D51A0E2F205 |
| BP | Butcher, K., & Ponting, M. (2014). *The Metallurgy of Roman Silver Coinage: From the Reform of Nero to the Reform of Trajan*. Cambridge University Press. pp. 26–27, nn. 14, 19. Preview ISBN 9781316056158. | Copyrighted monograph; licence for redistribution not established. Check only; cite small factual findings, do not copy the book/tables. | https://api.pageplace.de/preview/DT0400.9781316056158_A25216635/preview-9781316056158_A25216635.pdf |
| P300 | Skeat, T. C. (Ed.). (1964). *Papyri from Panopolis in the Chester Beatty Library, Dublin*. Hodges Figgis. P.Panop.Beatty 2, lines 215–221, TM 44882; DDbDP digital transcription. | Ancient text public domain; DDbDP data CC BY 3.0 (repository licence); attribute editors and DDbDP; original manuscript photography not licensed by that statement. | https://papyri.info/ddbdp/p.panop.beatty;;2 ; https://github.com/papyri/idp.data |
| BAG | Bagnall, R. S. (1985). *Currency and Inflation in Fourth Century Egypt*. Bulletin of the American Society of Papyrologists, Supplement 5. Scholars Press. pp. 27–28. NYU ISAW digital collection. | No redistribution licence verified. Check only, cite findings. Scan text inspected; image verification failed. | https://sites.dlib.nyu.edu/viewer/books/isaw_basp000005/1 ; https://mc.dlib.nyu.edu/files/books/isaw_basp000005/isaw_basp000005_hi.pdf#page=43 |
| CUV | Cuvigny, H., with Devauchelle, D. (2003). Les avatars du chrysous dans l’Égypte ptolémaïque et romaine. *Bulletin de l’Institut français d’archéologie orientale, 103*, 111–131. pp. 123–127 and n. 63. | Openly accessible article; explicit reuse licence not verified. Check only until permissions clarified. | https://www.ifao.egnet.net/bifao/103/04/ |
| SAR | P.Sarap. 89c and 90 (P.Bad. 37 is another edition of the same document), c. 108 CE; TM 17115. | Ancient text public domain; DDbDP CC BY 3.0 if using that transcription. Complete record not recovered; no verified primary quantitative extract here. | https://papyri.info/ddbdp/p.sarap;;90 |
| VER | Verboven, K. (2009). Currency, Bullion and Accounts: Monetary Modes in the Roman World. *Revue Belge de Numismatique et de Sigillographie, 155*, 91–124, p. 102 n. 39. | Licence unknown; check only. Author-uploaded text is not a redistribution licence. | https://www.academia.edu/1624015/2009_Currency_Bullion_and_Accounts_Monetary_Modes_in_the_Roman_World_Revue_Belge_de_Numismatique_et_de_Sigillographie_155_2009_91_124 |
| POL | Polybius. *Historiae*, 21.32.8–9. Greek critical text, Büttner-Wobst/Dindorf tradition, Perseus CTS record; Paton, W. R. (Trans.). (1926). *The Histories*, Loeb Classical Library, vol. V, book 21, p. 313. | Ancient Greek and historical edition public domain; verify terms for any digital transcription beyond short excerpt. Use cited factual treaty ratio and own translation. | https://cts.perseids.org/read/greekLit/tlg0543/tlg001/perseus-grc2/21.32.8-21.34.3 ; https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Polybius/21%2A.html |
| LIV | Livy. *Ab urbe condita*, 38.11.3–4, Latin Library electronic text (edition not identified on page). | Ancient Latin public domain; site transcription terms unknown. Cite short excerpt, no bulk reuse. | https://ancienttexts.org/library/latinlibrary/livy/liv.38.html |
| SUET | Suetonius. *Divus Iulius*, 54.2; Rolfe Loeb translation, early 20th century. See BP p. 27 n. 19 for discussion. | Ancient Latin public domain; old translation public domain in US; verify specific digital edition terms. Primary passage not independently fully checked for this report. | https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Suetonius/12Caesars/Julius%2A.html |
| PAN | Panagopoulou, K. (2016). Gold in Ptolemaic Egypt. *Zeitschrift für Papyrologie und Epigraphik, 197*, 179–190, pp. 179–180. | Author copy accessible; no open redistribution licence confirmed. Check only. Original page image not verified. | https://www.academia.edu/28881336/2016_Gold_In_Ptolemaic_Egypt_ZPE_197_2016_179_90_pdf |
| BB | Deutsche Bundesbank. *Ancient Gold Coins*, English-language collection catalogue, PDF p. 21 (printed page not confirmed). | Publisher-hosted PDF; reuse terms unknown; check only. Edition/date to verify before use. | https://www.bundesbank.de/resource/blob/607732/99668609e0d13564c8ec9920f63c40fd/472B63F073F071307366337C94F8C870/ancient-gold-coins-data.pdf#page=21 |
| ED | Diocletian, *Edict on Maximum Prices* (301 CE), ch. XXX.1a, XXX.9. Kropff, A. (2016), *An English translation of the Edict on Maximum Prices*, v2.1; quoted in ChronoFX golden-refs R7. | Ancient legal text PD; modern translation licence not stated. Cite original factual prices; this edition not re-image-checked in this investigation, already held by project. | https://kark.uib.no/antikk/dias/priceedict.pdf ; https://github.com/budjmt/chrono-fx/blob/main/docs/research/m5/golden-refs.md |
| APP | ChronoFX repository, retrieved default branch 2026-12-08; exact blob identifiers in §6. | Project's own existing data; retain existing source-level permissions. No new licence assumption. | https://github.com/budjmt/chrono-fx |

### Inspection record

- RB: publisher HTML and PDF; **image-checked** Fig. 6, printed 408 (PDF p. 6, one-based), and Table 1, printed 414 (PDF p. 12). Figure plotted points not digitized. Supplement link displayed but downloadable file not recovered.
- BP: publisher preview, **image-checked** printed 26–27 (PDF pp. 60–61, one-based). Not a complete monograph inspection.
- BAG: scan text, printed 27–28 (PDF pp. 43–44); attempts to obtain page images failed. Treat all numerical transcriptions from this scan as provisional pending image check; primary P300 transcription gives a separate route to gold figure, not a separate historical transaction.
- CUV: publisher PDF text p. 123 (PDF p. 14) and adjoining discussion; image retrieval failed. French excerpt and numerical claims are text-layer checked only. PAN and BB likewise text-only; no scan-derived figure admitted from them.
- POL/LIV/P300: electronic original-language texts, record locators rather than page images. SAR: incomplete electronic record; not claimed as directly read in full.

## 3. 100–300 CE — evidence and decision

### 3.1 Documentary evidence first

| ID | Place and date precision | Category and original units | Original text or locator | Derived fine-metal ratio / disposition |
|---|---|---|---|---|
| CE-1 | Roman Egypt, c. 108 CE; letter, not a year average | Reported price change of a `chrysous`, 15 to 11 drachmas; monetary/commodity meaning disputed | CUV p. 123 (PDF p. 14), discussing P.Sarap. 89c, 90: “la baisse du prix du chrysous, qui est passé de 15 à 11 drachmes”. CUV n. 63; SAR record incomplete. | **No R.** Derived price change 11/15−1 = −26.7%, not necessarily the change in relative bullion value. Missing gold weight/unit, drachma's nature and fine Ag equivalent; not an observed g/g exchange. |
| CE-2 | Qirtasi, Lower Nubia; 20 Apr 245 and 21 May 249 CE (retrospective reference) | Expense and payment records, drachmas and chrysoi | CUV pp. 124–127, citing Zucker L328, L325. Reported 3,500 drachmas and 20 chrysoi for related expenditure. | 3500/20 = 175 dr/chrysous *if* same expense; not established. 75% above 100 accounting units. Costs and readings are disputed; no fine-metal R. |
| CE-3 | Qirtasi, 22 Feb 251 CE | Accounting equivalence: 240 chrysa / 4 talents (6,000 dr/talent) | CUV pp. 124–126, L343, explicit “1 chrysoun = 100 drachmes”. Text-layer arithmetic inconsistency noted below. | 4×6000/240 = 100 dr/chrysous. **No R**: accounting, not proved bullion exchange; no fine Ag per local dr or Au per chrysoun. |
| CE-4 | Panopolis, Egypt, 16 Feb 300 CE (documentary date, not annual mean) | Official procurement; gold at 40 talents per libra, 2 additional talents accounted | P300 lines 216 and 219: “τάλαντα τεσσεράκοντα ἑκάστης λίτρας”; “τάλαντα δ̣ύο”. BAG p. 27 n. 2 gives 42 including addition. | Gold only. Using 1 talent=1,500 denarii communes, 60,000 dc/libra or 63,000 incl. addition (+5%). No contemporary price per libra fine silver; **no R**. Gold purity not specified in quoted line. |
| CE-5 | Roman Empire, 301 CE; **outside window** | Legal maximum for gold and silver bullion in same unit of account and pound | ED ch. XXX.1a, XXX.9, existing APP golden R7: “Gold, refined, in bars or in coins 1 lb 72.000”; “Refined silver of the first quality 1 lb 6.000”. | R = 72000/6000 = **12**, same weight unit and refined grades. Legal maximum ratio, not proof of market equivalence. Existing anchor, not new data. |

CE-1: Cuvigny's discussion records competing readings: an implicit multiplier of 100, a weight drachma of silver, and a gold scruple interpretation (Segrè; Maresch, 1996, p. 180; West & Johnson, 1944, pp. 90–91). Verboven p. 102 n. 39 favors a monetary aureus interpretation, not an unambiguous bullion quote. These are alternative readings of the same document, not independent data. Attributing a weight-based ratio of about 8 to this episode (as some modern discussions do) would require accepting an unresolved interpretation. Neither 15 nor 11 nor their change is an admissible g Ag/g Au observation.

CE-2/3: do not equate a recorded transport/expenditure figure to a direct gold purchase. Earlier readings of the relevant figures differ, and CUV's text around L343 appears to give 2,400 drachmas for four talents, a factor-ten inconsistency with 24,000 and the explicit 100-per-chrysoun relationship. Image-check the edition and record before relying on any reading. Roman Egyptian account drachmas, coined Egyptian tetradrachms and Athenian silver drachmas have different definitions.

CE-4: Bagnall's discussion p. 28 distinguishes official and market evidence, and specifically reports no useful contemporary market silver-bullion evidence for the setting under discussion. Do not divide 300 gold price by 301 silver price: 60,000/6,000=10 or 63,000/6,000=10.5 are invalid cross-date, cross-transaction constructions. Neither figure is a lower bound or a new anchor.

### 3.2 Scholarly estimates and coinage evidence

| ID | Place / temporal support | Category, inputs and quoted locator | R (g fine Ag/g fine Au) | Proposed tier / disposition |
|---|---|---|---|---|
| CE-6 | Rome; synthesis column 355 BCE–c. 320 CE, not specifically every year 100–300 | RB p. 414 Table 1, cell `Rome` in that column: `11–12`. Derived scholarly synthesis; underlying source-by-source weights and fineness not recovered. | 11–12 as reported benchmark | **E, check only**; CC BY allows attributed reuse but evidence does not establish annual market observations or narrow temporal validity. |
| CE-7 | Roman evidence, 238–244 CE (reign-period precision, not exact year or mine/mint) | RB p. 414 discussion: “High values of 14.4 and 15.6 from 238–244 ce”. Underlying rows/inputs not recovered. | 14.4, 15.6 as reported; cannot independently classify direct vs derived source | **No production tier yet**; priority verification candidate. Could be E/D if actual source supports contemporaneous bullion equivalence. Do not average them or place them at arbitrary years. |
| CE-8 | Roman Egypt, c. 293–340 CE, partly overlaps | BP p. 26 n. 14; “Papyri from Egypt indicate that roughly the same ratio was in force c. AD 293–340.” Discussion is about ~12; cites Skeat p. 152 (12.5) and BAG p. 28. | c. 12; alternative 12.5 reported in note. Not independently reconstructed from dated fine-metal quotes. | **D/E candidate only**, official vs market unresolved; cannot assign the entire 293–300 run. Need Skeat and primary records. |
| CE-9 | Rome, 100 CE (and hypothetical comparison 200 CE) | APP denarius assay anchor 100: 2.655 g Ag; 200 rough 1.9 g Ag. Earlier aureus gross ~7.3 g and tariff 25 denarii (APP old gold anchor). Illustrative fixed-weight pure-gold assumption, not a newly measured dated aureus. | 25×2.655/7.3=9.09; 25×1.9/7.3=6.51 | **Rejected** as market ratio. 28.4% decline follows from assumed silver content, even if market bullion ratio were unchanged. No contemporaneous Au assay or realizable exchange at tariff. |

RB Table 1 should be read together with Fig. 6 (p. 408). The plotted Roman coinage-rate series is a separate class from the other Roman estimates and drops sharply in the third century. Do not transcribe those hollow-circle marks as bullion market observations. The methodology note (n. 34) uses a 327 g Roman pound in coin calculations and recognizes the dependence on mint ratios/coin exchange relationships rather than measured metal in every specimen. This is the reason to preserve the distinction even when a peer-reviewed graph reports numerical ratios. The discussion near Table 1 also has an apparent BCE/CE inconsistency for a date around 340 (compare note 33); not material to these windows, but a further reason to use the source-level appendix.

### 3.3 Why the aureus tariff is not the missing relationship

If `N` silver coins are exchanged for one gold coin, and both coins are accepted strictly at their fine-metal values, then `R = N × mAg × fAg / (mAu × fAu)`. A legal or nominal `N` alone does not prove the premise. A silver token can circulate above its metal content; gold may trade at a premium; older and newer issues can coexist. Even a new pair of precise assays cannot repair the missing transaction relationship.

BP pp. 26–27 discuss the problem of the state equivalence differing from market practice. Its account of Josephus' gold price during the siege in 70 CE (outside the target) is a warning against identifying the nominal 25-denarius value with every transaction. It is not a third-century anchor. A dated gold-to-bullion or gold-to-high-grade-silver quote, preferably supported by a second local transaction, is needed. See R-047 for the separate denarius metallurgical audit; its output should not automatically feed the bullion ratio.

**Disposition CE:** no ship-ready market anchor established. Keep the 100–300 gap. Record RB's broad 11–12 and the 293–340 scholarly 12–12.5 estimate as benchmarks. The latter is a targeted late-third-century lead, not permission to extrapolate the 301 edict. If product policy explicitly allows a labelled regional approximation, an E sensitivity option using 11–12 could be considered, separate from default FX and not represented as 201 dated observations. No such product change assumed here.

## 4. 200–47 BCE — separate disposition

### 4.1 Dated legal ratio: the Roman–Aetolian settlement

**POL 21.32.8–9** describes the treaty following the Roman war with the Aetolians in 189 BCE. Silver specified not inferior to Attic silver; indemnity payable in Euboeic talents, with an option to substitute gold for a portion of the initial payment.

Original Greek (21.32.8–9): `ἀργυρίου μὴ χείρονος Ἀττικοῦ`; `τῶν δέκα μνῶν ἀργυρίου χρυσίου μνᾶν διδόντες`.

My literal rendering: silver not worse than Attic; giving a mina of gold for ten minas of silver. The treaty specifies 200 talents at once and permits gold for one-third of that initial payment, then 50 talents annually for six years. Do not automatically extend the gold substitution clause to the subsequent instalments. The gold option is evidence of an agreed legal equivalence, not proof it was exercised or that a free bullion market cleared at that rate.

**LIV 38.11.3–4** corroborates: `dum pro argenteis decem aureus unus ualeret`. Read in the context of the weight-based indemnity, not as a later Roman aureus-denarius tariff. Livy and Polybius are accounts of the same treaty, and may share a textual tradition; not two independent market transactions.

| ID | Place / date | Category, inputs, source | R / fine-metal interpretation | Disposition |
|---|---|---|---|---|
| BCE-1 | Roman–Aetolian treaty, Greek mainland; 189 BCE year precision | Legal payment ratio, 10 silver minae : 1 gold mina; POL 21.32.8–9; LIV 38.11.3–4 | `R=10×fAg/fAu` if equal mina units. Direct ratio of specified quality metal by weight 10:1; approximately 10 g fine Ag/g fine Au if both refined. Actual assays absent; Attic silver quality explicitly specified. | **D** proposed restricted legal proxy; E for general purchasing-power use. Single dated point only, conditioned on review and no region-wide market mislabelling. |
| BCE-2 | Rome, broad 355 BCE–c. 320 CE | RB Table 1, `Rome: 11–12`; modern derived synthesis | 11–12 reported benchmark, not a dated transaction | E check only; no series insertion. |
| BCE-3 | Rome, Caesar's reported disposal of captured gold, uncertain date relative to 47 BCE boundary | SUET 54.2 as discussed BP p. 27 n. 19; 3,000 sestertii per Roman pound of gold. Using APP 3.5–3.9 g fine Ag/denarius, 4 sestertii/denarius and assumed 327 g fine Au/libra | Conditional `R=(3000/4)×(3.5–3.9)/327 = 8.03–8.94` (3.7g -> 8.49). Gold purity, actual realized silver payment, and date not established. | Check only; **not admitted** as a 47 BCE point. Primary passage and date need full independent verification. |

BCE-1 is not a revision of the existing third-century BCE 12 anchor. Treaty-specific 10 is 16.7% below 12, and 9.1% below 11. Those differences may reflect legal terms, geography, time or quality rather than changes in a single market. RB's broad Roman range does not invalidate the primary treaty. Conversely the treaty cannot disprove RB's general estimate. Do not treat the range disagreement as measurement error or interpolate a trend.

BCE-3: a primary historical narrative concerning gold disposal is promising precisely because the value is expressed per weight, rather than a tariff between two coins. But its date must be resolved before placement on either side of the 47/46 BCE boundary. BP's discussion cites Harris's approximate ratio near 9; that is another calculation of the same passage, not an independent observed sale. The range above uses current app assumptions solely for sensitivity.

**Disposition BCE:** document BCE-1 as a restricted, approximately 10:1 legal weight ratio in 189 BCE. Recommend review for a single dated legal proxy, not unconditional insertion into a global untyped bullion series. All other 153 named years in this gap remain without recommended new anchors. If the current data model cannot preserve legal scope or suppress reach/interpolation, keep the point in the research/reference record rather than enabling default conversion.

## 5. Late drachma comparability — separate disposition

The named currency in ChronoFX is the *Athenian drachma* (`X-XAR`), not every currency called a drachma. The relevant comparison is fine Ag in its particular issues versus a contemporaneous local/convertible gold valuation. An Attic coin weight, Ptolemaic gold tariff, and Roman provincial account unit cannot be combined simply because they have similar names.

| ID | Place and date support | Evidence / locator | Calculation, if applicable | Verdict |
|---|---|---|---|---|
| DR-1 | Athens, late Hellenistic issues; app interval raw years −509 to −99 | APP `DRACHMA_STANDARDS`; existing New Style tetradrachm gross ~16.7 g, older Attic 17.28 g, app central 4.31 g per drachma. | 16.7/4=4.175 g gross/drachma; 17.28/4=4.32. Actual fine Ag = gross×fAg. 4.175 vs 4.31 = −3.13%. | Existing C silver-weight proxy, not a gold link; fine content and periodization separately need assays. |
| DR-2 | Greek mainland, 189 BCE | POL treaty, Attic-quality silver; see BCE-1. | 10 silver minae per gold mina, conditional fine ratio as above. | Regional legal cross-check, not a price for Athenian New Style drachmas. |
| DR-3 | Greece; RB Table 1, column 355 BCE–c. 320 CE, Greece row labelled from 550 BCE | RB p. 414 table cell `10–14`. | Reported scholarly benchmark; no date-specific Athens record or inputs in this table. | E sensitivity only. Do not ship as a late Attic series. |
| DR-4 | Ptolemaic Egypt; original standard 261–260 BCE, types continued into target period | PAN pp. 179–180; gold mnaieion nominally 100 silver drachmas, gold gross 27.80 g, silver tetradrachm gross 14.25 g. Quote on persistence: “at least until the reign of Ptolemy VIII (164–163 BC)”. | 25×14.25/27.80=12.8147 gross-weight ratio. Fine R=12.8147×fAg/fAu if tariff and metallurgical equivalence hold. Text apparently prints 365.25 g vs arithmetic 356.25 g; image check required. | Rejected as late Attic anchor; original tariff outside requested period and persistence of coin types does not establish persistence of free exchange or fineness. |
| DR-5 | Hellenistic Greek world, broad period | BB PDF p. 21 discussion gives 1:10 common outside Ptolemaic Egypt. Text-only inspection, printed locator not confirmed. | Reported historical generalization, not a dated Athens transaction; fine-metal definition must be checked. | Lead/corroborative context only, not independent local observations. |

DR-4 illustrates why the Ptolemaic standard is materially distinct. Its gross drachma equivalent is 14.25/4=3.5625 g, about 17.3% less than APP's 4.31 g Attic proxy; comparing nominal drachma counts without specifying issuer would be misleading. This is not a proposed change to the Attic series. The table in PAN has not been admitted as verified input because the primary image, tariff continuity and assays are missing.

**Disposition late drachma:** retain existing silver-only basis pending R-047-like assay work on late Attic issues and a dated local gold linkage. No new gold:drachma conversion recommended. If an optional regional metal sensitivity is ever implemented, report the assumptions explicitly, not as a historically observed drachma exchange rate.

## 6. Comparison with the shipped data

### 6.1 Baseline reproducibility

Read the repository default branch via GitHub's file interface on 2026-12-08. The tool returned file **blob** SHAs, not a repository commit SHA. These are the exact observed content identifiers; they must not be mistaken for commit IDs. A commit-pinned build and deployed asset comparison remain integration checks.

| Repository path | Git blob SHA |
|---|---|
| `static/data/core/history.json` | `575f5056e512f14c57670e6eab6bfba8225ed3d8` |
| `scripts/data/sources/ancient.ts` | `58d957d67f350d229e722a0d8b8a5639ca19e9a4` |
| `docs/research/m5/gold-silver.md` | `67f053db3d880edc4683b0b6188ee81382138353` |
| `docs/research/m5/golden-refs.md` | `66e1a5d7ca83aafe50006433a7024d9a29a0b381` |

URLs: https://github.com/budjmt/chrono-fx/blob/main/static/data/core/history.json ; https://github.com/budjmt/chrono-fx/blob/main/scripts/data/sources/ancient.ts ; https://github.com/budjmt/chrono-fx/blob/main/docs/research/m5/gold-silver.md ; https://github.com/budjmt/chrono-fx/blob/main/docs/research/m5/golden-refs.md .

`history.fx.XAU` has hub `XAG`, annual values beginning in 1789 and sparse earlier anchors. The stored value is **oz Au per oz Ag = 1/R**, not the quoted `R`. Stored `low` corresponds to high R, and vice versa. `reach=100` is present; actual lookup semantics not tested. The following are original raw keys (not assumed civil-year labels); verify BCE mapping in `period.ts` before constructing tests or inserting a point.

| Raw `year`, `span` | App `value` (low, high), tier | Derived central R and range | Source note / relation to targets |
|---|---|---|---|
| −250, 49 | 0.0833333 (same, same), D | 12 | Treasury gold for silver; existing third-century BCE anchor. |
| 9, 54 | 0.0854054 (0.0798974, 0.0914286), D | 11.709 (10.9375–12.516) | Existing Caesar/Augustus tariff-based estimate; source note 46 BCE–63 CE. |
| 81.5, 17.5 | 0.0977242 (0.0858824, 0.112654), D | 10.233 (8.877–11.644) | Existing 64–99 CE tariff-derived estimate. |
| 301, 0 | 0.0833333, C | 12 | Edict; preserve existing value and existing R7 comparator. |

Within the named target gaps the user-supplied baseline is consistent with the absence of corresponding in-span XAU anchor coverage in the retrieved data. Dense pre-1789 values are absent, not zero. The source note labels and calendar convention need a boundary audit: a raw negative year is not necessarily the BCE numeral, and raw fractional midpoints are not observations of a particular day.

| Target | App baseline | Research recommendation | Numerical delta / coverage |
|---|---|---|---|
| 100–300 CE | No shipped ratio for interval, per brief and inspected anchors | Keep missing; 11–12 check-only, c. 12–12.5 late-reform candidate | No percentage difference from null. 0 unconditional new years out of 201. Benchmark vs adjacent 99 R=10.233: +7.5% to +17.3%; vs 301 R=12: −8.3% to 0%. |
| 200–47 BCE | No shipped ratio, per brief | 189 BCE legal proxy, if separately typed and scoped | 1 of 154 named years potentially supported; 153 remain. Against nearby earlier 12: −16.7%; against later 11.709: −14.6%. No delta vs null at 189. |
| Late Athenian drachma | `X-XAR` anchor raw −304, span 205, C; value 7.21658 dr/oz Ag (low 7.19988, high 7.44993), 4.31 g Ag/dr assumed | Preserve silver series, no default gold linkage | 0 proposed changes; low-weight alternative 4.175 g represents −3.13% vs current central, not a gold-price adjustment. |

The possible one-year legal proxy is an observation-count statement, not a claim that one year's app conversions would be fixed. With reach/interpolation, additional outputs might appear even if a single record is inserted. That would exceed the evidence and must be prevented or explicitly approved as a separate approximation.

### 6.2 Representative conversions (arithmetic, not live app runs)

Use project troy ounce `31.1034768 g` (`scripts/data/sources/bullion.ts`). For a silver-linked denomination with `s` grams fine Ag/unit, `A` units = `A×s/R` grams Au, if the hypothesized metal bridge applies. For 1 oz Au, equivalent silver = `R` oz; currency units = `31.1034768×R/s`. No inference about prices, wages or purchasing power follows without a separate source. All rows below are conditional benchmarks, not shipping proposals.

| Scenario | Existing mass input / reference | Hypothetical result | Interpretation |
|---|---|---|---|
| 1 oz Au, 189 BCE | Treaty 10:1 versus earlier app anchor 12 | 10 oz Ag (311.035 g), versus 12 oz (373.242 g) | Legal proxy yields −16.7% silver relative to earlier anchor; not an app before/after delta. |
| 1 oz Au to Roman denarius, 189 BCE | Existing APP Republican denarius proxy 3.7 g (3.5–3.9) Ag; treaty R≈10 | 84.06 denarii by silver mass (79.75–88.87) | Conditional cross-regional metal comparison, not evidence Rome used treaty rate domestically. |
| 1 oz Au to Attic drachmas, 189 BCE | APP 4.31 g per drachma; treaty R≈10 | 72.17 drachmas by mass; Greek sensitivity 10–14 -> 72.17–101.03 | Not a proved exchange rate at Athens. Suppress default route absent proper scope. |
| 100 denarii, 100 CE | APP assay anchor `value=11.714`, tier B, ≈2.655 g Ag/denarius | At R=11–12: 24.14–22.13 g Au | E benchmark only. Nominal 25-denarius-per-aureus reasoning instead implies a different gold mass, so must not be treated as interchangeable. |
| 100 denarii, 200 CE | APP `value=16.3703`, D, ≈1.9 g Ag/denarius | At R=11–12: 17.27–15.83 g Au | Combines rough coin proxy and regional sensitivity. |
| 100 denarius-equivalents, 238 CE | APP antoninianus tariff equivalent `value=28.2759`, C, ≈1.1 g Ag/unit | At R=11–12: 10.00–9.17 g Au; at unverified 14.4–15.6: 7.64–7.05 g Au | Not observed currency FX; high candidate ratios would materially reduce gold equivalent. |
| 1 oz Au, 300 CE | Near-reform R=12 or 12.5 as scholarly candidate | 12 or 12.5 oz Ag | +4.17% silver if 12.5 instead of 12; not independently verified for 300. |
| 1 oz Au, 301 CE | APP existing Edict R=12, C | 12 oz Ag | Regression must remain unchanged. |

For the underlying app silver-denomination proxy, note that the denomination itself changes meaning in the third century: e.g. 238 CE antoninianus is converted at a nominal tariff to denarius-equivalents. Later APP anchors (268: ~0.05g; 294: ~0.0504g) do not establish circulating fine-metal exchangeability. A new bullion ratio would not independently validate those amounts; avoid circularly checking a metal ratio with coin-content proxies derived from tariff assumptions.

### 6.3 Independence and consistency checks

- **BCE treaty:** two original-language historians report the same contractual relationship. This is textual corroboration rather than independent price measurement. A ratio of 10 and broad Greek 10–14 agree at the lower edge, but the synthesis might incorporate the same treaty or its secondary citations; independence not proved.
- **CE range:** RB 11–12 is compatible with BP/BAG c. 12 near 300. At 12.5 the difference is +4.17% from 12. The latter's source ancestry includes Skeat and Bagnall; overlap with RB's underlying list is unresolved. The 301 legal maximum ratio provides a different documentary instrument, but not an independent market observation, and is outside scope.
- **Coinage counterexample:** reducing 2.655 to 1.9 fine Ag/denarius at an unchanged assumed tariff and Au mass reduces the apparent ratio by 28.4%. This is a dimensional and logical check, not an empirical market cross-check. It supports the baseline decision against extending the tariff series.
- **Primary vs reconstruction:** P300's 40 talents/libra is direct Greek documentary evidence, while the extra 2 talents and conversion to dc are Bagnall's accounting interpretation. Both are evidence about the same gold acquisition. No independent matching fine-silver price was identified.

## 7. Exact handoff proposal (research, not patch)

The only new candidate suitable for restricted legal presentation after review is BCE-1. Preserve original units, location, nature, date precision and conditional purity conversion. The following is a research record, not a schema change or assertion that this object can be imported as-is.

```yaml
id: R-033-BCE-1
historical_date: '189 BCE'
date_precision: year
place: 'Roman–Aetolian peace settlement, Greek mainland'
category: legal_payment_equivalence
original_silver: { amount: 10, unit: mina, quality: 'not inferior to Attic silver' }
original_gold: { amount: 1, unit: mina, quality: unspecified }
reported_weight_ratio_silver_per_gold: 10
fine_ratio_formula: '10 * fAg / fAu (assuming equal-weight minae)'
fine_ratio_proxy: 10
fine_ratio_assumption: 'approximately refined metals; no exact assays'
proposed_tier: D
market_rate: false
validity: 'single treaty event; no neighbouring-year coverage'
source: 'Polybius, Historiae 21.32.8–9'
quote: 'τῶν δέκα μνῶν ἀργυρίου χρυσίου μνᾶν διδόντες'
url: 'https://cts.perseids.org/read/greekLit/tlg0543/tlg001/perseus-grc2/21.32.8-21.34.3'
corroboration: 'Livy 38.11.3–4; same settlement, not independent market evidence'
license: 'ancient text public domain; digital transcription terms to verify for bulk reuse'
review_status: conditional_not_shipped
```

Suggested explanation, if a legal proxy can be represented separately: “189 BCE: Roman–Aetolian treaty allowed gold for part of its initial silver indemnity at ten silver minae per gold mina; the silver was specified as Attic quality. Approximate metal-weight equivalence, not a recorded market exchange. No evidence of validity in other years or at Athens/Rome generally.”

If a scoped legal proxy is supported, the numerical storage in XAU/XAG convention would be `0.1` oz Au/oz Ag; do **not** set fictitious exact confidence bounds from missing assays. Year span zero; reach zero for this candidate, with no interpolation into adjacent observations. The app's current schema may not support an individual zero-reach or regional legal constraint; in that case do not insert it into `scripts/data/sources/ancient.ts` or generate a new `history.fx.XAU` anchor. Maintain as a cited reference record pending a product decision (compare R-054, legal bullion vs market; R-055, regional economies). CE and late-drachma benchmarks should likewise remain in research documentation rather than automatically joining the graph.

### App-side checks required before integration

1. Capture commit SHA and check the deployed history asset against the blob above. Run existing validation and golden tests (`pnpm data:validate`, `pnpm data:citations`, and project Vitest suites). These were **not run** here. Confirm whether repo and live app still match.
2. Audit `src/lib/domain/period.ts`, `history.ts`, `fx.ts`, `convert.ts`, and coverage/summary generation. Confirm raw 189 BCE mapping, raw span boundaries and how `reach=100` affects each current target. In particular, test year 200 BCE, 190/189/188 BCE, 47/46 BCE, 99/100/101, 108, 200, 238, 293, 300/301/302 CE before and after any legal addition. Count outputs newly possible by method and direction; do not count anchor gaps as an actual pair-coverage census.
3. If BCE-1 is approved as a typed legal quote, assert `1 oz Au -> ~10 oz Ag` only in the authorized date/scope and method; reverse `10 oz Ag -> ~1 oz Au`. Outside scope assert unchanged result/no-rate or other pre-existing fallback. Explicitly check no leakage to late Attic drachma by default and no global reach or E interpolation that obscures the missing relationship. If no scope representation exists, retain null and test no regression.
4. Preserve the existing 301 legal comparator (gold/silver 12, candidate R7 in `m5/golden-refs.md`), the old 64–99 anchor (central R≈10.233), and 46 BCE–63 CE anchor (≈11.709). Preserve later known-correct solidus comparator R4b (500 CE, approximately 64.5 g Ag in app baseline) and known correct same-metal paths. Compare `metal`, `cti`, `itc`, most-accurate/most-supported fallback decisions and gold/silver-to-grain/wage routes; source notes, units, worst-tier propagation, reliability slider and output rounding must agree with spec.
5. Audit source-specific licence recording and quote matching. Add no PDF or restricted table to repo. Verify digital-source availability for exact quote, use canonical original-language locator, and record review decision in the existing investigation/provenance workflow. Do not mark R-033 done from this report alone.

## 8. Unresolved items, inaccessible leads and search log

This is a targeted investigation, not an exhaustive corpus-wide papyrological or numismatic audit. The distinction below is between material read but inadequate and material not obtained/fully verified.

| Priority | Source / archive route | What was tried; result | Specific missing relationship or evidence required |
|---|---|---|---|
| 1 | RB supplementary material, publisher DOI https://doi.org/10.1017/S0959774323000355 | Publisher article and PDF opened; supplementary file listed (about 73 KB), but link/file not recovered from available rendering. | Download full source-level table; isolate 100–300 CE, 200–47 BCE and Athens rows; record actual source and locator, observation category, dating, geography, fine metal inputs, duplicates, and terms. Especially 238–244 CE values 14.4 and 15.6. **Manual download:** use Supplementary materials on publisher page. |
| 2 | Skeat 1964, *Papyri from Panopolis in the Chester Beatty Library, Dublin*, p. 152; P300 via DDbDP | BP n. 14 points to 12.5; the primary P300 transcription was read, but the relevant Skeat argument and its complete inputs not retrieved. | Obtain printed p. 152 and preceding/following pages from library/Chester Beatty catalogue; identify exact gold and silver records and their matching date/quality; distinguish official calculation from actual exchange. |
| 3 | BAG NYU ISAW https://sites.dlib.nyu.edu/viewer/books/isaw_basp000005/1 | High-res scan text read at pp. 27–28; page-image retrieval attempts failed. | **Manual download:** https://mc.dlib.nyu.edu/files/books/isaw_basp000005/isaw_basp000005_hi.pdf ; inspect PDF pp. 43–44 (printed 27–28); follow all cited papyri to primary text. Determine whether any independent silver quote actually predates 301. |
| 4 | P.Sarap. 89c, 90 / P.Bad. 37, TM17115, papyri.info; printed editions/library route | P.Sarap. 90 record displayed incomplete editorial material; full edition not recovered. GitHub DDbDP repository path lookup returned 404. CUV and VER discuss same record. | Complete Greek letter, apparatus, date, monetary/weight meaning of chrysous and drachma, and exchange counterpart; confirm editorial readings. CUV's and VER's alternatives must be reconciled, not arbitrarily selected. |
| 5 | CUV publisher IFAO, pp. 123–127; original Zucker (1912) Qirtasi inscriptions L325, L328, L343 | Article text read; image retrieval unsuccessful. Original inscriptions/plates not directly verified. | Inspect original inscription images and editions, reconcile quantities and actual nature of expense, precise dating and fine-metal definitions. Verify IFAO reuse terms. |
| 6 | SUET 54.2, BP p. 27 n. 19 and Harris cited there | Secondary discussion read; primary passage not fully independently checked. | Exact primary gold sale wording, date or terminus relative to 47 BCE, whether sestertii denote actual silver payment, contemporary bullion-quality evidence, gold fineness. If no date, report as undated narrative only. |
| 7 | PAN 2016, ZPE 197 pp. 179–180; publisher/author copy; BB catalogue PDF p. 21 | Text examined, no page-image verification. | Image-check arithmetic and fineness; original Ptolemaic tariff and evidence of in-scope continuation; this remains Ptolemaic only. BB printed page, date/edition and primary basis for 1:10. |
| 8 | Athenian inscription studies, e.g. https://research-bulletin.chs.harvard.edu/2016/04/13/an-athenian-decree-revisited/ | Located lead on metrology/coin regulation, not verified as a gold-silver quote. | Search late Hellenistic Attic gold payment inscriptions/Delian accounts and actual contemporary assays. A bronze–silver ratio is not sufficient. Match New Style chronology and silver fineness. |
| 9 | Harper Roman Egypt price dataset, DARMC Scholarly Data Series 2016-5; existing project `ancient.ts` and earlier research | Inspected project use; did not download and audit entire workbook in this task. | Review gold prices in sheet “Silver prices 4C” and any pre-301 matching fine silver price and units; project uses post-301 gold prices and assumed R to derive silver equivalents, so cannot use those derived values to establish R. |
| 10 | Roman coinage studies: Butcher & Ponting full monograph, Walker metrology, MER-RIC Estiot/Mairat; R-047 | BP preview consulted; other material is known from project citations, not a new full assay audit. | Matched issue-level bulk Au and Ag analyses plus demonstrable contemporary exchange. Assays alone do not answer R-033. |

Search families actually pursued in this investigation: Roman imperial gold/silver market ratio, papyri and chrysous, late-third-century gold prices (Panopolis, Bagnall, Skeat), gold/silver ancient ratios (Ross and Bettenay), Roman Republican treaty and Polybius/Livy original text, Hellenistic/Ptolemaic metal parity, late Athenian drachma/metrology, Caesar gold price. Sources included Cambridge Core, publisher preview, NYU ISAW, papyri.info/IDP, IFAO, Perseus and Latin texts, author copies, Bundesbank and the project GitHub repository. This produced a legal point and several scholarly leads, not independently verified contemporaneous market metal prices across the requested windows.

### Acceptance and remaining limitations

- All three named targets have a disposition. The positive BCE treaty finding is narrow and does not close the BCE market-ratio question. The CE benchmark is useful but not a verified annual market series. The late drachma has no new local gold link.
- S1: original-language treaty and P300 excerpts have record locators; RB and BP page images inspected. Other sources with incomplete images/editions are explicitly marked provisional or leads. Fine-metal purities for the treaty are unknown; its 10 is a weight-based legal equivalence, not an exact assayed fine ratio. No fabricated daily or annual observations.
- S2: actual existing history anchors and arithmetic sensitivities compared; independent market cross-checks not established; only Git blob SHAs retrieved, not commit-pinned build. No live conversion or coverage count run.
- S3: proposed grades reflect intended use, not merely the prestige of a source. D for restricted legal proxy is a research judgment; E for broad scholarly sensitivity; no tier assigned to an unresolved rate. No change to project-wide tier rules.
- S4: missing sources and specific relationships recorded above. Continue with RB appendix and Skeat before widening search. A negative result does not establish that no evidence exists.
- S5: this single Markdown file combines report and handoff as expressly requested; no separate HANDOFF or TASK file, branch, commit or repository mutation made. Save to `docs/research/incoming/2026-12-08-R-033-deep-research.md` or triage into the appropriate investigation folder. Proposed status: open with verified legal subfinding and unresolved market-data research, not done. Integration and legal-proxy policy decision belong to the app team.
