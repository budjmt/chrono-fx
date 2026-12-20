# R-129 report: currencies still missing, the Americas and Oceania

**Superseded in part:** New France after 1717, Suriname before 1811, Texas's link and Prince Edward Island's code were settled differently on integration; see the review in
[HANDOFF.md](HANDOFF.md#review-filled-in-by-claude-code).

2026-12-19, Claude Code (Claude Opus 5.5). Every figure in §§1–7 was read on the page image, except where a line says "text layer" or "Wikipedia".
"Derived" marks arithmetic of this report ([data/derive.mjs](data/derive.mjs)).

## Headline findings

1. **Seven currencies have enough evidence to add**: Buenos Aires's paper peso, Nova Scotia's pound and dollar, Prince Edward Island's pound, New
   France's livre, Suriname's card-money guilder and the Republic of Texas's dollar.
2. None of them is covered by an existing entry. The nearest are the Canadian pound (the Canadas only), the Argentine peso from 1881 and the
   Surinamese guilder from 1940.
3. The best series is Buenos Aires's: three sources give dated prices of the gold onza or of metal from 1826 to 1875. They mostly agree, with
   three conflicts (§1).
4. Wikipedia is wrong on one point that matters. It has Prince Edward Island's pound replaced at "1 pound = 4.866 dollars". That is the pound
   sterling. The Island's own pound was $3.24 (§4).
5. Five more could follow with more work: the Peruvian, Central American, Colombian and Dominican pesos and the Curaçao piece of eight. Nothing usable
   was found for Samoa, Tahiti or French Guiana.

## Ranked list

| Rank | Currency                              | Years     | Suggested code | Evidence                                                                             | Proposal     |
| ---- | ------------------------------------- | --------- | -------------- | ------------------------------------------------------------------------------------ | ------------ |
| 1    | Nova Scotian dollar                   | 1860–1871 | `X-NSD`        | The colony's own statute, and Chalmers                                               | Full         |
| 2    | Nova Scotian pound                    | 1787–1860 | `X-NSC`        | The same; ratings of 1787, 1834, 1836 and 1842                                       | Full         |
| 3    | Buenos Aires paper peso               | 1826–1881 | `X-ARC`        | Ten yearly or dated onza prices, a check from a second book, and a fixed rate 1867–75 | Full         |
| 4    | Prince Edward Island pound            | 1785–1871 | `X-PIC`        | Chalmers, from the acts of 1785, 1849 and 1871                                       | Full         |
| 5    | New France livre ("money of the country") | 1662–1717 | `X-CAL`    | The ordinance of 1662 and the king's declaration of 1717, both printed by Shortt     | Full         |
| 6    | Suriname guilder (card money)         | 1761–1826 | `X-SRC`        | Wolbers: rates for 1811, 1816, 1821 and 1826, and the decree's conversion            | Full         |
| 7    | Republic of Texas dollar              | 1837–1845 | `X-TXD`        | Gouge: dated market values, 1837–42                                                  | Full         |
| 8    | Peruvian peso of 8 reales             | 1822–1863 | —              | US Mint assays; the link to the sol was not read                                     | Not yet      |
| 9    | Central American peso of 8 reales     | 1824–     | —              | One US Mint assay, 1824–36; its end differs in five states                           | Not yet      |
| 10   | Colombian peso of 8 reales            | 1819–1837 | —              | US Mint assays, but the silver runs from 17 to 25 g                                  | Not yet      |
| 11   | Curaçao piece of eight of account     | to 1820s  | —              | Kelly, one date; no source for its beginning or end                                  | Not yet      |
| 12   | Dominican peso                        | 1844–1905 | —              | Wikipedia and one inquiry of 1871 (text layer)                                       | Not yet      |
| 13   | Peruvian libra                        | 1898–1930 | —              | Equal to the pound sterling and to 10 soles: adds a name, not a value                | Not proposed |

## Sources found

| Key       | Source                                                                                                     | Licence       | Used for                | URL                                                           |
| --------- | ---------------------------------------------------------------------------------------------------------- | ------------- | ----------------------- | ------------------------------------------------------------- |
| Chalmers  | R. Chalmers, _A History of Currency in the British Colonies_ (1893)                                        | public domain | §§2–4                   | already in the app's source list                              |
| NS1864    | _The Revised Statutes of Nova Scotia_, third series (Halifax, 1864)                                        | public domain | §2, §3, `$`             | <https://archive.org/details/cu31924016981379>                |
| PEI1868   | _The Acts of the General Assembly of Prince Edward Island_ (1868)                                          | public domain | `£` (§4)                | <https://archive.org/details/actsgeneralasse07islagoog>       |
| Casarino  | N. Casarino, _El Banco de la Provincia de Buenos Aires en su primer centenario_ (1922)                     | public domain in the US | §1            | <https://archive.org/details/elbancodelaprovi00casauoft>      |
| Pillado   | J. Pillado, _El papel moneda argentino_ (text dated Buenos Aires, 1899)                                                | public domain | §1                      | <https://archive.org/details/el-papel-moneda-argentino-1810-1900-jorge-pillado>   |
| Mulhall   | M. G. and E. T. Mulhall, _Handbook of the River Plate_ (Buenos Aires, 1869), second page series            | public domain | §1                      | <https://archive.org/details/handbookofriverp00mulhrich>      |
| Parish    | W. Parish, _Buenos Ayres, and the Provinces of the Rio de la Plata_ (1839)                                 | public domain | check on §1             | <https://archive.org/details/buenosayresprovi00pari>          |
| Escuelas  | _Memoria del Departamento de Escuelas … de Buenos Aires … 1873_ (1874)                                     | public domain | the sign `$ m/c`        | <https://archive.org/details/memoriadeldepar00provgoog>       |
| Shortt    | A. Shortt, _Documents relating to Canadian Currency, Exchange and Finance during the French Period_ (1925) | to be checked | §5                      | <https://archive.org/details/trent_0199900041989_1>           |
| Wolbers   | J. Wolbers, _Geschiedenis van Suriname_ (Amsterdam, 1861)                                                  | public domain | §6                      | <https://archive.org/details/bub_gb_9VdVAAAAcAAJ>             |
| Gouge     | W. M. Gouge, _The Fiscal History of Texas_ (Philadelphia, 1852)                                            | public domain | §7                      | <https://archive.org/details/fiscalhisttexas00gougrich>       |
| Eckfeldt  | J. R. Eckfeldt and W. E. Du Bois, _A Manual of Gold and Silver Coins_ (Philadelphia)                       | public domain | silver pesos, "Gaps"    | <https://archive.org/details/manualofgoldsilv00eckfuoft>      |
| Kelly     | P. Kelly, _The Universal Cambist_ (1821), vol. 1                                                           | public domain | Suriname, Curaçao       | already in the app's source list                              |

Only figures and short quotations are used, so Shortt's and Casarino's status does not stand in the way.

## 1. Buenos Aires paper peso (peso moneda corriente), 1826–1881

**What it was.** Notes of the bank of the province, not payable in coin. It "circulated between 9 January 1826, and 4 November 1881", "was worth
eight reales" and "was replaced by the peso moneda nacional at the rate of 25 pesos moneda corriente = 1 peso moneda nacional" (Wikipedia,
"Argentine peso moneda corriente"). It was money in the province of Buenos Aires; the interior used silver, much of it Bolivian.

**Values.** Sources give pesos to the gold onza (doubloon). The onza is 27 g at 875 thousandths (Casarino p. 107), or £3.2264 in sovereigns'
gold (derived).

| Date       | Pesos to the onza | Per £ (derived) | Tier | Source, page  | Quote                                                                                                  |
| ---------- | ----------------- | --------------- | ---- | ------------- | ------------------------------------------------------------------------------------------------------ |
| 1826 (Feb) | 18                | 5.58            | C    | Mulhall p. 71 | "the exchange being quoted in February of that year at $18 to the doubloon, or about 44 pence to the dollar" |
| 1829 (Oct) | 108               | 33.47           | C    | Mulhall p. 71 | "In October 1829 the rate was 108 to the doubloon, or 7½ pence to the dollar"                           |
| 1836       | 118               | 36.57           | C    | Casarino p. 78 | "en el año 1836 la onza de oro valía, término medio, 118 pesos"                                        |
| 1837       | 130               | 40.29           | C    | Casarino p. 78 | "en 1837 valía 130 pesos"                                                                              |
| 1838       | 180               | 55.79           | C    | Casarino p. 78 | "en 1838 valía 180 pesos"                                                                              |
| 1839 (Nov) | 300               | 92.98           | C    | Mulhall p. 71 | "in November of the latter year the currency stood at $300"                                             |
| 1840       | 500               | 154.97          | C    | Casarino p. 78 | "en 1840 valía 500 pesos"                                                                              |
| 1844       | 200               | 61.99           | C    | Casarino p. 78 | "en 1844 valía 200 pesos"                                                                              |
| 1851       | 300               | 92.98           | C    | Casarino p. 78 | "en 1851 valía 300 pesos"                                                                              |
| 1852       | 273–286 (279.5)   | 86.63           | C    | Casarino p. 78 | "en 1852 osciló desde 273 hasta 286"                                                                   |
| 1859 (Dec) | 320 (derived)     | 99.18           | C    | Pillado p. 33 | "en 31 de Diciembre de 1859, $ 283.037.656 y la cotización del billete 2000 %"                          |
| 1867–1875  | 400               | 122.5           | B    | Mulhall p. 156 | "the sovereign being taken for $4 90c. silver, or for $122½ paper"                                     |

For the fixed rate, Pillado p. 39 gives the proposal of December 1866: the bank was "autorizado para entregar 25 pesos moneda corriente por un peso
fuerte en metálico". Mulhall p. 72 says the currency "has remained ever since at this fixed valuation of 2 pence to the paper dollar". Conversion stopped
in May 1876. At the end of 1876 the peso fuerte "bajó á menos de 30 por 1 moneda corriente, y después hasta tocar la par (25) en 1881" (Pillado p. 47). No figure is proposed for 1876–80.

**Cross-checks.** Pillado quotes paper pesos to 100 in metal. At 16 pesos fuertes to the onza:

| Date       | Pillado | As onza (derived) | Other source                         | Agreement            |
| ---------- | ------- | ----------------- | ------------------------------------ | -------------------- |
| 1826 (Jun) | 133%    | 21.3              | 18 in February (Mulhall)             | yes, as it fell      |
| 1828       | 412%    | 65.9, or 11.8d.   | "below 12d. sterling" (Parish p. 381) | yes                  |
| 1829 (Aug) | 488%    | 78.1              | 108 in October (Mulhall)             | no, 38% apart        |
| 1837 (Apr) | 800%    | 128               | 130 (Casarino)                       | yes                  |
| 1838 (Dec) | 1,041%  | 166.6             | 180 (Casarino)                       | 8% apart             |
| 1840 (Jul) | 3,023%  | 483.7             | 500 (Casarino), 570 (Mulhall's low)  | yes                  |
| 1851 (Dec) | 1,764%  | 282.2             | 300 (Casarino)                       | 6% apart             |

Parish p. 382 gives "about 7d." after the civil war, against 7.2d. for Mulhall's 108 and 6.6d. for Casarino's 118 (derived).

**Conflicts.** (a) August to October 1829, above: perhaps a real fall, and Parish supports the later level. (b) For 1845 Casarino has "principios 100 pesos y
fines 400 pesos"; Mulhall has 200 "till the close of 1845". The year is left out. (c) For 1839 Mulhall's 300 is in November and Pillado's 226 (derived) in
April; the peso was falling, so one figure for the year is rough. The gap from 1853 to 1866 has one figure only.

**Symbol.** `$ m/c`. The province's own report of 1874 prints it: "La cantidad de 1500 $ m|c con que figura la escuela" and, in a decree of 30 October
1873, "contribuyendo con 150,000 $ m|c. para la obra de la Casa Municipal" (Escuelas, archive leaves n38 and n292). The stroke is upright there.

**Picture.** [`Cinco pesos moneda corriente.jpg`](https://commons.wikimedia.org/wiki/File:Cinco_pesos_moneda_corriente.jpg): 5 pesos, dated 1 January 1869, "LA
PROVINCIA DE BUENOS AYRES … CINCO PESOS moneda corriente". Public domain, from the Archivo General de la Nación. 960 × 483, black and white. A second in colour,
`Billete "Viva la Federación" 01.jpg` (own photograph, CC BY-SA 4.0), shows several things in a case and needs a crop.

## 2. Nova Scotian pound, 1787–1860

**What it was.** Halifax currency: a pound of account of four Spanish dollars at 5 s. Legislation "began" in 1787, and the rating is older.

| Period    | Per £ sterling     | Tier | Source, page  | Quote                                                                                                              |
| --------- | ------------------ | ---- | ------------- | ------------------------------------------------------------------------------------------------------------------ |
| 1787–1833 | 1.1111 (derived: 5 s. to 4 s. 6 d.) | C | Chalmers p. 188 | "the Halifax rating of 5 s. for the Spanish dollar (taken to represent 4 s. 6 d. sterling in accordance with Newton's rating of 1717) underlies these ratings" |
| 1834–1835 | 1.25               | B    | Chalmers p. 189 | "English shilling = 1 s. 3 d. currency"                                                                             |
| 1836–1859 | 1.25               | B    | Chalmers p. 189 | the act of 1836, "formally rating the sovereign at 25 s."; repeated in 1842, "Sovereign 1 5 –" (p. 190)             |

The silver dollar's own price drifted above 5 s. after 1834: "from 5 s. 1 d. to 5 s. 3 d." (p. 190). The 1.1111 is a nominal par, not a market exchange.

**What it became.** The Nova Scotian dollar, four to the pound. The colony's statute: "The treasury notes for twenty shillings each shall hereafter be computed
at the public departments at four dollars each" (NS1864, ch. 83 §3, p. 320). Tier A.

**Symbol.** `£`. The second series of the statutes (1859) prints it in the tariff, "For every £100 of the value" (text layer only,
<https://archive.org/details/cu31924016981395>). **Picture:**
[`NOVA SCOTIA, VICTORIA, 1856 -HALFPENNY TOKEN b`](https://commons.wikimedia.org/wiki/File:NOVA_SCOTIA,_VICTORIA,_1856_-HALFPENNY_TOKEN_b_-_Flickr_-_woody1778a.jpg), the
photographer's own, CC BY-SA 2.0. Chalmers p. 191 confirms the issue: "In 1856 the Province had obtained 1,250 l. in 'pence,' and 1,250 l. in 'half-pence' from the Royal Mint".

## 3. Nova Scotian dollar, 1860–1871

**What it was.** A dollar of a fifth of a sovereign, so worth less than the Canadian. NS1864 p. 320: "The gold coin of the United Kingdom called a sovereign,
being of full weight at the rate of one pound sterling or five dollars." **5 per £ sterling, 1860–1870, tier A.** Chalmers p. 191 gives the same from the act of 1860.
Cents were struck in 1861, 1862 and 1864.

**What it became.** Canadian currency: "old debts were to be paid at the rate of 73 cents of the new Canadian currency for every 75 cents of Nova Scotia currency"
(Chalmers pp. 191–192). That is 75/73 = 1.02740 old to the new, the same as $5 to $4.86⅔ (derived). The Dominion's act of 1871 "assimilated the currency
of Nova Scotia to that of Ontario, Quebec, and New Brunswick" (p. 198). Tier B. The day, 1 July 1871, was not read.

**Symbol.** `$`: "Apples, fresh or dried, per barrel, … $1 00" (NS1864 p. 20). **Picture:**
[`NOVA SCOTIA, VICTORIA, 1861 -ONE CENT a`](https://commons.wikimedia.org/wiki/File:NOVA_SCOTIA,_VICTORIA,_1861_-ONE_CENT_a_-_Flickr_-_woody1778a.jpg) (and `b`), own photograph, CC BY-SA 2.0.

## 4. Prince Edward Island pound, 1785–1871

| Period    | Per £ sterling     | Tier | Source, page    | Quote                                                                                                                |
| --------- | ------------------ | ---- | --------------- | -------------------------------------------------------------------------------------------------------------------- |
| 1785–1824 | 1.1111 (derived)   | C    | Chalmers p. 195 | "'lawful money of this island' is defined as being 'at the rate of five shillings per Spanish milled dollar'"; "the addition of one-ninth part to the sterling" |
| 1839–1848 | 1.5                | C    | Chalmers p. 195 | "20 British shillings pass conventionally as the equivalent of 30 s. island currency"                                 |
| 1849–1871 | 1.5                | B    | Chalmers p. 196 | the act of 1849, "Sovereign ('being of full weight') 1 10 –"                                                         |

Nothing is proposed for 1825–38. Treasury notes were issued from 1825, and the pound fell from "about 24 s. before depreciation set in" to 30 s. at unstated dates.

**What it became.** The act of 1871 (34 Vict. c. 5) made "the dollar of 100 cents … the unit of account" at "$4.86 cents to the sovereign" and rated "Pound
currency – 3 24" (p. 197). By the sovereign it is $3.2444 (derived). The Island's dollar lasted until the Dominion's system was extended in 1881 and was equal to
the Canadian, so it needs no entry. The link is to `CAD`, 1871, at 1/3.24 = 0.3086 pounds to the dollar. Tier B.

**Symbol.** `£`: "For writing and posting notices, £0 2 6" (PEI1868, 31 Vict. c. 2 §6, p. 26). **Picture:** the Island cent of 1871,
[`CANADA, PRINCE EDWARD ISLAND 1871 -ONE CENT b`](https://commons.wikimedia.org/wiki/File:CANADA,_PRINCE_EDWARD_ISLAND_1871_-ONE_CENT_b_-_Flickr_-_woody1778a.jpg), CC BY-SA 2.0,
belongs to the dollar, not the pound. `½ Penny Speed the Plough (52777823294).jpg` (CC BY 2.0) is a token of the pound's time, worn and holed. The token is the right
money; its place and date rest on the Commons category.

## 5. New France livre, "money of the country", 1662–1717

**What it was.** French coins were rated a third higher in Canada than in France. Accounts and, from 1685, card money ran in this dearer livre.

- **Start.** 20 March 1662: "hereafter the silver écu shall be rated at four francs" (Shortt p. 5). In France it was 3: the editor's note has the "legal rating was
  3 livres, was increased to 4".
- **Rate.** Four livres of the country to three of France. Declaration of 5 July 1717, art. 3: "a card of four livres, money of the country, shall circulate for only two
  livres, of the same money, and shall be worth only one livre ten sols, money of France" (p. 399). Two of the country to 1½ of France is 4:3 (derived).
- **End.** The same declaration set out "to abolish in the said colony the so-called 'money of the country'" (p. 399).
- **Card money's loss.** The declaration cut the cards, not the unit, to half their face. The value below is the unit's, so it overstates a card in 1714–17.

**Value.** 4/3 to the livre tournois (`X-XLT`), tier B for 1662–1717 as an official rating. The note on p. 5 says the third "was maintained until 1717" after a
"definite re-establishment". So there was an interruption. Wikipedia has a premium of an eighth from 1664 and a third from 1680. Shortt's introduction (text layer)
calls it a quarter in practice in 1669. **Recommendation:** 4/3 at tier C for 1662–1679 and B for 1680–1717.

After 1717 the livre of Canada equalled that of France, with new cards from 1729 and a collapse in 1759–63. It is left out, since it would repeat `X-XLT` until 1759.

**Symbol.** None is proposed; Shortt prints a raised "ll" for livres, which is general French usage. **Picture:**
[`Monnaie de carte, Canada, 1714.jpg`](https://commons.wikimedia.org/wiki/File:Monnaie_de_carte,_Canada,_1714.jpg): a later watercolour copy of a 50-livre card of 1714, attributed to Henri
Beau. Public domain. It must be captioned as a copy. `New France (French Canada)-Card Money-12 livres (S107, c. 1735).jpg` is real, but of the later
livre, and comes from an auction house.

## 6. Suriname guilder (card money), 1761–1826

**What it was.** Paper, at first on playing cards, issued by the colony's court: "In de vergadering van het Hof van 19 Mei 1761 werd tot de eerste uitgifte van dit
kaartengeld besloten, namelijk voor ƒ12,000 — Surin. — 4000 stuks à ƒ3" (Wolbers p. 265).

| Date  | Surinam guilders per Dutch | Tier | Page | Quote                                                                                                                     |
| ----- | -------------------------- | ---- | ---- | ------------------------------------------------------------------------------------------------------------------------- |
| 1761– | 1                          | D    | 625  | "Een tijd lang was dit goed gegaan, daar dit kaartengeld … tegen de waarde van klinkende munt werd aangenomen"             |
| 1811  | 4 (48 to the £)            | C    | 625  | "dat ƒ48 kaartengeld gelijk stond met een pond sterling of ƒ12 dus als 4 tot 1"                                            |
| 1816  | 1.25                       | C    | 625  | "tijdens de overgave der kolonie aan Nederland de agio op het kaartengeld slechts 25 procent bedroeg, dus 1¼ Surinaamsch tot 1 Hollandsch Courant" |
| 1821  | 1.82                       | C    | 625  | "in 1821 werd de verhouding als: 182 Surinaamsch tot 100 Holl. Courant"                                                    |
| 1826  | 3.10                       | B    | 625–626 | "in 1826 als 310, ja, 327 tot 100"; from 1 January 1827 "drie honderd tien Surinaamsch tot honderd gulden Nederlandsch Courant-geld" |

**Conflicts.** For 1811 Wolbers also has ƒ45 (p. 561) and ƒ48,10, falling "in korten tijd tot ƒ25" (p. 564). Kelly (1821, p. 365) says Dutch coins "are mostly reckoned at
20 per cent. above their value in Dutch currency", which does not match 182 for 1821; it reads as an older rating. If it goes back to the 18th century, the
1 for 1761 should be 1.2. That is why it is tier D, and the recommendation is to start the values in 1811.

**What it became.** The Dutch guilder, from 1 January 1827, at 3.1 to 1 (p. 626). The old notes stayed in use at that rate until withdrawn. Tier B.

**Symbol.** `ƒ`, as printed throughout Wolbers. It is a Dutch book, not the colony's own writing, so by the project's rule it is not proposed. **Picture:**
[`Dutch Guiana-Suriname-1 Guilder (1801) card money.jpg`](<https://commons.wikimedia.org/wiki/File:Dutch_Guiana-Suriname-1_Guilder_(1801)_card_money.jpg>): both sides of a card, National Museum of
American History, public domain, 7500 pixels wide.

## 7. Republic of Texas dollar, 1837–1845

**What it was.** Treasury notes of the Republic, and exchequer bills from 1842. "The first issues of treasury notes were in November, 1837" (Gouge p. 229).

| Date             | Cents in the dollar | Per US dollar (derived) | Tier | Page | Quote                                                                                                  |
| ---------------- | ------------------- | ----------------------- | ---- | ---- | ------------------------------------------------------------------------------------------------------ |
| 1837 (Nov)       | about 100           | 1                       | C    | 229  | "these notes were kept at par with specie, or nearly at par, for several months"                       |
| 1838 (Nov)       | 80                  | 1.25                    | C    | 118  | "in November, 1838, the notes were at eighty cents in the dollar"                                      |
| 1839 (spring)    | 37½                 | 2.667                   | C    | 229  | the red backs, "When first issued, in the spring of 1839, they were worth thirty-seven and a-half cents" |
| 1841             | 12–15 (13.5)        | 7.41                    | C    | 229  | "in 1841 they were worth no more than twelve to fifteen cents"                                         |
| 1842 (exchequer) | 30                  | 3.33                    | D    | 119  | "never above fifty cents, and for a great part of the year was worth but thirty cents in the dollar"   |

In the winter of 1841–42 the red backs "fell to ten cents, to five cents, to four, to three, to two cents" (p. 229). So 1842 has two papers with very different values.
The exchequer bills are proposed as the Republic's money then.

**Conflict.** Gouge has 80 cents in November 1838 and "no more than forty cents" in January 1839. He also dates the red backs both 1838 and 1839 on p. 229; their price is
dated 1839. The 40 cents is left out.

**End.** Annexation, 1845. No rate was found at which notes became US dollars, and none for 1843–45. **No ratio link is proposed.**

**Symbol.** `$` is likely, but no Texan page was read for it. **Picture:**
[`Republic of Texas 1839 five dollar bill.jpg`](https://commons.wikimedia.org/wiki/File:Republic_of_Texas_1839_five_dollar_bill.jpg), from the Texas State Library, public domain, 504 × 216.

## Comparison with the app

| Entry   | Nearest in the app           | Difference                                                                                           |
| ------- | ---------------------------- | ---------------------------------------------------------------------------------------------------- |
| `X-ARC` | `ARM`, 1881: 1.0365 per USD  | 25 paper pesos to 1; 122.5 per £ gives 25.3 per USD at 1881's rate (derived), against 25.9 by the link |
| `X-NSC` | `X-CAP`, 1850: 1.2377 per £  | 1.25 here, 1% apart: the same rating                                                                  |
| `X-NSD` | `CAD`, 1870: 0.8690 per USD  | 5 per £ gives 0.8954, 3.0% more units, where 75/73 gives 2.7%                                         |
| `X-PIC` | `X-CAP`                      | 1.5 against 1.24 from 1839                                                                           |
| `X-CAL` | `X-HTL`, the Saint-Domingue livre | 4/3 against 3/2 to the livre tournois: the same arrangement                                     |
| `X-SRC` | `NLG`                        | 3.1 by 1826                                                                                           |
| `X-TXD` | `USD`                        | not covered at all                                                                                    |

## Gaps: not proposed

- **Peruvian peso.** Lima dollars of 1822–35 average 416 grains at 901 thousandths (Eckfeldt p. 98): 24.29 g fine (derived). Half dollars of 1835–38 were struck at 650 to 667.
  The app has the sol from 1863. The ratio, 10 reales to the sol, was not read in a source.
- **Central American peso.** "The dollars, 1824–36, average 415 grains in weight, and 896 thousandths fine; value 100.1 cents" (Eckfeldt p. 43): 24.09 g (derived). The federation
  ended about 1838 and its states' own pesos start in the app between 1850 and 1878, so the years between need a decision.
- **Colombian peso.** 1819–21: 363 grains at 730. 1835–36: 417 at 910. 1839: 356 at 680 (Eckfeldt p. 48). That is 17.17, 24.59 and 15.69 g (derived): more than one coin under one name.
- **Curaçao, St Eustatius and St Martin.** "Accounts are kept in these Islands in Pieces of Eight; that is, Piastres current of 8 Reals"; the Spanish dollar "passes for 11 Reals", and the
  piastre "is worth 3s. 5d. sterling" (Kelly p. 365). One date, and no source for its start or end.
- **Dominican peso.** Wikipedia: five to the US dollar in 1905. The paper of the 1860s fell into the hundreds to one (_Report of the Commission of Inquiry to Santo Domingo_, 1871, text layer).
- **Peruvian libra.** Equal to the sovereign and to 10 soles, both already in the app.
- **New Brunswick.** Its pound and dollar were at the Canadian rates; Chalmers pp. 192–194 covers them. An alias on `X-CAP` and `CAD` would do.

## Searched without result

Fiji's pound, Samoa and Tahiti were looked at again later: see the [handoff](HANDOFF.md), "Oceania revisited".

- **German Samoa's mark:** no source found with a rate apart from the German mark.
- **Tahiti:** the colonial yearbooks and the _Statesman's Year-Book_ read gave nothing usable.
- **French Guiana's franc:** the _Banques coloniales_ reports for 1893–94 and 1904–05 give no Cayenne exchange.
- **Fiji's dollar, 1871–73:** Chalmers pp. 292–293 has legislation only (text layer).
- **Venezuela's peso before 1872, Newfoundland's pound, British Columbia:** not followed up.
- **Buenos Aires:** no yearly table of the onza in the 1887 census of the city. Agote's volume of 1881 has exchange rates for 1873–83 (pp. 336–344), not transcribed here; they would
  fill 1876–81. The _Registro Estadístico_ of 1867 is not available as text.
- **The _Encyclopaedie van Nederlandsch West-Indië_** is lending-only on archive.org (refused, not got round).
- **Commons** has no photograph of a Central American, early Peruvian, Curaçao or Dominican peso under its obvious names.
