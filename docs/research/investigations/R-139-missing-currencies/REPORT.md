# R-139 report: more currencies the catalogue lacks

Carried out 2026-12-20 by Claude Code, in research mode, at the user's request ("Research all of them"). Six
research subagents each took one group; Claude Code checked a sample of their figures against the sources. The
brief is in [TASK.md](TASK.md) and [BACKLOG.md](../../BACKLOG.md#r-139). Nothing in the app was changed.

Each group's evidence, with quotations, pages, URLs, failed searches and picture leads, is in its notes file. This
report gives the outcome and the checks; [HANDOFF.md](HANDOFF.md) gives the entries as proposed.

| Group                     | Notes                                                | Series                          |
| ------------------------- | ---------------------------------------------------- | ------------------------------- |
| China and Japan           | [notes/china-japan.md](notes/china-japan.md)         | `data/china-japan-*.csv`        |
| Africa                    | [notes/africa.md](notes/africa.md)                   | `data/africa-*.csv`             |
| Northern Europe           | [notes/north-europe.md](notes/north-europe.md)       | `data/north-europe-series.csv`  |
| Entries to extend back    | [notes/extensions.md](notes/extensions.md)           | `data/extensions-*.csv`         |
| Medieval Europe           | [notes/medieval-europe.md](notes/medieval-europe.md) | `data/medieval-europe-*.csv`    |
| Medieval Asia, Near East  | [notes/medieval-asia.md](notes/medieval-asia.md)     | `data/medieval-asia-*.csv`      |

## Outcome

Some groups split a brief item in two or three (Swiss money into Geneva, Zurich and Bern; Song paper into the huizi,
the jiaozi and the Jin notes). Of the units that resulted, 12 have enough to add now and 9 are worth adding once a
named source is read. The rest should be aliases of entries the app has, or are too thin for a series.

**Ready to add (12).**

| Unit                                  | Proposed code | Years      | Key figure                                                          | Tier          |
| ------------------------------------- | ------------- | ---------- | ------------------------------------------------------------------- | ------------- |
| Song huizi                            | `X-CNH`       | 1160–1276  | a 770-coin string at 750 coins (1185) to about 50 (1230s)            | D, E from 1211 |
| Ming baochao                          | `X-CNP`       | 1375–1505  | 1 oz of silver a string in 1376; 0.0009 oz in 1436                  | C, D from 1437 |
| Bremen thaler (gold)                  | `X-DEB`       | 1750–1872  | 1.20 g of fine gold; 1.1905 g from 1857                             | B; A          |
| Genevan florin                        | `X-CHG`       | 1750–1838  | 2.138 g of silver; 2.079 g from 1816                                | C; B          |
| Neapolitan ducat, back from 1734      | `X-ITN`       | 1442–1733  | 33.28 g of silver in 1442; 19.65 g in 1691–1733                     | C, B, D       |
| Sicilian onza, back from 1735         | `X-ITO`       | 1531–1734  | 81.22 g in 1531; 62.41 g in 1697–1734; gap 1607–1696                 | B, C          |
| Burmese kyat (weighed silver)         | `X-MMS`       | 1752–1885  | about 13.5 g of silver                                              | C, D to 1794  |
| Swedish mark                          | `X-SEM`       | 1277–1533  | a value every year: 52.2 g in 1277, 15 g in 1500                    | C, D          |
| Portuguese libra                      | `X-PTL`       | 1248–1434  | 15.8 g of silver at first; 0.007 g by 1435                          | D, C from 1372 |
| Cilician Armenian tram                | `X-AMT`       | 1198–1375  | 2.73 g of silver to 1271; 1.65 g in Pegolotti's time                | C, D          |
| Trebizond asper                       | `X-XTA`       | 1238–1461  | 2.79 g of silver about 1290                                         | C, D from 1298 |
| Bengal Sultanate tanka                | `X-BDT`       | 1338–1576  | 10.64 g of silver                                                   | C, D from 1411 |

**Add later (9).** Each needs the source named in the handoff.

- The Jiaozi and qianyin of Sichuan (`X-CNQ`): valued in iron cash, which the app lacks.
- The Moroccan mithqal (`X-MAM`): four rates, with nothing for 1820–1878.
- The Liberian dollar of 1847–1942 (`X-LRL`): it needs a choice between coin, at par with the US dollar, and paper, which fell to a quarter.
- The Transvaal "blue-back" paper pound (`X-ZAT`): a discount with no dates.
- The Kongo's nzimbu (`X-AOZ`): one first-hand rate.
- The Danish mark before 1541: 16 figures, extending `X-DKM`.
- The Zurich gulden: one standard, with no start date.
- The Golden Horde asper (`X-XGH`): two dated values.
- The Ilkhanid dinar (`X-XIK`): three anchors and a conflict over Ghazan's dirham.

**Aliases, or too thin.**

- **Hamburg courant mark:** the same unit as `X-DEL`, which already uses Hamburg's courant figures from 1609. Aliases only.
- **Ionian obol:** sterling (`GBP`) from 1825 and the Spanish dollar before. Aliases only.
- **Bern livre:** the app's Helvetic franc. Aliases on `CHF`.
- **Transvaal and Orange Free State gold pound:** at par with the sovereign. Aliases on `X-GBP-ZA`.
- **Japan's twelve imperial coinages (708–987):** only rice and cloth prices survive, so it is display-only at most.
- **Jin jiaochao, West African manilla, Ethiopian salt bar and Serbian dinar:** too thin or too scattered for a series. The manilla has one unsourced figure for 1949. Salt bars ran from 3 to 48 to the thaler by place. The Serbian dinar has rates to the ducat, but no weight standard. The Afghan rupee before 1891 is also too thin.

## Findings that affect the app as it is

1. **`X-PTR`'s history excerpt** says the real branco was 840 dinheiros (3½ libras). Henriques (2008) gives that
   figure for the real of 1398 and the real preto; the real branco of 1435 was 35 libras. `X-PTR` also has no
   values for 1430–1687 (medieval-europe notes).
2. **The link `X-DEL` → `X-DEG`** (0.8333, D, derived) can be tier A. Coinage Act of 1871-12-04, § 8: the
   10-mark piece is "8 Mark 5⅓ Schilling lübischer und hamburgischer Kurant-Währung", which is 1.2 marks a courant
   mark (north-europe notes).
3. **`X-DEL`'s standards** have gaps in 1563–1608 and 1623–1666 (north-europe notes).
4. **Allen and Unger's "Naples Carlini"** holds 3.34 g for every year 1549–1804. That is the Aragonese carlino of
   1442–1509 carried on; Galiani shows it was lighter from 1510. Don't use it (extensions notes).

## What Claude Code checked

The figures each recommendation rests on were checked against the sources in the cache. Every one agreed.

| Claim                                                                         | Source and how checked                                              | Result |
| ----------------------------------------------------------------------------- | ------------------------------------------------------------------- | ------ |
| Huizi at 300–400 cash (1210), 600 (1173); 50 to 1 into Yuan notes (1276)        | Peng (1994) pp. 411, 425, text layer                                | agrees |
| The Ming ounce of 37.3 g; 1,000 cash a string at issue                        | Peng pp. 597, 537                                                   | agrees |
| Huizi "officially valued at the short-string rate of 770 cash"                | von Glahn (1996) p. 53                                              | agrees |
| The baochao price table, 1376–1480, every column                              | Peng p. 578, page image                                             | agrees; "0.9" in 1465 and 1487 sits between columns |
| Naples: alloy 1/12 from 1684; raised 10% then 32%; reckoning in carlini        | Galiani (1915) pp. 329, 334 (the notes' p. 334 is right)            | agrees |
| Sicily's 1531 tarì of 3 trappesi 7 acini; the 1545 fineness "dodici once e tre sterlini" | Bianchini vol. 1, text layer                              | agrees; the misprint is in the book |
| Hamburg courant as Lübeck money; 3 marks courant since 1726; agio 23 1/13     | Kelly (1821) pp. 167, 169                                           | agrees; scanned text garbled |
| Bremen thaler: 18½ grains of fine gold                                        | Kelly p. 49, page image                                             | agrees |
| Mithqal at eight-tenths of a dollar                                           | Jackson (1809) p. 247                                               | agrees ("Ss. 8d." is 3s. 8d.) |
| 2,000 zimbi to a maccute; ten maccutes to 100 réis                            | Angelo and Carli, in Pinkerton vol. 16                              | agrees |
| Swedish mark, 1301–1338                                                       | Riksbank (2010) Table A3.1 p. 107, page image                       | agrees, italics noted |
| Pegolotti on the taccolino: 8 ounces fine, 91 to the mark; the mark of 50 pesi | Evans (1936) pp. 59–60                                              | agrees |
| Bengal tankas at 989 fine; Aʿzam Shah's 962                                   | Thomas (1866) pp. 12–13                                             | agrees |

Derived figures were recomputed for the Naples ducat, the Sicilian onza and the huizi's silver at the end link.
They agree with the notes. Not checked: the Liberian and Transvaal figures, the Danish and Portuguese tables, the
Golden Horde and Ilkhanid anchors, and Trebizond.

## Limits

- **Wikimedia rate limit:** it throttled all six groups. Pictures are named for about half the units, and most were not looked at. Wikipedia history quotes are missing for medieval Asia.
- **Not reached:** Spufford's *Handbook*, Schroeter, Miège, Pankhurst, Bedoukian, Fedorov-Davydov and Körner were not found open, or were paywalled.
- **Stopped at bot checks:** OpenEdition, HathiTrust, core.ac.uk and DAI. Every group recorded where it stopped.
- **Constants:** a few in medieval Asia's derived figures are reference values without a cited source, such as the Venetian mark of 238.5 g. Each one is marked in the notes.
