# R-193: Months for the high-inflation periods that have only years (research report, 2027-01-01)

For ChronoFX, task R-193 from `BACKLOG.md`. Builds on: R-025, R-026, R-027, R-029, R-154 and R-174, not repeated.
Researched and integrated by: Claude Code.

Tiers are the app's (A to E). **Derived** marks arithmetic of mine. "Image-checked" means read from the page image.
Downloads were kept in `.cache/research/R-193/` and `.cache/books/`, not in the repository.

## Headline findings

1. **27 of the 41 periods now have months.** 104 of the 118 periods have them, up from 77. 14 have none, for the
   reasons below.
2. **Three have rates only, from a dataset the app already had** (Guyana, Lebanon and Mozambique, from the BIS).
   The pipeline asked for monthly prices or curated rates
   before it looked at the databases' monthly rates. It no longer does.
3. **Kyrgyz prices of 1992 and 1993 were wrong by a third.** The World Economic Outlook has 1993 at 11.9 times 1992. The
   statistics office's months give 13.1, and the World Bank prints +1,311.5%.
4. **Official rates of Mozambique, Sierra Leone, Cambodia and Vietnam were rated A or D without saying that a parallel
   market existed.** They are C at best now, with the source. The figures are unchanged.
5. **Meisel's "pesos per pound" is pesos per fifth of a pound** (derived: times 5 over 4.8665 it gives the yearly dollar
   rate of Mejía and Parra to 0.6% in all 20 years, 1886–1905).

## The 27 with months

Prices are scaled so that a year's months average to its yearly value, as everywhere in the app (m6-spec §3.3). A month
that rose by more than half is C at best, and one that more than doubled is D.

| Period                     | Prices                                                                          | Exchange rate                                                                        |
| -------------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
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
| Poland 1982                | The statistics office (GUS), each month over the one before (A) | Official monthly rate, BIS                                                                |
| Paraguay 1952              | Asunción cost of living, UN _Monthly Bulletin_, Dec. 1953, p. 139 (B)           | Parallel market, Reinhart and Rogoff                                                 |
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

## The 14 without months

| Period         | Searched                                                                                                                                                         | Why none, and the best lead                                                                                                                        |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Austria 1811   | Hofmann (1923); Baravalle                                                                                                                                        | Four scattered dates only. Lead, not read: the _Wiener Zeitung_'s daily rate and the _Tabellarisches Compendium aller Course 1811–1818_           |
| Cuba 2021      | ONEI's monthly index; elTOQUE                                                                                                                                    | ONEI's index covers formal trade: +77% in the year, against the 5.4 times the app uses. elTOQUE's monthly history isn't openly published         |
| Spain 1811     | The datasets in use; a brief search                                                                                                                              | No monthly source found for the war years. Not searched in archives                                                                               |
| Finland 1918   | The statistics office's cost-of-living index; the League's bulletins                                                                                             | Annual only for 1918                                                                                                                               |
| France 1524    | The datasets in use                                                                                                                                              | Grain prices only, and the yearly index is a basket                                                                                                |
| France 1565    | The same                                                                                                                                                         | The same                                                                                                                                           |
| Italy 1944     | League and UN bulletins; Reinhart and Rogoff; ISTAT's historical volumes; Turin's yearbook                                                                       | The bulletins start in July 1945, the workbook in 1946. Turin has yearly averages only. Lead: ISTAT's _Bollettino mensile_ for 1944–45            |
| Macao 1941     | The UN bulletins; the catalogue of the yearbooks for 1943–49 used by R-107                                                                                       | Nothing monthly found in print. Those yearbooks have no text layer and weren't read page by page                                                  |
| Norway 1812    | Wilcke; Norges Bank's historical statistics                                                                                                                      | Wilcke's table is quarterly and starts in 1813. Norges Bank's rates start in 1819                                                                 |
| Poland 1940–43 | The Cato Institute paper of 2020 on the General Government; the UN yearbooks                                                                                     | The paper's site refuses automated access. Leads, not read: Skalniak on the bank of issue, and Kochanowski (2019)                                 |
| Romania 1945–47 | The south-east European central banks' data volume and its workbook; League and UN bulletins                                                                   | The volume has neither retail prices nor rates by month for these years, and the bulletins print no Romanian index                               |
| Syria 2020–24  | The IMF's monthly rate; the World Food Programme; the World Bank's real-time rates; the Syrian Center for Policy Research                                        | The IMF's is the official rate, far from the yearly one used. The World Bank's file needs a login. Lead: Karam Shaar's black-market series        |
| Thailand 1944  | The datasets in use; a web search, which led to Huff and Anamwathana's articles                                                                                  | The official retail index starts in 1948 and the wholesale one in 1943. Lead, not read: the wholesale index by month                              |
| Bukhara 1870   | The sources of the yearly figure                                                                                                                                 | A single observation                                                                                                                               |

**Poland 1982, found later the same day.** GUS's site answered "503, maintenance", so its table was read from the Internet
Archive's copy of 2017-05-15. The office's data file, archived 2025-06-11 and 2026-04-05, has the same figures. Against the same months
of 1981 they put 1982 at 2.002 times that year (**derived**); the yearly figure is 2.008.

## Comparison with the app

| Figure                             | Before | Now    | Why                                               |
| ---------------------------------- | ------ | ------ | ------------------------------------------------- |
| Kyrgyz prices 1993 (app's index)   | 4.195  | 3.114  | The months' average, not the World Economic Outlook |
| Kyrgyz prices 1992                 | 0.3537 | 0.2380 | The same                                          |
| Metical 1986, 1988–89              | A      | C      | Official rate 2.5% of the parallel one in 1986, about half in 1987–88 |
| Leone 1982–86, 1988–89             | A      | C      | The parallel dollar cost up to 3.8 times as much   |
| Riel 1992                          | A      | C      | 16% more on the parallel market                   |

No other yearly price or rate changed. One more rating did: Tajik prices of 1994 go from D to C. Prices rose 2.8 times
in December 1993 and then hardly moved: 1994's average is 0.83 times that December (**derived** from `wb-fsu-1996-prices`).
The app's rule for a calm year, which needs months, now applies to it.

Zimbabwe's months for 2019–24, which ended in January 2023, now run to December
2023: the same change in the pipeline adds months for which the IMF has a rate and no price index is carried.

## Sources added

| Key                       | Source                                                                       | Terms                               |
| ------------------------- | ---------------------------------------------------------------------------- | ----------------------------------- |
| `gus-cpi-months` | Statistics Poland, _Miesięczne wskaźniki cen towarów i usług konsumpcyjnych od 1982 r._, in the Internet Archive | Free use with the source named |
| `wb-kgz-1995`             | World Bank, _Kyrgyz Republic_ (1995), table 9-2A                              | World Bank report, figures cited    |
| `wb-fsu-1994`, `wb-fsu-1996-prices` | World Bank, _Statistical Handbook: States of the Former USSR_, 1994 and 1996 | The same                            |
| `wb-sle-1993`             | World Bank report on Sierra Leone (1993), tables 9.1 and 9.2                 | The same                            |
| `wb-vnm-1990`             | World Bank report on Vietnam (1990), table 2.4                               | The same                            |
| `un-mbs-1948`, `un-mbs-1953` | United Nations, _Monthly Bulletin of Statistics_                          | Figures cited                       |
| `lon-mbs-1944`            | League of Nations, _Monthly Bulletin of Statistics_, February 1944           | Figures cited                       |
| `terzi-2023`              | Terzi (2023), a monthly cost-of-living index for Istanbul                    | Figures cited                       |

Two more are cited for ratings only: World Bank, _Mozambique: Country Economic Memorandum_ (1990), p. 19, and _Cambodia:
Public expenditure review_ (1999), p. 109.
