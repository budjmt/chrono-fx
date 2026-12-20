# R-128: Fuller histories for the next 57 currencies (report, 2026-12-19)

For ChronoFX, task [R-128](../../BACKLOG.md#r-128). Researched and integrated by Claude Code (Opus 5.5) the same day. It follows
[R-118](../R-118-fuller-histories/REPORT.md).

## Answer

All 57 currencies now have passages of their own, quoted from a source, shown before the article's opening. Together their text grows from
33,623 characters to 86,653. The shortest is now the Argentine Peso Ley (1970–1983) (993), then the Nigerian pound (1,069).

The same evening the 23 that rested on Wikipedia alone each got a passage from another source, and one finding changed the app's data:
Timor's escudo replaced the pataca on 2 January 1960 at 6.25 escudos, not in 1959 at 5.6. See [Timor](#timors-escudo).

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
| TPE | Timorese Escudo | 457 | 1323 | Portugal, Decreto n.º 41 428 (monetary reform of Timor), Diário do Governo, 1.ª série, n.º 277, 6 December 1957, p. 1278; Portugal, Portaria n.º 17 464 (the escudo in Timor), summary, Diário do Governo, 1.ª série, n.º 287, 15 December 1959, p. 1943; Schuler, K. (2005). Tables of modern monetary history: Australia (3rd version, work in progress). Currency boards and dollarization; Wikipedia, “Portuguese Timorese pataca” |
| X-HTA | Haitian gourde (1813–1870) | 458 | 1688 | Wikipédia (French), “Gourde (monnaie)”; Wikipedia, “Haitian gourde”; Bassett to Fish, No. 160, Port-au-Prince, 6 November 1872. Papers Relating to the Foreign Relations of the United States, 1873, Part I, vol. I, document 205 |
| X-HTB | Haitian gourde (1870–1872) | 458 | 1447 | Bassett to Fish, No. 166, Port-au-Prince, 12 December 1872. Papers Relating to the Foreign Relations of the United States, 1873, Part I, vol. I, document 208; Wikipedia, “Haitian gourde”; Wikipédia (French), “Gourde (monnaie)” |
| X-PTR | Portuguese real | 491 | 1608 | Wikipedia, “Portuguese real”; Conant, C. A. (1915). A History of Modern Banks of Issue (5th ed.). New York: G. P. Putnam’s Sons, p. 320; Portugal, Decreto com força de lei de 22 de maio de 1911 (monetary reform), art. 1, Diário do Governo, n.º 122, 26 May 1911, p. 2185 |
| X-NGP | Nigerian pound | 493 | 1069 | Central Bank of Nigeria, History of Nigerian Currency; Deutsche Bundesbank, Metadata on the Exchange rate statistics (2025), p. 179 |
| X-XWD | British West Indies dollar | 534 | 2062 | Board of Commissioners of Currency, British Caribbean Territories (Eastern Group), Report of the Executive Commissioner for 1961, pp. 3, 4; Wikipedia, “British West Indies dollar” |
| DDM | East German Mark | 542 | 1943 | Wikipedia, “East German mark”; Deutsche Bundesbank, Metadata on the Exchange rate statistics (2025), p. 96 |
| BSD | Bahamian Dollar | 544 | 1630 | IMF annual report 1967, p. 129; Wikipedia, “Bahamian dollar” |
| X-SKS | Slovak koruna (1939–1945) | 563 | 1134 | Wikipédia (Slovak), “Koruna slovenská” (1939–1945); Wikipedie (Czech), “Koruna slovenská” (1939–1945); Czechoslovakia, Presidential Decree No. 91/1945 Coll., § 1 |
| KRW | South Korean Won | 565 | 1505 | Bank of Korea, history of the currency, 1962; Wikipedia, “South Korean won” |
| X-KPA | North Korean won (1947–1959) | 568 | 1143 | Nautilus Institute, DPRK Briefing Book, “Tables of Modern Monetary Systems: Asia”; Wikipedia, “North Korean won” |
| LVL | Latvian Lats | 578 | 1332 | Bank of Latvia, “Transition from Latvian ruble to lats”; Wikipedia, “Latvian lats” |
| SSP | South Sudanese Pound | 581 | 1205 | Bank of South Sudan, “South Sudan Bank Notes”; International Monetary Fund, South Sudan, 2017, Country Report No. 17/73, pp. 12, 2 |
| X-CLS | Chilean peso (1817–1960) | 591 | 2338 | Wikipedia, “Chilean peso (1817–1960)”; Conant, C. A. (1915). A History of Modern Banks of Issue (5th ed.). New York: G. P. Putnam’s Sons, p. 513; Subercaseaux, G. (1922). Monetary and Banking Policy of Chile. Oxford: Clarendon Press, p. 118; Conant, C. A. (1915). A History of Modern Banks of Issue (5th ed.). New York: G. P. Putnam’s Sons, p. 515; Deutsche Bundesbank, Metadata on the Exchange rate statistics (2025), p. 51 |
| JOD | Jordanian Dinar | 598 | 1769 | IMF annual report 1954, p. 81; Wikipedia, “Jordanian dinar”; IMF exchange report 1997, p. 445 |
| GNS | Guinean Syli | 615 | 1162 | Banque Centrale de la République de Guinée (2022), Revue de la monnaie (pages of the PDF), pp. 14, 15 |
| X-NYC | New York pound | 619 | 1296 | Hickcox, J. H. (1866). A History of the Bills of Credit or Paper Money Issued by New York, from 1709 to 1789. Albany: J. H. Hickcox & Co. |
| EGP | Egyptian Pound | 625 | 1620 | Wikipedia, “Egyptian pound”; International Monetary Fund, Arab Republic of Egypt, 2024, Country Report No. 24/98, p. 7 |
| TRL | Turkish Lira (1922–2005) | 625 | 1602 | Schuler, K. (2005). Tables of modern monetary history: Asia (3rd version, work in progress). Currency boards and dollarization; Wikipedia, “Turkish lira”; Deutsche Bundesbank, Metadata on the Exchange rate statistics (2025), p. 249 |
| TRY | Turkish Lira | 625 | 1590 | Turkey, Law No. 5083, on the monetary unit, p. 1; Wikipedia, “Turkish lira” |
| X-EGQ | Egyptian piastre (1834–1885) | 625 | 1666 | Pamuk, Ş. (2000). A monetary history of the Ottoman Empire. Cambridge University Press, p. 177; Wikipedia, “Egyptian pound” |
| BND | Brunei Dollar | 629 | 1754 | Schuler, K. (2005). Tables of modern monetary history: Asia (3rd version, work in progress). Currency boards and dollarization; Wikipedia, “Brunei–Singapore Currency Interchangeability Agreement” |
| MGA | Malagasy Ariary | 630 | 1468 | Wikipedia, “Malagasy ariary”; Association of African Central Banks, Banky Foiben’i Madagasikara |
| LSL | Lesotho Loti | 634 | 1192 | IMF exchange report 1981, p. 11; IMF exchange report 1986, p. 15; Deutsche Bundesbank, Metadata on the Exchange rate statistics (2025), p. 144 |
| MTL | Maltese Lira | 636 | 1529 | Deutsche Bundesbank, Metadata on the Exchange rate statistics (2025), p. 158; Wikipedia, “Maltese lira” |
| AFA | Afghan Afghani (1927–2002) | 637 | 1513 | Schuler, K. (2005). Tables of modern monetary history: Asia (3rd version, work in progress). Currency boards and dollarization; Wikipedia, “Afghan afghani” |
| AFN | Afghan Afghani | 637 | 1531 | Deutsche Bundesbank, Metadata on the Exchange rate statistics (2025), p. 2; Wikipedia, “Afghan afghani” |
| ETB | Ethiopian Birr | 642 | 1619 | Mauri, A. (2008). The Re-establishment of Ethiopia’s Monetary and Banking Systems. University of Milan, Working Paper 2008-11, p. 6; Wikipedia, “Ethiopian birr” |
| ILS | Israeli New Shekel | 646 | 1390 | Bank of Israel, “First Series of the New Sheqel”; Wikipedia, “Israeli new shekel” |
| PTE | Portuguese Escudo | 647 | 1618 | Portugal, Decreto com força de lei de 22 de maio de 1911 (monetary reform), art. 1, Diário do Governo, n.º 122, 26 May 1911, p. 2185; Wikipedia, “Portuguese escudo”; Deutsche Bundesbank, Metadata on the Exchange rate statistics (2025), p. 197 |
| STD | São Tomé & Príncipe Dobra (1977–2017) | 653 | 1494 | Deutsche Bundesbank, Metadata on the Exchange rate statistics (2025), p. 211; IMF exchange report 1988, p. 422; Wikipedia, “São Tomé and Príncipe dobra” |
| X-ZAP | South African pound | 654 | 1956 | Wikipedia, “South African pound”; Schuler, K. (2005). Tables of modern monetary history: Africa (3rd version, work in progress). Currency boards and dollarization; South African Reserve Bank, “History” |
| XPF | CFP Franc | 654 | 1595 | Institut d’émission d’outre-mer (2014), L’histoire du franc Pacifique, chapter 1, pp. 16, 17; Wikipedia, “CFP franc” |
| X-PGM | German New Guinean mark | 660 | 1470 | Wikipedia (German), “Neuguinea-Mark”; Schuler, K. (2005). Tables of modern monetary history: Australia (3rd version, work in progress). Currency boards and dollarization |
| X-LKR | Ceylon rix-dollar | 665 | 1342 | Chalmers, R. (1893). A History of Currency in the British Colonies. London: HMSO, pp. 351, 354, 355 |
| LBP | Lebanese Pound | 667 | 2056 | Schuler, K. (2005). Tables of modern monetary history: Asia (3rd version, work in progress). Currency boards and dollarization; Wikipedia, “Lebanese pound” |
| BYB | Belarusian Ruble (1994–1999) | 668 | 1762 | IMF exchange report 1996, p. 47; Wikipedia, “Belarusian ruble” |
| BYN | Belarusian Ruble | 668 | 1377 | Deutsche Bundesbank, Metadata on the Exchange rate statistics (2025), p. 25; Wikipedia, “Belarusian ruble” |
| BYR | Belarusian Ruble (2000–2016) | 668 | 1372 | Deutsche Bundesbank, Metadata on the Exchange rate statistics (2025), p. 25; Wikipedia, “Belarusian ruble” |
| MOP | Macanese Pataca | 669 | 2115 | Wikipedia, “Macanese pataca”; Schuler, K. (2005). Tables of modern monetary history: Asia (3rd version, work in progress). Currency boards and dollarization; Deutsche Bundesbank, Metadata on the Exchange rate statistics (2025), p. 150 |
| X-CNR | Renminbi (1948–1955) | 672 | 1306 | Wikipedia, “Renminbi”; Deutsche Bundesbank, Metadata on the Exchange rate statistics (2025), p. 53 |
| CSD | Serbian Dinar (2002–2006) | 674 | 1852 | Deutsche Bundesbank, Metadata on the Exchange rate statistics (2025), p. 214; Wikipedia, “Serbian dinar”; Wikipedia, “Yugoslav dinar in Serbia and Montenegro” |
| RSD | Serbian Dinar | 674 | 1291 | “BSI changes alpha and numeric currency codes for the Republic of Serbia”, Global Custodian (3 November 2006); Wikipedia, “Serbian dinar” |
| X-RSN | Serbian dinar (1868–1920) | 674 | 1393 | Wikipedia, “Serbian dinar”; Conant, C. A. (1915). A History of Modern Banks of Issue (5th ed.). New York: G. P. Putnam’s Sons, p. 324 |
| X-RSO | Serbian dinar (1941–1944) | 674 | 1262 | Wikipedia, “Territory of the Military Commander in Serbia”; Lemkin, R. (1944). Axis Rule in Occupied Europe: Laws of Occupation, Analysis of Government, Proposals for Redress. Washington: Carnegie Endowment for International Peace, p. 592; League of Nations, Statistical Year-Book 1941/42, p. 186; Wikipedia, “Serbian dinar” |
| BBD | Barbadian Dollar | 683 | 1382 | Wikipedia, “Barbadian dollar”; Deutsche Bundesbank, Metadata on the Exchange rate statistics (2025), p. 24 |
| TOP | Tongan Paʻanga | 683 | 1430 | Wikipedia, “Tongan paʻanga”; IMF exchange report 1997, p. 851 |
| X-SCC | South Carolina pound | 691 | 1686 | Butler, N. (2024). Cash and Credit in South Carolina before the U.S. Dollar. Charleston County Public Library, Charleston Time Machine |
| MMK | Myanmar Kyat | 696 | 1379 | Wikipedia, “Myanmar kyat”; IMF exchange report 2012, p. 20 |

## Timor's escudo

The app had the escudo from 1959 at 5.6 to the pataca, from English Wikipedia, which cites no source. Portugal's official journal says otherwise:

- **Decreto n.º 41 428, 6 December 1957** (Diário do Governo, n.º 277, p. 1278), art. 1: Timor's unit is the escudo, at par with Portugal's. Art. 6:
  the pataca is exchanged "à base do câmbio de 6$25 por pataca", the rate set by art. 38 of Decreto n.º 39 958 of 7 December 1954. The preamble
  adds that escudos become patacas by taking 16 per cent.
- **Portaria n.º 17 464, 15 December 1959** (n.º 287, summary on p. 1943): the new regime starts "em 2 de Janeiro próximo futuro", so 1960.
- Schuler's tables and liganda.ch have 1 January 1960; liganda.ch has 6.25 and cites the same three laws. CLDR has 2 January 1959, a year early.
- **Where 5.6 may come from** (an inference): Schuler has 5.60 escudos as Macau's accounting rate for the pataca in 1911.

Changed: the link MOP → TPE (1 ÷ 6.25, tier A, for reading only, since Macau's pataca was 5 escudos), the escudo's first event (tier A), its first
year (1960) and its rates, which no longer cover 1959.

## Licences

- **Wikipedia, English, French, German, Slovak and Czech:** CC BY-SA 4.0. Credited and linked under each passage.
- **IMF annual reports, exchange reports and country reports:** © IMF; short quotations, under the terms in
  [m0-data-sources.md](../../m0-data-sources.md).
- **Chalmers (1893), Hickcox (1866) and the US minister's dispatches from Haiti (1872, in *Foreign Relations of the United States*):** public domain.
- **Laws of Croatia, Czechoslovakia, El Salvador, Hungary, Portugal, Suriname and Turkey:** their terms weren't looked up. Short quotations.
- **The central banks (Argentina, Guinea, Israel, Korea, Kuwait, Latvia, Nigeria, South Sudan and the African association's page on
  Madagascar's), the Deutsche Bundesbank, the IEOM, the League of Nations, the Nautilus Institute, Global Custodian, Mauri (2008), Conant (1915),
  Subercaseaux (1922), Lemkin (1944), Pamuk (2000), Schuler (2005), the South African Reserve Bank, the British Caribbean Currency Board (1961) and
  the Charleston County Public Library:** their terms weren't looked up for this task. Treated as copyright: short quotations,
  credited and linked.

## Where sources disagree

The app's dates and rates are unchanged, except Timor's.

Differences between a passage now shown and the app or another source:

- **Haiti, 1870–1872:** settled for the app's two steps. English Wikipedia has ten to one in 1870 and 300 to one in 1872; French Wikipedia has only
  the second. The US minister's dispatches of 6 November and 12 December 1872 have both: Salnave's paper exchanged "at ten gourdes" for one of the
  revolution's in 1870, and 300 paper dollars to one in specie in 1872.
- **Malawi, 1964:** the Bundesbank dates the pound 16 November; the app has 6 July, the day of independence.
- **Lesotho, 1980:** the Bundesbank has 19 January; the app has 22 January.
- **Afghanistan:** Schuler has the first afghani in 1927, as the app does, under a law of 14 March 1925. Wikipedia has 1923, and the second on the market on 8 October 2002,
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
- **New York pound:** its rate in sterling isn't in the passages. Hickcox's table of rates for 1740 and 1748 is garbled in the scan's text.

## What remains

- None of the 57 rests on Wikipedia alone, but many passages are still its. Its text was not checked fact by fact beyond the points above.
- Haiti's own laws of 1870–1872 were not read, only the US minister's account of them.
- After R-118 and this task, 130 currencies have no passage of their own. Their articles open with 700 characters or more.
