# R-006: Lineage citations to strengthen (research report, 2026-12-17)

For ChronoFX, task R-006 from `BACKLOG.md`. Builds on: [R-005](../R-005-lineage-date-precision/REPORT.md), which
settled 12 dates and is not repeated. Researched by: Claude Code (Opus 5.5), as a research agent.

Baseline: commit `1dc25318`, history `history-793a2fcedad2`. Conventions: tiers as the app's (A Official, B Secondary,
C Uncertain, D Rough, E Order of magnitude). Ratios are old units per new unit. **Derived** marks arithmetic of mine.
Downloads: `.cache/research/R-006/`, one folder per country, not committed.

## Headline findings

1. **The Czech and Slovak par is law, not an inference from stamped notes.** Each state's act converts debts one to
   one, and each government's regulation fixes 8 February 1993. Both links can be A (now B and C).
2. **Madagascar is better supported but stays B.** A Treasury circular gives 1 January 2005, and the association of
   African central banks states 5 francs to the ariary. The law itself refused an automated download.
3. **ISO amendments 106 and 107 stand.** Both print an exact effective date and ratio. Only the year of the notice is
   missing; the sequence leaves 1999 and 2000 as the only fit.
4. **21 links can go to A on a law, decree or official decision**; for some, a central bank,
   the IMF or a later official text supplies the day. **29 more can go to A on central banks' own later accounts and IMF reports of the time**, which the user decided on 2026-12-17 count as A. 15 get a better source at the same tier.
5. **One date is a year out.** The Guinea-Bissau peso began on 28 February 1976, not 1975. Ten months of 1975 fail to
   convert today because of it.
6. **No ratio in the app was found wrong.** Every ratio that a source states agrees.
7. **The list is not finished.** Of 529 links below A, 283 convert and date from 1900 or later. This work covers 65 of
   them; 218 are untouched, and so are 50 older links and 196 informational ones.

## How the list was ranked

[`data/weak-links.csv`](data/weak-links.csv) lists all 529 links below tier A, without the Bulgarian link of 1952,
which another session has. Rank 1 is the links named in the task. Then, for links that convert and date from 1900 on:
rank 2, a factor of 100 or more; rank 3, a smaller factor; rank 4, par. Rank 5 is older links, rank 6 links shown for
information only. A wrong factor multiplies every conversion that crosses the link, so the factor sets the rank.

| Rank | What | Covered | Untouched |
| --- | --- | --- | --- |
| 1 | Named in the task | 3 | 0 |
| 2 | Factor of 100 or more | 45 | 53 |
| 3 | Smaller factor | 13 | 54 |
| 4 | Par | 4 | 111 |
| 5 | Before 1900 | 0 | 50 |
| 6 | Informational | 0 | 196 |

## Sources found

The sources are the instruments and publications named in the tables below; each URL is in
[`data/primary-lineage.csv`](data/primary-lineage.csv). Only short quotations of official or published texts are used,
and no dataset is copied. The licences of the sites were not examined one by one.

## Main tables

[`data/primary-lineage.csv`](data/primary-lineage.csv) has one row for each link or amendment: the app's value, every
quote with its translation, locator and URL, the date and ratio supported, and the proposed tier.

### The named targets

**`CSK→CZK`** (app: 1993-02-08, 1, B; proposed A)

- Act No. 60/1993 Coll. (Czech Republic), § 1(4): “Nominální hodnota závazků a pohledávek vyjádřená v korunách československých se ke dni oddělení měny přepočte na koruny české v poměru jedna ku jedné.” (“The nominal value of debts and claims expressed in Czechoslovak korunas shall be converted to Czech korunas at the date of the separation of the currency in the ratio one to one.”) <https://www.zakonyprolidi.cz/cs/1993-60>
- Government Regulation No. 61/1993 Coll. (Czech Republic), § 1: “Měna České republiky se dnem 8. února 1993 odděluje od československé měny.” (“The currency of the Czech Republic is separated from the Czechoslovak currency on 8 February 1993.”) <https://www.zakonyprolidi.cz/cs/1993-61>

**`CSK→SKK`** (app: 1993-02-08, 1, C; proposed A)

- Act No. 26/1993 Z. z. (Slovakia), § 3: “Nominálna hodnota záväzkov a pohľadávok vyjadrená v česko-slovenských korunách sa ku dňu prechodu česko-slovenskej meny na slovenskú menu prepočíta na slovenské koruny v pomere jedna k jednej.” (“The nominal value of debts and claims expressed in Czecho-Slovak korunas shall be converted to Slovak korunas in the ratio one to one at the date of the change from the Czecho-Slovak to the Slovak currency.”) <https://static.slov-lex.sk/pdf/SK/ZZ/1993/26/ZZ_1993_26_19930202.pdf>
- Government Regulation No. 27/1993 Z. z. (Slovakia), § 1: “Dňom prechodu na slovenskú menu je 8. február 1993.” (“The day of the change to the Slovak currency is 8 February 1993.”) <https://static.slov-lex.sk/pdf/SK/ZZ/1993/27/ZZ_1993_27_19930202.pdf>

**`MGF→MGA`** (app: 2005-01-01, 5, B; proposed B, new citation)

- Madagascar, Treasury, Circular 2005-001, § 1.14, p. 20: “Aux termes du Décret n° 2003-781 du 08 juillet 2003, le passage à l’Ariary scriptural est fixé au 01 janvier 2005.” (“Under Decree No. 2003-781 of 8 July 2003, the change to the ariary in accounts is fixed for 1 January 2005.”) <https://www.dgfag.mg/wp-content/uploads/2019/06/CIRCULAIRE-2005-001.pdf>
- Association of African Central Banks, page on Banky Foiben’i Madagasikara: “Depuis le 31 juillet 2003, l’unité monétaire malgache est devenue l’ARIARY (Ariary = 5 Francs malgaches)” (“Since 31 July 2003 the Malagasy monetary unit has been the ariary (ariary = 5 Malagasy francs)”) <https://aacb.org/fr/book/export/html/327>

The circular also equates “250 millions FMG ou Ariary 50 millions” (p. 20), which is 5 to 1 (**derived**: 250 ÷ 50). Law
2003-004, which amends the central bank's statutes, is said by a search summary to value the franc at one fifth of the
ariary. It was not read.

**Amendment 106, `BYB→BYR`** (app: 2000-01-01, 1000, A; unchanged)

- ISO 4217 amendment 106 (BSI fax notice), p. 1: “The conversion rate is 1000 BYB to 1 BYR.” <https://www.six-group.com/en/products-services/financial-information/data-standards.html>
- ISO 4217 amendment 106, p. 1: “This comes into effect 1 January 2000” <https://www.six-group.com/en/products-services/financial-information/data-standards.html>

**Amendment 107, `AOR→AOA`** (app: 1999-12-13, 1,000,000, A; unchanged)

- ISO 4217 amendment 107 (BSI fax notice), p. 1: “The conversion rate is 1 000 000 AOR to 1 AOA.” <https://www.six-group.com/en/products-services/financial-information/data-standards.html>
- ISO 4217 amendment 107, p. 1: “The effective date is 13th December 1999.” <https://www.six-group.com/en/products-services/financial-information/data-standards.html>

Both notices were read as page images. No. 106 is dated “10th December” and No. 107 “17th February”, without years. The
dated neighbours are No. 104 (1 July 1999) and No. 108 (7 March 2000). So the notices are of 10 December 1999 and 17
February 2000 (**derived** from the sequence). This affects the citation's date, not the effective dates.

### Links that a law or official decision lifts to A (21)

| Link | Date | Old per new | Source | Note |
| --- | --- | --- | --- | --- |
| `CSK→CZK` | 1993-02-08 | 1 | Act No. 60/1993 Coll. (Czech Republic), § 1(4); Government Regulation No. 61/1993 Coll. (Czech Republic), § 1 | The act converts debts at par on the day of separation; the government regulation fixes the day. A conversion law, not an inference from stamped notes. |
| `CSK→SKK` | 1993-02-08 | 1 | Act No. 26/1993 Z. z. (Slovakia), § 3; Government Regulation No. 27/1993 Z. z. (Slovakia), § 1 | Replaces a link not checked against a Slovak source. The par is a rule of the act; the regulation fixes the day. Drop the sentence "not checked against a Slovak source" from the note. |
| `ARA→ARS` | 1992-01-01 | 10000 | Argentina, Decreto 2128/91, art. 2; Argentina, Decreto 2128/91, title |  |
| `ARL→ARP` | 1983-06-01 | 10000 | Argentina, Decree-Law 22.707, art. 1; Banco Central de la República Argentina, "Emisiones anteriores" | The decree-law fixes the ratio and leaves the day to a later decree ("no later than 30 June 1983"); the central bank gives the day. |
| `CLE→CLP` | 1975-09-29 | 1000 | Chile, Decreto Ley 1.123, art. 1 |  |
| `UYP→UYU` | 1993-03-01 | 1000 | Uruguay, Decreto 636/992, art. 1 |  |
| `BOL→BOP` | 1963-01-01 | 1000 | Bolivia, Decreto Supremo 6161 of 13 July 1962, art. 1; Bolivia, Decreto Supremo 6161, art. 12 | Read in a republication, not the Gaceta Oficial. |
| `BOP→BOB` | 1987-01-01 | 1000000 | Bolivia, Ley 901, art. 1 | Read in a republication, not the Gaceta Oficial. IMF, AREAER 1988, p. 16, gives the same date and ratio. |
| `MXP→MXN` | 1993-01-01 | 1000 | Banco de México, history of coins and notes (PDF), p. 10; Mexico, decree published in the DOF of 22 June 1992, first transitional article | The decree fixes the day; the Bank of Mexico states day and ratio. |
| `PEI→PEN` | 1991-07-01 | 1000000 | Peru, Ley 25295, art. 3 (page image); IMF, Annual Report on Exchange Arrangements and Exchange Restrictions 1992, p. 381 | The law fixes the ratio and leaves the day to the central bank; the IMF gives the day. Law image-checked. |
| `ECS→USD` | 2000-03-13 | 25000 | Ecuador, Ley 2000-4, art. 1, p. 2; Ecuador, Ley 2000-4, final provision, p. 55 | The ratio is the law’s. The law takes effect on publication; the publication date, 13 March 2000, was seen only in other works, not in the file read. |
| `SVC→USD` | 2001-01-01 | 8.75 | El Salvador, Decreto 201 (Ley de Integración Monetaria), art. 1, p. 2; El Salvador, Decreto 201, art. 25, p. 8 |  |
| `VEF→X-VEL` | 2018-08-20 | 100000 | Venezuela, Decreto 3.548, art. 1 | Read in a republication of the Gaceta Oficial; the central bank’s site did not answer. |
| `X-VEL→VES` | 2021-10-01 | 1000000 | Venezuela, Decreto 4.553, art. 1 | Read in a republication of the Gaceta Oficial. |
| `TRL→TRY` | 2005-01-01 | 1000000 | Turkey, Law No. 5083, art. 2, p. 1 | Art. 6(b) brings the act into force on 1 January 2005. |
| `PLZ→PLN` | 1995-01-01 | 10000 | Poland, Act of 7 July 1994, Dz.U. 1994 no. 84 item 386, art. 2(2), p. 1; the same act, art. 1(1), p. 1 |  |
| `X-PLM→X-PLL` | 1924-04-29 | 1800000 | Poland, decree of the President of 14 April 1924, Dz.U. 1924 no. 34 item 351, § 2, p. 510; Poland, resolution of the Sejm of 26 April 2024, M.P. 2024 item 347, p. 1 | Image-checked. The decree fixes the ratio; a resolution of the Sejm gives the day it came into force. The mark stayed legal tender until 30 June 1924 (§ 5). |
| `HRD→HRK` | 1994-05-30 | 1000 | National Bank of Croatia, decision of 10 May 1994, NN 37/1994 item 685, I; IMF, Annual Report on Exchange Arrangements and Exchange Restrictions 1995, p. 135 | The decision covers the exchange of notes. IMF, AREAER 1995, p. 135, gives the same day and ratio for the currency. |
| `UAK→UAH` | 1996-09-02 | 100000 | Ukraine, Decree of the President 762/96, item 3; the same decree, item 2 |  |
| `X-AUP→AUD` | 1966-02-14 | 0.5 | Australia, Currency Act 1965, s. 8(4); the same act, s. 2(2) | One pound is two dollars, so 0.5 pound per dollar (derived: 1 ÷ 2). |
| `ILR→ILS` | 1985-09-04 | 1000 | Bank of Israel, "First Series of the New Sheqel" | The law (Hebrew text) fixes the ratio at one thousand; the central bank gives day and ratio. Cite the bank’s page and name the law. |

### Links that a central bank's account or an IMF report supports (29)

Proposed A, by the user's decision of 2026-12-17 (decision 1 in the handoff).

| Link | Date | Old per new | Source | Note |
| --- | --- | --- | --- | --- |
| `BRR→BRL` | 1994-07-01 | 2750 | Banco Central do Brasil, "Brazilian Monetary System Reforms" (Provisional Measure 542); Brazil, Lei 9.069/95, art. 1 § 3 | Law 9.069/95, art. 1 § 3, makes the parity that of the URV on 30 June 1994, without printing the number. |
| `ARM→ARL` | 1970-01-01 | 100 | Banco Central de la República Argentina, "Emisiones anteriores" | The page names Law 18.188. |
| `ARP→ARA` | 1985-06-15 | 1000 | Banco Central de la República Argentina, "Emisiones anteriores" | The page calls the predecessor "PESO Ley", a slip: the symbol $a is the peso argentino. BCRA Communication A 674 confirms 15 June 1985 and Decreto 1096/85. |
| `X-BRS→BRZ` | 1942-11-01 | 1000 | Banco Central do Brasil, "Brazilian Monetary System Reforms" | Decree-Law 4,791 of 5 October 1942. Dates on the page are month.day.year. |
| `BRZ→BRB` | 1967-02-13 | 1000 | Banco Central do Brasil, "Brazilian Monetary System Reforms" | The app has only the year. Decree 60,190 and Resolution 47 of 8 February 1967. |
| `BRC→BRN` | 1989-01-15 | 1000 | Banco Central do Brasil, "Brazilian Monetary System Reforms" | The measure is dated 15 January and was published on 16 January. The app has 15 January; R-005 noticed the same. Keep the app’s date and say this in the note: moving it would make January 1989 use the year’s average rate (REPORT.md, Quantitative impact). |
| `BRN→BRE` | 1990-03-16 | 1 | Banco Central do Brasil, "Brazilian Monetary System Reforms" | Provisional Measure 168, in the Diário Oficial of 16 March 1990. |
| `BRE→BRR` | 1993-08-01 | 1000 | Banco Central do Brasil, "Brazilian Monetary System Reforms" | Provisional Measure 336. IMF, AREAER 1994, p. 74, agrees. |
| `LVR→LVL` | 1993-03-05 | 200 | Bank of Latvia, "Transition from Latvian ruble to lats" | The first lats notes; the rouble was withdrawn gradually. |
| `KRO→KRH` | 1953-02-15 | 100 | Bank of Korea, currency history |  |
| `KRH→KRW` | 1962-06-10 | 10 | Bank of Korea, currency history |  |
| `X-IDP→IDR` | 1965-12-13 | 1000 | Bank Indonesia, museum page | 13 December 1965 is the date of Presidential Determination 27/1965. |
| `X-ZAP→ZAR` | 1961-02-14 | 0.5 | South African Reserve Bank, "History of banknotes and coin"; South African Reserve Bank, "History" | One pound became two rand, so 0.5 (derived: 1 ÷ 2). |
| `X-CLS→CLE` | 1960-01-01 | 1000 | IMF, Annual Report 1960, p. 127 |  |
| `X-FRR→FRF` | 1960-01-01 | 100 | IMF, Annual Report 1960, p. 127 | The report names four overseas places where the change came later. |
| `ISJ→ISK` | 1981-01-01 | 100 | IMF, Annual Report on Exchange Arrangements and Exchange Restrictions 1982, p. 221 (page image) |  |
| `PES→PEI` | 1985-02-01 | 1000 | IMF, Annual Report on Exchange Arrangements and Exchange Restrictions 1986, p. 415 |  |
| `GWP→XOF` | 1997-05-02 | 65 | IMF, Annual Report on Exchange Arrangements and Exchange Restrictions 1998, p. 388 | The BCEAO history, vol. II, PDF p. 557, and the Bundesbank metadata, p. 107, agree. |
| `GNS→GNF` | 1986-01-06 | 1 | IMF, Annual Report on Exchange Arrangements and Exchange Restrictions 1987, p. 243 |  |
| `VNN→VND` | 1985-09-14 | 10 | IMF, Annual Report on Exchange Arrangements and Exchange Restrictions 1986, p. 15 | A footnote on p. 13 of the same report says the new dong was worth "10 percent of the old dong". That is the ratio upside down; p. 15 states it correctly. |
| `YUD→YUN` | 1990-01-01 | 10000 | IMF, Annual Report on Exchange Arrangements and Exchange Restrictions 1990, p. 548 |  |
| `X-YUF→YUD` | 1966-01-01 | 100 | IMF, Annual Report 1966, p. 123 |  |
| `LTT→LTL` | 1993-06-25 | 100 | IMF, Annual Report on Exchange Arrangements and Exchange Restrictions 1994, p. 297 |  |
| `MDC→MDL` | 1993-11-29 | 1000 | IMF, Annual Report on Exchange Arrangements and Exchange Restrictions 1994, p. 333 |  |
| `ZRN→CDF` | 1998-06-30 | 100000 | IMF, Annual Report on Exchange Arrangements and Exchange Restrictions 1999, p. 229 |  |
| `X-NGP→NGN` | 1973-01-01 | 0.5 | IMF, Annual Report 1973, p. 75 | One pound equals two naira, so 0.5 (derived: 1 ÷ 2). |
| `X-GMP→GMD` | 1971-07-01 | 0.2 | IMF, Annual Report 1972, p. 57 | Derived: 0.416667 pound per dollar ÷ 2.08333 dalasis per dollar = 0.2. |
| `X-MWP→MWK` | 1971-02-15 | 0.5 | IMF, Annual Report 1971, p. 156 | The app has only the year. Derived ratio: the app’s 0.416666 pound per dollar (1970) ÷ the report’s 0.833333 kwacha per dollar = 0.5; the report says there was no appreciation or depreciation. |
| `GWE→GWP` | 1976-02-28 | 1 | BCEAO, History of the West African Monetary Union, vol. II, PDF p. 554 | The app has 28 February 1975, a year early. The Bundesbank metadata, p. 107, gives 28 February 1976 too, and the app’s own rates for the peso begin in 1976. |

### Links with a better citation at the same tier (15)

| Link | Date | Old per new | Source | Note |
| --- | --- | --- | --- | --- |
| `MGF→MGA` | 2005-01-01 | 5 | Madagascar, Treasury, Circular 2005-001, § 1.14, p. 20; Association of African Central Banks, page on Banky Foiben’i Madagasikara | A Treasury circular gives the date on the authority of Decree 2003-781; the association of African central banks states the ratio. The law itself (No. 2003-004) was refused to automated download (HTTP 403). The ariary was already the unit from 31 July 2003; 1 January 2005 is the change of accounts. |
| `VEB→VEF` | 2008-01-01 | 1000 | Venezuela, Decreto 5.229, art. 1, as quoted in a journal article (Redalyc 36413107), PDF p. 3 | The decree is quoted in a journal article, not read itself. Stronger than the present citation, same tier. |
| `X-LYP→LYD` | 1971-09-01 | 1 | IMF, Annual Report 1972, p. 57 | The app has only the year. The report gives the day and says no revaluation; it does not state the ratio, so the tier stays. |
| `UGS→UGX` | 1987-05-15 | 100 | IMF, Annual Report on Exchange Arrangements and Exchange Restrictions 1988, p. 493; World Bank, report on a proposed credit to Uganda, 1987, PDF p. 10 | The app has 18 May 1987. The IMF and the World Bank date the reform to the package of 15 May 1987; the day exchange began was not found. Ratio confirmed by both. |
| `X-NZP→NZD` | 1967-07-10 | 0.5 | IMF, Annual Report 1968, p. 95 | The report gives the day. The ratio (0.5) is not stated; the act was not reachable. |
| `ILP→ILR` | 1980-02-24 | 10 | IMF, Annual Report on Exchange Arrangements and Exchange Restrictions 1981, p. 11 | Ratio and month only; the day, 24 February, rests on the present citation. |
| `X-GRC→GRD` | 1954-05-01 | 1000 | IMF, Annual Report 1955, p. 105 | Ratio and month only. |
| `X-UYN→UYP` | 1975-07-01 | 1000 | Uruguay, Decreto 530/975, preamble | A decree recites the day set by Law 14.316; the ratio was not read. The law’s page asks for a login. |
| `X-CNR→CNY` | 1955-03-01 | 10000 | People’s Bank of China, Guiyang branch, "人民币发行的版本", p. 2 | The app has only the year. The People’s Bank gives the first day of the new notes; the ratio of 10,000 was not found in an official text. The old notes ceased on 10 May 1955. |
| `X-CSR→CSK` | 1953-06-01 | 5 | Czechoslovakia, Act No. 41/1953 Coll., § 4 | Stronger citation, same tier: the act converts wages and prices at 5 to 1 and leaves cash and deposits to other rates, so the link stays a convention. The app’s figures for cash are not in this act. |
| `X-SUB→X-SUL` | 1947-12-16 | 10 | USSR, decree of 14 December 1947, in translation, Seventeen Moments in Soviet History | Stronger citation, same tier: deposits were converted at other rates. Read in an English translation. |
| `X-DEP→X-DER` | 1924 | 1e+12 | Deutsche Bundesbank, Das Papiergeld im Deutschen Reich, PDF p. 47 | Supports the first step (mark to Rentenmark, 15 November 1923). The Reichsmark’s own law of 30 August 1924 was not read. |
| `X-HUP→HUF` | 1946-08-01 | 4e+29 | Hungary, Decree 9.000/1946 M.E., § 7(1) | The decree fixes the day and leaves the ratio to another decree, which was not found. |
| `X-ATK→X-ATC` | 1925-03-01 | 10000 | Austria, Federal Chancellery, "Jahr 1925" | The day only. The law (BGBl. 461/1924) and its ratio were not read. |
| `RUR→KGS` | 1993-05-10 | 200 | Press article hosted by the National Bank of the Kyrgyz Republic, p. 1 | A press article kept on the National Bank’s site; no law read. |

## Comparison with the app

All stated ratios agree. The dates that differ, or that the app gives only as a year:

| Link | App now | Source | Proposed |
| --- | --- | --- | --- |
| `GWE→GWP` | 1975-02-28 | 1976-02-28 (BCEAO; Bundesbank agrees) | 1976-02-28 |
| `UGS→UGX` | 1987-05-18 | 1987-05-15 (IMF; World Bank agrees on the announcement) | 1987-05-15 |
| `BRC→BRN` | 1989-01-15 | 1989-01-16 (Banco Central do Brasil) | Keep; say so in the note |
| `BRZ→BRB` | 1967 | 1967-02-13 | 1967-02-13 |
| `X-MWP→MWK` | 1971 | 1971-02-15 | 1971-02-15 |
| `X-LYP→LYD` | 1971 | 1971-09-01 | 1971-09-01 |
| `X-CNR→CNY` | 1955 | 1955-03-01 | 1955-03-01 |

## Quantitative impact

Measured by running the app's own `convert` on the built data, before and after the six proposed date changes: 936
conversions of 1,000 units of each side of the six links, by year and by month, in the year before, of and after the
change, to dollars of the same date and of 2020. 25 results change.

| Change | Conversion of 1,000 units | Before | After |
| --- | --- | --- | --- |
| `GWE→GWP` | Escudo or peso to dollars, each month from March to December 1975 (20 results) | Fails: no rate | \$39.1494 (A for the escudo, B for the peso) |
| `GWE→GWP` | Peso to dollars, January and February 1976 (2) | \$33.0807, A | \$33.0807, B |
| `BRZ→BRB` | `BRB` to dollars, January 1967 (1) | \$375.516, A | \$375.516, B |
| `X-CNR→CNY` | `CNY` to dollars of 2020, January and February 1955 (2) | \$1,165.71, A | \$1,165.71, B |

- The absolute and percentage difference is nil for every amount that converts today. The gain is 20 results, for the
  ten months of 1975.
- The results that fall from A to B do so because the currency was not yet in use, so the amount now passes through the
  link. They stay B with the proposed link tiers.
- Changing only the tiers alters no amount. Of 61 links that convert from the year before the change to dollars of 2020,
  14 results rise from B to A with every proposed tier, 10 of them on the laws alone. The rest are held down by
  their rates or prices.
- **Regression risk: do not move `BRC→BRN` to 16 January.** The app counts a change after the 15th from the next month.
  The cruzado's monthly rates end in December 1988, so January 1989 would fall back on the average of 1989: 1,000
  `BRC` would go from \$1.10186 (C) to \$0.353357 (D), -67.9% (**derived**: 0.353357 ÷ 1.10186 − 1).
- No rates or prices are added. Categories: documentation and reliability, and coverage for Guinea-Bissau.

## Cross-checks done

- Every quote in the CSV was matched by script against the downloaded text on the page given. Three were read from the page
  image instead: Peru's Law 25295, the Polish decree of 1924, and a footnote in the IMF report of 1982.
- The passages from IMF reports were also looked at as page images. The BCEAO and World Bank passages were read in the text layer only.
- Peru: the law's table (I/. 1'000,000 = S/. 1.00) agrees with its art. 3.
- Derived ratios: naira and Australian dollar and rand, 1 ÷ 2 = 0.5; dalasi, 0.416667 ÷ 2.08333 = 0.2; kwacha,
  0.416666 ÷ 0.833333 = 0.5.

## Problems found in sources

- IMF, AREAER 1986: a footnote on p. 13 gives the new dong “a value equal to 10 percent of the old dong”; p. 15 says ten
  old dong, which is right.
- The Banco Central de la República Argentina calls the austral's predecessor “PESO Ley”. Its own symbol, \$a, is the
  peso argentino.
- The BCEAO history, vol. II, p. 557, dates the fixing of 65 pesos to “end December 1997”, after the exchange. The IMF
  gives 31 December 1996.
- Banco Central do Brasil's English page writes dates month first, but the real's heading reads 01.07.1994, day first.

## Unverified leads

- Madagascar, Law 2003-004 (National Assembly's site, HTTP 403): the ratio and the unit in law.
- Uruguay, Decree-Law 14.316 (IMPO asks for a login): the ratio of 1975.
- Bolivia, Ley 901, official PDF on the central bank's site; Venezuela, Decree 5.229 (the central bank's site did not answer).
- Austria, BGBl. 461/1924; Germany, the bank and coin laws of 30 August 1924.
- Taiwan, the central bank's page on the reform of 1949 (timed out). A search summary quotes 40,000 old to 1 new.
- IMF Annual Reports of 1966–1970 for `X-GHN`, `X-BSP`, `X-ZMP`, `X-JMP`, `X-FJP` and `X-TON`: par values were seen,
  but the ratios were not worked out.

## Gaps

- No official ratio was read for the pengő (1946), the second renminbi (1955), the New Zealand dollar (1967), the Uruguayan new peso
  (1975) or the schilling (1925). Each needs the instrument named in the tables or leads.
- Uganda: the day on which notes began to be exchanged. The Currency Reform Statute or the Bank of Uganda's report for
  1987 would settle 15 or 18 May.
- Ecuador: the issue date of the Registro Oficial (13 March 2000) was not printed in the copy read.
- 218 links that convert, from 1900 on, are untouched. The highest are the Zimbabwean changes, the Greek drachma of
  1944, the Yugoslav dinars of 1992–94, Nicaragua's córdoba oro of 1991 and the Chinese currencies of 1948–49.

## Searched without result

- Refused automated access, not worked around: planalto.gov.br, zakonypreludi.sk, legifrance.gouv.fr, althingi.is,
  bcrp.gob.pe, imf.org, assemblee-nationale.mg, prlib.ru, legislation.govt.nz (empty reply), IMPO for Law 14.316.
- No answer or an error: dof.gob.mx, bcv.org.ve, legislatie.just.ro, bnr.ro, cbc.gov.tw, njt.jog.gov.hu, lb.lt, bnm.md,
  journaldemonaco.gouv.mc, archive.bou.or.ug. riigiteataja.ee needs a browser.
- Not found by search: the State Council's order on the renminbi of 1955, the Hungarian decree on the pengő's ratio, the
  text of Madagascar's Decree 2003-781, the USSR's resolution on the rouble of 1961, the Yugoslav laws of 1965 and 1989, and Romania's
  Law 348/2004 as published.
- Chile's Law 13.305 was found, but its monetary articles are repealed and not shown.
