# R-126: Events for Asian and African currencies that have ended (report, 2026-12-19)

For ChronoFX, task [R-126](../../BACKLOG.md#r-126). Builds on R-100, R-116 and R-117. Researched and integrated by Claude Code (Opus 5.5) the same day.
**Derived** marks arithmetic of mine.

## Answer

85 of the 106 currencies now have an event: 180 events in all (103 pegs, 51 devaluations, 15 revaluations, 6 floats and 5 ends of convertibility).
28 are tier A, 147 tier B and 5 tier C. They are listed in [data/events.csv](data/events.csv) and held, with their quotes, in
`scripts/data/currency-events-asia-africa.ts`. The other 21 are explained below.

## Why 21 have no event

No change was found for these in the sources below. That isn't proof there was none.

| Code | Years | Why none |
| ---- | ----- | -------- |
| X-AFR | 1891–1922 | Silver coin of one weight throughout (Schuler). Its gold value followed silver |
| X-CNL, X-CNT | 1644–1856, 1856–1933 | Weights of silver. The tael's end in 1933 is the lineage's |
| X-CNW | to 1912 | Copper coin whose rate against silver was the market's |
| X-CNR | 1948–1955 | Official rates changed often and followed prices (Schuler: "crawling peg"). Schuler's rates for 1950–1952 have no days |
| X-GBP-ZA | 1825–1909 | It was the British pound, on gold with Britain throughout |
| X-GHA | 1817–1889 | Gold dust by weight. The law of 12 April 1889 that ended it is the lineage's |
| X-INH | 1643–1818 | Gold coin whose rate against silver was the market's. The Madras rupee replaced it in 1818 (Chalmers, p. 349) |
| X-INM | 1540–1835 | Many mints and weights. No single dated change after 1800 but its end |
| X-INW, X-MLC, X-NGC | to 1860 and 1900 | Cowries: no issuer and no official rate |
| X-IRT | 1501–1824 | Cut in weight many times, but no dated source was found |
| X-KRJ | 1633–1905 | The 100-mun coins of 1867 were worth 5–7% of their face in metal (Schuler), but they were a new coin, withdrawn by 1869. The mun's own weight wasn't changed by a dated law |
| X-NPM | 1650–1931 | Silver coin. Its rate against the Indian rupee hardly moved before 1930 (Schuler) |
| X-RUS | 1919–1920 | Paper money of a civil war, never with a fixed rate |
| X-TZS | 1882–1908 | Silver coin, passing as the Maria Theresa thaler. No change found |
| X-XTB | 1763–1941 | Silver coin slowly debased. No dated change found |
| X-ZWF, ZWR | 2009, 2008–2009 | Hyperinflation: rates moved daily, then the currency was given up |
| ZRN | 1993–1998 | Floating from its start, as the zaire had since 1984 (Bundesbank, p. 57) |

## Choices made

- **Pegs at introduction are events here.** R-117 left out a currency that took over another's peg when the lineage shows it. This task asks for
  the colonial and occupation pegs first, so a peg set by the law or bank that introduced the currency is included.
- **A floating start is an event only where it was a change.** The Tajik rouble (TJR) replaced a currency tied to Moscow. The new zaire didn't.
- **Debasements of the kuruş** (1789, 1810, 1829, and the rise of 1832) are devaluations and a revaluation, as the app has the US cut in gold of
  1834. Only the largest steps of Mahmud II's ten coinages are given, by the years of Pamuk's table 12.1 (p. 191).
- **Repeated small moves are one event or none:** the South Vietnamese piastre after July 1972, the riel after 1972, the Philippine peso after January
  1902 (its official rate followed silver every few weeks), the old Taiwan dollar after 1946.
- **Non-devaluations are revaluations** where the rate in the anchor changed (the rand-area and franc-area currencies against the dollar in
  1972–1973, the Maldivian rupee against sterling in 1967).

## Doubts

- **Schuler's tables** are a draft by their author's own label, and some of their page references are blank. They cite the law for most entries, and
  agree with the IMF where both were checked, but for these:
  - The **riel's** fall to 55.54 is dated 18 August 1968. The UN's end-year rates are 35.00 for 1968 and 55.54 for 1969 (Statistical Yearbook 1974, p. 673),
    and the French franc fell in August 1969. The app has 1969.
  - The **German East African rupie** is given as 1.33⅓ rupees to the mark. It was the reverse: 15 rupien to 20 marks.
  - The **gold yuan** is given as 4.05 to the US dollar. Its gold content of 0.2217 g makes 4.01 (**derived**, 0.888671 ÷ 0.2217), so no rate is stored.
  - **Mozambique's** order is dated both 26 May 1854 and 1856. The event is 1854, at C.
  - The **Cape's** 1s 6d rate is dated 1 December 1826. Chalmers has 1 January 1826 (p. 235), which is used.
- **Central Reserve Bank yuan:** Wong (2025, p. 70) has 18 yuan to the yen from 1942. Against the League's 4 yuan to the yen in December 1941, that looks like
  18 yen to 100 yuan the wrong way round (an inference, not checked in another source). The 1942 change is left out.
- **Hyderabad:** the currency act's year is 1917–18, and whether 7 to 6 was already the rate then isn't stated, so C.
- **North Korean won (1958) and the South Vietnamese đồng (1976)** rest on Schuler alone, who doubts the second, so C.
- **Portuguese India (1881)** rests on Wikipedia for the rate and Schuler for the year, so C.
- **The military yen in Hong Kong** rose to 4 dollars in July (Wikipedia) or August 1942 (Schuler). The event has the year only.
- **The Malaya and British Borneo dollar** may have fallen with sterling in November 1967. No source at hand says so, so it isn't in.

## Sources

| Source | Used for | Terms |
| ------ | -------- | ----- |
| IMF, Annual Reports, 1947–1968, and reports on exchange arrangements, 1981–2017 | Colonial par values of 1946 and 1949; Angola, Equatorial Guinea, Guinea, Indonesia, Korea, Yemen, Zimbabwe | © IMF; short quotes |
| Schuler, _Tables of modern monetary history: Africa_ and _Asia_ (3rd versions, December 2005), read in the Wayback Machine | Most pegs and devaluations, with days and laws, B | © the author; short quotes. Cited as work in progress, as it asks |
| League of Nations, _Statistical Year-Book_ 1941/42 | China and the occupation yuan, B | As recorded for R-100 |
| Chalmers (1893), Conant (1915) | The Cape, Ceylon, Mauritius; Taiwan, B | Public domain |
| Pamuk (2000), Huff (2020) | The kuruş, Egypt; Japanese occupation money, B | ©; short quotes |
| UN, _Statistical Yearbook_ 1974; Deutsche Bundesbank, _Metadata on the exchange rate statistics_ (2025) | The riel; single days, B | As recorded before |
| Wikipedia | Where nothing else was found: the rupie, the ryō, Mengjiang, Timor, Goa, B or C | CC BY-SA; quoted |

**Not read:** the papers of Johns Hopkins's Institute for Applied Economics on African and Asian currency boards (sites.krieger.jhu.edu refused
the download, HTTP 403, and wasn't tried again). They print the boards' own laws and reports, and would give tier A for the pegs of West and East Africa, Malaya, Southern
Rhodesia and Yemen. The copies of Schuler's pages are in the gitignored `.cache/research/R-126/`.
