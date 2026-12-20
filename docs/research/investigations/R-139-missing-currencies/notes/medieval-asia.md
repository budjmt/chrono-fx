# R-139 notes: medieval Asia and the Near East (2026-12-20)

Research agent (Claude Code subagent), for task R-139. Group: Cilician Armenia's tram, Trebizond's asper, the Golden Horde's and the
Ilkhanate's silver, the Bengal Sultanate's tanka. Nothing in the app was changed.

Conventions: tiers as the app's. **Derived** marks my arithmetic, with the formula. Quotations are from text layers (Internet Archive
djvu text, the Medieval Academy's HTML of Evans, PyMuPDF text of PDFs in `.cache/books/`), not page images, unless said. Printed page
numbers were read from the running heads in those text layers. Downloads are in `.cache/research/R-139/medieval-asia/`.

Constants used in derived figures:

- Troy grain 0.06479891 g (the app's `GRAIN_G`).
- Pegolotti's silver standard "once 11 e denari 17 … fine per libbra": (11 + 17/24) / 12 = 0.9757 (derived; 12 ounces to the
  libbra, 24 denari to the ounce). Grierson writes it as "988/1,000" (DOC 5, p. 36); I have not resolved the difference (1.3%).
- The silver pound of Constantinople and Pera, 316.75 g: Grierson, DOC 5 (1999), p. 43: "a silver pound at Constantinople averaging
  316.75 g" (from Schilbach 1970).
- The sommo of the Black Sea, about 200 g: Grierson, DOC 5, p. 37: "92 sommi, 87 of them undamaged and varying between 177 g and 219
  g but averaging at almost exactly 200 g".

## Summary

| Currency | Proposed id | Years | Valued in | Key figures | Tier | Recommendation |
| --- | --- | --- | --- | --- | --- | --- |
| Cilician Armenian tram (takvorin) | `X-AMT` | 1198–1375 | XAG | 2.73 g fine 1198–1270; ~2.0 g after about 1272; 1.65 g (Pegolotti, about 1330s); under 1 g by the 1360s | C, then D | **Add** |
| Trebizond asper (aspron komnenaton) | `X-XTA` | 1235–1461 | XAG, with rate checks to `X-XBH` | ~2.9 g coin, 2.79 g silver by Caffa rate (about 1290); 2.0–2.8 g coin under Alexius II and III; ~1.3–1.8 g, debased, 15th c. | C to 1297, D after | **Add, at D after 1297** |
| Golden Horde asper (dirham, dang) | `X-XGH` | about 1260s–1500s; values only 1288–1340 | XAG, through the sommo | 1.74 g (about 1290, 112 to the sommo); 1.03 g (about 1330s, 190 to the sommo) | C/D | **Add later** (needs a weight series for 1340–1500) |
| Ilkhanid dinar of account (6 dirhams) | `X-XIK` | 1297–1357 | XAG | ~12.5 g fine (Ghazan–Öljeitü standard); 11.2 g (Pegolotti, about 1320s–30s); under 4.2 g by about 1350 (Bates, unquantified) | C/D | **Add later**, or add with three anchors at D |
| Bengal Sultanate tanka | `X-BDT` | 1338–1576 | XAG | 166 grains (10.76 g), 98.9% fine: 10.64 g; 962/1000 at worst under Aʿzam Shah (10.35 g) | C | **Add** |

All five ids are free in `static/data/core/catalog.json` (checked 2026-12-20). `X-XTB` (taken) and `X-XCA` (taken) were avoided.

---

## 1. Cilician Armenian tram (`X-AMT`)

**Name:** Cilician Armenian tram; aliases takvorin, taccolino (Pegolotti), dram, Levon, Hetoum, Sis, Ayas, Laiazzo, Lajazzo, Cilicia,
Armenian Kingdom of Cilicia. **Issuers:** the kingdom lay in today's Turkey (Cilicia; capital Sis, now Kozan; port Ayas, now
Yumurtalık). Proposed issuers `TR`, `AM`. The id follows the brief's example (`X-AMT`); since Armenia exists but the kingdom's land is
in Turkey, `X-XAT` (no surviving state) is the alternative: **the user's choice**. I recommend `X-AMT`, as the kingdom was Armenian and
the app's country filter should find it under Armenia.

**Years: 1198–1375.** The royal silver coinage began with Levon I's coronation (1198) and ended with the fall of Sis to the Mamluks (1375).
Bedoukian (1971), p. 8: "THE ROYAL ISSUES OF CILICIAN ARMENIA (1198-1375)" and "With the coronation of Prince Levon II as King Levon I in
1198, the mint was reorganized and gold, silver and copper coins were issued." (The text layer reads "Levon XI", an OCR slip for "II".)

### Value series (grams of fine silver per tram)

| Years | Fine silver, g | How | Tier |
| --- | --- | --- | --- |
| 1198–1271 | 2.73 | 2.9 g × 0.94 (derived): weight 2.7–3.1 g, 91–95% silver, from Saryan and Dragen; fineness 93.5–94.5% from Metcalf's X-ray analyses | C |
| 1272–about 1285 | about 2.0 | three-quarters of the old tram (Metcalf: "about three-quarters of the old trams"); 0.75 × 2.73 (derived) | D |
| about 1285–1300 | about 1.4 | "about 2.5 gm" at "50-60%" (Metcalf, by specific gravity, which he says understates fineness): 2.5 × 0.55 (derived) | D |
| 1301–1340s | 1.65 | Pegolotti: 91 taccolini to the Armenian mark, at 8 ounces fine in 12 (66.7%); the mark 225.6 g (derived below): 225.6 / 91 × 8/12 | C |
| 1365–1375 | under 0.9 | Gosdantin IV's takvorins "less than 40 percent" silver (Nercessian, from Bedoukian); weight not found; 2.2 g × 0.4 (derived, weight assumed from Levon IV's 2.21 g) | E |

The years 1340s–1365 are a gap. Hold 1.65 to about 1350 at D, then leave blank or interpolate.

Sources and quotations:

- **Saryan and Dragen**, "A Microchemical Investigation of Suspected Plating on Thirteenth-Century Armenian Silver Trams", _Armenian
  Numismatic Journal_ 20 (1994), p. 46 (Internet Archive `ANJ1994v20`, djvu text): "The standard silver denomination was the tram, which
  weighed approximately 2.7 to 3.1 grams, measured 20-23 millimeters in diameter, and contained between 91 and 95 percent silver."
  https://archive.org/details/ANJ1994v20
- **Metcalf**, "The Alloy of the Thirteenth-Century Silver Coinage of Cilician Armenia", _ANJ_ Ser. I, vol. 4 (1978), pp. 57–66
  (Internet Archive `1978armeniannumismatic`), p. 61: "The standard of fineness of all the issues of Levon I and of Hetoum I, including
  the bilingual issues with the Sultans of Konya, Kaikobad and Kaikhusrow, is very high and extremely accurate, averaging between 93.5
  and 94.5% ‘‘silver’’ (silver plus gold plus lead)." p. 59: "Levon initiated a recoinage, with which he introduced ‘‘new trams’’ on a
  slightly reduced weight-standard and an alloy-standard of about 80-85%. The intrinsic value of the reformed coins was thus about
  three-quarters of the old trams. A further reduction, accompanied by a change of type, took the weight to about 2.5 gm. and the alloy to
  only 50-60%, as measured by the specific gravity method." p. 62: "which was maintained until 1272."
  https://archive.org/details/1978armeniannumismatic
- **Rates in Metcalf, p. 59** (from Bedoukian): "the crusader besant was tariffed at 8 new trams in 1273, 9 in 1279, 10 in 1284, and 12
  in 1313." And: "Under Levon III (1301-07) a coin called the takvorin was worth only about three-quarters of the ‘‘new tram.’’"
- **Saryan**, "A Silver Coin Hoard of Levon III and Oshin", _ANJ_ 20 (1994), p. 31: "The Levon III takvorins showed an average weight of
  2.43 grams." "The mean of Oshin takvorins was 2.41 grams" and "The single coronation tram of Oshin weighed 2.86 grams (typical for trams
  of kings Levon I and Hetoum). The single takvorin of Levon IV (2.21 grams)".
- **Nercessian**, "The Silver Fineness of Cilician Armenian Coins", _ANJ_ Ser. II, 9(39) (2013), pp. 31, 56 (Internet Archive
  `ANJ2013v39`), p. 31: Bedoukian's graph shows fineness "declining from 94% down to less than 50% in the late fourteenth century", and
  "Smpad’s coronation trams have an average value of 79.5% silver fineness, where as his regular trams, where the king is holding a mace,
  the silver fineness is 74.2%. Oshin’s eleven pieces of coronation trams have an average of 79.7% silver fineness."
  https://archive.org/details/ANJ2013v39
- **Nercessian**, "Copper-Surfaced Armenian Coins", _ANJ_ 20 (1994), p. 60: Bedoukian "gives a range of 50 to 56 percent silver content"
  for Levon III's takvorins, and "During the reign of King Gosdantin IV the silver content of takvorins was reduced to less than 40
  percent."
- **Pegolotti**, ed. Evans (1936), p. 60, on the mint of Armenia: "Batte la detta zecca una moneta d’argento che si chiama taccolini, che
  sono di lega d’once 8 d’argento fine per libbra, e vannone per marchio come escono della zecca 91 de’ detti taccolini a conto." p. 59:
  "Argento si vende a marchio, che è 50 pesi." and "Il bisante di Romania si conta 10 taccolini d’argento, e il taccolino vale denari 10
  d’Erminia, e ’l denaro vale 4 folleri." (The privilege for the Bardi on p. 60 is dated 1335.)
  https://cdn.ymaws.com/www.medievalacademy.org/resource/resmgr/maa_books_online/evans_0024.htm

**The Armenian mark (derived):** Pegolotti, p. 30: "Marchi 1 d’ariento al peso di Laiazo fae in Torisi saggi 52", and "Libbra 1 d’ariento
al peso di Pera fae in Torisi saggi 73". With the Pera pound at 316.75 g, the Tabriz saggio is 316.75 / 73 = 4.339 g, and the Armenian mark
52 × 4.339 = 225.6 g (derived). Second route, p. 61: "Libbre 5 d’argento al peso di Genova fae in Erminia marchi 7": with the Genoese
pound taken as 316.75 g (assumed equal to Pera's, not checked), 5 × 316.75 / 7 = 226.3 g (derived), within 0.3%. Third route, p. 61:
"Marchi 100 d’argento al peso di Vinegia fa in Erminia marchi 106½": with the Venetian mark taken as 238.5 g (a common figure, **not
checked against a source here**), 223.9 g (derived), 0.8% lower.

**Cross-checks:** Pegolotti's taccolino at 2.48 g gross (225.6 / 91, derived) matches Saryan's mean takvorin weights, 2.41–2.43 g, within
3%. The fineness does not match: Pegolotti's 66.7% against Bedoukian's 50–56% by specific gravity. Metcalf (p. 59) says specific gravity
is "probably more misleading" for debased coins, so the mint's own standard is preferred (my judgement). Pegolotti, p. 28, also rates the
taccolino at about one Tabriz asper: "ragionando il taccolino intorno d’uno aspro". The Tabriz asper held about 1.86 g (section 4,
derived), against the taccolino's 1.65 g: within 12%, "intorno" (about).

**Sub-units:** Pegolotti, p. 59: the taccolino is 10 Armenian denari, the denaro 4 folleri. Bedoukian (1971), plates: "Double tram",
"Tram", "Copper tank". The double tram and half tram are noted by Metcalf (p. 61) and Saryan.

**Links:** no catalogue predecessor (the Crusader and Seljuk coinages are not in the catalogue). After 1375 the land passed to the Mamluks
(`X-EGM`, gold, ends 1424) and Ramazanids; no ratio found. None proposed.

**Picture candidates (Commons category "Coins of the Armenian Kingdom of Cilicia", listed 2026-12-20; licences read from the Commons
API's metadata; the images themselves were not looked at):**
- `File:Silver takvorin of Levon III, Sis, 1301 - 1307. 1965.72.51 (Obverse).jpg`: CC0, "American Numismatics Society", "Obverse face of
  silver takvorin of Levon III". A museum accession number (1965.72.51): a real coin. **Recommended.**
- `File:Levon I of Cilicia silver dram.jpg`: CC BY 4.0, "Yerevantsi", "A silver dram of Levon I (r. 1198-1219) … picture taken at History
  Museum in Yerevan". A museum coin photographed in a case.
- `File:Impero armeno, monete, in argento, 02 tram di levon I, 1198-1219.jpg`: CC BY-SA 4.0, Francesco Bini, "Coins in the Kars Museum".
- `File:Regno armeno di cilicia, tram in argento, het'um I e zabel, 1226-1270.jpg`: CC BY-SA 4.0, Francesco Bini, "Coins in the Numismatic
  Museum of Athens".
- Also listed, not checked: `File:Cilicia Levon III silver tagvorin.jpg`, `File:Oshin-tram664.jpg`.

**Symbol:** none sought in period documents; none proposed.

**History quotes:** Wikipedia could not be read (rate limit, below). From Bedoukian (1971), p. 8 (a published booklet, usable if the app
allows a non-Wikipedia history quote): "Some fourteen kings ruled in the succeeding 175 years, all of whom struck large numbers of coins
bearing Armenian legends." Metcalf, p. 62: "The Armenian national coinage was modelled instead on the Islamic dirham, adopting its
traditional weight and fineness, but achieving a higher standard of reliability, which was maintained until 1272." Saryan and Dragen,
p. 46: "Trams were equivalent to the standard dirham of the Arabs and far superior to the tiny debased demers used by the Crusaders."

**Recommendation: add**, C for 1198–1271 and 1301–1340s, D between, blank or E after. Two independent kinds of evidence (analyses with coin
weights; a merchant's mint standard with hoard weights) agree.

---

## 2. Trebizond asper (`X-XTA`)

**Name:** Trebizond asper; aliases aspron, aspra komnenata, asper comnenatus, aspro comnenato, Komnenian asper, Trapezuntine asper,
Trebizond, Trabzon, Comnenus, Grand Komnenos. **Issuers:** the Empire of Trebizond (1204–1461), now Turkey's Black Sea coast (and part of
Georgia). A state that no longer exists, so `X-` + two letters: `X-XTA`. Issuers: `TR` (and `GE`), or a historical issuer code if the app
has one for the empire (the hyperpyron uses `X-BYZ`).

**Years: 1235–1461.** Wroth (1911), p. lxxxiii: the asper "so far as our evidence indicates, was first struck circa A. D. 1235 (by John I)".
Grierson (DOC 5, p. 37) dates the first to Manuel I (1238–63), "and not under John I as Wroth believed". The empire fell in 1461 (Laiou,
EHB, text layer: "Morea was taken in 1460, and Trebizond in 1461"). Proposed 1238–1461 (Grierson), or 1235 (Wroth): **user's choice**;
I recommend 1238.

### Value series

| Years | Value | Source | Tier |
| --- | --- | --- | --- |
| 1238–1297 | 2.79 g fine silver | Caffa rate, 1288–90: 10 comnenati = 16 baricati; baricato 1.74 g (section 3): 1.6 × 1.74 (derived). Coin: highest weights 44.6–45.8 grains = 2.89–2.97 g (derived) | C |
| 1297–1330 (Alexius II) | about 2.3 g silver, or 1/14–1/15 hyperpyron | Coins 32.8–42.8 grains (2.13–2.77 g, derived); rates: 15 to the hyperpyron in 1314, 14 about 1315 | D |
| 1330–1349 | about 1.9 g coin | Basil, Michael: "hardly more than 30 grains" (1.94 g, derived); fineness unknown | D |
| 1349–1390 (Alexius III) | about 2.0 g coin | "from 31 to 33 grains" (2.01–2.14 g, derived); about 1375, 1/6 hyperpyron of account | D |
| 1390–1461 | about 1.3 g coin, debased | Grierson: "fallen in weight to 1.3 g and were seriously debased", 33⅓–40 to the hyperpyron in the 1430s | D/E |

Fineness was not found for any period: Gordus and Metcalf (1975–76) analysed the coins but were not read. So the coin weights are upper
bounds, and only the 1238–1297 figure has an independent check (the Caffa rate).

Sources and quotations:

- **Wroth**, _Catalogue of the Coins of the Vandals, Ostrogoths and Lombards, and of the Empires of Thessalonica, Nicaea and Trebizond in
  the British Museum_ (1911), pp. lxxxiii–lxxxv (Internet Archive `cu31924029792722`, public domain): "During the thirteenth century,
  i.e. from John I to the death of John II in 1297, specimens of the asper will be found to weigh well over 40 grains, and, as will be seen
  from the weights of coins (in the British Museum) recorded below, the highest weights attained are from 45 to nearly 46 grains". Weights:
  "John I (1235-1238). 44-6, 44-9 grains. Manuel I (1238-1263). 44-7, 45-6, 45-8. John II (1280-1297). 44-9, 45-6." "Alexius II
  (1297-1330). Asper. 32-8, 35-5, 36-2, 36-8, 40-5, 41-7, 42-8." "The scanty coinages of Basil and Michael yield an asper of hardly more
  than 30 grains". "the usual weight of this denomination under Alexius III may be stated as from 31 to 33 grains, while the highest weight
  attained is 38-2 grains." p. lxxxvi: "In 1314, 15 aspers of Trebizond appear to have been equivalent to 1 hyperpre" (from Heyd).
  (The text layer prints decimal points as hyphens: "44-6" is 44.6.) https://archive.org/details/cu31924029792722
- **Grierson**, _Catalogue of the Byzantine Coins in the Dumbarton Oaks Collection_ 5 (1999), pp. 37–38 (copy in `.cache/books/`): "Ten
  aspri comnenati were normally taken as equivalents of 16 aspri baricati (Balard 1973, docs. 104, 117, 167, 427) and 18 aspri turci (docs.
  213, 339)". "All three types of asper were substantially reduced in weight toward the end of the thirteenth century and the decline
  continued in the fourteenth, particularly at Trebizond (Larsen 1955), where it was accompanied by a serious reduction in fineness (Gordus
  and Metcalf 1975-6)." "Trapezuntine aspers had fallen in weight to 1.3 g and were seriously debased, so that in the 1430s they were
  reckoned between 30 and 40 to the hyperpyron (Badoer 1956, p. 14, line 19: 33⅓ to the hyperpyron; p. 102, line 32: 40 to the hyperpyron)."
- **Morrisson and Cheynet**, "Prices and Wages in the Byzantine World", in Laiou (ed.), _The Economic History of Byzantium_ (2002), table 1,
  "Monetary Equivalencies" (p. 816 by the text layer's running head): "ca. 1315 1 asper comnenatus 1⁄14 hyperpyron" and "ca. 1375 1 asper
  comnenatus 1⁄6 hyperpyron".

**Rate check (derived):** the app's hyperpyron (`X-XBH`) holds 1.692 g of gold for 1304–1352. At 15 aspers, an asper is 0.113 g of gold; at
a gold-silver ratio of about 12.5 (Tabriz, section 4) that is about 1.4 g of silver, below the coin weights of Alexius II (2.1–2.8 g). Either
the coins were already debased (Grierson says so) or the hyperpyron of account was not the coin. So for 1297–1349 the rate is the better
guide to value, with the coin weight as an upper bound. After 1352 `X-XBH` ends; the 1375 and 1430s rates are to a hyperpyron of account. The
stavraton (`X-XBT`, from 1367) was worth half a hyperpyron of account (not checked here), so 1430s: 1/16.7–1/20 stavraton (derived, if so).

**Sub-units:** Wroth, p. lxxxv: "In this reign we have the half- and the quarter-asper" (Alexius III). No smaller unit of account found.

**Links:** none in the catalogue before; the Ottoman akçe (`X-OTA`) followed in 1461, ratio not found. Grierson, p. 38, rates both against
the hyperpyron in the 1430s: Trebizond aspers 30–40, Ottoman aspers "reckoned 14 to the hyperpyron instead of 16". So an asper of Trebizond
was worth about 0.35–0.47 akçe in the 1430s (derived: 14/40 to 14/30). Tier D, not proposed as a lineage link.

**Pictures (Commons category "Coins of the Empire of Trebizond", listed 2026-12-20; licences not read, images not looked at, because of
the rate limit):** museum photographs from the Petros Protonotarios collection, e.g.
`File:Monete bizantine, collezione di petros protonotarios, 41 impero di trebisonda, teodora comena, asper, 1285 ca.jpg` and
`File:Monete bizantine, collezione di petros protonotarios, 49 impero di trebisonda, alessio III comneno, asper, 1349-1390.jpg`
(the photographer's other uploads in this series are CC BY-SA 4.0, by analogy only, **unverified**). Avoid the drawn `.png` files (John I,
Theodora, Manuel III), which look like engravings or drawings, and the Uppsala "Georgian imitation" scans, which are not Trebizond's own coins.
Wroth's plates (1911) are public domain scans.

**History quotes:** Wroth, p. lxxxv: "Those issued at Trebizond appear to have received for distinctiveness (at any rate in the fourteenth
century) the name of ‘ Comnenians ’". Grierson, p. 37: "The aspri comnenati are the coins of Trebizond, a city in a position to exploit
important silver mines lying on the route to Erzurum". Laiou (EHB, text layer): "We are not certain where the empire of Trebizond obtained the
silver to mint its silver coins." Wikipedia not read.

**Recommendation: add, C for 1238–1297, D after.** The thirteenth century has a coin weight and an independent rate that agree within 5%;
later figures are weights without fineness, or rates to a hyperpyron of account.

---

## 3. Golden Horde asper (`X-XGH`)

**Name:** Golden Horde asper; aliases dirham, dang, aspro, asper baricatus, aspri baricati, Jochid, Ulus of Jochi, Kipchak, Sarai, Tana,
Caffa, Özbeg, Toqtamish. **Issuers:** the Golden Horde, now Russia, Ukraine (Crimea), Kazakhstan; no surviving state: `X-XGH`. Issuers
`RU`, `UA`, `KZ`.

**Years:** silver coinage with Arabic legends from Berke/Möngke Temür (Grierson: the baricati "took their name from Baraka Khan (1257-67),
the first of his line to convert to Islam and issue coins with Arabic legends") to the Horde's break-up (Great Horde to 1502). Values found
only for about 1288–1340.

### Value series (grams of fine silver per asper)

| Years | Fine silver, g | How | Tier |
| --- | --- | --- | --- |
| about 1288–1290 | 1.74 (coin 1.63) | 112 to the sommo in value, struck 120 to the sommo (Caffa notary, via Grierson); 200 g × 0.9757 / 112, and / 120 (derived) | C |
| about 1320s–1340 | 1.03 (coin 0.97) | Pegolotti at Tana: the mint struck 202 from a sommo and paid 190; 200 × 0.9757 / 190, and / 202 (derived) | C |

- **Grierson**, DOC 5, p. 37: "His coins were valued 112 to the sommo (Balard 1973, doc. 177) but struck rather lighter, apparently 120
  to the sommo (doc. 885), which if the sommo be taken as ca. 200 g would give a weight of ca. 1.7 g, though they are normally lighter".
  p. 38: Pegolotti uses asper "at Tana (p. 25) for Mongol aspers now weighing 190th of a sommo and about 1 g".
- **Pegolotti**, ed. Evans, p. 25: "Alla Tana si spendono sommi e aspri d’argento, e pesa lo sommo saggi 45 della Tana, e sono di lega
  d’once 11 e denari 17 d’ariento fine per libbra. E chi mette argento in zecca alla Tana, si fa la zecca d’uno de’ detti sommi aspri 202 a
  conto; e benchè la zecca ne faccia del sommo aspri 202, sì non ne rende altrui altro che 190 aspri, … sicchè aspri 190 vagliono uno sommo
  alla Tana." And: "folleri, che li 16 folleri si contano per uno aspro". p. 23: a sommo "puote pesare da once 8½ di Genova".
- The sommo's weight: Grierson, p. 37 (quoted above), the Dobrudja hoard, average about 200 g. Pegolotti's "once 8½ di Genova" would be
  about 224 g with a Genoese ounce of 26.4 g (derived, ounce assumed as 316.75 / 12): 12% more; Grierson says Pegolotti's equivalences
  "do not quite coincide but point to a weight of ca. 200 g".

**Cross-check:** Grierson's "about 1 g" for the Tana asper agrees with 0.97–1.03 g (derived). The two dates show the asper losing 40% of
its silver in about forty years; a weight series by khan (Fedorov-Davydov; Petrov) was not found online, so the decline cannot be dated.

**Sub-units:** 16 folleri (copper puls) to the asper at Tana (Pegolotti, p. 25). The sommo of silver, 190 aspers, could serve as a multiple
(the app's multiples field).

**Links:** none found to catalogue currencies. The Muscovite denga (in the app's ruble before 1535) derives from the dang; no ratio found.

**Recommendation: add later.** Two dated values in one century of a currency that lasted two and a half. Needed: Fedorov-Davydov,
_Монеты Нижнего Поволжья_ or _Денежное дело Золотой Орды_ (2003), or P. N. Petrov's weight tables, for the dirham's legal weight by
reign (Toqta's reform about 1310, Janibeg, Toqtamish's reform of the 1380s). Not read: not found as open copies in the time available.

---

## 4. Ilkhanid dinar of account (`X-XIK`)

**Name:** Ilkhanid dinar (of six dirhams); aliases dinar, dirham, bisante torrisino (Pegolotti), tabrizi dinar, Ghazan, Ghazani, Öljeitü,
Abu Saʿid, Ilkhanate, Il-khans, Tabriz, Hulaguid. **Issuers:** the Ilkhanate; no surviving state: `X-` + two letters. `X-XIK` (Il-Khans).
Issuers `IR`, `IQ`, `AZ`, `AM`, `GE`, `TR`, `AF`, `TM`. (`X-XIL` is also free.)

**Years: 1297–1357.** From Ghazan's reform (696 AH, 1296–97) to the end of the Ilkhanid successor coinages (Chobanids, to 1357), after which
Bates's "successors" continue to Timur. Proposed 1297–1357.

**Unit:** Bates, Iranica, "Dirham ii": "In the new system, the weight of the dirham was set at that of the meṯqāl, about 4.30 grams, and
the dinar, formerly a gold coin of 4.25 grams, was defined as six silver dirhams. The gold coins of the Il-khans were called meṯqāls and were
not fixed in relation to the dinar of six dirhams." https://www.iranicaonline.org/articles/dirham/dirham-ii-in-the-islamic-period/

**A conflict to settle:** collectors' records call Ghazan's coin of about 4.3 g a "double dirham" (Berkeley's Hearst Museum: "Silver coin,
Double Dirhem, 4.24 gm (Ghazan-Uljaitu I weight standard)", seen only as a search-result title; Khalili Collection "Ilkhanid silver double
dirham, Arzinjan, 700 AH", 4.26 g, the same), which makes the dirham about 2.15 g and the dinar about 12.9 g. Bates makes the dirham 4.30 g and
the dinar 25.8 g. Pegolotti supports the lighter reading: at Tabriz the asper (dirham) is a sixth of the bisante (dinar), and the bisante is
worth 5.3 Venetian grossi, 11.2 g of silver (below), so the dirham is about 1.86 g in his time; Grierson (p. 38) also has the Tabriz asper "a
coin of the Il-Khans that in the 1320s weighed about 2 g". I recommend the lighter reading (dinar = three 4.3 g coins).

### Value series (grams of fine silver per dinar of six dirhams)

| Years | Fine silver, g | How | Tier |
| --- | --- | --- | --- |
| 1297–about 1305 | 12.5 | 3 × 4.28 g × 0.9757 (derived): the "double dirham" of the Ghazan–Öljeitü standard, 4.24–4.32 g in museum records (not yet quoted from a page that was read), at Pegolotti's fineness | D |
| about 1320s–1340 | 11.2 | Pegolotti: bisante torrisino = 11 soldi 6 denari a grossi of Venice, 26 to the grosso: 138 / 26 = 5.31 grossi (derived); grosso 2.18 g at 965/1000 (Grierson, p. 34): 5.31 × 2.18 × 0.965 = 11.2 g (derived) | C |
| about 1350 | under 4.2 | Bates: "By the middle of the 14th century, a coin denominated as six dirhams, or one dinar, weighed and was worth less than the original one-dirham coin of 1296" (4.3 g; 4.3 × 0.976, derived, an upper bound) | D |

- **Pegolotti**, ed. Evans, p. 27: "E la moneta dell’ariento si è di lega d’once 11 e denari 17 d’ariento fine per libbra, e la zecca del
  signore batte di due maniere grossi d’ariento, cioè: grossi che n’entrano grossi 63 a conto per libbra di torrisini, li quali grossi li due
  si ragionano uno bisante torrisino in pagamento di mercatantia; e l’altra moneta è di grossi piccioli che n’entrano 190 a conto per una
  libbra di torrisini, i quali grossi piccioli s’appellano aspri, li quali aspri li 6 sono 1 bisante torrisino." (Footnote markers
  removed; Evans's note 5 on "63": "M, P: once 3; the copyist has evidently misinterpreted the 6 as an abbreviation for oz.")
  p. 31: "Il bisante torisino si ragiona a comunal pregio in Vinegia soldi 11, denari 6 a grossi di Vinegia, di denari 26 a grossi il
  viniziano grosso di Vinegia." (The "1" after "soldi" in the HTML is Evans's footnote 1, "P: once."; checked in the HTML source.)
  p. 27, gold: "casinini d’oro, che sono di lega di carati 23 1/8 d’oro fine per oncia; e fassene pagamento a peso di saggio, … che vale da
  28 a 29 aspri d’ariento torrisini l’uno."
- **Grierson**, DOC 5, p. 34: the Venetian grosso, "a coin of almost pure silver (965/1,000) weighing 2.18 g".

**Cross-check (derived):** the gold mithqal (casinino) of one Tabriz saggio, 4.339 g at 23⅛ carats, holds 4.18 g of gold and passed for 28–29
aspers of 1.86 g: 52–54 g of silver, a gold-silver ratio of 12.5–12.9. That is a plausible ratio for the 1320s–30s, so the Venice equivalence
and the Tabriz mint figures hang together. A second check: the libbra of Tabriz would then weigh 190 × 1.86 / 0.9757 = 362 g (derived); not
found stated.

**Not read:** J. M. Smith Jr., "The Silver Currency of Mongol Iran", _JESHO_ 12 (1969), 16–41 (JSTOR; the weight standards by reign); Kolbas,
_The Mongols in Iran_ (2006); Blair (1982). Album's _Checklist_. Any of them would turn the D rows into a series.

**Links:** the Iranian tūmān (`X-IRT`, from 1501) keeps the name: the Ilkhanid tūmān was 10,000 of these dinars (brief; Bates does not say
so; not sourced here). No ratio across 1357–1501. None proposed.

**Recommendation: add later**, unless the user accepts three anchors (one C, two D). Smith (1969) is the source to get.

---

## 5. Bengal Sultanate tanka (`X-BDT`)

**Name:** Bengal Sultanate tanka; aliases tanka, taka, tangka, t'ang-ka, Bengal Sultanate, Ilyas Shahi, Husain Shahi, Gaur, Lakhnauti,
Sonargaon, Pandua. **Issuers:** `BD`, `IN`. Bangladesh exists, so `X-BDT`.

**Years: 1338–1576.** Wright (1907), Bengal introduction: "the Muhammadan rulers of Bengal between the years 1202 (A. H. 599) and 1576
(A. H. 984)… in 1576 (A. H. 984) Bengal was subdued by Munim Khān, general of the Emperor Akbar". Before 1338 the governors struck to the
Delhi standard, which `X-INT` (1210–1539) already covers. Independent sultans from Fakhruddin Mubarak Shah (Wright's list: "Fakhru-d-din
Mubārak Shāh (East Bengal)", 739–50 AH, 1338–49). Proposed 1338–1576.

### Value series (grams of fine silver per tanka)

| Years | Fine silver, g | How | Tier |
| --- | --- | --- | --- |
| 1338–1389 | 10.64 | 166 grains (10.757 g) × 0.989 (derived) | C |
| 1390–1410 (Aʿzam Shah) | 10.35–10.64 | assays 962–989 | C |
| 1411–1576 | 10.6 | 166 grains, fineness of the 14th century assumed held; not checked for the Husain Shahi period | D |

- **Thomas**, _The Initial Coinage of Bengal_ (1866), pp. 12–13 (Internet Archive `initialcoinageb00thomgoog`): "the great majority of the
  older coins have been brought down to the subsequent local standard of 166 grains, at which figure, in troy grains, the bulk of the hoard
  ranges, or, in more marked terms, 166 grains is the precise weight of the majority of the very latest and best preserved specimens". "the
  990 and 996 of silver to the test total of 1,000 grains, sinks, in the earliest examples of the Bengal mintages, to 989" and "Aazam Shāh's
  officials arrived at the most unblushing effort of debasement, in the reduction of silver to 962 grains." Assay table: "Shams-ud-din Firūz
  989", "Bahādur Shāh 988 and 993", "Mubārak Shāh 987", "Iliās Shāh (1st type) 989 ; (2nd) 982; (3rd) 988", "Aazam Shāh (1st type) 981 ;
  (2nd) 989 ; (3rd) 962 ; (4th) 977 ; (5th) 985." https://archive.org/details/initialcoinageb00thomgoog
- **Wright**, _Catalogue of the Coins in the Indian Museum, Calcutta_, vol. 2 (1907), Bengal introduction (about p. 144–145 by the text
  layer; Internet Archive `india.history.resource.84733`): "The local standard weight was 166 grains Troy: many of the earlier coins were of
  full weight, but have been bored out or reduced subsequently to the lesser weight at which the later Sultans issued their debased coinage.
  As regards purity, while the Dehlī coinage generally gives from 990 to 996 grains to the test total of 1000, in Bengal the earliest
  coinages give a return of only 989 grains". Wright repeats Thomas, so it is not independent.
- **Cross-check, Ma Huan** (1430s), via Rockhill, "Notes on the Relations and Trade of China…", _T'oung Pao_ 16 (1915), p. 436 n. 1: "Ma
  Huan … says the tangka of Bengal weighed three tenths of a tael." Three mace at about 37.3 g to the tael is 11.2 g (derived; the tael's
  weight assumed, not sourced here): within 4% of 10.76 g. (Rockhill's main text, p. 437, says "three candareens", a tenth as much; the
  note's "three tenths of a tael" is the one that fits.) https://archive.org/details/part-ii-iv-notes-on-the-relations-and-trade-of-china

**Cowries (link to `X-INW`):** Wang Dayuan, _Daoyi zhilüe_ (1349–50), via Rockhill, pp. 435–436: "The government casts a silver coin called a
t'ang-ka (tangka) which weighs eight candareens … In their dealings they use cowrie shells, 10.520 odd being exchanged for a small coin (i.
e., a tangka)." Rockhill's "10.520" is 10,520. So about 1350, 1 tanka = about 10,520 cowries (C), and a cowrie about 0.00101 g of silver
(10.64 / 10,520, derived). The app's Bengal cowrie (`X-INW`) starts in 1674 at about 8,750 to the troy ounce of silver (0.0036 g each): cowries
were worth three and a half times as much in silver in the 1670s as in 1350 (derived). The weight "eight candareens" (about 3 g) does not fit
the tanka; it is probably a slip in the source or the translation.

**Sub-units:** not found for Bengal. (Delhi's tanka was 48 jitals: `X-INT`.)

**Links:** `X-INT` → `X-BDT` in 1338 at 1 (the same tola-standard coin, Bengal's a little lighter: 10.76 against Delhi's 11.2 g in the app);
tier C, if a statement that the two passed at par is found; otherwise only a display link. `X-BDT` → `X-INM` (Mughal rupee) in 1576: no ratio
found. `X-BDT` and `X-INW` (cowrie): the 1350 rate above, if the app extends the cowrie back.

**Pictures, history quotes:** Commons and Wikipedia could not be read (rate limit). Wright's and Thomas's plates are public domain.

**Recommendation: add**, C for 1338–1410, D after. The weight and fineness are from mint assays of a large hoard, and Ma Huan's weight agrees.

---

## Failed searches and inaccessible sources

- Bedoukian, _Coinage of Cilician Armenia_ (1962; 1979), Internet Archive `coinageofcilicia00bedo`: lending-library only
  (`access-restricted-item: true`). Its metrology chapter (pp. 108–112, graphs I–III) is the standard source. Not read.
- Spufford, _Handbook of Medieval Exchange_ (1986): not found as an open copy. It would give dated rates for Ayas, Tabriz, Tana, Trebizond.
- Smith (1969), Kolbas (2006), Blair (1982) on Ilkhanid silver: not found open.
- Fedorov-Davydov, Petrov on the Golden Horde: not found open in the time available.
- Gordus and Metcalf (1975–76), Larsen (1955), Retowski (1910) on Trebizond: not read.
- Deyell, _Living Without Silver_ (1990); Karim, _Corpus of the Muslim Coins of Bengal_ (1960): not read.
- Pegolotti, Pagnini's edition (1766), Internet Archive `bub_gb_IRIxirmx9JAC`: text layer too garbled; Evans used instead.
- Wikimedia (Wikipedia, Commons API), 2026-12-20: "You are making too many requests to the API" and "Search is currently too busy". One
  category listing and imageinfo call succeeded for Cilician Armenia, and a listing for Trebizond; the Golden Horde, Ilkhanate and Bengal
  categories, and Wikipedia, were refused. Stopped, as the rules require. History quotes from Wikipedia,
  picture licences and the other categories are still to do.
- Web search for Ilkhanid weight standards returned only collectors' listings (Numista, museum records) and the Iranica article.

## For the CSVs

Series in `data/medieval-asia-tram.csv`, `data/medieval-asia-trebizond-asper.csv`, `data/medieval-asia-golden-horde.csv`,
`data/medieval-asia-ilkhanid-dinar.csv`, `data/medieval-asia-bengal-tanka.csv`.
