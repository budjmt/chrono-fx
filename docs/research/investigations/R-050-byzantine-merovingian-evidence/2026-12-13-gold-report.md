# R-050: Byzantine and Merovingian gold, the stavraton and a later wage (research report, 2026-12-13)

For ChronoFX, task R-050 from `BACKLOG.md`. This is the second packet of the task. The first (wheat, Table 5) is in
[REPORT.md](REPORT.md) and is not repeated. Builds on [m5/byzantine-gold.md](../../m5/byzantine-gold.md), whose tables
of Morrisson's assays, wages and Merovingian leads are taken as read.
Researched by: Claude Code subagent in the research role (Claude Opus 5.5).
Baseline: commit `53eb213`, history `history-c699bfe35e4c`. The working tree had uncommitted changes to the catalog
and overrides unrelated to these series. Values below were read from `static/data/core/history.json` and
`scripts/data/sources/ancient.ts` at that state.

Conventions: tiers as the app's. **Derived** marks my arithmetic, with the formula. "Image-checked" means read
from the page image, not the text layer. Downloads are in the gitignored `.cache/research/R-050/`, one folder per
source. Python was run with `-I`. No code from downloads was run.

## Headline findings

1. **The solidus's gaps can be closed from measured finenesses.** The app has no anchor for 1034–1041 (Michael IV)
   or 1056–1058 (Theodora, Michael VI, Isaac I); both are E interpolations. Morrisson's Table 5 (EHB p. 931) gives
   Michael IV 90.0% gold, and Grierson's DOC 3 Table 3 (p. 40, image-checked) gives assays for every reign
   1025–1081, including Theodora's and Isaac I's histamena (derived mean 74.0%).
2. **The solidus was not pure gold from 680 to 1033.** The app holds 4.48 g of gold from 312 to 1033. Morrisson
   (p. 928) gives 4.20 g of fine gold from the 680s, and 94.4% under Constantine VII (Table 5). DOC 3 (p. 39) says
   tenth-century coins ran "between 920/1000 and 975/1000 fine". The app overstates the coin's gold by 5–6% over
   680–1033.
3. **The 11th-century carats from Wikipedia agree with the assays to within 0.6% for three reigns.** Romanos IV
   (+5.0%) and Nikephoros III (+7.4%) differ more. Morrisson's assay averages are the better-sourced figures.
4. **The hyperpyron after 1259 is overstated.** The app keeps a 4.45 g coin throughout. DOC 5 (pp. 42–43) gives
   average weights of 4.35 g in the 12th century, about 4.10 g under Michael VIII and 3.6 g under Andronikos II.
   With Morrisson and Cheynet's Table 2 finenesses (p. 816, image-checked), 1304–1352 falls by 24%.
5. **The stavraton can now be added.** The backlog held it back for want of a fineness. DOC 5 gives weights
   (ca. 8.5 g from 1367, ca. 7.2 g after Manuel II's reform of 1394/5, mode 7.09 g under John VIII) and
   finenesses (91–95.5%; Manuel 92.8%; John VIII 90.4%). A check against the hyperpyron of account in Venetian
   ducats (EHB p. 817) implies gold:silver 1:9.0 in 1367 (**derived**), which matches Morrisson's own "1:9" (p. 934).
6. **A Byzantine wage in gold is already in the app** (10 nomismata a year, 550–1092, D). The same source carries
   the order of magnitude "from the sixth to the thirteenth century" (p. 869), and Table 18 gives a cook and a
   domestic servant in late 13th-century Constantinople 10 hyperpyra a year (p. 866). The wage can be carried into
   the hyperpyron.
7. **Merovingian gold remains thin in open sources.** Prou (1892, public domain) gives the legal weight of the
   7-siliqua tremissis (1.331 g) and typical 7th-century weights (1.15–1.20 g). Loveluck et al. (2018, CC BY) give
   the only open assay summary (92–94% falling to 31–61% c. 640). The primary assay paper (Blet-Lemarquand,
   Bompaire and Morrisson 2010) is on Persée, whose `robots.txt` disallows automated access. A Merovingian gold
   currency would be D–E at best. I recommend waiting for that paper.

## Sources found

| Key | Source | Licence or terms | Use | URL |
| --- | --- | --- | --- | --- |
| EHB-M | C. Morrisson, "Byzantine Money: Its Production and Circulation", in A. E. Laiou (ed.), _The Economic History of Byzantium_ (Dumbarton Oaks, 2002), pp. 909–966. PDF page = printed + 128. Registered as `morrisson-2002` | CC BY-NC-ND 4.0 (archive.org metadata) | Quote and figures; already registered in cite.ts | https://archive.org/details/laiou-economic-history-of-byzantium |
| EHB-MC | C. Morrisson and J.-C. Cheynet, "Prices and Wages in the Byzantine World", same volume, pp. 815–878. PDF = printed + 114. Registered as `morrisson-cheynet-2002` | same | same | same |
| DOC3 | P. Grierson, _Catalogue of the Byzantine Coins in the Dumbarton Oaks Collection and in the Whittemore Collection_, vol. 3, part 1 (Dumbarton Oaks, 1973). File `DOCoins_3-1_WEB_text.pdf`, SHA-256 `320f8d9e…c7`. PDF page = printed + 12 | CC BY-NC-ND 4.0 (archive.org `docoins-3`) | Quote and figures; would need a `BOOKS` entry | https://archive.org/details/docoins-3 |
| DOC5 | P. Grierson, same series, vol. 5, part 1, _Michael VIII to Constantine XI, 1258–1453_ (Dumbarton Oaks, 1999). File `DOCoins_5-1_WEB_text.pdf`, SHA-256 `cd0f8f3a…4599`. PDF page = printed + 16 | CC BY-NC-ND 4.0 (archive.org `docoins-5`) | Quote and figures; would need a `BOOKS` entry | https://archive.org/details/docoins-5 |
| GRIER99 | P. Grierson, _Byzantine Coinage_ (Dumbarton Oaks, 1999). PDF page = printed + 3. SHA-256 `b3f88fe7…00b8` | CC BY-NC-ND 4.0 (archive.org) | Context only | https://archive.org/details/grierson-byzantine-coinage |
| PROU | M. Prou, _Introduction au catalogue des monnaies mérovingiennes de la Bibliothèque nationale_ (Paris, 1892). Roman-numbered pages; PDF page = roman page + 4. SHA-256 `dd551ecd…f3f3` | Public domain (1892; author died 1930). Scan hosted by the Maison de l'Orient's Salomon Reinach library; its own terms not checked | Quote and figures | https://tpsalomonreinach.mom.fr/files/original/2d877e616a0f67884204e679f77b21d691d39ac0.pdf |
| LOVELUCK | C. P. Loveluck et al., "Alpine ice-core evidence for the transformation of the European monetary system, AD 640–670", _Antiquity_ 92 (366), 2018, pp. 1571–1585, doi:10.15184/aqy.2018.110 | CC BY 4.0 | Quote (HTML, unpaginated) | https://doi.org/10.15184/aqy.2018.110 |

The EHB PDF used is the one registered in cite.ts (`.cache/books/laiou-2002-ehb.pdf`, SHA-256 `8b248d38…d060`,
the same file the first packet checked).

## Main tables

### A. The solidus (nomisma) before the debasement

| Period | Figure | Source and locator | Quote | Tier |
| --- | --- | --- | --- | --- |
| 367/8 to c. 491 | more than 99% gold | EHB-M p. 919 (PDF 1047) | "The purity, restored by the reforms of Valentinian (367/8) to a level higher than 99%, the maximum that could be achieved by the procedures of the age, retained this extremely high level until the beginning of the reign of Anastasios" | B |
| c. 500 | 98% | EHB-M p. 919 | "At the turn of the sixth century, gold money had an average fineness of 98%" | B |
| 491–668 | 98% of 4.41 g: 4.32 g fine | EHB-M p. 928 (PDF 1056) | "Starting in the 680s, however, both the gold content and the weight were reduced (to 96% and 4.36 g on average instead of 98% and 4.41 g for the period 491–668)." … "the savings effected (4.20 g instead of 4.32 g) were small (2.7%)" | B |
| 680s on | 96% of 4.36 g: 4.20 g fine | same | same | B |
| 695–912 | 97.3% gold | EHB-M Table 5, p. 931 (PDF 1059) | "Justinian II–Leo VI 695–912 97.3" | B |
| 914–959 | 94.4% gold | same | "Constantine VII 914–959 94.4" | B |
| 10th century | 92.0–97.5% | DOC3 p. 39 (PDF 51) | "Gravimetric analyses show them fluctuating between 920/1000 and 975/1000 fine, or 22 and 23½ carats." | B |
| late 10th century | 95%, 23 carats | EHB-MC Table 2, p. 816 (image-checked) | "late 10th century 95 23 100" | B |
| 717–832 (hoard) | weight 4.42–4.43 g | DOC3 p. 23 (PDF 35) | "a standard of 4.42 g. to 4.43 g. consistently adhered to from 717 to 832" | context |
| 963–1092 | histamenon about 4.50 g | EHB-M Table 4, p. 923 | "(∼4.50 g of 98% Au)" (a nominal standard, not an assay) | context |

### B. The debasement, 1025–1092

Morrisson's Table 5 (EHB-M p. 931, text layer read; the page image of p. 931 is cached from the first packet as
`.cache/books/laiou-2002-ehb-p931.png`, which is in fact PDF 931 = printed p. 817, so Table 5 itself was read from
the text layer). Its note: "*Average rates for the histamenon nomisma." Source line: "Morrisson et al., L'or
monnayé".

| Reign | Gold % | Silver % | Copper % |
| --- | --- | --- | --- |
| Michael IV 1034–41 | 90.0 | 7.0 | 3.0 |
| Constantine IX Monomachos 1041–55 | 87.0 | 10.9 | 2.1 |
| Romanos IV Diogenes 1068–71 | 70.0 | 24.8 | 5.2 |
| Michael VII Doukas 1071–78 | 58.1 | 37.1 | 4.8 |
| Nikephoros III Botaneiates 1078–81 | 35.8 | 56.6 | 7.6 |
| Alexios I Komnenos (prereform) 1081–92 | 10.6 | 72.5 | 16.9 |

Grierson's DOC3 Table 3, "The Debasement of the Nomisma, 1025–1081" (p. 40, PDF 52, **image-checked**), gives each
assay by reign and class. Transcribed in full in
[data/2026-12-13-doc3-table3.csv](data/2026-12-13-doc3-table3.csv) with **derived** means (sum ÷ n). The rows that
fill the app's gaps:

| Reign | Coins | Finenesses printed | Derived mean |
| --- | --- | --- | --- |
| Michael IV (1034–41) | Histamenon | 97, 95, 91.5, 90, 86, 81.5 | 90.17% (Morrisson 90.0) |
| Theodora (1055–6) | Histamenon | 76, 73 (2), 72 | 73.50% |
| Michael VI (1056–7) | Tetarteron only | 72 (2), 66 | 70.00% |
| Isaac I (1057–9) | Histamenon, Class II | 76 | 76.00% |
| Constantine X (1059–67) | Histamenon, Class I | 78, 76, 75.5, 74.5, 74 (2), 72.5 | 74.93% |

DOC3's method (p. 41, PDF 53): "The coins were analysed by the specific gravity method, which is reasonably
accurate where gold of good quality is involved but much less reliable at lower levels." On the stages: "Michael
IV's own coins are irregular, varying from 23½ carats down to 19½" and "in the 1050's it dropped to about 18
carats" (p. 41; the text layer reads "2344" and "19¥4", the image reads 23½ and 19½).

Proposed 1056–1058 value: **derived** mean of the five histamena of Theodora and Isaac I, (76 + 73 + 73 + 72 + 76)
÷ 5 = 74.0%, range 72–76%. Michael VI struck no histamena in the sample; his tetartera (70.0%) are a lighter coin.

### C. The hyperpyron, 1092–1353

| Period | Figure | Source and locator | Quote |
| --- | --- | --- | --- |
| 12th century | 82% gold, 20 carats | EHB-MC Table 2, p. 816 (image-checked) | "12th century 82 20 86" |
| mid-13th century | 73%, 17½ carats | same | "mid-13th century 73 17½ 76" |
| 1261–82 | 65%, 15½ | same | "1261–82 65 15½ 68" |
| 1282–94 | 59%, 14¼ | same | "1282–94 59 14¼ 62" |
| 1294–1303 | 56%, 13½ | same | "1294–1303 56 13½ 58" |
| 1303–53 | 47%, 11½ | same | "1303–53 47 11½ 49" |
| 1092 on | initially 86% | EHB-M p. 933 (PDF 1061) | "The system remained fairly stable throughout the twelfth century; the hyperpyron did not fall below 19 carats. The slide from the initial rate of 86% (20½ carats) that started with Andronikos I was accentuated under Isaac II and Alexios III" |
| 1230–60 to c. 1330 | about 70% to about 45% | EHB-M p. 933 | "from around 17 carats (70%) during the period 1230–60 to ca. 11 carats (45%) within less than a century" |
| 12th century | weight about 4.35 g | DOC5 p. 42 (PDF 58) | "The average weight of twelfth-century Byzantine hyperpyra is about 4.35 g" … "This figure is maintained in the thirteenth century through John III" |
| Michael VIII, Andronikos II | about 4.10 g; 3.6 g | DOC5 p. 43 (PDF 59) | "under Michael VIII the average falls to about 4.10 g, with specimens often failing to reach the 4.0 g level, and under Andronicus II the average is down to 3.6 g" |

Note on DOC5 p. 42: "This figure" follows a sentence on the theoretical 4.55 g. I read it as the theoretical weight
being maintained, with actual coins near the 12th-century average. No 13th-century average weight is printed there.

### D. The stavraton, 1367–1453

| Period | Figure | Source and locator | Quote |
| --- | --- | --- | --- |
| from 1367 | ca. 8.5 g, half a hyperpyron | DOC5 p. 42 (PDF 58) | "the stavraton of ca. 8.5 g, falling in due course to ca. 7.4 g, created probably in 1367 with a value of half the debased hyperpyron of the mid-century" |
| same | same | DOC5 p. 50 (PDF 66) | "the heavy stavraton (τὸ σταυρᾶτον), weighing initially ca. 8.5 g and reduced over the years to ca. 7.5 g or less" |
| Manuel II, 1391–1394/5 | ca. 8.20 g | DOC5 p. 214 (PDF 230) | "The coinage of the years 1391–4/5 (Class I) carries on that of John V, with heavy stavrata of ca. 8.20 g" |
| Manuel II from 1394/5 | ca. 7.2 g | same | "Manuel carried out a substantial coinage reform soon after his accession, in late 1394 or early 1395" … "The weight of the stavraton was reduced to ca. 7.2 g" |
| John V to Manuel II | 91.0–95.5% silver | DOC5 p. 46 (PDF 62, **image-checked**) | "Similar finenesses obtained for the stavraton and its fractions from the last years of John V on. … The majority of them fall between 910/1,000 and 955/1,000, but under John VIII they begin to decline to an average of about 90%, with individual figures ranging from 88.5% to 91.7%." |
| Constantine XI | 91.3% | same | "91.3% for the stavraton, 93.4% for the half, 94.1% for the eighth" |
| Manuel II; John VIII | 92.8%; 90.4% | DOC5 p. 230 (PDF 246, **image-checked**) | "90.4% Ag (8 specimens) as against 92.8% (6 specimens)" |
| John VIII | mode 7.09 g | same | "The theoretical weight of the stavraton was still over 7 g, a frequency table of the weights of the 149 specimens at Dumbarton Oaks indicating a mode of 7.09 g" |
| 1367 | 2 stavrata = 1 gold hyperpyron of 1353 | EHB-MC p. 817 note (image-checked) | "**1367: 2 stavrata of ca. 8.5 g silver represented the value of a gold hyperpyron of 1353 of 1.9 g fine gold" |
| 1367 | gold:silver 1:9 | EHB-M p. 934 (PDF 1062) | "a heavy silver coin weighing more than 8 g, equivalent to twice the weight of fine metal of the last hyperpyra (4.2 g to 11 carats = 1.92 g gold = 17.3 g silver with a gold:silver ratio of 1:9)" |
| 1367–1452 | hyperpyron of account in ducats | EHB-MC Table 2 (continued), p. 817 (image-checked) | "1367 0.5 49"; "1382–91 0.4 39"; "1397–1411 0.30 (official exchange rate) 29"; "1413–20 0.26 (for the galleys) 25"; "1432–52 0.33 to 0.28 (various data from account books, including Badoer) 32 to 27" |

The fineness figures for Manuel II and John VIII (p. 230) are per specimen across denominations; DOC5 does not say
all were stavrata. The 91–95.5% band (p. 46) rests on Bertelè's 19 coins "of various denominations" and a few XRF
figures.

### E. Wages in the hyperpyron

| Date | Who | Wage | Source | Quote |
| --- | --- | --- | --- | --- |
| 6th–13th c. | modest salaries | 10 nomismata a year | EHB-MC p. 869 | "The more modest salaries hover at around 1 nomisma a month or 10 nomismata a year, though employment was not assured throughout the year. The permanent nature of this order of magnitude over a long period, from the sixth to the thirteenth century, corresponds to the stability that we observed with regard to the price of basic foodstuffs." |
| 1136 | servant; baker (Pantokrator) | 6; 5 hyperpyra a year, and 30 modioi of grain | EHB-MC Table 18, p. 865 | "servant Constantinople 6 hyperpyra 30 modioi"; "baker Constantinople 5 hyperpyra 30 modioi" |
| late 13th c. | cook; domestic servant | 10 hyperpyra a year each | EHB-MC Table 18 (continued), p. 866 | "late 13th century cook Constantinople 10 hyperpyra Delehaye, Typika, 134"; "domestic servant Constantinople 10 hyperpyra" |
| early 14th c. | domestic servant | 9 or 10 hyperpyra | same | "9 or 10 hyperpyra"; note 129: "The servant received a pound in silver, which, given a gold-silver ratio of 1:12, would have been worth 6 old nomismata, or 9–10 current hyperpyra." |
| 1350 | domestic servant | 14 hyperpyra | same | "1350 domestic servant Constantinople 14 hyperpyra" |
| — | unqualified worker | 1 nomisma a month, unfed | EHB-MC p. 872 | "One nomisma seems to have represented the normal monthly wage for an unqualified (and unfed) worker" |

Table 18's rows were read from the text layer. The 1136 and late-13th-century servants were employees of
foundations, which the authors say "often included provisions in grain, even clothes, and numerous gifts" (p. 872);
the 1136 rows print the grain. A servant's cash wage is therefore a lower bound on pay.

### F. Merovingian gold

| Period | Figure | Source and locator | Quote | Tier |
| --- | --- | --- | --- | --- |
| imperial standard | solidus 4.55 g, tremissis 1.52 g | PROU p. XIV (PDF 18) | "Depuis le règne de Constantin les sous étaient frappés à raison de 72 à la livre ; le poids légal du sou était donc de 4 gr. 55 l. Le demi-sou, pièce peu répandue, pesait 2 gr. 27, et le tiers de sou 1 gr. 52." | B (as a legal weight) |
| late 6th c. (Maurice Tiberius, 582–602) | solidus of 21 siliquae, 3.993 g; tremissis 1.331 g | PROU p. XXIV (PDF 28, **image-checked**) | "Si, à la fin du vie siècle, en Gaule, il ne valait plus que 21 siliques, on est en droit d'en conclure qu'on le taillait à raison, non plus de 72, mais de 82 à la livre. Il en résulte que le poids normal de cette pièce s'était abaissé de 4 gr. 55 à 3 gr. 993." … "une livre d'or fournissait dans ce système 246 tiers de sou, cette pièce ayant désormais un poids légal de 1 gr. 331. Le poids des tiers de sou de Maurice Tibère, marqués du nombre VII, et bien conservés, varie d'ordinaire entre 1 gr. 25 et 1 gr. 28." | C (Prou's inference from the marks) |
| 7th c. (moneyers' tremisses) | usually 1.15–1.20 g | PROU p. LXV (PDF 69, **image-checked**) | "D'ordinaire le poids des triens se tient entre 1 gr. 20 et 1 gr. 15. Il en est de plus légers encore." | C (undated within the century) |
| 7th c. | fineness very variable | PROU p. LXIII (PDF 67) | "Le titre des tiers de sou est très variable. Si l'on pouvait analyser l'or, on trouverait des alliages de toute nature, depuis l'or pur jusqu'à l'or blanc" | — |
| 629–639 to c. 640 | 92–94% falling to 31–61% (Provence, Banassac) | LOVELUCK, section "Context, purpose and implications of new silver production, c. AD 640–680" | "beginning in the reign of Dagobert I (AD 629–639), the gold content of the tremissis coinage"; "coins struck by the Provence and Banassac mints declined from 92–94 per cent gold to 31–61 per cent at c. AD 640" | C (secondary summary of an assay study) |
| c. 660–680 | silver replaces gold | LOVELUCK, same section and Conclusions | "the first silver coinage in the western Merovingian kingdoms was minted c. AD 675"; "The striking of silver coinage from c. AD 660, rather than from c. 675–680 as previously suggested by numismatists" | C |

Loveluck's quotes were re-read on 2026-12-13 in the Cambridge Core HTML. Page numbers within pp. 1571–1585 were not
visible there.

**Derived** candidate fine gold for a tremissis (for the decision in the handoff, not proposed as data):
c. 575–628, 1.331 g × 92–94% = 1.22–1.25 g; c. 640, 1.15–1.20 g × 31–61% = 0.36–0.73 g. A tremissis of 31–61%
gold also held most of the rest in silver, so its gold alone understates its metal value.

## Comparison with the app

App values from `history.json` (`history-c699bfe35e4c`) and `ancient.ts` at `53eb213`. Coins per troy ounce =
31.1034768 ÷ fine grams (**derived**). Full table in [data/2026-12-13-gold-standards.csv](data/2026-12-13-gold-standards.csv).

| Series and years | App now (g fine, tier) | Proposed (g fine, tier) | Difference |
| --- | --- | --- | --- |
| X-XRS 312–490 | 4.48, B | 4.48, B (kept) | 0 |
| X-XRS 491–679 | 4.48, B | 4.48, B, low bound 4.32 | 0 in value; range widened |
| X-XRS 680–912 | 4.48, B | 4.20, B | −6.25% |
| X-XRS 913–1033 | 4.48, B | 4.5 × 94.4% = 4.248, C | −5.18% |
| X-XRS 1034–1041 | E interpolation, no note | 4.5 × 90.0% = 4.05, C | new point |
| X-XRS 1042–1055 | 4.5 × 21/24 = 3.9375, C | 4.5 × 87.0% = 3.915, C | −0.57% |
| X-XRS 1056–1058 | E interpolation | 4.5 × 74% = 3.33, C | new point |
| X-XRS 1059–1067 | 3.375, C | 3.375, C (DOC3 cite added) | 0 |
| X-XRS 1068–1071 | 3.000, C | 4.5 × 70.0% = 3.15, C | +5.00% |
| X-XRS 1072–1078 | 2.625, C | 4.5 × 58.1% = 2.6145, C | −0.40% |
| X-XRS 1079–1081 | 1.500, C | 4.5 × 35.8% = 1.611, C | +7.40% |
| X-XBH 1092–1203 | 4.45 × 20.5/24 = 3.801, C | 4.35 × 82% = 3.567, C (range 79–86%) | −6.16% |
| X-XBH 1204–1258 | 3.569, D | 4.35 × 73% = 3.176, C (range 70–73%) | −11.03% |
| X-XBH 1259–1281 | 2.781, C | 4.10 × 65% = 2.665, C | −4.18% |
| X-XBH 1282–1294 | 2.225, D | 3.6 × 59% = 2.124, C | −4.54% |
| X-XBH 1295–1303 | 2.225, D | 3.6 × 56% = 2.016, C | −9.39% |
| X-XBH 1304–1352 | 2.225, D | 3.6 × 47% = 1.692, D | −23.96% |
| stavraton 1367–1394 | none | 8.5 × 91–95.5% = 7.74–8.12 g Ag, taken as 7.93, C | new |
| stavraton 1395–1424 | none | 7.2 × 92.8% = 6.68 g Ag, C | new |
| stavraton 1425–1448 | none | 7.09 × 90.4% = 6.41 g Ag, C | new |

For the debased reigns I keep the app's 4.5 g nominal weight (`SOLIDUS_GRAMS`; Morrisson's Table 4 "∼4.50 g"), so
only the fineness changes. A weight of 4.40 g (DOC3 p. 27: "the traditional solidus of 4.55 g.—in practice, about
4.40 g", said of Byzantine Italy) would lower every debased point by a further 2.2%. I do not propose it.

## Quantitative impact

- **Existing values:** as in the comparison table. Coins per ounce at 900: 6.94274 now, 7.40559 proposed
  (+6.67% more coins to the ounce; a solidus of 900 is worth 6.25% less gold).
- **Currencies and years affected:** `X-XRS` 680–1081, `X-XBH` 1092–1352, a new silver currency 1367–1448. Every
  conversion from these through gold or silver (to USD, to other medieval coins, by metal) changes by the
  percentage above. Conversions to wheat (800–1070) and wages (550–1092) are quoted in the coin itself (hub
  `X-XRS`) and do not change.
- **Coverage:** two new non-interpolated solidus periods (1034–1041, 8 years; 1056–1058, 3 years) move from E to C.
  The stavraton adds 82 years (1367–1448) where the catalog has no Byzantine currency.
- **Representative results (derived):** one solidus of 1037 in gold: now an E interpolation between 4.48 g (1033)
  and 3.94 g (1042); proposed 4.05 g, C. One hyperpyron of 1320: 2.225 g of gold now, 1.692 g proposed (−24%).
  One stavraton of 1400: 6.68 g of silver, against nothing now.
- **Kind of change:** accuracy (680–1033, the hyperpyron), coverage and reliability (the gaps; the stavraton).
- **Regression risk:** the golden test at 500 (4.48 g) is untouched because 491–679 keeps its value. The test at
  1080 (`4.5 g × 8/24 = 1.5`) would become 1.611. The solidus → hyperpyron link ("about 8 to one, worked out from
  their gold", informational) would read 3.567 ÷ 0.477 = 7.5 (**derived**, from the proposed 1092–1203 hyperpyron
  and the 1082–1092 solidus) instead of 3.801 ÷ 0.477 = 8.0. Points in different hubs are not joined, so no
  interpolation crosses 1353–1366.

Why 491–679 keeps 4.48 g: Harper's wheat prices in silver (the `X-XWT` points to 700) were converted from prices
in solidi at his 4.51 g. Lowering the solidus to 4.32 g there would make a solidus buy 4.2% (4.32 ÷ 4.51 − 1,
**derived**) less wheat than Harper's sources say. Widening the range (low 4.32) records Morrisson's figure without
that inconsistency.

## Cross-checks done

- **Two assay series agree.** DOC3's specific-gravity means against Morrisson's Table 5: Michael IV 90.17 vs 90.0;
  Constantine IX 86.95 (all histamena) vs 87.0; Romanos IV 71.00 vs 70.0; Nikephoros III 33.19 vs 35.8; Michael VII
  histamena 57.10 vs 58.1. The largest gap (2.6 points, Nikephoros III) is where DOC3 itself says specific gravity is
  least reliable.
- **Wikipedia's carats against the assays:** 21 ct (87.5%) vs 87.0; 18 ct (75%) vs DOC3 74.93; 16 ct (66.7%) vs
  70.0; 14 ct (58.3%) vs 58.1; 8 ct (33.3%) vs 35.8.
- **The stavraton against the ducat (derived).** Implied gold:silver = (2 × stavraton fine silver) ÷ (ducats per
  hyperpyron × 3.526 g), the ducat's fine gold being the app's 3.545 g × 99.47%. 1367: 2 × 7.93 ÷ (0.5 × 3.526) =
  8.99, against Morrisson's "1:9" (p. 934). 1397–1411: 2 × 6.68 ÷ (0.30 × 3.526) = 12.6. 1432–52: 2 × 6.41 ÷
  (0.33 to 0.28 × 3.526) = 11.0 to 13.0. These are in the range of late-medieval European ratios, so the weights
  and finenesses fit the account values.
- **The 1367 hyperpyron of account in gold:** EHB-MC p. 817 says 2 stavrata matched "a gold hyperpyron of 1353 of
  1.9 g fine gold". The proposed 1304–1352 hyperpyron (1.692 g) is 11% below that, and the app's present 2.225 g is
  17% above. The proposal is the closer of the two to the authors' own figure for the last coins. Morrisson p. 934
  gives "4.2 g to 11 carats = 1.92 g gold" for the last hyperpyra: at 4.2 g, a heavier coin than DOC5's 3.6 g
  Andronikos II average. Weight in 1328–1353 is the weak link (see Gaps).
- **Prou's arithmetic:** 4.55 × 21 ÷ 24 = 3.981, against his 3.993 (from 327.434 g ÷ 82 = 3.993, **derived**:
  he divides the pound by 82, not 72 × 24/21 = 82.29). 327.434 ÷ 246 = 1.331 g ✓.

## Problems found in sources

1. **DOC3 text layer misreads carats.** "2344" and "19¥4" are 23½ and 19½; "84/9" is 8½ / 9. Constantine VIII's
   tetarteron reads "93, 92 (2)" in the text but "94.5, 93, 92 (2)" in the image. The CSV follows the image.
2. **The cached image `laiou-2002-ehb-p931.png`** is PDF page 931 (printed p. 817), not printed p. 931. Anyone
   checking Morrisson's Table 5 against an image should render PDF page 1059.
3. **Morrisson's Table 5 dates Constantine IX from 1041;** the app and Wikipedia use 1042 (Michael V reigned
   1041–42). No change proposed.
4. **Prou's "poids légal" of 1.331 g** is his inference from the VII mark and a 327.434 g pound, not a document.
5. **EHB-MC Table 18's 1136 rows** combine cash and grain; the cash alone is not the whole wage.

## Unverified leads

- **Blet-Lemarquand, Bompaire and Morrisson, "Platine et plomb dans les monnaies d'or mérovingiennes", _Revue
  numismatique_ 166 (2010): 175–198.** Persée, https://www.persee.fr/doc/numi_0484-8942_2010_num_6_166_2934.
  Persée's `robots.txt` has `User-agent: *` / `Disallow: /`. In this session one HTML page of the article was
  fetched before I read the `robots.txt` in the same command; I deleted it unread and made no further request.
  Not read. Would give fineness by mint and reign, 7th century.
- **Kent, "Gold standards of the Merovingian coinage, A.D. 580–700"**, in Hall and Metcalf (eds), _Methods of
  Chemical and Metallurgical Investigation of Ancient Coinage_ (RNS, 1972), pp. 69–74 (bibliographic record only,
  from a search result). Not open.
- **Stahl and Oddy (1992)** on Sutton Hoo and Merovingian gold: cited in a blog snippet only. Not found open.
- **Fitzwilliam Museum object records** (data.fitzmuseum.cam.ac.uk 256048, 252227): search snippets showed a
  Quentovic tremissis of c. 650–70 at 1.28 g and "c. 24% gold (based on SG of 11.82)". Not opened; single coins.
- **Durham Research Online** files 2515064 and 2668094 (surfaced by a search for Merovingian gold standards):
  HTTP 403 to an honest client. Not retried.
- **Morrisson, Barrandon and Ivanišević 1997**, "Late Byzantine silver and billon coinage: a study of its
  composition" (_Metallurgy in Numismatics_ 4): the source of DOC5's silver finenesses. Not open.
- **DOC5 Appendix 2** (silver and billon finenesses): in part 1 or 2 of the DOC5 PDF; not searched for row-level
  stavraton figures. Would give each analysed coin.

## Gaps

- **Merovingian gold by period:** no open table. Needs the RN 2010 paper (manual download from Persée) or Grierson
  and Blackburn, _Medieval European Coinage_ 1 (1986), pp. 81–154 (in print).
- **Hyperpyron weights 1204–1258 and 1328–1353:** DOC5 gives no average for Nicaea or the last decades. DOC4
  (archive.org `docoins-4`, CC BY-NC-ND) covers 1081–1261 and was not read.
- **The stavraton 1449–1453:** fineness only (91.3%); no weight for Constantine XI's coins found.
- **1353–1366:** neither gold hyperpyron nor stavraton; DOC5 p. 42 mentions a gold "florin" of ca. 1355, "only a
  single specimen".
- **A wage in the stavraton period:** Table 18's 1369–1387 rows (coral divers, a domestic servant in Ragusa at 44
  hyperpyra with wheat) are Venetian-zone hyperpyra of account; not assessed.

## Searched without result

- Web: "Merovingian tremissis gold content analysis open access pdf fineness weight 7th century";
  "Blet-Lemarquand monnaies d'or mérovingiennes analyses titre or HAL pdf" (HAL holds her Roman and Greek work;
  no Merovingian full text found); "British Numismatic Journal Merovingian tremisses gold content specific gravity
  Crondall hoard"; "Kent Gold standards of the Merovingian coinage 580-700".
- Kershaw, Merkel, D'Imporzano and Naismith, _Antiquity_ 98 (2024), doi:10.15184/aqy.2024.33 (CC BY-NC-ND): on
  silver pennies 660–820; no tremissis figures.
- archive.org advanced search for Dumbarton Oaks coin catalogues: found DOC 1–5 under CC BY-NC-ND (`docoins-1` to
  `docoins-5`); only DOC 3.1 and 5.1 were downloaded.
