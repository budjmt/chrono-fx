# R-107: Macau 1936–49, Nepal before 1932, Cambodia 1974 (research report, 2026-12-17)

For ChronoFX, task R-107 from `BACKLOG.md`. Builds on [R-013's other-Asia report](../R-013-asian-fx-gaps/OTHER-ASIA-REPORT.md).
Researched by: Claude Code (Claude Opus 5.5), as a research agent.

Conventions: tiers as the app's (A Official, B Secondary, C Uncertain, D Rough, E Order of magnitude). **Derived**
marks arithmetic of mine, with the formula. "Image-checked" means read from the page image, not the text layer.
Downloads: `.cache/research/R-107/`, not committed. All figures are in [data/inputs.csv](data/inputs.csv) and
[data/rates.csv](data/rates.csv). [data/derive.py](data/derive.py) recomputes them.

## Headline findings

1. **Macau: the rate in use was par with the Hong Kong dollar.** The UN's trade values imply 3.27 patacas to the dollar in 1937, 3.34 in
   1938 and 3.96 in 1948, within 2% of the Hong Kong dollar and 12–19% below the app. Two histories of Macau's money say the same:
   the escudo rate was official and little used.
2. **The official escudo rate is disputed, and no decree was found.** Liganda has 5.50 escudos from 7 December 1935 and 5 from
   19 September 1949. Macau's monetary authority has 5 until 1946 and 5.5 after it, with no change in 1949.
3. **Nepal: the best evidence for 1926–32 is 1.28.** Nepal's central bank prints 1.28 for each of those years, in the table the app
   already uses from 1933. It also says the rate was fixed at 128 to 100 in 1877 and held to 1932.
4. **1.20 is well attested only to 1877.** It is also the mint par Landon gives in 1928 (120½), when he puts the exchange at
   "around 124". So 1878–1925 is a choice between sources. The user chose 1.20 under R-024 without this evidence.
5. **Cambodia: yes, 391.125 misses the change.** It is the mean of January to August only. The BIS has no figure from September. The US
   Treasury used 1,280 in October, 1,475 in November and 1,650 in December. Weighted by days, 1974 averages about **689**, 76% more.

## Sources found

| Key    | Source                                                                                                                     | Licence or terms                                                   | Shippable or check only     | URL                                                                                                                                                   |
| ------ | -------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ | --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| TRE    | US Treasury, _Treasury Reporting Rates of Exchange_, 1974 lists and amendments (one PDF, 58 pages, no page numbers)          | US government work                                                 | Shippable                   | <https://www.govinfo.gov/content/pkg/GOVPUB-T63_100-953ef7e79a66697c1c6e99309a5d200c/pdf/GOVPUB-T63_100-953ef7e79a66697c1c6e99309a5d200c.pdf>            |
| BIS    | BIS, US dollar exchange rates (WS_XRU), monthly, Cambodia                                                                    | As the app's BIS series                                            | Shippable                   | In the app's cache                                                                                                                                    |
| LIG    | Liganda, currency units and rate arrangements: Cambodia, Macau, Nepal                                                        | Not stated                                                         | Dates cited; no bulk copy   | <https://liganda.ch/ligmohi/KH_ccyunit.html>, <https://liganda.ch/ligmohi/MO_ccyunit.html>, <https://liganda.ch/ligmohi/NP_ccyunit.html>               |
| SYB55  | UN, _Statistical Yearbook 1955_, tables 145 and 146, pp. 380, 388, 389                                                       | UN copyright                                                       | Check only                  | In the app's BOOKS (`un-syb-1955`)                                                                                                                    |
| CHAN   | Chan, S. S. (2000), _The Macau Economy_, University of Macau Press, ch. 4 (web text)                                         | Not stated                                                         | Facts cited                 | <https://www.macaudata.mo/macaubook/book219/html/03301.htm>                                                                                           |
| DING   | Ding Hao, article on Macau's exchange rate systems, Macau Memory (in Chinese)                                                | Not stated                                                         | Facts cited                 | <https://macaumemory.mo/specialtopic_f09c44b9e86b47dcb2865b81e89dd4ca>                                                                                |
| AMCM   | Monetary Authority of Macao (2003), quarterly bulletin no. 9, paper on the currency board, table 2, p. 28 (in Chinese)       | Not stated                                                         | Facts cited                 | <https://cdn.amcm.gov.mo/uploads/files/research_and_stats/research_and_publication/quarterly_report_previous/issue_no_9/cba_cn.pdf>                     |
| NRB    | Maskay, N. M. (2007), Nepal Rastra Bank working paper 3, p. 2 note 3 and p. 12                                               | Not stated; already cited by the app                               | Facts cited                 | In the app's BOOKS (`nrb-wp-3`)                                                                                                                       |
| LANDON | Landon, P. (1928), _Nepal_, vol. II, p. 306                                                                                  | Published 1928: public domain in the United States; not checked elsewhere | Shippable in the US         | <https://archive.org/details/in.ernet.dli.2015.81837>                                                                                                 |
| RHODES | Rhodes, Gabrisch and Valdettaro (1989), _The Coinage of Nepal_, p. 175                                                       | Copyright                                                          | Facts cited                 | In the app's citations                                                                                                                                |
| SYBK   | _The Statesman's Year-Book 1921_, p. 1093 (Wikisource)                                                                       | Wikisource lists it as free                                        | Check only                  | Wikisource, scan page 1145                                                                                                                            |

Chan's chapter carries no title on the page itself. The title is an inference: the chapter cites itself as Chan, Liganda
lists "S.S. Chan: The Macau Economy" for Macau, and AMCM's references give the book, its year and its publisher.

## Main tables

### Macau, 1936–49

**The implied rate (derived: patacas ÷ dollars, both image-checked).** The range allows for rounding in both printed figures.

| Year | Flow    | Million patacas (p. 380) | Million dollars (pp. 388–389) | Patacas per dollar | Range       | Hong Kong dollar | App now | Against HK$ | Against app |
| ---- | ------- | ------------------------ | ----------------------------- | ------------------ | ----------- | ---------------- | ------- | ----------- | ----------- |
| 1937 | Imports | 20.3                     | 6.2                           | 3.274              | 3.240–3.309 | 3.25792          | 4.05283 | +0.5%       | −19.2%      |
| 1937 | Exports | 15.4                     | 4.7                           | 3.277              | 3.232–3.323 | 3.25792          | 4.05283 | +0.6%       | −19.2%      |
| 1938 | Imports | 28.4                     | 8.5                           | 3.341              | 3.316–3.367 | 3.28327          | 4.10051 | +1.8%       | −18.5%      |
| 1938 | Exports | 20.7                     | 6.2                           | 3.339              | 3.304–3.374 | 3.28327          | 4.10051 | +1.7%       | −18.6%      |
| 1948 | Imports | 82.4                     | 20.8                          | 3.962              | 3.950–3.973 | 3.97022          | 4.52475 | −0.2%       | −12.4%      |
| 1948 | Exports | 16.6                     | 4.2                           | 3.952              | 3.894–4.012 | 3.97022          | 4.52475 | −0.4%       | −12.6%      |

The tables give no dollar values for other years in the period. The UN doesn't say which rate it used, so this shows what
its compilers took the pataca to be worth. It isn't a quotation.

**What the histories say.**

| Period            | Rate                                  | Nature     | Source                   | Quote                                                                                                                                                            |
| ----------------- | ------------------------------------- | ---------- | ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| After 1935        | Par with HK$                          | Market     | CHAN, web text           | "the exchange rate stability between the pataca and the Hong Kong dollar in the open market remained intact"                                                       |
| After 1935        | 5 escudos; par with HK$               | Both       | DING                     | "澳門幣仍然實行官方匯率5士姑度兌1澳門元、非官方地與港元平兌的匯率制度" (official rate 5 escudos to the pataca; unofficially at par with the Hong Kong dollar)                      |
| To about 1935     | Escudo                                | Official   | CHAN                     | "the fixed exchange rate between the escudo and the pataca was only applied to a limited number of official transactions through the BNU"                          |
| Dec 1941–Aug 1945 | Link with HK$ broken                  | —          | DING                     | "澳門幣與港元之間的緊密聯繫也無奈斷裂" (the close link between the pataca and the Hong Kong dollar was broken)                                                            |
| After the war     | Link restored                         | Market     | DING                     | "澳門幣與港元的聯繫得以恢復與加強" (the link was restored and strengthened)                                                                                            |
| After the war     | 5.5 escudos                           | Official   | CHAN                     | "a realigned official rate of one pataca exchanged for 5.5 escudos"                                                                                               |
| 1949              | Devalued with HK$                     | Market     | CHAN                     | "In 1949 and 1967 when the Hong Kong dollar followed the pound sterling to devalue, the pataca also devaluated"                                                   |
| 1906–1946         | 5 escudos                             | Official   | AMCM p. 28, image-checked | "1 澳門幣 = 5 士姑度"                                                                                                                                                |
| 1946–1977         | 5.5 escudos                           | Official   | AMCM p. 28, image-checked | "1 澳門幣 = 5.5 士姑度 (1946 年修訂)" (revised in 1946)                                                                                                                  |
| From 1935-12-07   | 5.50 escudos                          | Official   | LIG                      | "07.12.1935 Fixed Portuguese Escudo at 5.50 : 1"                                                                                                                  |
| From 1949-09-19   | 5 escudos                             | Official   | LIG                      | "19.09.1949 Fixed Portuguese Escudo at 5 : 1"                                                                                                                     |

Proposal: the app's Hong Kong rate at par for 1936–41 and 1946–49, tier C. The par is secondary evidence, and the UN check covers
three years of ten. For 1942–45 the link was broken and the app has no Hong Kong rate. Only the official rate remains, and it is
10% apart between sources, so keep the value and lower the tier to D.

**The 1949 change.** The change to 5 escudos rests on Liganda and an untagged row in Wikipedia's table. It fits the market:
5 escudos after September 1949 makes 5.75 patacas to the dollar, against 5.7143 Hong Kong dollars (0.6% apart). 5.5 would make 5.23.
So AMCM's table, with 5.5 until 1977, is probably incomplete. The decree itself wasn't found.

### Nepal, 1831–1932 (Nepalese or mohar rupees per Indian rupee)

| Period    | Rate        | Nature                          | Source                                | Quote                                                                                                                                                            |
| --------- | ----------- | ------------------------------- | ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1831–1877 | 1.20        | Bazaar rate                     | RHODES p. 175                         | "Generally, in Kathmandu, 120 mohar rupees were equal to 100 Indian rupees."                                                                                      |
| 1877–1932 | 1.28        | Official fixing                 | NRB p. 2 note 3, image-checked         | "fixed in 1877 by the then Rana Prime Minister Ranoddip Singh at 128 NC for 100 IC (Hamal, 1994, p. 173). This exchange rate had remained constant up to 1932."     |
| 1921      | 1.20        | Not stated (derived)            | SYBK p. 1093                          | "The silver mohar is valued at 6 annas and 8 pies of British Indian currency."                                                                                    |
| 1926–1932 | 1.28 a year | Annual average, money changers  | NRB p. 12, image-checked               | "Data are obtained from Pant (1964) for 1926 - 1959." The table has 1.28 in each year                                                                             |
| 1928      | 1.205       | Mint par                        | LANDON p. 306, image-checked           | "the mint par of exchange with the British Indian rupee should be 120½ mohar rupees to 100 Indian rupees."                                                        |
| 1928      | 1.24        | Market                          | LANDON p. 306, image-checked           | "The exchange, however, fluctuates around 124 mohar rupees."                                                                                                      |

The Statesman's Year-Book figure is derived: two mohars are 13 annas 4 pies, 0.8333 of a rupee, so 1.20. It equals the mint par, so
it may be the coin's silver value and not an exchange rate.

Proposal: 1.28 for 1926–31 (2.56 mohars, C), and 1.28 for the rupee in 1932, which the app lacks (C). For 1878–1925 I recommend 1.28
too, but the user must decide. The tier stays C: the sources differ by up to 6.7%, and seven equal "averages" look like a
fixed rate carried through, which is my inference.

### Cambodia, 1974 (riels per US dollar)

| From       | To         | Days | Rate  | Nature                 | Source                                                                      | Record                                                                                     |
| ---------- | ---------- | ---- | ----- | ---------------------- | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| 1974-01-01 | 1974-05-31 | 151  | 375   | Official               | BIS monthly                                                                  | 375 in each month                                                                          |
| 1974-06-01 | 1974-09-17 | 109  | 418   | Official               | BIS monthly to August; held to the day before the change                     | 418 in June, July and August; September on is missing ("NaN")                              |
| 1974-09-18 | 1974-09-30 | 13   | 1,100 | Market                 | LIG                                                                          | "18.09.1974 Fixed US Dollar at 1 : 1'100.00 - Exchange Market Rate"                         |
| 1974-10-01 | 1974-10-31 | 31   | 1,280 | Treasury reporting rate | TRE PDF 25, amendment 3 of 21 October, image-checked                         | "September 30, 1974 closing balances and for October, November and December 1974 transactions" |
| 1974-11-01 | 1974-11-30 | 30   | 1,475 | Treasury reporting rate | TRE PDF 19, amendment 6 of 27 November, image-checked                        | "for November and December transactions"                                                   |
| 1974-12-01 | 1974-12-31 | 31   | 1,650 | Treasury reporting rate | TRE PDF 17, amendment 7 of 13 December, image-checked                        | "for December transactions"                                                                |

**Derived:** (151 × 375 + 109 × 418 + 13 × 1,100 + 31 × 1,280 + 30 × 1,475 + 31 × 1,650) ÷ 365 = **689.2**.

The Treasury gives rates for whole months of transactions, not the day the market moved. Tier C: the steps are documented, but
the year mixes an official rate with a market rate, and the days within each month are assumed.

| Other reading                                        | Average |
| ---------------------------------------------------- | ------- |
| 275 on 1 and 2 January (Liganda)                     | 688.7   |
| 418.3 from 1 May (Treasury, amendment of 28 May)     | 693.0   |
| 1,280 from 18 September                              | 695.6   |
| 418 held to 30 September                             | 664.9   |
| 1,100 held to the end of the year (no Treasury data) | 596.4   |

## Comparison with the app

| Period              | App now (value, tier) | Proposed                | Difference                   | Note                                |
| ------------------- | --------------------- | ----------------------- | ---------------------------- | ----------------------------------- |
| MOP 1936–41         | 4.031–5.011, C        | 3.154–4.356, C          | −21.8% to −11.2%             | HK$ at par                          |
| MOP 1942–45         | 4.531–4.555, C        | Same, D                 | 0                            | Official rate only                  |
| MOP 1946–48         | 4.489–4.525, C        | 3.967–3.972, C          | −12.3% to −11.6%             | HK$ at par                          |
| MOP 1949            | 4.686, C              | 4.352, C                | −7.1%                        | HK$ at par                          |
| X-NPM 1926–31       | 6.579–7.096, C        | 7.018–7.569, C          | +6.7%                        | 2.56 mohars, not 2.4                |
| X-NPM 1878–1925     | 2.4 to the rupee, C   | 2.56 to the rupee, C    | +6.7%                        | The user's decision                 |
| NPR 1932            | None                  | 4.856, C                | New                          | 1.28 × 3.79363                      |
| X-KHL 1974          | 391.125, A            | 689.2, C                | +76.2%                       | Whole year, not eight months        |

Year by year: [data/rates.csv](data/rates.csv).

## Quantitative impact

- **Values changed:** 10 for Macau, 1 for Cambodia and 6 for Nepal (53 if 1878–1925 changes too). Four more Macau years change tier only.
- **New observations:** 1 (the Nepalese rupee in 1932).
- **Representative conversions:** 1,000 patacas of 1937 become $306.94, not $246.74. 1,000 patacas of 1948 become $251.88, not $221.01.
  100,000 riels of 1974 become $145, not $256. 100 mohars of 1928 become $14.25, not $15.20.
- **The join at 1935–36 improves.** The app takes par with Hong Kong to 1935, then the escudo. That puts the pataca of 1936 22% below par
  in one step (4.03 against 3.15 to the dollar). The fall from 2.07 in 1935 to 3.15 stays: Hong Kong left silver then.
- **What improves:** accuracy for Macau and Cambodia; consistency across 1931–33 for Nepal; one year of coverage.
- **Risk:** Macau's rate drops out of 1942–45 unless the escudo entry is kept for those years. The step from 1941 to 1942 (+12%) and from
  1945 to 1946 (−12%) is the change from market to official rate and back, so the note must say so.

## Cross-checks done

- **Macau:** the UN's imports and exports agree with each other within 0.3% in each of the three years, and with Hong Kong within 1.8%.
  From 1950 the app's escudo rate (5.75) and the Hong Kong dollar (5.7143) agree within 0.6%.
- **Nepal:** 1.28 in 1932 joins 1.29 in 1933, the next row of the same table. At 2.4 mohars the app steps 6.7% at the join.
- **Cambodia:** (5 × 375 + 3 × 418) ÷ 8 = 391.125, the app's value exactly. The Treasury's lists have 375.5 on 31 March and 418.3 on
  30 June, the BIS's two levels. The IMF's 1,675 for 30 June 1975 follows on from 1,650 in December 1974.

## Problems found in sources

- **BIS and IMF, Cambodia 1974:** the annual average covers eight months and isn't flagged. The BIS's year-end figure for 1974, 418, is also out of date.
- **Treasury, 30 September 1974 (PDF 36):** the list prints 418.3. It is struck through by hand, with 1280.0 and 1475 written in. The amendments confirm both.
- **The step to 418:** the BIS has 375 for May. The Treasury's amendment of 28 May uses 418.3 for May transactions.
- **Wikipedia, "Macanese pataca":** the 5.5 escudos of 1935, the app's present source, is tagged "citation needed".
  It adds that the pataca stood "at a discount of 3 pence" to the Hong Kong dollar. That holds for the official rate; the UN's figures don't fit it.
- **UN, Macau 1951–52:** imports of 344.3 and 294.9 million patacas against $72.0 and $40.0 million imply 4.78 and 7.37, neither near 5.75.
  The method or the unit changed, so these years were not used.
- **AMCM and Ding against Liganda and Wikipedia:** 5 or 5.5 escudos from 1935 to 1946.

## Unverified leads

- **Reuters film record 574582** (screenocean.com): a search extract says the riel went from 420 to 1,200 from 19 September 1974. The page
  opened was a generic one, so this is unread.
- **Cambodia Development Resource Institute, working paper 3:** a search extract has 804 riels per dollar in 1974. Unread.
- **League of Nations, _International Trade Statistics_ 1937 and 1938** (dspace.gipe.ac.in, 10973/53839 and 10973/53882): behind a bot check, not
  bypassed. They may print the pataca's conversion rate. A manual download would settle it.
- **_Anuário Estatístico de Macau_ 1949** and **_Estatística Geral da Colónia de Macau_ 1938 and 1939:** named in Portugal's yearbooks, not found online.
- **Hamal (1994), p. 173,** and **Pant (1964):** the sources behind Nepal's 1.28, known only through the central bank's paper.
- **_Imperial Gazetteer of India_, vol. 19:** downloaded; the text search timed out, so it is unread.

## Gaps

- The text of the decrees of 1935, 1946 and 1949 on the pataca. Macau's official gazette would settle the official rate.
- A quotation of the pataca in Hong Kong dollars from the period.
- The rate in Macau in 1942–45, when the Hong Kong dollar was driven out by the military yen.
- Dated readings for Nepal between 1877 and 1926.
- The riel's daily market rates from September to December 1974.

## Searched without result

- **Portugal's colonial yearbooks** 1943–1949 and overseas yearbooks 1950–1953 (Instituto Nacional de Estatística, scans): Macau's money is in
  escudos throughout. Pages were checked by contact sheet, not all read, and no pataca rate was found.
- **UN Comtrade's conversion factors** (`T38.A.CF.`): Macau's rows start in 1955, at 28.75, which is the Portuguese escudo. Nothing for 1936–49.
- **UN, historical trade data 1900–1960:** Macau is only named in a list.
- **Macau Memory and macaudata.mo:** no decree text. Other chapters of Chan's book returned "404".
- **memoria-africa.ua.pt:** the connection was reset.
- **Web searches** for the pataca in the _Statesman's Year-Book_, the _Far Eastern Economic Review_ and the UN's trade yearbooks of 1950–52: no figures.
- **GAO B-189121** (Cambodia): the file fetched had nothing on the riel.
