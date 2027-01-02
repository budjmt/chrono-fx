# R-193: Months for the high-inflation periods that have only years (research report, 2027-01-01)

For ChronoFX, task R-193 from `BACKLOG.md`. Builds on: R-025, R-026, R-027, R-029, R-154 and R-174, not repeated.
Researched and integrated by: Claude Code.

Tiers are the app's (A to E). **Derived** marks arithmetic of mine. "Image-checked" means read from the page image.
Downloads were kept in `.cache/research/R-193/` and `.cache/books/`, not in the repository.

## Headline findings

1. **36 of the 41 periods now have months**, nine of them since 2027-01-02 (Austria 1811, Poland 1940–44, Syria 2020–24, then
   Norway 1812–13, Romania 1945–47, Finland 1918 and Cuba 2021, then Italy 1944 and three months of Thailand 1944). 5 have none,
   for the reasons below. Of the app's 122 periods, 117 have months. That includes Korea 1945–47 and Taiwan 1945–50, which were not among the 41.
2. **Three have rates only, from a dataset the app already had** (Guyana, Lebanon and Mozambique, from the BIS).
   The pipeline asked for monthly prices or curated rates
   before it looked at the databases' monthly rates. It no longer does.
3. **Kyrgyz prices of 1992 and 1993 were wrong by a third.** The World Economic Outlook has 1993 at 11.9 times 1992. The
   statistics office's months give 13.1, and the World Bank prints +1,311.5%.
4. **Official rates of Mozambique, Sierra Leone, Cambodia and Vietnam were rated A or D without saying that a parallel
   market existed.** They are C at best now, with the source. The figures are unchanged.
5. **Meisel's "pesos per pound" is pesos per fifth of a pound** (derived: times 5 over 4.8665 it gives the yearly dollar
   rate of Mejía and Parra to 0.6% in all 20 years, 1886–1905).
6. **Norway's prices of 1777–1829 were wrong.** They fell to a third in 1813, when prices rose 2.8 times. They now follow Norges Bank.

## The 36 with months

Prices are scaled so that a year's months average to its yearly value, as everywhere in the app (m6-spec §3.3). A month
that rose by more than half is C at best, and one that more than doubled is D.

| Period                     | Prices                                                                          | Exchange rate                                                                        |
| -------------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| Austria 1811 | None | Vienna's exchange on Augsburg, Beer (1877), p. 395 (C) |
| Cuba 2021 | None | Informal market, January to October, off a chart of elTOQUE’s figures in Miranda Parrondo (2021) (C) |
| Finland 1918 | None | By way of Stockholm, without February to April, Bohlin (2010), pp. 373 and 391 (C) |
| Italy 1944 | Food in Rome and Milan, off a chart in the Bank of Italy’s report for 1945, p. 123 (D) | None |
| Thailand 1944 | Bangkok’s cost of living, January to March, Batson (1974), p. 96 (C) | None |
| Norway 1812–13 | Wholesale prices, mostly Bergen’s, Klovland (2013), p. 155 (C) | None |
| Romania 1945–47 | None | The National Bank’s rate with its premium, May 1945 – July 1947, SEEMHN workbook (D) |
| Austria 1947               | Vienna cost of living, UN _Monthly Bulletin_, Feb. 1948 (B)                     | Parallel market, Reinhart and Rogoff                                                 |
| Bosnia 1993–94             | The Federation, from Dec. 1993, IMF 96/104, table 15 (D)                        | None                                                                                 |
| Guyana 1991                | None                                                                            | BIS monthly rate                                                              |
| Iraq 1991–95               | None                                                                            | Parallel market, Reinhart and Rogoff, without Sept. 1993 – Feb. 1994                 |
| Iran 1943                  | Cost of living, League _Monthly Bulletin_, Feb. 1944 (B)                        | None                                                                                 |
| Kyrgyzstan 1992–94         | World Bank (1995), table 9-2A (C)                                               | BIS monthly rate                                                              |
| Cambodia 1990–93           | March, June, September and December, World Bank (1999), table 6 (C)             | BIS monthly rate (C to 1992)                                                  |
| Laos 1985                  | None                                                                            | Parallel market, Reinhart and Rogoff                                                 |
| Lebanon 1987–88            | None                                                                            | BIS monthly rate                                                              |
| Mozambique 1987            | None                                                                            | Official monthly rate, BIS (C)                                                            |
| Nicaragua 1985–91          | None                                                                            | Parallel market, Reinhart and Rogoff, in the córdoba of each month, without July 1988 |
| Poland 1940–44 | Kraków retail prices, off figure 2 of Hanke, Krus and Gawlik (2020), p. 123 (D) | None |
| Poland 1982                | The statistics office (GUS), each month over the one before (A) | Official monthly rate, BIS                                                                |
| Paraguay 1952              | Asunción cost of living, UN _Monthly Bulletin_, Dec. 1953, p. 139 (B)           | Parallel market, Reinhart and Rogoff                                                 |
| Syria 2020–24 | None | Market rate, the median of 24 to 55 towns, World Bank Real Time Prices (C) |
| Sierra Leone 1987–91       | Freetown, 1989–91, World Bank (1993), table 9.2 (B)                             | Official monthly rate, BIS (C)                                                            |
| Tajikistan 1993–96         | To May 1996, World Bank (1996), table 7-1 (C)                                   | BIS monthly rate, 20 of the 48 months                                                                     |
| Turkmenistan 1994–96       | To July 1996, World Bank (1996), table 7-1 (C)                                  | The same table, then the IMF                                                         |
| Turkey 1917–18             | Istanbul cost of living, Terzi (2023) (C)                                       | None                                                                                 |
| Uganda 1981                | None                                                                            | Parallel market, Reinhart and Rogoff                                                 |
| Uganda 1985–88             | None                                                                            | Parallel market, Reinhart and Rogoff, in the shilling of each month                  |
| Uzbekistan 1992–95         | World Bank (1994), table 8-1, and (1996), table 7-1 (C)                         | BIS monthly rate                                                              |
| Vietnam 1946               | Saigon, from March, UN _Monthly Bulletin_, Feb. and Sept. 1948 (C)              | None                                                                                 |
| Vietnam 1986–88            | Free-market prices, Dec. 1986 – Dec. 1988, World Bank (1990), table 2.4 (C)     | Official monthly rate, BIS (C)                                                            |
| Transnistria 1999–2000     | The statistical service, through the Republican Bank                            | The bank's auction, July to Dec. 1999 (B)                                            |
| Colombia, paper, 1901–03   | None                                                                            | On London, Meisel (1994), p. 183                                                     |
| Occupied Burma 1943–45     | The months Rangoon's table prints, March 1943 – Aug. 1945, Bank of Japan (D)    | None                                                                                 |
| Occupied Java 1944–45      | The months Batavia's table prints, March 1944 – Aug. 1945, Bank of Japan (D)    | None                                                                                 |
| North Korea 2011           | None                                                                            | Market rate, off figure 3-4 of Lee, Nam and Choi (2024), p. 107 (D)                  |

Every printed table was read on its page image. The checks:

- Sierra Leone's months average exactly to the printed years, and Saigon's 1947 to the printed 2,508.
- Kyrgyz months average to the printed yearly changes (1,311.5% and 378.1%).
- Uzbek months multiply to the printed December-on-December index: 984.9, 1,217.0 and 198.5.
- North Korea's twelve readings average 3,188 won, against 3,210 in the yearly figure.
- Bosnia's table prints 1994 at 181.9% above December 1993, as its months give.

**Left out:** Turkmenistan's 1993, whose months put 1994 at 26.6 times 1993 against 18.5 in the yearly figures; the IMF's
official manat of 1994–96 (10 to the dollar while the handbook has 57 to 75); Uzbekistan's rate for January to June 1994,
which is the coupon's; Nicaragua's July 1988 (4,500 between 200 and 755) and Iraq's September 1993 to February 1994
(a tenfold jump, then a hundredth).

**Still partial:** Sierra Leone 1987–88 and Vietnam before December 1986 have rates and no prices. Transnistria's rate
for 2000 was found by month only as a chart.

## The 5 without months

| Period         | Searched                                                                                                                                                         | Why none, and the best lead                                                                                                                        |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Spain 1811 | The datasets in use; papers on grain prices by Guigó (2004) and by Martínez Vara and Guigó | Medina de Rioseco has wheat and barley by month from 1800, printed only as a small chart. Grain alone rose far more than the yearly index, which is a basket. Lead: the market books behind that chart |
| France 1524 | The datasets in use; a search for Baulant and Meuvret, _Prix des céréales extraits de la mercuriale de Paris_ (1960) | Grain prices only, and the yearly index is a basket. No open copy of the book was found |
| France 1565    | The same                                                                                                                                                         | The same                                                                                                                                           |
| Macao 1941 | The UN bulletins; the colonial yearbook for 1949, table 78, p. 117 (image-checked); the yearbook for 1943, pp. 66–68; the Banco Nacional Ultramarino’s branch report for 1938–45; Lopes’s Oxford thesis (2017); a British report of June 1942 | Table 78 has Macao's index for each year and “×”, not known, for every month of 1949. The 1943 yearbook prints average prices for its own year. No edition for 1941 was found. Lopes has rice by year only (p. 195: 0.08 patacas a catty in 1939, 2.70 in 1945), and the other two name single prices. “Jack Braga’s Notebook on the Price of Rice” (_Wartime Macau_, appendix II, pp. 186–187, in the [publisher’s preview](https://hkupress.hku.hk/image/catalog/pdf-preview/9789888390519.pdf)) is a page of dated notes from June 1942 to July 1945. Its only prices are for 19–25 June 1943: 160 to 300 silver dollars a picul. Graph 2.2 in the same book (p. 67, seen in an image from the user) averages rice and four other goods over 1939–40, 1941–42 and 1943–44. Lead, not read: the daily _A Voz de Macau_, which the graph cites. The Macao Public Library [lists it](https://www.library.gov.mo/pt/library-collections/newspapers/back-issue-newspapers/foreign-language-newspapers) for 1931–47 with no number missing after 1933, on microfilm. Its [Database of Foreign Language Periodicals](https://www.library.gov.mo/en/aboutus/library-publications/periodical/city-and-book/books-and-the-city-25/25-C07) includes the paper, searchable by date, on computers in its branches. No copy online was found |
| Bukhara 1870 | The sources of the yearly figure; a search for Russian and English prices | A single observation |

**Poland 1982, found later the same day.** GUS's site answered "503, maintenance", so its table was read from the Internet
Archive's copy of 2017-05-15. The office's data file, archived 2025-06-11 and 2026-04-05, has the same figures. Against the same months
of 1981 they put 1982 at 2.002 times that year (**derived**); the yearly figure is 2.008.

## Five leads followed up (2027-01-02)

At the user's request, the five best leads were read. Three gave months.

- **Austria 1811.** Beer prints paper gulden for 100 on Augsburg, by month, 1805–1808 and 1811–1813, and the
  Bankozettel's rate by month, 1799 to March 1811 (pp. 394–397, image-checked). The twelve months of 1811 average the
  printed 219. In silver that is 5.826 gulden an ounce (**derived**: 31.1035 g over 11.6928 g, times 2.19), against
  Pribram's 5.818, the app's yearly figure. January to March are in the new notes already: 178, 168 and 169 against a
  fifth of 882¼, 835 5/16 and 819 1/16. Taking 100 on Augsburg as 100 in convention coin is an inference, which
  these two comparisons support. The months are quoted in silver, since no dollar rate exists for that year.
- **Beer's 1810 isn't used:** the gulden went from 331 in March to 961 in December, but 1810 isn't in the app's period.
- **Syria 2020–24.** The World Bank's rates by market, on the UN's data exchange (CC BY 4.0). Each month is the median
  of the markets with a reading (**derived**); the file's own national average has gaps. Syria is no longer in the
  Bank's combined table, and its own page asks for a login; the data exchange doesn't.
- **Poland 1940–44.** See the next section. The user downloaded the paper, since its site refuses automated access.
- **Macao and Thailand** have none; see the table above. Syria's prices stay yearly.

**Syria's yearly rates changed with them**, so that a year is its months' average. The World Bank's conversion factor,
used before, lies between the official and the market rate. The Syrian Center for Policy Research's yearly averages are within 2% of the new ones.

| Year | Before | Now    | The Center's | Official |
| ---- | ------ | ------ | ------------ | -------- |
| 2020 | 1,548  | 1,907  | 1,935        | 878      |
| 2021 | 2,888  | 3,351  | 3,393        | 1,256    |
| 2022 | 3,750  | 4,375  | 4,392        | 2,506    |
| 2023 | 9,645  | 10,486 | 10,565       | –        |
| 2024 | 14,145 | 14,695 | –            | –        |

**2019 was added later the same day**, at the user's request: 607.7, the average of twelve months in 19 to 36 towns (**derived**, C), against the official
436.5. Without it, the dollar seemed to cost 4.4 times as much in 2020 as in 2019; on the market it was 3.1 times. 2018 keeps the official rate, since
the market's 457 was within 5% of it. 2025 isn't changed: the file has only eight months.

## Poland 1940–44: Kraków in place of Warsaw (2027-01-02)

Hanke, Krus and Gawlik (2020, p. 123) chart the monthly change of Kraków's retail prices, 1939–46, after a price study of
1947. The line was fitted between its points on the image, where 1% is 4.9 pixels. The four months that the text prints are used as printed.

| Check                                       | Printed | Read off the chart |
| ------------------------------------------- | ------- | ------------------ |
| January 1940 and August 1944                | 71.4%, 54.4% | 71.4%, 53.5%  |
| December on December, 1944                  | 93.4%   | 92%                |
| December on December, 1945                  | 11.2%   | 10%                |
| Kraków's cost of living, January 1943 (July 1939 = 100; Łazowska, same study as below) | 4,060 | about 3,800 |
| The same, October 1944                      | 9,060   | about 7,100        |

**The yearly prices changed.** Before, they were round multiples for a worker's family in Warsaw, one for each spring (Łazowska, p. 119, E).
Now each is the average of Kraków's months against January to August 1939 (**derived**, D).

| Times 1939 | 1940 | 1941 | 1942 | 1943 | 1944 | 1945 (unchanged) |
| ---------- | ---- | ---- | ---- | ---- | ---- | ---------------- |
| Before     | 4    | 5    | 7    | 30   | 40   | 78.3             |
| Now        | 5.4  | 11.3 | 24.7 | 42.4 | 58.8 | 78.3             |

- **They disagree most in spring 1942:** 7 times in Warsaw, about 24 in Kraków. Kraków was preferred: it is a monthly series, its own cost-of-living
  index supports it, and the paper's free-market prices rose 5.3 times from 1941 to 1942 (figure 4, p. 125). The note on 1942 gives Warsaw's figure.
- **The black market's dollar isn't used as a rate.** The paper prints it for 16 months (figure 3.1, p. 124, after Łuczak 1979, p. 432): 100, 200, 100,
  170, 65 and 30 złoty in January, February, March, April, June and August 1940; 50 in November 1942; 130, 165, 110, 85, 80, 75, 95, 95 and 95 in
  January to March, May to July, September, November and December 1943; and 95 in January 1944. Occupation pegs stay, by the user's rule (2 złoty to the
  Reichsmark, about 5 to the dollar). Nothing covers 1941. The note on the rate now gives the range.

## The eleven looked at again (2027-01-02)

At the user's request, all eleven periods then without months were searched once more. Four gave months.

- **Norway.** Klovland (2013) tabulates wholesale prices by month from 1777 (table A1, read as text). Norges Bank publishes the same
  months in its workbook; 48 months of 1810–13 match at one scale to 0.3%. Monthly prices more than doubled within 1812, and 1813's average was 2.8 times 1812's, so the period is now 1812–13.
- **Norway's yearly index** for 1777–1830 is now Norges Bank's own. Clio Infra's moves exactly as the bank's does before 1777 and from
  1830 to 1865, and differs between. In 1813 it falls to a third. Six old rigsdaler became one rigsbankdaler that year, so it seems to change unit there (an inference).
  The bank's index runs on through that and through ten to one in 1817 (Klovland, pp. 17 and 20).
- **Romania: a correction.** This report said that the workbook had no rates by month. It does, in table RO 3_M, which was missed: the
  dollar "with premium", from May 1945. The months average to the app's yearly rates. It is an official rate, behind what people paid.
- **Finland.** 100 marks and the dollar in Stockholm, each as a month's average; the quotient is **derived**. The nine months average 7.97, against 8.10 for the year.
- **Cuba.** The chart runs to 25 October. The dollar's line was measured on the image. Part of May is read from the card dollar's line, which
  covers it, and 15 August to 18 September is a straight line from 60 to 64 pesos behind the chart's key. The text's own 166% and 279%
  of the official 24 are 40 and 67 pesos, as the chart has. The ten months average 56.0, the app's yearly figure. elTOQUE's own site refuses scripts and was left alone.

| Norway, each year over the one before | 1811 | 1812 | 1813 | 1814 | 1815 | 1816 |
| ------------------------------------- | ---- | ---- | ---- | ---- | ---- | ---- |
| Before (Clio Infra)                   | 1.64 | 2.52 | 0.32 | 1.19 | 0.99 | 0.98 |
| Now (Norges Bank)                     | 1.76 | 1.62 | 2.78 | 1.43 | 0.91 | 1.55 |

**What it changes:** no money before the speciedaler of 1816 uses Norway's prices in the app, so it is the speciedaler's purchasing power in 1816–29 that moves, and the chart of
Norway's prices before 1830. The app's link from the rigsdaler courant to the speciedaler, 1.25 to 1, compares their silver and converts nothing. By the
conversions Klovland gives, 6 and then 10 to 1, a speciedaler replaced 60 old rigsdaler.

## Korea and Taiwan (2027-01-02)

These two periods came into the app after the 41 were counted, and had only years. No yearly figure changes.

- **Taiwan 1945–50.** The app's yearly prices were already averages of Taipei's months (Wu 1992), and its yearly rates averages of the dollar's
  months (Lin 2013). Both are now carried by month: prices for all 72, the market's rate in old dollars from June 1946 to May 1949 without March to
  May 1947, and the Bank of Taiwan's rate in new dollars from June 1949. 1945 has no rate by month.
- **Korea 1946–47.** The American military government printed the Bank of Chosun's index of 26 everyday goods on Seoul's open market (No. 27, table 1, p. 26,
  image-checked; August 1945 = 100). Its 1947 is 2.51 times its 1946 (**derived**), against 2.59 in the yearly index of Kim and Park. It is a plain average of
  the goods, without weights.
- **The same report's wholesale index isn't used.** It rises 3.1 times between the two years (table 9, p. 32). The UN's yearbook for 1948 (p. 356) has another for
  Seoul, by quarter. The yearly index is of consumer prices, so the retail index was preferred.
- **Korea 1945 has no months**, only the base, August. The parallel dollar in Reinhart and Rogoff's workbook is one figure a year, repeated in each month of
  1946–50, so it adds nothing.

**Looked for again without result:** Italy 1944 had none in ISTAT's own publications, whose report on 1945–48 (pp. 65–67 of the file) explains the gap; the next section has another source.

## Italy 1944 (2027-01-02)

ISTAT printed no prices for 1944 by month, but the Bank of Italy did, as a chart. Its report for 1945 (p. 123) draws a cost-of-living index for food, 1938 = 100, in
Rome and Milan, "calcolato con criteri omogenei" (calculated in the same way), from the end of 1943 to December 1945. No table of it is printed.

- **Reading.** The bars under the curves are one a month, which fixes the dates, and the gridlines at 1,000, 2,000 and 3,000 fix the scale. A pixel is about 6 points. Most
  months are good to about 10 points, and Rome's April, on the steepest stretch, to about 50.
- **Averaging.** The app uses the plain average of the two cities (**derived**). Weights would need the population each stood for, which no source gives.

| 1944  | Jan   | Feb   | Mar   | Apr   | May   | Jun   | Jul   | Aug   | Sep   | Oct   | Nov   | Dec   |
| ----- | ----- | ----- | ----- | ----- | ----- | ----- | ----- | ----- | ----- | ----- | ----- | ----- |
| Rome  | 1,210 | 1,450 | 1,785 | 2,650 | 3,755 | 3,210 | 3,060 | 2,875 | 2,975 | 2,960 | 3,010 | 3,095 |
| Milan | 690   | 710   | 805   | 865   | 970   | 985   | 970   | 985   | 1,140 | 1,290 | 1,430 | 1,595 |

- **Check.** The report puts food in all Italy at a little over 30 times 1938 at the end of 1945 (p. 124). The two cities' average for that December is about 31.7 times.
- **Limits, hence D.** It is food only, two cities only, and read off a chart. The average hides how far apart they were: food cost 3.9 times as much in Rome as in Milan in May. The yearly
  index has all prices at 12.1 times 1938 for 1944, where this average of food comes to 18.5. Only the movement within the year is taken from it, and no yearly figure changes.
- **1945 isn't used.** It is outside the app's period, and the average of the two cities rises 1.55 times between the years, against 1.97 in the yearly index.

## Thailand 1944 (2027-01-02)

The Bank of Thailand's report for 1945 isn't online. The Ministry of Commerce's own index was found instead. The minister sent it to Direk Jayanama, the foreign minister, in 1944 to
use against Japan's demands for credit, and Direk printed it in his memoir of 1966. Batson (1974, p. 96, read on the page) copies it.

| 1938 = 100 | 1941 | 1942   | 1943   | January 1944 | February 1944 | March 1944 |
| ---------- | ---- | ------ | ------ | ------------ | ------------- | ---------- |
| Ministry   | 132  | 176.99 | 291.56 | 301.12       | 327.46        | 409.07     |
| The app    | 131  | 177    | 225    | –            | –             | –          |

- **Same index.** 1941 and 1942 agree with the yearly series the app uses, so the three months are set against its 1938, not scaled to its 1944. The [memoir online](https://vajirayana.org/ไทยกับสงครามโลกครั้งที่-๒)
  (part two, chapter 4) has 327.47 for February. Two later Thai articles copy the table with slips.
- **Wholesale prices, not used.** Prince Wiwat's memorial volume (1961, p. 424, image-checked, [Internet Archive](https://archive.org/details/unset0000unse_u9a5)) has the ministry's wholesale index by month, 1938 = 100: 297.7, 303.7, 307.0, 321.4,
  320.4 and 341.3 for July to December 1943, then 329.5, 331.0, 369.2, 385.9 and 378.6 for January to May 1944. It rises 12% from January to March, where the cost of living rises 36%,
  so it can't stand in for the missing months.
- **An open question: are some of the yearly figures Decembers?** The Ministry of Finance's adviser gave the same cost of living as 133, 219 and 362 in the Decembers of 1942, 1943 and 1944 (December 1941 = 100; memoir, part three, chapter 3).
  Put on 291.56 for December 1943, those are 177, 292 and 482 (**derived**). So 176.99 and 291.56 fit Decembers, and one later article labels 291.56 "December". The app's 470 for 1944 is hard to reconcile as an average:
  the nine months after March would have to average 511. This is an inference. No yearly figure was changed. The Bank's report for 1945, p. 26, would settle it: Kyoto and Tokyo universities and Japan's National Diet Library have it on microfiche.

## Comparison with the app

| Figure                             | Before | Now    | Why                                               |
| ---------------------------------- | ------ | ------ | ------------------------------------------------- |
| Kyrgyz prices 1993 (app's index)   | 4.195  | 3.114  | The months' average, not the World Economic Outlook |
| Kyrgyz prices 1992                 | 0.3537 | 0.2380 | The same                                          |
| Metical 1986, 1988–89              | A      | C      | Official rate 2.5% of the parallel one in 1986, about half in 1987–88 |
| Leone 1982–86, 1988–89             | A      | C      | The parallel dollar cost up to 3.8 times as much   |
| Riel 1992                          | A      | C      | 16% more on the parallel market                   |

Apart from Syria's rates, Poland's prices of 1940–44 and Norway's before 1830 (above), no other yearly price or rate changed. One more rating did: Tajik prices of 1994 go from D to C. Prices rose 2.8 times
in December 1993 and then hardly moved: 1994's average is 0.83 times that December (**derived** from `wb-fsu-1996-prices`).
The app's rule for a calm year, which needs months, now applies to it.

Zimbabwe's months for 2019–24, which ended in January 2023, now run to December
2023: the same change in the pipeline adds months for which the IMF has a rate and no price index is carried.

## Sources added

| Key                       | Source                                                                       | Terms                               |
| ------------------------- | ---------------------------------------------------------------------------- | ----------------------------------- |
| `batson-1974` | Batson, _Journal of the Siam Society_ 62(2), 1974 | Free to read, figures cited |
| `bancaditalia-1945` | Banca d’Italia, report for 1945 (Rome, 1946), chart on p. 123 | Figures read off a chart and cited |
| `skig-1947` | US Army Military Government in Korea, _South Korean Interim Government Activities_, No. 27 (December 1947), on the Internet Archive | Public domain |
| `norges-bank-cpi` | Norges Bank, price index workbook, and Klovland, Working Paper 2013/23 | Figures cited with attribution, as the bank asks |
| `bohlin-2010-ch7` | Bohlin, in _Exchange rates, prices, and wages, 1277–2008_ (Sveriges Riksbank, 2010) | Figures cited |
| `miranda-2021` | Miranda Parrondo, _Horizonte Cubano_, Columbia Law School, 2021 | Figures read off a chart and cited |
| `gus-cpi-months` | Statistics Poland, _Miesięczne wskaźniki cen towarów i usług konsumpcyjnych od 1982 r._, in the Internet Archive | Free use with the source named |
| `beer-1877` | Beer, _Die Finanzen Oesterreichs im XIX. Jahrhundert_ (1877), notes III and V | Public domain |
| `hanke-gg-2020` | Hanke, Krus and Gawlik, _World Economics_ 21(2), 2020; in the user's source library | Figures cited |
| `wb-rtfx-syr` | World Bank, _Syrian Arab Republic – Real Time Prices_, file of June 2026, on the Humanitarian Data Exchange | CC BY 4.0 |
| `wb-kgz-1995`             | World Bank, _Kyrgyz Republic_ (1995), table 9-2A                              | World Bank report, figures cited    |
| `wb-fsu-1994`, `wb-fsu-1996-prices` | World Bank, _Statistical Handbook: States of the Former USSR_, 1994 and 1996 | The same                            |
| `wb-sle-1993`             | World Bank report on Sierra Leone (1993), tables 9.1 and 9.2                 | The same                            |
| `wb-vnm-1990`             | World Bank report on Vietnam (1990), table 2.4                               | The same                            |
| `un-mbs-1948`, `un-mbs-1953` | United Nations, _Monthly Bulletin of Statistics_                          | Figures cited                       |
| `lon-mbs-1944`            | League of Nations, _Monthly Bulletin of Statistics_, February 1944           | Figures cited                       |
| `terzi-2023`              | Terzi (2023), a monthly cost-of-living index for Istanbul                    | Figures cited                       |

Two more are cited for ratings only: World Bank, _Mozambique: Country Economic Memorandum_ (1990), p. 19, and _Cambodia:
Public expenditure review_ (1999), p. 109.
