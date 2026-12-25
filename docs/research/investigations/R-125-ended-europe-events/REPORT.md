# R-125: Events for European currencies that have ended (report, 2026-12-19)

For ChronoFX, task [R-125](../../BACKLOG.md#r-125). Builds on R-100, R-116 and R-117. Researched and integrated by Claude Code (Opus 5.5) the
same day. **Derived** marks arithmetic of mine.

## Answer

The app gains 116 events: 110 in 64 of the 76 currencies, and 6 for two Yugoslav dinars that already had some (YUN and YUM). They are 50 pegs, 42 devaluations, 11 suspensions of payment in coin, 6 floats, 4 revaluations and three
changes of standard. Of these, 33 are tier A, 82 tier B and 1 tier C. They are listed in [data/events.csv](data/events.csv) and held, with their quotes, in
`scripts/data/currency-events-ended-europe.ts`.

The other 12 have none. The reasons are below: for 11 the source or the lineage shows there is nothing to mark, and in the Yugoslav dinar of January 1994
no one step stands out.

## How the rules were applied

- **Pegs at the start count** (R-117), so the wartime currencies have theirs: 10, 2 or 20 to the Reichsmark.
- **Parity with a currency the lineage links at that rate** is not an event (R-117's rule for the Saint Helena pound).
- **`standard`** is used three times. Naples in 1818 and Tuscany in 1815 dropped gold (below). And Germany's old silver thalers stopped being legal tender on 1 October 1907, and no parity changed.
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
| HRD | The IMF's report for 1992 has the National Bank setting the rate; its report for 1993 has a market from 22 October. | `float` from 22 October 1993 |

## Why 12 have no event

Nothing to mark:

| Code | Why none |
| ---- | -------- |
| ADP | At par with the Spanish peseta throughout, which the lineage shows |
| MCF | At par with the French franc throughout, which the lineage shows |
| X-LTA | The German ostmark under a local name, at par; the lineage shows it |
| X-ITH | A search of 2026-12-24 for a suspension of its notes found nothing; the one of 1865 is on the scudo. Set equal to the French franc at its start in 1866; its link to the scudo carries the rate. None found in its four years |
| X-SUA, X-SUC | Paper units of 1922–24, defined only by the notes they replaced, which the lineage shows |
| XEU, X-EUA | Baskets. Changes of a basket's weights are not events (R-100) |
| CSD | The same dinar as YUM and RSD under a new name. A managed float from 2000 to its end by every source found; the inflation target of 2006 is not a kind of event |
| X-ATT | A trade coin worth its silver. Rates for it are other currencies' (Ethiopia's, Oman's) |
| X-ESE | Spain never made notes inconvertible by law. In the crisis of 1866 the Bank of Spain limited the exchange of its notes to Madrid's ordinary needs, with the government's leave. Ródenas and Bru (p. 563): "No se impuso la circulación forzosa y siguió habiendo convertibilidad, pero racionada por el Banco". Another paper (AEHE DT 1614) says notes at times in the early 1860s "dejaron de ser convertibles de hecho", with no date. The suspension in ECB working paper 1561 (p. 15) is the Bank of Seville's. The government's own report in the _Gaceta_ of 5 April 1866 agrees ([below](#tuscany-in-1849-and-spain-in-1866-2026-12-25)) |

Nothing found:

| Code | What was looked at |
| ---- | ------------------ |
| X-YUG | In its 23 days, 1 to 23 January 1994, the National Bank's official rate moved nearly every day, by up to fivefold. No one step stands out from the rest |

## Bosnia in the American translations of the press (2026-12-25)

The Foreign Broadcast Information Service (FBIS) translated radio and newspapers from the region day by day. The Internet Archive has 586 items of its _Daily Report: East Europe_ from July 1992 to August 1994, supplements included, and 170 more reports on Europe, mostly in its sister series, JPRS. The text layers of all 586 and of 164 of the others were searched for the Bosnian dinar. They have **no rate for April or June 1993**, but they have two for 1994. The scans were checked for these.

- **March 1994:** "One mark is worth 500,000 dinars in coupons, which is equivalent to the average monthly wage", in Sarajevo ([_Vjesnik_](https://archive.org/details/micro_IA1176904_1015), 19 March, pp. 37–38 of the issue, in an interview with the National Bank's governor). It does not say whether the rate is official.
  It is near Liganda's 650,000, so that figure is of the right size for 1994. It says nothing of the day, 17 June 1993, so the event stays at D.
- **July 1994:** the mark "is worth 2 million B-H dinars" ([_Večer_](https://archive.org/details/micro_IA1176904_1084), Maribor, 11 July, in the issue of 22 July). [_Dnevnik_](https://archive.org/details/micro_IA1176904_1103) (Ljubljana, 18 July, in the issue of 17 August) agrees: a fee of 20,000 dinars is "one pfennig".
  That is twice the 1,000,000 that the reform of 15 July implies (derived above).
- **The app's note on 1994** said that a mark was worth far more than 650,000 in practice. That was so in July, but not in March. The note now gives both figures. The rate stays at 650,000 and D, as the two figures lie on either side of it.
- **The mark as official money:** _Večer_ also has the Presidency making the mark an official currency beside the dinar, "recently" before 11 July 1994. No event kind covers this, and the day is not given.
- **Zeros added to notes, September 1993:** the National Bank had four zeros printed on 10-dinar notes for central Bosnia, for want of paper (Radio Bosnia-Herzegovina, 17 September, [p. 40](https://archive.org/details/micro_IA1176904_0868)). It made notes of a higher value, not a new rate, so it is not an event.
- **A parity with the Croatian dinar:** the finance minister said in August 1992 "We defined a parity" ([_Delo_](https://archive.org/details/micro_IA1176904_0628), in the issue of 3 September 1992). He gives no figure.
- **Belgrade, June 1993:** the issue of [16 June](https://archive.org/details/micro_IA1176904_0806) reports Belgrade's own devaluation, to 1.1 million dinars to the US dollar. Nothing says Sarajevo followed.
- **Also without a rate:** the ten parts of the UN Commission of Experts' chronology of the siege (Annex VI), and four more word searches of Infobiro.
- **A false lead:** an [article on Bosnia's money](https://www.islam.ba/teme/kultura/razvoj-i-perspektive-monetarnog-sistema-bosne-i-hercegovine) has a mark at over a million dinars on the black market in June 1993. That list, after Dinkić, is of the Yugoslav dinar.
- **_Oslobođenje_ again:** the Wayback Machine has two of its anniversary issues, of [30 August 1993](https://web.archive.org/web/20070923195658/http://www.oslobodjenje.ba/50godina.pdf) (8 pages, in English) and [2003](https://web.archive.org/web/20070923195723/http://www.oslobodjenje.ba/60godina.pdf) (28 pages). Read by machine, they have no rate.
  The second (p. 12) tells of 32 wartime editions printed in Zenica and Split from June 1992 to the end of 1993, more than half of them text from the Sarajevo daily. Libraries in Zenica or Split may hold them. A small Tuzla edition began on 29 June 1992 and ran weekly to no. 34 (p. 13).
  The European edition moved from Zagreb to Ljubljana on 25 June 1993, after 14 numbers (p. 13).
- **Limits:** these are word searches of machine-read text, so a garbled line could be missed. Of the daily issues for April to June 1993, nos. 61–124, the Internet Archive lacks no. 71.

## Bosnia in the Hague tribunal's transcripts (2026-12-25)

The tribunal's transcripts are on its [public site](https://www.icty.org/). Web searches picked out 17 trial days that might speak of the dinar, and word searches of these were read. They have **no official rate for April or June 1993**. They have rates that others set or paid:

- **Early September 1992:** a Bosnian army report of 4 September has "the black market exchange rate which has reached the value of 700 to 1.200 BHD for one German mark" ([Prlić, 26 June 2008](https://www.icty.org/x/cases/prlic/trans/en/080626IT.htm), p. 30026). The official rate was 350.
- **Late 1992:** a witness has about 5,000 dinars to the mark in late September, and 8,000 to 10,000 in December ([Prlić, 28 October 2008](https://www.icty.org/x/cases/prlic/trans/en/081028IT.htm), p. 33815). The year is an inference, from the aid decision of 27 November 1992 that they speak of. It is a memory of 16 years later, and far above the army's figure for early September.
- **Travnik, October 1993:** the municipality itself set the rate. A document of 26 October 1993 has "one Deutschemark shall be worth 100.000 Bosnian dinars" ([Prlić, 12 January 2009](https://www.icty.org/x/cases/prlic/trans/en/090112ED.htm), p. 35209, as an expert witness reads it). It lies within the range that the event of 17 June 1993 gives for that autumn, 65,000 to 450,000.
- **Tuzla:** a contract shown to a witness was to be paid at the middle rate of Tuzlanska banka (the 28 October 2008 transcript, pp. 33852–33853). No figure is given.
- **The mark as legal tender:** counsel read from a book by Stijepo Andrijić, the National Bank's first governor. It says the government in Sarajevo made the mark legal tender in the autumn of 1993, after he was replaced ([Prlić, 14 January 2009](https://www.icty.org/x/cases/prlic/trans/en/090114IT.htm), pp. 35359–35360). _Večer_ has the Presidency doing so shortly before July 1994. No event kind covers this.

Nothing here changes an event or a tier: none of these is the National Bank's rate, and none is for April or June.

**Also tried:**

- The US Treasury's _Reporting Rates of Exchange_ for March, June, September and December 1993 ([one volume](https://www.govinfo.gov/app/details/GOVPUB-T63_100-e1e0d8a95bbb49f3372a0560770e65cd)): Yugoslavia's dinar is listed, Bosnia's is not.
- **Two books that may have the rates**, neither readable online: Sead Kreso, _Novac Bosne i Hercegovine: od BHD do novog novca BiH_ (1997), which the regional catalogue [COBISS](https://plus.cobiss.net/) lists at 9 libraries; and the governor's book. The transcript does not name it. His _Tranzicija samoupravnog socijalizma …_ (2000) is in Google Books, but a search inside it for "dinar" finds nothing, so it is probably another.
- Hanke and Krus's _World Hyperinflations_ refused the request (403) at both addresses tried. It gives inflation, not exchange rates.

## Bosnia's official rates, found through a work that cites Kreso (2026-12-25)

**The rates are found, and Liganda's two pegs of 1993 are gone from the app.** The user suggested looking for works that cite Kreso's _Novac Bosne i Hercegovine_ (1997), which can't be read online. Google Scholar lists six such works. One, I. G. Lubberman-Schrotenboer's thesis on payments in wartime (Tilburg, 2014, [open repository](https://repository.tilburguniversity.edu/bitstreams/b09a3d75-10b6-4e7c-b156-dbdccc963646/download)), prints his table: "Official exchange rates of the National Bank of Bosnia and Herzegovina" (table 5.4, p. 92). It was checked on the page image. The dinar's part is in [data/bosnia-official-rates.csv](data/bosnia-official-rates.csv).

| Day | Dinars to the mark, National Bank | Liganda |
| --- | --------------------------------- | ------- |
| 17 August 1992 | 350 | "variable" |
| 13 April 1993 | 6,800 | 30,000 (from 11 April) |
| 25 May to 30 August 1993 | 18,250, then 35,000 | 650,000 (from 17 June) |
| 1 January 1994 | 120,000 | 650,000 |
| 1 June 1994 | 650,000 | 650,000 |

- **Why the table is believed:** Kreso was finance minister from October 1993 to July 1994 ([University of Sarajevo](https://fpn.unsa.ba/b/wp-content/uploads/2021/12/8.3.-Prijedlog-dodijele-pocasnog-zvanja-prof.-emeritus.pdf)). Its 350 is in two newspapers. Its rates for early 1992 (65, 84.20, 85 and 200) are Yugoslavia's official ones, within a day of the National Bank of Serbia's file. May 1993's average wage, 471,756 dinars, is 32 marks at 14,500 (derived); at Liganda's rate June's was 0.74.
- **Liganda's 650,000** is right as a rate and wrong by a year: it is June 1994's. The 30,000 matches a Tuzla newspaper of May 1993, when the bank had 10,000 to 14,500. It may be a regional rate (inference).
- **Tier B, not A:** the table is read at second hand, and Kreso's book has not been seen.
- **Events:** the first step (22 October 1992, 550) and the two that more than doubled the mark's price (8 February 1993, 2,240; 1 January 1994, 120,000). R-100 leaves out the small moves of a crawl; where to draw the line is a judgement. The last is at C: the table has nothing between 30 August and 1 January, so the rate may have changed earlier.
- **The yearly rate for 1994** stays at 650,000 and D, now as an estimate between the newspapers' 500,000 (March) and 2 million (July). The official rate was that only from 1 June.
- **Odd in the table:** 762,075 to the dollar on 4 April 1994 is 1.69 times 450,000, the mark's rate for 1 May, not 300,000. And a row dated 14 March 1992 stands after 13 April, probably for 14 April. Neither touches an event.
- **The market was dearer:** A. Sulejmanagić ([_Dinar_ 22, 2004](<https://www.serbianmedievalcoins.com/resources/Numizmaticki%20Casopis%20Dinar%20(22).pdf>), p. 66) values the Sarajevo coupons in circulation. That makes about 5,700 dinars to the mark at the end of 1992 and at most 290,000 at the end of 1993 (derived), against an official 750 and, on 1 January 1994, 120,000. He and Kreso both have 100,000 to 600,000 by district at one time.
- **The mark as legal tender:** Sulejmanagić dates it to July 1994 (p. 67), as _Večer_ does. The governor's book has autumn 1993.
- **Also read:** D. Donlagić in a Bamberg seminar volume (2003) cites Kreso only on the currency board. The other works found were not read: two articles on the currency board, a textbook on finance (Dautbašić, 2001) and a research volume of 2007.
- **For R-028:** the table answers its question on Bosnia's rates of 1992–93. The official rate averages about 18,500 to the mark over 1993 (derived, by days).

### Yearly rates for 1992 and 1993 (2026-12-25)

The user decided to add them as rough estimates of the **market's** rate, at tier D. Both are **derived**: the mean by day, log-linear between dated rates.

| Day | Dinars to the mark | From |
| --- | ------------------ | ---- |
| 17 August 1992 | 500 | Tuzla's black market of the first weeks (_Front slobode_, 4 September 1992); put on the first day by assumption |
| 4 September 1992 | 917 | Geometric mean of 700 and 1,200 (army report, read out at the Hague tribunal) |
| 31 December 1992 | 5,692 | 6,261,540,000 dinars of Sarajevo coupons, worth 1,100,000 marks (Sulejmanagić) |
| 7 May 1993 | 30,000 | 6,000 dinars for 0.20 marks (_Front slobode_, Tuzla) |
| 31 December 1993 | 290,447 | 203,312,900,000 dinars, worth "a little over" 700,000 marks (Sulejmanagić), so at most this |

- **1992:** 2,360, entered as **2,400**. It covers 17 August to December only.
- **1993:** 79,894, entered as **80,000**. Without the May figure it would be about 72,000.
- **A check that wasn't used in the sum:** the line has about 206,000 on 29 November 1993. The four regional rates of that autumn (65,000, 150,000, 300,000 and 450,000) have a geometric mean of about 190,000.
- **Left out:** the Hague witness's 5,000 for late September and 8,000 to 10,000 for December 1992, a memory of 16 years later whose year is inferred.
- **Limits:** the points mix Sarajevo and Tuzla, and regions differed up to sevenfold. How Sulejmanagić valued the coupons is not said.
- **1994 is unchanged** at 650,000. The same method, from 290,447 through 500,000 (19 March) to 2 million (11 July), gives about 800,000 (derived), so it is near enough for D.

## Sources

| Source | Used for | Terms |
| ------ | -------- | ----- |
| BIS, annual reports 1936, 1937, 1940, 1941, 1942 and 1954 | The rouble, the dinar, wartime rates, East Germany | © BIS; short quotes |
| League of Nations, _Statistical Year-Book_, editions 1932/33 to 1941/42; _Memorandum on Currency_ (1926) | Central and eastern Europe between the wars | As recorded for R-100 |
| IMF, exchange-arrangements reports 1993, 1994 and 1996, annual reports 1968 and 1970, and the press release of September 1949 | Ukraine, Moldova, Lithuania, Croatia, Bosnia, Malta | © IMF; short quotes |
| Norges Bank, its history pages; Danmarks Nationalbank, web appendix to its history (2018); Bank of Albania, its history (2003); NBP, _Obserwator Finansowy_ (2022) | Their own currencies, A | Each bank's; short quotes |
| National Bank of Belarus, official rates of the dollar, 1995; _Kommersant_, 18 January 1996 | The Belarusian ruble | Short quotes |
| Arnold (1937) | The chervonets | Short quotes |
| Motta (1893 on), a register of the Milanese mint's documents, Wikisource | The Milanese lira, 1400–1465 | Public domain text; CC BY-SA |
| _Latvijas Vēstnesis_, the official gazette, on the history of Latvia's money | The Latvian rouble | Short quotes |
| Volpi (2019), _Rassegna storica toscana_ LXV | The Tuscan fiorino, 1849, B | All rights reserved; short quotes, the copy is in the cache only |
| Argelati (ed.), _De monetis Italiae_, vol. II (1750), archive.org | The Milanese lira, 1672 (the values before) and 1678 | Public domain |
| _Gridario_ of the prince de Ligne, governor of Milan (1678), Biblioteca Digitale Lombarda | The Milanese lira, 2 April 1678, A | Public domain text; a copy of three pages is in the cache only |
| Mulazzani (1888), Wikisource | The Milanese lira, 1778 | Public domain text; CC BY-SA 3.0 |
| Infobiro, the press archive of Mediacentar Sarajevo: _Male ratne novine_ and _Front slobode_, 1992–93 | The Bosnian dinar, 1992, B; a second source for its rate of April 1993 | For education and non-commercial use; short quotes, the text is in the cache only |
| Liganda, “Monetary History: Bosnia-Herzegovina” | The new Bosnian dinar's peg of 1994 | Short quotes |
| Lubberman-Schrotenboer, thesis (Tilburg, 2014), table 5.4, after Kreso (1997) | The Bosnian dinar's official rates, 1992–94 | © the author, open repository; figures and short quotes |
| FBIS, _Daily Report: East Europe_, 1992–94, archive.org | The Bosnian dinar in 1994 | A US government publication, but the articles are their papers' copyright; short quotes |
| Conant (1915) | Norway, Hamburg, Sardinia, Russia | Public domain in the US |
| Edvinsson (2010), ch. 4 | Sweden, 1809 and 1834 | Short quotes |
| Mises, in _Encyclopædia Britannica_, 12th ed. (1922) | Austria-Hungary, 1914 | Short quotes |
| Kursna Lista; Kunalipa.com; Sudskivestak.rs (2016, read in the Web Archive, as the site gave an error) | Yugoslavia, 1992–98 | CC BY 4.0 for the first; short quotes |
| Matić (2023); Bronnert, Geldscheine-Online | The days of the kuna's and the Protectorate koruna's pegs | Short quotes |
| Národná banka Slovenska, _A History of Central Banking in Slovakia_ (2013) | The Slovak koruna | © NBS; short quotes |
| _Gazzetta Ufficiale del Regno d'Italia_, no. 178 (1939) | Albania, 1939 | An official text; short quotes |
| Bronnert, Geldscheine-Online, part 3 on occupied Soviet territory | The karbovanets | Short quotes |
| Allen (2024), NBP Working Paper 366 | Poland, 1924 | © NBP; short quotes. The views are the author's, so B |
| Sousa, "A unificação monetária em Portugal" (University of Lisbon repository) | The Azores | Short quotes |
| Ródenas and Bru, "La convertibilidad de la peseta en el siglo XIX", _Revista de Historia Económica_ | Why the Spanish escudo has none | Short quote, read in the Carlos III repository |
| Banca d'Italia, "Cronologia" | Tuscany, 1815; Lombardy-Venetia, 1848; Naples, 1818. B, as these weren't its own currencies | Short quotes |
| Chiaruttini (2018), EUI working paper HEC 2018/01; "La metrologia nel Regno di Napoli", Nuovo Monitore Napoletano | Naples, 1818 | Short quotes |
| Shaw (1895), p. 314; Pegrari (Ateneo di Brescia), p. 267 | Venice, 1807 | Public domain; short quote |
| Chalmers (1893), ch. XXXII | Malta, 1825 | Public domain |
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
- **The bank's own file, found on 2026-12-24:** the National Bank of Serbia publishes the [official rates of 1990–2001](https://www.nbs.rs/export/sites/NBS_site/documents/statistika/kursevi/1990_2001_zvanicni_kursevi.xlsx)
  by the day each took effect ("Датум важења"). All nine events here match it to the day and the rate, so they are now tier A and cite it first.
- **Three jumps added from it, at A:** 17 June 1993 (ninefold), 24 July 1993 (5.7-fold, after three weeks at 2,394,259 to the US dollar) and, for X-YUO, 10 November 1993 (75-fold).
  The rate was lowered almost daily that year, and R-100 leaves out the small moves of a crawl. These are not small: the steps in the days before were of 0 to 16%.
- **Left out:** 11 March 1992, a move of 1% against the mark; 19 August 1993, when the rate slightly less than doubled, among steps of 5 to 10%; and the steps of December
  1993 and January 1994, when a doubling in a day was common. Where to draw the line is a judgement.
- **YUM** gains its peg of 1994 and the devaluations of 1995 and 1998, which Kursna Lista's text states. Sudskivestak.rs dates them a day or two
  earlier, and Kunalipa ends the rate of 3.3 on 14 February 1998.
- **YUN, 1991:** the app has 19 April, from the IMF. Sudskivestak.rs has 20 April and the bank's lists have 21 April. Left as it is: the IMF is tier A too, and the bank's day is that of its list.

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

## Poland's mark and the Azores

- **Polish mark, 8 January 1924:** the app already counts the Austrian and Hungarian stabilisations of 1922–24 as pegs, so this is one too. Allen (p. 14) gives the day and the order
  to sell foreign money "at fixed prices in unlimited amounts". The League's memorandum (1926) says the exchange "was not stabilised till February". Both fit: the dollar was quoted at
  10 to 10.25 million on 8 January and settled near 9.3 million. So the event has no rate of its own, and its text gives the parity of April. Two Polish papers print 9.35 milliard
  for what must be 9.35 million.
- **Azores:** the island money's 25% premium, which a decree of 2 July 1833 confirmed for silver, is its link to Portugal's real, so it is not an event. The sovereign's legal value is
  one, as Portugal's of 1854 is: 5,175 réis by a decree of 16 March 1830, and 5,600 by a law of 16 April 1859. The dates are those of the decree and the law. Sousa gives no date of effect.
  In November 1833 the sovereign, the Spanish dollar and the Brazilian coin of three patacas lost forced currency. The silver ones had it back in March 1834. An order of 10
  October 1848 put the pataca at 1,200 réis against the mainland's 920, about 30%. It is left out, as 1,200 was already its value in 1833.

## Italy before its union, and Malta

- **Naples, 20 April 1818, `standard`:** the law's silver ducat became the only measure of value. Chiaruttini (p. 3) says the government still published a value for gold coins, but gold
  "was not legal tender". It follows the Netherlands' event of 1847. A law of 19 May 1811 had ordered accounts in lire, with "il rapporto del ducato con la lira [...] di 100 a 23", until
  17 August 1814. It is left out: it replaced the ducat rather than valuing it, and only public offices followed it.
- **Tuscany, 1815, `standard`:** the Bank of Italy says the Grand Duchy chose "un monometallismo argenteo puro", and older coins passed "senza corso legale". The French franc, in use there from the annexation, had both metals.
  Wikipedia's 0.84 of a franc to the Tuscan lira in 1803 is a comparison. The prince of Lucca's decree of 28 February 1809 rated Tuscan coins for Lucca, not Tuscany.
- **Venice, 1807:** 0.5116 of the Italian lira. Shaw puts this in the reform that began in 1806, and Pegrari in "la tariffa del 1807". A book of tables of the time names a decree of 21 December 1807 in its
  title, which Shaw also cites for the zecchino. Dated by the year. The rate is in the text only, as the app has no Napoleonic lira.
- **Lombardy-Venetia, 1 November 1823:** the patent is listed by Lombardia Beni Culturali, with its tariff, but not its text. The values come from Italian Wikipedia. Pegrari has 0.8662 Italian lire where
  it has 0.87. The florin is the old convention one, heavier than the one in the app, so there is no rate field.
- **Lombardy-Venetia, 1848, `inconvertible`:** the Bank of Italy says convertibility was suspended there by decree, and gives the year only. _Paper Money_ no. 58 (1975) calls only the issues of 1859 and 1866 forced
  currency. It is about the treasury notes, which began in 1849, and the suspension is of banknotes, so the two can both hold (inference).
- **Malta, June 1825:** the crown was set at 3 scudi, so 12 to the pound (derived), "after the 24th June". Sterling became the money of account on 25 December at the same rate. Left out, as they changed
  one coin's value only: the Sicilian dollar at 30 tarì (Chalmers is unsure of the decrees, dated 1797) and the Spanish dollar at 31½ tarì on 10 June 1824.

## Catalonia, Valencia, Majorca and Cologne before 1800 (2026-12-24)

These four were first left without events after too little reading. Two studies and one the app already cited give 13, all `devaluation` at B. They follow the Ottoman kuruş's event of 1789, a coin
debased by law. None has a rate field, as none is against another currency of the app. Sources: Feliu (1991), Mateos Royo (2011) and Metz (1991).

- **Cologne, 1454 and 1511:** Metz (p. 66), from "valuation lists and the accounting books of the mintmaster". He warns that his data up to 1454 "should be regarded with scepticism".
- **Catalonia, 1640, 1654, 1674:** the first two raised the real's official value. The market's was higher in the war (10 sous in 1653), so 1654 set the official value higher but ended an inflation.
  The lighter real was agreed on in 1673 and struck from 1674.
- **Valencia, 1522, 1554, 1610, 1682, 1693:** the weight of the 18-diner real. The numbers to the marc are in both studies' tables. Feliu has 1609 where Mateos Royo, citing Hamilton, has Philip III's cut
  in 1610, after coins of 1604–10 at the old weight; 1610 is used.
- **Valencia, 1733:** the Castilian real's value in diners, 6.66% less silver to the Valencian pound (Feliu, p. 464, n. 26).
- **Majorca, 1562 and 1600:** the weight of the 2-sou real (Feliu, p. 464).
- **Left out:** Valencia in 1502 (Feliu only; Mateos Royo measures the cut of 1522 from 1480) and 1665 (Feliu's text says the real lost weight, his table that it gained); 1706, struck by the Archduke Charles and
  hardly used; and 1718, whose rate Feliu's table does not carry into the pound's silver. Catalonia's lighter croats of about 1619–36: Mateos Royo says the croat was not officially depreciated then.
- **Serbia, now 29 May 1941:** Geldscheine-Online gives the ordinance's date and its gold value, 0.017921 g, a twentieth of the Reichsmark's 0.358423 g (derived). The BIS has the new parity by June.

## Bosnia's rates of 1993 (added 2026-12-24)

**Overtaken on 2026-12-25: the National Bank's own rates were found, and both events below were removed ([here](#bosnias-official-rates-found-through-a-work-that-cites-kreso-2026-12-25)).** What follows, and the later sections on Bosnia, record the search.

**Partly overtaken on 2026-12-25 ([below](#a-search-for-two-sources-bosnia-in-1993-and-milan-in-1665-2026-12-25)):** the 30,000 now has a second source, and the starting rate was found.

Two events for the first Bosnian dinar (BAD) rested on Liganda's table alone: 30,000 to the Deutsche Mark from 11 April 1993 and 650,000 from 17 June
1993. The table names no source for them, so they were first put at tier C, as R-126's North Korean peg of 1958 is.

- **Why use them:** the app already takes Liganda's 650,000 for BAD's rate in 1994, at C. Its other Bosnian dates hold up: the Constitutional Court
  (AP 991/14, _Službeni glasnik BiH_ 20/17) quotes the money law of July 1992 and the decree on the new dinar, applied from 15 July 1994; the IMF has the peg
  of 100 to the mark from July 1994.
- **Found on the way:** the decree dates the link from BAD to BAN to 15 July 1994. The app had August 1994, from Wikipedia; corrected, and now tier A.
- **What tells against them:** the World Bank (_Toward Economic Recovery_, 1996, p. 21) says only that the dinar depreciated rapidly "throughout 1993 and early
  1994", and names no fixed rate. The two can both hold if the official rate stood while the market's fell (inference).
- **Searched without success:** the World Bank's three other reports of 1996–97, the US Treasury's quarterly rates for March 1993 and December 1993 to
  September 1994, the European Commission's rates (none before mid-1994), court practice, the official gazette's site, and a journal article on the dinar's
  name. The Treasury's lists for [June](https://archive.org/details/treasuryreportin19932unit) and
  [September 1993](https://archive.org/details/treasuryreportin19933unit), read on 2026-12-25, have no Bosnian rate either.

## Five more, from a fresh check of those with nothing to mark (2026-12-24)

Three of the sixteen reasons were wrong.

- **BYB** was put down as "managed throughout". The central bank's own rates have the dollar at 11,500 from 5 April 1995 to the year's end; _Kommersant_ (18 January
  1996) says it had hardly moved since January 1995. The band of 11,300 to 13,100 came in on 17 January 1996 (the paper's "yesterday"; the IMF has the month). The IMF has the
  rates unified on 3 February 1997 and then set by supply and demand. The official rate split from the market's again later, but it stayed a managed float.
- **X-SUD** has the peg of its start, as R-117's rule asks: 10 gold roubles, by the decree of 11 October 1922 (Arnold, pp. 147–148). No link shows it against the old rouble.
- **X-ITM** was judged only by its last year. Mulazzani (1888) gives the lira's silver at eleven dates from 1354. Only 1778 is a dated legal change: 69.766 grains
  of Milan before, 67.712 after, 2.9% less (derived). **Left out:** the falls between his other sample years (for example 107.056 in 1582 and 80.500 in 1672), as he
  gives no edict for them. The decrees of 1400 to 1465 were found later (below).
- **BAN**'s peg is now dated 15 July 1994, the day the decree applied.

## Four more, from Milan's decrees and Latvia's gazette (2026-12-24)

- **X-ITM, 1 March 1400:** the new silver coins called down, the twelve-denaro _dodesino_ to 8. This was a **revaluation** of the lira: the same coin counted for fewer denari, so a
  lira took more coins. I had earlier called it a cut. The decree is dated 21 February and names 1 March.
- **X-ITM, 24 October 1436:** 40 new soldi to the ducat in place of 60 old. Taxes were taken so from 1 August; this decree extended it to all payments. The officers'
  list of 1471 has the ducat at 3 lire 3½ soldi in 1437 and 3 lire 4 in 1442, so it did not hold, or they went on counting in old soldi.
- **X-ITM, 31 October 1465:** the Venetian ducat from 82 soldi (January 1465) to 65. It was at 82 again by 9 September 1467. The edict gives no day for its start, so it has its own date.
- **X-LVU, 5 May 1922:** the Credit Department's order let anyone have a gold franc's gold (0.2903226 g) for 50 roubles. The rate is **derived**: 50 × 31.1034768 ÷ 0.2903226 =
  5,356.7 roubles a troy ounce. **Left out:** the law of 14 July 1921, which allowed contracts in gold francs but fixed no rate.
- **Left out:** Milan's edict of 25 January 1391, which called the grosso up from 24 denari to 32, as it was withdrawn within weeks (6 February by the archive, 15 February by Argelati);
  the ducat's 49 soldi of August 1418, a small move in gold alone.
- **X-XTF, searched again:** the forced currency of the Livorno discount bank's notes was found without a date. Dated on 2026-12-25 ([below](#tuscany-in-1849-and-spain-in-1866-2026-12-25)).
- **X-ESE, searched again:** nothing dated on a suspension.

## Milan's edicts from 1534 to 1777 (2026-12-24)

Argelati's _De monetis Italiae_, [vol. II](https://archive.org/details/demonetisitaliae02unse) (1750), prints tables of what each edict had each coin pass for ("Excerpta ex Cod. Ms.",
pp. 219–222, tables XVIII–XXIII) and a list by edict (Sitoni's "Observationes monetariae", from p. 33 on). Both were read on the page images. They give two events:

- **22 July 1665, a devaluation in the tables, no longer used (replaced by 23 September 1672, [below](#a-search-for-two-sources-bosnia-in-1993-and-milan-in-1665-2026-12-25)):** the ducatone from 5 lire 15 soldi (1608, confirmed in 1622) to 7 lire 5, and the filippo from 5 lire 6 (1657) to 6 lire 7 soldi 6 denari. The lira
  lost 21% of its silver by the ducatone and 17% by the filippo (derived). An edict of 18 September 1658 already complained that they passed for 6 lire 10 and 6 lire 5, so in part
  it followed the market. The ducatone's row prints the year as 1662. That is taken as a misprint: the filippo, the genovina, the Spanish real and the Roman testone all have
  22 July 1665. A forum post, seen only in a search result, has 8 June 1665.
  - **Who made the tables.** They are chapter XIII of a treatise that Argelati prints as by an "Anonimo Cremonese". Robolotti, [_Dei documenti storici e letterarj di Cremona_](https://archive.org/details/deidocumentistor00robo)
    (p. 14 by its own reference), names the author as Ignazio Tadisi, whose autograph is dated 1736. The chapters Argelati prints give the edict's values, not its text.
  - **There is no independent second source for the day (corrected 2026-12-25).** Jacopetti, _Monete e prezzi a Cremona dal XVI al XVIII secolo_ (Annali della Biblioteca governativa di Cremona XV, 1962–64), p. 19, has "venne emessa la
    grida del 22 luglio 1665", but cites Tadisi's _Trattato_ (pp. 69 and 94), the same author. It adds that the edict made Cremona's long lira double the lira of the edicts. Read in
    [Google Books snippets](https://www.google.com/books/edition/_/uiA_AAAAIAAJ?gbpv=1&bsq=%2222%20luglio%201665%22) only. Sitoni's separate list goes from 4 December 1664 to 23 September 1672 without it.
  - **The edict's text was not found.** The [printed edicts](https://www.bdl.servizirl.it/vufind/Record/BDL-OGGETTO-13827) of the governor of the time, Ponze de Leon, go from 10 July to 13 August 1665 (pp. 110–112)
    without it, and its index of subjects names no coin edict of 1665. An edict of 1669 calls that of 4 December 1664 the latest ([below](#a-search-for-two-sources-bosnia-in-1993-and-milan-in-1665-2026-12-25)). The event was therefore lowered to D, then replaced.
- **2 April 1678, a devaluation:** the filippo from 6 lire 10 (23 September 1672) to 7 lire, 7% less silver to the lira (derived). Sitoni's list has the same (p. 34). The ducatone's
  7 lire 15 is dated 3 August 1678. **The edict itself** is in the [Gridario](https://www.bdl.servizirl.it/vufind/Record/BDL-OGGETTO-13830) of the prince de Ligne, pp. 118–120, read on
  the page images: "Et il Filippo, ò sij Carlo di giusto peso à lire sette", ordered "provisionalmente". So the event is at A.

**Left out:**

- **Small moves in silver:** 1608 (the ducatone from 5 lire 13 to 5 lire 15), 1657 (the filippo from 5 lire to 5 lire 6, the ducatone not named), 1672 (the filippo up 2%), 1683
  (the ducatone from 7 lire 15 to 8 lire, the filippo unchanged), 1729 and 1737 (both 3% or less).
- **5 October 1538 and 1 February 1539:** the gold scudo set at 112 soldi, then called down to 108. The old rates were brought back in March 1539 except for payments to the state.
- **Gold alone:** the edicts of 1641 to 1664 that Sitoni lists raise gold coins. The only new value for silver in them is the filippo's of 1657.
- **1700 and 1750:** Mulazzani has the filippo at 7 lire and then 7 lire 10, under a year each and no edict. An inventory at Voghera lists a printed petition of 1700
  against an edict that lowered the coins, without its day or figures. Argelati's tables end in 1737.
- **12 June 1723:** an edict on gold coins only ([transcribed](https://1496.gabrieleomodeo.it/peso-e-corso-delle-monete-doro-permesse-nello-stato-di-milano-dal-12-giugno-1723/)).

Two printed edicts at the Biblioteca Digitale Lombarda agree with the tables: [30 July 1609](https://www.bdl.servizirl.it/vufind/Record/BDL-OGGETTO-13833), which refers to the one of
18 June 1608, and [24 January 1614](https://www.bdl.servizirl.it/vufind/Record/BDL-OGGETTO-23942), with the ducatone at 5 lire 15.

## Tuscany in 1849 and Spain in 1866 (2026-12-25)

**Tuscany: an event for the fiorino (X-XTF), at B.** Volpi, "Come finanziare il debito pubblico. Discussioni e operazioni nella Toscana del 1849" (_Rassegna storica toscana_ LXV, 2019;
[the University of Pisa's copy](https://arpi.unipi.it/handle/11568/1029770), cited by its own page numbers), works from the printed debates of the assembly:

- **8 February 1849:** the day the provisional government was proclaimed, its finance minister gave forced currency to the notes of Livorno's discount bank, except those of 200 lire (p. 27). Florence's had it from 23 February (p. 28).
- **July 1849:** Livorno's was to end on 10 March and was extended to July (p. 27). Measures of that summer ended both (p. 33). The day was not found, nor the decrees' text. An event is dated by a day or a year, so the end is in the first event's text, as for Genoa in 1859.
- **Second source:** an [article on a planned Florentine bank](https://www.cronacanumismatica.com/le-banconote-mai-nate-della-banca-di-sussidio-per-il-piccolo-commercio/) has the same two days and "solo fino al luglio di quell'anno".
- **Why it counts:** the rule already used for one bank's notes at Rome (1848) and Genoa (1848). An earlier version of this report left it out, as undated and one bank's only.
- **Left out:** the treasury bonds with forced currency of 12 February and 10 April 1849 (pp. 27 and 31). They were state debt that paid interest.

**Spain: still none for the escudo (X-ESE).** The government's report in the [_Gaceta de Madrid_ of 5 April 1866](https://www.boe.es/gazeta/dias/1866/04/05/pdfs/GMD-1866-95.pdf), p. 1, says the Bank of Spain had leave to limit the exchange of its notes, that the court of
Madrid ruled against the limit, and that the limit went on in fact. It names forced currency ("declarar el curso forzoso de los billetes") only as a step to avoid. The notes were rationed, not inconvertible.

**Papal lira (X-ITH):** another search found forced currency in 1866 for the Kingdom of Italy only.

## A search for two sources: Bosnia in 1993 and Milan in 1665 (2026-12-25)

**Bosnia.** No official text was found, but the newspapers of the time have two of the three rates. They are in [Infobiro](https://www.infobiro.ba/), Mediacentar Sarajevo's archive, read in a browser.

- **17 August 1992, a new event (B):** [_Male ratne novine_](https://www.infobiro.ba/article/1151837/krece-bh-dinar-autor-nije-naveden) of that day has the notes coming out and the rate, 35,000 dinars for 100 marks:
  350 to the mark. [_Front slobode_](https://www.infobiro.ba/article/1163994/zastita-bosanskog-dinara-f-sljivic) (Tuzla, 4 September 1992) calls it the official rate, and has 500 on the black market. Charles Goodhart ([1995](https://ideas.repec.org/h/pal/palchp/978-0-230-37915-2_8.html), abstract) has the same 350 from Sarajevo radio, by Reuters of 15 August 1992. The two papers
  agree on 1 new dinar for 10 Yugoslav ones. The link from YUN keeps its date of July 1992, when the money law was passed (2 July).
- **30,000 to the mark:** [_Front slobode_](https://www.infobiro.ba/article/1162975/poruka-citaocima-front-slobode) of 7 May 1993 reckons 0.20 marks as 6,000 dinars "at the present rate": 30,000 (derived). It bears out Liganda's rate for
  April but does not call it official or give its day, so the event stays at C. It is now a **devaluation**, as the dinar had a rate before it.
- **650,000 to the mark, 17 June 1993, now at D:** still from Liganda alone, and there are three reasons to doubt it.
  1. Both of Liganda's days, 11 April and 17 June 1993, are days when Belgrade devalued its own dinar: to 29,716 and to 667,555 (National Bank of Serbia's official rates). Liganda may have carried Belgrade's steps over, rounded (inference).
  2. Liganda has the Bosnian dinar level with the Yugoslav one until April 1993. The newspapers have 350 to the mark when Belgrade's official rate was about 136.
  3. The rates the finance minister found that autumn (below) are all lower.
- **The app's yearly rate for 1994** uses the same 650,000. The user agreed to lower it from C to D. The app already showed D for that year, because of its inflation.
- **Rates differed by region.** The finance minister, in _Oslobođenje_ (29 November 1993, [first lines only](https://www.infobiro.ba/article/1157365/nije-cudo-u-milanu-autor-nije-naveden)) had recently found the mark at 65,000 dinars in Tuzla, 450,000 in Zenica, about 300,000 in Visoko and 150,000 in Travnik.
  In July 1993 Zenica's council used an official rate set by its own district ([_Patriotski list_](https://www.infobiro.ba/article/1151661/zenica-autor-nije-naveden), 8 July). So one official rate for the country says little of what the dinar bought.
- **Between the two:** _Front slobode_ has a food parcel of 14.2 marks at 50,000 dinars "at the bank's rate", about 3,520 (derived), in an [article](https://www.infobiro.ba/article/1168292/recept-ravan-pdouhvatu-b-s-t) of 3 November 1992. It is a bank's rate in one town, not a dated change, so it is not an event.
- **Zenica, June 1993:** the council's order of 24 July 1993 puts prices back to their level of 24 June, "po do tada važećem kursu preračunato u DEM" (at the rate valid until then, in marks; [_Patriotski list_](https://www.infobiro.ba/article/1151732/zenica-autor-nije-naveden), 3 August). So a rate
  changed there about 24 June. The paper gives no figure, and it is a district's rate.
- **Where the rate should be:** the money decree is in _Službeni list RBiH_ 8/92, the decision issuing the dinar in 13/92 ([_Patriotski list_](https://www.infobiro.ba/article/1151704/afirmacija-domace-valute-dzemaludin-mutapcic), 21 July 1993). The issues of 1993 can be searched in Google Books, a few lines at a time ([below](#bosnias-official-gazette-for-1993-2026-12-25)).
- **The reform of 1994:** 10,000 old dinars to a new one and 100 new to the mark make 1,000,000 old dinars to the mark (derived), not 650,000. The World Bank's [study of 1996](https://documents1.worldbank.org/curated/en/682101468769460337/pdf/multi0page.pdf) has only the 100.
- **Without a rate:** the bulletins of the Federation's Supreme Court (1998 and 1999, no. 2), collectors' pages on the notes, and Google Books.

**Milan.** The edict's text was not found.

- **Cipolla, [_Mouvements monétaires dans l'État de Milan_](https://www.persee.fr/doc/ehess_0767-7480_1952_mon_1_1) (1952)**, open at Persée, does not mention an edict of 1665. It does show the market did not move. His table of
  market prices at each year's end (pp. 66–67, from De Maddalena) has the ducatone at 140 soldi from 1658 to 1671 and the Italian doppia at 400 from 1659 to 1669.
- **The governor's printed edicts have no coin edict of 1665.** The index of subjects in Ponze de Leon's book ([Google's copy](https://www.google.com/books/edition/_/OfjI3CMm6NIC?gbpv=1&bsq=Monete), National Library of Naples)
  lists four on coins, on pp. 33, 37, 64 and 97. Those on pp. 33 and 97 are of 14 November 1662 and 4 December 1664; both price a ducatone's missing silver at the same 5 soldi 3 denari a denaro.
  The book also names the edicts it leaves out: on p. 110, those of 18, 20 and 27 July 1665, none on coins. So the edict was not the governor's, or its date is wrong, or the book missed it.
  The event rests on Tadisi's tables alone and went from B to C, and then, by the next point, **to D**.
- **An edict of 1669 speaks against the date.** The next governor's coin edict, [4 April 1669](https://www.google.com/books/edition/_/zntiRSc7Z5UC?gbpv=1&bsq=monete) (Spinola Doria, pp. 32–34), leaves in force the edicts "in questa materia,
  e massime l'ultima de 4. Decembre 1664": the latest was of December 1664. It prices a ducatone's missing silver at the same 5 soldi 3 denari a denaro as in 1662 and 1664. It is about clipped and banned coins and gives no coin's value, so it does not rule out a
  separate list of values.
- **The first official text found with the new values is of 23 September 1672** ([Osuna](https://www.google.com/books/edition/_/5G0DLiKHPVsC?gbpv=1&bsq=monete), pp. 80–83): the ducatone "lire 7. 5." and the filippo "lire 6. 10.", as ceilings "per hora", because prices had
  gone too high. It names an edict of 28 January 1637 and none of 1665. Its ducatone is the figure the tables give for 1665. The general [index](https://www.google.com/books/edition/_/ZcQ5ZRhzhvUC?gbpv=1&bsq=Monete) to the edicts of 1657–88, read whole under "Monete", has no coin edict of July 1665.
- **Decided by the user (2026-12-25): the event of 1665 is replaced by one of 23 September 1672, at A.** The values before it are from Sitoni's list of edicts (Argelati, vol. II, pp. 33–34), which is separate from Tadisi's tables: the ducatone at 5 lire 15 in 1637, the filippo at
  5 lire 6 in 1657. By them the lira lost 21% of its silver by the ducatone and 18% by the filippo (derived). Sitoni has the edict of 1672 with the same prices. The event's text says that the tables put most of the rise in 1665.
- **The edict of 4 December 1664 is not an event.** Read whole (Ponze de Leon, pp. 97–100: the first page in [Google's copy](https://www.google.com/books/edition/_/OfjI3CMm6NIC?gbpv=1&pg=PA97), the rest in the [Lombard library's](https://www.bdl.servizirl.it/vufind/Record/BDL-OGGETTO-13827)). It bans clipped, holed and foreign coins and has them handed in. The one coin of Milan it values is of gold, the doppia at 20 lire,
  as in the edict of 14 November 1662. Sitoni has the same for both (p. 34).
- **Bosnia, also without a rate for 1993:** a [Constitutional Court ruling](https://sluzbenenovine.ba/page/akt/xxyEtyj7D2g=) and a [law firm's article](https://anwalt-bih.de/nacelo-monetarnog-nominalizma-u-bih) on old dinar debts.
- **Correction:** the report had relied on a word search of Google's copy that found no genovina. The word is on p. 99, so that search proved nothing.
- **What this means:** if the tables are right, the edict of 1665 raised the legal values to about what coins already passed for: 145 soldi for the ducatone, from 115. It is a change of the legal value, not a fall in the market.
- **Where the edicts are:** Cipolla used Bellati's manuscripts in the Braidense (AH-XI-7) and the Castello Sforzesco (P 22), and the city archive of Pavia (ACP 409). Gianazza's [slides](https://www.sibrium.org/wp-content/uploads/MonetaMilanoSpagnola.pdf) (2008)
  count 81 pieces for Philip IV, who died in September 1665, in Bellati's collection. No digital copy of any was found.
- **Without it:** the 45 items of the Biblioteca Digitale Lombarda's [collection of edicts](https://www.bdl.servizirl.it/vufind/Record/BDL-COLLEZIONE-329), by title; Gianazza's list of coin finds and his papers; and Google Books.

## Bosnia's official gazette for 1993 (2026-12-25)

_Službeni list RBiH_ for 1993, nos. 1–27, is in [Google Books](https://www.google.com/books/edition/_/IHq2n_UnD-gC), and [1994](https://www.google.com/books/edition/_/w_hlX9nUT9cC) too. Both show only a few lines around each search result, read in a browser. The phrases tried found **no rate for 1993**. A rate could still stand in lines not shown.

- **How the rate was set:** by item IV of the "Odluka o privremenom formiranju kursa dinara" (decision on provisionally forming the dinar's rate), _Službeni list RBiH_ 13/92, cited [on pp. 65 and 635](https://www.google.com/books/edition/_/IHq2n_UnD-gC?gbpv=1&bsq=%22privremenom%20formiranju%22). Its text was not found: no volume for 1992 turned up.
- **Why the gazette may have no figure:** its rules point to the rate "koji utvrdi Narodna banka" (that the National Bank sets; [p. 77](https://www.google.com/books/edition/_/IHq2n_UnD-gC?gbpv=1&bsq=%22zvani%C4%8Dnom%20kursu%22), 11 February 1993). So the figures were probably on the bank's own rate lists (inference).
- **June 1993:** the policy on payments abroad ([p. 335](https://www.google.com/books/edition/_/IHq2n_UnD-gC?gbpv=1&bsq=%22kurs%20dinara%22)) wants the rate "fleksibilan i što realniji" (flexible and as realistic as possible), formed against the US dollar. The passage on how it was to be set meanwhile is cut off.
- **30 September 1993:** the National Bank changed "po zvaničnom kursu" (at the official rate) to "po srednjem kursu" (at the middle rate) in its rules on savings ([page labelled CDLXXIX](https://www.google.com/books/edition/_/IHq2n_UnD-gC?gbpv=1&bsq=%22srednjem%20kursu%22)). This is wording, not a dated change of rate, so it is not an event.
- **Wages:** the statistics office has the average net monthly wage at 471,756 dinars in May 1993, 478,318 in June and 531,269 in July ([pp. 382, 451 and CDLXXVIII](https://www.google.com/books/edition/_/IHq2n_UnD-gC?gbpv=1&bsq=%22%C4%8Dist%20li%C4%8Dni%22)). June's rise is 1.4%, in the month when Liganda has the dinar fall from 30,000 to 650,000 to the mark.
  At 650,000 June's wage is 0.74 marks; at 30,000 it is 15.9 (derived). This neither proves nor rules out Liganda's figure, as wages in a besieged country can lag far behind. The event stays at D.
- **Prices, a lead:** the same office printed monthly coefficients of retail prices and living costs for January to September 1993 ([pp. 305, 339 and 570](https://www.google.com/books/edition/_/IHq2n_UnD-gC?gbpv=1&bsq=%22tro%C5%A1kova%20%C5%BEivota%22), among others). They might make a price series for the Bosnian dinar. Two pages give different figures for February, so they need the whole pages.

_Oslobođenje_ now has its own [digital archive](https://80godina.ba/), with a search box on its front page, but the server that holds the issues (arhiva.oslobodjenje.ba) could not be found on 2026-12-25. A third of the paper's issues had been scanned by [June 2025](https://ipi.media/oslobodenje-making-history-accessible-user-friendly-monetizable-digital-archive/); whether 1993 is among them is not known. The Wayback Machine's index has one page from that server, of 17 December 2024: a refusal (401) that asks for a login. So no issue can be read there, and the archive may not be open to all.

**Where the issues of April to June 1993 are (2026-12-25).** No open digital copy was found. On paper or film:

- **Weekly European edition** (Sarajevo, Ljubljana and Zagreb, nos. 1–150, March 1993 to January 1996): the Berlin State Library has all but no. 73, 2"@Zsn 79648 ([ZDB](https://zdb-katalog.de/title.xhtml?idn=016979346)). It supplies paper copies through interlibrary loan.
- **Daily:** the Leibniz Institute for East and Southeast European Studies, Regensburg, has 1988–2000 with gaps, W 02/Z 21.477 ([ZDB](https://zdb-katalog.de/title.xhtml?idn=01562384X)); paper copies too. Whether these months are among the gaps is not said.
- **Microfilm:** the Center for Research Libraries, Chicago, has 1992–2007, by a search engine's summary of its pages. Its catalogue refused the request (403), so this is not checked.
- **What to look for:** the paper printed the National Bank's rate list, at least by [4 November 1997](https://novitravnik.org/bhstamps/ask_buy.htm). Whether it did in 1993 is not known.
- **Not reached:** Slovenia's digital library (dlib.si) did not answer, and the Hague tribunal's court records were closed for maintenance. The tribunal's exhibits may include some issues.
- **Nothing there:** the Internet Archive, the Wayback Machine's copies of the paper's own sites, and the Library of Congress (not digitised).

**Also without a rate for 1993:** _Vreme_'s [chronology of the siege](https://vreme.com/en/vreme/hronologija-opsade-sarajeva-2/), Radio Sarajevo on [wartime money](https://www.radiosarajevo.ba/magazin/tech/novac-u-ratnoj-bosni-i-hercegovini/72668), and a [collection of legal excerpts](http://www.podaci.net/_gBiH/k/kurs/kurs_dinara/kurs_dinara.html). The Internet Archive was offline for much of that day, so a search for issues saved from the paper's main site was not finished.

## What would improve it

- For X-ITM: the text of the edict of 22 July 1665. It is probably among the 803 pieces of Bellati's _Raccolta cronologica_ of Milan's coin edicts (Civiche Raccolte Numismatiche, Milan; catalogued by
  La Guardia, 1992), or in the parts of Tadisi's manuscript _Trattato_ (1736) that Argelati left out. No library's digital copy was found (2026-12-25). Crippa's _Le monete di Milano durante la dominazione spagnola dal 1535 al 1706_ (1990) may quote it; archive.org's scan can't be borrowed (tried by the user, 2026-12-24).
- For Bosnia's dinar: Kreso's _Novac Bosne i Hercegovine_ (1997) itself, on paper in 9 libraries ([COBISS](https://plus.cobiss.net/)), to check table 5.4 of the thesis that copies it and to fill September to December 1993 ([above](#bosnias-official-rates-found-through-a-work-that-cites-kreso-2026-12-25)).

## Checks

Every quote was checked against its source (`pnpm data:citations`). The unit tests, `data:validate`, lint and `pnpm check` pass. The golden test
is in `scripts/data/currency-events.test.ts`. The first rebuilds changed only events. The last also changed
the Slovak koruna's rate for 1939 and 1940 and the date of the karbovanets's link; no other currency's values moved.
