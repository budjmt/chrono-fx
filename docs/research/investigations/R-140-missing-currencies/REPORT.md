# R-140 and R-024: missing currencies · Report

Researched and integrated 2026-12-24 by Claude Code (commit `R-140, R-024: …`). Code:
`scripts/data/sources/missing-currencies.ts`. Figures: [data/values.csv](data/values.csv). Coin weights read from the
Khalili Collections' pages: [data/coin-weights.csv](data/coin-weights.csv).

- Silver figures are **grams of fine silver per unit**. "Derived" marks our own arithmetic.
- Years without a figure are left empty. Only the mithqal's of 1817–1852 and the Transvaal's of 1869 are joined.
- "Failed" lists what was searched without result.

| Currency | Code | Result |
|---|---|---|
| Moroccan mithqal | X-MAM | Added, 1672–1881; values 1800–1852 and 1879 (C, B) |
| Liberian dollar 1847– | X-LRL | Added; four periods (C, D) |
| Transvaal paper pound | X-ZAT | Added; 1868–71 (C) |
| Kongo nzimbu | X-AOZ | Added; 1540–1782 (D, C), of which only 1692 and 1782 convert |
| Danish mark before 1541 | X-DKM | Extended to 1231 (D, C) |
| Zurich gulden | X-CHZ | Added; 1425 (D), 1780 (C), 1821 (B), 1851 (A) |
| Golden Horde dang | X-XGH | Added; 1310–1410 (D) |
| Ilkhanid dinar | X-XIK | Added; 1297–1346 (D) |
| Sichuan jiaozi and qianyin | X-CNQ | Added; 1147 (D) and about 1210 (E) |
| Serbian medieval dinar | X-RSM | Added; 1276–82 and 1331–45 (C) |
| Afghan rupee | X-AFR | Extended to 1747; 1836, 1857 and 1898 (C) |
| Bengal tanka after 1410 | X-BDT | No change: no fineness study could be read |
| R-024: North Korea, Laos | X-KPA, X-LRK | 1958; 1958, 1972–74 and 1976 (C) |
| R-024: North Vietnam | X-VNO, X-VNH | Added; 1958 and 1959–69 (C) |

---

# R-140

## 1. Moroccan mithqal — X-MAM

Entry: name "Moroccan mithqal"; issuer MA; years 1672–1881; 10 ounces (uqiya) of 4 blanquils (mazuna) of 24 flus. Origin and
sub-unit quotes are in [R-139's notes](../R-139-missing-currencies/notes/africa.md) §1.

| Year | Mithqals per Spanish dollar | Fine silver (derived) | Tier | Source |
|---|---|---|---|---|
| c.1800, 1817 | 1.25 | 19.55 g (24.443/1.25) | C | Jackson p. 247, Meakin p. 193 (both in R-139) |
| 1822 | 1.35 | 18.1 g (24.443/1.35) | C | Kelly 1821; Noback 1858 |
| 1837 | 1.6 | 15.28 g (24.443/1.6) | C | Noback |
| 1852 | 2.0 | 12.22 g (24.443/2) | B | Noback (decree) |
| 1879 | 1.0 (Jan.), 1.1 (July) per 5 francs/5; 1.05 mean | hub X-FRR | B | FRUS 1879 doc. 401 p. 843 (R-139) |

The app's own 24.443 g for the Spanish dollar is used throughout. In June 1879 the five-franc piece had touched 60 ounces (1.2).

- Kelly, *Universal Cambist* (1821) I p. 260 (cached as `kelly-cambist-1821`): "In silver, the Ounce, or Dirhem, 13½ of which make a
  Dollar". The OCR prints "13%"; 13½ fits its "54 blankeels" (13½ × 4).
- Noback, *Münz-, Maass- und Gewichtsbuch* (1858) pp. 194–195, art. Fez (archive.org, public domain): "13½ Uckien oder 1 7/20 Mitskal, vor 15
  Jahren 16 oder 1⅗ Mitskal, dann wurde er nacheinander auf 17, 18 und 19 Uckien erhöht, endlich auf 20 Uckien oder 2 Mitskal". The opening
  words are "vor 30 Jahren"; counting back from 1852 gives 1822 and 1837 (**inference**).
- Link to X-MAR 1882, display only: 5.25, the market's rate for the five-franc piece in 1879 (derived); no source gives a rate at the change.
- Gap: 1853–1878. The Statesman's Year-Book's "54 blankeels" in 1874–80 is a stale copy of Kelly; do not use.
- Failed: Schroeter's table is not open; searches for rates in the 1860s.

## 2. Liberian dollar — X-LRL

Entry: "Liberian dollar (1847–1907)"; issuer LR; 100 cents; hub USD. Prefer R-139's end year, 1907 (sterling adopted). The paper's rate, not coin's.

| Year | Per USD | Tier | Source |
|---|---|---|---|
| 1847–62 | 1 | C | Gardner 2014 ms. p. 4: "initially issued at par with the American dollar" |
| 1875–77 | 1.45 | C | Statesman's Year-Book 1878 pp. 642–643, now read directly: "85,000 dollars, in paper currency, equal to about 12,000l." (85,000/12,000/4.8665) |
| 1878–79 | 1 | D | FRUS 1879 doc. 348: "it is nearly at par value with gold coin. Currency is in great demand." A president's own claim, hence D |
| 1893 | 4 | D | Brown p. 335 via Gardner p. 14: "75 per cent below par"; Brown not read |

- This replaces R-139's second-hand 1876 figure (1.44) with a direct reading (1.45).
- Left out: 1883, 1.03 by the Year-Books of 1884–86 ("100,000 dollars, in paper currency, equal to about 20,000l."), probably a house conversion.
- The Year-Book for 1881 and 1883 already turns the same $85,000 into £17,000, so its $5 looks like a change of conversion, not of market.
- The 1899 edition (Wikisource, American edition, djvu p. 1138) repeats "There is a large paper currency" with no rate.
- Links: none converting to LRD (1943); 36 years apart, as R-139 says.
- Gaps: 1863–74, 1880–82, 1884–92, 1894–1907. Failed: later Year-Books by year search on archive.org.

## 3. Transvaal paper pound — X-ZAT

Entry: "South African Republic pound (paper, 1865–1873)"; issuer ZA; 20 shillings; hub GBP. First notes 3 July 1865 (in rixdollars), pounds from April 1866.

| Year | Paper pounds per pound sterling | Source |
|---|---|---|
| 1868 | 3.33 (1/0.30) | Theal, *History of South Africa 1854–1872* (1889) p. 219: "their purchasing power was then only thirty per cent of that of gold" |
| 1870 | 4 (1/0.25) | Theal pp. 230–231: "in general not worth more than twenty-five per cent of their nominal value" |
| 1871 | 4 (20s/5s) | Pelzer, *Historia*, part II p. 15 (upjournals.up.ac.za article 3276), April 1871, diamond fields: "teen 5/- in die pond" |

- Note text: "The law made the notes legal tender at face value; traders took them at a quarter to a third of it."
- Link: X-ZAT → X-GBP-ZA, 1873, ratio 1, tier C: redeemed with a £60,000 loan under laws 2 and 3 of 1873 (Pelzer p. 17).
  This is the law's rate, not the market's of 1871; say so in the link's note.
- Gap: 1865–67 and 1872.

## 4. Kongo nzimbu — X-AOZ

Entry: "Nzimbu (Kongo shell money)"; issuers AO, CD, CG; years 1540–1782 (the first value; the shells are older). 1 funda = 1,000; lufuku = 10,000; cofo = 20,000 (some say 10,000).

| Year | Nzimbu per real | Derivation | Witness |
|---|---|---|---|
| c.1540 | 1.5 | 150 cofos × 20,000 / (5,000 cruzados × 400) | royal revenue |
| 1553 | 1 | 20,000 / (50 × 400) | Polanco |
| 1622 | 10 | 20,000 / 2,000 | Pedro Afonso |
| 1651 | 20 | 20,000 / 1,000 | Cavazzi |
| 1680 | 18.2 | 20,000 / (2.75 × 400) | Cadornega |
| 1692 | 25 | 20,000 / 800 | Marcellin d'Atri |
| 1782 | 20 (C) | 1,000 / 50 | Silva Corrêa |

- Source: E. Dartevelle, *Les « N'zimbu », monnaie du Royaume de Congo*, Mémoires de la Société royale belge d'Anthropologie et de Préhistoire, nouvelle série 1 (1953,
  with Bulletin 64), chapter IV, pp. 99–120; the table faces p. 112. The chapter as scanned prints no author. Dartevelle is pinned by an article in *Afrika Zamani* (CODESRIA) that lists the work in its
  bibliography and cites "Dartevelle 1953:121", which is where the volume's table of contents starts chapter V.
- 1782 quote (p. 109): funda, 1,000 zimbos, "50 reis"; "Isto em relação ao melhor zimbo".
- Left out: 1615 (25 cruzados a cofo, about 2 nzimbu per real, an outlier in a king's letter); 1619 (8.8–12.5); 1666–67 (200, small shells of Luanda).
- X-PTR's own values start in 1688 in the app (anchors 1704.5 and 1761, then rates from 1801). So only 1692 and 1782 convert today.
  The rest will show once the real is valued before 1688. (Done 2027-01-02, R-197: all the years convert.)

## 5. Danish mark before 1541

Before: X-DKM 1541–1712, first anchor 1542 at 3.52232 per ounce (8.83 g). Now: `years` from 1231, new anchors before 1541; later values unchanged.

| Year | g fine | Tier | | Year | g fine | Tier |
|---|---|---|---|---|---|---|
| 1231 | 70.2 | D | | 1314–c.1336 | 21.0 | D |
| 1256 | 56.8 | D | | 1424 | 30.4 | D |
| 1263–66 | 47.4 | D | | 1483 | 14.04 | C |
| 1282 | 42.1 | D | | 1503 | 11.2 | C |
| 1296 | 31.6 | D | | 1513 | 12.0 | C |
| 1298 | 39.5 | D | | 1524 | 9.15 | C |
| 1306 | 26.3 | D | | 1534 | 4.49 | D |
| 1313 | 19.7 | D | | 1535 | 3.6 | D |

- To 1336, derived: 210.5 g (mark of silver) / marks of pennies to a mark of silver. Hauberg, *Danmarks Myntvæsen 1241–1377* pp. 248–267 (danskmoent.dk
  hbg3b.htm). For 1231 he has "2 1/2 Mk. Penge = 1 Mk. Sølv"; Galster, *Danmarks Mønter* (galkult.htm) has "en Mark Penge kun 1/3 Mark Sølv værd". I took Galster's 3.
- 1483: Wilcke, *Renæssancens Mønt- og Pengeforhold* (w7hans.htm): "af Finvægt 14,0418 gr. Sølv". 1503 derived 28.08/2.5. 1513, 1524, 1534 and 1535 from Galster.
- 1534–35 is the Count's Feud's war money; the mark recovers to 8.83 g by 1541. Do not join.
- 1424: the treaty of 8 October 1424 (Galster), Søsling of 0.95 g, 32 to the mark. **The rise from 21.0 g is a new mark.** Galster's outline (galshist.htm): "Omved 1377 ophører udmøntningen efter gammel
  nordisk mark-øre regning. Dronning Margrethe genopretter møntvæsenet i Erik af Pommerns navn 1397 efter lybsk regning", 16 skilling or 192 pennies to the mark. Not joined.
- Gap: 1337–1423. Don't use Edvinsson's 1357 "Danish mark", which is Scania's.
- Sub-units before the change to 16 skilling: 8 øre, 24 ørtug, 240 penninge.
- Dansk Mønt asks for a link and non-commercial use. Every citation links to it; the terms are in its sources' licence field.

## 6. Zurich gulden — X-CHZ

Entry: "Zurich gulden"; issuer CH; years 1425–1851; 40 Schilling, 60 Kreuzer, 2 Pfund, 16 Batzen.

| Year | g fine | Tier | Source |
|---|---|---|---|
| 1425 | 29.96 | D | Altherr, *Das Münzwesen der Schweiz bis zum Jahre 1798* (1910) pp. 60–61: "24 Blapharte einen rheinischen Gulden gelten … 94 Blapharte auf eine beschickte Zürcher Mark" at half fine (24/94 × 0.5 × 234.7) |
| 1780 | 10.44 | C | Altherr p. 10: 20-Schilling piece "mit einem Silberwerte von Fr. 1.16" (2 × 1.16 × 4.5) |
| 1821 | 10.63 | B | Kelly I p. 375: "the Florin, Zurich currency, contains 164 English Grains of fine silver" |
| 1851 | 10.5 | A | Decree of 28 January 1851, OS 8 pp. 232–233: "im Verhältniß von einem Gulden zu 2 1/3 Franken neuer Schweizerwährung" (7/3 × 4.5) |

- Link: X-CHZ → CHF, 1851, ratio 0.428571 (3/7), A. Noback 1858 p. 789 agrees (3 Gulden = 7 francs).
- 1425 values the Rhenish gulden in small silver. It is the silver a gulden fetched, not a silver coin.
- Gap: 1426–c.1779. Hürlimann (1966) is not open.

## 7. Golden Horde silver — X-XGH

Entry: "Golden Horde dang"; issuers RU, UA, KZ; years 1310–1410 valued. The Russian literature calls the coin a dirham or dang.

| Years | g fine | Derivation |
|---|---|---|
| 1310–12 (Sarai) | 1.29 | 1.36 × 0.95 (2 coins) |
| 1313–41 (Özbek) | 1.42 | 1.49 × 0.95 (25 coins) |
| 1357–68 | 1.45 | 1.53 × 0.95 (about 9 coins) |
| 1400–10 (Shadibek, Pulad) | 0.89 | 1.05 × 0.85 (3 coins) |

- Weights: medians I took from the coins listed in Goncharov 2026, *PIFK* no. 2 pp. 269–282, DOI 10.18503/1992-0431-2026-2-92-269–282.
- Fineness: Fedan, Mukhametshin, Khramchenkova, Sitdikov 2020, DOI 10.24852/2587-6112.2020.5.214.226, pp. 216–217: dangs of 747–767 AH, "серебро в них превышает 95%"; Shadibek
  and Pulad "более 80%… не превышают 90%". Using 0.95 before 747 AH (1346) is an **assumption**.
- Left out: 13th-century coins (1–2 each, no assay); Khwarezm's heavier dirhams (2.24–2.38 g), another region; the 1420s (silver down to 13.5%, clipped coins).
- Pegolotti's 1.03 g at Tana (R-139) is lower than Özbek's 1.42; mention it in the note.
- Failed: Fedorov-Davydov; the NYU copy (503); maiask.ru (404).

## 8. Ilkhanid dinar — X-XIK

Entry: "Ilkhanid dinar"; issuers IR, IQ, AZ, AM, GE, TR, AF, TM; years 1297–1346. 6 dirhams: Bates, *Encyclopaedia Iranica*, "defined as six silver dirhams".

The conflict R-140 had to settle (a dirham of 2.15 or 4.3 g) comes out at **2.15 g**: the 4.3 g coin is the double dirham. Six-dirham coins weigh the same per dirham, an independent check.

| Years CE | AH | Double dirhams: n, median | Six-dirhams: n, median | g fine per dinar | Tier |
|---|---|---|---|---|---|
| 1297–1312 | 696–712 | 15, 4.28 g | 1, 12.74 g | 12.5 | D |
| 1313–18 | 713–718 | 42, 3.90 | 8, 11.59 | 11.4 | D |
| 1319–28 | 719–728 | 117, 3.52 | 11, 10.47 | 10.3 | D |
| 1329–33 | 729–733 | 59, 3.18 | 8, 9.61 | 9.3 | D |
| 1334–37 | 734–737 | 10, 2.80 | — | 8.2 | D |
| 1338 | 738 | 35, 2.46 | 3, 7.38 | 7.2 | D |
| 1339 | 739 | 8, 2.11 | 3, 6.29 | 6.2 | D |
| 1340–46 | 741–747 | 42, 1.40 | 19, 4.26 | 4.1 | D |

- Derived: 3 × median double dirham × 0.9757. The fineness is one witness, Pegolotti's for Tabriz, "once 11 e denari 17 d'ariento fine per libbra" (ed. Evans p. 27), applied to all years.
- All periods are D: the weights are medians taken here from one collection, and one witness's fineness is applied to all.
- Iranica's article on the dinar gives dirhams "each of 4.30 grams". That is the weight of the coin catalogued as a double dirham; the six-dirham coins show the dirham was half of it.
- Weights: the Khalili Collections' online catalogue, e.g. "12644. Ilkhanid silver six dirhams, Kirman 741 AH", 4.28 g. Group by group the coins are one collection's, not a hoard sample.
- 740 AH is left out: its ten doubles (1.75 g) mix two standards. Four outlying years after 747 AH (3.5–3.2 g) rest on few coins; not used.
- Failed: Smith 1969 is not open; Numista refused (403).

## 9. Sichuan jiaozi and qianyin — X-CNQ

Entry: "Sichuan paper money (jiaozi, qianyin)"; issuer CN; years 1024–1256; hub X-CNW (one cash). Source for all: Peng Xinwei (1994), already `peng-1994`.

| Year | Strings of notes per cash | A note of 1 string in copper | Source |
|---|---|---|---|
| 1147 (D) | 0.0025 (1/400) | 400 cash | p. 409 n. 35: ten vouchers, "market value of 8 strings, or if of copper coins, only 4 strings" |
| c.1210 (E) | 0.00588 (1/170) | 170 cash | p. 422: "a voucher was only worth 170 cash" where copper was used |

- Date of the second: Peng (p. 421) has the vouchers under 400 iron cash "by the beginning of jiading (1208)", then a buy-back, then "Only then did their value recover to 500 iron cash" and this figure (p. 422).
  He prints no year for it; "c.1210" is my placing (**inference**). The place is the north-west "outside the passes", where copper was used.
- Not used as values: 1024, when a note was payable in iron coin and Peng gives "1 copper coin to equal 10 iron ones" (p. 368): that is coin parity (100 cash), not a market price of notes.
  1091's 1,700 iron for 1,000 bronze (p. 373 n.) is Shaanxi's, another region.
- For the note text: c.1208 a voucher was "worth less than 400 iron cash" (pp. 412, 421–422); 1105, old notes changed 4 to 1 (Horesh 2012 p. 72); 1254, one new note for 100 old.
- No link to X-CNH: a separate region's paper.

## 10. Serbian medieval dinar — X-RSM

Entry: "Serbian dinar (medieval)"; issuer RS; years 1276–1459; 12 to a perper (unit of account).

| Years | g fine | Derivation |
|---|---|---|
| 1276–82 | 2.01 | 2.18 g × 0.922 |
| 1331–40 | 1.60 | 1.82 g × 0.881 |
| 1341–45 | 1.13 | 1.495 g × 0.757 |

- Source: V. R. Radić, *Novac srpske despotovine* (doctoral thesis, Belgrade 2016, o:15800), pp. 55–60 and 67, citing Ivanišević 2001. P. 60: "процентом сребра од 92,94% до 91,4%, тако и средњом
  тежином од чак 2,18 г". P. 56: Dušan's dinars "од 1,89 до 1,75 грама и финоће, од 88,1%", then coins of "мањих тежина од 1,59"[–1.40 g].
- The year breaks 1340/41 are approximate.
- 1346: the coronation dinar is 93.4% fine and the emperor's 90.1% (p. 86), but the weight I have (about 1.47 g) is not pinned to the same type. Not used.
- After 1355 only gross weights are printed: Lazar 1–0.50 g, Stefan as prince 0.53–0.38 (p. 89), after his reform of 1402–07 1.22–0.82 (pp. 84, 90), after c.1435 1.10–0.77 (p. 88).
  One assay, Srebrenica 1431, 0.666 (pp. 37, 87), gives about 0.55 g, E. Wanted: Ivanišević 2001's assay tables.

## 11. Afghan rupee

Before: X-AFR 1891–1922, one anchor (1920.5, D, 8.18 g). Now: `years` from 1747 (Durrani coins); add rates against the pound.

| Year | Kabul rupees per £ | Source |
|---|---|---|
| 1836 | 14.4 (2,300,000/160,000) | Vigne, *Visit to Ghuzni, Kabul* (1840) p. 373: Kabul rupees "averaging about two-thirds of the value of those of Hindustan … equivalent to about 160,000l. sterling" |
| 1857 | 13.3 (6/0.45) | Bellew, *Journal of a Political Mission* p. 354: "nominally six Kabul rupees, or about nine shillings a month" |
| c.1898 | 20 (240/12) | *Life of Abdur Rahman* (1900) I p. 203 n.: "The value of the English rupee is sixteen pence, that of the Kabul rupee twelve pence" |

- Khalili weights, gross, as a check: Durrani rupees 11.2–11.5 g in the decades from AH 1170 to 1220 (63 coins); 10.6 g from AH 1230 (17); Kabul 9.15–9.52 g from AH 1250, c.1834–43 (9 coins).
  The earlier ones could carry a D value from 1757 once a fineness is found; I found none, so none is used.
- Left out: Abdur Rahman's 4,000 Kabuli = 5,000 Indian (looks inverted). Masson and Burnes: no rate found.

## 12. Bengal tanka after 1410 — X-BDT

Already in the catalogue, D after 1410. Specimens weigh 10.3–10.6 g (British Museum 1990,0639.175, Barbak Shah, AH 864, 10.64 g; Khalili 10.31, 10.41). No fineness study could be opened (Deyell, Karim). No change made.

---

# R-024

Every currency in its question (X-SVP, X-LRK, X-PLB, X-KPA) was already in the catalogue. What remained was rates. Still open: the won before 1958 and the kip of 1975.

## X-KPA: added for 1958; 1947–57 OPEN

- Rate added to `RATES` in `scripts/data/sources/german-yearbooks.ts`: id `X-KPA`, years [1958, 1958], perUsd 120.1, source `stjb-ddr-1957`, tier C.
- *Statistisches Jahrbuch der DDR 1957* p. 531 (page image checked): Korea, from 1 December 1957, 100 won = 1.85 DM = 3.33 roubles.
  Derived: 100/3.33 × 4 = 120.1 (through the mark: 2.22/1.85 × 100 = 120.0).
- It agrees with the app's KPW after the 100:1 reform (1.2012). An official rate between socialist states, not a market one.
- Conflict: Nautilus gives 1 won = 1 rouble for 1958; I prefer the yearbook. The previous edition (p. 535) does not list Korea.

## X-LRK: added for 1958, 1972–74, 1976; 1975 OPEN

| Year | Kip per USD | Tier | Basis |
|---|---|---|---|
| 1958 | 45.2 | C | (282 × 35 + 83 × 80)/365: 35 to 80 on 10 October 1958 |
| 1972 | 505.3 | C | (100 × 240 + 266 × 605)/366 |
| 1973, 1974 | 605 | C | quarter-ends (September 1974 unreadable in the scan) |
| 1976 | 1,200 | C | 31 March and 30 June only |

- US Treasury, *Treasury Reporting Rates of Exchange* (govinfo.gov, US government work): 1972 `GOVPUB-T63_100-91e6e57bad31be7e3c7dc30093171245` PDF p. 5: "Effective April 10, 1972 the rate of exchange for
  Laotian kip was changed to 600 kip to $1.00"; 1973 `…6a1d113a62e53bce43d1560360bf437f`; 1974 `…953ef7e79a66697c1c6e99309a5d200c`; 1976 `…309333a95082aed28833c4e3f3f8c5b3` PDF pp. 15, 29.
- New check: the Treasury's 1957–69 table (`…037ecb92058805a0e9d132ac54191604` PDF p. 12, 30 June each year) prints 35 for 1957–58, 80 for 1959–61, 81 for 1962, 79.50 for 1963, 240 for 1964–69. It confirms the change fell
  between June 1958 and June 1959. The day, 10 October, is from Wikipedia "Lao kip"; ECAFE (in the app) says October 1958.
- 1975: a search summary mentions official rates of 750 and 1,200 from March 1975. I could not read the page, and the Treasury's 1975 volume was not found. Leave empty.

## X-VNO and X-VNH: North Vietnam's đồng

- X-VNO, 1951–59, and X-VNH, 1959–78, apart from the South's money and from Saigon's prices (`economy: null`).
- Reforms, Bundesbank metadata p. 264: "1 March 1959: Introduction of the new dong; conversion rate: 1,000 dong (old) = 1 dong (new)" (Wikipedia has 28 February);
  "3 May 1978: Introduction of the unified dong (VND); conversion rate: 1 North Vietnamesedong / 0.80 South Vietnamese dong = 1 dong (new)".
- Rates, from page images of the *Statistisches Jahrbuch der DDR*: 1957 p. 531, from 1 September 1957, 1,000 đồng = 0.75 DM = 1.36 roubles, so 2,941 to the dollar at 4 roubles (derived);
  1962 p. 60* and 1970 p. 86*, 100 đồng = 75.56 = 30.60 roubles, so 2.94 at 1.11 dollars to the rouble (derived). Official rates between socialist states, C.
- The đồng of 1946–51 is not added: no rate was looked for.
