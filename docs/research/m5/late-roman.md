# Late Roman money, c. 200–400 CE: sourced figures (research notes, 2026-12-06)

For chrono-fx M5 (deep history). The aim is points of **denarii (unit of account) per troy ounce of silver** for
200–400 CE, plus points for wheat and wages. Conventions:

- 1 troy oz = 31.1035 g. Roman pound: **327.45 g** (Kropff, p. 5); Harper uses 325 g. The difference is under 1%.
- Tiers: **A** official, **B** secondary from a primary text, **C** uncertain or a single statement, **D** rough
  (read off a chart, or converted through an assumed ratio). **E** = years joined between points (not used below).
- Every number marked "derived" is my own arithmetic from quoted inputs. The formula is given each time.
- Downloads are under `(local research downloads, not kept)/dl-late-roman/` (one directory each),
  with text extracts in `txt/`. The PDFs already in the repo's `.cache/books/` (Harper 2016, Kelly 2021) were
  only read, never written.

## Sources used (licence and terms)

| Key        | Source                                                                                                                                                                                                                                      | Licence / terms                                                                                                                    | URL                                                                                                                                     |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| ESTIOT     | S. Estiot & J. Mairat, "Monetary system", MER-RIC (RIC V online), CNRS Hisoma 2012. A summary of Estiot, _BNCMER_ XII.1 (2004), pp. 39–48; English translation by R. Bland                                                                  | "© Estiot, Mairat CNRS Hisoma 2012". No open licence stated (its Legal Terms page not checked). Cite facts and short quotes only   | https://ric.mom.fr/en/info/sysmon (chart: https://ric.mom.fr/tpl/ric/img/silver-finenesEN.png ; table: …/reform-aurelienEN.png)         |
| MARUSSI    | Marussi et al., "A Multi-Analytical Approach on Silver-Copper Coins of the Roman Empire…", _Molecules_ 27 (2022) 6903                                                                                                                       | **CC BY 4.0** (stated on p. 1)                                                                                                     | https://doi.org/10.3390/molecules27206903 (PDF used: https://iris.unito.it/retrieve/handle/2318/1876679/1044377/molecules-27-06903.pdf) |
| HR         | M. Haklai-Rotenberg, "Aurelian's Monetary Reform: Between Debasement and Public Trust", _Chiron_ 41 (2011) 1–40                                                                                                                             | DAI iDAI.publications terms: **personal use only**, German copyright. Free to download. Quote with a citation; do not redistribute | https://publications.dainst.org/journals/chiron/article/download/438/5046/5572 (DOI 10.34780/cvn6-cq12)                                 |
| KROPFF     | A. Kropff, _An English translation of the Edict on Maximum Prices_, v2.1 (Academia.edu 2016). Based on Graser 1940 and Lauffer 1971; gold and silver from Crawford & Reynolds 1979                                                          | **No licence stated** (self-published; all rights reserved by default). The copy used is hosted by the University of Bergen        | https://kark.uib.no/antikk/dias/priceedict.pdf                                                                                          |
| KENT       | R. G. Kent, "The Edict of Diocletian Fixing Maximum Prices", _U. Pa. Law Review_ 69 (1920) 35–47                                                                                                                                            | **Public domain** (US, 1920). JSTOR Early Journal Content on archive.org                                                           | https://archive.org/details/jstor-3314009                                                                                               |
| HARPER-JEH | K. Harper, "People, plagues, and prices in the Roman world", _JEH_ 76 (2016) 803–839                                                                                                                                                        | **Paywalled** (CUP). Already in `BOOKS` as `harper-2016`. Its text layer uses a shifted font: decode +29 to read it                | https://doi.org/10.1017/S0022050716000826                                                                                               |
| HARPER-DB  | Harper, DARMC Scholarly Data Series 2016-5 (xlsx; repo copy `.cache/sources/harper-2016-egypt-prices.xlsx`)                                                                                                                                 | No licence stated; **used with citation (repo decision 2026-12-06)**                                                               | darmc.harvard.edu                                                                                                                       |
| BW1983     | R. S. Bagnall & K. A. Worp, "Five Papyri on Fourth-Century Money and Prices", _BASP_ 20 (1983)                                                                                                                                              | NYU Faculty Digital Archive: "All rights reserved, unless otherwise indicated". Free to download                                   | https://archive.nyu.edu/handle/2451/28176                                                                                               |
| KELLY      | P. V. Kelly, "Third-century price inflation reassessed", _TRAJ_ 4 (2021)                                                                                                                                                                    | **CC BY** (already in `BOOKS` as `kelly-2021`)                                                                                     | https://doi.org/10.16995/traj.4338                                                                                                      |
| WP-*       | English Wikipedia: Antoninianus (rev 1369569431), Roman currency (1384896045), Edict on Maximum Prices (1331094676), Follis (1365350041), Argenteus (1366252797), Solidus (coin) (1388338278), Aurelian (1389288798), Denarius (1387840842) | **CC BY-SA 4.0**                                                                                                                   | en.wikipedia.org/wiki/…                                                                                                                 |
| DEWP       | German Wikipedia, "Antoninian" (rev 272100014)                                                                                                                                                                                              | CC BY-SA 4.0                                                                                                                       | https://de.wikipedia.org/wiki/Antoninian                                                                                                |

## Table 1: silver content of the coin that carried the denarius, 215–301

"den/oz" means denarii of account per troy ounce of silver, **derived** as `tariff_den × 31.1035 / g_silver_per_coin`.
It assumes the official tariff (antoninianus = 2 denarii), which HR (p. 8, n. 41) calls the majority view but not
certain. Some scholars put it at 1.5 denarii.

| Year / period                           | Quantity                                                          | Value                         | den/oz (derived)                    | Tier  | Source                                                                                     | Exact quote                                                                                                                                                                                                                                                                                                                                                            | Page / URL                     |
| --------------------------------------- | ----------------------------------------------------------------- | ----------------------------- | ----------------------------------- | ----- | ------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------ |
| 215 (Caracalla)                         | antoninianus weight; fineness about that of the denarius (~50%)   | 5.11 g; ~50% → ~2.56 g Ag     | ~24                                 | C     | MARUSSI                                                                                    | "This coin has been valued at 2 denarii, as indicated by the radiated crown on the recto, although it was equal to 1 1/2 denarii in weight (5.11 g) and contained about the same percentage of silver as only one denarius." + "the silver content dropped from about 50% to 42%"                                                                                      | p. 2                           |
| 215                                     | tariff vs metal                                                   | worth 2 den, 1.5 den of metal | —                                   | C     | ESTIOT                                                                                     | "the antoninianus weighed 1.5 denarii for the same fine metal content, but was worth 2 denarii"                                                                                                                                                                                                                                                                        | ric.mom.fr/en/info/sysmon      |
| 215                                     | same                                                              | ≤1.6× the denarius's silver   | —                                   | C     | WP-Roman currency                                                                          | "Although nominally valued at two denarii, the antoninianus never contained more than 1.6 times the amount of silver of the denarius."                                                                                                                                                                                                                                 | Roman currency                 |
| 238–c. 250                              | fineness                                                          | ~42%                          | (see the chart rows)                | C     | MARUSSI                                                                                    | "Starting from the year 238 A.D., the antoninianus shows a deterioration … the silver content dropped from about 50% to 42% and remained almost constant until about 250 A.D."                                                                                                                                                                                         | p. 2                           |
| 238 → c. 268                            | silver per coin                                                   | ~2.2 g → <0.1 g               | 28 → >622                           | C     | ESTIOT                                                                                     | "In thirty years, the weight of silver in the antoninianus dropped from roughly 2.2 g to less than 0.1 g."                                                                                                                                                                                                                                                             | sysmon                         |
| 238–244                                 | weight / fineness / Ag (read off a chart)                         | ~4.65 g / ~48% / ~2.2 g       | ~28                                 | D     | ESTIOT chart "Silver fineness and weight of the antoninianus (238-282 AD)", Central Empire | (chart; no text quote)                                                                                                                                                                                                                                                                                                                                                 | silver-finenesEN.png           |
| 244–249                                 | same                                                              | ~4.1 g / ~45% / ~1.8 g        | ~34                                 | D     | same                                                                                       | —                                                                                                                                                                                                                                                                                                                                                                      | same                           |
| 249–253                                 | same                                                              | ~3.25 g / ~39.5% / ~1.3 g     | ~49                                 | D     | same                                                                                       | —                                                                                                                                                                                                                                                                                                                                                                      | same                           |
| 253–256                                 | same                                                              | ~3.4 g / ~37% / ~1.25 g       | ~49                                 | D     | same                                                                                       | —                                                                                                                                                                                                                                                                                                                                                                      | same                           |
| 256–260                                 | same                                                              | ~3.3 g / ~27.5% / ~0.9 g      | ~69                                 | D     | same                                                                                       | —                                                                                                                                                                                                                                                                                                                                                                      | same                           |
| 260–263                                 | same                                                              | ~2.6 g / ~12% / ~0.3 g        | ~200                                | D     | same                                                                                       | —                                                                                                                                                                                                                                                                                                                                                                      | same                           |
| 263–266                                 | same                                                              | ~2.45 g / ~9% / ~0.2 g        | ~280                                | D     | same                                                                                       | —                                                                                                                                                                                                                                                                                                                                                                      | same                           |
| 266–268                                 | same                                                              | ~2.7 g / ~4% / ~0.1 g         | ~580                                | D     | same                                                                                       | —                                                                                                                                                                                                                                                                                                                                                                      | same                           |
| 268–270                                 | same                                                              | ~2.75 g / ~3.3% / ~0.09 g     | ~690                                | D     | same                                                                                       | —                                                                                                                                                                                                                                                                                                                                                                      | same                           |
| 270–274                                 | same                                                              | ~3.5 g / ~3.5% / ~0.1 g       | ~510                                | D     | same                                                                                       | —                                                                                                                                                                                                                                                                                                                                                                      | same                           |
| 274–276                                 | same                                                              | ~3.8 g / ~5.5% / ~0.2 g       | ~300                                | D     | same                                                                                       | —                                                                                                                                                                                                                                                                                                                                                                      | same                           |
| 276–282                                 | same                                                              | ~3.8 g / ~5% / ~0.19 g        | ~330                                | D     | same                                                                                       | —                                                                                                                                                                                                                                                                                                                                                                      | same                           |
| late 260s                               | fineness                                                          | <5%                           | —                                   | C     | HR; MARUSSI                                                                                | HR: "which by the late 260s contained less than 5 per cent silver." / n. 42: "when silver content dropped to 2–3 per cent (with the argentiferous base-metal coinage never really recovering to more than 5 per cent silver)"                                                                                                                                          | HR p. 8                        |
| 274 (Aurelian's reform)                 | aurelianus: 1/80 lb, 4.03 g, 5% Ag, XXI = "20 for 1"              | 0.20 g Ag at 2 den            | **~309**                            | C     | ESTIOT                                                                                     | "a radiate silver coin, the aurelianus, the weight of which had been raised to 1/80 of a Roman pound, i.e. a theoretical weight of 4.03 g. Its silver content was guaranteed at 5%" ; "20 aureliani at 5% of silver were equivalent to 1 'argenteus' of pure silver." Table "Aurelian's reform (274 AD)": Aurelianus 1/80, 4,03g, "2 d."; Aureus 1/50, 6,45g, "800 d." | sysmon + reform-aurelienEN.png |
| 274                                     | same, other wording                                               | "almost 5 per cent"           | —                                   | C     | HR                                                                                         | "their silver content improved from probably around 2 or 3 per cent to almost 5 per cent."                                                                                                                                                                                                                                                                             | HR p. 16                       |
| 274                                     | XXI as 20:1                                                       | 4.76% (maybe 5%)              | —                                   | C     | WP-Antoninianus                                                                            | "is thought to represent a 20:1 silver ratio (4.76% silver, which may originally have been 5%…)"                                                                                                                                                                                                                                                                       | Antoninianus                   |
| 274–294                                 | market value of the aurelianus                                    | rose to 4 den by 294          | **~620** (294, at 4 den)            | C     | ESTIOT                                                                                     | "the aurelianus was certainly traded by the public above its face value, to rapidly reach 4 denarii, its value in 294 when it was replaced by the radiate neo-antoninianus."                                                                                                                                                                                           | sysmon                         |
| 294 (Diocletian's reform)               | argenteus 1/96 lb (pure) = 3.41 g; tariff 50 den before Sept. 301 | —                             | **~456**                            | C     | ESTIOT; WP-Argenteus                                                                       | ESTIOT: "the argenteus of Diocletian's reform, at 1/96 of the pound (Neronian standard)"; "The argenteus thus went from 50 to 100 denarii and the nummus from 12.5 denarii to 25 denarii." WP: "produced at a theoretical weight of 1/96th of a Roman pound (about 3 grams), as indicated by the Roman numeral XCVI"                                                   | sysmon; Argenteus              |
| 294                                     | nummus ("follis") 1/32 lb, ~10 g, ~4% Ag = 0.4 g; 12.5 den        | —                             | ~970 (a token coin)                 | C     | ESTIOT; WP-Follis                                                                          | ESTIOT: "the nummus, and was 1/32 of a pound (ca. 10 g and 4% silver)". WP: "At first the follis weighed about 10 grams and had a silver content of about 4%"                                                                                                                                                                                                          | sysmon; Follis                 |
| Sept. 301 (currency edict, Aphrodisias) | face values doubled: argenteus 100, nummus 25                     | —                             | argenteus ~910; nummus ~1,940       | C     | ESTIOT                                                                                     | "The Edict of Aphrodisias in Caria reveals that the face value of the currency was purely and simply doubled (geminata potentia) without any changes to its physical appearance."                                                                                                                                                                                      | sysmon                         |
| late 301 (Edict on Prices)              | pound of refined silver                                           | **6,000 den**                 | **~570** (6,000 × 31.1035 / 327.45) | **B** | KROPFF; ESTIOT                                                                             | KROPFF XXX.9: "Refined silver of the first quality / 1 lb / 6.000". ESTIOT: "the price of a pound of silver was dropped to 6,000 denarii and that of a pound of gold to 72,000 denarii."                                                                                                                                                                               | KROPFF p. 58                   |

**Suggested series (denarii per oz of silver):** 215 ≈ 24 (C); 238–244 ≈ 28 (C, Estiot's text gives 2.2 g);
c. 250 ≈ 49 (D); c. 258 ≈ 69 (D); c. 262 ≈ 200 (D); c. 268 ≈ 620+ (C, a "less than 0.1 g" bound); 274 ≈ 310 (C,
official). After 274 the coin and the unit split: market c. 294 ≈ 620 (C). 301 bullion ≈ 570 (B). From 301 on, the
**bullion price in the Edict** (570) is the best anchor. The coin-based figures (argenteus 910, nummus 1,940) show how
far above its metal the nummus was tariffed. Before c. 260 the antoninianus still had real silver; after that its
fiduciary value matters more than its metal (HARPER-JEH n. 27, p. 819: "the imperial coinage from the late second
century until the crisis of the third century (ca. AD 250–75) was increasingly fiduciary").

## Table 2: Diocletian's Edict on Maximum Prices (late 301)

Edict numbering follows Lauffer/Mommsen, as given by KROPFF. All prices are maxima.

| Item                                     | Edict § | Value                                                      | Tier        | Source                         | Exact quote                                                                                                                                                                                                    | Page                   |
| ---------------------------------------- | ------- | ---------------------------------------------------------- | ----------- | ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------- |
| Wheat, 1 castrensis modius (17.51 L)     | I.1a    | **100 den**                                                | B           | KROPFF                         | "1a / Wheat / 1 k. mod. / 100" (header "I. 1. For pulse and cereals."; units "kastrensis modius (k. mod.) / Roman double bushel / 17,51 litre")                                                                | p. 10 (units p. 5)     |
| Farm labourer, with maintenance, per day | VII.1a  | **25 den**                                                 | B           | KROPFF                         | "VII.1. For wages / 1a / Farm labourer, with / maintenance / For a day / 25"                                                                                                                                   | p. 17                  |
| Gold, refined, in bars or coins, 1 lb    | XXX.1a  | **72,000 den**                                             | B           | KROPFF; HR n. 82 (Aezani copy) | KROPFF: "Gold, refined, in bars or in / coins / 1 lb / 72.000". HR: "As the Aezani Copy of the Prices Edict indicates, a pound of gold was tariffed at 72,000 denarii whether in coins (solidi) or in bullion" | KROPFF p. 57; HR p. 15 |
| Silver, refined, first quality, 1 lb     | XXX.9   | **6,000 den**                                              | B           | KROPFF                         | "Refined silver of the first / quality / 1 lb / 6.000"                                                                                                                                                         | p. 58                  |
| Implied gold:silver ratio                | —       | 12:1 (72,000/6,000)                                        | B (derived) | —                              | —                                                                                                                                                                                                              | —                      |
| Wheat per hectolitre                     | derived | 100 / 0.1751 = **571 den/hl**; 222 den per artaba (38.8 L) | B           | —                              | —                                                                                                                                                                                                              | —                      |
| Wheat in silver                          | derived | 571 den/hl ÷ 6,000 den/lb × 327.45 g = **31.2 g Ag/hl**    | B           | —                              | (matches Harper's ~30 g/hl for the early 4th c., HARPER-JEH p. 820)                                                                                                                                            | —                      |

Note: KENT (1920, p. 45) still has the old reading "the price of one Roman pound of refined gold was set at 50,000
denarii" and says "the price of wheat is lost on the record" (p. 45 n.). Both are superseded by later fragments
(Aezani, Crawford & Reynolds 1979). Use KENT only for public-domain context, not for these figures.

## Table 3: Egypt, 4th-century inflation (gold, silver, wheat, wages)

**Unit warning (see Open questions 1).** 4th-century papyri count in talents (T) of 6,000 drachmas. Harper's sheet 7
lists the Edict's gold as "48 T/lb". That equals the Edict's 72,000 den only if **1 T = 1,500 denarii (1 den = 4 dr)**.
I use that below. Harper's own "denarii" columns (sheets 3 and 7) multiply T by 6,000, so they are drachmas, 4 times
the denarii.

### 3a. Gold in talents per pound (HARPER-DB, sheet "7", "Silver prices 4C"; cell text quoted)

Derived columns: den/lb = T × 1,500; den per solidus = den/lb ÷ 72. Den/oz of silver uses the gold:silver ratio,
12 (the Edict) or 14.4 (Harper's late-4th-century ratio, HARPER-JEH p. 819: "The gold:silver value ratio in late
antiquity, from ca. AD 350 on, is accepted to be 1:14.4: CT 13.2.1 (AD 397)"). Tier D throughout: these are papyrus
prices compiled by Harper from Bagnall's _Currency and Inflation_ (1985).

| Year (Harper) | Papyrus                       | Cell text                  | den/lb gold     | den/solidus | den/oz Ag @12 | @14.4    |
| ------------- | ----------------------------- | -------------------------- | --------------- | ----------- | ------------- | -------- |
| 300           | P. Panop. Beatty 2.216        | "40 T/lb"                  | 60,000          | 833         | 475           | 396      |
| 301           | Price Edict                   | "48 T/lb"                  | 72,000          | 1,000       | 570           | 475      |
| 305           | P. Oxy. 17.2106               | "66 T 4000 dr/lb"          | 100,000         | 1,389       | 792           | 660      |
| 309.5         | P. Ryl. IV 616                | "73 T/lb"                  | 109,500         | 1,521       | 867           | 722      |
| 310           | P. Heid. IV 323               | "99T, 5904 dr per pound"   | ~150,000        | 2,083       | 1,187         | 989      |
| 315           | P. Ryl. IV.643                | "288 T/lb"                 | 432,000         | 6,000       | 3,420         | 2,850    |
| 318           | P. Oxy. 55.3791               | "312 T per pound"          | 468,000         | 6,500       | 3,704         | 3,087    |
| 324           | CPR 8.27; P. Oxy. 14.1430     | "168 T/lb"; "209 T/lb"     | 252,000–313,500 | 3,500–4,354 | 1,995–2,482   | —        |
| 327.5         | PSI 7.825                     | "2400 T/lb"                | 3,600,000       | 50,000      | 28,496        | 23,747   |
| 333.5         | P. Vindob. G25840             | "7200 T/lb"                | 10,800,000      | 150,000     | 85,488        | 71,240   |
| 338           | SPP 20.96                     | "8640 T/lb"                | 12,960,000      | 180,000     | 102,586       | 85,488   |
| **339.5**     | SB 14.11593 = SPP 20.81       | "13200 T/lb"               | 19,800,000      | **275,000** | 156,729       | 130,607  |
| 340           | P. Oxy. LIV 3773              | "16,800-17,520T per pound" | ~25.7M          | ~357,500    | ~204,000      | ~170,000 |
| 345.5         | SB 20.15040                   | "18,240-18,480T per pound" | ~27.5M          | ~382,500    | ~218,000      | ~182,000 |
| 352.5         | P. Oxy. 34.2729               | "350,400 T/lb"             | 525.6M          | 7.3M        | 4.16M         | 3.47M    |
| 355           | P. Oxy. 48.3401               | "648,000 T/lb"             | 972M            | 13.5M       | 7.69M         | 6.41M    |
| 367.5         | P. Oslo 3.88; P. Oxy. 48.3426 | "1,080,000 T/lb"           | 1.62B           | 22.5M       | 12.8M         | 10.7M    |
| 388           | CPR 5.26                      | "2,016,000 T/lb"           | 3.02B           | 42M         | 23.9M         | 19.9M    |

Row 380 (P. Oxy. 48.3429, "1,557-678 T/lb", entered as 9,360,000) is a **data-entry error** in Harper (thousands
dropped). Skip it.

Corroboration in BW1983, PDF pp. 3–4 (journal pages unverified):

- c. 334/5: "at a time when gold was about 7,000 T./lb. or 97 T./solidus"
- P. Vindob. G 25840: "its prices for the solidus (verso 7) indicating gold at 7,200 T./lb. … consistent with a date in the period 330-337."
- p. 6: "The use of the follis here, as an accounting unit evidently equivalent to 12,500 denarii" (P. Cair. inv. 10571, 340)

**The "275,000 denarii per solidus".** WP-Solidus says: "By this time, the solidus was worth 275,000 increasingly
debased denarii". It sits in a paragraph on Constantine's 312 coin, so it reads as c. 312. Harper's data put
275,000 den/solidus at **c. 339/340** (13,200 T/lb). At 315–324 the solidus was 3,500–6,500 den. Do not date
275,000 to 312.

### 3b. Silver prices directly (HARPER-DB sheet "3", Notes column)

| Year  | Note text (verbatim)                                             | Derived (÷4 to denarii) | den/oz      | Tier |
| ----- | ---------------------------------------------------------------- | ----------------------- | ----------- | ---- |
| 304–5 | "based on 1 lb silver = 32000 dr; Bagnall C&I" (P. Oxy. 36.2798) | 8,000 den/lb            | **~760**    | D    |
| 335   | "1 lb silver = 3.4M dr" (P. Lond. 6.1914)                        | 850,000 den/lb          | **~80,700** | D    |

Cross-check: 335 silver at 3.4M dr against 7,200 T (43.2M dr) of gold c. 333 gives a gold:silver ratio of 12.7. That
agrees with ratio 12 and confirms the gold-based columns are of the right magnitude.

### 3c. Wheat in Egypt, drachmas or "denarii" per artaba (HARPER-DB sheets 2 and 3; HARPER-JEH)

The 1st–3rd-century wheat points (to 270) are already in the repo (method `wheat`). Quotable summaries:

| Period           | Value                                               | Tier | Source           | Quote                                                                                                                                                                                 | Page        |
| ---------------- | --------------------------------------------------- | ---- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| c. 250–275       | 16.6 dr/artaba on average (12–24)                   | C    | HARPER-JEH       | "Wheat prices ca. AD 250–275 (n = 13) average 16.6 drachmai/artaba, but vary within a broader band of 12–24 drachmai/artaba."                                                         | p. 817      |
| early 3rd c.     | private 10–20 dr; state 8 dr                        | C    | KELLY            | "state prices were maintained at the conventional price of eight drachma whilst private prices generally increased to around 10 to 20 drachmas per artaba."                           | p. 11       |
| c. 275–90?       | ~240 dr/artaba (crop uncertain; Harper excludes it) | D    | HARPER-JEH n. 25 | "seems to give a price of 240 drachmai/artaba; the level is consistent with a general ten-fold increase of prices in the period."                                                     | p. 817      |
| 301–375          | up to >8,000,000 "denarii"/artaba                   | C    | HARPER-JEH       | "henceforth prices are expressed in denarii; nominal prices from ca. AD 300–375 exhibit galloping inflation … with a maximum price of over 8,000,000 denarii/artaba"                  | p. 817      |
| 4th c. in silver | ~30 → ~20 g Ag/hl                                   | C    | HARPER-JEH       | "from an average of ca. 30 g of silver per hl of wheat to ca. 20 g of silver per hl of wheat … (something like a 25,000x increase vs. an 8,000x increase)"                            | p. 820      |
| 190–270          | general inflation 1.1% a year (blended)             | C    | KELLY            | Table 1 "blended" rate; n. 18: "for the period from AD 190 to AD 270, the per annum rates are 0.9% and 0.7% respectively compared to the 1.1% 'blended' index rate shown in Table 1." | p. 15 n. 18 |

4th-century wheat points (HARPER-DB sheet 3; Harper's header says "Denarii_per_artabas", but by the warning above
these are probably drachmas):

| Year           | Papyrus           | Harper value                                | if ÷4 (den) |
| -------------- | ----------------- | ------------------------------------------- | ----------- |
| 301            | CPR 6.75          | 640                                         | 160         |
| 304–5          | P. Oxy. 36.2798   | 1,200                                       | 300         |
| 311            | P. Cair. Isid. 11 | 1,200                                       | 300         |
| 312–3          | P. NYU 1.18       | 2,000                                       | 500         |
| 314            | CPR 8.22          | 7,000 ("average of 6000 and 8000")          | 1,750       |
| 327            | PSI 4.309         | 17,333                                      | 4,333       |
| 335            | P. Lond. 6.1914   | "84000 (=14T)"                              | 21,000      |
| 338            | P. Oxy. 1.85 etc. | "144,000 (=24T)"                            | 36,000      |
| c. 340         | P. Oxy. 54.3773   | "275K (=~45-46T)" (average of seven prices) | ~68,750     |
| 350–5          | P. Princ. 3.183   | "2004K (=334T)"                             | 501,000     |
| 359            | P. Oxy. 51.3625   | "8202K (1367 T)"                            | 2.05M       |
| 362–3 or 377–8 | P. Kellis 4.96    | "8.75 artabas/solidus" (now priced in gold) | —           |

Check on the unit: 301 at 160 den/artaba = 72 den per castrensis modius, under the Edict's 100. At 640 den it would
be 2.9 times the maximum. That favours the ÷4 reading, but it is not proof.

### 3d. Wages (HARPER-DB sheet "13")

| Year            | Source                            | Cell text                                                               | Tier |
| --------------- | --------------------------------- | ----------------------------------------------------------------------- | ---- |
| 301             | P. Oxy. 38.2859, transport        | "250 drachmai/day"                                                      | D    |
| 301             | PSI 9.1037, transport             | "400 drachmai/day"                                                      | D    |
| 301             | Price Edict, unskilled            | "25 denarii day plus sustenance" (Harper's wheat equivalent 4.67 L/day) | B    |
| 314             | CPR VIII 22                       | "daily wages of casual labor vary from 400-650 drachmai"                | D    |
| 325             | P. Oxy. 14 1626, transport        | "2000 drachmai/day"                                                     | D    |
| 377             | PSI 4.287, weaving apprentice     | "30 myr/day"; "yearly wage 300,000 den"                                 | D    |
| 2nd half 4th c. | Greg. Nyss. Epist. 25 (not Egypt) | "1/30 solidus per day plus food"                                        | C    |

## Unverified leads (not yet quote-checked)

- **Edict prices from the Kent 1920 tables (public domain)**: Kent gives US dollars, not denarii (e.g. "Farm laborers'
  … day .108", at .434 cents a denarius → 25 den). This only confirms the Edict figures indirectly.
- **Frank, _Economic Survey_ vol. 5 (1940), Graser's Edict translation**: archive.org copies (`economicsurveyof0005unse`,
  `romeanditalyofth0005unse`) are **lending-only (access-restricted)**. Not downloaded. HathiTrust and US copyright
  renewal status not checked. The 1959 reprint is also on archive.org (lending).
- **Bagnall, _Currency and Inflation in Fourth Century Egypt_ (BASP Suppl. 5, 1985)**: a free page-viewer at NYU
  (https://sites.dlib.nyu.edu/viewer/books/isaw_basp000005). Reuse needs ASP permission beyond fair use. It is the
  primary compilation behind Harper's sheets 3 and 7 and would settle the T/denarius/drachma question. Not read.
- **Bagnall & Sijpesteijn, "Currency in the fourth century and the date of CPR V 26"** (NYU FDA handle 2451/28135):
  downloaded (`dl-late-roman/nyu-28135/doc.pdf`). It is an image scan with no text layer, so it needs OCR. Not read.
- **L. H. Cope, PhD thesis (Liverpool Polytechnic 1974), _The metallurgical development of the Roman imperial coinage
  during the first five centuries A.D._**: https://researchonline.ljmu.ac.uk/5590/1/373706.pdf (downloaded, 283 pp.,
  noisy OCR). It has destructive assays of antoniniani, folles and 4th-century bronzes (e.g. "Caracalla's antoniniani …
  to have been made in the same 44[.]% fine silver as the contemporaneous denarii"; Gallienus assays "averaged 50.9%
  silver and fourteen … 'poor' – with an average of 6.4% silver"). It could give assayed folles 294–340. Repository
  licence not checked.
- **DEWP "Antoninian"** quotes Kubitschek (RE 1894) for Aurelian: "zunächst mit einem Gewicht von 3,36 Gramm und einem
  Feingehalt von 3,42 Prozent, später mit 3,7 Gramm und 3,98 Prozent", and for Diocletian's nummus "etwa 11 Gramm mit
  2 bis 4,5 Prozent Feingehalt". These are old (1894) figures; prefer Estiot.
- **WP-Edict** says "The argenteus seems to have been set at 100 denarii, the silver-washed nummus at 25 denarii, and
  the bronze radiate at 4 denarii. The gold aureus was revalued at at least 1,200 denarii." The aureus figure is not
  checked.
- **Kropff 2017**, "Diocletian's Currency System after 1 September 301 AD: an inquiry into values", _RBN_ 163,
  167–187: coin values after 301. Not found free.
- Haklai-Rotenberg n. 86 has the coin weights before and after 274: "minted at varying weights, between 86 and 98
  coins to a (Roman) pound. After the 274 reform their weight varies between 80 and 90 coins to a pound" (p. 16,
  verified). It cites Cope–King et al. (1997) for the assays (not free).
- Also not reached: the Rathbone and von Reden (2015) tables A8.12 and A8.15, the original of Harper's rows
  (paywalled); and Corbier, _CAH_ XII (2005), on the antoninianus.

## Open questions

1. **What is a "denarius" after 294, and what is a talent?** The Edict and the currency edict reckon in denarii
   (modern "denarius communis"; WP-Edict: "this phrase is a modern invention and is not found in any ancient text").
   It is a pure unit of account: the nummus was 12.5 → 25 den (ESTIOT), or 12.5 den (WP-Roman currency: "it is
   believed that the bronze follis was valued at 12+1⁄2 denarii"). Kropff and WP-Edict give 25. ESTIOT also says
   "the nummus was apparently reduced to 20 denarii" under the Prices Edict. So the tariff of the actual coin is
   disputed (12.5, 20 or 25). In Egypt, Harper's "48 T/lb" for the Edict's 72,000 den implies 1 T = 1,500 den
   (6,000 dr, 1 den = 4 dr). Yet Harper's sheets label T × 6,000 as "denarii". **Needs Bagnall 1985 to settle.** It
   changes every 4th-century wheat price in denarii by a factor of 4, but not prices in silver or gold, nor ratios.
2. **Coin or bullion for den/oz after 294?** The argenteus at 100 den gives ~910 den/oz; Edict bullion gives ~570; the
   nummus ~1,940. Recommendation: use the Edict's bullion price for 301 (B), and gold-derived values after it.
3. **Which gold:silver ratio for 302–400?** It is 12 in the Edict. Harper uses 14.4 from c. 350 (CTh 13.2.1, 397).
   The 335 silver price (3b) gives ~12.7. Suggest 12 until c. 340 and 14.4 after, and say so in the note (tier D).
4. **The antoninianus tariff**: 2 denarii (the majority view) or 1.5. This moves the 215–274 points by 25%.
5. **The gap 274–294**: official 2 den (309 den/oz) against market 4 den by 294 (~620 den/oz). There is no dated
   price evidence between these in the sources read. Join them as E, or show a step.
6. **Egypt vs empire**: Egypt was a closed currency until 296 (tetradrachm = denarius, HARPER-JEH p. 814: "The nominal
   equivalences represented here were maintained until AD 296"). The 4th-century gold prices are Egyptian papyri,
   though the coinage was then imperial.
7. Harper's sheet 7 row 380 is an entry error (see 3a). Other rows were not checked against the papyri.

## Gaps

- No emperor-by-emperor **assay table** (Walker 1976–78, Butcher & Ponting 2014, Cope–King 1997 are paywalled or
  print). The 238–282 points are read off Estiot's chart (D).
- The 215–238 antoninianus (Caracalla to Balbinus) has only the 215 statement.
- No direct primary text of the 301 currency edict (Aphrodisias) was read; ESTIOT is the only source.
- No free text of Bagnall 1985 read; the T = 1,500 den conversion is inferred.
- Frank vol. 5 / Graser is lending-only; KROPFF (no licence) is the translation used for the Edict quotes.
