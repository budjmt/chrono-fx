# R-118: Fuller histories for 52 currencies (report, 2026-12-18)

For ChronoFX, task [R-118](../../BACKLOG.md#r-118). Researched and integrated by Claude Code (Opus 5.5) the same day.

## Answer

All 52 currencies now have passages of their own, quoted from a source, shown before the article's opening. Together their text grows from
15,186 characters to 59,693. The shortest is now the Ugandan shilling of 1966–1987 (715), then the Aruban florin (815). Before, the
longest had 398.

The passages are in `scripts/data/sources/histories.ts`, as for the other currencies that have them. They are the sources' words; none are
written for the app. `pnpm data:citations` checks each against its source. The article's section (`extra` in `details.json`) wasn't used:
where an article covers several currencies, a quotation can be cut to the one concerned.

## Lengths

Characters of text in the currency's details. "Before" is the article's opening, which was all they had. "After" adds the passages.

| Code | Currency | Before | After | Sources of the passages |
| ---- | -------- | ------ | ----- | ----------------------- |
| ALK | Albanian Lek (1946–1965) | 243 | 1089 | Bank of Albania, Historia e Bankës Qendrore në Shqipëri (2003), pp. 88, 89 |
| ARA | Argentine Austral | 398 | 1471 | Wikipedia, “Argentine austral”; IMF exchange report 1990, p. 17; IMF exchange report 1992, p. 22 |
| AWG | Aruban Florin | 326 | 815 | Deutsche Bundesbank, Metadata on the Exchange rate statistics (2025), p. 15; Wikipedia, “Netherlands Antillean guilder” |
| BOP | Bolivian Peso | 303 | 1298 | Wikipedia, “Bolivian peso” |
| BRC | Brazilian Cruzado (1986–1989) | 373 | 1068 | Wikipedia, “Cruzado Plan”; Banco Central do Brasil, “Brazilian Monetary System Reforms” |
| BRE | Brazilian Cruzeiro (1990–1993) | 282 | 1679 | Wikipedia, “Brazilian cruzeiro (1990–1993)” |
| BRL | Brazilian Real | 288 | 1450 | Wikipedia, “Brazilian real” |
| CLE | Chilean Escudo | 264 | 901 | Wikipedia, “Chilean escudo” |
| ECS | Ecuadorian Sucre | 351 | 1591 | Wikipedia, “Ecuadorian sucre” |
| FJD | Fijian Dollar | 313 | 1284 | Wikipedia, “Fijian dollar”; Reserve Bank of Fiji, “50 years of Our Currency”; IMF annual report 1975, p. 66 |
| IEP | Irish Pound | 266 | 1361 | Wikipedia, “Irish pound” |
| ISJ | Icelandic Króna (1918–1981) | 268 | 1106 | Wikipedia, “Icelandic króna” |
| JMD | Jamaican Dollar | 333 | 1469 | Wikipedia, “Jamaican dollar”; IMF exchange report 1992, p. 259 |
| MKN | Macedonian Denar (1992–1993) | 260 | 909 | Wikipedia, “Macedonian denar” |
| MZM | Mozambican Metical (1980–2006) | 326 | 1149 | Wikipedia, “Mozambican metical” |
| NAD | Namibian Dollar | 253 | 965 | Wikipedia, “Namibian dollar” |
| NIC | Nicaraguan Córdoba (1988–1991) | 136 | 1111 | Wikipedia, “Nicaraguan córdoba”; Deutsche Bundesbank, Metadata on the Exchange rate statistics (2025), p. 177 |
| PEI | Peruvian Inti | 254 | 945 | Wikipedia, “Peruvian inti” |
| PES | Peruvian Sol (1863–1965) | 345 | 1300 | Wikipedia, “Peruvian sol (1863–1985)”; IMF annual report 1952, p. 66 |
| ROL | Romanian Leu (1952–2006) | 271 | 1201 | Wikipedia, “Romanian leu” |
| SIT | Slovenian Tolar | 280 | 855 | Wikipedia, “Slovenian tolar”; Government of Slovenia, Communication Office (2021), “8. 10. 1991: … uvedba tolarja” |
| SLE | Sierra Leonean Leone | 255 | 967 | Wikipedia, “Sierra Leonean leone” |
| SLL | Sierra Leonean Leone (1964—2022) | 255 | 819 | Wikipedia, “Sierra Leonean leone”; IMF exchange report 1986, p. 453; IMF exchange report 1991, p. 440 |
| SRG | Surinamese Guilder | 313 | 1040 | Wikipedia, “Surinamese guilder” |
| TMM | Turkmenistani Manat (1993–2009) | 367 | 1335 | Deutsche Bundesbank, Metadata on the Exchange rate statistics (2025), p. 251; Wikipedia, “Turkmen manat”; IMF exchange report 1996, p. 496 |
| UAH | Ukrainian Hryvnia | 337 | 1265 | Wikipedia, “Ukrainian hryvnia” |
| UGS | Ugandan Shilling (1966–1987) | 201 | 715 | Wikipedia, “Ugandan shilling”; IMF exchange report 1982, p. 447 |
| UYP | Uruguayan Peso (1975–1993) | 289 | 948 | Wikipedia, “Uruguayan peso” |
| UYU | Uruguayan Peso | 289 | 1075 | Wikipedia, “Uruguayan peso” |
| X-ATC | Austrian schilling (1925–1938) | 242 | 937 | Austria, Federal Chancellery, “Jahr 1925”; Wikipedia, “Austrian schilling” |
| X-ATK | Austrian krone | 256 | 945 | Wikipedia, “Austrian krone” |
| X-AUP | Australian pound | 328 | 1615 | Wikipedia, “Australian pound” |
| X-BSP | Bahamian pound | 335 | 1052 | Wikipedia, “Bahamian pound” |
| X-EAS | East African shilling | 352 | 1232 | Wikipedia, “East African shilling”; Wikipedia, “East African Currency Board” |
| X-GHN | Ghanaian pound | 291 | 1381 | Bank of Ghana, “Evolution of Currency in Ghana”; Wikipedia, “West African Currency Board” |
| X-GRC | Greek drachma (1944–1953) | 130 | 1047 | Wikipedia, “Modern drachma”; IMF annual report 1953, p. 71 |
| X-GRR | Greek drachma (1832–1944) | 130 | 1281 | Wikipedia, “Modern drachma” |
| X-ICP | French Indochinese piastre | 377 | 1206 | Wikipedia, “French Indochinese piastre”; IMF annual report 1954, p. 86 |
| X-INF | French Indian rupee | 379 | 1010 | Wikipedia (Français), “Roupie de l’Inde française” |
| X-JMP | Jamaican pound | 277 | 1022 | Wikipedia, “Jamaican pound” |
| X-KRY | Korean yen | 327 | 1230 | Wikipedia, “Korean yen”; Wikipedia, “Bank of Chōsen” |
| X-NHF | New Hebrides franc | 370 | 1020 | Wikipedia, “New Hebrides franc” |
| X-NIR | Nicaraguan córdoba (1912–1988) | 136 | 1445 | Wikipedia, “Nicaraguan córdoba”; IMF annual report 1956, p. 83 |
| X-NZP | New Zealand pound | 348 | 905 | Wikipedia, “New Zealand pound” |
| X-PLM | Polish marka | 360 | 1421 | Wikipedia, “Polish marka” |
| X-ROE | Romanian leu (1867–1947) | 271 | 832 | Wikipedia, “Romanian leu” |
| X-ROU | Romanian leu (1947–1952) | 271 | 1156 | Wikipedia, “Romanian leu” |
| X-TWL | Old Taiwan dollar | 332 | 1007 | Wikipedia, “Old Taiwan dollar” |
| X-VIR | Danish West Indian rigsdaler | 224 | 951 | Wikipedia, “Danish West Indian rigsdaler”; Wikipedia, “Danish West Indian daler” |
| X-XWP | British West African pound | 287 | 1246 | Wikipedia, “British West African pound”; Wikipedia, “West African Currency Board” |
| YDD | Yemeni Dinar | 327 | 1089 | Wikipedia, “Yemeni dinar”; Deutsche Bundesbank, Metadata on the Exchange rate statistics (2025), p. 268 |
| ZMK | Zambian Kwacha (1968–2012) | 397 | 1482 | Wikipedia, “Zambian kwacha”; IMF exchange report 1986, p. 561 |

## Licences

- **Wikipedia, English and French:** CC BY-SA 4.0. The page credits and links each passage's article. The footer under a passage gives the
  citation and link but not the licence; the line crediting the article's opening names it.
- **IMF annual reports and exchange reports:** © IMF; short quotations, under the terms in [m0-data-sources.md](../../m0-data-sources.md).
- **Deutsche Bundesbank, Bank of Albania, Banco Central do Brasil, Bank of Ghana, Reserve Bank of Fiji, the governments of Slovenia and
  Austria:** their terms weren't looked up for this task. Treated as copyright: one to three short quotations each, credited and linked.

## Where sources disagree

The app's dates are unchanged. These are differences between a text now shown and a date or rate elsewhere:

- **Nicaragua, 1988:** Wikipedia dates the exchange of the old córdoba 14 February; the app, from the IMF and the Bundesbank, has the new one
  from 15 February.
- **Ecuador, 2000:** Wikipedia ends the sucre's legal tender on 11 September; the Bundesbank gives 12 September.
- **Fiji, 1969:** Wikipedia has 15 January; the Reserve Bank of Fiji and the Bundesbank have 13 January. The Reserve Bank is quoted, and
  Wikipedia's sentence left out.
- **Sierra Leone, 1964:** the Bundesbank prints 1 West African pound = 1 leone. Wikipedia has 2 leones, which is quoted.

## Searched without result

- **Aruban florin:** the central bank's site (cbaruba.org) answers with a JavaScript bot check, which was not got round. Wikipedia's "Central
  Bank of Aruba" could not be fetched (rate limit). Either could say more on why the florin was made.
- **Ugandan shilling (1966–1987):** a World Bank report of 1987 gives the reform's terms, but its scanned text has errors in the figures, so
  it isn't quoted.

## What remains

Most of the text is Wikipedia's, a secondary source, and was not checked fact by fact against primary ones beyond the dates above.
