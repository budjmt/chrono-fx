# R-139 notes: medieval Europe (Portugal before 1430, the Swedish and Danish marks, Serbia's dinar)

Research notes for task R-139, group "medieval Europe". Written 2026-12-20 by a Claude Code research subagent
(Claude Opus 5.5), in research mode. Nothing in the app was changed. **Derived** marks arithmetic of mine, with
its formula. Downloads are in `.cache/research/R-139/medieval-europe/` (not committed).

## Checked first: Allen and Unger

The cached currencies file (`.cache/sources/allen-unger-currencies.tab`, 123 series) has nothing medieval for any
of the four. Its nearest series: "Lisbon, Portugal Reis" 1750–1855; "Linkoping, Swedish Riksdaler" 1592–1735;
"Copenhagen, Danish Skilling" 1541–1800 (already used by `X-DKM`); "Venice, Venetian Lire" 1252–1860 (already
used by `X-XVL`). No series for Serbia, Ragusa (Dubrovnik) or any Balkan mint.

## 1. Swedish mark (mark penningar), 1277–1533

### Source

R. Edvinsson, B. Franzén and J. Söderberg, "Swedish payment systems 995–1534", ch. 3 of Edvinsson, Jacobson and
Waldenström (eds.), _Exchange rates, prices, and wages, 1277–2008_ (Historical Monetary and Financial Statistics
for Sweden I, Sveriges Riksbank, 2010), pp. 67–132.
URL: https://www.riksbank.se/globalassets/media/forskning/monetar-statistik/volym1/3.pdf (free; read as the PDF's
text layer, and the table also through its fonts; printed page = PDF page + 66). The app already cites ch. 4 of
the same book as `edvinsson-2010`.

Table A3.1, "Exchange rate of mark silver/lödig in mark penningar/örtug 1277–1541", pp. 106–113, gives for every
year 1277–1541 the assumed fineness of the silver mark, its fine silver, the rate (likely mean, likely median,
lowest and highest recorded) and "Fine silver content of mark in grams, based on exchange rate". All 265 rows are in
[../data/medieval-europe-swedish-mark.csv](../data/medieval-europe-swedish-mark.csv), with the cells printed in
italics flagged (the table's key: "Values in italics are intrapolations or guesstimates") and its marks "*" ("Cross
rates based on foreign exchange rates or prices") and "**" ("Debased coins").

Quotes (p. 106 unless stated):

- Basis (p. 76): "The graph is based on around 800 quotations stating the value of the mark penningar relative to
  the silver mark." And (p. 105): "The exchange rate series in Table A3.1, based on around 800 observations, is
  arguably one of the longest and most reliable economic series that can be produced for the Swedish medieval era."
- The silver mark's fineness (p. 76): "the assumption in the present study is that the silver mark was of 15/16
  fineness up to 1350 and then linearly decreased to 14.5/16 fineness in 1479 and to 14/16 fineness in 1524. This
  implies that the silver mark contained 197 grams fine silver in 1350, 191 grams in 1479 and 184 grams in 1524".
- Weight (p. 73): "For the 16th century, the gross weight of one silver mark (mark lödig) is generally assumed to
  have been 210.616 grams of silver, which amounted to 9/10ths of the Cologne mark (233.8 grams)."
- Trend (p. 73): "the mark penningar deteriorated relative to the silver mark during the Middle Ages, from 1:3 in
  the second half of the 13th century to 1:16 in the late 1510s."

### Value series (grams of fine silver per mark; the table's last column)

Selected years (the CSV has every year):

| Years | g per mark | Rate (marks per silver mark) | Note |
| --- | --- | --- | --- |
| 1277–1283 | 52.2 | 3.78 | italic: interpolated |
| 1284–1302 | 50.6 | 3.90 | italic |
| 1304–1350 | 39.5 to 44 (mostly 39.5–43.9) | 4.5–5 | |
| 1352 | 20.7 | 9.52 | debasement under Magnus Eriksson |
| 1353 | 14.4* | 13.70* | cross rate |
| 1355–1360 | 32.5–39.1 | 5–6 | |
| 1361–1362 | 16.2* | 12* | debasement |
| 1364–1408 | 27.6–39.5, about 30 | about 6 | |
| 1415–1460 | 20–25, about 21 | 8–8.5 | |
| 1470–1499 | 16–20 | 9–11 | |
| 1500–1519 | 11.3–15.0 | 12–16 | |
| 1521 | 8.2 | 22 | Gustav Vasa's war |
| 1522 | 5.0 | 36 | |
| 1523 | 3.6 | 50 | klipping coins |
| 1524 | 9.4 (3.6** for debased coins) | 19.25 | |
| 1525–1527 | 10.4–11.3 | 16–17.33 | |
| 1528–1541 | 9.0 | 20 | |

**Caution on the last column.** It is the table's own figure, and Figure 3.1 (p. 77) plots it. To 1349 it equals
the silver mark's fine silver divided by the mean rate, to rounding (1277: 197.56 / 3.78 = 52.3, derived, against
52.2). From 1350 it is lower than that quotient by 1–9% (1419: 193.98 / 7.25 = 26.8, derived, against 24.6; 1534:
184.3 / 20 = 9.2 against 9.0). No explanation was found in the chapter. The table's figure is proposed, since it is
what the authors publish; the integrator may want to ask the authors or read the method in ch. 2 again.

### Cross-checks

- Coin analyses (p. 75): "Brita Malmer shows that the fine silver content of the penning-coins in the early 14th
  century was 0.21 grams for group Kr H Ä I and 0.23 grams for group E H L S." At 192 penningar to the mark, 40.3
  to 44.2 g (derived, 0.21 × 192 and 0.23 × 192). The table has 39.5–43.9 for 1304–1340. Agrees.
- p. 80: "While the fine silver content of the one penning coin minted during the 1340s (ME I:2 or Th XIX) is, on
  average, 0.22 grams (implying that 1 mark penningar contained 42 grams of fine silver)". Table: 39.5 in 1340s. 6%.
- p. 75: "In 1334, 1 mark silver was set equal to 5 marks penningar, and 15 marks penningar to 160 gros tournois
  ... the relation would imply that 1 mark silver contained 192 grams fine silver in gros tournois." So 38.4 g per
  mark (derived, 192 / 5). Table for 1334: 42.8 (rate 4.61).
- Later coins ran above their silver (p. 82): the örtug of Albert's reign "Its fine silver content was 1.05 grams,
  implying that the fine silver content of 1 mark penningar had decreased to just 25 grams ... However, the
  exchange rate of the mark silver in mark penningar decreased by only around 20 per cent". So from the 1360s the
  table values the mark in silver bullion, not in the silver of its coins. That is what a unit of account needs, but
  the integrator should say so on the page.
- Join to the app: `X-SED` (the daler of account of 4 marks, Edvinsson ch. 4) starts 1534 at 28.06 g × 4 / 3.169 =
  35.4 g a daler, 8.86 g a mark (derived). Table A3.1 has 9.0 g a mark in 1534. Step 1.6%.
- Not done: a second, independent compiler (Lagerqvist, _Svenska mynt under vikingatid och medeltid_; Hildebrand,
  _Sveriges medeltid_). Not found open. The chapter itself rests on Hildebrand, Thordeman and SDhk charters, so a
  check against them would not be independent of it.

### Proposed entry

- **Id:** `X-SEM` (free in catalog.json, checked 2026-12-20). Name: "Swedish mark (mark penningar)". Aliases: mark,
  mark penningar, mark örtug, öre, örtug, penning, Sweden, Finland.
- **Years:** 1277–1533. 1277 is the table's first year; it ends the year before `X-SED`, whose aliases already
  include "Swedish mark" and "mark" (they should then move to, or be shared with, `X-SEM`).
- **Valued in:** grams of fine silver (hub XAG), the table's last column, year by year.
- **Tier:** C for years with recorded rates; D for the italic years (interpolations: 1277–1302, scattered years
  after), and for the debasement years 1352–1353, 1361–1362 and 1521–1524 (cross rates, few observations). The
  authors call the series reliable, but it rests on charters' rates for weighed silver of assumed fineness.
- **Sub-units** (p. 70): "The following relation: 1 mark = 8 öre = 24 örtug, held everywhere in Sweden. However,
  while one mark was equal to 192 Swedish pennies or penning (plural: penningar) in Svealand, in
  Götaland/Geatland/Gothland ... it equalled 384 penning"; (p. 71) "When the Swedish mainland got the same currency
  system around 1300, the Svealand system was adopted, i.e. 1 mark = 192 penning also in Götaland."
- **Link:** `X-SEM` → `X-SED`, 1534, ratio 4 (4 marks a daler). Edvinsson ch. 2, p. 28 (same book,
  https://www.riksbank.se/globalassets/media/forskning/monetar-statistik/volym1/2.pdf): "in the 1570s the daler coin
  was set equal to 4 marks ... the daler became a unit of account equal to 4 marks (see Table 2.3)". The app already
  counts the daler of account as 4 marks from 1534. Tier B.
- **Before 1277:** the table starts in 1277. Earlier, p. 73: "from 1:3 in the second half of the 13th century"; and
  Table A3.3 has the Danish (not Swedish) mark at 3 to the silver mark in 1231. Not enough for a Swedish series.

### History quotes

- Edvinsson et al., p. 73: "Due to successive debasement of the coin, the mark penningar deteriorated relative to the
  silver mark during the Middle Ages, from 1:3 in the second half of the 13th century to 1:16 in the late 1510s. As
  mentioned above, no mark coins were minted until the 16th century."
- p. 76: "From the late 13th century, the downward trend in the fine silver content of the mark penningar was
  practically continuous and particularly notable in three periods: the decades around 1300, the early 15th century
  and the early 16th century. In addition, temporary dips occurred in the 1350s, 1360s and early 1520s."
- p. 82: "During this period the örtug was struck as a coin for the first time, copying the German Witten. Earlier
  the örtug had existed only as a unit of account equal to 8 penning."
- p. 81 (picture caption): "A minted örtug from Åbo in Finland in the second half of the 14th century; it contained
  around one gram of fine silver. At that time, one örtug was a male unskilled labourer's pay for around four hours'
  work in Stockholm".

### Recommendation: add

A yearly, published, free series from the Riksbank's own history project, joining the app's daler within 2%.

## 2. Danish mark before 1541

### Sources

No yearly series was found. The best open compilation is again Edvinsson, Franzén and Söderberg (2010), ch. 3
(above), Table A3.3, "Value of mark silver and the Swedish mark in marks of other Nordic regions", pp. 117–118. It
lists Danish marks per silver mark from 1231 to 1338 (citing _Kulturhistoriskt lexikon för nordisk medeltid_
(KHL), "Myntförsämring", and Fauerholdt Jensen 1980), and rates to the Lübeck mark for 1357–1424 (citing Spufford's
_Handbook of Medieval Exchange_, 1986, p. 283, and Lundholm 1956). All rows, with my derived grams, are in
[../data/medieval-europe-danish-mark.csv](../data/medieval-europe-danish-mark.csv).

Quotes from Table A3.3 (p. 117 unless stated), as printed:

- "1231 3 Danish mark Fauerholdt Jensen (1980, p. 88)"
- "1240 2 1 mark silver = 2 Danish mark penningar [older coins] Fauerholdt Jensen (1980, p. 88)"
- "1256 3.71 Danish mark KHL, 'Myntförsämring'"; "1263- 1266 4.44 Danish mark"; "1296 6.67 (1.3-2.2) Danish
  mark"; "1298 5.33 (1-1.5) Danish mark"; "1306 8 (2) Danish mark"; "1313- 1314 10-10.67 (2) Danish mark"; "1338 10
  (2) Danish mark" (the bracketed figure is the Swedish mark in Danish marks).
- "1274- 1282 4.8 (5 in Danish weight) 1 1 mark silver Danish weight = 1.04 mark silver Swedish weight = 5 Danish
  mark = 5 Swedish mark"
- "1357 (4) (0.8) 1 Danish mark = 10 schillinge of Lübeck. We assume: 1 Swedish mark = 8 schillinge of Lübeck.
  Spufford (1986, p. 283)"
- p. 118: "1386 (4.8) (0.8) 1 Danish mark = 10 schillinge of Lübeck"; "1406 (4) (0.67) 1 Danish mark = 12 schillinge
  of Lübeck ... Spufford (1986, p. 283)"; "1424 1 Danish Witten = ½ Witten of Lübeck and 1 Danish penning = ½ lybsk
  penning, i.e. 1 mark of Lübeck = ½ Danish mark. Lundholm (1956, p. 212)" (the last words as printed; the text,
  p. 92, has it the other way: "By 1424, 1 mark of Lübeck was worth 4 marks gutnisk/tysk and 2 Danish marks", which
  must be the meaning).
- p. 118: "1480 14 1.19 1 mark lödig = 14 mark 'kung Kristians vita' = 12 mark Stockholms halvörtugar = 11.5 mark
  Stockholms örtugar. Dovring (1947, p. 197)"; "1480 13.6 ... 1 mark lödig = 13.5 mark and ½ öre 'danska vita'".
- p. 118: "1493 (13.3) 4/3 2 'danska gamla vita mark' = 1 Rhinish gulden."
- p. 118: "1539 4/3 1 Danish mark = 6 öre Hallenberg (1798, p. 150)"; "1541 0.9 1 joakimsdaler = 3 mark danskt mynt."
- Text, p. 92: "By the late 14th century, the fixed relations between various Nordic and German coins could no long be
  maintained. Other Danish coins were not as good as the sterling coins. For example, in 1386 the Danish mark was
  valued at only 0.625 marks of Lübeck and in 1406 at 0.75 marks of Lübeck."
- Coin silver, p. 91: "The Danish engelsk (sterling) minted in the late 14th and early 15th centuries had a fine
  silver content of 0.66 grams, implying that a Danish mark engelsk had the fine silver content of 42 grams (1 Danish
  mark engelsk = 16 skilling = 64 engelsk)."

### Value series (derived; grams of fine silver per Danish mark)

The 13th-century figures divide Edvinsson's silver mark of 197 g by the rate (derived, 197 / rate). The rates to
Lübeck multiply by the app's own Lübeck mark (`X-DEL`, Boerner and Volckart's LSE figures) for the nearest year
(derived). They are better carried in the app as rates to `X-DEL` than as grams.

| Years | g per mark (derived) | Basis |
| --- | --- | --- |
| 1231 | 65.7 | 3 to the silver mark |
| 1256 | 53.1 | 3.71 |
| 1263–1266 | 44.4 | 4.44 |
| 1274–1282 | 41.0 | 5 to the Danish-weight mark (1.04 × 197) |
| 1296 | 29.5 | 6.67 |
| 1298 | 37.0 | 5.33 |
| 1306 | 24.6 | 8 |
| 1313–1314 | 18.5–19.7 | 10–10.67 |
| 1338 | 19.7 | 10 |
| 1357 | 40.4 | 0.625 `X-DEL` (1350: 64.563) |
| 1386 | 33.3 | 0.625 `X-DEL` (1384: 53.216) |
| 1406 | 32.2 | 0.75 `X-DEL` (1406: 42.959) |
| 1424 | 15.7 | 0.5 `X-DEL` (1424: 31.324) |
| 1480 | 13.6–14.0 | 13.5–14 to the mark lödig of 191 g |
| 1493 | half a Rhenish gulden | rate to `X-XRG` |
| 1539 | 6.75 | 6 Swedish öre, ¾ of the Swedish mark's 9.0 g |

Notes:

- The steep fall of 1296–1338 (Erik Menved and Christoph II, the crown pawned) and the recovery under Valdemar IV
  appear in the figures. 1339–1356 has no figure.
- The coin evidence (42 g a mark in engelsk, late 1300s) is a quarter above the rate-based 33 g of 1386–1406. The
  rates are for the Danish mark in all coin then current; the engelsk was the best coin. Rates are proposed.
- 1539's 6.75 g is a quarter below the app's `X-DKM` in 1541 (8.83 g, Christiansen, 16 × 0.5519). The joakimsdaler
  at 3 Danish marks in 1541 (Table A3.3) gives about 9 g if the thaler held about 27 g (inference, not checked). So
  1541 fits `X-DKM`; 1539 is the end of the klipping years and of Christian II's debasement and is uncertain.
- The Danish Wikipedia, "Mark (møntenhed)", read 2026-12-20: "1 mark (Marck Danske) = 16 skilling = 192 penning",
  dated "siden Erik af Pommerns tid, hvor lybsk beregning blev indført", and "Oprindeligt var det kun en
  beregningsenhed, svarende til 216 gram sølv". Earlier the mark was 8 øre, 24 ørtug (the common Nordic count: ch. 3,
  p. 71, "Initially, the division into mark, örtug and penning was a common Nordic system. In the 14th century
  Denmark and Norway adopted the German system, where 1 mark = 16 skilling = 192 pennies.").

### Failed searches and inaccessible sources

- Spufford's _Handbook_ (1986), p. 283, which Edvinsson cites for the Lübeck rates: no open copy found (archive.org
  has it only for controlled lending, not used). Its table likely has more Danish rates; unverified.
- H. Christiansen's "Pages on Danish Economic History" (helmer-c.dk), the source of Allen–Unger's skilling series:
  its page "The Danish Skilling 1541 - 1873" begins in 1541; the directory is closed (403). No earlier table found.
- Two Stockholm University numismatic reports found by search (metal analyses of coins, 2016; coin circulation in
  Skåneland under Erik of Pomerania) returned 404.
- B. Poulsen, "Mønter i den senmiddelalderlige danske agrarøkonomi", _Hikuin_ (tidsskrift.dk): read; no silver
  figures for the mark.
- Not found open: G. Galster's or J. Steen Jensen's tables of Danish medieval mint standards; Danmarks Nationalbank's
  _Dansk pengehistorie_ vol. 1.

### Proposed entry

- **Id:** `X-DKP` (free). Name: "Danish mark (before 1541)", or extend `X-DKM` back (its aliases already cover the
  mark). Extending `X-DKM` from 1231 is simpler, and the unit is the same mark of account: recommended.
- **Years:** 1231–1540, with no values 1339–1356 and 1425–1479 (the app's reach rule would decide how far anchors
  carry).
- **Valued in:** grams of fine silver for 1231–1338 and 1480; a rate to `X-DEL` for 1357–1424; to `X-XRG` for 1493.
- **Tier:** D throughout (single quoted rates, often one charter each, through a secondary table). 1240's "older
  coins" figure: E, or leave out.
- **Sub-units:** 16 skilling, 192 penning (from Erik of Pomerania); before that 8 øre, 24 ørtug. Sources above.
- **Link:** none needed if `X-DKM` is extended. If a separate id: `X-DKP` → `X-DKM`, 1541, ratio 1.

### History quotes

- Edvinsson et al. (2010), p. 92, above ("By the late 14th century, the fixed relations ... could no long be
  maintained ...").
- p. 71: "Initially, the division into mark, örtug and penning was a common Nordic system. In the 14th century
  Denmark and Norway adopted the German system, where 1 mark = 16 skilling = 192 pennies."
- p. 92: "By 1424, 1 mark of Lübeck was worth 4 marks gutnisk/tysk and 2 Danish marks."

### Recommendation: add later (or add at tier D if sparse anchors are acceptable)

Sixteen dated figures over three centuries, with gaps of 18 and 55 years, all from one secondary table. Enough for
an order of value, D. A Danish mint-standard table (Galster, Steen Jensen) or Spufford's p. 283 would make it C.

## 3. Portugal before 1430: the libra of 20 soldos, 240 dinheiros

### Source

A. M. B. de M. de Castro Henriques, _State Finance, War and Redistribution in Portugal, 1249–1527_ (PhD thesis,
University of York, 2008), White Rose eTheses Online, https://etheses.whiterose.ac.uk/14207/1/508450.pdf (open
access; 338 PDF pages; printed page = PDF page − 1). His coin figures are from M. Gomes Marques, _História da
moeda medieval portuguesa_ ("HMMP"), which was not found open. Rows and derived grams are in
[../data/medieval-europe-portuguese-libra.csv](../data/medieval-europe-portuguese-libra.csv).

Quotes:

- Fig. 2, "The Portuguese Bimetallic System, 1140-1279", p. 53 ("Source: HMMP"): pure silver per dinheiro (average of
  the reign's coinages) "Afonso I 5 0.1635"; "Sancho I 2 0.095 -42%"; "Afonso II 2 0.0925 -2%"; "Sancho II 6 0.05
  -46%"; "Afonso III 2 0.066 32%" (columns: reign, coinages, pure Ag g, change).
- p. 55: "Afonso III poured abundantly into circulation his 'new pence' (dinheiros novos), whose silver content was
  fortified (0.066 g) in relation to the previous currency (0.05 g) which saw its facial value decrease accordingly."
- p. 55–56: "Afonso III adopted the 'European' system of reckoning in l. s. and d. (the equivalent of pounds,
  shillings and pence)."
- p. 56 (Section 1.3): "the recovery of the latter by king Dinis (1279-1325) was accomplished after a long period
  without changes in the silver currency."
- p. 73: the Cortes of 1372 held that the "kings of old" had bound themselves to "no more than two furnaces during
  one year and the standard was that of the dinheiro novo."
- Fig. 5, "Bullion Currency of Fernando I, 1370-2", p. 72: silver content (grams) "Dinheiro novo 0.056", "Barbuda
  1.08", "Grave 0.51", "Coroado 0.25"; pre-war "Nominal value 1.(3) d." and "gAg per s. 0.504"; first war coinage
  (July 1369 to August 1371) barbuda 20 s and grave 15 s, "gAg per s. 0.054 0.034"; post-war adjustment (April
  1371 to July 1372) 14, 7 and 5 s, "0.077 0.072 0.05"; "Final adjustment 13 Jul. 1372" 2.33, 1.16 and 0.58 s,
  "gAg per s. 0.462 0.437 0.428". Sources given: "HMMP, pp. 91-106, 169-182; Cort. Fernando, I ...; Ferro, 'Para o
  Estudo da Numaria de D. Fernando'".
- p. 161, n. 39: "The metallic contents are 4,106 g Ag per l. in 1382 and 0,085 g Ag per l. in 1401. In 1367 the
  value was 11,08 g Ag per l."
- p. 186, n. 14 (table: name, first issued, nominal value in l., Ag g at first and at last emission): "De dez soldos
  1384 0.5 2.39 0.081"; "De tres libras e meia 1398 3.5 0.318 0.198"; "Meio real cruzado 1407 1.75 0.159 0.159";
  "Branco or de dez reais 1415 35 0.796 0.254"; "Leal 1436 350 2.63 2.63" (the scan reads "De uss libras e meia" and
  "Maio real cruzado"; corrected here).
- p. 184, n. 8: "From c. 1435 the real became the standard money of account instead of the old libras which had
  became cumbersome to use for large sums, given their abrupt decadence. The real used to be a coin of half libra but
  eventually became the equivalent of 35 l."
- p. 185: "By the years 1435 and 1436, Duarte I tried to halt the degradation of the coinage by constructing a wholly
  new system comprising strong gold and silver coins (escudo and leal, respectively), bullion (the real branco) and
  fiduciary copper currency (the real preto, worth 3,5 libras). From 1435 onwards, the real (or real branco) replaced
  the libra as the money of account."

### Value series (grams of fine silver per libra; derived unless stated)

| Years | g per libra | Basis | Tier |
| --- | --- | --- | --- |
| 1248–1368 | 15.8 | dinheiro novo 0.066 g × 240 | D |
| 1367 | 11.08 (stated) | Henriques n. 39 | C |
| 1369 (pre-war) | 10.08 | 0.504 g a soldo × 20 | C |
| 1369–1371 | 0.68–1.08 | war coinage | D |
| 1371–1372 | 1.0–1.54 | after the peace | D |
| 1372–1381 | 8.6–9.2 | adjustment of 1372-07-13 | C |
| 1382 | 4.106 (stated) | Henriques n. 39 | C |
| 1384–1397 | 4.78 falling to 0.162 | real de dez soldos | C |
| 1398–1406 | 0.091 falling to 0.057 | real of 3½ libras; 1401 stated 0.085 | C |
| 1407–1414 | 0.091 | meio real cruzado | C |
| 1415–1435 | 0.0227 falling to 0.0073 | real branco of 35 libras | C |
| 1436 | 0.0075 | leal of 350 libras (real branco 0.263 g) | C |

Problems:

- **Three figures for the old standard.** 15.8 g (0.066 × 240), 11.08 g (n. 39, for 1367) and 10.08 g (Fig. 5's
  pre-war 0.504 g a soldo: the dinheiro novo of 0.056 g counted at 1⅓ dinheiros). The difference between 0.066 and
  0.056 g may be wear or a later coinage of the same type; not resolved. Proposed: 15.8 for 1248–1324 (Afonso III and
  Dinis), 11.08 for 1325–1368 at D, since n. 39 is Henriques's own figure for 1367. A reading of Gomes Marques would
  settle it.
- **The real coins' paths** within each cycle (1384–1397 etc.) are only plotted (Fig. 19–20). Only the first and
  last emissions are in the text. A straight-line fall between them is an inference.
- **The figures are bullion contents, not market rates.** Henriques notes the coins of 1414 on were partly copper
  ("from 1414 onwards payments contained little silver as copper coinage dominated", p. 199 note).

### Cross-checks

- Á. da Veiga Coimbra, "Noções de numismática ibérica (III)", _Revista de História_ (São Paulo), no. 35 (year not
  checked), p. 245, https://revistas.usp.br/revhistoria/article/download/107066/105636/189351 : "D. Duarte fêz
  cunhar em ouro os escudos; em prata os riais ou liais; em bilhão os riais brancos; em cobre os ceitis e riais
  pretos ... riais pretos também em cobre, com o valor computado em 3 1/2 libras." And (p. 242, list of João I's
  coins): "Reaes de 10 soldos", "Reaes de 3 1/2 libras", "Meios reaes cruzados de 35 soldos". The faces agree with
  Henriques (35 soldos = 1.75 libras). With Henriques's "copper coins valued at a tenth of the real branco" (p. 187),
  the real branco = 35 libras (derived, 3.5 × 10).
- **Wikipedia disagrees.** "Portuguese dinheiro" (read 2026-12-20): "a new real was introduced, known either as the
  "real of 3+1⁄2 libras" or the "real branco"" and "With a value of 70 soldos". The app's own history excerpt for
  `X-PTR` (histories.ts, from "Portuguese real") says "the real branco (equivalent to 840 dinheiros)", which is 3½
  libras. Henriques and Coimbra make 3½ libras the real of 1398 and the real preto, and the real branco ten times
  that. **The `X-PTR` excerpt should be checked**; I think Wikipedia has merged the real of 3½ libras with the real
  branco (an inference).
- Not done: a second compiler of silver per libra (Gomes Marques, HMMP; A. H. de Oliveira Marques, _Portugal na
  crise_, pp. 205–212; Pimenta Ferro, _Estudos de história monetária_). Not found open.

### Proposed entry

- **Id:** `X-PTL` (free). Name: "Portuguese libra"; aliases: libra, libras, soldo, dinheiro, dinheiros novos,
  Portugal.
- **Years:** 1248–1434. 1248 is Afonso III's accession; Henriques dates the l. s. d. reckoning to him. Earlier
  dinheiros (1139–1247) could be added at tier E if wanted. Ends 1434: the real of account from c. 1435.
- **Valued in:** grams of fine silver (XAG), as in the table above.
- **Tier:** D for the old standard and the war coinages; C from 1372 where Henriques prints the coin's silver and face.
- **Sub-units:** Wikipedia "Portuguese dinheiro": "For accounting purposes, twelve dinheiros equalled one soldo and
  twenty soldos equal one libra (pound)." Henriques p. 55–56 (l. s. d.).
- **Link:** `X-PTL` → `X-PTR`, 1435, ratio 35 (libras per real branco), tier C. Henriques p. 184 n. 8 and p. 185;
  Coimbra p. 245 for the real preto of 3½ libras. Note that `X-PTR` itself has no values between 1430 and 1688 in
  `ancient.ts` (`PEÇA_STANDARDS` starts 1688). The leal gives the real branco 0.263 g of silver in 1436 (derived,
  2.63 / 10), a starting value for `X-PTR` if wanted; and `X-PTR`'s start year should then move to 1435.

### History quotes

- Henriques, p. 185 (above): "By the years 1435 and 1436, Duarte I tried to halt the degradation of the coinage ...
  From 1435 onwards, the real (or real branco) replaced the libra as the money of account."
- Henriques, p. 184: "For numismatists and historians from the nineteenth century onwards, the reign of Joao I was
  notorious for the decay in the coinage standards. Successive, gradually poorer coins were issued depriving the
  Portuguese libra of nearly all its metallic content."
- Wikipedia, "Portuguese dinheiro": "In 1380, King Ferdinand I introduced several new coins. There were gold dobra,
  worth 6 libras, silver real worth 10 soldos and various billon denominations" (Henriques dates the real de dez
  soldos to 1384, under João I, and Fernando's coins to 1369–1372: the Wikipedia date is doubtful).

### Picture

- `File:Marabotin à l'effigie d'Alphonse III dit le Boulonnais.jpg` (CC BY-SA 3.0, cgb), the image of the Wikipedia
  article. Not viewed. Its description is of a horseman, crowned, with sword and shield: a gold morabitino type, and
  Henriques says Afonso III struck no gold, so the attribution is doubtful. Not recommended without checking.
- A dinheiro or a barbuda of Fernando I was not found: the Commons search hit its rate limit (below) and was stopped.

### Recommendation: add (tier C/D), with the user's decision on the old standard (15.8, 11.08 or 10.08 g)

Coin-by-coin silver and faces from a doctoral thesis on Gomes Marques's numismatic corpus, enough to follow the
libra's collapse from about 10 g to 0.007 g. Fills the gap before the real.

## 4. Serbia's medieval dinar

### What was found

- National Bank of Serbia, "History of money in Serbia",
  https://nbs.rs/en/novac-i-placanja/numizmatika_str/istorijat-novca/ (read 2026-12-20): "The "Serbian dinar" was
  mentioned for the first time in documents from late 1214"; "the first Serbian ruler who minted own coins is
  considered King Radoslav (1227–1234)"; "during whose rule coin minting was for the first time regulated by law, in
  1345"; "Until the fall of the Serbian Despotate under Ottoman rule in 1459, almost all Serbian medieval rulers
  minted coins". No weights or rates.
- Wikipedia, "Serbian perper" and "Medieval Serbian coinage" (read 2026-12-20): "medieval dinar nevertheless
  maintained stable value from early thirteen till the mid fourteen century when 24 dinars were exchanged for 1 gold
  coin ducat."; "In 1435 Despot of Serbia Đurađ Branković carried out monetary reform which devaluated the exchange
  rate to 35-40 dinars for 1 Venetian ducat"; "The first Serbian dinars, like many other Southern European coins,
  replicated Venetian grosso". The sentence is not tied to a footnote that was traced. Cited works (Dimitrijević 1997,
  Ivanišević 2001, Jovanović 2012, Radić 1994) were not found open.
- Dante, _Paradiso_ XIX, 139–141 (it.wikisource, "Divina Commedia/Paradiso/Canto XIX"): "E quel di Portogallo e di
  Norvegia / lì si conosceranno, e quel di Rascia / che male ha visto il conio di Vinegia." (Wikipedia's "put ... in
  Hell" is wrong: it is the _Paradiso_, among the bad kings in the eagle's book.)
- Weights (unverified, from a search summary of dealer and museum records, not a standard): single coins of Uroš I
  1.71 g, Milutin 1.77–2.1 g (Dumbarton Oaks BZC.2009.020: 2.1 g), Dušan 1.15–1.7 g; a numismatic overview's "from a
  standard of 2.17 grams down to as little as 1.2 grams". No fineness found.

### A possible valuation (not recommended yet)

As a rate to the catalogue's Venetian ducat `X-XVD`: 1/24 ducat to about 1350, 1/35 to 1/40 from 1435 (D at best).
Or by the Venetian grosso, which the early dinar copied: in `X-XVL` terms the grosso was 26–32 piccoli (task brief),
so 1 dinar ≈ 1 grosso ≈ 26/240 to 32/240 lira in the 13th century (an inference: no source found that the two
passed at par in Venice or Ragusa; the Venetian bans suggest they did not).

### Failed searches and inaccessible sources

- No open copy of Ivanišević, _Novčarstvo srednjovekovne Srbije_ (2001), Dimitrijević (1997), Jovanović, or of
  Metcalf, _Coinage of South-Eastern Europe 820–1396_.
- core.ac.uk download 304694915 (an article that, by search snippet, is on Serbian silver and Venice): a JavaScript
  and cookie check ("Enable JavaScript and cookies to continue"). Stopped there.
- Kovačević-Kojić, "On the composition and processing of precious metals mined in medieval Serbia", _Balcanica_ 45
  (2014), pp. 97–106: the doiserbia link failed (no response). It is on the metals in the Caboga accounts, by its
  abstract, not on the dinar's value. Its other hosts (balcanica.rs, dais.sanu.ac.rs) were not tried.
- Papadopoli and Venier on Venetian coins (it.wikisource): the one page fetched (_Le monete di Venezia_, p. 226)
  is on 1391–1394. The pages on the decrees against Rascian grossi were not found in the time.
- Spufford's _Handbook_ (Ragusa's rates for Serbian money): no open copy.

### Proposed entry (if added later)

- **Id:** `X-RSD` is ISO's code for today's Serbian dinar and must not be used. `X-RSM` ("medieval") is free. Name
  "Serbian dinar (medieval)"; years 1214 (first mention; NBS) or 1228 (Radoslav's coins) to 1459.
- Sub-units and multiples: the perper as 12 dinars was not found in a source read here (the task's assumption;
  unverified).

### Pictures (Commons; licences read through the API, images not viewed)

- `File:Coin of Stefan Uroš I.jpg`: CC BY-SA 4.0, PHGCOM; "Silver coin (dinar) of Serbian King Stefan Uroš I".
- `File:Stefanserbiandinar (FindID 442980).jpg`: CC BY-SA 2.0, Portable Antiquities Scheme (Northamptonshire);
  "Silver hammered dinar of Serbian Emperor [sic] Stefan Uros II Milutin, 1282-1321". A find, not a copy.
- `File:Coin of Stefan Milutin.jpg`: public domain, 250 × 250 (small).

### Recommendation: add later (too thin)

No silver weight standard or fineness from a citable source, and the only rates are Wikipedia's. Ivanišević or
Spufford's _Handbook_ would be needed.

## Pictures for Sweden and Denmark

Commons API, 2026-12-20, licences read, images not viewed:

- Sweden: `File:Swedish ortugs, from Masku coin hoard (c. 1400) - National Museum of Finland - DSC04145.JPG` (CC0,
  Daderot; museum photograph, 4320 × 3240). Also `File:Örtug, Albrekt av Mecklenburg Stockholm obverse.jpg` (CC BY-SA
  2.5, numismatik.se, 424 × 430), and Skokloster's `File:Örtug med Albrekt av Mecklenburg, 1300-tal - Skoklosters
  slott - 109332.tif` (licence not read).
- Denmark: none found. The searches for Danish and Portuguese coins were refused ("You are making too many requests
  to the API", then "Search is currently too busy") after nine searches at 2 s spacing. I stopped and waited, as the
  rules require; not resumed.

## Symbols

None sought beyond the sources read. None of the four has a symbol found in its own period's documents here.

## Summary

| Currency | Id | Years | Valued in | Tier | Recommendation |
| --- | --- | --- | --- | --- | --- |
| Swedish mark (mark penningar) | `X-SEM` | 1277–1533 | g Ag, yearly (Edvinsson et al. 2010, Table A3.1) | C; D in italic and crisis years | add |
| Danish mark before 1541 | extend `X-DKM` (or `X-DKP`) | 1231–1540 | g Ag and rates to `X-DEL`, 16 dated points | D | add later, or add at D |
| Portuguese libra | `X-PTL` | 1248–1434 | g Ag by coinage (Henriques 2008 after Gomes Marques) | C from 1372, D before | add |
| Serbian dinar (medieval) | `X-RSM` | 1214/1228–1459 | only Wikipedia's rates to the ducat | D at best | add later |

Open points for the integrator:

1. Table A3.1's last column runs 1–9% below silver ÷ rate from 1350 on; unexplained.
2. Portugal's old standard: 15.8, 11.08 or 10.08 g.
3. The app's `X-PTR` history excerpt says the real branco was 840 dinheiros (3½ libras); Henriques and Coimbra make
   it 35 libras.
4. `X-PTR` has no values 1430–1687; the leal of 1436 gives the real branco 0.263 g.
