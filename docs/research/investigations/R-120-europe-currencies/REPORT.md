# R-120: report

Eight currencies can be valued from sources that have been read. Seven are proposed in full, in this order; the Papal lira goes with the Roman scudo.

| Rank | Currency                                          | Proposed code    | Years     | Valued by                              | Tier    | What it adds                                                         |
| ---- | ------------------------------------------------- | ---------------- | --------- | -------------------------------------- | ------- | -------------------------------------------------------------------- |
| 1    | Danzig gulden                                     | `X-PLD`          | 1923–1939 | yearly exchange rates                  | B, C    | Rates, its own cost of living, a law for its symbol                  |
| 2    | Roman scudo, then Papal lira                      | `X-ITR`, `X-ITH` | 1753–1870 | silver                                 | C       | The Papal States, absent now                                         |
| 3    | Sardinian lira                                    | `X-ITS`          | 1816–1861 | silver, at par with the franc          | C       | The Italian lira's direct ancestor                                   |
| 4    | Maltese scudo                                     | `X-MTS`          | 1755–1825 | silver, then sterling                  | C, D    | Malta before sterling                                                |
| 5    | Lombardo-Venetian lira                            | `X-ITV`          | 1823–1858 | silver                                 | C       | Milan and Venice under Austria, between currencies the app has       |
| 6    | Montenegrin perper                                | `X-MEP`          | 1906–1918 | par with the Austrian krone, to 1914   | C       | Montenegro's first currency; no value for the war years              |
| 7    | Sicilian onza                                     | `X-ITO`          | 1785–1820 | silver                                 | C       | Sicily, now only an alias of the Neapolitan ducat                    |

**Recommendation:** add the first five places (six currencies). The perper and the onza are sound but add less: one has nine valued years,
the other has no picture and one printed source for its weight.

**A limit common to the Italian and Maltese ones:** Italy's prices in the app start in 1861 and Malta has none for these years. They convert
to other money by their silver; they cannot show what the money bought at home.

## 1. Danzig gulden

- **Law of 20 October 1923** (_Gesetzblatt für die Freie Stadt Danzig_ 1923, no. 79, p. 1067; OCR text): "Als Rechnungseinheit wird im
  Gebiet der Freien Stadt Danzig der Gulden und der Pfennig anerkannt." The fraction of the pound is garbled in the OCR; the gazette of 24
  October (no. 81) has "Pfund Sterling (= 25 Gulden)".
- **Symbol: G.** Notice of 3 November 1923 (_Gesetzblatt_ 1923, no. 89, p. 1189; page image read): "Die amtliche Abkürzung für den Gulden ist
  G (ein großes lateinisches G ohne Punkt), für den Pfennig P (ein großes lateinisches P ohne Punkt)."
- **Devaluation.** Decree of 1 May 1935, in force on 2 May (_Gesetzblatt_ 1935, no. 35, p. 609; page image read): "Ihre Rechnungseinheit bildet der
  Gulden (G) mit einem Wertverhältnis zum Gold von 0,1687923 Gramm Feingold (1 Kilogramm Feingold = 5924,44 Gulden). Der Gulden ist
  eingeteilt in 100 Pfennige (P)." Liganda gives the old parity as 292.86 mg, so a cut of 42.4%.
- **Rates.** League of Nations, _Memorandum on Currency 1913–1925_, p. 116 (December 1923 and 1924 by month), and _Statistical Year-Book_ 1942/44,
  p. 210 (1929–39, as a percentage of the gold parity of 1929, 19.47 US cents); page images read. The app already uses that table for
  others (`lon-fx.ts`). 1925–28 rest on the fixed 25 to the pound; the League's 1928 figure, 100.2% (_Year-Book_ 1938/39, p. 229), gives
  5.126 to the dollar against 5.138 that way (derived).
- **Check:** the gulden was at par with the złoty from 2 May 1935. The derived 5.306 (1936), 5.288 (1937) and 5.307 (1938) are within 0.3% of the
  app's złoty (5.296, 5.285, 5.303), and 4.267 for 1935 is between the two regimes.
- **Prices.** Danzig's cost of living, food to sundries: _Year-Book_ 1934/35, p. 231 (1913–14 = 100; 1925–34) and 1938/39, p. 235 (1929 = 100;
  1928–38). They agree for 1928 (141/142 = 99.3 against 99.2). Danzig would need its own economy, as Siberia and Macau have.
- **End.** Liganda: reichsmark introduced 1 September 1939; notes exchanged at "1 Danzig Guilder = 0.70 German Reichsmark" from 30 September. Wikipedia
  adds that bank assets went at 0.47.
- **Pictures:** `DAN-63-Bank von Danzig-20 Gulden (1937) (cropped).jpg` and others in the series; `5guldenow gdansk.jpg`. All public domain on Commons.

## 2. Roman scudo and Papal lira

- Wikipedia (Roman scudo, rev. 1381729348): "was the currency of the Papal States until 1866. It was subdivided into 100 baiocchi".
- Kelly, _The Universal Cambist_ (1821), vol. 1, p. 292: "each Scudo is divided into 10 Paoli or Giuli, and each Paolo into 10 Bajocchi"; "The
  Scudo was reckoned at 5 Francs 35 Cents". P. 293: "it contains, therefore, 403 Grains of English standard silver, and is worth 4s. 4d. sterling".
- Silver (Liganda ITPP): 24.52982 g from 1753, 24.22572 g from 25 March 1818, 24.20820 g from 10 January 1835. Kelly's grains make 24.16 g.
- **Paper was worth less.** Kelly, p. 293: "All payments above 5 Scudi are made in Cedole or Schedules, a sort of bank notes, which cannot be refused
  in payment, and which are constantly at a discount." He gives no rate, so the proposed value is the silver scudo and the note must say so.
- **1753 is where the source's silver starts, not where the scudo does:** silver scudi go back to 1588 (it.wikipedia). The entry starts in 1753 for that reason.
- **Papal lira** (Wikipedia, rev. 1381729354): "was the currency of the Papal States between 1866 and 1870"; "a rate of 5.375 lire = 1 scudo". Liganda:
  4.5 g fine silver from 1 August 1866. Tie it to silver, not to the Italian lira: Italy's
  notes are said to have lost their convertibility in 1866 (unverified; check before linking the two).
- **Symbol:** it.wikipedia gives "sc."; no Roman writing of the time with it was found (two volumes of the _Raccolta delle leggi_ searched by OCR). Propose none.
- **Pictures:** `Scudo pontificio, 1846.jpg` (CC BY-SA 2.5), `100 Scudi pontifici, banconota.jpg` (CC BY-SA 3.0), `Papal States 20 Lire.png` (CC BY-SA 4.0).

## 3. Sardinian lira

- Wikipedia (rev. 1368310308): "was the currency of the Kingdom of Sardinia between August 6, 1816, and March 17, 1861"; "equal in value to the French
  franc (4.5 grams of silver)"; "replaced at par by the Italian lira in 1861". The article itself is marked as lacking inline references.
- Liganda ITSA: 290.32 mg fine gold and 4'500.00 mg fine silver from the mint ordinance of 6 August 1816.
- Kelly, p. 339: "pieces have been coined of the value of the French Franc, which are called Nuove Lire".
- **What came before** is a lead, not a proposal: the old Piedmontese lira, 5.31121 g (Liganda), agrees with Kelly, p. 340 ("It therefore contains 492 troy
  Grains of fine silver", the scudo of 6 lire: 5.31 g, derived). Liganda's 0.842 old lire to the new one fits the silver (4.5 / 5.31121 = 0.847).
- **Symbol: L.** The kingdom's own coins read "L. 1" (1828) and "L. 20" (1849), seen in the Commons photographs.
- **Picture:** `Carlo Felice 1 lira genova.jpg` (public domain).

## 4. Maltese scudo

- Kelly, p. 249: "Accounts are kept in this Island in Scudi of 12 Tari, each Taro being divided into 20 Grani."; p. 250: "The Ounce, or Piece of 30 Tari, is
  to weigh 1⅛ Ounce of Malta, or 458¼ English Grains, and the silver is to be 10 Carats (or 10/12) fine." That makes 9.90 g a scudo (derived); Liganda has 9.89378 g from about 1755.
- **From about 1800 the Order's coins were going out of use.** Kelly, p. 249: "The coins of the Order of Malta, which are now nearly out of circulation". Chalmers
  (1893), pp. 307–309, says the scudo became "merely a unit of account", with the Sicilian dollar at 2½ scudi. So the old silver stops in 1800.
- **Sterling.** Liganda MT: sterling became the unit of account on 25 December 1825, with "1 Sovereign = 12 Maltese Scudo" (proclamation of 6 March 1826). Kelly's values of
  about 1820 make 11¼ scudi to the pound by silver and 12½ by his London exchange of 48d a dollar (derived). Twelve, carried back to 1801, is within 7%: tier D.
- The Order of Malta still strikes scudi as collectors' pieces; out of scope.
- **Symbol:** none found (the _Dritto municipale_ of 1784 searched by OCR).
- **Picture:** `2 Scudi di Ramon Despuig.jpg` (1738; CC BY-SA 3.0). It is older than the proposed start: say so in the caption.

## 5. Lombardo-Venetian lira

- Liganda ITLV: royal coinage decree of 1 November 1823; 3'897.88 mg fine silver; "100 : 87 Italian Lire"; old money demonetised on 31 October 1858.
- Wikipedia (rev. 1363029370): "The lira was made of 4.33 grams of silver (with 9/10 of purity). Six lire were equal to the scudo which was equivalent to the
  Austrian Conventionsthaler". Tate, _The Modern Cambist_ (1861; OCR text): "100 Lire Austriache = 87 Lire Italiane".
- Three lire made one Austrian gulden of the convention standard (11.69 g of silver). The app's `X-AHG` is that coin only to 1796: for 1797–1857 it is Vienna's
  paper gulden, by the user's choice, and from 1858 the new florin (11.11 g), which was 2.85 lire (derived). After 1858 the florin there is the Austrian one, which the app has, so no separate entry.
- **Symbol:** Wikipedia's "£" has no source. Propose none.
- **Pictures:** `Scudo nuovo da 6 lire, 1824.jpg` (CC BY-SA 2.5), `Svanzica obverse.jpg` (CC BY-SA 4.0).

## 6. Montenegrin perper

- _Statesman's Year-Book_ 1913, p. 1054 (Wikisource): "The perper and para are nominally equal in value to the Austrian krone and heller."
- Wikipedia (rev. 1386760405): "was the currency of Montenegro between 1906 and 1918"; "divided into 100 para". Liganda ME: 304.88 mg fine gold from 1 January 1911, as the krone.
- **Stop the value in 1914.** Wikipedia says that by 1917 two paper perpera went to the krone; no yearly rate was found.
- End (Liganda ME): paper at 5 perpera to the dinar in 1919; coin at par on 7 June 1921. Two rates, so the link should be shown and not converted.
- A paper on the currency (Fabris, 2015) could not be read: cbcg.me refused the request, and it was not tried again.
- **Pictures:** `1 Perper (1912). Kingdom of Montenegro.jpg`, `20Perper(Montenegro).jpg` (both public domain). **Symbol:** none found.

## 7. Sicilian onza

- Kelly, p. 313: "Accounts are kept in Onzie, of 30 Tari, each Taro being subdivided into 20 Grani."; "hence the Sicilian Ounce contains 877¾ English Grains of fine
  silver" (the fraction is indistinct; 56.87 g, derived); "the Sicilian Tari, Carlini, &c. have but half the value of the same denominations in Naples".
- it.wikipedia's 12-tari coin of 1785 (27.265 g at 833‰) makes 56.78 g (derived). Three Neapolitan ducats to the onza; the old names ended on 31 December 1820 (it.wikipedia).
- **One source disagrees.** Liganda ITSZ gives the ducat of 1785 as 20.63902 g, so 61.9 g an onza. Kelly's weight and the coin's agree with each other, so they are preferred.
- No picture with a free licence and no symbol were found.

## Not proposed

| Lead                                 | Why                                                                                                                                                                                                                                                                         |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Saar franc, 1947–59                  | It was the French franc. Wikipedia: "never legally an independent currency". An alias on the French franc at most. The Saar mark of 1947 was at par with the reichsmark and lasted months; Liganda: "the Saar Mark was not a separate currency".                          |
| Fiume krone, 1919–24                 | Only Wikipedia gives figures (0.40 lira, and 0.21 on the black market, November 1919). The decree of 24 February 1924 was not found.                                                                                                                                         |
| Swiss cantons before 1850            | `CHF` is already valued from 1799 by the franc of 6⅔ g, the Bern standard. The Zürich gulden and others were not researched.                                                                                                                                               |
| Norway before 1816                   | The app's Danish rigsdaler courant and rigsbankdaler were Norway's money too. Norges Bank, "Units of account in Norway from 1514", supports this. Listing Norway as an issuer would do it, but Norway's prices reach back to 1665 in a unit that must be settled first. |
| Ukraine, 1917–20                     | Dates and units are good (a karbovanets was 2 hryvnias), but two searches found no exchange rate.                                                                                                                                                                            |
| Lombardo-Venetian florin, 1858–62/66 | The Austrian florin, which the app has.                                                                                                                                                                                                                                     |

**Others found on the way, not researched fully:** old Piedmontese lira (1755–1816; silver agreed by two sources), Sardinian island lira, the Napoleonic
lire of Italy and Naples, Parma's lira (1815–59), the Ionian Islands' thaler and obol, the Cretan drachma (1900–13, at par with the Greek), the Yugoslav krone
(1919–23, a quarter of a dinar), the Transnistrian rouble.

## Sources and licences

- **Liganda** (`https://liganda.ch/ligmohi/<CODE>_ccyunit.html`; codes ITPP, ITSA, ITLV, ITSZ, MT, ME, PLDZ, DESL): already cited by the app for facts (`cite.ts`). Secondary; it names laws and dates but not where it read them.
- **Kelly 1821** (archive.org `b22012060_0001`), **Tate 1861** (`in.ernet.dli.2015.216243`), **Chalmers 1893**: public domain. Kelly's pages 249, 250, 292, 293, 313, 339 and 340 were read as images; Tate only as OCR.
- **Gesetzblatt für die Freie Stadt Danzig** (archive.org, from the Jagiellonian Digital Library, `jbc.bj.uj.edu.pl.NDIGCZAS018825_66759976`, `…66759990`, `…66786562`): official texts, quoted briefly.
- **League of Nations** volumes: already cited by the app. **Wikipedia:** CC BY-SA 4.0. **Pictures:** licences as shown by Commons on 2026-12-18; each file used was looked at on integration.
- Clio Infra's exchange rates have no figures for Danzig, the Papal States, Piedmont-Sardinia, the Saar or the Knights of Malta. Its "Malta 1809–1824" is in an unstated unit and was not used.
