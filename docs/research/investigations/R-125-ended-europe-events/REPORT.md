# R-125: Events for European currencies that have ended (report, 2026-12-19)

For ChronoFX, task [R-125](../../BACKLOG.md#r-125). Builds on R-100, R-116 and R-117. Researched and integrated by Claude Code (Opus 5.5) the
same day. **Derived** marks arithmetic of mine.

## Answer

The app gains 75 events: 69 in 46 of the 76 currencies, and 6 for two Yugoslav dinars that already had some (YUN and YUM). They are 39 pegs, 20 devaluations, 9 suspensions of payment in coin, 5 floats, a revaluation and a
change of standard. Of these, 18 are tier A and 57 tier B. They are listed in [data/events.csv](data/events.csv) and held, with their quotes, in
`scripts/data/currency-events-ended-europe.ts`.

The other 30 have none. The reasons are below: for 14 the source or the lineage shows there is nothing to mark, and for 16 I found nothing firm, which
isn't proof.

## How the rules were applied

- **Pegs at the start count** (R-117), so the wartime currencies have theirs: 10, 2 or 20 to the Reichsmark.
- **Parity with a currency the lineage links at that rate** is not an event (R-117's rule for the Saint Helena pound).
- **`standard`** is used once: Germany's old silver thalers stopped being legal tender on 1 October 1907, and no parity changed.
- **A premium on foreign money** is a `devaluation` where the central bank fixed it for nearly all trade: Yugoslavia 1932 and 1933, Hungary
  1935. Exchange control by itself is not an event.
- **The Austro-Hungarian krone, 1914,** is a `float`, not `inconvertible`. Its notes were never payable in gold by law. What was suspended on 4
  August 1914 was the bank's duty to hold their value at the gold parity.
- **Russia's date** (1839) is the year, with the printed day in the text, as in R-116.

## Where sources disagree

| Currency | Point | What I did |
| -------- | ----- | ---------- |
| BGM | Wikipedia has the lev falling from 6.80 to 9.52 to the dollar on 29 July 1957. The statistical yearbooks the app uses keep 6.80 to 1961. | Left 1957 out. The 9.52 may be a rate for some payments only (inference). |
| X-RSO | Wikipedia has 250 Serbian dinars to the Reichsmark. The BIS (1942, p. 25) and Lemkin have 20. | 20 |
| X-SKS | Wikipedia has 10 Slovak korunas to the Reichsmark, devalued to 11.62 on 1 October 1940. The Slovak central bank's history has 11.62 from 4 April 1939. | 11.62 throughout (see below) |
| X-UAO | Wikipedia has the karbovanets introduced on 25 July 1942; a Kyiv museum, issued from 1 July. Bronnert has a decree of 4 July and roubles exchanged from 6 to 25 July. | 6 July |
| X-HUP | Hungary set premiums from December 1932, by goods and country. They became uniform in December 1935. | Marked 1935 only |
| X-SUB | The decree of 1936 is dated 29 February (BIS) or 1 March (League). | Dated by its effect, 1 April 1936 (League) |
| X-SUB | The League calls the change of October 1936 a new rate after the franc's devaluation. Against the dollar the rouble hardly moved. | `peg`, not `revaluation` |
| UAK | The IMF's yearly report has an official rate fixed from August 1993. The Bundesbank's list has the karbovanets floating to 1995. | Followed the IMF's dated entries |
| BAN | The IMF has the new dinar from July 1994, the app's lineage from August. | Dated by the year |
| HRD | The IMF's report for 1992 has the National Bank setting the rate; its report for 1993 has a market from 22 October. | `float` from 22 October 1993 |

## Why 30 have no event

Nothing to mark:

| Code | Why none |
| ---- | -------- |
| ADP | At par with the Spanish peseta throughout, which the lineage shows |
| MCF | At par with the French franc throughout, which the lineage shows |
| X-LTA | The German ostmark under a local name, at par; the lineage shows it |
| X-LVU | The rates of 27 March 1919, 2 papiermarks and 1½ tsarist roubles, are its two links |
| X-ITH | Set equal to the French franc at its start in 1866; its link to the scudo carries the rate. None found in its four years |
| X-SUA, X-SUC | Paper units of 1922–24, defined only by the notes they replaced, which the lineage shows |
| X-SUD | Set at 10 gold roubles at its start and passed on at that rate, which the lineage shows |
| XEU, X-EUA | Baskets. Changes of a basket's weights are not events (R-100) |
| CSD | The same dinar as YUM and RSD under a new name; managed throughout |
| BYB | Managed from before its start in the catalogue to its end. Its cash and non-cash rates were unified on 1 January 1995, which is not a kind of event |
| X-ATT | A trade coin worth its silver. Rates for it are other currencies' (Ethiopia's, Oman's) |
| X-ITM | Ended in 1807; a coin and unit of account worth its silver |

Nothing found:

| Code | What was looked at |
| ---- | ------------------ |
| X-YUO, X-YUG | The National Bank's official rate moved nearly every day. Its one great jump, for X-YUO on 10 November 1993, has no text to quote |
| BAD | Wikipedia and the IMF's reports for 1992–95. The first to have a Bosnian page, for 1995, describes only its successor. One website's table (liganda.ch) has it fixed at 30,000 to the Deutsche Mark on 11 April 1993 and 650,000 on 17 June 1993. It names no source for them and nothing confirms them, so they are a lead only |
| X-PLM | Wikipedia. It began equal to the German mark and lost its value in inflation; no dated act found. Polish accounts have it steady near 9.3 million to the dollar from February 1924, through intervention; none says a rate was fixed. The złoty's rate of 1924 is the lineage's |
| X-DEA, X-XFL, X-XTF, X-XVL, X-ITN, X-MTS | Coin and accounting units worth their silver. Wikipedia and Conant gave no dated change of value after 1800 |
| X-ITV | Treasury notes dated 1 April 1849 were withdrawn between 1850 and 1853, and the florin replaced the lira in 1858. The history of these notes in _Paper Money_ no. 58 (1975) calls only the issues of 1859 and 1866 forced currency, after the lira's end |
| X-ESB, X-ESV, X-ESY | Units of account of Catalonia, Valencia and Majorca. The sources the app already cites for them give no dated change; nothing else was read |
| X-ESE | Lasted four years (1864–68); no change found. Studies of the crisis of 1866 were seen only as search results, and none stated a suspension |
| X-PTI | The Azores' money at a quarter above Portugal's, which its link shows. The sources the app already cites give no dated change between 1794 and 1931. The University of the Azores' repository, which has papers on it, checks for bots and was not read |

## Sources

| Source | Used for | Terms |
| ------ | -------- | ----- |
| BIS, annual reports 1936, 1937, 1940, 1941, 1942 and 1954 | The rouble, the dinar, wartime rates, East Germany | © BIS; short quotes |
| League of Nations, _Statistical Year-Book_, editions 1932/33 to 1941/42; _Memorandum on Currency_ (1926) | Central and eastern Europe between the wars | As recorded for R-100 |
| IMF, exchange-arrangements reports 1993, 1994 and 1996, annual reports 1968 and 1970, and the press release of September 1949 | Ukraine, Moldova, Lithuania, Croatia, Bosnia, Malta | © IMF; short quotes |
| Norges Bank, its history pages; Danmarks Nationalbank, web appendix to its history (2018); Bank of Albania, its history (2003); NBP, _Obserwator Finansowy_ (2022) | Their own currencies, A | Each bank's; short quotes |
| Conant (1915) | Norway, Hamburg, Sardinia, Russia | Public domain in the US |
| Edvinsson (2010), ch. 4 | Sweden, 1809 and 1834 | Short quotes |
| Mises, in _Encyclopædia Britannica_, 12th ed. (1922) | Austria-Hungary, 1914 | Short quotes |
| Kursna Lista; Kunalipa.com; Sudskivestak.rs (2016, read in the Web Archive, as the site gave an error) | Yugoslavia, 1992–98 | CC BY 4.0 for the first; short quotes |
| Matić (2023); Bronnert, Geldscheine-Online | The days of the kuna's and the Protectorate koruna's pegs | Short quotes |
| Národná banka Slovenska, _A History of Central Banking in Slovakia_ (2013) | The Slovak koruna | © NBS; short quotes |
| _Gazzetta Ufficiale del Regno d'Italia_, no. 178 (1939) | Albania, 1939 | An official text; short quotes |
| Bronnert, Geldscheine-Online, part 3 on occupied Soviet territory | The karbovanets | Short quotes |
| De Matteo (2004), _Storia economica_ | The Papal States, 1865 | Short quotes |
| Chigi, _Diario_, vol. 2, p. 26, in Italian Wikisource | The Papal States, 1848 | Public domain |
| Deutsche Bundesbank, _Metadata on the exchange rate statistics_ | Latvia, Moldova, at B as in R-117 | As recorded for R-100 |
| Federal Reserve, _Review of Foreign Developments_ no. 37 (1946) | Poland 1946, the rouble of 1937 | US government work |
| Wikipedia, English and Lithuanian; The Moscow Times (2013); Presidential Library, Russia | Where nothing better was found | CC BY-SA; short quotes |

Not reached: the IMF's working paper 17/274, on the Banca Romana, and a Mises Institute article on Yugoslavia both refused the request (403). So did UPI's reports of April 1992 and June and July 1993.
The BIS's reports for 1932 and 1952 are not at the address the others follow (404).

## Yugoslavia's official rates, 1992–98

Kursna Lista republishes the National Bank's daily lists (`kursna-yu`, CC BY 4.0). The steps of 1992 and 1993 are in the series behind its chart,
not in its text, so each has a second source that states the rate: a court expert's table of devaluations (Sudskivestak.rs) or Kunalipa's table.
[data/yugoslav-official-steps.csv](data/yugoslav-official-steps.csv) has the steps and what was done with each.

- **Dates** are those of the bank's first list at the new rate. The two tables differ by up to four days either way. Sudskivestak.rs has 13 April and 13
  November 1992 and 10 April 1993; Kunalipa has 14 April, 17 November and 13 April.
- **Left out:** 11 March 1992, a move of 1% against the mark; and the jumps from June 1993 on, when the rate was lowered almost daily. R-100 leaves
  out the small moves of a crawl, and these jumps have no text.
- **YUM** gains its peg of 1994 and the devaluations of 1995 and 1998, which Kursna Lista's text states. Sudskivestak.rs dates them a day or two
  earlier, and Kunalipa ends the rate of 3.3 on 14 February 1998.
- **YUN, 1991:** the app has 19 April, from the IMF. Sudskivestak.rs has 20 April and the bank's lists have 21 April. Left as it is, as the IMF is tier A.

The converter uses the black market's rate for 1991–94, so these official rates belong only on the timeline.

## The Banca Romana after 1848

No day of resumption was found, and there may be none. De Matteo (2004, p. 379) says forced currency was confirmed in August 1849, and that the Banca
dello Stato Pontificio was then set up in April 1850. De Cesare, _Roma e lo Stato del Papa_, ch. III (Italian Wikisource), says the bank's paper was
"riconosciuta alla pari, e cambiata in parte con buoni del tesoro": accepted at par, and exchanged in part for treasury bonds. De Matteo (p. 380)
also gives a period of forced currency in 1865, now an event.

## Slovakia's koruna was not devalued in 1940

The app had followed Wikipedia: 10 Slovak korunas to the Reichsmark, then 11.62 from 1 October 1940. Better sources disagree.

- **The Slovak central bank's history** (_A History of Central Banking in Slovakia_, 2013, p. 121) says the rate was set at "1 RM:11.62 Ks". A rate of
  1:10 "was considered" in Berlin on 24 March 1939, but on 4 April the German side kept "the old Czechoslovak gold parity". The bank asked for 1:10 on 22
  May 1939, "but without success".
- **The BIS** (1941, p. 30) says what changed on 1 October 1940: the Protectorate's crown, until then exchanged for one Slovak crown, became worth 1.162.
  The League's yearbook (1941/42, p. 186) says the same.
- **In support:** Macháčková's thesis on the bank (Vienna) gives 11.628 for 4 April 1939, and Bronnert puts its capital, set that day, at 100
  million korunas or about 8.6 million Reichsmarks.

So the peg is 11.62 from 4 April 1939, at A, and the devaluation is gone. The converter's rate changes too, at C as before: from 10 (1939) and 10.407 (1940) to
11.62, which makes the dollar 29.00 and 29.04 korunas instead of 24.96 and 26.01. The other years are as they were. The excerpt in the Protectorate koruna's history that repeated the
devaluation is shortened.

## Days found for the other pegs

- **Albania, 20 April 1939, now A:** the convention is in the _Gazzetta Ufficiale_ no. 178 of 1 August 1939. Article 10 sets 6.25 lire to the franc, and
  article 22 has it in force from its signature, in Tirana on 20 April.
- **Kraków złoty, 8 April 1940:** the day its bank of issue opened (BIS 1941, p. 30). The rate of 2 to the Reichsmark was already in use. Kłusek (2023) has it from
  September 1939 for the złoty of 1924.
- **Karbovanets, 6 July 1942:** the first day roubles were exchanged, under the currency decree of 4 July (Bronnert). Its link to the rouble moves from 25 July, which was the
  exchange's last day west of the Dnieper.
- **Wallachia's leu, 13 July 1831:** the Organic Regulation's official values, 31½ lei to the ducat and 2¼ to the 20 kreuzer. Both come from Wikipedia. The National Bank of
  Romania's page with the same figures was seen only as a search result, as its address now opens the bank's front page.

## What would improve it

- The Serbian dinar's day in June 1941. The BIS has the month only. The German army already used 20 to the Reichsmark on 27 May 1941 (Panzerworld, from a Wehrmacht list),
  and for the Yugoslav dinar in April.
- A source for Bosnia's rates of 1993.

## Checks

Every quote was checked against its source (`pnpm data:citations`). The unit tests, `data:validate`, lint and `pnpm check` pass. The golden test
is in `scripts/data/currency-events.test.ts`. The first rebuilds changed only events. The last also changed
the Slovak koruna's rate for 1939 and 1940 and the date of the karbovanets's link; no other currency's values moved.
