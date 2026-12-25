# R-126: Events for Asian and African currencies that have ended (report, 2026-12-19)

For ChronoFX, task [R-126](../../BACKLOG.md#r-126). Builds on R-100, R-116 and R-117. Researched and integrated by Claude Code (Opus 5.5) the same day.
**Derived** marks arithmetic of mine.

## Answer

85 of the 106 currencies now have an event: 188 events in all (109 pegs, 53 devaluations, 15 revaluations, 6 floats and 5 ends of convertibility).
56 are tier A, 130 tier B and 2 tier C. They are listed in [data/events.csv](data/events.csv) and held, with their quotes, in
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

## The currency boards' own laws (2026-12-19)

The user opened Johns Hopkins's Digital Archive on Currency Boards in a browser and approved the downloads (eight files, then six more). Its folder "Currency Board Laws" holds
photographs of the laws. They have no text layer, so the quotes are read by OCR and were compared with the page images.

| Event | What the law or report says | Change |
| ----- | --------------------------- | ------ |
| X-XWP 1913 | The Board's notice of June 1913: coins of British weight and fineness, changed at par | B to A |
| X-KER 1920-03-02 | The order fixed the rupee provisionally at 8½ to the pound, about 2s 4d (Board's report to June 1921, p. 2) | **Corrected** from 10 to the pound; B to A |
| X-EAF 1920 | Stabilised at 2s (p. 3) | B to A |
| X-SRP 1940 | Act No. 32 of 1938, s. 17: notes for sterling "of the same face value". The day is Schuler's | B to A |
| YDD 1965 | Law No. 10 of 1964, s. 3: "a parity of one pound sterling". The day is Schuler's | B to A |
| X-TZZ 1908 | Decree No. 3 of 11 March 1908, art. 11: the Indian silver rupee is the standard coin. The coin part was to start on a day to be named, which wasn't found | Date corrected from 1 January; B to A |
| X-MYD 1939 | Straits Ordinance No. 23 of 1938, s. 5: a dollar for 2s 4d. In force 21 October 1938, before the catalog's first year for this dollar | New, A |
| X-KER 1906 | Order in Council of 10 February 1905, art. 13: sovereigns legal tender at 15 rupees. It was to start on a day to be proclaimed, not found; dated from the currency's first year | New, A |
| X-XMB 1953 | Singapore Ordinance No. 42 of 1951, s. 5: a dollar for 2s 4d. Schuler has the board at work from 1 January 1952; dated from the catalog's first year | New, A |
| X-SOM 1950 | Ordinances of 16 May 1950, reprinted in the Cassa's history (Rome, 1966): No. 14, art. 2, a gold parity of 0.124414 g; that on the exchange, arts. 5 and 7, one somalo for one East African shilling, with debts converted on 22 May. The same book's table (p. 42) has 20 to the pound and 7.14286 to the US dollar | B to A |

- **Sarawak** (Zou and Kim, 2022, B): the notes of 1880 were payable in Mexican dollars. The Straits dollar became the standard coin on 30 November 1904,
  and the rate was 2s 4d from 29 January 1906. Schuler's par with the Straits dollar from 1880 is kept only from 1904: the Straits had no dollar of their own in 1880.
- **Somalia:** the agreement of 1950 (Italian law No. 677 of 1954) and the decree of 1958 (No. 1131) give no rate. The ordinances do, as above.
- **The Straits dollar's peg of January 1906 stays B.** Ordinance No. I of 29 January 1906 lets notes be issued for gold "at a rate of exchange to be notified by an Order
  of the Governor in Council". The Order itself, which holds the rate of 2s 4d, isn't in the file.
- **The East African rupee's rates** are now B for 1906–1919: the order of 1905 (art. 4, p. 22) makes the Indian rupee the standard coin. 1920 stays C, as the rupee was
  revalued in March and replaced within the year.
- **The East African shilling (added 2026-12-24)** is now A. Zanzibar's Currency Decree, No. 21 of 1935, s. 4 (p. 103), has "twenty shillings to the pound or pound sterling",
  and its preamble (p. 101) names the Order in Council of 10 August 1921 that made the shilling the standard coin of Kenya and Uganda. The day, 1 January 1922, is Schuler's.
  The same section has 1½ shillings to the Zanzibar rupee, and is now cited for that changeover. The decree's own first day was left to a notice, not found.
- **The Rhodesia and Nyasaland pound (added 2026-12-24)** is now A: the IMF's schedule of 30 June 1958 has it at parity with sterling (Annual Report 1958, p. 205). The day is Schuler's.
- **The Rhodesian pound of 1964 stays B.** The IMF's reports of 1965–1969 print no rate for it. The Board of Trade's _The Commonwealth and the Sterling Area_, No. 87 (1967), p. 78,
  lists the currencies that weren't at parity with sterling, without Rhodesia. That implies parity but doesn't state it. Read in the archive's preview only.
- **Fourteen events from 1953 to 1979 (added 2026-12-24)** are now A, on the IMF's own reports. The tables were read on the page images.

| Event | IMF Annual Report | Day |
| ----- | ----------------- | --- |
| YDD 1972-01-12 | 1972, p. 64: central rate of 0.416667 to the SDR, set 1/12/72. At 1.08571 dollars to the SDR, 2.60571 dollars (**derived**) | IMF |
| X-IDP 1959-08-25 | 1960, p. 130: "A new basic exchange rate of Rp 45.00 per U.S. dollar" | IMF |
| KRH 1953-02-15 | 1954, p. 99: "from 60 to 180 per U. S. dollar", after "the currency reform of February 1953" | Schuler |
| KRH 1961-02-02 | 1962, p. 206: 1,250 to the dollar. Already cited; now the event's source | Schuler |
| X-SVP 1955-11-17 | 1957, p. 137: "the official exchange rate is 35 piastres per U.S. dollar" | Schuler |
| X-SVP 1966-06-18 | 1972, p. 64: 80 on 13 August 1971 | Schuler |
| X-KHL 1969 | 1972, p. 62: 55.5419 on 13 August 1971 | Year from the UN |
| X-LRK 1964-01-01, 1972-04-03, 1975-03-31 | 1972, p. 63: 240 on 13 August 1971; 1973, p. 71: 600; 1975, p. 69: 750 | Schuler |
| X-LAL 1976-06-15, 1978-05-01 | 1976, p. 71: 200; 1979, p. 99: 400 | Schuler |
| GNS 1973-02-13 | 1973, p. 71: 0.036 gram of gold. At 42.2222 dollars an ounce, 20.463 to the dollar (**derived**) | Schuler |
| MVP 1979 | Exchange arrangements, 1981, p. 272: 7.50 since April 1979 | IMF (month) |

- **Checked in the same reports and left at B:** the Guinean franc of 1972 (the IMF keeps a rounded 247 to the SDR, which gives 227.5 to the dollar, not 227.36) and the
  syli of 1972 (its gold value is printed only from 1973); Malaya's par value of 1962, the won of 1945–1951, the hwan of January 1961, the riel of 1956 and 1971–72,
  the kip of 1957–58, the piastre of 425 and the rial Saidi, for which the reports print no matching rate.

## Sources

| Source | Used for | Terms |
| ------ | -------- | ----- |
| IMF, Annual Reports, 1947–1979, and reports on exchange arrangements, 1981–2017 | Colonial par values of 1946 and 1949; Angola, Equatorial Guinea, Guinea, Indonesia, Korea, Laos, Cambodia, South Vietnam, the Maldives, Yemen, Zimbabwe | © IMF; short quotes |
| Schuler, _Tables of modern monetary history: Africa_ and _Asia_ (3rd versions, December 2005), read in the Wayback Machine | Most pegs and devaluations, with days and laws, B | © the author; short quotes. Cited as work in progress, as it asks |
| League of Nations, _Statistical Year-Books_ 1941/42 and 1942/44 | China and the occupation yuan, B | As recorded for R-100 |
| Laws and first reports of the currency boards, in the Johns Hopkins Digital Archive on Currency Boards | West and East Africa, Southern Rhodesia, South Arabia, Zanzibar, Malaya, Somalia, A | The archive says public domain, or posted with permission; short quotes |
| Zou and Kim (2022), _Studies in Applied Economics_ 225 | Sarawak, B | © the authors; short quotes |
| Chalmers (1893), Conant (1915) | The Cape, Ceylon, Mauritius; Taiwan, B | Public domain |
| Pamuk (2000), Huff (2020) | The kuruş, Egypt; Japanese occupation money, B | ©; short quotes |
| UN, _Statistical Yearbook_ 1974; Deutsche Bundesbank, _Metadata on the exchange rate statistics_ (2025) | The riel; single days, B | As recorded before |
| Liganda, _Monetary History_ (liganda.ch), pages on Portuguese India, Mozambique, South Vietnam and North Korea | Laws and days, B or C | No licence stated; short quotes |
| _Imperial Gazetteer of India_ (1909); Law, _Modern Hyderabad_ (1914) | Hyderabad, A and C | Public domain |
| Wikipedia | Where nothing else was found: the rupie, the ryō, Mengjiang, Timor, the old Malayan dollar in 1967, B | CC BY-SA; quoted |

The archive refuses scripts (HTTP 403) but opens in a browser. It also has the laws of Burma, Iraq, Qatar and Dubai, the Straits Settlements, Sudan
and others, unread here. The copies of Schuler's pages are in the gitignored `.cache/research/R-126/`, and the laws in `.cache/books/`.
