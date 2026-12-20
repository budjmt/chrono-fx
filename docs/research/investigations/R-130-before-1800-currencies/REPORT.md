# R-130: currencies still missing, before 1800 (research report, 2026-12-19)

For ChronoFX, task R-130 from `BACKLOG.md`. Builds on: R-043 (parallel chains), R-119 and R-120 (the same question for other regions).
Researched by: Claude Code (Claude Opus 5.5).

Conventions: tiers as the app's (A Official, B Secondary, C Uncertain, D Rough, E Order of magnitude). **Derived** marks arithmetic of mine, with the
formula. "Image-checked" means read from the page image, not the text layer. The German mark of fine silver is taken as 233.856 g throughout.
Downloads: `.cache/research/R-130/`, one folder per source (not committed). Books: `.cache/books/`.

## Headline findings

1. **Eight currencies can be proposed in full**, in this order: Yuan paper money, the Reichsthaler, the Lübeck mark, the lion dollar, the Prague
   groschen, the Teutonic Order's Prussian mark, the Almoravid dinar and the Vijayanagara pagoda. None is in the catalogue.
2. **The Yuan notes are the most useful addition.** They are the money Marco Polo described. Their silver price is known at seven dates from 1260 to 1346, and it fell
   by 93%.
3. **The Conventionsthaler needs no entry.** The Maria Theresa thaler (`X-ATT`) and the Austrian gulden (`X-AHG`) already stand for its standard. An
   alias is enough.
4. **The Lübeck mark's coin overstates its value after about 1539.** The mark coin of 1543 held 18.27 g of silver, but the thaler then passed at 31
   schillings, which makes a mark 13.4 g. The thaler's rate is the one to use.
5. **The Prague groschen's silver rests on a chart** made from a Polish handbook of 1981 that I did not see. Four other figures agree within 1% to 8%.
6. **Aegina and Corinth are close.** Their weights are sourced and Aegina has good pictures, but I found no published fineness.

## Ranked candidates

| Rank | Currency                      | Years proposed | Evidence for its value                                                          | Picture | Verdict              |
| ---- | ----------------------------- | -------------- | ------------------------------------------------------------------------------- | ------- | -------------------- |
| 1    | Yuan paper money (chao)       | 1260–1368      | Official and market price in silver, two scholars, 7 dates                      | yes     | Add                  |
| 2    | Reichsthaler                  | 1566–1750      | Imperial mint law; matches the early Maria Theresa thaler to 1%                 | yes     | Add                  |
| 3    | Lübeck mark                   | 1226–1875      | 23 dated standards 1350–1515, two sources within 3%; 1609–1724 by Hamburg      | yes     | Add                  |
| 4    | Lion dollar (leeuwendaalder)  | 1575–1713      | Dutch mint ordinances; two sources within 1%                                    | yes     | Add                  |
| 5    | Prague groschen               | 1300–1547      | A chart from Żabiński (1981), supported by four coin weights; gap 1427–1468     | yes     | Add, at D            |
| 6    | Prussian mark                 | 1374–1528      | 22 dated standards from one project; implied gold ratios plausible              | none    | Add if a picture is found |
| 7    | Almoravid dinar               | 1058–1147      | 58 coins weighed and analysed (2024)                                            | yes     | Add                  |
| 8    | Vijayanagara pagoda           | 1336–1646      | Goa's S. Thomé, struck to equal it; within 3% of the Madras pagoda              | weak    | Add, values 1510–1565 |
| 9    | Aegina stater                 | —              | Weight only                                                                     | yes     | Wait for a fineness  |
| 10   | Corinthian stater             | —              | Weight only                                                                     | not found | Wait for a fineness  |
| 11   | Tyrian shekel                 | —              | Weight; fineness unsourced                                                      | not searched to the end | Wait |

## Already in the app

- **Conventionsthaler:** "introduced as the successor to the Reichsthaler on 7 November 1750 in the Austrian crown lands" (Wikipedia, _Conventionsthaler_, rev.
  1389599356). Ten went to the mark of fine silver, 23.39 g (derived: 233.856 / 10). `X-ATT` holds 23.39 g from 1750, and two `X-AHG` gulden of 1754 hold 11.693 g each.
- **Cologne albus, Frankfurt pfennig, Rhenish gulden, Hamburg mark banco, Prussian thaler from 1750:** present. `X-DET` and `X-DEH` carry the aliases
  "Reichsthaler" and "Reichsthaler banco", and `X-DEH` also "Lübeck". That last alias should move to the Lübeck mark if it is added.
- **Madras pagoda (`X-INH`, 1643–1818):** has the aliases "varaha" and "hun". It is the later Company coin, not Vijayanagara's.

## Sources found

| Key      | Source                                                                                                              | Terms                                   | Use        | URL                                                                                                  |
| -------- | ------------------------------------------------------------------------------------------------------------------- | --------------------------------------- | ---------- | ---------------------------------------------------------------------------------------------------- |
| shaw     | W. A. Shaw, _The History of Currency, 1252 to 1894_ (1895)                                                           | public domain                           | shippable  | <https://archive.org/details/cu31924032520243>                                                        |
| lse-l    | LSE (Boerner, Volckart), data sheet "The Mark of Luebeck"                                                            | none stated                             | cite figures | <https://www.lse.ac.uk/Economic-History/Assets/Documents/Late-Medieval/markofluebeck.xls>           |
| lse-p    | The same project, data sheet "The Mark of Prussia"                                                                   | none stated                             | cite figures | beside lse-l on the project's page                                                                  |
| peng     | Peng Xinwei, _A Monetary History of China_, tr. Kaplan (1994)                                                        | copyright                               | cite figures | already in `cite.ts`                                                                                |
| glahn    | R. von Glahn, _Fountain of Fortune_ (1996)                                                                           | copyright                               | cite figures | already used by the app                                                                             |
| codr     | H. W. Codrington, _Ceylon Coins and Currency_ (1924)                                                                 | as already recorded                     | cite figures | in `.cache/books/`                                                                                  |
| pamuk    | Ş. Pamuk, _A Monetary History of the Ottoman Empire_ (2000)                                                          | copyright                               | check only | already in `cite.ts`                                                                                  |
| scirep   | Almoravid dinars, _Scientific Reports_ 14 (2024), found through PubMed                                                | open access; data CC BY-SA 4.0          | shippable  | <https://doi.org/10.1038/s41598-024-53981-6>                                                          |
| jmp      | _Jaarboek voor Munt- en Penningkunde_ 49 (1962), 70 (1983), 89 (2002)                                                | free to read                            | cite figures | the society's website                                                                               |
| chart    | Commons, _Prague groschen silver content.png_, from Z. Żabiński, _Systemy pieniężne na ziemiach polskich_ (1981), p. 43 | CC BY-SA 3.0                            | shippable  | <https://commons.wikimedia.org/wiki/File:Prague_groschen_silver_content.png>                          |
| nzm      | National Museum of Agriculture, Prague, press release on the groschen, 2020-10-15, p. 2                              | none stated                             | check only | <https://invenio.nusl.cz/record/538016/files/201010_Prazsky_gros_vyroci.pdf>                          |
| head     | B. V. Head, _Historia Numorum_ (1911), as transcribed at snible.org                                                  | public domain                           | shippable  | <http://www.snible.org/coins/hn/aegina.html>                                                          |

## 1. Yuan paper money (Zhongtong chao)

The unit is the guan (string) of Zhongtong notes, first issued in 1260. It stayed the unit for prices after newer notes came out. Grams are derived: 37.3 / guan per liang.

| Years     | Guan per liang of silver | Silver, g a guan | Tier | Source                          |
| --------- | ------------------------ | ---------------- | ---- | ------------------------------- |
| 1260–1278 | 2                        | 18.65            | C    | glahn p. 61; peng p. 523        |
| 1279–1286 | 5                        | 7.46             | D    | peng p. 523                     |
| 1287–1302 | 10                       | 3.73             | C    | glahn p. 63; peng pp. 480, 523  |
| 1309–1311 | 25                       | 1.49             | D    | glahn p. 66; peng p. 523        |
| 1312      | 20                       | 1.87             | D    | peng p. 523                     |
| 1330      | 30                       | 1.24             | D    | peng p. 523                     |
| 1346      | 30                       | 1.24             | D    | peng p. 523                     |

Quotes, all image-checked:

- Liu Xuan in 1286, in von Glahn, p. 61: "Two _guan_ of paper money was deemed equivalent to one _liang_ of silver, while fifteen _guan_ of notes was equivalent to one _liang_ of
  gold." And: "Before 1277–78, there was little fluctuation in the value of notes."
- Von Glahn, p. 63: "In 1287, the Yuan finally was forced to devalue the _Zhongtong chao_ by 80 percent. At the same time the Yuan issued a new note, the _Zhiyuan chao_, which was
  pegged at the original value of the _Zhongtong chao_ (two _guan_ = one _liang_ silver)."
- Von Glahn, p. 66: "The Yuan introduced yet another new paper currency, the _Zhida chao_, the value of which was set at one _liang_ of silver and twenty-five _guan_ of _Zhongtong
  chao_."
- Peng, p. 523, n. 23: "If, prior to zhiyuan 16 [1279], 1 ounce of silver was priced at 2 strings of Zhongtong Certificates, then thereafter it was priced at 5 strings. Beginning in
  zhiyuan 24, it was priced at 10 strings."
- Peng, p. 523, n. 24: "we have only the price of 2 strings per ounce of silver and 15 strings per ounce of gold at the time of issue of the Zhongtong Certificates, and Sugimura
  Yutsuku's gold and silver prices for zhizhen 6. Over some 80 years, the price of gold rose twenty fold, and silver rose fifteen fold." Fifteen times 2 strings is 30 (derived).
- The same note: "in zhida 4, the official price would have been 25 strings. The following year, however, the Zhida Silver Certificates were abolished, and prices fell back. Hence
  the price of silver also changed to 20 strings per ounce. In tianli 3, it was 30 strings."
- Peng, p. 517, n. 54: "one ounce was 37.3 grams."

**Cautions.** Peng says his prices for 1303 to 1330 partly follow a rule of one string every three years; 1303 rests on that rule alone and is left out. A list of 1368 prices silver
at 80 strings an ounce (Peng, p. 521, n. 22). It is a Ming list and does not say which notes it means, so it is not used. The last notes, of 1350, were soon refused: of the 1350s Peng
records the "popular wisecrack": "Men eat men, and Certificates buy Certificates" (p. 520, text layer).

**Picture:** _Yuan dynasty banknote with its printing plate 1287.jpg_, CC BY-SA 3.0. Looked at: plate and print of the 2-guan Zhiyuan note. Others by the dozen are CC0 (_Yuan Print
(15440060453).jpg_ and its neighbours; not looked at).
**Symbol:** 貫, after the number. The 1287 note prints its own value as 貳貫, "two guan".

## 2. Reichsthaler

| Years     | Silver, g | Tier | Formula (derived)                  | Source       |
| --------- | --------- | ---- | ---------------------------------- | ------------ |
| 1566–1621 | 25.984    | B    | 233.856 / 8 × (14 + 4/18) / 16     | shaw p. 367  |
| 1622–1750 | 25.746    | C    | 233.856 / (9 + 2/24)               | shaw p. 386  |

- Shaw, p. 367 (image-checked): "The succeeding Reichstag at Augsburg again authorised the issue of the thaler (8 to the mark, 14 loth 4 grs. fine, so that the fine mark = 10 florins
  12 kreutzers)." At 68 kreuzer a thaler that is exactly nine thalers, so the two figures agree.
- Shaw, p. 386 (image-checked): "Old imperial standard of 1559 … mark of fine silver = 8 thalers. Altered in 1622, so that 9 thalers 2 grs. = 1 mark fine silver." The "8 thalers"
  is 8 to the gross mark; as fine silver it contradicts p. 367. Page 367 is the one used. The 24 groschen to the thaler are my reading of "grs."
- German Wikipedia, _Reichstaler_ (rev. 270138116): the edict of 1566 let in "Talermünzen (Reichstaler) im Wert von 68 Kreuzer als offizielles Geld des Reiches", with "ein Feingewicht von
  knapp 26 g".

**Checks:** 2.3% above the Dutch rijksdaalder of 528.5 azen (Shaw, p. 357); 2.3% above three Hamburg marks banco in the app (25.40 g); equal to the app's `X-ATT` for 1741–1749 (25.98 g).
**Scope:** this is the coin, the _Reichsthaler specie_. The thaler of account, 90 kreuzer or 24 groschen of small money, fell away from it in the 17th century. The entry must say so.
**Picture:** _Kurfürst August, Reichstaler 1575.JPG_, CC BY-SA 3.0, the uploader's own photograph. Looked at: both sides, dated 1575.

## 3. Lübeck mark

Sixteen schillings of twelve pfennigs: "1 Mark lübisch = 16 Schilling = 48 Witten = 192 Pfennige" (German Wikipedia, _Lübische Mark_, rev. 271505263).

| Years     | Silver, g a mark                     | Tier | Source                                                                      |
| --------- | ------------------------------------ | ---- | --------------------------------------------------------------------------- |
| 1226–1325 | 110.05 falling to 76.75 (5 dates)    | D    | shaw p. 384, marks-schillings-pfennigs to the mark of fine silver (derived) |
| 1350–1515 | 64.56 falling to 17.66 (23 dates)    | C    | lse-l, quoted                                                               |
| 1539–1562 | 13.41                                | D    | derived: 25.984 × 16 / 31, from lse-l's 0.5161 taler a mark                 |
| 1609–1621 | 11.55 falling to 7.72 (10 dates)     | D    | derived: 25.984 × 16 / the thaler in schillings at Hamburg, shaw p. 104     |
| 1622      | 8.58                                 | D    | derived: 25.746 × 16 / 48, shaw p. 104                                      |
| 1667–1689 | 7.424                                | D    | derived: 233.856 / 31.5, Hamburg's Zinna standard, shaw p. 385              |
| 1690–1724 | 7.25 (6.78–7.80)                     | D    | derived: 233.856 / 32.25, the middle of 30 to 34½ marks, shaw p. 385        |
| 1725–1875 | 6.878                                | C    | derived: 233.856 / 34, shaw pp. 385, 387                                    |

- Shaw, p. 385 (image-checked): "the State adopted in 1725 the so-called Lübeck standard (1 mark fine = 34 marks), as the Hamburger courant. This standard had existed in Holstein from 1693."
- Shaw, p. 387 (image-checked): "The Lübeck courant (or Hamburg courant, as described above), the mark of fine silver = 11⅓ thaler, or 34 marks."
- LSE's figures are "calculated on the basis of the silver content of the largest silver coin actually minted".

**Checks:** Shaw's table against LSE's sheet: 1353/1350 −1.6%, 1403 0.0%, 1411 0.0%, 1461 +1.0%, 1506 +2.4%. They may share sources. In 1562 LSE has 2.2396 marks to the Rhenish gulden. With the coin
of 1551 (17.60 g) gold would be 15.8 times silver, which is too high for the time; at 31 schillings to the thaler it is 12.0. So LSE's coins of 1543 and 1551 are left out.
**Added later on 2026-12-19:** Shaw, p. 104 (image-checked): "At Hamburg the thaler, which had gradually risen from an equivalence of 24 schillingen to 33 schillingen in 1609, had a correspondingly excited course", with a table from October 1609
(36) to May 1622 (48). Years with several months take their mean. Hamburg's mark stands in for Lübeck's: Shaw gives them one standard (p. 384), and the _Cambist_ calls the two moneys the same.
**Gaps:** 1563–1608 and 1623–1666 have no dated figure and are joined across. As a check, German Wikipedia says "unter 10 g" in the 17th century and "zwischen etwa 7,8 und 6,7 g" from its last third. Before 1433 Shaw's mark weight was not yet Cologne's, hence D.
**Other uses:** Shaw's text puts 1255 at 38 schillings 10 pfennigs, his table at 2-9-5. The table is used. The end in 1875 follows the app's `X-DEH`; I have no quote for Lübeck's own last day.
**Picture:** _48 Schilling of Lübeck 1752.jpg_, CC0, own work. Looked at: both sides, dated 1752; three marks.
**Symbol:** none proposed. The sign ₻ is given for Denmark and Norway in the 17th and 18th centuries, not for Lübeck.

## 4. Lion dollar (leeuwendaalder)

| Years     | Silver, g | Tier | Formula (derived)                    | Source                                          |
| --------- | --------- | ---- | ------------------------------------ | ----------------------------------------------- |
| 1575–1605 | 20.760    | C    | 27.68 × 0.750                        | jmp 49 p. 42; jmp 89 p. 55                      |
| 1606–1713 | 20.571    | B    | 428.0 azen × 246.0839 / 5120         | shaw pp. 356–357 (1606, 1608, 1610, 1615, 1619, 1638) |

- Shaw, p. 357 (image-checked), 13 February 1619 and 9 October 1638: "Leeuwendaalder … 18.0 … 8 22 … 428.0"; 2 guilders. Page 356 has the same coin at 1 guilder 18 stuivers in 1606.
- _Jaarboek_ 49, p. 42: "Leeuwendaalders gehalte 0.750 gewicht 27,68 g"; and for 1620–1713, struck "als handelsmunt voor de Levant".
- _Jaarboek_ 89, p. 55: "The leeuwendaalder was minted for the first time in the province of Holland in 1575 … In 1606 the leeuwendaalder became an officially sanctioned coin of the United
  Netherlands."
- Dutch Wikipedia, _Leeuwendaalder_ (rev. 71067934): "De aanmaak van leeuwendaalders werd gestaakt in 1713"; and "De namen van de Bulgaarse lev en de Roemeense en Moldavische leu zijn
  afgeleid van de leeuwendaalder."

**Checks:** at Istanbul in 1725 and 1731 it passed at 144 akçe against 181 for the Spanish dollar of 25.6 g (Pamuk, p. 144, image-checked), so 20.37 g, 1.0% below. In 1600 the same sum gives 22.3 g,
8.5% above. Pamuk adds that its silver "declined at least to 74–77 percent", which fits 0.743 to 0.750.
**Why add it when the guilder is there:** it was a currency of its own outside the Netherlands. The Ottomans counted in it, and the leu and the lev are named after it.
**Picture:** _Holland Leeuwendaalder 1480529.jpg_, CC BY-SA 2.5, CNG's own photograph, dated 1585. Looked at: both sides.

## 5. Prague groschen

Twelve parvi to the groschen; 60 groschen made a _kopa_, or threescore. Values are read off the chart to about 0.03 g, all tier D.

| Years     | Silver, g | Years     | Silver, g | Years     | Silver, g |
| --------- | --------- | --------- | --------- | --------- | --------- |
| 1300–1305 | 3.66      | 1346–1360 | 2.95      | 1408–1419 | 1.60      |
| 1311–1327 | 3.39      | 1361–1377 | 3.29      | 1471–1484 | 1.68      |
| 1328–1340 | 3.23      | 1380–1383 | 2.13      | 1485–1526 | 1.26      |
| 1341–1345 | 3.08      | 1384–1407 | 1.76      |           |           |

- The museum's release, p. 2: "pražský groš má vážit 3,95 g (tj. 1/64 pražské hřivny o hmotnosti 253 g) … (ryzost 933/1000)", though first coins weigh "v rozmezí od 3,5 do 3,7 g"; and under Wenceslas IV
  "(2,7–2,9 g) a obsahu stříbra (610/1000–630/1000)".
- Wikipedia, _Prague groschen_ (rev. 1391755685): "issued by Wenceslaus II of Bohemia since 1300"; in 1547/48 Ferdinand I "abruptly ended the minting"; they were "still valid and in circulation until
  1644".

**Checks:** a first coin of 3.6 g at 0.933 holds 3.36 g, 8% below the chart; the legal 3.95 g would hold 3.69 g, 1% above it. Shaw, p. 30 (image-checked): 63½ to the mark at 15 loth in 1296, 3.45 g, 6% below.
A coin of 2.8 g at 0.62 about 1400 holds 1.74 g, 1% below. At the 437/1000 stated for 1486 on (lovecpokladu.cz, secondary), a coin of 2.9 g holds 1.27 g, 1% above.
Check only (Spufford through MEMDB, the user's decision of 2026-12-13): the median groschen to the florin of 3.54 g in each period, at the chart's silver, implies 9.3 to 14.6 of silver to one of gold. That is plausible throughout, so no chart figure is far out. He
also quotes the groschen in 1421–1470, at 24 to 70 to the florin, when none was struck: money of account, and not for use here.
**Added later on 2026-12-19:** J. Pošvář, "Vývoj mincovního práva v Čechách do tolarových mincovních řádů (1520–1528)", _Právněhistorické studie_ 24 (1981), <https://karolinum.cz/data/clanek/17504/PHS_24_1_0019.pdf>, pp. 32, 35 and 36 read as page images.

- p. 35, the ordinance of 5 June 1469: "Nový pražský groš o váze cca 2.7g a jakosti 620/1000 se rovnal obsahem stříbra (cca 1.67g) groši Václava IV. (cca 1.77g)". The chart has 1.68 g from 1471 and 1.76 g for 1384–1407.
- p. 36, from the mint's registers: 9 loth to 1482, 8 loth in 1483, 7 loth in 1485. The chart keeps 1.68 g to 1484, so 1483–84 is now 8/7 of 1.26 g, 1.44 g (derived). He prints 7 loth as 483/1000; seven sixteenths is 437.5.
- p. 32: after Korybut left, Prague's citizens struck coin "asi o 6 procent horší", so 1.50 g for 1424–26 (derived; the years are this report's reading). In 1427 the Taborites and Orphans took the mint, "kvalita ražeb však byla nevalná".
- p. 30, the ordinance of 2 November 1378: 12 marks of copper to 100 of silver, 70 groschen to the mark. At 253.14 g that is 3.23 g (derived), 2% below the chart's 3.29 g to 1377. Not used: Castelin doubted it was kept, and the chart has 2.13 g from 1380.

**Gaps:** 1427–1468 (Hussite wars and after) and 1527–1547. Shaw's table cannot fill them: from 1341 it mixes Bohemian and Meissen groschen.
**Picture:** _Prague Groschen, Bohemia, 14th century - Bode-Museum - DSC02611.JPG_, CC0. Looked at: the lion side. _Pražský groš (1).jpg_ is a coin on a necklace cord: not used.

## 6. Prussian mark (Teutonic Order)

Silver in LSE's sheet, quoted, tier C: 86.07 g in 1374, 69.54 in 1398, 66.39 in 1409, 38.94 in 1411, 18.15 in 1414, 55.14 in 1416, 30.97 in 1450, 21.30 in 1454, 16.17 in 1477, 19.00 in 1502, 9.07 in 1520 and
15.44 in 1528. All 22 dates are in [values.csv](data/values.csv). The drop of 1411 to 1414 follows the Order's defeat at Tannenberg (Grunwald) in 1410; the link is my inference.

**Checks (derived):** with LSE's marks per Hungarian ducat, gold comes out at 10.2 times silver in 1409, 9.8 in 1454 and 13.2 in 1528–1529. The first two fit the time; the last is high.
**Cautions:** from 1416 there were a good and a light mark. LSE lists the light one's rate apart for 1422–1453. Its silver sheet appears to follow the good mark; this is an inference.
**Units, dates, end and picture:** settled after this report; see the review in [HANDOFF.md](HANDOFF.md), which also corrects the inference about the good mark.
**Picture search:** Commons's category for the Order's coins came back empty, and its search was too busy to answer.

## 7. Almoravid dinar

| Years     | Gold, g | Tier | Formula (derived) | Source |
| --------- | ------- | ---- | ----------------- | ------ |
| 1058–1147 | 3.687   | C    | 4.078 × 0.904     | scirep |

- According to PubMed, the 2024 study in _Scientific Reports_ ([doi:10.1038/s41598-024-53981-6](https://doi.org/10.1038/s41598-024-53981-6)) has "the average (n = 58) mass of the coin is 4.078 ± 0.020 g", and gold of "90.4 ± 2.5% w/w". It
  quotes earlier results of 92, 92.2 and 94%. Read as web text.
- Wikipedia, _Almoravid dinar_ (rev. 1377242969): "Within two years of taking Sijilmasa … dinars were struck there"; "The Almoravid dinars circulated widely beyond the reach of the empire; the Christian kingdoms of
  Iberia called them 'marabotins' and 'maravedís'"; "a few dinars from 1146 to 1151" came after the fall.

**Caution:** the study's coins cover part of the period. One value for all of it assumes a steady standard, which the earlier analyses support.
**Picture:** _Coin of Almoravid ruler Ali ibn Yusuf, struck at the Isbiliya (Seville) mint.jpg_, CC BY-SA 2.5, CNG. Looked at: both sides. For the gallery, _Monnaies almoravide, 1056-1145.jpg_, CC BY 4.0: seven coins in
the Algiers museum. _Abu Bakr ibn Omar.jpg_ is copied from a dealer's site: not used.

## 8. Vijayanagara pagoda (varaha)

| Years     | Gold, g | Tier | Formula (derived)            | Source          |
| --------- | ------- | ---- | ---------------------------- | --------------- |
| 1510–1565 | 2.887   | C    | 52.8 gr × 0.84375 × 0.0647989 | codr pp. 92–93 |

- Codrington, p. 92 (image-checked): "The variety current at Goa appears to have been that of Barcelor, of 20¼ quilates fineness, as it was to represent this that the S. Thomé was struck." Of the S. Thomé: "Its weight was
  that of the pagoda."
- Page 93 (image-checked): "43 pontos or 20¼ quilates (84·375 touch), its weight being 68 grãos 16 avos or 52·8 grains."
- Page 93 also says that after the empire's fall its former vassals coined pagodas "with a consequent variation and diminution of fineness" (text layer). So the value stops in 1565.
- Page 92: "In 1517 the pagoda was valued at 320 reis at Goa; in 1520–22, however, the rating had risen to 360 reis both there and at Vijayanagar."
- Wikipedia, _Vijayanagara Empire_ (rev. 1387767640): "established in 1336"; "The empire survived until 1646".

**Units:** two pratapas to the varaha (Codrington, p. 91: "the gold varáha or pagoda and its half the pratápa"); ten fanams to the pratapa (Abdurrazzak, 1443, in _Hobson-Jobson_, "Pardao").
**Checks:** 2.3% less gold than the Madras pagoda of 1692 in the app. At Goa it was rated at 360 reis against 400 for the cruzado of 54.75 grains (p. 91), nine-tenths. By gold it is about
four-fifths (derived, taking the cruzado as nearly pure), so the rating favoured it or the coins were better than Barcelor's.
**Picture:** weak. The single-coin files on Commons (_Pagoda of Krishnadevaraya.jpg_ and six like it) are copied from Numista with no maker's licence, so `scripts/pictures/README.md` rules them out. _Vijayanagara
Coins 1.jpg_, a plate of 1936 marked public domain in India, can be used; looked at: fifteen small coins in grey. _Coins of history Andhra Pradesh (Vijayanagara era).JPG_ (CC BY-SA 3.0, own work) was not seen.

## Not proposed

- **Aegina stater.** Head, p. 396: "Stater, 194 grs. Drachm, 97 grs. … Obol, 16 grs.", so 12.57 g. Thucydides 5.47 gives a wage: "three Aeginetan obols per day for a heavy-armed soldier" (Crawley's translation). No
  published fineness was found. With one, or by treating it as the app treats Athens's drachma, it could be added at C or D. Pictures: many, for example _Aigina - 480-457 BC - silver stater - turtle - incusum - Berlin MK AM.jpg_
  (CC BY-SA 4.0; looked at).
- **Corinthian stater.** Head, p. 399: "Corinthian stater of about 130 grs. would pass as a didrachm side by side with the tetradrachms of Athens", so 8.42 g. No fineness.
- **Tyrian shekel.** "about 14 grams" and "94–97%" are in Wikipedia without a source. Wood, Ponting and Butcher (2023, _Internet Archaeology_ 61, p. 11) say Tyre's coins "have high silver contents" but print no figure. Their
  data archive may have it.
- **Crusader bezants.** Gold falling from 95–85% to about 67% after 1187 is in the abstract of a study by Gordus and Metcalf only. No weight from a usable source.
- **Visigothic tremissis.** 1.516 g in theory; the fineness study (Bartlett, Yoon and Pliego, 2017) is not open.
- **Almohad dinar.** 4.6 to 4.7 g; no fineness found.
- **Ragusa.** Kelly (1821, p. 284) gives a ducat of 40 grossetti, a money of account that fell with the Turkish piastre. Its silver before 1800 was not found.
- **Swiss cantons.** Kelly covers Basel and Zurich about 1820 and was not read through. Each canton had its own money, so this is a task by itself.
- **Trebizond aspers.** Nothing usable found.

## Comparison with the app

None of the eight is in the app, so nothing is replaced. Neighbours, from `history.json` at `ec7f621e`:

| Proposed                    | Neighbour in the app                          | Difference | Note                                       |
| --------------------------- | --------------------------------------------- | ---------- | ------------------------------------------ |
| Reichsthaler 1745, 25.746 g | `X-ATT` 1741–1749, 25.98 g                    | −0.9%      | The same coin                              |
| Reichsthaler, 25.984 g      | 3 × `X-DEH`, 25.40 g                          | +2.3%      | The bank's thaler was slightly lighter     |
| Lion dollar 1606, 20.571 g  | 1.9 × `NLG` 1605, 20.79 g                     | −1.0%      | Tariff of 1 guilder 18 stuivers            |
| Lion dollar 1615, 20.571 g  | 2 × `NLG` 1615, 19.80 g                       | +3.9%      | Tariff of 2 guilders                       |
| Pagoda, 2.887 g             | `X-INH` 1692, 2.954 g                         | −2.3%      | A later coin of the same kind              |

## Quantitative impact

New currencies only: no existing figure should change. Not measured, as no builder was run. Moving the alias "Lübeck" changes one search result.

## Problems found in sources

- Shaw, p. 386, gives the 1559 standard as 8 thalers to the mark of _fine_ silver; p. 367 makes it 8 to the gross mark.
- Shaw's table for 1255 and his text differ (see §3).
- LSE's Lübeck mark coins of 1543 and 1551 do not fit its own thaler rates (see §3).

## Unverified leads

- Żabiński (1981), p. 43, and J. Smolík on the groschen: print only. Either would lift the groschen to C.
- F. A. Vossberg, _Geschichte der Preussischen Münzen und Siegel_ (1843), digitised in Munich: the Prussian mark's units and a drawing of its coins.
- Gold and silver analyses of Aegina by Gentner and others (1978) and Gale and others (1980): not open.
- The data archive of Wood, Ponting and Butcher, for Tyre.
- Further currencies seen on the way, not researched: the Jin and Song paper money, the Swedish riksdaler before 1776, the Kraków grosz before 1497, the Aragonese penny. The last three have silver series in Allen and Unger's data, already used
  by the app.

## Searches that failed or were refused

core.ac.uk and the Smithsonian's abstract pages answered 403. The ACU repository (Aegina) gave a script page only. coins.nd.edu and journals.ekb.eg could not be reached. The University of Wisconsin's digital library (for Aegina) gave pages without text.
Commons's search was "too busy" for most queries; its categories were used instead, so more pictures may exist. None was retried past its limit.

## Gaps

No period document was searched for symbols, apart from the Yuan note itself. The LSE sheets state no licence. No golden test has been run.
