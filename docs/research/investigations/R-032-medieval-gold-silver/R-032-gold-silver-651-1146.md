# R-032: Gold:silver ratio 651–1146, shippable

Research report — 2026-12-07 | ChronoFX | Researcher: ChatGPT (GPT-6.2)

Suggested destination: `docs/research/incoming/2026-12-07-R-032-deep-research.md` (untriaged), or the investigation's `REPORT.md` after independent verification. This is a research proposal, not a production patch or a claim that the task is done. Builds on the supplied R-032 brief, `CONTEXT.md`, `PROTOCOL.md`, `REPORT-TEMPLATE.md`, `BACKLOG.md` and `spec.md`, particularly §4.2, §6.3 and D11. The prior M5 reports and committed data were not independently retrieved in this pass; their numerical baseline is as supplied by the task owner. Research sources accessed 2026-12-07; local research downloads not retained. Dates are CE unless marked AH; all ratios below are **grams fine silver per gram fine gold** (Ag/Au), not the inverse. Derived figures are identified explicitly.

## 1. Headline findings and disposition

**One licensable, directly quotable legal-price candidate was located:** Charles the Bald's Edict of Pîtres, dated 25 June 864, chapter 24. It caps the sale price of highly refined gold at twelve pounds of silver in new, pure pennies per pound of gold. The University of Cologne's Capitularia project provides a manuscript transcription under CC BY-SA 4.0. Under the ideal pure-metal standard this gives a **nominal legal maximum of 12 g Ag/g Au**. The actual fine-metal ceiling is conditional on the fineness of both commodities. It is not an observed market price, annual mean, or evidence of a century-long ratio.

The evidence is sufficient to propose a geographically scoped legal-standard anchor, subject to independent transcription and metrological checks and the project's acceptance of a legal-cap proxy. It is **not** sufficient to recommend an unqualified global market/bullion series. If the current data model cannot preserve the distinction between a cap and a transaction and identify the regional scope, retain this in research only rather than automatically activate the bridge.

| Named target | Disposition | Best result | Eligible for public distribution? |
|---|---|---|---|
| Carolingian / Frankish | Positive, qualified candidate | 864 West Francia: 12 nominal legal maximum | Yes for the licensed evidence and independently derived nominal figure, with attribution and applicable share-alike; actual fine-market ratio not established |
| Byzantine | No eligible new observation | Seventh-century hexagram valuation implies about 17.55 if a disputed tariff is accepted | No confirmed reuse terms for modern source; exchange-value premise uncertain; no new in-gap transaction |
| Islamic | No eligible new observation | 1128 Bukhara: scholarly reconstruction of 7.5; promising primary-text trail | UNESCO item licence not established; original text and conversion units not yet verified |

The supplied MMIE range of 10.5–13.0 (six periods, 698–1065) remains validation only. Its numeric agreement with the Frankish legal cap is a plausibility check, not confirmation of either market prices or regional equivalence. The 1128 Bukhara result is outside the MMIE date range. Neither the miliaresion tariff nor the book-value mancus is reinstated.

**Status recommendation: open / partial finding, awaiting verification and integration decision.** No production files changed, no app tests run, and no repository commit claimed. This is a targeted search, not an exhaustive survey of every surviving medieval document.

## 2. Source and licence register

The distinction between open access and permission to redistribute is deliberate. Short research quotations below identify the evidence; permission to ship a source-derived series is a separate question. Where a historical text is public domain but its digital edition is not, the edition's terms must still be considered.

| Key | Source, edition and locator | Access / reuse evidence | Decision |
|---|---|---|---|
| F1 | Charles the Bald (864), *Edictum Pistense*, BK 273, part B, c. 24; Rome, Biblioteca Vallicelliana, C.16, fol. 68v; Capitularia: Edition der fränkischen Herrschererlasse (University of Cologne; project led by Karl Ubl), online manuscript transcription | Transcription: https://capitularia.uni-koeln.de/en/mss/rom-bv-c-16/ ; catalogue and date: https://capitularia.uni-koeln.de/en/capit/post840/bk-nr-273/ ; terms: https://capitularia.uni-koeln.de/en/project/tech/ and https://capitularia.uni-koeln.de/en/sitenotice/ | **CC BY-SA 4.0** for text, not images. Eligible with credit, link to licence, indication of transcription normalization/adaptation and applicable share-alike. |
| F2 | Boretius, A., & Krause, V. (eds.). (1897). *Capitularia regum Francorum*, vol. II. MGH Legum sectio II, no. 273, pp. 310–328 (entire edict; precise printed page of c. 24 not independently confirmed) | https://www.dmgh.de/mgh_capit_2/index.htm#page/318/mode/1up ; scan catalogue https://commons.wikimedia.org/wiki/File:Capitularia_regum_Francorum_(IA_capitulariaregum02bore).pdf | Historic edition public domain in the US; scan catalogue states publication before 1931. Exact page image not obtained; not relied on for transcription. Verify scan and local rights before using as alternative source. |
| F3 | Sarah, G. (2010). *Charlemagne, Charles the Bald and the Karolus monogram coinage: A multi-disciplinary study*. Numismatic Chronicle, pp. 232–233 for the relevant periods and assay discussion | https://www.academia.edu/490314/Charlemagne_Charles_the_Bald_and_the_Karolus_monogram_coinage_A_multi_disciplinary_study | Text consulted; no explicit open reuse licence located. Independent physical plausibility check only, not shipped data. |
| B1 | Morrisson, C. (2002). Byzantine money: Its production and circulation. In A. E. Laiou (ed.), *The Economic History of Byzantium: From the Seventh through the Fifteenth Century*. Dumbarton Oaks, pp. 921 (Table 4), 928–929 | https://reosh.ru/wp-content/uploads/2016/03/EHB42-Byzantine-money.pdf ; legacy publisher route http://www.doaks.org/EconHist/EHB42.pdf (not verified in this pass) | PDF page images checked at the cited pages; no affirmative redistribution licence established. Check/research only. |
| I1 | Davidovich, E. A. (1998). Coinage and the monetary system, Central Asia section. In M. S. Asimov & C. E. Bosworth (eds.), *History of Civilizations of Central Asia*, vol. IV, part 1. UNESCO, chapter pp. 395–424, relevant p. 405; ISBN 978-92-3-103467-1 | https://en.unesco.org/silkroad/sites/default/files/knowledge-bank-article/vol_IVa%20silk%20road_coinage%20and%20the%20monetary%20system.pdf ; UNESCO terms https://www.unesco.org/en/open-access/resources | Printed p. 405 read from accessible text; screenshot attempt unsuccessful (PDF extract page 11, counting first page as 1). No item-specific licence established. Check only; do not ship. |
| I2 | *Measuring the Medieval Islamic Economy* (MMIE), Western University, Money and Coinage / Exchange Rates | https://www.medievalislamiceconomy.uwo.ca/money_coinage/exchange_rates/index.html ; https://www.uwo.ca/terms-of-use.html | Restrictive terms, project validation-only ruling. No raw series redistributed or used to generate a new candidate. |
| I3 | Princeton Geniza Project (PGP), digital records 6435, 8194, 40878; PGP metadata repository | https://geniza.princeton.edu/en/documents/6435/ ; https://geniza.princeton.edu/en/documents/8194/ ; https://geniza.princeton.edu/en/documents/40878/ ; https://github.com/princetongenizalab/pgp-metadata | Repository describes metadata dataset as CC BY-NC 4.0; this is not a blanket grant for third-party images, editions or transcriptions. Noncommercial use could be compatible if exact data fields are included under that licence. No rows eligible on dating and metrological grounds in this pass. |
| I4 | al-Narshakhī, *Tārīkh-i Bukhārā*, Persian abridgment/translation by al-Qubāwī, 1128; editions by C. Schefer (1892) and N. Lykoshin (1897); English translation R. N. Frye (1954) | See §7 for access routes | Medieval original and nineteenth-century editions potentially public domain; specific passage not read in original, exact digital terms not established; lead only. |

### Terms actually located

- F1: Capitularia technical page states, “The website and its contents (except images) are licensed under Creative Commons:” followed by “Attribution-ShareAlike 4.0 International”. Licence text: https://creativecommons.org/licenses/by-sa/4.0/ . This expressly covers the text used here. Suggested credit: *Edictum Pistense (BK 273), Rome BV C.16, fol. 68v, Capitularia project, University of Cologne, CC BY-SA 4.0; abbreviated quotation/spacing as noted; derived calculation by ChronoFX*. No manuscript photograph included. Keep the cited extract and any licensed adaptation appropriately attributed and licensed; review how that is recorded in the public data/attributions manifest rather than assuming the entire application must change licence.
- I1: UNESCO's general open-access policy says pre-July-2013 resources are deposited “on a case-by-case basis”. That general policy is not proof that this 1998 chapter is CC licensed. The item needs an explicit rights statement or a permission grant.
- I2: Western University's terms, Proprietary Rights section, restrict the ability to “copy or distribute by any means the Content or any portion of it”. The supplied project ruling is validation only; this report does not infer that noncommercial status alone makes redistribution permissible. Benchmark use remains subject to the actual terms. The six figures are not reconstructed from the site.
- I3: PGP metadata repository describes the dataset as released under a noncommercial Creative Commons Attribution 4.0 licence (CC BY-NC 4.0). The exact licensed files and record fields should be verified against the repository's licence before any distribution. Record-page transcriptions and holding-library images have separate potential rights.

## 3. Candidate evidence table — eligible source

| ID | Date and precision | Place / jurisdiction | Classification | Original coin/assay inputs | Derived g fine Ag / g fine Au | Tier proposal | Evidence and locator |
|---|---|---|---|---|---|---|---|
| R-032-FR-864 | 864-06-25, edict date at day precision (catalogued by F1; historical Julian convention); effective duration unknown | Pîtres, kingdom of Charles the Bald (West Francia); not automatically all Frankish lands | Legal maximum sale price of refined gold in new silver pennies; neither market nor accounting rate | 1 libra highly refined gold; 12 librae of silver in new pure denarii; legal purity descriptors only, no numerical assays for the transaction | 12 under ideal equal fine-weight standards; actual legal ceiling = 12 × fAg/fAu if same weight libra | C for a local nominal legal-standard proxy; E for deep-history metal conversion under project policy; do not label a market observation A | F1, Rome BV C.16 fol. 68v, BK273 B c.24: “nisi duodecim libras argenti”; gold and silver qualifiers in the surrounding clause below. CC BY-SA 4.0. |

### 3.1 Original evidence and interpretation

F1's manuscript transcription (literal display excerpt, with the site's markup-induced word spaces) reads:

> V t in omni Regno nostro non amplius vendatur libra auri puris simi cocti nisi duodecim libras argenti nisi de nouis et me ris de n ariis

Working translation by the researcher: throughout our kingdom, a pound of the most pure refined gold shall not be sold for more than twelve pounds of silver, in new and pure pennies. The repeated *nisi* is present in this witness; compare the critical edition before selecting the canonical citation string. This is a paraphrase of legal force rather than a claim of actual trades. The date is from the Capitularia catalogue of BK 273 (25 June 864), not inferred from a coin issue or regnal year. Chapter 23 contains an October commencement provision for restrictions on unpurified metal; that does not establish a separate precise commencement or expiration for the cap in chapter 24. Record the edict date, with effective-from and effective-until unknown unless the edition confirms otherwise.

For citation checks, the contiguous phrase `nisi duodecim libras argenti` is convenient, but it should be accompanied by the complete contextual clause above in research notes so that the legal maximum and new-coin requirements are not lost. Manuscript folio and chapter are the verified locator; no claim that the printed MGH page or manuscript image was inspected.

The second part of c. 24 values another grade of refined gold unsuitable for gilding at ten pounds of new pure silver pennies per pound of gold. Do **not** create a second fine-metal observation of 10:1. Its conditional fine ratio would be `10 × fAg / fAu_inferior`, and `fAu_inferior` is unknown. The clause distinguishes quality grades, rather than reporting a second simultaneous price for identical fine gold.

### 3.2 Derivation, fineness and uncertainty

Let `LAg` and `LAu` be grams per libra in the respective weighing conventions, and `fAg` and `fAu` be mass fractions of fine metal. The legal maximum fine ratio is:

```text
Rmax = (12 × LAg × fAg) / (1 × LAu × fAu)
     = 12 × fAg/fAu     if LAg = LAu
Rnominal = 12           if both materials are treated as pure (or equal fineness)
```

No absolute Carolingian pound in grams is needed for the ideal equal-weight calculation. That cancellation does not prove that coin pounds and bullion pounds had identical practical weights. The assumption of common units and the possibility of an accounting rather than physical pound of coined silver must be verified. Do not manufacture a penny weight, an assay percentage for the gold, or a count of pennies per pound to obtain 12.

F3, p. 233, gives an average silver fineness of 94.2% for the post-864 second group/period of Charles the Bald's Karolus monogram coinage, compared with 66.7% for the earlier group. P. 232 provides the period context. These are numismatic measurements, not measurements of the metal handed over under chapter 24; the sample is not an exchange transaction. Use them as a separate material check only. In particular, assuming the average of this coin sample applied to new pennies in an 864 sale is an additional assumption, and the gold has no matching assay. F3 is text-checked, not independently page-image checked in this pass.

| Scenario (derived; not additional observations) | fAg | fAu | Ag/Au | Relative to ideal 12 |
|---|---:|---:|---:|---:|
| Nominal legal standard | 1 | 1 | 12 | 0% |
| Illustrative use of F3 post-reform mean; pure gold assumed | 0.942 | 1 | 11.304 | −5.8% |
| Same silver mean; hypothetical 98% gold | 0.942 | 0.98 | 11.535 | −3.88% |

These are sensitivity scenarios, not a confidence interval or the known range of market prices. The law is an authoritative statement of a ceiling; the uncertain parts of conversion are the fine-weight assumptions, actual compliance and the use of that ceiling as a point estimate. Actual gold could exchange for less than the legal ceiling, and observed trade could violate it. Do not infer a lower bound.

## 4. Other regional evidence — not approved for distribution

| ID | Date precision / geographical scope | Type | Coin or assay inputs | Derived or reported Ag/Au | Evidence / decision |
|---|---|---|---|---:|---|
| R-032-BY-HEX | Seventh century; hexagram introduction 616 (outside gap); possible circulation overlap from 651 to the later seventh century; not an effective-dated interval | Conditional nominal coin valuation, not a market price | B1 Table 4: solidus 4.50 g, 98% Au; hexagram 6.72 g, 96% Ag; assumed 12 hexagrams per solidus | 17.554 derived; approximately 18 reported | B1 printed p. 921, PDF p. 28 (zero-based 27); heading “Seventh Century, 602–717”; p. 928, PDF p. 35 (zero-based 34): “If its value was indeed 1/12 of a solidus, the gold:silver ratio would have been 1:18”. Both page images checked. Conditional hypothesis; not established for any specific year in 651–1146; reuse unknown. |
| R-032-IS-BUK | 1128, year precision as reported; Bukhara/Transoxania | Scholarly reconstruction from local monetary/metal prices; not verified original transaction | I1 does not provide a matched numerical assay for both metals in the sentence reporting the ratio; original quantities/weight-system conversion still needed | 7.5 reported, not independently derived from verified originals | I1 printed p. 405, PDF extract p. 11: “In 1128, for instance, the ratio of gold to silver was 1:7.5.” Cites Davidovich (1960), pp. 93–98. Text only, image check failed. Licence unknown for this item. |
| R-032-IS-PGP | Undated in records reviewed; medieval Geniza material; individual place and exact date unestablished | Coin/accounting exchange evidence; possible actual exchange in individual documents | PGP 6435: 322 dirhams for 7.5 dinars; PGP 8194: underweight dinar and dirham amount; PGP 40878: petition draft with 36 dirhams per dinar | Not derivable responsibly | PGP record identifiers in I3. Missing matched fine weights and sufficiently precise dated scope; no candidate values. |

### 4.1 Byzantium

For the hexagram, `12 × 6.72 × 0.96 / (4.50 × 0.98) = 17.5543`. Gross-weight equivalent without fineness is 17.92. The difference from the reported rounded 18 is about −2.5%, explicable by rounding and/or whether gross or fine weight was intended. This calculation depends entirely on the disputed twelve-to-one coin tariff. It is not an independent market estimate. The table's broad 602–717 heading is a numismatic period, not a continuous series of exchange-rate evidence. B1 p. 928 discusses diminishing issues towards the end of Constantine IV's reign; it does not establish the same tariff at every date of circulation. The observation cannot be assigned to 651, 680 or 717 simply because such a year lies in a broad era.

B1 p. 929 (PDF p. 36, zero-based 35, image checked) distinguishes the miliaresion's tariff from its metal valuation, describing a value “greater than the market price for the metal”. This reinforces the pre-existing exclusion. No new Byzantium market quote was established between 651 and 1146. The 1147 Odo of Deuil reference belongs outside this task and is not backdated.

### 4.2 Islamic regions

Davidovich's Bukhara ratio is important because it appears to trace to a historical description of bullion values against a common circulating currency, not just a nominal dinar/dirham count. The primary route is the 1128 Persian redaction of Narshakhi's history. The surrounding text and historical currency units must be checked before adopting it. Search leads suggest a comparison of silver weight priced in Ghitrifi money with a mithqal of red gold also priced in that money; the silver price appears with variant 70/72 readings in secondary material. These leads are unverified. The correct arithmetic would be `R = (gold price / silver price) × (fine silver quantity / fine gold quantity)`, after normalizing the quantities to a common weight system. Neither assuming the Islamic standard 7:10 weight relation applies to this particular locality, nor treating a copper/token dirham as a silver weight, is justified without the original. No numerical result is proposed from those unverified inputs.

PGP records offer direct documentary routes. Record 6435's 322/7.5 is about 42.93 **coin units** per dinar, not grams of silver per gram of gold. Record 8194 concerns an underweight dinar; its normal-dinar equivalent is editorial interpretation and does not establish the composition of the exchanged silver. Record 40878 is a draft petition, not necessarily completed trade. For each, a dated and localized exchange plus contemporary matched coin types and fine contents would be necessary. Do not multiply medieval nominal coin ratios by a single universal dirham weight.

MMIE's exchange-rate page identifies source groupings involving Ashtor and Goitein (Egypt), Ashtor (Iraq and Syria). A modern publication ultimately drawing on those same texts is not an independent check merely because the author differs. No independence of the Bukhara result from the full MMIE dataset was established by record-level comparison; its year is outside the supplied benchmark range. The Frankish law is independently sourced from a different legal tradition; F3 is an independent numismatic measurement, not an independent price observation.

## 5. Comparison with supplied baseline and app impact

No repository snapshot or commit hash was inspected; the existing values and absence below are **supplied by the task owner**, not measured from the deployed app. Prior sources and tiers cannot be re-certified in this report. Percent comparison uses `(candidate/reference − 1) × 100`.

| Date / reference | App now / supplied benchmark | Candidate comparison | Difference | Interpretation |
|---|---|---|---:|---|
| 350–650, Harper | ≈14.4, adjacent existing reference | 864 cap proxy 12 | −16.67% | Non-contemporaneous; not a join calibration |
| 651–1146 | No shipped ratio; 496 inclusive annual labels | 864 nominal cap 12 only | Undefined vs missing | At most 1 annual label potentially enabled; not a full-year observation |
| 698–1065, six MMIE periods | 10.5–13.0 validation range | 864 cap proxy 12 | +14.29% vs 10.5; −7.69% vs 13.0 | In aggregate range; different geography and type; exact period comparison unavailable |
| 1147, Constantinople Odo/Morrisson | ≈10.3, adjacent existing reference | 864 cap proxy 12 | +16.50% | Non-contemporaneous and different market; no interpolation justified |

No MMIE comparison is made for the early hexagram scenario or 1128 Bukhara, because their relevant dates do not overlap the supplied validation period. The actual six period boundaries and six individual ratios were not supplied, and cannot be reverse-engineered from a minimum and maximum. Do not claim six matches or count the number of MMIE points passed. The benchmark is a range, not an acceptance tolerance.

If an 864 year-level anchor is accepted and the application can keep it isolated, `1/496 = 0.202%` of the gap's annual labels would be nominally covered (495 remain). This is an upper bound on newly enabled years from the evidence, not on the number of newly working currency pairs. If the application cannot distinguish a legal cap from a default conversion value, the recommended production coverage increase is **zero** until that is resolved. No evidence justifies constant values, linear interpolation, or extension from either adjacent reference over the gap.

### Representative conversion arithmetic (not app outputs)

| Case | Under nominal 864 cap, equality assumed | Under assay sensitivity scenario, R=11.304 | Interpretation |
|---|---:|---:|---|
| 10 g fine gold → fine silver | 120 g | 113.04 g | −5.8% relative to nominal; both conditional ceilings, not expected sale proceeds |
| 10 g fine silver → fine gold | 0.8333 g | 0.8846 g | +6.16% relative to nominal reciprocal; equality illustrative only |
| 1 solidus assumed 4 g fine gold → deniers assumed 1.5 g fine silver each | 32 deniers | 30.144 deniers | −5.8%; assumed coin weights are illustrative only, **not** newly sourced or asserted app values |

For actual in-app coin contents `gAu` and `gAg`, the count of silver units per gold unit is `gAu × R / gAg`. For a silver-denominated wheat price `p` in g fine Ag per physical grain unit, the conditional purchasing capacity of an amount `A` of fine gold is `A × R / p`, **only if** the gold/silver and grain valuations can be used for the same relevant place/date. No new wheat price or wage observation has been established, so no numerical wheat or labour conversion is asserted. The 806 and 829 prices and the Reims wage mentioned in the R-045 backlog are not unlocked just by an 864 point.

## 6. Integration recommendation / handoff

Suggested research record (illustrative schema, not application code):

```yaml
id: R-032-FR-864
observation_date: '864-06-25'
date_precision: day
calendar: historical Julian convention
observation_kind: legal_maximum
source_geography: kingdom of Charles the Bald (West Francia)
effective_from: null
effective_until: null
original_gold_quantity: 1 libra highly refined gold
original_silver_quantity: 12 librae new pure silver denarii
ratio_direction: grams fine silver per gram fine gold
nominal_ratio: 12
fine_ratio_observed: null
fine_ratio_formula: 12 * fAg / fAu # conditional on common weight libra
assumption_for_nominal_ratio: common libra, ideal equal purity
market_rate_observed: false
source: Capitularia, BK 273 B c.24, Rome BV C.16 fol.68v
url: https://capitularia.uni-koeln.de/en/mss/rom-bv-c-16/
quote: nisi duodecim libras argenti
license: CC BY-SA 4.0 (text only)
proposed_proxy_tier: C
proposed_deep_history_conversion_tier: E
status: candidate_pending_verification_and_scope_decision
```

Proposed public note if the app explicitly supports this type of valuation: “West Francia, Edict of Pîtres (864): maximum legal price of highly refined gold in new pure silver pennies. Twelve to one by nominal weight; actual fineness, traded prices and duration are uncertain. Not a general medieval market rate.”

The historical instrument itself is official evidence; that does not promote the derived bullion proxy to tier A. Spec §4.2 restricts the bullion bridge to C or lower, and §6.3 assigns E to deep-history conversions through metal. A more conservative D observation grade may be appropriate if used as an approximate price rather than only as a legal-standard comparator. Never turn this legal cap into an unrestricted global default or label it a market average. No schema change is proposed as part of this research task; the precise list/table and key for production insertion are unverified because the repo was not inspected. `scripts/data/sources/ancient.ts` and `src/lib/domain/fx.ts` are likely review points based on the supplied context, not confirmed implementation targets.

App-side checks required before merge:

1. Identify the actual existing ratio table, source registry and commit hash; capture the baseline values/tiers from `static/data/core/history.json` and engine paths. Check that 650 and 1147 retain their existing references and all currently missing years (651, 863, 865, 1146 and others) remain missing if only the 864 observation is enabled.
2. Check whether the engine can use a legal ceiling only in a geographically and methodologically appropriate path, or whether a global XAU/XAG hub silently spreads it. If it cannot, keep as research-only. Check how exact-date evidence is represented in an annual pin without misrepresenting it as an annual mean.
3. Verify both directions with reciprocal arithmetic and units (grams versus troy ounces), no double conversion, no unintended interpolation or reach/anchor extension. Confirm the weakest-tier propagation and note shown to users.
4. Run same-metal and existing golden conversions before/after; compare all newly successful, changed or failed pairs, including method fallback order, same-year and cross-year pins, wheat/barley/labour paths, and slider/coverage summaries. Check known correct adjacent and modern results do not change. No quantitative affected-pair count or regression risk bound is possible without this run.
5. Verify F1 quote against the canonical edition and source checker; inspect the critical-edition page; settle weight conventions and legal effective scope; preserve the licence and attribution in the public source manifest. Run `pnpm data:citations`, `pnpm data:validate`, relevant golden tests and coverage regeneration only after authorization. The integration agent should decide whether an observation record, not an FX entry, is the proper representation.

## 7. Unverified leads, blocked material and next steps

These are acquisition instructions, not evidence sufficient for a candidate. A source in this section must be reopened and its original passage located before use. No unavailable scan has been described as image-checked.

| Region | Lead / bibliographic route | Attempt and blocker | What would settle it |
|---|---|---|---|
| Frankish | Boretius & Krause (1897), MGH Capit. II, no. 273, pp. 310–328 | dMGH viewer URL located but navigation did not expose the exact page image. Internet Archive scan URL https://archive.org/download/capitulariaregum02bore/capitulariaregum02bore.pdf and direct Wikimedia scan access unsuccessful | Fetch whole volume from Commons/IA/dMGH, locate c.24 by page image, compare all critical variants with F1, verify whether printed page 318 is the correct locator (not established). Examine adjacent monetary chapters for weight/coin-pound definitions and the effective date. |
| Frankish | Frederic Seebohm, *Tribal Custom in Anglo-Saxon Law*, early twentieth-century edition, pp. 191–192, https://www.gutenberg.org/files/56145/56145-h/56145-h.htm | Historical interpretation located; it uses the same edict, not a second market observation | If needed, verify title-page edition and passage to support interpretation, not independence. Mancus/book values remain excluded. |
| Byzantine | M. F. Hendy (1985), *Studies in the Byzantine Monetary Economy c. 300–1450*, Cambridge University Press, pp. 278–279, 494–495, cited by B1 | Bibliographic pointers identified, relevant pages not read | Library copy or authorized e-book; identify original source for 12 hexagrams per solidus and whether that is actual exchange, legal tariff, or modern inference; obtain reuse basis. |
| Byzantine | *Chronicon Paschale*, ed. L. Dindorf (1832), and Theophanes, ed. C. de Boor (1883–1885), citations in B1 p. 928 n. 46 | Primary-text references identified from modern chapter, originals not inspected | Retrieve public-domain editions via archive or research library; read the Greek and printed locator; distinguish issue/weight evidence from price evidence. These references are not claimed to contain a gold/silver ratio. |
| Byzantine | Philip Grierson (1999), *Byzantine Coinage*, Dumbarton Oaks; further hexagram scholarship | Search results locate a nominal-value discussion; not sufficient to establish independent market evidence or permission | Find an independently documented contemporaneous bullion sale or dated exchange with matched coin types, not a repetition of the same tariff hypothesis. |
| Islamic | Narshakhi, *Description topographique et historique de Boukhara*, Persian edition C. Schefer (1892), Paris; https://ge.nii.ac.jp/ncid/BA74576231 ; https://onlinebooks.library.upenn.edu/webbin/book/lookupid?key=ha009031877 | Edition/catalogue leads; UPenn access failed; no original passage read | Library/Gallica/HathiTrust copy; locate coinage chapter (Ghitrifi dirham discussion), 522 AH/1128 comparison; photograph or read the original Persian page, transcribe both prices, verify whether the date dates the prices or the redaction. |
| Islamic | Narshakhi, *Istoriia Bukhary*, Russian translation N. Lykoshin (1897), Tashkent; https://search.rsl.ru/ru/record/01003679664 ; https://elib.shpl.ru/ru/nodes/100689-narshahi-m-istoriya-buhary-locale-nil-tashkent-1897 | Catalogue routes identified, passage not verified | Public-domain Russian edition scan; coin-minting chapter; compare 70/72 variant and gold/silver weight terms against Persian. |
| Islamic | Narshakhi, online Persian text https://dawawin.ir/narshakhi/tarikh-bokhara/18/ | Page fetch unsuccessful; general https://dawawin.ir/license/ does not establish rights for every book | Retrieve exact original passage and provenance; use historical edition if the modern site does not grant rights. |
| Islamic | R. N. Frye (trans.). (1954). *The History of Bukhara*, Cambridge, MA: Medieval Academy of America; candidate scan https://pahar.in/pahar/Books%20and%20Articles/Central%20Asia/1954%20The%20History%20of%20Bukhara--translated%20from%20Persian%20by%20Frye%20s.pdf | Search lead only; full scan and relevant pages not read | Compare translation with public-domain Persian/Russian editions; confirm translation rights separately. |
| Islamic | Davidovich (1960), pp. 93–98, cited in I1 p.405 | Citation chain found, original 1960 work not read, full title not verified from bibliography in this pass | Read I1 bibliography to identify exact publication, acquire relevant pages, verify metrology and source of calculated 7.5. Obtain a licensed or public-domain underlying record. |
| Islamic | J. L. Bacharach, research on medieval Egyptian monetary movements (1983); S. Bolin (1953), *Mohammed, Charlemagne and Ruric*, DOI https://doi.org/10.1080/03585522.1953.10409898 | Search snippets suggested reconstructions and fiscal exchange ratios; no passage fully verified for shipping; copyright/terms unresolved | Follow original references, distinguish fiscal, accounting and market rates, match fineness and weight; seek public-domain editions (including nineteenth-century literature cited by Bolin). Do not treat search snippets as observations. |
| Islamic | *Encyclopaedia Iranica*, “Dirham ii. In the Islamic Period”, https://www.iranicaonline.org/articles/dirham/dirham-ii-in-the-islamic-period/ | Metrological lead; no qualifying dated exchange observation verified | Check weight-system definitions and primary citations; a conventional dirham/mithqal weight relation alone does not give a gold/silver price. |
| Islamic | PGP metadata and documentary records I3 | Three promising individual records reviewed; not enough for dated fine ratio. No bulk metadata extraction undertaken. | Search dated documentary exchange records (including Arabic/Judaeo-Arabic terminology), obtain paired date/place/coin assay evidence and explicit licence of the field being distributed. |

**Download (manual step):** https://commons.wikimedia.org/wiki/File:Capitularia_regum_Francorum_(IA_capitulariaregum02bore).pdf — download the original volume as `.cache/books/capitularia-regum-francorum-ii-1897.pdf`, find BK273 c.24 and record the printed and PDF page numbers. The page hint above is only a locator to investigate.

**Download (manual step):** https://elib.shpl.ru/ru/nodes/100689-narshahi-m-istoriya-buhary-locale-nil-tashkent-1897 — if available, acquire the historical translation as `.cache/books/narshakhi-lykoshin-1897.pdf`; confirm the edition and the passage with the Persian text before deriving any ratio.

## 8. Search coverage and residual gaps

The following describes search routes used, not an exhaustive list of hits. Searches combined terms for gold/silver ratios, bullion, monetary law, dinar/dirham and coin weight, in English and relevant Latin/French/German or Persian/Russian-oriented catalogue terms.

| Region | Search routes and representative queries | Outcome |
|---|---|---|
| Carolingian | Capitularia Cologne, MGH/dMGH, Internet Archive, Wikimedia Commons, Gutenberg, numismatic literature: Edict of Pîtres / Pistense / libra auri / duodecim libras argenti; Charles the Bald denier fineness | New licensable text; independent assay plausibility check; critical scan unresolved. No verified market trade or duration. |
| Byzantine | Dumbarton Oaks economic history, Morrisson, hexagram twelve to solidus, miliaresion overvaluation, Greek chronicle citations, numismatic literature on gold/silver ratio | Conditional early coin tariff, image-checked modern table; no independently dated in-gap market ratio and no clear source reuse terms. |
| Islamic | MMIE exchange-rate sources, Geniza documentary searches, UNESCO Central Asia history, Narshakhi Persian/Russian historical editions, scholarly literature on dinar-dirham fineness and bullion-price ratios | 1128 Bukhara promising primary-text trail; incomplete text/weight verification and licence; documentary coin-count records lack matched metrology/dating. |

Major uncovered intervals remain: 651–863, 865–1146 in the overall bridge if the 864 year proxy is adopted; and even 864 remains unshippable as a verified actual market observation. No continuous legal interval or market annual series was established. A geographically restricted source cannot close all three regional gaps. A deliberately broad estimate from multiple regions would require a separate decision and evidence of its applicability; not authorized or recommended here.

### Acceptance checklist

| Criterion | Result |
|---|---|
| Original quotation and locator | F1 met via licensed manuscript transcription/folio; critical printed scan pending. B1 images checked; I1 text-only and original not checked. |
| Licence evidence | F1 explicit grant; other modern works not cleared except limited PGP metadata terms. MMIE remains restricted. |
| Units, date precision, market/legal scope | Explicit; 864 fine ratio is conditional, not assayed. No unsupported effective interval. |
| Independent check / numerical comparison | F3 material check and sensitivity arithmetic; MMIE aggregate comparison only; no independent same-place price. |
| App baseline / regression check | Supplied baseline used; no verified commit or app-side run; required later. |
| Deliverable | One self-contained Markdown report, as requested, with embedded proposed handoff; no separate TASK/HANDOFF files or repo edits. |

**Conclusion:** Preserve the 864 Frankish legal maximum as a genuine, openly licensed historical observation and a candidate nominal metal-standard anchor. Do not claim the fine-metal market ratio is known or fill the full gap. Prioritize primary-source retrieval for Bukhara 1128 and metrological verification of the Pîtres cap; keep the Byzantine conditional tariff and MMIE data as research checks, not automatically distributed rates. Task R-032 should remain open pending the project's review.
