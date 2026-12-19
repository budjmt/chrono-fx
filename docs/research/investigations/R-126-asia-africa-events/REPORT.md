# R-126: Events for Asian and African currencies that have ended (report, 2026-12-19)

For ChronoFX, task [R-126](../../BACKLOG.md#r-126). Builds on R-100, R-116 and R-117. Researched and integrated by Claude Code (Opus 5.5) the same day.
**Derived** marks arithmetic of mine.

## Answer

85 of the 106 currencies now have an event: 183 events in all (104 pegs, 53 devaluations, 15 revaluations, 6 floats and 5 ends of convertibility).
29 are tier A, 152 tier B and 2 tier C. They are listed in [data/events.csv](data/events.csv) and held, with their quotes, in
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
  - **Mozambique's** order is dated both 26 May 1854 and 1856. A second compiler has 26 April 1854, by local proclamation 55. The event has the year.
  - The **South Vietnamese đồng** is given as 1.875 to the US dollar from January 1976. The IMF has 1.85 (Annual Report 1976, p. 72), which is used.
  - **Hyderabad's** rate is given as fixed at 7 to 6 from 1858. The _Imperial Gazetteer_ (1909, pp. 57–58) has it "fluctuating violently in 1901 and 1902".
  - The **Cape's** 1s 6d rate is dated 1 December 1826. Chalmers has 1 January 1826 (p. 235), which is used.
- **North Korean won (1958), C:** Schuler has 1 won to the rouble until 1959, then 0.30 new won, each worth 100 old. Liganda's 30 old won fits the second, and is used.
  Its page names Schuler among its sources, so it isn't independent.
- **Hyderabad (1868), C:** Law (1914) gives the official rate as "Rs. 16-14-6". Read here as the premium on 100 Indian rupees, so 116.9 (an inference);
  no rate is stored.

## Settled on a second look (2026-12-19)

- **Central Reserve Bank yuan:** the League's year-book for 1942/44 (p. 202, read on the page image) has the Nanking yuan at 0.25 military yen in March 1941, 0.20 in
  March 1942 and 0.18 in May. So Wong's "1 yen equalled 18 CRB yuan" (2025, p. 70) is the wrong way round. The fall is now in.
- **Hong Kong's military yen** rose to 4 dollars in July 1942 (the same page), not August.
- **The Malaya and British Borneo dollar** did fall with sterling in November 1967, beside new dollars that didn't. Now in, dated 1967, since its line ends that June.
- **Goa's rupia** went onto the Indian standard on 1 May 1881, by a law of 12 April 1880. Now B.
- **Hyderabad:** the event of 1918 is withdrawn, as nothing dates a rate to the currency act. The Gazetteer dates the steady rate to 1904 (A).

## Sources

| Source | Used for | Terms |
| ------ | -------- | ----- |
| IMF, Annual Reports, 1947–1976, and reports on exchange arrangements, 1981–2017 | Colonial par values of 1946 and 1949; Angola, Equatorial Guinea, Guinea, Indonesia, Korea, Yemen, Zimbabwe | © IMF; short quotes |
| Schuler, _Tables of modern monetary history: Africa_ and _Asia_ (3rd versions, December 2005), read in the Wayback Machine | Most pegs and devaluations, with days and laws, B | © the author; short quotes. Cited as work in progress, as it asks |
| League of Nations, _Statistical Year-Books_ 1941/42 and 1942/44 | China and the occupation yuan, B | As recorded for R-100 |
| Chalmers (1893), Conant (1915) | The Cape, Ceylon, Mauritius; Taiwan, B | Public domain |
| Pamuk (2000), Huff (2020) | The kuruş, Egypt; Japanese occupation money, B | ©; short quotes |
| UN, _Statistical Yearbook_ 1974; Deutsche Bundesbank, _Metadata on the exchange rate statistics_ (2025) | The riel; single days, B | As recorded before |
| Liganda, _Monetary History_ (liganda.ch), pages on Portuguese India, Mozambique, South Vietnam and North Korea | Laws and days, B or C | No licence stated; short quotes |
| _Imperial Gazetteer of India_ (1909); Law, _Modern Hyderabad_ (1914) | Hyderabad, A and C | Public domain |
| Wikipedia | Where nothing else was found: the rupie, the ryō, Mengjiang, Timor, the old Malayan dollar in 1967, B | CC BY-SA; quoted |

**Not read:** the papers of Johns Hopkins's Institute for Applied Economics on African and Asian currency boards (sites.krieger.jhu.edu refused
the download, HTTP 403, and wasn't tried again). They print the boards' own laws and reports, and would give tier A for the pegs of West and East Africa, Malaya, Southern
Rhodesia and Yemen. The copies of Schuler's pages are in the gitignored `.cache/research/R-126/`.
