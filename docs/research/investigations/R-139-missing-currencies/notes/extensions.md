# R-139 notes: four entries to extend back in time

Research notes for task R-139, the group of four currencies the app already has: the Burmese kyat before 1852, the
Afghan rupee before 1891, the Neapolitan ducat before 1734 and the Sicilian onza before 1735. Written 2026-12-20 by a
Claude Code research subagent, in research mode. Nothing here has been integrated.

**Derived** marks arithmetic of mine, with the formula. Downloads are in `.cache/research/R-139/extensions/` (not
committed). Book pages are the printed page numbers unless "image" is said.

## Weights used

- **Naples:** the pound of 320.759 g has 12 ounces (once) of 30 trappesi of 20 acini: 7,200 acini, so an acino is
  0.044550 g and a trappeso 0.89100 g (Liganda, already in the app as `NEAPOLITAN_ACINO`). Silver fineness is in
  twelfths ("once") and sterlini, twentieths of a twelfth (Galiani, 1915 ed., p. 139 of the text: "nell'argento dodici,
  dette «once», e sono suddivise in «sterlini»"; the twentieth is the app's own `SICILIAN_ONZA_STANDARDS` reading).
- **Sicily:** the pound of 317.368 g has 12 ounces of 30 trappesi; a trappeso has 16 cocci (Liganda; R-122) or 20
  acini (Bianchini's acini, R-122 report, addendum). So a Sicilian trappeso is 0.88158 g and an acino 0.044079 g.

## Summary

| Currency | The app now | Earlier values found | Same unit? | Recommendation |
| --- | --- | --- | --- | --- |
| Neapolitan ducat `X-ITN` | from 1734 (anchors 1734–1860) | 1442–1733 from Galiani's history of the carlino: 33.3 g falling to 19.6 g | Same: the ducat of 10 carlini, 100 grana | Extend to 1442, C (B for 1684–1733) |
| Sicilian onza `X-ITO` | from 1735 | 1531–1606 from the Sicilian pragmatic of 1531 in Bianchini: 81.2 g; 1697–1734 about 62 g | Same: the onza of 30 tarì | Extend to 1531, with a gap 1607–1696; 1466–1530 at D if wanted |
| Burmese kyat | `X-MMR` (Indian rupee) from 1852 | the kyat of flowered silver, about 13.5 g fine, with rates of 1.25 rupees (1827, 1855) | Different: a weight of bullion, not the rupee | New entry, C, about 1752–1885 |
| Afghan rupee `X-AFR` | from 1891, data only 1919–1922 (D) | Kabul rupee about 9 g in the 1830s–1890s; Durrani rupees 11.4–11.7 g; fell from 13½ to 8 annas of Indian money | Same unit, but the evidence is coin weights without fineness | Extend to about 1840 at D at most; before that too thin |

## 1. The Neapolitan ducat before 1734 (`X-ITN`)

**The app now.** `TWO_SICILIES_STANDARDS` in `scripts/data/sources/ancient.ts` begins with 1734–1783 at 19.22 g a ducat
(R-132). `history.json` `fx['X-ITN']` has four anchors, the first centred on 1758.5 with a span of 24.5, so its data
begin in 1734. The catalogue comment says "earlier ducats not yet sourced".

**The source.** Ferdinando Galiani, _Della moneta_ (2nd ed., 1780), ed. F. Nicolini (Bari, Laterza, 1915), the notes
added to the second edition. Already in the app as `galiani-1915` (R-132). Read from the copy in `.cache/books/`
(`galiani-1915.json`, page index minus 9 is the printed page). Public domain.

Quotes, with the printed page:

- p. 324, from the mint's own report: "Nell'anno 1442, regnante in questo Regno il serenissimo Alfonso primo d'Aragona,
  nella regia zecca si battevano monete de' carlini di lega antica de' carlini, istituita a tempo del serenissimo re
  Carlo primo d'Angiò ... e ogni carlino pesava trappesi quattro ed acino uno e mezzo, e si spendeva per grana dieci. I
  carlini, che furono battuti sotto Carlo secondo e Filippo quinto e che oggi corrono, pesarono trappesi due ed acini
  sei, e la lega è alquanto migliore di quell'antica; sicché, disprezzando le minuzie, può dirsi che il carlino di
  Alfonso valesse quanto diciotto grana attuali".
- p. 326: "In quel tempo [1547] i carlini di dieci grana eran di un ottavo meno pesanti di quelli che si battevano a
  tempo degli Aragonesi, giacché sappiamo dalla sopracitata relazione della nostra zecca che nell'anno 1542 si erano
  cominciati a battere del peso di trappesi tre, acini dieci e mezzo. Il carlino, adunque, ... valeva incirca sedici
  grana correnti".
- p. 333: "sotto Alfonso, primo degli Aragonesi, furono fissati al peso di quattro trappesi ed un acino e mezzo. Cosi
  restarono fino al 1510, che sotto Ferdinando il cattolico furono mancati di un acino; e quindi continuatamente, a
  misura che la proporzione tra l'oro e l'argento andava variandosi, andarono diminuendosi." And: "Fu cominciato nel
  1596 a batterne d'argento, del peso di un'oncia, trappesi tre ed acini undici".
- p. 334: "nell'anno 1684, in cui il marchese del Carpio risolvette battere i ducati, o sia scudi, non più d'oro, ma in
  grosse monete d'argento. Gli batté del peso d'un'oncia, un trappeso ... e quindici acini, con lega di un duodecimo.
  ... Tutte queste nel 1688 furono alzate d'un dieci per cento, ed indi nel 1691 d'un altro ventidue per cento: in tutto
  d'un trentadue per cento." And: "Intanto siegue a tenersi il conto in carlini, tari e ducati".
- p. 329: "La moneta d'argento, che si batteva in Napoli fin dal nuovo zeccamento fatto dal marchese del Carpio, era di
  undici once di puro a libra. Su questo piede si è battuta fino al 1735".

**Values** (all **derived**: acini × 0.044550 g × fineness × 10 carlini; series in
[../data/extensions-naples-ducat.csv](../data/extensions-naples-ducat.csv)):

| Years | Coin | Fine silver a ducat | Tier | Note |
| --- | --- | --- | --- | --- |
| 1442–1509 | carlino of 81.5 acini | 33.28 g (33.81 by Galiani's "18 grana") | C | fineness not given; 11/12 assumed |
| 1510–1541 | carlino of 80.5 acini | 32.87 g | C | the same |
| 1542–1595 | carlino of 70.5 acini | 28.79 g (30.06 by "16 grana") | C | the same |
| 1596–1683 | ducat of 671 acini | 27.40 g | D | 11/12 assumed; "continuously" lighter until 1684, so 25.9–27.4 |
| 1684–1687 | ducat of 635 acini, alloy 1/12 | 25.93 g | B | fineness stated |
| 1688–1690 | raised 10% | 23.57 g (25.93/1.10) | C | |
| 1691–1733 | raised 32% in all | 19.65 g (25.93/1.32) | B | carlini of 46 acini at 11/12 give 18.79 g |

- **Same unit, so extend.** The ducat of account was 10 carlini of 10 grana throughout ("si spendeva per grana dieci";
  "siegue a tenersi il conto in carlini, tari e ducati"). Galiani's comparisons are in the grana of his own day, the
  app's ducat. So the entry can begin in 1442 without a new id. The silver ducat coin of Ferdinand I (1472) is not
  needed: the ducat of 10 carlini was money of account from Alfonso's carlino.
- **Cross-checks.** (1) The join: 19.65 g in 1691–1733 against Liganda's 19.568 g for the pragmatic of 21 November 1749
  ("Piastre of 1.2 Ducats at 575 Neapolitan acini of 11-deniers silver (Ducat = 19'567.91mg AG fine)", liganda-itsz,
  already cached) and R-132's 19.22–19.40 g for 1734: within 0.4% and 2%. (2) Galiani's own valuations in current grana
  run 2–4% above the weights at 11/12, consistently, which fits the old alloy being near 0.93 rather than 0.917; that
  is my inference. (3) Allen and Unger's currencies file has "Naples Carlini" at 3.34 g of silver for every year
  1549–1804, source "(UnKnown)", "(ECPdb)". 3.34 g is the Aragonese carlino of 1442–1509 (3.33 g, derived above), not the
  carlino of 1549–1804, which fell from 2.88 g to 1.9 g. **Do not use that series**; it is a constant, and wrong after
  1510. (4) Sicily (§2): the Sicilian tarì of 1531 held 2.71 g and the Neapolitan carlino of 1542 2.88 g; three ducats
  made an onza by law from 1745 (Bianchini vol. 2, p. 210, in the app). 28.79 × 3 = 86.4 g against 81.2 g for the onza:
  the two kingdoms' money moved together, roughly.
- **Not checked:** the mint report itself (Galiani's p. 343 describes a book of discourses with "tre relazioni" on the
  coins struck "dall'anno 1442 fino al 1628"; its author was not identified, and it was not looked for online); Faraglia, _Storia dei prezzi in Napoli dal 1131 al 1860_ (1878), a likely second source with the
  carlino's value by period: an archive.org title search found nothing (2026-12-20). The fineness of 1442–1683.
- **Recommendation: extend `X-ITN` back to 1442.** Seven standards as in the table. Tier B for 1684–1733 (stated weight
  and fineness, and a 0.4% join to Liganda), C for 1442–1595 and 1688–1690, D for 1596–1683. The catalogue's
  `validFrom` becomes 1442 and the comment's "earlier ducats not yet sourced" goes. Picture: the app's entry has
  pictures already; an Aragonese carlino on Commons was not searched.

## 2. The Sicilian onza before 1735 (`X-ITO`)

**The app now.** `SICILIAN_ONZA_STANDARDS` begins with 1735–1820 at 57.79 g (R-122); `data-starts.ts` lists `X-ITO`, and
`history.json` `fx['X-ITO']` starts with an anchor at 1777.5, span 42.5, so data begin in 1735.

**The source.** Lodovico Bianchini, _Della storia economico-civile di Sicilia_ (Naples, 1841), vol. 1, Part 4, chapter 1:
"Sposizione di quanto riguardò le monete ... dall'epoca de' Normanni sino al 1735". Vol. 2 is in the app
(`bianchini-sicilia-v2`); vol. 1 was in `.cache/books/bianchini-sicilia-1841-v1.pdf`, text extracted with PyMuPDF.
The page-index-to-print offset is 9, checked on the image of p. 334. Public domain.

Quotes:

- p. 321: under Frederick II "un' oncia di conto in oro comprendeva trenta tari; ognuno di questi si divideva in venti
  grani". p. 320: the onza was "moneta immaginaria e di conto". (Medieval: a gold unit; see below.)
- p. 330: in 1466 "si batterono i così detti reali di Sicilia, d'oro puro. Ciascuno di essi pesava trappesi quattro ed
  acini nove e mezzo del titolo di ventiquattro carati, ed avea valore in commercio per tari dieci d'argento."
- p. 333 (the parliament of 22 March 1531, the pragmatic of 15 June and instructions of 30 July 1531): "In argento si
  disse non doversi coniare che soli tari, carlini, e mezzi carlini, e con tal proporzione che in ogni tari fossero di
  argento tre trappesi e acini sette, con bontà di undici parti di argento puro ed una di liga in ogni libbra. E qui
  vuoisi avvertire che il peso venne diminuito di tre acini e mezzo, mentre prima ogni tari costava di trappesi tre ed
  acini dieci e mezzo."
- p. 334 (image checked): "Devi però avvertire che nel 1545 la bontà dell'argento puro fu minorata in essi a dodici once
  e tre sterlini essendo il resto liga. Nel 1565 si ritornò al sistema" (p. 335) "del 1531, ma di poi nel 1609 si adottò
  di nuovo la minorazione del 1545." Also p. 334: the Venetian ducat "nel 1451 valeva sette tari, nel 1458 valse otto,
  poi insieme col trionfo di Sicilia crebbe a dieci, in seguito a quattordici, quindici, diciotto, venti, e a poco a
  poco nel 1732 giunse a ventisei."
- p. 336: a new silver coinage "sotto il Viceré Vigliena nel 1607"; its weight is not given.
- p. 339: Charles II's gold trionfi of 1697, "uguali al zecchino Veneziano da avere in commercio il corso per tari
  venticinque d'argento". Charles VI "Improntò in argento ... anche l'oncia uguale a trenta tari. Il peso di tale
  straordinaria ed incomoda moneta è di once due, trappesi ventitré e acini quattordici secondo il titolo di once dieci e
  sterlini tre di argento puro per ogni libbra." (R-122 read the same page.)

**Values** (**derived**: acini × 0.044079 g × fineness × 30 tarì; series in
[../data/extensions-sicily-onza.csv](../data/extensions-sicily-onza.csv)):

| Years | Basis | Fine silver an onza | Tier |
| --- | --- | --- | --- |
| 1466–1530 | tarì of 70.5 acini, fineness 11/12 assumed | 85.46 g | D |
| 1531–1544 | tarì of 67 acini at 11/12, by law | 81.22 g | B |
| 1545–1564 | fineness lowered; weight assumed the same | 74.94 g (if 10 once 3 sterlini) | C |
| 1565–1606 | back to 1531 | 81.22 g | C |
| 1607–1696 | a new coinage of 1607 (weight unknown); the 1545 fineness again from 1609 | gap | — |
| 1697–1734 | Charles VI's onza coin of 1674 acini at 10.15/12 | 62.41 g | C |

- **The 1545 fineness is a misprint.** "Dodici once e tre sterlini" would be finer than pure silver. The likeliest reading
  is "dieci once e tre sterlini", the fineness of 1735 (Bianchini vol. 2, p. 209, in the app). That is my inference.
- **Gold cross-check for 1697–1734.** The Venetian sequin, 3.494 g of fine gold (a figure of mine, not checked here), passed
  for 25 tarì in 1697 and 26 in 1732; Galiani (p. 333) puts gold at about fifteen times silver by his time ("è saltata ad
  essere di uno a quindici"). An onza of 30 tarì is then 4.03–4.19 g of gold, or 60.5–62.9 g of silver (**derived**),
  against 62.41 g for the onza coin. Charles VI's gold onza of 1733 (p. 339), "trappesi cinque del titolo e qualità di
  carati ventidue", is 4.04 g of gold (derived), which agrees.
- **The join at 1735.** 62.41 g to 57.79 g, a fall of 7.4%. R-122 notes Bianchini calls the coin "straordinaria" and
  treats it as no basis for earlier years. The gold cross-check supports it within 3%, so I propose it for 1697–1734 at C.
- **Medieval onza.** Until the 15th century the onza was a gold unit (30 gold tarì, 4 augustales; Frederick II's
  augustale "quarta parte dell'oncia", "carati venti e mezzo", p. 321). Bianchini gives fineness but the figures need a
  gold hub, which the app's `X-ITO` (hub XAG) does not have. The reale of 1466 makes the silver onza worth 11.84 g of
  gold (derived: 89.5 acini × 0.044079 × 3). Not proposed.
- **Second source for 1531.** None found in the time. Trasselli's works (_Note per la storia dei banchi in Sicilia_ and
  his articles on the Sicilian mint) were not reached; Cancila was not tried. So 1531 rests on Bianchini's summary of the
  pragmatic, with the Naples carlino (§1) as a rough check.
- **Recommendation: extend `X-ITO` back to 1531**, with standards for 1531–1606 and 1697–1734 and no value for
  1607–1696 (or, if the app needs continuity, hold 74.94 g from 1607 at D, which assumes the 1531 weight). 1466–1530 at D
  only if the user wants the extra years. The catalogue's `validFrom` and the `data-starts.ts` entry move with it.

## 3. The Burmese kyat before 1852 (new entry)

**The app now.** `X-MMR` "Burmese rupee" runs 1852–1951 (`older-currencies.ts`: "The Indian rupee in Burma from 1852"),
and `history.json` `fx['X-MMR']` starts in 1852 with the Indian rupee's dollar rates (1.995 rupees a dollar). That is
British Lower Burma after the annexation of Pegu. The kingdom of Ava kept the kyat until 1885. Nothing in the app
values it.

**Sources.**

- **YUL:** Henry Yule, _A Narrative of the Mission sent by the Governor-General of India to the Court of Ava in 1855_
  (London, 1858). [archive.org, narrativeofmissi00yulerich](https://archive.org/details/narrativeofmissi00yulerich).
  Public domain. Read as the archive's OCR text.
- **CRA:** John Crawfurd, _Journal of an Embassy from the Governor-General of India to the Court of Ava in the year
  1827_ (London, 1829). [archive.org, india.history.resource.35506](https://archive.org/details/india.history.resource.35506).
  Public domain. OCR text.

Quotes:

- YUL p. 258: "It is well known that the Burmese have no coinage. Silver bullion is, according to a system at once rude
  and complicated, the medium of their transactions." (Also: King Bodawpaya's coinage after Symes's mission was
  withdrawn after a few weeks; "since then the experiment has not been renewed".)
- YUL p. 259: "160 yowè are reckoned to a Kyat, or tikal." p. 144, note: "1 viss = 100 tikals in weight, or 3.6516lbs.
  avoirdupois."
- YUL p. 260: "Yowet-ni (red-leaf), or flowered silver ... is the standard currency in which accounts are kept, the
  "current money with the merchant," and which is understood to be the medium of payment when no stipulation as to the
  kind of money is made. It is that in which revenue is assessed." And: "Burney states the composition of yowet-ni at
  fifteen per cent copper to eighty-five of bau. This last, appears to be the standard." p. 259: "The purest silver
  current in Burma is called Bau. It contains three or four per cent of alloy, but not more."
- YUL p. 21, note: "The tikal averages in value somewhat more than one rupee and a quarter, or 2s. 6d."
- YUL p. 261: "Before the war of 1824 the currency of Rangoon used to be twenty-five per cent silver. After that war it
  was ten per cent silver." (Grades are named by their relation to yowet-ni.)
- CRA p. 433: "The Burmese have no coin of any one of these metals. At every payment, the money must be weighed, and
  very generally assayed ... the Kyat or Tical, and the Paiktha or Viss, being by far the most frequent. Silver may be
  considered as the standard".
- CRA p. 383 (weights): "2 Mus ... 1 Math. 4 Mat'hs ... 1 Kyat. 100 Kyats ... 1 Paiktha."
- CRA p. 91 (1826–27): rent "from three to six ticals of flowered silver, each worth about 2s. 9d. sterling".
  CRA p. 430: "100,000 ticals, or 12,500l. sterling", 2s. 6d. a tical (derived).

**Values** (**derived**):

- A kyat weighs 3.6516 lb × 453.592 g ÷ 100 = **16.56 g** (YUL). Modern references give "about 16 grams" (English
  Wikipedia, "Myanmar kyat", citing Robinson and Shaw, not read).
- Flowered silver, 85 parts bau of 96–97% to 15 of copper: 81.6–82.5% fine. A kyat of it is **13.5–13.7 g** of silver.
- **Cross-check:** Yule's "somewhat more than one rupee and a quarter": the Company's rupee of 1835 held 165 grains of
  fine silver (in the app, `ancient.ts`), 10.69 g; 1.25 rupees are 13.36 g. Within 1–2% of the assay figure. Crawfurd's
  2s. 6d. to 2s. 9d. in 1827, at the rupee's 2s., gives 1.25–1.375 rupees: the same to 10%.
- The value of a kyat of account was therefore about 13.5 g of silver in 1827–1855, tier C: the standard was "uncertain"
  even then (10 or 15 per cent copper), and lower grades circulated in the provinces.
- **Earlier years.** The kyat is a weight, and the flowered-silver standard is described the same way by Symes (1795,
  cited by Yule, not read). Holding 13.5 g back to 1752 (the Konbaung dynasty) is an inference; I would rate it D before
  1795.
- **Mindon's coins.** Yule (1855) says there was no coinage, so the kyat coins dated 1214 of the Burmese era (1852) were
  struck later. The CC0 Commons photograph
  [File:Burma (Myanmar), 1853 - 1 kyat, Mindon Min.jpg](https://commons.wikimedia.org/wiki/File:Burma_(Myanmar),_1853_-_1_kyat,_Mindon_Min.jpg)
  is described as "Sterling silver 917, weight 11.18 g": 10.25 g fine (derived), close to the rupee. English Wikipedia,
  "Myanmar kyat": "The silver kyat was equivalent to the Indian rupee, which replaced the kyat after Burma was conquered
  by the British." So the coin kyat (about 1865–1885) was a rupee, worth about four-fifths of a kyat-weight of flowered
  silver. The year the coins were first issued was not established (Robinson and Shaw not read).

**Proposed entry** (a new unit, not an extension of `X-MMR`, which is the Indian rupee):

- **id:** `X-MMS` (free; `X-MMK` is free too, but would read as the ISO `MMK`). **Name:** "Burmese kyat (silver)".
  Issuer MM, region asia, metal XAG.
- **Years:** 1752–1885, the Konbaung kingdom; the British took Mandalay in November 1885 (date to be cited).
- **Value:** 13.5 g of silver to the year coins were issued (C from 1795, D before), then the rupee's silver at 1 kyat
  = 1 rupee (C).
- **Sub-units:** CRA p. 383: 1 kyat = 4 mat = 8 mu (and 16 bai, the next weight down). Wikipedia gives the coin system,
  "16 pe, each of 4 pya, with the mu and mat worth 2 and 4 pe".
- **Link:** to `X-MMR` at 1886, ratio 1 (kyat coin = rupee, Wikipedia); tier C.
- **History quotes:** YUL p. 258 ("no coinage"), YUL p. 260 (flowered silver as money of account), CRA p. 433.
- **Picture:** the Mindon kyat above, CC0.

**Not read:** Robinson and Shaw, _The Coins and Banknotes of Burma_ (1980), in copyright and not online; Symes,
_An Account of an Embassy to the Kingdom of Ava_ (1800); Prinsep's _Useful Tables_ (1834), which Yule cites for the
Calcutta mint's assays of the indemnity silver ([archive.org, usefultablesfor00pringoog](https://archive.org/details/usefultablesfor00pringoog)
has no text layer; not OCRed for want of time). The last would give assay figures for each grade, a better tier.

**Recommendation: new entry**, C, 1795–1885 (D back to 1752 if wanted), 13.5 g of silver a kyat until the coinage, then
the rupee.

## 4. The Afghan rupee before 1891 (`X-AFR`)

**The app now.** The catalogue has `X-AFR` from 1891 to 1922 (Wikipedia: "between 1891 and 1923"), but its only value
is `AFGHAN_RUPEE_SILVER`, 1919–1922, 8.18 g at D, from the afghani's rate. `history.json` `fx['X-AFR']` has one anchor,
1920.5, span 1.5. So the data begin in 1919, not 1891.

**What was found.**

- **IGI:** _Imperial Gazetteer of India, Provincial Series: Afghanistan and Nepal_ (Calcutta, 1908), p. 41 ("Currency").
  [archive.org, in.ernet.dli.2015.206984](https://archive.org/details/in.ernet.dli.2015.206984). Public domain.
  "A mint on English lines, capable of turning out 40,000 silver coins a day, was established in Kabul in 1890-1. The old
  silver coinage of the country has been called in, and is being gradually replaced by the new issue." "The exchange
  value of the Kabuli rupee has fallen in late years from 13½ to 8 annas of Indian money". Also "2 krans = 1 rupee", and
  "the ratio between the Kabuli rupee and the Persian kran ... being as one to three" at Kandahar.
- **Coins:** the Khalili Collection, no. 5946: "Durrani silver rupi, Dar al-Saltanat Kabul 1228 AH / r.y. 5", Mahmud
  Shah's second reign (1813), "11.37g"
  ([page](https://www.khalilicollections.org/islamic-coins/5946-durrani-silver-rupi-dar-al-saltanat-kabul-1228-ah-r-y-5/),
  read 2026-12-20). A search also listed Khalili rupees of 11.67 g (Kabul 1206 AH), 11.52 g (Timur Shah, 1204 AH), 11.56 g
  (Ahmad Shah, Mashhad), 10.39 g (Mahmud Shah) and 8.98 g (Shah Shuja, Ahmadshahi, 1255 AH, 1839), and Fitzwilliam Museum
  records of Kabul rupees of the 1840s–1890s at about 9.2–9.35 g. **Unverified:** only the first page was read; the
  Fitzwilliam data site failed on its certificate. No fineness is given for any.
- **Encyclopaedia Iranica,** "Afghani": the search snippet says that in Kabul "each rupee was equal to one miskal pure
  silver or 60 paisa", in Qandahar "one-half miskal (2.3 gr.) pure silver". **Unverified:** the page returned 403 to the
  fetch, so not read. One miskal would be about 4.6 g, which does not fit 9 g coins unless the miskal meant is another.
- **Elphinstone** (1815), _An Account of the Kingdom of Caubul_: rupees at 2s. ("1500 rupees, (equal to 150l.)"), with no
  statement which rupee. **Burnes**, _Cabool_ (1842) and _Reports and Papers_ (1839): rates for Shikarpur ("the currency
  being inferior by 5½ per cent, to the Company's rupee", _Cabool_ p. 58), not for Kabul.

**Derived check.** 13½ annas of the Indian rupee (165 grains fine) are 9.02 g of silver, and 8 annas 5.35 g. A Kabul
rupee of about 9.2 g of nearly pure silver would be 13½ annas. So the 13½ annas fits the hammered coins of the 1840s–1880s;
the fall to 8 annas belongs to the 1890s ("late years" in 1908), probably with the new coinage and paper, which is my
inference and undated.

**Same unit?** Yes: the Kabuli rupee of 60 paisa, struck from Ahmad Shah (1747) at the Mughal weight (about 11.5 g) and
lighter by the 1830s (about 9 g). But no fineness or rate with a date before 1891 was read.

**Recommendation: not yet.** At most, a D anchor for about 1840–1890 at 13½ annas of the Company's rupee (9.0 g), from
the Gazetteer, if the user accepts an undated "before late years" rate; better to leave the entry's data starting in
1919 and fill 1891–1918 first (the new coinage of 1890–1891; IGI gives the fall to 8 annas). Durrani rupees of 1747–about
1810 at 11.4–11.7 g are coin weights without fineness: too thin. A follow-up task could read Masson's _Narrative of Various
Journeys_ (1842–44, archive.org has all four volumes), Burnes's _Travels into Bokhara_ vol. 2, and the British consular
and trade reports of the 1870s–1880s, for dated Kabul–Indian rupee rates.

## Searches and sources that failed

- Wikipedia's API returned a "Wikimedia Error" page for "Neapolitan ducat" and "Sicilian onza" (en) on 2026-12-20 after
  several quick requests; not retried. Italian "Ducato napoletano" redirects to the Byzantine duchy of Naples; "Oncia
  (moneta)" redirects to a disambiguation page.
- Encyclopaedia Iranica: 403 to the fetch tool. Fitzwilliam Museum data: certificate mismatch.
- archive.org title search for Faraglia's _Storia dei prezzi in Napoli_: no result.
- Prinsep's _Useful Tables_ (1834) on archive.org: no text layer.
- Burnes, _Reports and Papers_ (1839), searched for Kabul's rupee rates: only Sindh, Shikarpur and Bahawalpur rates.

## Downloads

All in `.cache/research/R-139/extensions/`: the archive.org OCR texts named by identifier, the Bianchini vol. 1 text
(`bianchini-v1.json`, `b1.txt`), the image of vol. 1 p. 334 (`b1-343.png`), and the Wikipedia wikitext files.

## Correction, 2026-12-20 (integration drafts)

The text layer of vol. 1 p. 335 reads "i6oy"; the page image reads **1609**: "ma di poi nel 1609 si adottò di nuovo la
minorazione del 1545". The quote in §2 is corrected. The recoinage of 1607 (p. 336) is a separate event; the gap still
starts in 1607, as its coins' weight is unknown. The drafts for `X-ITN`, `X-ITO` and `X-MMS` are in the session
scratchpad of Claude Code, not in the repository.
