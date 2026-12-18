# R-120 handoff: currencies still missing, Europe

| Field                 | Value                                                                   |
| --------------------- | ----------------------------------------------------------------------- |
| Task                  | R-120                                                                   |
| From                  | Claude Code (Claude Opus 5.5)                                           |
| Date                  | 2026-12-18                                                              |
| Checkout and baseline | `main` at `2e26324c`; committed data; no changes to the app or its data |
| Report                | [REPORT.md](REPORT.md)                                                  |

## Outcome

Eight currencies proposed in seven places. Recommended: the first five places (Danzig gulden; Roman scudo with the Papal lira; Sardinian lira; Maltese
scudo; Lombardo-Venetian lira). Nothing is to be added until the user approves.

## Acceptance criteria

| Criterion                                         | Met?   | Evidence                                                                                            |
| ------------------------------------------------- | ------ | --------------------------------------------------------------------------------------------------- |
| At least five proposed in full                    | yes    | REPORT.md §§1–7; entries below                                                                      |
| Failed searches recorded                          | yes    | REPORT.md, "Not proposed", and each section's symbol line                                           |
| Existing currencies checked first                 | yes    | REPORT.md: Switzerland, Norway, Sicily, the Lombardo-Venetian florin                                |
| S1–S5 (quotes, licences, comparison, tiers, gaps) | partly | Each value has an independent check, but Tate and one Danzig law were read only as OCR; see the end |

## Proposed entries

Years are inclusive. Ratios are old units per new unit. Entries go in `scripts/data/older-currencies.ts`; silver goes in `scripts/data/sources/ancient.ts` style
(`Standard[]`, hub XAG). Quotes are in REPORT.md, figures in [data/values.csv](data/values.csv).

| Code    | Name, aliases                                                   | Issuer, economy      | Years     | Units                      | Symbol  |
| ------- | --------------------------------------------------------------- | -------------------- | --------- | -------------------------- | ------- |
| `X-PLD` | Danzig gulden; Danziger Gulden, gulden gdański                  | PL, new economy      | 1923–1939 | 100 Pfennig                | G, after |
| `X-ITR` | Roman scudo; scudo romano, scudo pontificio, Papal scudo        | IT                   | 1753–1866 | 10 paoli, 100 baiocchi     | none    |
| `X-ITH` | Papal lira; lira pontificia                                     | IT                   | 1866–1870 | 100 centesimi              | none    |
| `X-ITS` | Sardinian lira; lira sarda, lira nuova di Piemonte              | IT                   | 1816–1861 | 100 centesimi              | none    |
| `X-MTS` | Maltese scudo; scudo maltese, skud Malti                        | MT                   | 1755–1825 | 12 tarì, 240 grani         | none    |
| `X-ITV` | Lombardo-Venetian lira; lira austriaca, svanzica                | IT                   | 1823–1858 | 100 centesimi              | none    |
| `X-MEP` | Montenegrin perper; перпер                                      | ME                   | 1906–1918 | 100 para                   | none    |
| `X-ITO` | Sicilian onza; oncia, onza siciliana                            | IT                   | 1785–1820 | 30 tarì, 600 grani         | none    |

All eight codes are free in the catalogue at the baseline.

## Links

| From → to             | Date       | Ratio           | Tier | Note                                                                           |
| --------------------- | ---------- | --------------- | ---- | ------------------------------------------------------------------------------ |
| `X-DEP` → `X-PLD`     | 1923-10-20 | 750,000,000,000 | C    | Liganda only. Shown, not converted: the mark fell by the day                   |
| `X-PLD` → `X-DER`     | 1939-09-30 | 1.428571        | B    | Derived from 0.70 reichsmark a gulden, the rate for notes; bank assets at 0.47 |
| `X-ITR` → `X-ITH`     | 1866       | 0.186047        | B    | Derived: 1 / 5.375                                                             |
| `X-ITH` → `ITL`       | 1870       | 1               | B    | At par, coin for coin                                                          |
| `X-ITS` → `ITL`       | 1861-03-17 | 1               | B    | At par; `ITL` starts in 1862 in the catalogue                                  |
| `X-MTS` → `GBP`       | 1825-12-25 | 12              | B    | Not a primary successor link: sterling replaced it as the unit of account       |
| `X-ITV` → `X-AHG`     | 1858       | 3               | C    | Three lire to the convention gulden; the new florin of 1858 was 5% lighter     |
| `X-MEP` → `X-YUA`     | 1921-06-07 | 1               | C    | Coin only; paper went at 5 to 1 in 1919. Shown, not converted                  |
| `X-ITO` → `X-ITN`     | 1820-12-31 | 0.333333        | B    | Derived: 3 ducats to the onza                                                  |

## Draft histories

- **Danzig gulden.** The Free City of Danzig made its own money in October 1923, when the German mark it used was collapsing. The gulden was set at a twenty-fifth of a pound.
  When sterling left gold on 21 September 1931 Danzig kept its gulden on gold. On 2 May 1935 it cut the gold value by 42%, to the level of the złoty. Germany annexed the city
  on 1 September 1939 and exchanged the notes at 70 pfennigs.
- **Roman scudo.** The money of account of the Papal States, divided into ten paoli and a hundred baiocchi. Its silver hardly changed from 1753 to 1866. Larger payments were made
  in the notes of two Roman banks, which passed below the value of coin. French accounting replaced it for a few years from 1810. The Papal lira took its place in 1866.
- **Papal lira.** Pius IX matched his coinage to that of France and Italy in 1866, at 5.375 lire to the scudo. It ended when Italy took Rome in 1870.
- **Sardinian lira.** After Napoleon the Kingdom of Sardinia kept the franc's weight under an Italian name. The lira of 1816 had the silver of a French franc and passed beside it.
  In 1861, when Italy was united under the same king, it became the Italian lira at par.
- **Maltese scudo.** The money of the Knights of Malta, kept in scudi, tarì and grani. After the Knights left in 1798 their coins grew scarce, and scudi were counted in Sicilian and
  Spanish dollars. Britain made sterling the unit of account at the end of 1825, with twelve scudi to the sovereign.
- **Lombardo-Venetian lira.** Austria gave Milan and Venice one lira in 1823, a third of its own gulden. It replaced the Napoleonic lira, the Milanese lira and the Venetian lira. The
  Austrian florin replaced it in 1858.
- **Montenegrin perper.** Montenegro's first currency, named after the Byzantine hyperpyron and equal to the Austrian krone. After the country joined the Kingdom of Serbs, Croats and
  Slovenes its notes were exchanged at five to the dinar, and its coins later at par.
- **Sicilian onza.** Sicily counted in onze of thirty tarì, each worth half a Neapolitan tarì. The names were dropped for Naples's ducats and grani at the end of 1820.

## Proposed golden tests

- 1 `X-PLD` in 1938 → 0.18844 USD, ±0.5% (1 / 5.3067), tier B.
- 100 `X-PLD` in 1936 → `X-PLL`: 99.8, ±0.5%: par with the złoty by law.
- 1 `X-ITR` in 1850 → 5.38 `X-FRR` by silver, ±1%, tier C: the legal 5.375.
- 1 `X-ITS` in 1830 → 1 `X-FRR` by silver, ±0.5%, tier C.
- 100 `X-ITV` in 1840 → 86.6 `X-ITS`, ±1%, tier C: the legal 87.

## Quantitative impact

New currencies only: no existing figure should change. Not measured, as no builder was run. Danzig's price series would add an economy with fourteen years. Check on integration
that `X-DEP`, `ITL`, `GBP`, `X-AHG` and `X-ITN` keep their present routes, since new links can open new ones.

## Decisions needed

1. Which to add. Recommended: the first five places.
2. The codes above.
3. Danzig as an economy of its own, with the League's cost of living. Recommended: yes; Poland's prices are in another currency.

## Documents to update

On integration: m0-data-sources.md (a dated pass), deep-history-backlog.md and data-backlog.md, TODO.md, and the Neapolitan ducat's alias if the onza is added.

## Not checked

- Tate's figures on the page image, and the fraction of the pound in Danzig's law of 20 October 1923 (garbled in the OCR; "25 Gulden" is read in the gazette four days later).
- Chalmers on Malta and the _Statesman's Year-Book_ were read as text.
- The pictures were chosen by title and licence only. Look at each before using it.
- `pnpm data:citations` has nothing to test yet: no citation was added.

## Follow-up tasks

None opened. Candidates: Norway's price index before 1816 (its unit, then Norway as issuer of the Danish money); the old Piedmontese lira.

## Review (Claude Code, 2026-12-18)

Integrated, as the user decided: places 1 to 5. The perper and the onza are left for later (R-122). Departures from the proposal:

- **Maltese scudo, 1801–1825:** by the Sicilian dollar's silver (9.10 g, tier C), not by sterling's 12 scudi carried back (D). Sterling was paper until 1821,
  so the later rating would have carried its fall into the scudo.
- **Links:** all six are shown and not used to convert. Danzig's 0.70 reichsmark was "a favourable exchange rate": the market's was about 0.47.
- **Lombardo-Venetian lira to `X-AHG`:** 2.85 lire from 1 November 1858, not 3. Three was its ratio to the old convention gulden, which the new florin replaced.
- **Sardinian lira:** gains the symbol "L.", from its own coins.
- **Pictures:** `Dritto e rovescio Scudo 1853.png`, first listed for the Papal States, is a Lombardo-Venetian scudo by its own description. Not used there.
