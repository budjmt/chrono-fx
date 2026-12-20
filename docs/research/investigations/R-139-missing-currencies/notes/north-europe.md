# R-139 notes: northern and central Europe, 1500s–1870s

Research notes for [R-139](../TASK.md), 2026-12-20, by a Claude Code research subagent (Claude Opus 5.5). Group: Hamburg's courant mark, the Bremen thaler, Swiss
cantonal money before 1799, and the Ionian Islands' obol. Nothing in the app was changed.

**Derived** marks arithmetic of mine, with its formula. One English grain is taken as 0.06479891 g, the Cologne mark as 233.856 g (the app's value), the Paris
mark as 244.752 g (4608 Paris grains). Kelly is _The Universal Cambist_ (1821), vol. 1, read from the copy in the user's cache
(`.cache/books/kelly-cambist-1821.pdf`, PDF page index given as "idx"); every Kelly quotation below was read from the page image, not only the text layer. Shaw is
_The History of Currency_ (1895), `.cache/books/shaw-1895.pdf`, already cited by the app as `shaw-1895`; quotations checked against the page image where marked.

Series: [data/north-europe-series.csv](../data/north-europe-series.csv).

## Summary

| #   | Currency                            | Proposed id                  | Recommendation                         | Key figure                                             | Tier |
| --- | ----------------------------------- | ---------------------------- | -------------------------------------- | ------------------------------------------------------ | ---- |
| 1   | Hamburg courant mark                | none: alias of `X-DEL`       | **Not a new entry**; add aliases       | 6.878 g Ag (34 to the Cologne mark), 1725–1875         | C    |
| 2   | Bremen thaler (Thaler Gold)         | `X-DEB`                      | **Add**                                | 1.20 g Au to 1856; 1.1905 g Au 1857–1872               | B    |
| 3a  | Genevan florin                      | `X-CHG`                      | **Add** (1750–1798 and 1816–1838)      | 2.079–2.143 g Ag                                       | C    |
| 3b  | Zurich gulden                       | `X-CHZ`                      | **Add later** (one standard only)      | 10.63 g Ag (22 to the Cologne mark), 18th century      | C/D  |
| 3c  | Bern livre (franc of 10 batzen)     | none: extend `CHF` back      | **Not a new entry**; note or extension | 6⅔ g Ag, the Helvetic franc's model                    | D    |
| 4   | Ionian obol, crown and pound        | none: aliases of `GBP`, `X-XSD` | **Not a new entry**; add aliases    | 1 obol coin = ½d; £1 Ionian = £1 sterling, 1825–1864   | B    |

Codes checked free in `static/data/core/catalog.json` on 2026-12-20: `X-DEB`, `X-CHG`, `X-CHZ`, `X-CHB`, `X-GRI`. The catalogue has no `X-CH*` code.

---

## 1. Hamburg's courant mark

### Finding: it is the Lübeck mark the app already has

The app's `X-DEL` "Lübeck mark" (1226–1875) is already, from 1609 on, built from Hamburg's courant figures. `scripts/data/sources/before-1800.ts` says so in each
`how`: "Hamburg’s mark is taken for Lübeck’s: the two kept one standard", and from 1725 it uses "Thirty-four marks courant to the mark of fine silver: 6.88 g".
`X-DEL` already carries the alias `mark courant`. The courant mark is therefore the same unit, and the brief's own rule applies: **an alias, not an entry.**

Sources that say the two are one money:

- Kelly, vol. 1, p. 167 (idx 212), _Hamburgh_: "The word _Lubs_ originally meant money of Lubeck, which is the same as that of Hamburgh, and the term is intended
  to distinguish this money from the Flemish denominations, and also from the money of Denmark and other neighbouring places."
- Shaw, p. 387 (idx 434), Appendix V, silver standards: "11. The Lubeck couirant (or Hamburg courant, as described above), the mark of fine silver = 11⅓ thaler,
  or 34 marks." (Text layer; "couirant" is the scan's spelling.)
- Wikipedia, "Hamburg mark" (fetched 2026-12-20, https://en.wikipedia.org/wiki/Hamburg_mark): "Lübeck ceased minting coins after 1801 but continued to use the
  same currency system as Hamburg until German unification."

### Its silver, checked

- **Standard, 1725 (or 1726) to 1875:** 34 marks to the Cologne mark of fine silver, 6.878 g (derived: 233.856 ÷ 34). The app's figure.
  - Kelly, p. 168 (idx 213): "The other coins consist of silver currency, which are the coins of the city, minted after the rate fixed by the Convention of
    Lubeck, viz: From a Cologne Mark of fine silver are coined 17 Pieces of 2 Marks … 34 … 1 …".
  - Kelly, p. 169 (idx 214): "As to currency, the Rixdollar (or more properly the 3 Marks current) in pieces coined since the year 1726, may be valued at 429
    Asen, or 318 Grains of fine silver." Derived: 318 × 0.06479891 ÷ 3 = 6.869 g to the mark, 0.14% below 6.878. **Agrees.**
- **Start of the 34-mark standard: a conflict.** Shaw (the app's source, p. 385) dates the adoption of the "Lübeck standard" at Hamburg to 1725. Wikipedia's
  "Hamburg mark" says "In 1690 it then decided to follow the standard used by Lübeck, with a tale of 1 Cologne Mark = 11⅓ thalers = 34 marks courant." Kelly's
  "coined since the year 1726" fits Shaw. Shaw is the stronger source; no change proposed. Wikipedia's 1690 may be the Holstein date Shaw gives ("This standard
  had existed in Holstein from 1693") or a slip; unverified.
- **After 1840:** Wikipedia: Prussian thalers "began to be exchanged for a higher price of 2½ marks courant, thus implying a lower tale of 35 marks courant or
  6.67 g fine silver." The app already notes this in its 1725–1875 `how`.

### Agio of banco over courant

The banco mark (`X-DEH`) and the courant mark differed by the bank's premium, the "agio":

- Kelly, p. 169 (idx 214): "This would give the proportion of banco to current as 13 to 16, or 23 1/13 for the par of the agio at the bank; this agio, however,
  fluctuates, according to the variations in the price of silver, and from other causes."
- Shaw, p. 387 (idx 434): "The Hamburg banco was, therefore, appreciated above the Hamburg courant by a matter of 22.5 per cent." (Text layer reads "22.522.5";
  the page image was not checked for this line.)
- Derived from the app's own figures: banco at 27¾ to the mark fine (8.427 g) ÷ courant at 34 (6.878 g) = 1.2252, an agio of 22.5%, as Shaw says.
- Because the app values both by their silver, the agio is already implied. Nothing to add.

### End, and link to the gold mark

The Coinage Act of 4 December 1871, § 8 (Deutsches Reichsgesetzblatt 1871, Nr. 47, p. 405; transcription on German Wikisource, "Gesetz, betreffend die
Ausprägung von Reichsgoldmünzen", https://de.wikisource.org/wiki/Gesetz,_betreffend_die_Ausprägung_von_Reichsgoldmünzen): "das Zehn-Mark-Stück zum Werthe von 3⅓
Thalern oder 5 Fl. 50 Kr. süddeutscher Währung, 8 Mark 5⅓ Schilling lübischer und hamburgischer Kurant-Währung, 3 1/93 Thaler Gold bremer Rechnung". Derived:
10 ÷ (8 + 5⅓⁄16) = 1.2 gold marks to the courant mark. Wikipedia's "Hamburg mark" gives the same for the exchange of 1875: "at a rate of 1.20 marks of the new
imperial currency for every mark courant." Derived: lineage ratio (old per new) = 1 ÷ 1.2 = 0.8333 courant marks per gold mark.

The app already has `X-DEL` → `X-DEG`, 1875, ratio 2.5⁄3 = 0.8333, tier D (`lineage.ts`, line 3788), derived from Prussian thalers passing at 2½ marks courant.
The statute gives the same ratio directly. **Propose: keep the ratio, raise the tier to A, and cite § 8 of the 1871 act** (and, for the 1875 exchange,
Wikipedia's "1.20 marks … for every mark courant", whose own source was not traced).

### Recommendation

Not a new entry. Add aliases to `X-DEL`: `Hamburg mark courant`, `Mark Courant`, `Hamburger Courant`, `courant mark`, `Kurantmark`, `mark lübsch`. Consider a
line in `X-DEL`'s page saying it is also Hamburg's courant mark, with Kelly p. 167's quotation. The 1871 statute is a better source for the 1875 link than any
now cited, if the link is missing.

Picture: `X-DEL` has one (Lübeck 48 schilling, 1752). An alternative showing Hamburg's courant, not looked at in full: `File:IIII Schilling Hamburg Current 1728.jpg`
(CC BY-SA 3.0, by Trinitrix; its description: "In 1725 the Hamburg government decided to introduce a new currency. 34 Mark Krurant coins were to be st[ruck]…").

Side observation, not this task's: `X-DEL`'s standards have gaps in 1563–1608 and 1623–1666 (between the entries for 1539–1562, 1609–1622 and 1667–1689).

---

## 2. The Bremen thaler (Thaler Gold)

### What it was

Bremen's unit of account from about 1745–1750 until 1872: a fifth of a gold pistole (louis d'or, Friedrich d'or), 72 grote of 5 schwaren. Bremen was the one
German state on a gold unit before 1871. Its silver coins were tokens that floated against it.

### Proposed entry

- **id:** `X-DEB` (free). **Name:** Bremen thaler (Thaler Gold). **Aliases:** Thaler Gold, Taler Gold, Bremer Taler, thaler gold bremer Rechnung, Louis d'or
  thaler, Rixdollar (Bremen), grote, Bremen. **Issuer:** DE (Bremen).
- **Years:** 1750–1872. Start: German Wikipedia "Taler Gold" (fetched 2026-12-20): "Etwa gegen 1745–1750 bürgerte sich in Bremen daher der Louisdor als allgemein
  akzeptierte Währung ein". English Wikipedia "Bremen thaler" says "from the 1750s". End: "Der Taler Gold galt durch Gesetz vom 30. April 1872 per 1. Juli 1872
  nicht mehr als gesetzliches Zahlungsmittel." (de.wikipedia "Taler Gold"). English Wikipedia says "until 1873". The statute date is the better one: end 1872.
  Before about 1750 Bremen reckoned in the silver Reichsthaler (`X-DEI` covers it).
- **Valued in:** XAU, grams of fine gold per thaler.

### Series

| Years     | g Au   | Tier | Source, quote, page                                                                                                                                                                                                                                                                                                 |
| --------- | ------ | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1750–1856 | 1.20   | B    | Kelly, vol. 1, p. 49 (idx 94), read from the image: "The Bremen Rixdollar in gold, is equivalent to 25 German Asen, or 18½ English Grains of fine gold; and the Rixdollar current to 364 Asen, or 270 English Grains of fine silver." Derived: 18.5 × 0.06479891 = 1.1988 g.                                    |
| 1857–1872 | 1.1905 | A    | Coinage Act of 1871, § 8 (Reichsgesetzblatt 1871, p. 405): the 10-mark piece "zum Werthe von … 3 1/93 Thaler Gold bremer Rechnung"; § 1: "aus Einem Pfunde feinen Goldes 139½ Stück". Derived: (500 ÷ 139.5) ÷ (3 + 1/93) = 3.5842 ÷ 3.01075 = 1.1905 g. Wikipedia dates this value to Bremen's 1863 rating (below). |

Cross-checks:

- Shaw, p. 388 (idx 435), read from the image: "The _Pistole_ standard (_Friedrichs d'or, August d'or, Wilhelms d'or, Carls d'or_, or generally, _Louis d'or_),
  mostly in the Northern States of Denmark, mostly 35⅙ to the mark, 21⅔ carats fine … In Bremen this was the legal currency, the _louis d'or_ being taken at 5
  thalers at 72 groot, each groot at 5 schwaren." Derived: 233.856 ÷ 35⅙ × (21⅔ ÷ 24) ÷ 5 = 1.2007 g. **Agrees with Kelly within 0.2%.**
- Wikipedia, "Bremen thaler" (fetched 2026-12-20, https://en.wikipedia.org/wiki/Bremen_thaler): "Bremen accepted the gold standard at 5 Thaler Gold to the
  6.0-gram pistole" (1.20 g), and "In 1863 Bremen valued the German gold krone, containing 10 grams of fine gold, at 8.4 Thalers, hence an equivalence of 1 4⁄21
  grams of fine gold to the Thaler." (The extract prints "14⁄21"; 10 ÷ 8.4 = 1.1905, so it is 1 4⁄21.) The krone dates from the Vienna treaty of 1857; when
  Bremen first rated it at 8.4 is not established, so the break is put at 1857 and should be checked. The step is 0.8%, so the choice matters little.
- Kelly also: "Rixdollars are generally reckoned at 5 for a Louis d'or" (p. 48, idx 93, text layer) and "Bills of exchange are commonly paid in Brunswick Carl
  d'ors, reckoned at 5 Rixdollars" (p. 49, image).

Tier B for 1750–1856: a unit of account defined by a coin, with two independent period sources agreeing; the pistoles in use varied a little ("though with
considerable variations", Shaw). Tier A for 1857–1872 from the statute's conversion.

### Sub-units

1 thaler = 72 grote = 360 schwaren. Kelly p. 48 (idx 93, text layer, checked against the content of p. 49): "Accounts are kept here in Thalers or Rixdollars, of
72 Grotes; the Grote being divided into 5 Swares current." de.wikipedia "Taler Gold": "Es galt 1 Taler Gold = 72 Grote = 360 Schwaren."

### Links

- Predecessor: `X-DEI` Reichsthaler, about 1750. No fixed ratio: the change was from silver to gold. Wikipedia: "Bremen initially responded to the emergence of
  the Thaler Gold in 1740 by lowering their thaler's standard to 2⁄3rd the Reichsthaler specie coin". Informational link only.
- Successor: `X-DEG` German gold mark, 1872-07-01 (the statute's effect; Wikipedia gives 1873), ratio **0.30108 thalers per mark** (derived: 3 1/93 ÷ 10), tier
  A, from § 8 of the 1871 act. Wikipedia: "an exact conversion was carried out with 1 Thaler = 3+9⁄28 mark" (3.3214 marks; 1 ÷ 3.3214 = 0.30108, agrees).

### History quotations (for its page)

1. de.wikipedia "Taler Gold": "Bremen war im 18. und 19. Jahrhundert das einzige Gebiet innerhalb des Heiligen Römischen Reichs bzw. des Deutschen Bundes, in dem
   bereits vor 1872 ein Goldstandard galt."
2. de.wikipedia "Taler Gold": "Tatsächlich in Gold geprägte Taler Gold wurden als offizielle Währungsmünzen in Bremen nie ausgegeben."
3. en.wikipedia "Bremen thaler": "French and North German gold pistoles were easily available and of stable quality & value. Hence Bremen accepted the gold
   standard at 5 Thaler Gold to the 6.0-gram pistole, and retained it until 1873 even after the other North German states switched to the Conventionsthaler."

### Picture

`File:Thaler gold 1865 obverse.jpg` (CC BY-SA 4.0, by Ibidem, "Thaler gold Bremen 1865 obverse. Coin from my collection"). **Looked at:** a silver coin, arms of
Bremen with lions, legend "FREIE HANSESTADT BREMEN", "EIN THALER GOLD". A period original, not a copy. Reverse: `File:Thaler gold 1865 reverse.jpg` (same
licence). Alternatives in Commons "Category:Thaler Gold", not looked at: `File:1 Bremen gold thaler 1871 obverse.jpg` (CC0), `File:Bremen 1 taler gold 1863
vorn.png`. Note for the caption: these are silver coins denominated in the gold unit.

### Symbol

None found written in period documents. The coins spell out "THALER GOLD". Kelly writes "Rixdollars".

### Recommendation: add

Two agreeing period sources and a statute; a clear start and end; a statute link to the gold mark. Fills a real gap: Bremen is the one Hanseatic city the app
lacks.

---

## 3. Swiss cantonal money before 1799

The app's `CHF` begins in 1799 with the Helvetic franc, 6⅔ g, "modelled on the Bern livre of a quarter écu" (`ancient.ts`, `HELVETIC_FRANC`), and the 1799 link
`X-XLT` → `CHF` notes that "none of the cantonal units is in the catalogue".

### Sources tried

- **Allen–Unger currencies file** (`.cache/sources/allen-unger-currencies.tab`, read as CSV, Latin-1): 123 series; none for Zurich, Bern, Basel, Geneva or any
  Swiss city. Also none for Hamburg or Bremen.
- **Körner, Furrer and Bartlome, _Währungen und Sortenkurse in der Schweiz 1600–1799_ (2001)**, the standard work: not available to me. Unread lead.
- **HLS (Historisches Lexikon der Schweiz):** the articles on Gulden, Pfund and Schilling (hls-dhs-dss.ch/de/articles/013675, 013670, 013672, seen only as search
  snippets) give the systems (the gulden later "zwei Pfund entsprach, also 40 Schilling") but no silver contents. Article 013680, fetched, is "Dukaton", not Gulden.
- **"Zeitschrift für schweizerische Statistik" 1878, IV, 2** (sgvs.ch PDF found by search, said to treat the Zurich gulden): the URL now redirects to the
  society's home page (HTTP 301 to sses.swiss). Failed.
- **Liganda:** has a Geneva page (below) but no pages for Zurich, Bern or Basel before 1799.
- **Shaw:** no Swiss standards beyond mentions of Swiss thalers in the 16th century.

### 3a. Genevan florin — add

- **id:** `X-CHG` (free). **Name:** Genevan florin. **Aliases:** florin de Genève, livre courante, sol de florin, patagon, Geneva. **Issuer:** CH (Geneva).
- **Years:** 1750–1798 and 1816–1838. Geneva reckoned in florins of 12 sols long before 1750, but no silver figure for earlier years was found. In 1798–1815
  Geneva was French (French franc). From 1839 it used the Genevan franc, equal to the French franc, then the Swiss franc from 1851.
- **Valued in:** XAG.

| Years     | g Ag  | Tier | Source                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| --------- | ----- | ---- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1750–1798 | 2.138 | C    | Kelly, vol. 1, pp. 152–153 (idx 197–198), from the images: "The Ecu or Patagon, which is sometimes used in accounts, is a real coin worth 3 Livres, or 10½ Florins." and "the Ecu, 346½ English Grains of fine silver". Derived: 346.5 × 0.06479891 ÷ 10.5 = 2.138 g. Kelly describes Geneva's money as of 1821, but in the pre-1798 terms ("When Geneva was united to France, in 1803 [sic], the French system … was introduced"); Liganda says 1816 restored "the pre-Napoleonic standard". |
| 1816–1838 | 2.079 | B    | Liganda, Geneva, currency units (https://liganda.ch/ligmohi/CHGE_ccyunit.html, fetched 2026-12-20): "Florin: 2'079.06mg" and "Genevan Livre of 3½ Florins at 137 Parisian grains of fine silver", from the law of 1816-03-21. Derived check: 137 × (244.752 ÷ 4608) ÷ 3.5 = 2.079 g.                                                                                                                                                                                                                               |

Cross-checks:

- Liganda, same page, the decimal law: "Law on the adoption of a decimal currency in the French silver standard; effective 01.01.1839", with the transition "10 :
  21" (10 francs for 21 florins). Derived: 4.5 g ÷ 2.1 = 2.143 g, **within 0.2% of Kelly's 2.138** and 3% above Liganda's 1816 figure.
- Liganda, 1816 ratings: "4 Swiss Francs = 12⅔ Genevan Florins; 5 French Francs = 10⅚ Genevan Florins". Derived: 22.5 g ÷ 10⅚ = 2.077 g a florin. **Agrees with
  Liganda's 2.079.**
- Kelly, p. 152: "1 Livre equals 3½ Florins; and consequently 1 Florin is worth 2⁄7 of a Livre … also 10 Sous current equal 21 Sous of a Florin."

So two figures, 2.08 and 2.14 g, 3% apart: the legal standard and the coin in use. Recommend 2.14 for 1750–1798 (Kelly, the écu actually used) and 2.08 for
1816–1838 (the law), or 2.11 throughout with a ±1.5% range, at the integrator's choice.

- **Sub-units:** 1 florin = 12 sols = 144 deniers. Liganda: "Florin / 12 Sols / 12 Deniers". Kelly p. 152: "Florins, each consisting of 12 Sous or Sols, and each
  Sol of 4 Quarts, or 12 Deniers." Also the livre courante of 3½ florins (20 sols courants).
- **Links:** successor `CHF` 1839, 2.1 florins per franc (Liganda's "10 : 21"; strictly to the Genevan franc, which became the Swiss franc 1:1 in 1851). Tier B.
  Note: the app's `CHF` for 1804–1849 is valued at 6⅔ g, which does not fit Geneva (Geneva "did never adopt the Swiss currency of 1804", Liganda), so the link
  must be informational, each side converting by its own silver. Predecessor for 1798–1815: none in the catalogue for Geneva; the French franc covers the gap.
- **History quotations:**
  1. Liganda, Geneva overview: "Geneva's accounting system of the 18th century was based on the silver Florin with the Thaler at 12¾ Florins as the principal coin."
  2. Liganda: "As the Swiss constitution of that time did not foresee a common monetary standard, Geneva did not adopt the Swiss Franc as accounting unit but
     restored the Genevan Florin in the pre-Napoleonic standard."
  3. Kelly, p. 152: "merchants and bankers carry on foreign trade and the business of exchange in Livres of 20 Sols, or 240 Deniers, which is called _current
     money_; but shopkeepers and other local traders mostly keep their accounts in Florins".
  - Note the inconsistency: Liganda's "Thaler at 12¾ Florins" against Kelly's écu at 10½ florins. They are different coins (a heavier thaler and the 3-livre
    écu, "patagon"); not resolved.
- **Picture:** not found. Commons search returned "Search is currently too busy" and empty responses on 2026-12-20 for Geneva and Zurich queries. Search again
  (Category:Coins of Geneva, or "Genève écu 17…").
- **Symbol:** none found.
- **Recommendation: add**, for 1750–1798 and 1816–1838, tier C and B. It extends the app to Switzerland's one canton with its own money after 1803 and gives a
  pre-1799 Swiss unit. Before adding, try Demole, _Histoire monétaire de Genève de 1792 à 1848_ (cited by Liganda; unread), for the 18th-century standard's date.

### 3b. Zurich gulden — add later

- **id:** `X-CHZ` (free). Gulden of 40 schilling, 60 kreuzer, 16 batzen.
- **Figure, 18th century:** 1/22 of the Cologne mark of fine silver, 10.63 g (derived: 233.856 ÷ 22).
  - Kelly, vol. 1, p. 375 (idx 420), from the image: "The Ecus and half Ecus or Florins are to be 13⅓ Loths (or 10⁄12) fine; and 11 Ecus are to contain a Cologne
    Mark of fine silver." and "Thus the Florin, Zurich currency, contains 164 English Grains of fine silver". Derived: 164 × 0.06479891 = 10.627 g.
  - Wikipedia, "Zürich thaler" (fetched 2026-12-20): "The currency used in the 18th century was a thaler worth 1⁄11 of a Cologne mark and a gulden worth 1⁄22 of
    a Cologne mark. The Gulden was divided into 40 schilling or 60 kreuzer." **Agrees with Kelly.**
  - Kelly, p. 374 (idx 419), the rating before a rise: "the French Ecu of 6 Livres was reckoned at 2 Florins 26¼ Creutzers, and it has been raised to 2½
    Florins." Derived with the écu's 27.03 g of fine silver (the app's or a standard figure; not re-sourced here): 11.09 g before the rise, 10.81 g after. So the
    currency in use was within about 4% of the 22-gulden standard.
- **Why later:** only one standard, without a start date. Zurich reckoned in gulden from about 1510 (HLS snippet: "Zürich begann um 1510 mit einer eigenen
  Prägung"); the 16th–17th-century values need Körner–Furrer–Bartlome or the Zurich mint ordinances. With only the 18th century, an entry would be tier C for
  perhaps 1760–1798 and nothing earlier. Sub-units, Kelly p. 374: "Accounts are kept here in Florins of 60 Creutzers, or 480 Hellers; or in Florins of 40
  Shillings. The Florin is also divided into 16 Batzen, or 240 Angsters."
- **Link if added:** successor `CHF` 1850 (federal franc) at the federal conversion rate, which was not looked up; 1799–1849 Zurich kept its gulden alongside the
  Helvetic and cantonal francs (Kelly p. 374: "All public accounts relating to the general concerns of the Diet are kept in Swiss Livres of 10 Batzen").
- **Picture:** not looked for (Commons throttled).

### 3c. Bern livre (franc of 10 batzen) — not a new entry

- The app's Helvetic franc already is the Bern livre: "modelled on the Bern livre worth 1⁄4 the écu" (Wikipedia "Swiss franc", cited in `lineage.ts`), 6⅔ g.
- Kelly, vol. 1, p. 38 (idx 83), from the image: "In this city and canton, accounts are kept in different ways; viz. in Livres, of 20 Sous, the Sou of 12 Deniers;
  in Livres or Francs, of 10 Batzes, or 40 Creutzers; and in Crowns of 25 Batzes, or 100 Creutzers." and "a Livre or Franc, 10 Batzes; a Pfund, 7½ Batzes, or 15
  Sous". So the Bern crown (krone) was 2½ livres and the pfund ¾ livre.
- Basel used the same livre: Wikipedia, "Basel thaler" (fetched 2026-12-20): "Basel's basic currency unit was the livre (later franc or frank), divided into 10
  batzen or 40 kreuzer. It was worth 1⁄4th the French silver écu or 6.67 g fine silver."
- **Recommendation:** rather than an entry, extend `CHF`'s first standard back from 1799 to about 1760 at tier D, with aliases `Bern livre`, `Bernese krone` (2.5
  livres), `Basel livre`, `batzen`; or leave it. The start date of the quarter-écu livre at Bern is not established (the écu of 6 livres dates from 1726), so any
  extension is rough. Not recommended as a separate currency.

---

## 4. The Ionian Islands: obol, crown and pound, 1819–1864

### What the money was

Three regimes, per Liganda (Ionian Islands, currency units, https://liganda.ch/ligmohi/GRIO_ccyunit.html, fetched 2026-12-20), which cites S. Gardiakos and N. G.
Moshonas:

1. **1762–1820, the Ionian thaler** (Venetian tallero): "Thaler: 23'526.72mg AG fine". Subdivided into 240 gazette.
2. **1820–1825, the Spanish dollar** as unit ("Distilo", "Kolona") of 100 obols: "Government decree on the adoption of the Spanish Dollar as unit of account,
   referred to as "Distilo"; effective immediately" (1820-06-30), and the copper "2, 1, ½ Obol by the Royal Mint (London), based on a rating of Spanish Dollar =
   100 Obols". Liganda's silver: "Thaler: 24'433.04mg AG fine", the Spanish dollar.
3. **1825–1864, sterling:** "Currency law [No. 53] on the adoption of the British Crown of 5 Shillings Sterling in silver as base coin" (1825-06-04), and
   "Currency law [No. 53] on the adoption of the Sterling accounting in Pound ("Lira")" (1827-03-15). Valuation: "Fixed rate against British Pound with legal tender
   status restricted to silver coinage". Ionian Bank notes from 1840 "denominated in Pounds / "Lirai" (= 2'400 Obols) and Spanish Dollars / "Kolonata" (= 520
   Obols)".

Kelly, vol. 1, p. 371 (idx 416, text layer, the _Zante_ article covering all the islands), for the 1820s regime: "Accounts are kept in the Ionian Islands in
Dollars of 100 Cents or Oboli." and "The Cent is equal to an English Halfpenny nearly." (Not checked against the image.)

### The obol: a naming tangle

- Wikipedia, "Ionian obol" (fetched 2026-12-20): "Until 1834, 1 obol = 4 lepta (singular lepton), after which 1 obol = 5 lepta. Throughout its existence, the obol
  was equal to a British half penny (therefore, £1 sterling = 480 oboli)."
- Liganda counts 2,400 "obols" to the pound (a tenth of a penny) and notes: "Crown / 60 Pence / 10 Obols (Note: The "Obol" is incorrectly referred to as
  "Lepto")". Its tenth-penny unit is Wikipedia's lepton (5 to the halfpenny obol). The two agree in value once the names are matched: obol coin = ½d; lepton =
  ⅒d. The silver "30 lepta" piece of 1834 = 3d (Liganda: "subsidiary coins of 3 Pence (= 30 Obols) in silver").
- In 1820–1825 the obol was 1/100 of the Spanish dollar; from 1825 the dollar was rated at 52 pence = 104 halfpenny obols (Liganda: "Rating of the Spanish
  Dollar at 52 Pence = 520 Obols", in tenth-pence). So the obol was "nearly" a halfpenny until 1825 (Kelly) and exactly one after.

### Proposed treatment: aliases, not an entry

The Ionian pound was sterling at par, legally, from 1825; the obol was a halfpenny. A separate entry would carry no information the app lacks. Proposed:

- Add to `GBP` the aliases `Ionian pound`, `lira (Ionian)`, `Ionian crown`, `obol (Ionian)`, `oboli`, `Ionian Islands`, for 1825–1864.
- Add to `X-XSD` (Spanish dollar) the aliases `distilo`, `kolonato`, `colonnato (Ionian)`, for 1820–1825.
- If the app wants a page for it, an entry `X-GRI` "Ionian obol" hubbed to `GBP` at 0.5⁄240 = 0.0020833 pounds per obol (derived: ½d ÷ 240d), 1825–1864,
  tier B, with 1820–1825 at 1/100 of `X-XSD`, tier B. Not recommended over aliases.

### Link to the Greek drachma

- Wikipedia, "Ionian obol": "The obol was issued by the British and was replaced by the Greek drachma when the Ionian Islands were given to Greece, at a rate of 1
  drachma = 20 oboli." **Doubtful:** 20 halfpenny obols = 10d, while the drachma of the time was worth about 8½d (derived, inference: the drachma of 1832–1867
  at 4.029 g of fine silver = 0.895 franc of 4.5 g; at £1 = 25.22 francs, 0.895 ÷ 25.22 × 240d = 8.5d; the drachma's silver is from memory of the 1833 law, not
  re-sourced here — check against `X-GRR`'s data). No primary source found for the 1864 rate. Liganda: "01.06.1864: Integration into Greece and start of issuance of Greeek coins and banknotes -
  30.06.1870: Demonetization of the British and Ionian currency, as well as the Spanish Dollars."
- So no ratio is proposed for `GBP` (Ionian) → `X-GRR`. An informational regional link, 1864-06-01, without a rate, is all the evidence supports. The decree
  would be in the Greek government gazette of 1864 or _British and Foreign State Papers_; not searched.

### History quotations

1. Liganda, overview: "In 1825, the government decreed the transition to Sterling accounting. Since island economy was based on silver, the golden Sovereign was
   unfit to serve as base for the currency."
2. Liganda: "British silver and copper coins were made current but could not displace the Spanish Dollar."
3. Chalmers, _A History of Currency in the British Colonies_ (1893), p. 317 (`.cache/books/chalmers-1893.pdf`, idx 328, text layer), quoting an 1844 report
   from Malta: "All Mexican dollars are still current in the Ionian Islands at the rate of 4 s. 4 d., and find an equal value in Greece." Chalmers has no chapter
   on the islands, which were a protectorate, not a colony.

### Picture

`File:1 obol, Ionian Islands, 1819.jpg` (CC BY-SA 3.0; "Engraver: W.Wyon / British colonial administration"). **Looked at:** copper coin, Britannia seated,
"BRITANNIA"; reverse the lion of St Mark, "ΙΟΝΙΚΟΝ ΚΡΑΤΟΣ", "1819". A period original. Alternative, not looked at: `File:30 oboli, Ionian Islands, 1862.jpg`
(CC BY-SA 3.0; its title's "oboli" is the lepta tangle above).

### Symbol

None found in period documents.

### Recommendation: not a new entry

Aliases to `GBP` and `X-XSD`, as above. The money was sterling or the Spanish dollar under local names.

---

## Failed searches and inaccessible sources

- Allen–Unger currencies file: no Swiss, Hamburg, Bremen or Ionian series.
- Körner, Furrer and Bartlome (2001), Demole (Geneva), Gardiakos and Moshonas (Ionian), Soetbeer (Hamburg, Bremen): not read.
- sgvs.ch 1878 PDF: redirects to the society's home page.
- HLS article 013680 is "Dukaton", not "Gulden". The Gulden, Pfund and Schilling articles were seen only as search snippets.
- Commons search: "cirrussearch-too-busy-error" and empty responses on 2026-12-20 for Bremen, Ionian, Zurich and Geneva queries; category listings worked for
  Bremen. Zurich and Geneva pictures not found.
- No primary source for the 1864 obol–drachma rate.
- German Wikipedia "Bremer Taler" does not exist; the article is "Taler Gold".
