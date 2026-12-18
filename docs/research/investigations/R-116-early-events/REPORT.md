# R-116: Currency events before 1914 (report and handoff, 2026-12-18)

For ChronoFX, task [R-116](../../BACKLOG.md#r-116). Builds on R-100. Researched by Claude Code (Opus 5.5). Baseline: `2e26324c`.
**Integrated 2026-12-18:** the events below, then the changes of
metal standard. **Open:** one decision for the user, Spain's exit from gold, at the end. **Derived** marks arithmetic of mine.

## Answer

The app had two events before 1900 and one from the 1910s. It now has 65 more, for 30 currencies, all before 1914 and all tier B. They are in
`scripts/data/currency-events-early.ts`, each with its quotes, and listed in [data/events.csv](data/events.csv).

| Region | Currencies with events |
| ------ | ---------------------- |
| Europe | pound sterling, Irish pound, French, Belgian and Serbian moneys, lira, Austro-Hungarian gulden, Russian rouble, Finnish markka, Portuguese real, Greek drachma, Bulgarian lev, guilder, Swiss franc, peseta, Romanian leu |
| Americas | US dollar, Brazilian real, Argentine peso, Chilean, Colombian, Guatemalan and Mexican pesos, Ecuador's sucre, Peru's sol |
| Asia | Indian rupee, yen, Straits dollar, Siam's baht, Ottoman lira |

The kinds are those R-100 used: `inconvertible` for a suspension, `peg` for a return to coin or a parity set by law, `devaluation` for less
metal in the coin or a lower official rate. `standard` is new: see [Changes of metal standard](#changes-of-metal-standard).

## Sources

Public-domain books are quoted from scans with a text layer; downloads are in the gitignored `.cache/research/R-116/`.

| Key in `cite.ts` | Source | Terms |
| ---------------- | ------ | ----- |
| `conant-1915` | Conant, _A history of modern banks of issue_, 5th ed., 1915 | Public domain in the US |
| `willis-1901` | Willis, _A history of the Latin Monetary Union_, 1901 | Public domain in the US |
| `muhleman-1895` | Muhleman, _Monetary systems of the world_, 1895 | Public domain in the US |
| `subercaseaux-1922` | Subercaseaux, _Monetary and banking policy of Chile_, 1922 | Public domain in the US |
| `kemmerer-1916-text` | Kemmerer, _Modern currency reforms_, 1916 (a scan with a text layer) | Public domain in the US |
| `cannan-1919-intro`, `laughlin-1895`, `shaw-1895` | already in the app | as recorded there |
| Wikipedia | several articles | CC BY-SA; quoted |

## Checks

- Every quote was found on its cited page by `cite.ts`. A wrong day, a wrong page and a wrong Wikipedia quote, put in on purpose, were all
  reported.
- Fifteen dates from Conant, Willis and Subercaseaux were read from the page image: all match the text layer.
- None of the 588 earlier events changed.
- Russia and Greece kept the Julian calendar, so their events are dated by year, with the printed day in the text.
- Rates are units of the currency per unit of the other. Those in pence to the unit are 240 ÷ pence, **derived**.

## Conflicts and choices

- **Italy's resumption:** Laughlin gives 1883; Conant gives 1884 for the end of forced tender. 1883 is used.
- **Chile, 1878:** Conant prints 25 July, Subercaseaux 23 July. Subercaseaux, the closer study, is used.
- **United States, 1861:** Conant prints "Monday, December 31st", but that Monday was the 30th. Dated by year.
- **United States, 1834:** dated by the act. No source was read for the day it took effect.
- **Austria, 1848:** Conant's "June 20" looked doubtful. Dated by year.
- **Brazil, 1833:** Conant's 3s 7½d couldn't be confirmed, so no rate is given.

## Searched, with nothing added

- **Germany, Scandinavia, Canada, Uruguay and the Netherlands Indies:** nothing in the books read fits the present kinds. The
  mark's and the krone's moves to gold made new currencies, which are the lineage's.
- **Italy's suspension of the 1890s:** Conant (pp. 21–22) mentions it without a date.
- **US bank suspensions of 1814, 1837 and 1857:** acts of the banks, not of the currency's law. Left out by choice.
- **Not read:** Wikipedia refused requests (429) after about a dozen, and I stopped. Unread: the articles on the Costa Rican colón, Venezuelan
  bolívar, Newfoundland dollar, boliviano, Argentine peso moneda nacional, Latin Monetary Union, Egyptian pound, Swedish riksdaler, Haitian
  gourde, Cuban peso, Salvadoran colón, Nicaraguan córdoba, Panic of 1837 and Great Recoinage of 1816.

## Changes of metal standard

**The user's decision, 2026-12-18:** a new kind, `standard`, labelled "changed standard" ("USD changed standard, 1873"). It is only for a
metal dropped or added with no new parity set. Where a parity was set, including a move from silver to gold, the kind is `peg`, as for
returns to gold. Each event's text says which metal was dropped or added.

| Currency | Date | Kind | Why | Source |
| -------- | ---- | ---- | --- | ------ |
| GBP | 1816 | `standard` | silver dropped as full tender, gold's parity kept | `shaw-1895`, PDF pp. 290–291 |
| NLG | 1847-11-26 | `standard` | gold dropped, the silver guilder's weight kept | `shaw-1895`, PDF p. 402 |
| NLG | 1875-06-06 | `peg` | silver to gold, 6.048 g to 10 guilders | `shaw-1895`, PDF pp. 402–403 |
| USD | 1873-02-12 | `standard` | silver dollar dropped | `laughlin-1895`, PDF p. 143 |
| X-FRR | 1876-08-06 | `standard` | silver five-franc pieces stopped | `willis-1901`, p. 165 |
| BEF, ITL, CHF, X-GRR | 1878-11-05 | `standard` | the Latin Union's treaty stopped them everywhere | `laughlin-1895`, PDF p. 214; `willis-1901`, pp. 279–280 |
| ESP | 1878 | `standard` | silver coined only for the state | `muhleman-1895`, p. 79 |
| X-AHG | 1879 | `standard` | mints closed to private silver, in March | `shaw-1895`, PDF p. 424 |
| X-OTL | 1881 | `standard` | from two metals to gold | Wikipedia, "Ottoman lira" |
| X-ROE | 1890 | `standard` | silver dropped, the coins' weights kept | `muhleman-1895`, p. 84; Conant, PDF p. 340 |
| INR | 1893-06-26 | `standard` | mints closed to silver; 16d was only a ceiling. Was a `peg`, whose rate is removed | `kemmerer-1916-text`, pp. 35 and 108 |
| INR | 1899 | `peg` | the sovereign made legal tender; 16d to the rupee | `kemmerer-1916-text`, pp. 37, 94 and 108 |

- **Left out:** the US Gold Standard Act of 1900, as no metal was dropped and no parity set. Belgium's law of December 1873 and the Latin
  Union's agreement of January 1874, as they limited silver and didn't drop it. France is dated by its own decree of 1876, not by the treaty.
- **The other events were checked against the rule** and keep their kinds: Finland, Peru, Japan, Ecuador, Mexico and Siam went to gold at a
  parity, so they stay `peg`.
- **India, 1899:** Kemmerer says the Act made the sovereign legal tender and that the committee behind it favoured 16d. He doesn't quote the
  Act's rate.

## For the user to decide

### Spain: 1883 or 1891?

- Wikipedia: "In 1883 the peseta went off the gold standard".
- Martínez-Ruiz and Nogues-Marco for the Banco de España (`bde-estudios-66`, PDF p. 30): notes paid in gold fell "de un 7 % en 1884 a un 3 %
  en 1891", after which the bank "dejó definitivamente de convertir los billetes por oro". They call 1883 symbolic (PDF p. 96).

Recommended: one `inconvertible` event in 1891 from the Banco de España's study, tier B, its text saying that 1883 is often given. Spain has no event for
leaving gold until this is settled.
