# R-091 source registry

Every source read, tried or noted for R-091, 2026-12-15. Downloads are in the gitignored
`.cache/research/R-091/` (Wikipedia extracts in `wiki/`, Crosby's text and page images in `crosby/`, the MEMDB
introduction in `memdb/`). Wikipedia was fetched through the API (`action=query&prop=extracts`, plain text) with
`User-Agent: chrono-fx (research)`, honouring `Retry-After`; the revision fetched is given for each article.

## Read and used

| Key | Source | Locator used | Licence or terms | Use | Reliability |
| --- | --- | --- | --- | --- | --- |
| `papadopoli-1893` | Papadopoli Aldobrandini, N. (1893). _Le monete di Venezia_, vol. 1. Project Gutenberg #30164. Already in `DOCS` (cite.ts). | Parte prima, "Origini della zecca e prime monete di Venezia" (no page numbers in the Gutenberg text) | Public domain | Cite | B: the standard history of the Venetian mint, arguing from the documents |
| `shaw-1895` | Shaw, W. A. (1895). _The history of currency, 1252 to 1894_. Already in `BOOKS`, cached `.cache/books/shaw-1895.pdf`. | Appendix III (Spain), pp. 321–323 (PDF pp. 369–371); Appendix I (Florence), pp. 301–302 | Public domain | Cite | C: a secondary synthesis; its Spanish appendix gives no sources for each date |
| `chalmers-1893` | Chalmers, R. (1893). _A History of Currency in the British Colonies_. HMSO. Already in `BOOKS` (offset 12). | Ch. I, pp. 6, 9, 12–13 (PDF pp. 18, 21, 24–25), text layer | Public domain | Cite | B: Treasury official, quoting colonial acts and Board of Trade papers |
| `crosby-1875` | Crosby, S. S. (1875). _The Early Coins of America and the Laws Governing their Issue_. Boston. Internet Archive `earlycoinsofamer00cros` (text: `earlycoinsofamer00cros_djvu.txt`; page images `/page/<n>.jpg`). Not yet registered. | pp. 22, 124, 135, 289, read from the page images | Public domain | Cite | B: transcribes the colonial acts and records it quotes |
| `leaming-spicer-1758` | Leaming, A. and Spicer, J. (1758). _The Grants, Concessions, and Original Constitutions of the Province of New-Jersey_; 2nd edn, Somerville, 1881. Internet Archive `grantsconcession00newj` (text and page images `/page/<n>.jpg`). | pp. 285–286, 295 (East Jersey, 1686); pp. 423, 434, 445, 516–517 (West Jersey, 1681–1693). pp. 286 and 434 read from the page images | Public domain | Cite (X-NJC) | B: the provinces' own acts, printed by order of the Assembly |
| `schneider-2010` | Schneider, K. (2010). "Turnosen, Englische und Heller – Frankfurts Währung im 15. und frühen 16. Jahrhundert". _Zeitschrift des Vereins für hessische Geschichte_ 115, 101–125. <https://www.vhghessen.de/inhalt/zhg/ZHG_115/Schneider_Turnosen.pdf> | pp. 103, 104, 106 n. 26, 121 | Copyright; published freely online by the society. Short quotations only | Cite (X-DEF) | B: a numismatic historian, from the city's mint records and Bothe (1906) |
| `bundesbank-goldene-bulle` | Deutsche Bundesbank, "Zur Zeit der Goldenen Bulle und die Krönungsstadt Frankfurt" (exhibition leaflet, 2 pp.). <https://bundesbank.de/resource/blob/607592/bfe91cac256f7f14005c340a8aed7f97/mL/zur-zeit-der-goldenen-bulle-und-die-kroenungsstadt-frankfurt-data.pdf> | p. 2 | Copyright Deutsche Bundesbank; short quotation | Context | C: a leaflet, without sources |
| `dewiki-gulden` | de.wikipedia, "Gulden", rev 272558744 | "Rechnungsgulden und Silbergulden"; "Regionale und lokale Rechnungsgulden" | CC BY-SA 4.0 | Cite (X-DEF, 1551) | B |
| `memdb-spufford-intro` | Spufford, P. (1986). _Handbook of Medieval Exchange_, introduction, as the Medieval and Early Modern Data Bank (Rutgers) reproduces it: <https://memdb.libraries.rutgers.edu/node/322217> | Section "Money of account" | Copyright Spufford; MEMDB's terms allow non-commercial scholarly use. Short quotations only | Cite (short quotations), subject to the user's R-077 ruling (see HANDOFF, decisions) | B: the standard handbook |
| `memdb-spufford` | MEMDB, Spufford's 13,197 exchange quotations, cached by R-077 in `.cache/research/memdb/spufford/` | First year each currency is quoted (derived, by me) | MEMDB terms; the user ruled check only (R-077, 2026-12-13) | Check only | B for the quotations; the first quotation is not the start of a money |
| `metz-1991` | Metz, R. (1991). "Coins, Moneys of Account and Price Movements", _HSR_ 16 (1). Already in `BOOKS`. | p. 67 (PDF p. 9) | Open access | Context only | B |
| `itwiki-monetazione-genovese` | it.wikipedia, "Monetazione genovese", rev 153309844 | Lead; "Re Corrado" | CC BY-SA 4.0 | Cite | B (secondary; its bibliography: Pesce and Felloni, _Le monete genovesi … dal 1139 al 1814_, 1975, not read) |
| `enwiki-genoese-lira` | en.wikipedia, "Genoese lira", rev 1383288386 (already cached by the app as `enwiki-genoese-lira`) | History | CC BY-SA 4.0 | Cite | B |
| `itwiki-zecca-di-milano` | it.wikipedia, "Zecca di Milano", rev 132885090 | Storia | CC BY-SA 4.0 | Lead | C |
| `itwiki-lira-veneziana` | it.wikipedia, "Lira veneziana", rev 131663397 | Lead | CC BY-SA 4.0 | Corroboration | B |
| `enwiki-livre-tournois` | en.wikipedia, "Livre tournois", rev 1383407980 | "Circulating currency" | CC BY-SA 4.0 | Cite | B |
| `frwiki-livre` | fr.wikipedia, "Livre tournois" (already cached by the app as `frwiki-livre`) | Historique | CC BY-SA 4.0 | Corroboration | B |
| `enwiki-<colony>-pound` | en.wikipedia, "New York pound" rev 1370719423, "Pennsylvania pound" rev 1376334229, "Virginia pound" rev 1373009664, "New Jersey pound" rev 1369865642, "Maryland pound" rev 1281841295, "North Carolina pound" rev 1371402210, "South Carolina pound" rev 1372682776 | Lead | CC BY-SA 4.0 | Cite (North Carolina); context | C: short, mostly unsourced articles |
| `cawiki-sistema-monetari-mallorqui` | ca.wikipedia, "Sistema monetari mallorquí", rev 39263483 | Lead; "Creació" | CC BY-SA 4.0 | Cite | B |
| `cawiki-seca-de-mallorca` | ca.wikipedia, "Seca de Mallorca", rev 36296577 | Lead | CC BY-SA 4.0 | Cite | B |
| `cawiki-ral` | ca.wikipedia, "Ral", rev 37419660 | "Rals històrics" | CC BY-SA 4.0 | Conflicting year (1246) | C |
| `cawiki-diner` | ca.wikipedia, "Diner (moneda)", rev 37996473 | "Tipus de diners" | CC BY-SA 4.0 | Lead | C |
| `cawiki-lliura-valenciana`, `cawiki-lliura-mallorquina` | ca.wikipedia, rev 37922672 and 34371692 | Lead | CC BY-SA 4.0 | Context (no years) | C |
| `eswiki-sanchete` | es.wikipedia, "Sanchete (moneda)", rev 176461616 | Historia | CC BY-SA 4.0 | Cite | B (cites Mateu y Llopis) |
| `eswiki-moneda-en-navarra` | es.wikipedia, "Moneda en Navarra", rev 176462447 | "Consolidación del reino: los sanchetes"; "De los sanchetes a los carlines" | CC BY-SA 4.0 | Cite | B |
| `dewiki-munze-osterreich` | de.wikipedia, "Münze Österreich", rev 265840613 | Geschichte | CC BY-SA 4.0 | Cite | C (hedged: "soll") |
| `enwiki-albus-coin` | en.wikipedia, "Albus (coin)", rev 1388187399 | History | CC BY-SA 4.0 | Cite | B |
| `dewiki-albus` | de.wikipedia, "Albus (Münze)", rev 246045639 | Geschichte | CC BY-SA 4.0 | Corroboration (8 March 1372) | B |
| `rowiki-taler-leu` | ro.wikipedia, "Taler-leu", rev 18232608 | Istoric | CC BY-SA 4.0 | Lead | C |
| `enwiki-maravedi` | en.wikipedia, "Maravedí", rev 1376297657 | History | CC BY-SA 4.0 | Context (gold maravedí) | C |
| `enwiki-dutch-guilder` | en.wikipedia, "Flemish pound" (redirects to "Dutch guilder"), rev 1390164864 | History | CC BY-SA 4.0 | Context | C |
| Others read, no date found | en.wikipedia "Venetian lira" (rev 1321985141), "Tuscan lira" (1251633248), "Florin", "History of coins in Italy", "Early American currency", "Groat (coin)", "Pfennig"; it.wikipedia "Lira genovese" (153308678), "Monete di Milano" (153161492), "Monete italiane medievali" (153273847), "Fiorino"; ca.wikipedia "Moneda catalana" (38343414), "Croat (moneda)"; de.wikipedia "Regionaler Pfennig", "Gulden"; nl.wikipedia "Groot (munt)" (71425302) | — | CC BY-SA 4.0 | — | — |

## Tried and not available

| Source | What happened |
| --- | --- |
| Spufford, _Handbook of Medieval Exchange_ (1986), the book | No open copy; library loan only. Its introduction (MEMDB) and quotations (MEMDB, check only) were used instead. |
| Locatelli (Manchester University Press, 2025), open access on OAPEN: <https://library.oapen.org/bitstream/20.500.12657/101219/1/9781526158147.pdf> | The server answered with a bot check (Anubis proof-of-work page). Not bypassed. **Manual download** would let Florence's first coinage (c. 1232–1237) be checked. |
| McCusker, _Money and Exchange in Europe and America, 1600–1775_ (1978) | Not available openly; not tried beyond what the app already transcribes. Its colony introductions would date each colony's currency. |
| De Witte, _Histoire monétaire des comtes de Louvain, ducs de Brabant_ (1894–99, public domain) | Not found on the Internet Archive by title or by author ("witte" + "brabant"). |
| Treccani, Enciclopedia Italiana, "Lira" | A web search found no Treccani entry. |
| it.wikipedia "Zecca di Pisa", "Monetazione di Pisa", "Zecca di Firenze", "Lira fiorentina", "Lira (unità di conto)", "Fiorino d'argento", "Monetazione milanese"; de.wikipedia "Wiener Pfennig", "Wiener Münze"; es.wikipedia "Dinero navarro"; ca.wikipedia "Ral de València", "Ral de Mallorca", "Diner de tern"; en.wikipedia "Catalan lliura", "Valencian lliura", "Majorcan lliura", "Wallachian leu", "Florentine lira", "Lion daalder", "Lord Baltimore coinage" | No such article. |
| Wailly (1857), cached | Searched for 1203–1205, Philippe-Auguste, Saint-Martin: its tables begin with Saint Louis; nothing on the livre tournois's origin. |
| Metz (1991), cached | Nothing on when Frankfurt's gulden of account began. |
| _Rivista italiana di numismatica_ 1896, Wikisource pp. 38–40 | About 12th-century Milanese and Pavian denari; no start date for a lira. |

## Leads not read (unverified)

- Pesce, G. and Felloni, G. (1975). _Le monete genovesi. Storia, arte ed economia delle monete di Genova dal 1139 al 1814_ (title cited by it.wikipedia).
- Cutsail, C. and Grubb, F. (2018). "The Paper Money of Colonial North Carolina, 1712–74". NBER working paper.
- Fuchs, W. (1971). "Aus der Münzgeschichte der Stadt Frankfurt am Main". _Geldgeschichtliche Nachrichten_ 23, 130–136. de.wikipedia "Gulden" links a PDF at `gig-geldgeschichte.de/s/uploads/articles/gn23_frankfurt.pdf`; on 2026-12-15 it returned 404, the Wayback Machine had no snapshot (its index search was offline), and a web search found no other copy.
- Metz, R. (1990). _Geld, Währung und Preisentwicklung_, Table A10 (Frankfurt heller and pfennig), for X-DEF's unit.
- _Corpus Nummorum Italicorum_ XI and _MIR Toscana_ for Pisa's first denari (Numista attributes Pisan denari to Frederick I, 1155–1181; a catalogue, not a source).
- Numista and a dealer listing date John I of Brabant's castle groot 1282–1294 (catalogue, citing de Witte).
- Grierson and Travaini, _Medieval European Coinage_ 14 (Italy III); Crusafont, _Història de la moneda catalana_.
