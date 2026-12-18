# R-116: Currency events before 1914 (report and handoff, 2026-12-18)

For ChronoFX, task [R-116](../../BACKLOG.md#r-116). Builds on R-100. Researched by Claude Code (Opus 5.5). Baseline: `2e26324c`.
**Integrated 2026-12-18:** the events below. **Open:** two decisions for the user, at the end. **Derived** marks arithmetic of mine.

## Answer

The app had two events before 1900 and one from the 1910s. It now has 51 more, for 25 currencies, all before 1914 and all tier B. They are in
`scripts/data/currency-events-early.ts`, each with its quotes, and listed in [data/events.csv](data/events.csv).

| Region | Currencies with events |
| ------ | ---------------------- |
| Europe | pound sterling, Irish pound, French, Belgian and Serbian moneys, lira, Austro-Hungarian gulden, Russian rouble, Finnish markka, Portuguese real, Greek drachma, Bulgarian lev |
| Americas | US dollar, Brazilian real, Argentine peso, Chilean, Colombian, Guatemalan and Mexican pesos, Ecuador's sucre, Peru's sol |
| Asia | Indian rupee, yen, Straits dollar, Siam's baht |

The kinds are those R-100 used: `inconvertible` for a suspension, `peg` for a return to coin or a parity set by law, `devaluation` for less
metal in the coin or a lower official rate.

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

- **Germany, Scandinavia, Switzerland, Canada, Uruguay and the Netherlands Indies:** nothing in the books read fits the present kinds. The
  mark's and the krone's moves to gold made new currencies, which are the lineage's.
- **Italy's suspension of the 1890s:** Conant (pp. 21–22) mentions it without a date.
- **US bank suspensions of 1814, 1837 and 1857:** acts of the banks, not of the currency's law. Left out by choice.
- **Not read:** Wikipedia refused requests (429) after about a dozen, and I stopped. Unread: the articles on the Costa Rican colón, Venezuelan
  bolívar, Newfoundland dollar, boliviano, Argentine peso moneda nacional, Latin Monetary Union, Egyptian pound, Swedish riksdaler, Haitian
  gourde, Cuban peso, Salvadoran colón, Nicaraguan córdoba, Panic of 1837 and Great Recoinage of 1816.

## For the user to decide

### 1. A new kind, `standard`: "changed its metal standard"

No present kind covers a country that adopts gold, or closes its mints to silver, while its notes stay payable. Recommended: add it. These
are ready; the quotes were checked on 2026-12-18.

| Currency | Date | Event | Source | Quote |
| -------- | ---- | ----- | ------ | ----- |
| GBP | 1816 | gold standard by law | `shaw-1895`, PDF p. 290 | "that statute of 1816 (56 Geo. III. c. 68), which established the gold standard in England" |
| NLG | 1847-11-26 | silver standard | `shaw-1895`, pp. 354–355 | "Act of 26th November 1847. This Act definitely established the silver standard" |
| NLG | 1875-06-06 | gold standard | `shaw-1895`, p. 355 | "the law of 6th June 1875, which introduced the gold standard" |
| USD | 1873-02-12 | silver dollar dropped | `laughlin-1895`, PDF p. 143 | "The act of February 12, 1873", "is known as the act which demonetized the silver dollar" |
| BEF | 1873-12-18 | silver coinage controlled | `willis-1901`, p. 167 | "the law of December 18, 1873, which had first inaugurated governmental coinage control in the countries of the Latin Union" |
| Latin Union | 1874-01-30 | free coinage of silver ended | `laughlin-1895`, PDF p. 211 | "withdrawing from individuals the full power of free coinage" |
| X-FRR | 1876 | silver five-franc pieces suspended | `willis-1901`, p. 165 | "the coinage of silver five-franc pieces was suspended at the French mint" |
| ESP | 1878 | silver coined only for the state | `muhleman-1895`, p. 79 | "Silver coinage was suspended in 1878, except on Government account" |
| X-AHG | 1879-03 | mints closed to silver | `shaw-1895`, PDF p. 424 | "In March 1879 the Austrian and Hungarian Mints were closed to the coinage of silver on private account" |
| X-OTL | 1881 | gold standard | Wikipedia, "Ottoman lira" | "In 1881, the gold standard was adopted and continued until 1914." |
| X-ROE | 1890 | gold standard | `muhleman-1895`, p. 84 | "in 1890 the single-gold standard was adopted" |

The US Gold Standard Act of 14 March 1900 (Conant, PDF p. 450) also belongs here; its quote still has to be chosen. India's closing of the
mints in 1893 is in the app as a `peg` at 16d, and could move to the new kind.

### 2. Spain: 1883 or 1891?

- Wikipedia: "In 1883 the peseta went off the gold standard".
- Martínez-Ruiz and Nogues-Marco for the Banco de España (`bde-estudios-66`, PDF p. 30): notes paid in gold fell "de un 7 % en 1884 a un 3 %
  en 1891", after which the bank "dejó definitivamente de convertir los billetes por oro". They call 1883 symbolic (PDF p. 96).

Recommended: one `inconvertible` event in 1891 from the Banco de España's study, tier B, its text saying that 1883 is often given. Spain has no early
event until this is settled.
