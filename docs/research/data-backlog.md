# Data backlog (updated 2026-12-05)

Open data work after the data audit and the review fixes. Each item says what the app does now, what's
missing, and what would close it. Hand-curated data lives in `scripts/data/curation.ts` and
`scripts/data/overrides.ts`; every entry there must carry a citation with a verbatim quote, checked by
`pnpm data:citations` (see `scripts/data/cite.ts`). `pnpm data:validate` checks the committed data. How to source, cite and record a fix: [sourcing-guide.md](sourcing-guide.md).

## 1. Values removed for lack of a sourced replacement

The app now says "no rate available" for these instead of showing a wrong number.

| Series | Years | Why removed | What would fix it |
| ------ | ----- | ----------- | ----------------- |

## 2. Price-index problems handled conservatively

| Economy  | Years     | Current handling                                                                                                                                                                                                                                                                                                   | What would fix it                                                 |
| -------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------- |
| Thailand | 1943      | **Since 2026-12-18 (R-017)** one Bangkok index covers 1938–1960, and Clio Infra's rice-and-cloth prices for 1902–37 join it. 1943 is an estimate (225, D), as the UN's yearbooks and Ingram (265) disagree. The Ministry of Commerce has 291.56, perhaps for December; 1942 and 1944 may be Decembers too (R-193). | Ingram (1955), p. 164, or the Bank of Thailand's report for 1945. |
| Colombia | 1932–1936 | **Since 2026-12-18 (R-017)** the Banco de la República's food index (C) links the League's 16-town index, to 1931, with Bogotá's, from 1937. 1930 is rated D (a 22% fall the yearbook's months confirm, but no cited event explains).                                                                              | An index of all goods; none is known before February 1937.        |

Clio Infra blanks are taken as 0% (a convention the pipeline's author checked against BIS) unless Clio's
own neighbouring years show more than 50% inflation or deflation. Rated C either way.

## 3. Curated lists needing a systematic source

- **Exchange controls (official rate ≠ market rate), rated C.** Now mostly from data (2026-12-01): for
  1946–1998 an official rate is rated C where Reinhart and Rogoff's parallel premium averaged over 10% that
  year, the value shown matches their official rate (within 10%), and Ilzetzki, Reinhart and Rogoff flag
  a dual or parallel market (the last check drops Argentina's 1992–93 convertibility peso). Since 2026-12-31 a premium over 50% is enough by itself, and also counts against the Federal Reserve's and Clio Infra's rates of 1946–49 (R-174). About 1,270
  currency-years are rated C for it. Derived table: `scripts/data/sources/parallel-premia.json`, from
  `scripts/data/derive/parallel-premia.py`. The quoted list still covers what the data doesn't: Venezuela
  2003–07 (VEB) and 2008–17 (VEF), Iraq 1989–90, Liberia 1985, China 1980–93, Myanmar 2001–12, Lebanon
  2020–22, Syria 1961–89, Cuba 1994–2020, North Korea 1978–2000, East Germany 1948–90, Bulgaria 1962–89,
  Romania 1970–89, Afghanistan 1980–2001. **Still open:**
  - ~~Unit mismatches~~ (done 2026-12-04): rates are compared across redenominations, and a rate between the official and the
    parallel one counts too (m0-data-sources.md, "Data backlog, eighth pass").
  - **After 1998:** the premium data ends; only the quoted list covers later episodes. Added 2026-12-04:
    Argentina 2012–15 and 2022–23, Burma 2022–25 (the market's own rate since 2026-12-25), Libya 2020, Uzbekistan 2017, Turkmenistan 2021–25, South Sudan
    2024, Burundi, Eritrea and Malawi 2025, and Afghanistan 1935–79. Each covers only the years its quote
    supports. Added 2026-12-09 from IMF and World Bank reports (R-004; m0-data-sources.md): Nigeria 2016–23,
    Argentina 2020–21, South Sudan 2018–21, Ethiopia 2016–23; 2026-12-10 and 11: Uzbekistan 1998–2002 and
    2009–16, Libya 2015–19, Turkmenistan 2017–19; Eritrea 2025 dropped (an unsourced Wikipedia sentence). R-004 is
    closed. 2026-12-24 (R-008): Libya 2014–21, South Sudan 2013–21, Ethiopia 2017–25, Burundi 2015–25 and Cuba 2021–25 now have the market's rate itself. **Not covered:** Argentina 2019 (controls from September only), Ethiopia before 2016 (a premium near the
    10% threshold, no quotable figure), Turkmenistan 2016 and Eritrea, for lack of a
    quote. Iran, Lebanon, Syria, Sudan
    and Yemen now use the World Bank's alternative factor (`DEC_YEARS`).
  - **Not in the premium data:** the Soviet bloc (beyond the quoted entries), Iran before 1999 (no
    official-rate match), the Reichsmark 1934–48.
- **Afghan afghani before 2002 (fixed 2026-12-01).** The sources' pre-2002 figures are the old afghani's
  official rate (about 17–50 per dollar), not a restatement into the new afghani; they had been multiplied
  by 1,000. Now kept in old afghanis, and rated C for 1980–2001 (official and market rates diverged). Since 2027-01-01 (R-174), 1985–2001 use Kabul’s free market instead. **R-106
  (2026-12-17):** the IMF's dataset also has them 14% too low to 1974 and 22% too low to 1994; divided back to the printed rates. Its 1995–2001 figures aren't
  the old afghani's: replaced by the official 1,000 and 3,000, and 1994 left without a rate.
- **Extreme moves, rated D unless explained.** An exchange rate moving more than 10× in a year, or prices
  falling more than 20% in a year (from 1900). Explained by a quoted event: Myanmar 2012 (the float),
  Vietnam 1985 (the revaluation), Guinea 1986 (the syli's end and devaluation), Mexico 1917 (paper money's
  collapse, with 1914–16 rated D as paper rates), and Albania 1932–33 (confirmed by the official wholesale
  index). Poland 1927 was a rebasing in the source, now corrected (m0-data-sources.md, "Data backlog,
  tenth pass"). **Unexplained, so rated D:** CPI China 1912, Thailand 1913 and 1920, Colombia 1902 (each
  looks like an error in Clio Infra); Cuba 1932, Thailand 1931, Colombia 1921 and 1930 (see §2),
  Venezuela 1921, the Philippines 1946–47, Greece and South Africa 1902 (each plausibly real). A second
  price series, or a quote stating the fall, settles each one. **2026-12-24 (R-007):** the Philippines
  1946–47, Thailand 1913 and 1920, and Colombia 1921 and 1930 are confirmed; China 1912 is replaced.
  Thailand 1931, Venezuela 1921 and East Germany 1951 are confirmed too. Greece's index is replaced.
  **2026-12-25:** Cuba 1932 is confirmed, and Colombia's prices in coin for 1886–1904 are worked out from paper ones (R-007).
- **Pre-decimal money.** Shillings are read and shown for GBP, IEP, FKP, GIP (to 1970), CYP (to 1954, 20 shillings
  of 9 piastres), MTP/MTL (to 1971) and the colonial pounds whose articles state "20 shillings, each of
  12 pence". The South African, Jamaican and Saint Helena pounds followed on 2026-12-10 (R-071, R-058), and
  the older systems (livre, thaler, skilling and others) in R-074.
- **Former country names** (search aliases) are each quoted from the country's article. Belgian Congo and
  Portuguese Timor were added on 2026-12-11 (R-058). Still left out: "Korea" and "North Korea" (CLDR has the
  current names).
- **High-inflation episodes (spec §6.4, M6).** Years when prices more than double are rated D
  automatically. Episodes, stable years and monthly series are done (m6-spec.md, with what is left). **Austria 1921–24 done
  2026-12-10 (R-029)**: monthly prices and New York rates, curated through 1924. **Hungary and Poland 1921–24, Greece
  1941–46 and China 1947–49 done 2026-12-24 (R-029).** **36 more periods have months since 2027-01-02 (R-193)**; 5 of those searched have none,
  with the leads in the [report](investigations/R-193-missing-months/REPORT.md).

## 4. Citations to strengthen

Done 2026-12-18 (R-006): the Czech and Slovak par is in each state's act of 1993, and ISO amendments 106 and 107 stand, their
years fixed by the notices either side (no. 104 of July 1999, no. 108 of March 2000). Better sources for 65 links; 50 rose to A.

| Item             | Problem                                                                                | Better source                                                                   |
| ---------------- | -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| `MGF→MGA` (2005) | B: a Treasury circular and the African central banks' association, not the law.        | Law 2003-004, to be saved by hand from the National Assembly's site (HTTP 403). |
| Links below A    | From 1900 on, all looked at by 2026-12-24 (R-113); most lack an official day or ratio. | See `verdicts.csv` in R-113’s folder.                                           |

## 5. Coverage gaps

- **Lineage gaps (audit 2026-12-01).** Added from Wikipedia: RUR→KGS (1993, 200:1), RUR→KZT (1993, 500:1),
  RUR→AMD (1993, 200:1), ETB→ERN (1997), SDG→SSP (2011), PKR→BDT (1972), ZAR→NAD (1993), ZAR→SZL (1974),
  ZAR→BWP (1976), the last six at par; RUR→RUB marked primary; the karbovanets (UAK) runs to 1996. ZAR→LSL (1980, at par:
  "issuing its national currency at a one to one rate to the rand", Wikipedia, Common Monetary Area) and
  YUM→CSD (February 2003, ISO 4217 Amendment 119: CSD replaces Yugoslavia's entry with the same numeric
  code, 891, so the same dinar; rated B as the ratio is inferred) were added 2026-12-02. The other
  Yugoslav and Bosnian dinars (X-YUF→YUD→YUN→YUR→X-YUO→X-YUG→YUM, YUN→SIT/HRD/MKN/BAD, BAD→BAN→BAM) were
  added 2026-12-03, and are all used to convert.
  X-YUF (1945–65), X-YUO and X-YUG (October 1993, January 1994) are this app's own entries: neither CLDR
  nor ISO List Three has them. X-YUG→YUM is rated B at 12 million to 1: Bogetić, Dragutinović and Petrović (2022, _Panoeconomicus_ 69(2)) and Dušanić agree; the 13 million also quoted is the Deutsche Mark's rate on the day.
  BAD→BAN is dated 15 July 1994 and rated A since 2026-12-24, from the decree itself; it had been August 1994, from Wikipedia.
  BAN→BAM (100:1) is rated B: Liganda states it and the Deutsche Mark pegs agree. **Still open:** TWD (1949, 40,000:1), CNY
  (1955, 10,000:1), IDR (1965) and MYR/SGD/BND (from the Malaya and British Borneo dollar, 1967), whose
  predecessors weren't in the catalog: added 2026-12-02 as X-TWL, X-CNR, X-IDP and X-XMB,
  with cited links (40,000:1, 10,000:1, 1,000:1, at par). CNY now starts in 1955 and MYR in 1967, and the
  build applies these validity fixes to CLDR's territory periods, so X-XMB carries Malaysia's 1960–66
  rates. Indonesia before 1967 and China before 1957 still have no exchange rate in any source. The Timorese escudo (TPE) has no
  fixed-ratio successor: East Timor used the rupiah under occupation, then the US dollar from 2000.

- **Yugoslavia 1955–1991 and 1994–2002 (added 2026-12-03).** 1992–93 was added with M6. The pipeline's
  databases lack it or have the wrong thing, so it is transcribed (`sources/yugoslavia.ts`, `un-yearbooks.ts`).
  - Exchange rates 1955–60: the settlement rate of 632 (World Bank 1961, p. 12), rated C because each good had its
    own multiplier. The IMF extract has only the registered par (300), which few transactions used.
  - 1961–69: legal parities (Stojanović 2008, OeNB Workshops 13, table 1). 1970–89: the UN's IMF-based series, in
    1990 dinars, × 10,000. It matches the National Bank's Deutsche Mark lists (kursna-lista.com, averaged by days)
    within 2%, except 1973 (5%) and 1981 (4%).
  - 1994–2000: the official Deutsche Mark peg averaged by days (1.00; 3.30 from 26 November 1995; 6.00 from 2 April
    1998; 58.67 per euro from 6 December 2000). The World Bank's 1997–2000 values are year-end rates, so they are
    excluded. Rated C, and D for 2000, because black-market rates were weaker.
  - Prices 1956–89: the cost-of-living index in the OECD Economic Surveys of 1965, 1972, 1981 and 1990, joined at
    1963–64. From 1994: the World Bank's index for Serbia.
  - Prices 1952–55 were added on 2026-12-24 (R-015, UN yearbooks). **Settled (R-015; 1947 and 1952–54 filled since, R-174, 2026-12-31):** 1946–54 stays without exchange rates, and the black
    market of 1994–2000 is in the notes only.
  - **1992–93 (used in M6):** monthly retail-price inflation for January 1992 to December 1994 is in Bogetić and others
    (2022), table 1 (Federal Bureau of Statistics; December 1993 and January 1994 are unreliable, says Nielsen 2004).
    Their table 2 has yearly averages for 1991–93 (116.8%, 9,437.9% and 1.145 × 10¹⁴%). The National Bank's lists give
    official Deutsche Mark rates by date for the same years. Monthly prices for 1990–96 are in Panić (2023); see
    m6-spec.md, 3.1. The join from 1989 to 1990 is our estimate (m6-spec.md, 3.2); an official 1990 average would replace it. The black market's mark by month, December 1990 to January 1994, is read from the graph in Nielsen (2004); a table from Petrović and Mladenović would replace it.

- **Venezuela and Zimbabwe (opened 2026-12-03).** See m6-spec.md, 3.2 and 11. **Done 2026-12-24 (R-025):**
  Venezuela's black market for 2012–15, second sources for Zimbabwe's prices, and an IMF chart for its parallel rate in
  2001–04. From 2016, and by month from 2015, Venezuela follows a daily archive of the parallel rate.
- **More prices from the IMF World Economic Outlook (done 2026-12-03).** It is the only index for Taiwan,
  Turkmenistan, Eritrea and Somalia, and carries about 30 others back or forward where the two moved within 5% of each
  other in the three years nearest the join (`extendWithWeo`). Years before another index starts are rated C,
  as they can be staff estimates. Armenia, Kazakhstan, Laos, Mongolia, Mozambique, Cambodia and São Tomé,
  left out because the two disagreed, were settled 2026-12-17 (R-022): five had a wrong year in the app’s own index. South Sudan and
  Yemen stay out. Fourteen more wrong years were corrected 2026-12-18 (R-109); the unsettled cases are R-115. **Still no prices:** Cuba, North Korea, ~~East Germany,
  South Yemen~~ (Aden's prices, done 2026-12-24, R-021), ~~Bermuda~~ (its own index, done 2027-01-01, R-174), ~~the Falklands, Saint Helena~~, ~~Monaco~~ (France's index stands in, R-174). (Gibraltar's own index from 1974, done 2026-12-10,
  R-021. The Falklands 1973–88 and 1990–2002 and Saint Helena 1981–2008 from the ILO yearbooks, done 2026-12-10,
  R-021; later years need the governments' permission.)
- **Taiwan (opened 2026-12-03).** Rates 1957–82 from Penn World Table, and its consumption deflator for prices
  1951–79. ~~**Better:** the statistics office's consumer price index, kept since 1959~~ (done 2026-12-10, R-023:
  DGBAS's index from 1959; the deflator now covers 1951–58 only).
- **Exchange rates filled 2026-12-03.**
  - The UN's national accounts file (`sources/un-ama.ts`): the Soviet Union, Czechoslovakia, Albania, Mongolia,
    Cambodia and South Yemen from 1970, Cuba, North Korea, Somalia 1990–94, and some countries' latest years.
    Official rates nobody could buy at are rated C, or D where the market's was many times higher.
  - About 35 cited fixed rates (`FX_PEGS`), mostly to sterling, the dollar or the French franc before 1950.
  - The Federal Reserve's 1943 table: Hong Kong, Turkey, India, Canada and Colombia.
  - Haiti had none, because the US dollar is also legal there and the build took it for Haiti's own.
- **Exchange rates filled 2026-12-04 (about 300 years).**
  - The League of Nations' yearbooks of 1929, 1938/39, 1941/42 and 1942/44 (`sources/lon-fx.ts`): Bolivia, Costa
    Rica, Peru, Ecuador, Colombia, El Salvador, Venezuela, Cuba, Iran, Siam, Turkey, Bulgaria, Iceland and
    Australia between 1921 and 1944. Every figure transcribed was compared with ours: about 30 currencies agree within 3%
    in nearly every year.
  - Occupied Europe 1941–44 (Denmark, Norway, the Netherlands, Belgium, Luxembourg, France) and the Reichsmark 1942–44,
    through the occupier's rates and 2.50 Reichsmarks to the dollar. Rated D: nobody could freely buy dollars at them. The mark, French and Belgian francs, guilder, lira and pengő took the price of their notes in Switzerland on 2026-12-31 (R-174).
  - Gaps of up to four years between 1935 and 1971 whose rate is the same (within 2%) on both sides, rated C
    (`STEADY_GAP` in `build-history.ts`; the build lists them).
  - Cited fixed rates: the Andorran peseta, the pataca 1942–45 (1936–41 and 1946–49 at par with the Hong Kong dollar, R-107), the Australian pound 1922–27 and South Korea 1945–49.
  - **Still missing:** Albania 1946–48, the Republic of Indonesia's rupiah 1946–49; the Indochinese piastre 1942–44; Thailand 1942–44; Japan 1942; Paraguay 1943–45; Hungary 1945–46 (pengő, no meaningful year average); Venezuela 1915–17 and Iceland 1922 (R-014, 2026-12-24). Germany 1945–48 was filled at the black market's rate, and Thailand 1945 at British officials' (R-174, 2026-12-28 and 2027-01-01). Yugoslavia 1946 and 1948–51 are empty too (1947 and 1952–54 were filled 2026-12-31, R-174). Cambodia 1975–79 had no money, so it has no rate (R-013).
  - **Left as they are:** the pengő 1936–40 (Clio Infra includes the official premium, so it is up to a third weaker than
    the League's figure), the lev 1933–37 (New York against Sofia), and Argentina 1940–44 (the BIS's 4.00 lies
    between the buying and selling rates).
- **Exchange rates filled 2026-12-04, second round (81 years).** See m0-data-sources.md, "Data backlog, sixth pass".
  - Reinhart and Rogoff's monthly workbook, until now used only to rate others (`sources/reinhart-fx.ts`): China
    1950–56, Indonesia 1950–66, Japan 1946–49, Thailand 1948–49, Peru 1946–49, Paraguay 1946–47 and 1950–51, Pakistan
    1948–49, the Deutsche Mark 1948–49, Turkey and Sweden 1942–45, Turkey 1946, Greece 1946–49, Spain 1949,
    Venezuela 1957–59, the Dominican Republic 1947.
  - Cited fixed rates: the lev 1942–44 and 1946, the birr 1945–47, the CFP franc 1949, the Antillean guilder 1971
    and the South Yemeni dinar 1967–69.
- **Disagreements found on the way (2026-12-04), not settled:**
  - **Spain 1946–48:** the Federal Reserve's 10.95, rated A, against Reinhart and Rogoff's official 13.47, 16.81
    and 17.69, and 22 to 36 on the parallel market. West Germany's yearbook also has 10.95 (9.132 US cents, New York)
    for the end of 1948, so the value stands; what is doubtful is the A. 1949 is theirs (30.4), so the series jumps there.
    **Done in part (2026-12-09, R-002):** 1946–48 rated C, quoting the Banco de España; 1949's note says 30.385
    isn't the official rate (10.95 in the Bank's series 26a; 14.89 weighted). Still open: what to use for 1949 and
    the IMF's 1950–58 figures, which aren't series 26a either **Settled (2026-12-11, R-070):** 1939–58 now use the Banco de España study's weighted official rate (series 26b), at B.
  - **Czechoslovakia and North Korea at 1970:** the official rates to 1969 (7.20 and 1.20) meet the UN's from 1970 (27 and
    2.57), though the official ones hadn't changed by January 1970. The notes say so. **Settled (2026-12-09, R-010):**
    the UN's Czechoslovak figures are the commercial rate in every year 1970–89 (World Bank table 3.5), and North
    Korea's 2.57 the noncommercial rate for capitalist countries; the notes say so.
  - **Liberia:** their parallel rate for 1992 and 1993 (4.95, 4.50) is too low, and they have none for 1994. Market rates
    for 1986–94 come from the IMF's papers instead (done 2026-12-24, R-016).
- **The Eastern bloc's official rates (done 2026-12-04, 1946–69).** From the two Germanies' statistical yearbooks
  (`sources/german-yearbooks.ts`; m0-data-sources.md, "Data backlog, seventh pass"): Czechoslovakia 1953–69, Romania
  1952–56, Hungary 1946–48, Albania 1949–69, Mongolia 1955–69, North Korea 1959–69, Bulgaria 1948–61. Bulgaria 1953–61 was wrong
  (11.70 leva, rated A or B; now 6.80, C). The same tables' parities for about 90 countries
  were compared with ours for 1948–66 (next item).
- **Rates checked against West Germany's tables and Reinhart and Rogoff (done 2026-12-04).** See m0-data-sources.md, "Data backlog, eighth
  pass": Brazil 1960–93 (19% too high), Mali 1962–67 (double), Canada 1945 and 1950 (inverted), and year-end or rounded figures for Bolivia,
  Peru, Korea, Turkey, Uruguay, Venezuela, Lebanon, Mexico 1954, Iceland 1950 and Ecuador 1950. **Still open:**
  - ~~Poland 1970–89 and Hungary 1968–89~~ (2026-12-05, ninth pass): Poland 1970–78 (its gold parity) and 1985–89, Hungary
    1985–89 are rated C, and since 2026-12-10 (R-003) Poland 1979–84 and Hungary 1968–84 and 1990 too.
  - **Austria 1950** (the IMF's 20.00, against 16.3 by the dates of change), **Israel 1953–55** (one of several rates) and the **French franc 1949**
    (Clio Infra's 237, against 289): rated C, B for France. **Settled (2026-12-11, R-011):** France 1946–49 from the
    Fed's table (1948–49 at its free rate, B); Israel 1952–55 at Michaely's weighted formal rates, combined by trade
    (B). Austria 1950 was settled on 2026-12-18 (R-011).
  - ~~**Taiwan 1950–56:** the IMF's 15.65, 18.78 and 32.28, each for two years, could be year-end rates or one of several.~~ **Done
    2026-12-24 (R-011):** 1950 and 1953 were December's rates; 1949–50, 1953 and 1957–60 are now averages of what trade paid. (Nepal's are averages; done in the ninth pass.)
  - ~~The Argentine peso 1940–59~~ (ninth pass): a choice among several rates rather than rounding; left as it is.
  - **Currencies not in the catalog** that the tables cover: ~~South Vietnam's piastre (35 to 1961, 118 at the end of
    1966), Laos's royal kip (80 from October 1958, 503 at the end of 1966)~~ (added 2026-12-10, R-024, with their
    official rates; their lineage links are still to do), ~~Poland's złoty of 1944–50~~ (added 2026-12-10, R-024, as
    `X-PLB`, linked to PLZ at 100:3; its own rate of 400 is still to do) and ~~North Korea's won
    before 1959 (120)~~ (1947–49, 1954–58 and the kip of 1975 added 2026-12-24, R-024). Wartime currencies proposed on 2026-12-15: the Confederate dollar (R-092; added the same day as
    `X-XCD`, yearly rates in gold from Schwab 1901, with monthly data and prices still open),
    Continental currency (R-093; added the same day as `X-USC`, by Pennsylvania's scale of
    depreciation, 1775–1781), the assignat (R-094), occupation money of 1932–45 (R-095) and Russia's
    money of 1917–24 (R-096; Soviet Russia's roubles and the chervonets added 2026-12-16, with prices 1913–23 and
    months from 1918 in R-098, joined to 1885–1912 from Gregory 1982 in R-099; Ukraine's, the
    White governments' and Georgia's added 2026-12-24, without prices).
  - **The cause of Brazil's 1.19 (closed 2026-12-25, R-012):** the IMF's electronic series converts at about 2,311 cruzeiros reais to the real. Its printed yearbooks to 2002 use the right 2,750, so the
    error came later; how isn't known. A letter to the IMF and the World Bank is optional ([OUTREACH.md](OUTREACH.md), no. 20). Brazil's central bank is now the source for 1960–94.
- **Prices before 1945 that don't join ours (done 2026-12-24, R-018; Greece in R-029; Batavia 1929–41 has no link).** The League's 1942/44 yearbook (table 95, pp. 196–199) has cost-of-living
  indexes for Iran 1936–43, Greece 1931–40, Belgium 1929–39, Bulgaria 1929–43, Burma 1931–41, Saigon 1929–43 and Batavia
  1929–41. Ours start later, so each needs a source across the gap, such as the first UN yearbooks (1948–50).
- **Syria's pound of 2026 (done 2026-12-03).** Worth 100 old ones, with the same code. The old one is now
  `X-SYL`, as with Venezuela, and the databases' figures to 2025 are in it. fawazahmed0 still quotes the old pound
  (`newSyrianPounds` in `rates/providers.ts`).
- **Today's rates that are only official (2026-12-03).** Cuba, North Korea, Sudan, Somalia and Yemen are rated D with
  a note (`OFFICIAL_ONLY` in `rates/merge.ts`). Eritrea and Turkmenistan (D) and Burma, Burundi and Malawi (C) were added 2026-12-04. **Still open:** no free feed has their market rates, so a
  conversion through prices to today comes out several times too high (Sudan: 599 to the dollar, where our 2025 average is 2,213).
  Ethiopia and Libya: no current quote of a wide gap found. **Sudan done 2026-12-10 (R-008):** the parallel-market
  midpoint from Rate Sudan at C, ahead of the official rate (spec §6.5). **Malawi, Yemen and South Sudan done 2026-12-24 (R-008):** the World
  Food Programme's monthly market rates at C, bundled, for 100 days from their own date. South Sudan's official rate is D and Libya's B, with a note.
  Cuba has the central bank's floating rate, C. North Korea's years 2003–25 are the market's (2026-12-25), and today's is AsiaPress's weekly figure, with credit (the user accepted its unstated terms, 2026-12-25). Still only official: Eritrea (D) and Burundi (C; the market is about twice as dear). Ethiopia's, Burma's and Turkmenistan's are the market's since 2026-12-25 (`rates/held-market.ts`).
- **Indexes that stopped (2026-12-03).** Syria, Curaçao, Burma and Eritrea end in 2019, the Cayman Islands and New Caledonia in
  2016, Yemen in 2014. They still stand in for today's prices, but are rated D (`STALE_AFTER`), so "most reliable"
  converts first. **Done 2026-12-17 (R-009)** for all but Yemen, where nothing
  found can be joined: they now run to 2025. Syria's 2011–2019 were replaced too
  (R-108): the World Bank's index joins two bases without rescaling, so it was 31% too low from 2014.
- **Clio Infra's units (checked 2026-12-03).** Every country in the Federal Reserve's 1943 table was compared
  with ours, which turned up Belgium 1927–40 (in belgas of 5 francs), Bulgaria 1919–39 (a tenth) and Egypt 1920–41
  (piastres). Fixed rates turned up Venezuela and El Salvador 1920–34 (per pound) and Guatemala 1925–35 (wrong).
  See `CLIO_UNITS` and `FX_EXCLUDE`. **Fixed 2026-12-04**, from the League's
  yearbooks: Argentina 1899–1933 was in gold pesos (2.27 times too strong), Peru 1919–21 in libras of 10 soles, the BIS's
  escudo 9% off in 1928–30, and single years for Belgium, France, Italy, Spain and Finland. Argentina 1885–98 (gold
  pesos while paper floated) was dropped, and now comes from the gold premium (`sources/williams.ts`).

- **Germany before 1924 (done 2026-12-03, except 1923).** The gold mark (`X-DEG`, 1873–1914) and Papiermark
  (`X-DEP`, 1914–1923) are linked at par in August 1914 and to the Reichsmark at 10¹²:1 (Wikipedia). Prices
  for 1873–1922 and Berlin dollar rates for 1914–22 come from official publications, replacing Clio
  Infra's, whose price rates are unusable for Germany (m6-spec.md, 3.2). Prices join 1924 through the
  official 1913/14 = 100 index, so the 1924 break is gone. **Still open (M6):** 1923 and the months of
  1920–23, which the same 1925 report prints.
- **Bosnia and Guinea-Bissau (done 2026-12-03).** See m6-spec.md, 3.2. **Done 2026-12-24 (R-028):**
  Guinea-Bissau's prices for 1975–79 and the peso's market rate for 1984–92, and since 2026-12-25 for 1977–83 too; Bosnia's 1992 dropped, then added with 1993 as rough estimates (2026-12-25).
- **Hungary across 1946 (done 2026-12-03).** See m6-spec.md, 3.2. **Done 2026-12-24 (R-027, R-028):**
  1946–52 fitted to the official index, and April–June 1945 by month. 1945 has no yearly value.
- **FX hub before 1914:** series are against USD only; the spec plans GBP and bullion hubs (M5).
- **Symbols of older codes (renamed currencies).** CLDR has no symbol for most withdrawn codes, and the
  shared Wikipedia article gives the current code's (₺ dates from 2012). Ten now carry a symbol quoted from
  the article (`CITED_SYMBOLS`: AFA Af, AZM m, GHC ₵, MKN ден., MZM MT, SLL Le, STD Db, TRL TL, FIR
  mk, ZMK K). **No quotable source yet:** CSD, ISJ, NIC, ROL, TMM, UGS, VNN, which the app formats as a
  bare number. Several current and union currencies also show no symbol (XOF, XAF, XPF, UZS, MOP, and
  ALL, whose "Lekë" is longer than the three characters the app shows); see the debug page's sample
  values (`docs/currency-pictures.html`).
- **Pre-ISO currency days** are mostly from Wikipedia (rated B); central-bank sources would lift them to A.

- **Next steps for coverage (surveyed 2026-12-04).** Conversions through US prices are done (spec §4.2). Then, in order:
  1. ~~Clio Infra's rates to the pound~~: done 2026-12-04, see `m0-data-sources.md`, "Clio Infra's rates to the pound".
     Mexico and Argentina, left out there, are done from other sources. Cuba 1859–71 by the gold peso, 2026-12-13 (R-030); Clio's Cuba mixes units. Cuba 1872–98 is done too (R-030, 2026-12-24); 1899–1914 by the Spanish gold peso, still Havana's unit though US money was official, 2026-12-25 (R-136, §23).
  2. ~~Currencies before 1914 and between the wars~~: done 2026-12-04, see `m0-data-sources.md`, "Older currencies, and sources for them".
     **Needs files that couldn't be fetched from here:**
     - Soviet prices 1913–90: the article on consumer price indices and real wages in the USSR (_Modern History of Russia_, St Petersburg
       University, 2025). It would join Russia's 1853–1923 run to 1989 and cover every Soviet ruble.
     - China 1950–62: _China Compendium of Statistics 1949–2008_, consumer prices (the online yearbook starts in 1978). For 1937–57,
       "Prices in Communist China" (_Journal of Asian Studies_) has Shanghai's cost of living on both sides of 1949. **Done
       (2026-12-13):** the Compendium's consumer prices cover 1950–77, joined to BIS at 1978. "Prices in Communist China"
       turned out to have only Shanghai wholesale prices for 1949–57; 1937–47 and the join to 1950 are done
       (2026-12-17, R-078).
     - Greece 1941–44: Agapitidis, "The inflation of the cost of living and wages in Greece during the German occupation"
       (_International Labour Review_, 1945). **No longer needed (2026-12-24, R-029):** the Bank of Greece's index joins them.
     - Spain: the Bank of Spain's exchange rates 1880–1998, to check Clio Infra's and settle 1946–48.
     - Austria by month, 1914–25: the replication data of the index above (doi:10.15456/vswg.2020009.155049; the site turns scripts away). Received through R-019; 1921–24 used (R-029).
       **No file found:** Romania 1948–49 (1950–60 were worked out on 2026-12-25), and Bulgaria 1948–51 (a chart only; 1952 was found on 2026-12-24; left blank by the user's decision, 2026-12-19, until its
       authors give the numbers, [OUTREACH](OUTREACH.md) 14). Romania 1941–47, Bulgaria 1942–47 and Poland 1939 were filled 2026-12-17 and Hungary 1914–24
       on 2026-12-19, when Poland's prices were also joined across the war (R-020). Poland 1940–44 followed on 2026-12-24, as rough multiples (E).
  3. **Gold and silver parities, only where there is no market rate** (partly done, `sources/us-mint.ts`), and only for dated years of real convertibility:
     they match our 1880–1913 rates within about 2% for the pound, mark, franc and guilder, but not for the yen before 1897
     (a silver currency until then; its rates match silver within about 3%, and 1877–85 are its paper money, R-030) or Argentina's paper peso. The US Mint's annual reports (FRASER) print the values of foreign coins. Never across
     time: £1 of 1913 is about 5 times as much today by gold as by prices.
  4. ~~Prices for Bermuda, Cuba and Monaco~~: done 2026-12-04 (GDP deflator, rated C). Replaced 2027-01-01 (R-174): Bermuda's own index from 1961 (B), and France's for Monaco (C).
  5. **What money buys across countries.** Both methods end at a market exchange rate, which undervalues money in poorer countries. The
     World Bank's purchasing power parities (`PA.NUS.PPP`, from 1990) could give a second figure for recent target years, and
     wages or GDP per person a "share of income" one. Either answers another question, so beside the result and not in place of it.
     **Household purchasing power done 2026-12-24 (R-063):** the narrower `PA.NUS.PRVT.PP`, household spending only, as an option of its own
     (m0-data-sources.md, "Household purchasing power"). GDP's factor isn't used: it includes government and investment. **Still open:** Taiwan (in the
     program, but not in the World Development Indicators); Liberia, Somalia and the Palestinian Territories (given in US dollars); places whose
     figures end in 2021–24 (Argentina, Nepal and about 35 more); a "share of income" measure.
  6. **Back to Rome (M5, opened 2026-12-05):** an unbroken chain to 211 BCE, and which other ancient currencies and
     commodities to add. Its own list: [deep-history-backlog.md](deep-history-backlog.md).
  - **Decided against (2026-12-04): a dated list of reference currencies.** The hub only joins two rates and cancels out. Where its prices
    matter (through US prices), British ones move the result by 10% or less for the years sampled in 1820–1913 and up to 26% for 1938–2010,
    without trend; switching hubs would put a step in the results at each switch.
  - **Not usable:** the Global Macro Database's terms forbid redistribution in another site or app without written approval.

## Closed (2026-11-30)

See `m0-data-sources.md`, "Data backlog, first pass": Iraq 1972–90 and Liberia 1975–91 exchange rates
restored; Lao kip 1979; Israeli pound 1948–49; Greece 1955–57 and South Korea 1952–59 prices from the UN
_Statistical Yearbook 1961_; euro conversion rates cited to the Council Regulations; IMF 1965 Table 46
checked; `NIC→NIO` raised to B (Library of Congress country study).

Second pass (see `m0-data-sources.md`, "Data backlog, second pass"): Reichsmark 1924 and 1941 from the
Federal Reserve's 1943 table; `EUA→ECU` raised to A (Regulation 3180/78 and Decision 75/250/EEC define
the same basket); Italy 1929 and Colombia 1938–43 prices from League of Nations yearbooks; the Bahamian
pound's start year (1838, Chalmers 1893). Then Egypt 1921–38 (Cairo) and Colombia 1924–31 (16 towns)
prices from the League of Nations yearbooks 1931/32, 1938/39 and 1942/44. Third pass: Rhodesian prices 1926–79 (Southern
Rhodesia index, 1942/44 yearbook, extended with Clio Infra); the Hungarian pengő (1927–46) in the catalog,
with a Budapest index 1924–44 (joined to the forint's since 2026-12-03); Lesotho 1997–98 bridged
with the IMF World Economic Outlook (no break any more) and its World Bank 2001 outlier replaced.

## 6. Imagery (M3)

Implemented: 23 coins/notes (curated in `CURRENCY_IMAGES`, `scripts/data/overrides.ts`; Commons licenses
checked by the build) and 57 era flags (Wikidata P41 statements dated to the currency's last year).
Still open:

- **Drachma 1944–1953 (X-GRC):** GRD now shows a 1954 1-drachma coin (CC BY-SA 3.0). The 1944–53
  drachma had no coins, only Bank of Greece notes, and Commons has no freely licensed one from those years
  under "Banknotes issued by the Bank of Greece" (searched 2026-11-30; the search stopped at Commons' API
  rate limit, so a second look is worthwhile).
- **Era flags without dates:** done. Burma, Zaire, South Yemen, Serbia and Montenegro and New Zealand have dated entries in
  `FLAG_ERAS` (R-061, closed 2026-12-18).
- **Unions** (XOF, XAF, XCD, the British West African pound, the East African shilling) show the glyph
  badge alone; a currency board's emblem or a coin would do.
- **Pre-modern units and commodities (2026-12-07):** done: coins for the denarius, drachma, solidus,
  denier, penny, ducat, livre tournois (a gros tournois), Spanish dollar, kuruş and qiran; and a third
  picture kind, `object`, for units that were never coins or notes: a Mesopotamian duck-shaped weight (the Met's 1980.324.2, CC0)
  for the
  Babylonian shekel, an ear of barley, ears of wheat, a one-ounce gold bar, a silver bar and
  Mednyánszky's _Day Labourer_ for the day's wage (all `CURRENCY_IMAGES`). Signs: 𐆖 (denarius),
  𐅻 (drachma), 𐆎 (nomisma, the solidus), ₶ (livre tournois), and the metals' ☉ (gold) and ☽
  (silver), in `CITED_SYMBOLS`; units with no sign of their own get a Noto Emoji pictograph, drawn in
  outline in the text's colour (`symbolSource: 'emoji'`, said so in the details): 🌾 for wheat and
  barley, ⚒ for the day's wage. The fonts are subsets in `src/lib/assets/fonts/` (signs-symbols-2,
  signs-symbols, signs-cuneiform, signs-emoji). Still open:
  - **The shekel's gallery (done, 2026-12-07):** Babylon struck no shekel coins; its silver was
    weighed. The gallery adds the nearest real coins (`GALLERY_IMAGES`, a new list for pictures after
    the icon): a silver lion stater of Mazaios struck at Babylon (331–328 BCE) and a Persian siglos
    (the Greek name for the shekel) struck at Sardis (c. 420–375 BCE), each labelled as such.
  - **The shekel's sign (done, 2026-12-07):** 𒂆, the logogram gín (ePSD2 reads giŋ₄: "a unit of
    weight, shekel", Akkadian šiqlu), cited to ePSD2 and drawn from a Noto Sans Cuneiform subset
    (`signs-cuneiform.woff2`). ORACC's server leaves out its intermediate certificate: fetch it from
    the AIA address in the server's certificate (InCommon RSA Server CA 2, crt.sectigo.com) and verify
    against it, rather than turning verification off. Barley's ŠE (𒊺) would be the same kind of sign,
    but the barley unit is an international hectolitre, not Babylon's measure, so the emoji stays.
  - **Abbreviations from accounts:** the penny and the denier were written d. (denarius), but the
    Wikipedia quote found ("d. (denarius) … were used to represent pence", "Solidus (coin)") is about
    Britain before 1971. A medieval source is wanted (a pipe-roll or Domesday transcription). Wikipedia's
    "Ducat" names Dꝭ (16th century) and a sign like ⌗ (18th–19th), which differ by era; the Spanish
    dollar was written $ and ps; the kuruş غروش and the qiran قران are names, not signs. Each needs a
    quoted document of its time before it goes in.
- **Twentieth-century currencies without a picture (52, e.g. the Angolan kwanzas, the Yugoslav dinars,
  the British West African pound, the Malayan dollars):** the harvest in `scripts/pictures/` finds
  candidates for these; run it for them and review the picks on `docs/currency-pictures.html`.

## UK prices: ONS from 1950, Clio Infra for 1771–1870 (2026-12-07)

Found while checking M5's exit test (£1 of 1700 to today) against the Bank of England's long-run CPI, used only to
check. Two departures, which had roughly cancelled out (the app was 11% low for 1700):

- **1974–2001:** the World Bank's UK CPI ran 0.5–2.5 points a year above the ONS CPI (1990: 8.1% against 7.0%),
  likely an RPI- or CPIH-like series; not confirmed. The UK now uses the ONS from 1950: D7BT (annual, 2015 = 100,
  A) from 1988 and the ONS's modelled CPI (JFDN, monthly averaged by year, "not National Statistics", B) for
  1950–1987, linked on 1988. Open Government Licence. `scripts/data/sources/ons.ts`.
- **1770–1870:** BIS's UK series rises 1.17-fold, against 1.54 for Clio Infra's yearly rates and 1.55 for
  Feinstein's index (the Bank's). The UK now follows Clio's rates there (B), chained back from BIS's 1870, with BIS
  kept before 1770, where it matches the Bank's and Clio doesn't (0.92 against 0.85 over 1661–1770).

Result: within 15% of the Bank's index for every year checked from 1300 to 1900 (1700: 8% low). Left: the ONS's
2022 estimates show about 3% less inflation in 1950–1955 than the older ones the Bank used; other countries still
use the World Bank's CPI, unchecked against national offices in the same way.
