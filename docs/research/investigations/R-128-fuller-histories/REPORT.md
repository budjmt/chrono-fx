# R-128: Fuller histories for the next 57 currencies (report, 2026-12-19)

For ChronoFX, task [R-128](../../BACKLOG.md#r-128). Researched and integrated by Claude Code (Opus 5.5) the same day. It follows
[R-118](../R-118-fuller-histories/REPORT.md).

## Answer

All 57 currencies now have passages of their own, quoted from a source, shown before the article's opening. Together their text grows from
33,623 characters to 80,058. The shortest is now the Timorese escudo (912), then the Argentine peso ley (993).

The passages are in `scripts/data/sources/histories.ts`. They are the sources' words; none are written for the app.
`pnpm data:citations` checks each against its source, except one sentence of Lemkin's on the Serbian dinar, which R-095 read by hand.

## Lengths

Characters of text in the currency's details. "Before" is the article's opening, which was all they had. "After" adds the passages.

| Code | Currency | Before | After | Sources of the passages |
| ---- | -------- | ------ | ----- | ----------------------- |
| KWD | Kuwaiti Dinar | 405 | 1545 | Central Bank of Kuwait, “First Issue”; Wikipedia, “Kuwaiti dinar”; Central Bank of Kuwait, Exchange Rate Policy |
| SVC | Salvadoran Colón | 406 | 1459 | Wikipedia, “Salvadoran colón”; El Salvador, Decreto 201 (Ley de Integración Monetaria), p. 2 |
| ARM | Argentine Peso (1881–1970) | 408 | 1654 | Banco Central de la República Argentina, “Emisiones anteriores”; Wikipedia, “Argentine peso moneda nacional” |
| HRK | Croatian Kuna | 410 | 1434 | National Bank of Croatia, decision of 10 May 1994, Narodne novine 37/1994, item 685; Wikipedia, “Croatian kuna” |
| ARL | Argentine Peso Ley (1970–1983) | 422 | 993 | Banco Central de la República Argentina, “Emisiones anteriores”; Wikipedia, “Argentine peso moneda nacional”; Deutsche Bundesbank, Metadata on the Exchange rate statistics (2025), p. 11 |
| X-MWP | Malawian pound | 432 | 1266 | Wikipedia, “Rhodesia and Nyasaland pound”; Deutsche Bundesbank, Metadata on the Exchange rate statistics (2025), p. 152; IMF annual report 1971, p. 156 |
| X-HUP | Hungarian pengő | 446 | 1572 | Hungary, Act XXXV of 1925, § 17; Wikipedia, “Hungarian pengő” |
| SRD | Surinamese Dollar | 454 | 1464 | Suriname, Wet Vernoeming en Herleiding van Guldensbedragen tot Dollarbedragen, S.B. 2003 no. 89, p. 1; Wikipedia, “Surinamese dollar” |
| TPE | Timorese Escudo | 457 | 912 | Wikipedia, “Portuguese Timorese pataca” |
| X-HTA | Haitian gourde (1813–1870) | 458 | 1142 | Wikipédia (French), “Gourde (monnaie)”; Wikipedia, “Haitian gourde” |
| X-HTB | Haitian gourde (1870–1872) | 458 | 1180 | Wikipedia, “Haitian gourde”; Wikipédia (French), “Gourde (monnaie)” |
| X-PTR | Portuguese real | 491 | 1385 | Wikipedia, “Portuguese real” |
| X-NGP | Nigerian pound | 493 | 1069 | Central Bank of Nigeria, History of Nigerian Currency; Deutsche Bundesbank, Metadata on the Exchange rate statistics (2025), p. 179 |
| X-XWD | British West Indies dollar | 534 | 1511 | Wikipedia, “British West Indies dollar” |
| DDM | East German Mark | 542 | 1565 | Wikipedia, “East German mark” |
| BSD | Bahamian Dollar | 544 | 1630 | IMF annual report 1967, p. 129; Wikipedia, “Bahamian dollar” |
| X-SKS | Slovak koruna (1939–1945) | 563 | 1134 | Wikipédia (Slovak), “Koruna slovenská” (1939–1945); Wikipedie (Czech), “Koruna slovenská” (1939–1945); Czechoslovakia, Presidential Decree No. 91/1945 Coll., § 1 |
| KRW | South Korean Won | 565 | 1505 | Bank of Korea, history of the currency, 1962; Wikipedia, “South Korean won” |
| X-KPA | North Korean won (1947–1959) | 568 | 1143 | Nautilus Institute, DPRK Briefing Book, “Tables of Modern Monetary Systems: Asia”; Wikipedia, “North Korean won” |
| LVL | Latvian Lats | 578 | 1332 | Bank of Latvia, “Transition from Latvian ruble to lats”; Wikipedia, “Latvian lats” |
| SSP | South Sudanese Pound | 581 | 1205 | Bank of South Sudan, “South Sudan Bank Notes”; International Monetary Fund, South Sudan, 2017, Country Report No. 17/73, pp. 12, 2 |
| X-CLS | Chilean peso (1817–1960) | 591 | 1852 | Wikipedia, “Chilean peso (1817–1960)” |
| JOD | Jordanian Dinar | 598 | 1769 | IMF annual report 1954, p. 81; Wikipedia, “Jordanian dinar”; IMF exchange report 1997, p. 445 |
| GNS | Guinean Syli | 615 | 1162 | Banque Centrale de la République de Guinée (2022), Revue de la monnaie (pages of the PDF), pp. 14, 15 |
| X-NYC | New York pound | 619 | 1296 | Hickcox, J. H. (1866). A History of the Bills of Credit or Paper Money Issued by New York, from 1709 to 1789. Albany: J. H. Hickcox & Co. |
| EGP | Egyptian Pound | 625 | 1620 | Wikipedia, “Egyptian pound”; International Monetary Fund, Arab Republic of Egypt, 2024, Country Report No. 24/98, p. 7 |
| TRL | Turkish Lira (1922–2005) | 625 | 1381 | Wikipedia, “Turkish lira” |
| TRY | Turkish Lira | 625 | 1590 | Turkey, Law No. 5083, on the monetary unit, p. 1; Wikipedia, “Turkish lira” |
| X-EGQ | Egyptian piastre (1834–1885) | 625 | 1434 | Wikipedia, “Egyptian pound” |
| BND | Brunei Dollar | 629 | 1501 | Wikipedia, “Brunei–Singapore Currency Interchangeability Agreement” |
| MGA | Malagasy Ariary | 630 | 1468 | Wikipedia, “Malagasy ariary”; Association of African Central Banks, Banky Foiben’i Madagasikara |
| LSL | Lesotho Loti | 634 | 1192 | IMF exchange report 1981, p. 11; IMF exchange report 1986, p. 15; Deutsche Bundesbank, Metadata on the Exchange rate statistics (2025), p. 144 |
| MTL | Maltese Lira | 636 | 1341 | Wikipedia, “Maltese lira” |
| AFA | Afghan Afghani (1927–2002) | 637 | 1270 | Wikipedia, “Afghan afghani” |
| AFN | Afghan Afghani | 637 | 1418 | Wikipedia, “Afghan afghani” |
| ETB | Ethiopian Birr | 642 | 1619 | Mauri, A. (2008). The Re-establishment of Ethiopia’s Monetary and Banking Systems. University of Milan, Working Paper 2008-11, p. 6; Wikipedia, “Ethiopian birr” |
| ILS | Israeli New Shekel | 646 | 1390 | Bank of Israel, “First Series of the New Sheqel”; Wikipedia, “Israeli new shekel” |
| PTE | Portuguese Escudo | 647 | 1372 | Wikipedia, “Portuguese escudo” |
| STD | São Tomé & Príncipe Dobra (1977–2017) | 653 | 1494 | Deutsche Bundesbank, Metadata on the Exchange rate statistics (2025), p. 211; IMF exchange report 1988, p. 422; Wikipedia, “São Tomé and Príncipe dobra” |
| X-ZAP | South African pound | 654 | 1519 | Wikipedia, “South African pound” |
| XPF | CFP Franc | 654 | 1595 | Institut d’émission d’outre-mer (2014), L’histoire du franc Pacifique, chapter 1, pp. 16, 17; Wikipedia, “CFP franc” |
| X-PGM | German New Guinean mark | 660 | 1169 | Wikipedia (German), “Neuguinea-Mark” |
| X-LKR | Ceylon rix-dollar | 665 | 1342 | Chalmers, R. (1893). A History of Currency in the British Colonies. London: HMSO, pp. 351, 354, 355 |
| LBP | Lebanese Pound | 667 | 1753 | Wikipedia, “Lebanese pound” |
| BYB | Belarusian Ruble (1994–1999) | 668 | 1762 | IMF exchange report 1996, p. 47; Wikipedia, “Belarusian ruble” |
| BYN | Belarusian Ruble | 668 | 1236 | Wikipedia, “Belarusian ruble” |
| BYR | Belarusian Ruble (2000–2016) | 668 | 1229 | Wikipedia, “Belarusian ruble” |
| MOP | Macanese Pataca | 669 | 1778 | Wikipedia, “Macanese pataca” |
| X-CNR | Renminbi (1948–1955) | 672 | 1191 | Wikipedia, “Renminbi” |
| CSD | Serbian Dinar (2002–2006) | 674 | 1516 | Wikipedia, “Serbian dinar”; Wikipedia, “Yugoslav dinar in Serbia and Montenegro” |
| RSD | Serbian Dinar | 674 | 1291 | “BSI changes alpha and numeric currency codes for the Republic of Serbia”, Global Custodian (3 November 2006); Wikipedia, “Serbian dinar” |
| X-RSN | Serbian dinar (1868–1920) | 674 | 1393 | Wikipedia, “Serbian dinar”; Conant, C. A. (1915). A History of Modern Banks of Issue (5th ed.). New York: G. P. Putnam’s Sons, p. 324 |
| X-RSO | Serbian dinar (1941–1944) | 674 | 1262 | Wikipedia, “Territory of the Military Commander in Serbia”; Lemkin, R. (1944). Axis Rule in Occupied Europe: Laws of Occupation, Analysis of Government, Proposals for Redress. Washington: Carnegie Endowment for International Peace, p. 592; League of Nations, Statistical Year-Book 1941/42, p. 186; Wikipedia, “Serbian dinar” |
| BBD | Barbadian Dollar | 683 | 1258 | Wikipedia, “Barbadian dollar” |
| TOP | Tongan Paʻanga | 683 | 1430 | Wikipedia, “Tongan paʻanga”; IMF exchange report 1997, p. 851 |
| X-SCC | South Carolina pound | 691 | 1686 | Butler, N. (2024). Cash and Credit in South Carolina before the U.S. Dollar. Charleston County Public Library, Charleston Time Machine |
| MMK | Myanmar Kyat | 696 | 1379 | Wikipedia, “Myanmar kyat”; IMF exchange report 2012, p. 20 |

## Licences

- **Wikipedia, English, French, German, Slovak and Czech:** CC BY-SA 4.0. Credited and linked under each passage.
- **IMF annual reports, exchange reports and country reports:** © IMF; short quotations, under the terms in
  [m0-data-sources.md](../../m0-data-sources.md).
- **Chalmers (1893) and Hickcox (1866):** public domain.
- **Laws of Croatia, Czechoslovakia, El Salvador, Hungary, Suriname and Turkey:** their terms weren't looked up. Short quotations.
- **The central banks (Argentina, Guinea, Israel, Korea, Kuwait, Latvia, Nigeria, South Sudan and the African association's page on
  Madagascar's), the Deutsche Bundesbank, the IEOM, the League of Nations, the Nautilus Institute, Global Custodian, Mauri (2008), Conant (1915),
  Lemkin (1944) and the Charleston County Public Library:** their terms weren't looked up for this task. Treated as copyright: short quotations,
  credited and linked.

## Where sources disagree

The app's dates and rates are unchanged.

Differences between a passage now shown and the app or another source:

- **Timor, the escudo:** Wikipedia's article on the pataca ends it in 1958; its article on the escudo, which the app follows, has 1959. Both
  have 5.6 escudos to the pataca.
- **Haiti, 1870–1872:** English Wikipedia has two steps, ten to one in 1870 and 300 to one in 1872. French Wikipedia has one, 300 paper gourdes
  to the piastre between 1870 and August 1872. The app has the two steps. Both are shown, each under its own source. This could be settled
  from Haiti's laws of 1870–1872.
- **Malawi, 1964:** the Bundesbank dates the pound 16 November; the app has 6 July, the day of independence.
- **Lesotho, 1980:** the Bundesbank has 19 January; the app has 22 January.
- **Afghanistan:** Wikipedia has the first afghani in 1923, where the app's years start in 1927, and the second on the market on 8 October 2002,
  where the app and the Bundesbank have 7 October.
- **Tonga, 1991:** Wikipedia ends the peg to the Australian dollar on 11 February; the Bundesbank ends it on 7 February.
- **Malta:** Wikipedia makes "lira" the official name in both languages in 1986; the Bundesbank dates the change of name 1 January 1983.
- **Belarus:** Wikipedia counts the ruble of 1992 and that of 1994 as one, at 10 Soviet rubles. The IMF has the rubel of 20 August 1994 at 10
  Belarusian rubles. The app's currency is that of 1994. The IMF's passage comes first.

Sentences left out because a better source contradicts them:

- **Serbia, 1941:** Wikipedia's "250 dinars = 1 reichsmark" (R-095 found no source for it). Lemkin's 100 dinars to 5 Reichsmarks is quoted.
- **Israel:** Wikipedia's 1 January 1986 for the new shekel. The Bank of Israel has 4 September 1985, and is quoted.
- **Bahamas:** Wikipedia says sterling devalued "in 1976"; it was 1967.
- **Guinea, 1972:** page 11 of the central bank's review has 1 syli = 1 GNF; page 14 has 10 francs to the syli, as the Bundesbank does.
- **Argentina:** the central bank's index dates Law 3871 to 1881; its text has 4 November 1899, which is quoted.

## Searched without result

- **Sites that did not answer or refused, not got round:** the central banks of Malta and Lebanon and the IMF's press release on Turkey (HTTP 403); those
  of Belarus, Brunei, Chile, Jordan, Portugal, Serbia and Tonga, the ECB, and Notre Dame's Colonial Currency pages (no connection); Macau's
  (needs JavaScript); Haiti's and the Bahamas' (404).
- **Read, with nothing to use:** the central banks of El Salvador, Malawi, Myanmar and Barbados, Singapore's monetary authority (on Brunei) and the
  Slovak central bank's history page.
- **Timorese escudo:** no law or bank history found. Its passages are from a Wikipedia section that cites no source.
- **New York pound:** its rate in sterling isn't in the passages. Hickcox's table of rates for 1740 and 1748 is garbled in the scan's text.

## What remains

- 23 of the 57 rest on Wikipedia alone: TPE, X-HTA, X-HTB, X-PTR, X-XWD, DDM, X-CLS, TRL, X-EGQ, BND, MTL, AFA, AFN, PTE, X-ZAP, X-PGM, LBP,
  BYN, BYR, MOP, X-CNR, CSD and BBD. It is a secondary source, and its text was not checked fact by fact against primary ones beyond the
  points above.
- After R-118 and this task, 130 currencies have no passage of their own. Their articles open with 700 characters or more.
