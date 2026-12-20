# R-137: older currencies that lack a published fineness

Claude Code, 2026-12-20; revised the same day when the six were added. Years in the CSV are astronomical (1 BCE = 0). Arithmetic is marked derived. A grain is 0.06479891 g.

## Summary

Six of the currencies can now be proposed; five cannot.

| Rank | Currency                        | Years proposed  | Fine metal, g           | Tier    | Add?                            |
| ---- | ------------------------------- | --------------- | ----------------------- | ------- | ------------------------------- |
| 1    | Crusader (Saracen) bezant       | 1190–1270 CE    | 2.332 gold              | C       | yes                             |
| 2    | Almohad dinar                   | 1147–1269 CE    | 2.277 gold              | C       | yes                             |
| 3    | Aegina stater                   | 580–431 BCE     | 12.07 silver            | C       | yes                             |
| 4    | Corinthian stater               | 570–243 BCE     | 7.99 silver (7.88–8.10) | C       | yes                             |
| 5    | Tyrian shekel                   | 126 BCE – 66 CE | 13.60 silver (13.1–13.7) | C      | yes |
| 6    | Visigothic tremissis | 584–711 CE | 1.137 falling to 0.455 gold, and back | C, D | yes: sourced by reign |

## 1. Crusader bezant

Locatelli (2025), pp. 33–34: "Between the 1190s and the Seventh Crusade (1248–54), in the Christian states of Syria and Palestine, the Crusaders adopted imitative Muslim (Fatimid) gold dinars called Saracen bezants of c. 3.44 g and 16.27 carats (67.8 per cent)." Page 43: they "continued to be produced in the Crusader states with the same fineness … up to c. 1270".

- **Value:** 3.44 × 0.678 = 2.332 g of gold (derived), about two thirds of a florin's 3.54 g.
- **Gap:** the better coins of the 12th century. Collectors' pages give 80%; no citable figure was found.
- **Pictures:** _Two crusader gold bezants minted in the Kingdom of Jerusalem in the 1250s.jpg_ and _Crusader coins of the Kingdom of Jerusalem.jpg_, both CC BY-SA 3.0.

## 2. Almohad dinar

Locatelli, p. 33: the "Almohad dinars, also known as masmudini or massamutini in Christian Europe, weighed only 2.30 g and were made of nearly pure gold (99 per cent)". English Wikipedia, _Almohad dinar_: "Abd al-Mumin fixed the weight at 2.3 g instead of the 4.72 g then in force".

- **Value:** 2.30 × 0.99 = 2.277 g of gold (derived). R-130's 4.6 to 4.7 g is the double piece, the _dobla_.
- **Dates:** Locatelli, p. 42, has the Almoravid dinar cease "between 1147 and 1172, when the Almohads succeeded"; 1269 is his end of the dynasty (p. 33). The first Almohad coin may be a few years either side of 1147.
- **Pictures:** _Abu Muhammad 'Abd Allah - Almohad AV Dinar 10401144.jpg_ (CC BY-SA 3.0); _Dinar en Or (Doublon).jpg_ (CC BY-SA 4.0) is the double.

## 3. Aegina stater

- **Weight:** Head, _Historia Numorum_, p. 396: "Stater, 194 grs. Drachm, 97 grs. … Obol, 16 grs."; 12.57 g.
- **Fineness:** G. F. Hill, _A Handbook of Greek and Roman Coins_ (1899), p. 13 (page image): "The staters of Aegina average ·960 fine; those of Corinth ·961 to ·936."
- **Value:** 12.571 × 0.960 = 12.07 g of silver (derived). Newer analyses (Gale, Gentner and Wagner 1980) are in print only, not seen.
- **Dates:** J. H. Kroll and N. M. Waggoner (_AJA_ 88, 1984), p. 339, place the first coins "around 580 or 570". Head has no staters from 456 to 431, and in 431 "the inhabitants were expelled en masse". Coins resumed after 404, not proposed.
- **Units:** 2 drachms, 12 obols.
- **Against the app:** the Aeginetan drachm would hold 6.03 g against the Athenian drachma's 4.31 g, 1.40 to one.
- **Picture:** _Aigina - 480-457 BC - silver stater - turtle - incusum - Berlin MK AM.jpg_, CC BY-SA 4.0 (looked at for R-130).

## 4. Corinthian stater

- **Weight:** Head, p. 399: "the Corinthian stater of about 130 grs. would pass as a didrachm side by side with the tetradrachms of Athens"; 8.42 g.
- **Fineness:** Hill, as above. He gives a range without dates, so its middle, 0.9485, is used for the whole period.
- **Value:** 8.424 × 0.9485 = 7.99 g of silver, 7.88 to 8.10 (derived). Two Athenian drachmas in the app are 8.62 g, 7% more.
- **Units:** 3 drachms: Head gives the Corinthian drachm as "1/3 stater".
- **Dates:** Kroll and Waggoner, p. 335: "Kraay has suggested ca. 570-560 as the most probable time for the start of Group I". Head's dated classes end with "300–243".
- **Picture:** _Corinth - 350-338 BC - silver stater - Pegasos - head of Athena - Berlin MK AM.jpg_, CC BY-SA 4.0.

## 5. Tyrian shekel

- **Fineness:** M. Ponting and K. Butcher, _Analysis of Roman Silver coins, Augustus to the reform of Trajan_ (Archaeology Data Service, 2015, doi:10.5284/1035238), the Provincial spreadsheet, which the user downloaded on 2026-12-20. Eight dated coins of
  12 BCE – 52 CE have 95.5 to 96.9% silver, mean 96.0% (derived; [data/tyre-coins.csv](data/tyre-coins.csv)). A ninth, at 98.8%, has no date or denomination and is left out.
- **Why it is preferred:** the metal was drilled from inside the coin, so it does not have the surface error of older X-ray tests. The archive's introduction says those gave figures "far too high" for alloyed coins.
- **Set aside:** J. J. Ajdler, "Talmudic Metrology IV" (the author's copy), p. 8: "about 92 %". Wikipedia's 94–97% agrees with the measurements, as does 97% (94% in 44–15 BCE) from surface tests of 833 coins by M. Notis and A. Shugar, reported on a guide's website.
- **Weight:** Ajdler, p. 8: "an average weight of 14.17 gr.", "with a constant weight, quality and fineness during a period of 191 years". Five of the measured coins have weights, mean 13.60 g.
- **Value:** 14.17 × 0.960 = 13.60 g of silver (derived), 13.06 to 13.73. C, not B: the weight rests on one account, and no coin before 12 BCE was measured.
- **Where the last ones were struck** (Tyre or Jerusalem) is disputed and does not change the value.
- **Picture:** _TyrianHalfShekel102-101-BNF-Gallica.jpg_, CC0: the half, of the same design. The _Sicle, Tyr_ from the same library is a Persian-period coin, not this one.

## 6. Visigothic tremissis

- **Standard:** W. J. Tomasini, _The Barbaric Tremissis in Spain and Southern France_ (American Numismatic Society, 1964), reporting Grierson (1953): "Leovigild's facing busts, as all later Visigothic national coinage, were of 18 carat gold, and … until the reign of Egica (ca. 698) the tremissis was struck with the theoretical weight of 1.516 gms." The facing busts date from 584.
- **What was struck:** D. Yoon, "Innovation and Adaptation in Visigothic Coinage" (2026, open access, doi:10.22618/TP.CEVKB.2026.246.003), from specific-gravity tests in a set of 627 coins. Page 46: around 75%, and "stable for a generation, until
  the time of Gundemar (r. 610–612)". Page 47: "around 50% by the 640s", then under Chindaswinth "restored to around 70% to 75%", with "stability under Recceswinth"; late in the kingdom Toledo "returned to a fineness around 70%". Page 48: lowest under
  Chintila, Tulga and Egica. A. Kurt, "Visigothic Currency in its Making and Movement" (_Visigothic Symposia_ 3, 2019), p. 189, has "an average of around 30%" at the last low point.
- **Values (derived):** 1.137 g of gold in 584–609 (C), 0.758 in 636–641 (D), 1.099 in 649–672 (C), 0.455 in 687–701 (D), 1.061 in 710 (D, Toledo only). The years between are joined: the first decline was gradual, by Yoon's account.
- **Where the two differ:** Kurt (p. 188) has 50% as the average of "the three decades before Chindaswinth"; Yoon has a gradual fall to it. Yoon is later and gives it reign by reign, so is followed.
- **Limits:** Yoon's note 8 gives 78–83% by X-ray and 70–75% by specific gravity for the first standard. Weights varied too. The kingdom struck tremisses in the emperors' names before 584, of no settled fineness.
- **Picture:** _Chindaswinth tremissis 642 76001708.jpg_, CC BY-SA 3.0.

## Not proposed

- **Southern Song notes (_huizi_).** Peng (1994), PDF p. 477: "There is no way to tell, because we lack detailed records of the redemption ratios for all the terms of issue." He can price only the last notes, at 100 strings to the ounce of silver in 1276. Kaplan's translation calls the _huizi_ "Account Notes".
- **Jin notes.** Peng, PDF p. 553: "they fixed its value at 4-strings to one ounce of silver, the same value as the Treasure Deeds. Thus, if an ounce of silver was worth 4,000 strings, the value of a Treasure Deed had fallen to one-two-thousandth of its original level." That is an official price and a conditional, for several kinds of note in turn. Not enough for a series.
- **Trebizond's aspers.** Single coins of 2.6 to 2.8 g under Manuel I, in museum and auction records. No fineness.
- **Ragusa.** Only coin dealers' weights, from 0.78 to 1.67 g. No fineness.

## Searches that failed or were refused

- The Archaeology Data Service and Taylor & Francis show a browser check. Neither was got round; the user downloaded the first's files by hand.
- Gale, Gentner and Wagner (1980) on Aegina's silver is print only. A copy of Kurt's 2020 book on a file-sharing site was not opened.
- Commons answered few searches, so more pictures may exist.

## Unverified leads

Gordus and Metcalf on the crusader bezants before 1187; Bartlett, Yoon and Pliego (2017) on the tremissis before 584 (open on Zenodo, record 18762004, not read); Notis and Shugar (2007) on Tyre.

## Licences

Head and Hill are in the public domain. Locatelli and the American Numismatic Society's digital edition are open access. The rest are cited for facts with short quotes.
