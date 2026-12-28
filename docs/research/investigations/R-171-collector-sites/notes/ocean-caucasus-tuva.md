# R-171: Isles of France and Bourbon, Azerbaijan, Armenia, Tuva

Research of 2026-12-25. Nothing here has been integrated. "Image" means the page image was read; "text" means only the text layer or a web text was read.
`D/` stands for `.cache/research/R-171/ocean-caucasus-tuva/` (not committed). Figures marked **derived** are arithmetic done here.
The rows, with quotes, are also in `data/ocean-caucasus-tuva-*.csv`.

---

## 1. The livre of the Isles of France and Bourbon

### Verdict

**Ready to add, as one currency for both islands.** It needs one break, in 1766–67.

- Before it, the piastre passed at 3 livres 12 sols of the Company of the Indies' money. After it, at 5 livres 6 sols of the king's money.
- The king's treasury exchanged the old notes at that ratio: 3 l. 12 s. of Company money for 5 l. 6 s. of royal money. So 1 Company livre = 1.4722 royal livres (**derived**, 5.3 / 3.6).
- The unit then lost value through its own paper: 6 livres to the piastre in 1771, 7½ in 1777, 10 by 1781. It stayed at 10 in coin until the end.
- The paper of 1792–1803 is the same livre, depreciated. It is not a second unit.

**What the leads got wrong or right.** Ten livres to the piastre holds from 1781, not only from 1803. The 11 livres is Bourbon's rate in 1824 (Chalmers p. 363), not a rate of 1803–10.

### What bridges 1810–39

- **Mauritius:** the "colonial dollar" of 10 livres. The app's `X-MUD` is that dollar and starts in 1820. It could start on 1810-12-06, when a British notice set the dollar at 2 sicca rupees (Chalmers pp. 360–361). Merchants still kept accounts in livres in 1821 (Kelly p. 110).
- **Réunion:** the same livre, to the local ordinance of 1839-07-16 that brought in accounts in francs. The Spanish dollar was then rated at 5.40 francs (Liganda), so about 1.85 livres to the franc at 10 livres (**derived**), or about 2.04 at 11 livres (**derived**). Kelly gives 2 livres to the franc.

### Entry as proposed

| | |
| - | - |
| Code | `X-MUL` (unused in the catalogue on 2026-12-25) |
| Name | Livre of the Isles of France and Bourbon |
| Aliases | livre coloniale, colonial livre, Isle de France livre, Mascarene livre, Bourbon livre |
| Issuer | MU, also RE |
| Years | 1723–1839 (Mauritius to 1810 or 1820, Réunion to 1839) |
| Sub-units | 20 sols (sous); 12 deniers to the sol |
| Economy | its own; no price series. Ox prices for 1760–67 only |
| Symbol | "liv.", after the number: "Billets-monnaie suivant l'édit du 10 juin 1788 6.000.000 liv.", the civil commissioner of Isle de France writing from the island in 1793, printed by Laporte, p. 138 n. (image, `D/z138.png`). Written there but printed later in France, so the abbreviation may be the editor's. Round 2 |

### Values: livres per Spanish dollar (piastre)

| Year | Value | Tier | Source | Read |
| - | - | - | - | - |
| 1723 | 3 | C | Liganda, Réunion page; Zay p. 257 fits (**derived**: 16 half-reals at 3 s. 9 d.) | text |
| 1729–59 | 3.6 | B | Laporte p. 114; d'Unienville I p. 357 | image |
| 1760 | 7.5 paper | B | Laporte p. 117 n. 1 | image |
| 1761 | 12.5 paper | B | same | image |
| 1762 | 15 paper | B | same | image |
| 1763 | 20 paper | B | same | image |
| 1764 | 22.95 paper | B | same | image |
| 1765 | 15 paper | B | same | image |
| 1766 | 15 paper | B | same | image |
| 1767 | 5.3 royal money (10 in old paper) | B | d'Unienville I p. 357; Laporte p. 117 | image |
| 1772 (from 1771-11-05) | 6 | B | d'Unienville I p. 357 | image |
| 1777 | 7.5 | C | Chalmers p. 361 note † | image |
| 1781–91 | 10 | B | d'Unienville I pp. 357–358; Laporte p. 134 n. | pp. 134 and 357 image, p. 358 text |
| 1793 (24 Sept.) | 25.5 paper | B | Laporte pp. 137–138 n. 3 | image |
| 1794 | 30.3 paper (**derived**, loss of 67 %) | C | Laporte p. 137 | image |
| 1795 (Sept.) | 83.3 paper (**derived**, loss of 88 %) | C | same | image |
| 1796 | 1,000 paper (**derived**, loss of 99 %) | D | Laporte p. 138 | image |
| 1800 | 10,000 paper | C | Prentout pp. 209–210 | image (210) |
| 1804–10 | 10 coin | B | Prentout p. 210; Chalmers p. 361 | image |
| 1821 | 10 | B | Kelly I p. 110 | image |

The table of 1760–67 was drawn up by officials, under letters patent of 1768-09-21, to scale down old debts. So it is a contemporary market table, seen through Laporte.
The derived rates of 1794–96 take par as 10 livres. Laporte does not say so. The figure for December 1793, a loss of 63 %, gives 27.0, close to the 25.5 of September.
For 1797–1803 the paper was near worthless; coffee and warehouse receipts served as money on Bourbon (Laporte p. 139). The app should leave a gap or use coin at 10, not draw a line to 10,000.

The Decaen piastre of 1810 was a coin of 10 livres with 344.3 grains of fine silver (Chalmers p. 361, image).

### Links

| Link | Date | Ratio | Tier | Quote |
| - | - | - | - | - |
| Company livre → royal livre | 1766–68 | 3.6 to 5.3 | B | "pour 3 livres 12 sols, monnaie de Compagnie, il leur est délivré 5 livres 6 sols monnaie de carte" (Laporte p. 122 n., image) |
| `X-MUL` → `X-MUD` | 1810 or 1820 | 10 | B | "'livres coloniales,' reckoned 10 to the dollar" (Chalmers p. 361, image) |
| `X-MUL` → `X-REF` | 1839-07-16 | about 2 | C | "2 of which equal 1 French Franc" (Kelly p. 110, image); no text of the 1839 ordinance seen |

### Prices

An ox cost 100 livres in 1760, 150 in 1761 and 1762, 250 in 1763, 300 in 1764, 200 in 1765, 150 in 1766 and 1767 (Laporte p. 117 n. 1, image).

### Sources and disagreements

- Laporte 1908, <https://archive.org/details/leproblememoneta00lapo>: `D/laporte.pdf`, crops `D/z117.png`, `D/z137.png`, `D/z138.png`, `D/z122.png`, `D/z114.png`.
- d'Unienville 1838, <https://archive.org/details/bub_gb_IJE9AAAAMAAJ>: `D/un364.jpg` (p. 357), `D/bub_gb_IJE9AAAAMAAJ.txt`.
- Prentout 1901, <https://archive.org/details/liledefrancesous00pren>: `D/pr270.png` (p. 210), `D/pr271.png` (p. 211).
- Chalmers 1893: `D/ch-372.png`, `D/ch-373.png`, `D/ch-375.png`. Kelly 1821: `D/ke-156.png`. All out of copyright.
- **The text layer of Laporte is wrong in places.** It gives 13 livres for 1765 and 10 for 1766. The page has 15 and 15.
- **How the paper ended.** Chalmers, quoting a French text: withdrawn in 1803 at 2,000 francs for a piastre. Prentout p. 211: at 10,000, by an order of 1806-10-04. Prentout works from the archives and is preferred.
- Laporte dates the 3 l. 12 s. to 1729; Liganda dates it to 1739-02-08.
- Unread: *Notices statistiques sur les colonies françaises*, vol. 2 (1838), p. 125, for Bourbon's coin rates; Roussellet's articles in *Le Mouvement* (1892), cited by Chalmers.

---

## 2. The Azerbaijani rouble

### Verdict

**Ready to add (Round 2: much stronger).** The Baku exchange's own bulletins give January and February 1920 and July to December 1922, at tier B. 1919 and 1921 stay at C and D. 1918 has only the official rate to the Turkish lira.

### Entry as proposed

| | |
| - | - |
| Code | `X-AZR` (unused on 2026-12-25) |
| Name | Azerbaijani rouble (1918–1923) |
| Aliases | Azerbaijani manat, azbon, Baku bonds, Azerbaijan Democratic Republic, Azerbaijan SSR |
| Issuer | AZ |
| Years | 1918–1923 (Baku's notes from 1918; the republic's own from 1919) |
| Sub-units | 100 kopecks |
| Economy | its own; no prices found |
| Symbol | "р.", also "руб.": Азербайджан (Baku), no. 65, 1919-03-28, p. 1, its own price: "для иногороднихъ подписчиковъ съ доставкой почтой на 3 м. — 55 р." and "1 руб" a copy (image, `D2/z65e.png`). Round 2 |

### Values

| Date | Value | Tier | Source | Read |
| - | - | - | - | - |
| 1918-10-09 | 20 to the Turkish paper lira, official; one rate for all roubles | C | decree in the Presidential Library's collection, PDF p. 127 | text |
| 1919-03-28 (Round 2) | 1.124 per first Transcaucasian rouble (**derived**: 1000 / 890); 1,000 also bought 740 Kerensky or 500 Tsarist roubles | C | Азербайджан no. 65, p. 2 | image |
| 1919-04-12 (Round 2) | 40 to 80 per £, what the city council expected to pay on its loan | D | Азербайджан no. 76, p. 3 | image |
| 1919 (Aug.) | about 421 per £ (**derived**: 400 Transcaucasian / 0.95) | D | Supplement to *Commerce Reports* 16b, 1920-11-10, p. 4; the 400 is already in the app | image |
| 1919 (Dec.) | over 210 per $ (**derived**: over 200 / 0.95) | D | same, pp. 2 and 4 | p. 4 image, p. 2 text |
| 1920-01-17 (Round 2) | 905 and 910 per £, done, bank cheques | B | Baku exchange bulletin, Азербайджан no. 14, p. 4 | image |
| 1920-01-18 (Round 2) | 930 per £, done | B | same | image |
| 1920-01-19 (Round 2) | 957 per £, done, firms' cheques | B | same | image |
| 1920-01-20 (Round 2) | 985 to 995 per £, done | B | same | image |
| 1920-02-02 (Round 2) | 1,025 per £, done | B | Азербайджан no. 19, p. 4 | image |
| 1920-02-05 (Round 2) | 1,020 per £, done; 1,010 asked on the 6th | B | Азербайджан no. 24, p. 4 | image |
| 1920-02-09 (Round 2) | 950 per £, asked | B | Азербайджан no. 25, p. 3 | image |
| 1920 (May–Dec.) (Round 2) | about 6,240 per $ (**derived**, below) | E | Наше денежное обращение; Yurovsky | web copies |
| 1920-05-31 | 1 per Soviet rouble, official; "in practice, clean float?" | D | Schuler 2004, Azerbaijan table, "Exchange rate arrangements" (already in the repository as `schuler-asia-2005`; a preliminary version) | text |
| 1921-05-03 | 160,000 per £, 40,000 per $, at Tiflis for "all Caucasus paper money" | D | FO 416/69, p. 69 | image |
| 1921-11-26 | about 769,000 per £ (**derived**: 1,000,000 / 1.3), at Enzeli | C | FO 416/70, p. 51 | image |
| 1922 (Apr.) | 2,000,000 per $ (**derived**: 1,000,000 / 0.50) | C | Speer & Carter, p. 361 | text |
| 1922-07-04 (Round 2) | 4,700,000 per $; 23,000,000 per £ | B | official bulletin of the Baku exchange, Заря Востока no. 20, p. 3 | image |
| 1922-07-25 (Round 2) | 5,250,000 per $; 20,800,000 per £ | B | same, no. 38, p. 4 | image |
| 1922-09-16 (Round 2) | 7,100,000 per $; 33,200,000 per £; 33,500,000 for 10 gold roubles | B | same, no. 79, p. 4 | image |
| 1922-09-30 (Round 2) | 10,000,000 per $; 48,600,000 per £ | B | same, no. 93, p. 4 | image |
| 1922-12-23 (Round 2) | 45.7 million per $ (**derived**: 235,000,000 for 10 gold roubles / 5.1457) | C | same, no. 163, p. 3 | image |
| 1923-01-10 | 100 per second Transcaucasian rouble | A | Yurovsky p. 58 | image |

On 1921-11-26 a million Soviet roubles bought 80 krans and a million Azerbaijani ones 65 (FO 416/70, p. 51). So the market did not hold them at par: 1.23 Azerbaijani to the Soviet rouble (**derived**, 80 / 65).
Schuler dates the republic's own currency from 1919-09-30 and Baku's city notes from January 1918.

**Which figure for 1920.** The eight dated quotations of 17 January to 9 February average about 974 to the pound (**derived**; the 17th counted as 907.5 and the 20th as 990.5). They cover the start of the year only. The money fell far lower later in the year, as the next figure and the rates of 1921 show. The average for May to December is **derived** from the notes issued: 8.4 billion roubles were worth 1,205,905 "goods roubles" (roubles of pre-war Tiflis retail prices), and a gold rouble bought 0.461 of those at Tiflis in 1920. That makes 6,966 × 0.461 = 3,211 to the gold rouble, or about 6,240 to the dollar at 1.9434 gold roubles. It is an order of magnitude only. The page numbers behind it were not seen.

The bulletins do not name the unit. It is taken to be the Azerbaijani rouble, because the same column of 1920-01-22 prices Kerensky, Tsarist, Transcaucasian and Georgian notes against it ("Закавказскія 5 проц. Грузинскія 2 проц.").

The 5 per cent discount is undated in the American report. Round 2: the Baku column of 1920-01-22 has the same 5 per cent, so it fits January 1920. In March 1919 it was 11 per cent. Guttag's guide (1921), p. 58, has the same figure: 105.25 Azerbaijani = 100 Transcaucasian (text).

### Links

- First Transcaucasian rouble (`X-XTR`) → `X-AZR`: Baku's bonds were freely exchanged for Transcaucasian ones from 1919-03-03 (decree, PDF p. 128, text). That implies par. It does not state a ratio. Round 2: the market did not follow. On 1919-03-28 it gave 890 Transcaucasian for 1,000.
- `X-AZR` → second Transcaucasian rouble: 1923-01-10, 100 to 1, tier A. "In Azerbaijan the rate was fixed at 100 Azerbaijan roubles for one Transcaucasian rouble." This confirms the ratio the repository has from Javakhishvili.

### Disagreements and leads

- **Seen only in search extracts, not on a page, so not in the values:** £1 = 310–315 bons in 1919, 525 in October and 720 in early November 1919. The pages (anl.az, azerbaijans.com) refused the request; a Baku State University PDF is gone.
- A museum text gives 40 manats of Baku bonds to the lira in September 1918. The decree of 9 October says 20.

---

## 3. The Armenian rouble

### Verdict

**Ready to add (Round 2: the gap of 1922 is filled and the change of unit is settled).**

- The first money was the "cheques" of the Erivan branch of the State Bank, from August 1919.
- The notes printed in London passed at 100 times their face value: 1 = 100 cheque roubles.
- Soviet Armenian notes came in from August 1921.
- A decree of 1921-12-31 exchanged cheques at **15 for 1 Soviet Armenian rouble**, from 1 to 20 January 1922. London notes and Transcaucasian bonds were annulled. Only about 9 of the 42 billion cheque roubles were exchanged. (Round 2. This replaces the earlier statement that no source gives the ratio.)

So the rates of 1919–21 are in cheque roubles, and those of 1922–23 in Soviet Armenian roubles.
**Recommended:** two entries joined by a link of 15 to 1, as the app does for the two Transcaucasian roubles. If one entry is preferred, the note must state the 15 to 1.

### Entry as proposed

| | |
| - | - |
| Code | `X-AMR` for the cheque rouble, 1919 – 1922-01, and `X-AMS` for the Soviet Armenian rouble, 1921-08 – 1923 (both unused on 2026-12-28; `X-AMT` is taken) |
| Name | Armenian rouble (1919–1923) |
| Aliases | Armenian ruble, Erivan cheque rouble, Yerevan cheques, armsovznak |
| Issuer | AM |
| Years | 1919–1923 |
| Sub-units | 100 kopecks |
| Economy | its own; bread prices for 1920 only |
| Symbol | "ռուբլի", in full: the 500,000-rouble note of the Armenian SSR, 1922, "ՀԻՆԳ ՀԱՐՅՈՒՐ ՀԱԶԱՐ ՌՈՒԲԼԻ" (image from fox-notes.ru, `D2/arm3.jpg`, `D2/armZ.png`). No short form met in Armenian printing. Round 2 |

### Values

| Date | Value | Tier | Source | Read |
| - | - | - | - | - |
| 1919 (summer) | about 175 per $ (**derived**: 900 cheque roubles for 10 gold roubles) | D | Central Bank of Armenia, history page | text |
| 1920 (Mar.) | 560 per $ | C | Hovannisian vol. 3, p. 10 | image |
| 1920 (May) | 1,000 per $ | C | same | image |
| 1920 (about mid-year) | about 2,000 per $ | D | Supplement to *Commerce Reports* 16b, p. 8 | image |
| 1920 (Nov.) | 100,000 per £ | D | Tchilinghirian & Ashford, part 1, p. 14 | image |
| 1921-04-08 | 178,571 per $ (**derived**: 125,000 / 0.70) | D | *Near East Relief*, 1921-06-11, p. 2 | image |
| 1921 (about Dec.) | 3,000,000 per $ | D | *Near East Relief*, 1922-01-28, p. 4 | image |
| 1922-01-01 to 20 (Round 2) | 15 cheque roubles per Soviet Armenian rouble, official | B | decree of 1921-12-31, in Наше денежное обращение (1926), within pp. 257–279 | web copy; page not seen |
| 1922 (Mar.) | over 333,000 per $ (**derived**: 2,000,000 / 6) | E | *Near East Relief*, April 1922, p. 2 | text |
| 1922-07-08 (Round 2) | 13.8 to 14.0 million per $ | B | Erivan exchange, Заря Востока no. 23, p. 4 | image |
| 1922-09-19 (Round 2) | 11.0 million per $, free rate | B | same, no. 79, p. 4 | image |
| 1922-10-20 (Round 2) | about 16.0 million per $ (**derived**: 82.5 million for 10 gold roubles / 5.1457) | C | same, no. 106, p. 5 | image |
| 1922-12-27 (Round 2) | about 36.9 million per $ on the market (**derived**: 190 million / 5.1457); 25.3 million at the official 130 million | C | same, no. 163, p. 3 | image |
| 1923-01-10 | 150 per second Transcaucasian rouble | A | Yurovsky p. 58 | image |

The value fell within 1920 from 560 to the dollar to roughly 28,000. A single figure for the year should carry that range and sit at tier E, or be the May figure with a note.
The March 1922 figure is lower than December's because the unit had changed. At 15 to 1, December's 3,000,000 is 200,000 Soviet Armenian roubles (**derived**).
By the end of December 1922 Armenian notes passed at par with Soviet and Azerbaijani ones and at 40 to the Georgian rouble (Заря Востока no. 163, p. 2, image).

### Links

- First Transcaucasian rouble (`X-XTR`) → `X-AMR`: August 1919. The cheques stood 15 per cent below Transcaucasian money on the day of issue ("Водяной знак" 2005, no. 3, text).
- `X-AMR` → `X-AMS`: January 1922, 15 to 1, tier B (Round 2). The source adds that the rate "had no real basis" and that few cheques were exchanged.
- `X-AMS` → second Transcaucasian rouble: 1923-01-10, 150 to 1, tier A. Tchilinghirian & Ashford give 100. Yurovsky is preferred, and Javakhishvili agrees with 150.

### Prices

Round 2: no price index for Armenia or Azerbaijan was found. The yearly figures in Наше денежное обращение use the retail index of Tiflis.

A pound of bread rose from about 10 roubles at the start of 1920 to 100 five months later (Hovannisian vol. 3, p. 10).

### Disagreements and leads

- The Central Bank of Armenia puts 10 gold roubles at 200,000 roubles in summer 1920. That is about 38,900 per dollar (**derived**), far above the 1,000 of May. It fits late 1920 better.
- Seen only in search extracts: 580 per $ and 2,000 per £ (Hovannisian vol. 2); 28,000 per $ in November 1920 (Kazemzadeh; Walker). Both are lending-only books. A figure of 28,000 agrees with 100,000 to the pound.

---

## 4. The Tuvan akşa

### Verdict

**Ready to add.** Par with the Soviet rouble at issue, 3.5 roubles at the end. The lead's 1933/34 is the reform decree and the coins' date, not the start of circulation.

### Entry as proposed

| | |
| - | - |
| Code | `X-XTU` (unused on 2026-12-25; the state no longer exists) |
| Name | Tuvan akşa |
| Aliases | aksha, акша, Tuvan rouble, Tuvan People's Republic, Tannu Tuva |
| Issuer | RU |
| Years | 1936–1944 (exchange January to May 1945) |
| Sub-units | 100 kopecks (kopejek) |
| Economy | its own; no prices found |
| Symbol | "AKŞA", in full: the 10-akşa note of 1940, "TЬBA ARAT RESPUBLIK … ON AKŞA", photographed by the National Museum of Tuva, in Kharunova & Kharunov 2019, p. 216 (image, `D2/tuva9.png`). Round 2 |

### Values: Soviet roubles (`X-SUB`) per akşa

| Date | Value | Tier | Source | Read |
| - | - | - | - | - |
| 1936-01-01 | 1 | B | Mikhailov, *Советский коллекционер* 11, pp. 131–134; Kharunova & Kharunov 2019, p. 215 | web text; text |
| to 1944, undated | about 1.33 | D | hisdoc.ru; sachev.ru has "1, 3" | web text |
| 1944-11-18 (in force 1945-01-01) | 3.5 | B | Kharunova & Kharunov, p. 218; decree no. 1597 as quoted by TIGPI | text |

The 1.33 has no date and no primary source. Hold par to 1943 and note 1.33, or use it at tier D. `X-SUB` has yearly rates in the app only for 1924–29, and pegs from 1936. The akşa's dollar value depends on them.

Sachev also mentions a Soviet reference rate of 30 kopecks to the akşa. Nothing else supports that.

### Links

- Soviet rouble (`X-SUB`) → `X-XTU`: 1936-01-01, 1 to 1. Stamped Soviet notes had served from the winter of 1933–34. Dates differ: mid-1935 (Kharunova & Kharunov) or 1936-01-01 (hisdoc, sachev, old.kntuva.ru). **Settled 2026-12-28 for 1936-01-01:** N. Mikhailov, citing the Tuvan state archive (fond 102), dates the reform to that day and gives the exchange as one stamped rouble to one akşa. Read as a [web transcription](https://bonistika.net/library/article/show/609/ru), not a page image. He also has the notes of 1940 issued from 1 March 1941, and the exchange for roubles running from 1 January to 1 May 1945, without its rate.
- `X-XTU` → `X-SUB`: 1945-01-01, 1 akşa = 3.5 roubles (0.2857 old units per new, **derived**). The decree is of 1944-11-18.

**Before the akşa.** The budget was kept in lan to September 1925 (1 lan = 1 rouble 43 kopecks in Soviet silver), in Mongolian tugriks to September 1927 (1 tugrik = 1 Soviet rouble), then in Soviet roubles to 1936 (p. 210). The overprinted Russian notes of 1924 were not accepted by the population (p. 212). They need no entry.

Source files: `D/nit-876.pdf`, `D/tigpi.html`, `D/hisdoc-16154.html`, `D/sachev.html`.

---

## Files for the Caucasus

`D/cr-4.png`, `D/cr-8.png` (*Commerce Reports*); `D/fo69-43.png`, `D/fo70-36.png` (FO 416); `D/yu56.png` (Yurovsky p. 58); `D/hov3.pdf` (PDF p. 29); `D/ta1-7.png`; `D/ner003.pdf` (PDF p. 70); `D/ner4-16.png`; `D/ner004.pdf` (PDF p. 50); `D/reportonindiaper00pres.txt`; `D/atr_pullar.pdf`; `D/cba-acharmeniannotescoins.html`; `D/vodznak.html`; `D/guttagsforeigncu00gutt.txt`.

Round 2 (`D2/` = `.cache/research/R-171/ocean-caucasus-tuva/r2/`): `D2/m5.png` (Baku, 17–20 January 1920); `D2/m6.png` (Baku, 2–6 February 1920); `D2/z25.png` (9 February 1920); `D2/z65d.png`, `D2/z65e.png` (28 March 1919); `D2/z76.png` (12 April 1919); whole issues in `D2/az/` by handle (514757 is no. 14, 514760 no. 19, 514762 no. 24, 514764 no. 25, 514335 no. 65, 514353 no. 76); `D2/zv/N*.pdf` and crops `D2/c20.png`, `c38.png`, `c79.png`, `c93.png` (Baku 1922), `c23.png`, `c79e.png`, `zv106.png`, `c163b.png` (Erivan 1922; the last also Baku); `D2/wb-Yrovski-mestn.txt`, `D2/wb-Yrovski-raspad.txt`.

## Terms

The books of 1821–1908, Guttag (1921), Speer & Carter (1922) and the US report (1920) are out of copyright in the United States. FO 416 is Crown copyright material, published on the Internet Archive. Hovannisian vol. 3 (University of California Press, 1996) is in copyright; the copy read is on the site of the National Library of Georgia. Tchilinghirian & Ashford (1953) and Kharunova & Kharunov (2019) are probably in copyright too. Cite figures and short quotes only.

## Searches without result, and pages not reached

- Refused (403): anl.az, azerbaijans.com, encyclopedia.am, cyberleninka. Gone (404): the Baku State University PDF. Not reached: museum.tuva.ru, tyva.roskazna.gov.ru. Not tried again.
- *Труды 1-го Закавказского экономического совещания*, part 2 (1923): no table of Azerbaijani or Armenian rates in the text layer.
- *Statesman's Year-Book* 1921, Armenia and Azerbaijan (pp. 1244–1246), text layer: no rate for either rouble. It has only the Georgian rate the app uses. No open copy of the 1920, 1922 or 1923 volumes turned up in the archive.org title search.
- The full-text search of archive.org often failed, so its silence proves little.

Round 2:

- The Baku newspaper Азербайджан is at <https://dspace.nplg.gov.ge/handle/1234/618680> as page images, with 60 issues of January to May 1919 and January to February 1920. Read in part only: nos. 1, 16, 19, 24, 25 and 26 on some pages, and nos. 14, 36, 65 and 76. **The rest may hold more rates for 1919.**
- Заря Востока for 1922 has more issues than the sixteen looked at. Text search missed some quotations, so gaps there are not proof.
- Наше денежное обращение (1926) has an open page viewer at <http://elib.shpl.ru/ru/nodes/80087>. It would give the printed page of the 15 to 1.
- **For the browser:** `https://ru.oxu.az/society/243897` (403; Azerbaijani money of 1918 and a change of the lira from 30 to 40 roubles); `https://golosarmenii.am/article/196604` (410; Armenian money); `https://arar.sci.am/Content/174781/download` (bot check; probably a paper on Armenian money of 1918–24); `https://azerbaijans.com/content_846_en.html` (403; £1 = 310–315 bonds in 1919).
- Закавказский финансово-статистический сборник 1918–1923, part 1 (Tiflis 1924) should have monthly rates and prices for Baku and Erivan. Its host (resolver.gpntb.ru) did not answer.
- Gallica's search refused the request (403). No almanac, edict or newspaper printed on the Isles of France and Bourbon was found online. Searches for Delaleu's Code and the Affiches gave catalogue records only.
- The newspaper Шын was not found online. Wikimedia Commons refused repeated searches (429).
