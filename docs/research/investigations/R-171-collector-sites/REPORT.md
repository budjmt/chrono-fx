# R-171: our currencies against the collectors' sites (research report, 2026-12-25)

For ChronoFX, task R-171 from `BACKLOG.md`. Builds on: R-024, R-119, R-120, R-129, R-130, R-139 and R-140 (earlier searches for missing currencies).
Researched by: Claude Code (Claude Opus 5.6).

The user asked two things: which currencies the collectors' sites have and the catalogue lacks, and which the catalogue has and they lack.
Everything below is a lead. Baseline: the catalogue as committed at `9fca2951`. The sites' names and dates are theirs and were not checked against primary sources, except where a second site or Wikipedia is named.

**Later the same day** the twelve currencies of table 1 were researched: see [HANDOFF.md](HANDOFF.md). It corrects some of the sites' leads below. The budju is 24 messoons, not 48, which is the double budju. The akşa replaced stamped Soviet notes on 1 January 1936.
The livre lasted on Réunion to 1839. The first North Vietnamese đồng went into the second at 10, not 100. Riau's 14.7 was only the basic rate.

**On 2026-12-28** all twelve were added to the catalogue, as fourteen entries and a longer Yemeni rial.

## Headline findings

1. **The catalogue is close to complete for modern national money.** The gaps are regional, wartime and colonial issues, and one country: North Yemen before 1990.
2. **Twelve gaps look worth adding first** (table 1). Each had its own value, and the sources read give a rate, a metal content or a changeover ratio for most.
3. **74 of our 746 currencies have no entry on the two sites compared in full** (table 3). About 19 are money no collector could own: index units, colonial pounds of account, a day's wage.
   Most of the other 55 were coins, so a coin catalogue probably has them.
4. **No coin catalogue could be compared in full.** Numista's terms forbid it, and uCoin, Colnect and onlinecoin.club refuse automated readers. Ancient and medieval coinage is therefore the weakest part of this scan.

## What was scanned

| Site | How | Result |
| ---- | --- | ------ |
| [ABanknote](https://www.abanknote.com/catalog) | One page for each of its 455 issuers; its robots.txt allows it | 1,535 currency headings, all compared. Paper money only |
| [An Atlas of Money](https://atlasofmoney.org/) | Its own data download | 2,392 entries, compared by name and subject. Not a collector's site, but it covers coins, commodities and antiquity |
| [RealBanknotes](https://www.realbanknotes.com/money_gallery.html), [Bank Note Museum](http://www.banknote.ws/) | Lists of issuers only | Used to confirm issuers; they name no currencies |
| [Numista](https://en.numista.com/) | 32 pages read in the user's browser: its terms and structure, then 22 named issuers | Confirms most of table 1 |
| uCoin, Colnect, onlinecoin.club, Calgary Coin | Refused automated requests | Not read |
| Numismondo and the one-country sites (Uruguay, Sri Lanka, India, South Africa) | Reached, no usable list of currencies | Not compared |

**Numista's terms** (16 December 2026, section 12.4) forbid extracting "all or a substantial part" of the catalogue, "whether in a single operation or through a series of smaller extractions over time".
They permit "Automated access to a limited number of public pages to answer a specific question from a user, including by an AI assistant". Don't widen this lookup into a crawl.

**Numista's API** (read 2026-12-25: [prices](https://en.numista.com/api/pricing.php), [licence](https://en.numista.com/api/license.php), [specification](https://en.numista.com/api/doc/swagger.yaml), version 3.37.1).
It needs a key from an account. The free plan allows 2,000 requests a month, and the licence allows research use with Numista named as the source.

- **What it can answer:** one request lists the issuers. None lists currencies: a currency is given only in the record of a single coin or note.
- **What it doesn't allow:** keeping the data, except identifiers (no limit), the issuer, mint and catalogue lists (7 days) and an individual's private, unpublished project; systematic retrieval that would reproduce the catalogue.
- **So:** it suits a check of named currencies, such as the 74 in table 3. A sweep of about 10,500 issuers would pass the free quota, and whether the licence allows one is unclear, so ask Numista first.

**Method.** Our names, issuers and years were matched to ABanknote's headings by script, and the leftovers to the atlas. Matches for older money, and those resting on undated headings, were read by hand,
because the script had paired the old Italian lire with "Italian notgeld". Other loose matches may remain among the rest.

## 1. Missing, and worth adding first

| Currency | Years | Seen at | What the sources give for its value | Nearest entry now |
| -------- | ----- | ------- | ----------------------------------- | ----------------- |
| North Yemeni rial | 1918–1990 | ABanknote, Numista | Became the Yemeni rial at par (Wikipedia); silver coin before | `YER`, from 1990 only |
| Algerian budju | 1687–1848 | Numista | 48 messoons, at 60 to the Spanish dollar, c. 1820 (atlas, from Shaler) | `X-DZR`, from 1848 |
| Mahdist dollar (Sudan) | 1885–1898 | ABanknote, Numista, atlas | Silver cut from 7 parts in 8 to 2 in 7; five to a Maria Theresa dollar (atlas) | none |
| West Irian rupiah | 1963–1971 or 1973 | ABanknote, Numista | At par with the Dutch New Guinea gulden; ended at 18.9 Indonesian rupiah (Wikipedia) | none |
| Riau rupiah | 1963–1964 | ABanknote, Numista | At par with the Malayan dollar; ended at 14.7 Indonesian rupiah (Wikipedia) | none |
| Customs gold unit (China) | 1930–1948 | ABanknote | 20 yuan from 1942 (Wikipedia) | `X-CNU` |
| Northeastern Provinces yuan | 1945–1948 | ABanknote ("Manchurian Provinces") | Not read | `X-CNM`; `lineage.ts` already says it is missing |
| Livre of the Isles of France and Bourbon | 1721–1810 | ABanknote, Numista | Not read; a colonial livre, not the French one | `X-MUD`, `X-REF` |
| Azerbaijani and Armenian roubles | 1918–1923 | ABanknote | Armenia's replaced the Transcaucasian rouble at par (Wikipedia) | `X-GEA` has Georgia's |
| Tuvan akşa | 1933–1944 | ABanknote, Numista | At par with the Soviet rouble, then 3.5 roubles at the end (Wikipedia) | none |
| First North Vietnamese đồng | 1946–1951 | ABanknote | 100 to the đồng of 1951, already quoted in `older-currencies.ts` | `X-VNO`, from 1951 |
| B yen (Okinawa) | 1946–1958 | atlas | 3 Japanese yen, 120 to the US dollar, by 1952 (atlas) | `JPY` |

## 2. Missing, but weaker

- **Would mostly repeat another currency's values:** the Dutch New Guinea gulden (par with the Dutch), Portuguese Timor's pataca (1894–1959; an earlier note has its end, 6.25 escudos), the dinars of
  Republika Srpska and Serbian Krajina (1992–94, equal to Yugoslavia's at the start; the app names both in a note), the Cook Islands pound, the francs of French West and Equatorial Africa before 1945.
- **Own value, thin evidence:** Fiji's dollar of 1871–73 (R-129 found legislation only), the Dominican franco of 1891–97 (Numista gives 5 pesos to the franc, which looks the wrong way round; read the law),
  Uruguay's peso before 1862, the Sierra Leone Company's dollar of 1791–1805 (4s. 2d.), the Schleswig-Holstein speciesthaler, the Danish Indian rupee, the Manx pound of 1709–1839 (14 pence to the shilling),
  Iran's Azerbaijan toman of 1945–46, the Ionian drachma of 1941–43, China's silver yuan of 1949 and the Communist border regions' notes, Louisiana's livre and Vermont's pound.
- **Earlier years of entries we have:** the Tunisian rial (ABanknote from 1567, ours from 1847) and the Tibetan srang (1792, ours 1909).
- **Ancient and early modern coin, from the atlas:** Alexander's coinage, the Nabataean drachm, the cistophorus of Asia, the Judaean shekel, the Phoenician shekel, South Arabian coin, the larin and the Safavid abbasi,
  China's knife and spade money.
- **Not currencies of their own:** municipal, provincial and prisoner notes, private tokens, the Swiss cantons' francs, German states' marks, the Philippine guerrilla pesos, and the collectors' issues of Abkhazia and Artsakh.
- **Decided before, not reopened:** the Ionian obol, the Saar's money, Bern's livre and the Orange Free State's pound (R-120, R-139).

## 3. Ours, with no entry on ABanknote or the atlas (74)

| Group | Codes |
| ----- | ----- |
| Index and official units (8) | `CLF` `COU` `ECV` `MXV` `UYI` `UYW` `X-COA` `X-EUA` |
| British colonial pounds and tobacco of account (9) | `X-AGC` `X-DMC` `X-GAC` `X-KNC` `X-KNN` `X-NHC` `X-VCC` `X-VGC` `X-MDT` |
| Labour note, day's wage (2) | `X-LBN` `X-XWG` |
| Italian states (15) | `X-ITA` `X-ITB` `X-ITC` `X-ITD` `X-ITF` `X-ITK` `X-ITM` `X-ITO` `X-ITP` `X-ITQ` `X-ITS` `X-ITT` `X-ITU` `X-ITV` `X-XTF` |
| Rest of Europe, medieval and early modern (17) | `X-BEB` `X-BEG` `X-CHG` `X-CHZ` `X-DEF` `X-DKM` `X-ESN` `X-ESY` `X-MTS` `X-NLL` `X-PLT` `X-PTL` `X-ROW` `X-SEM` `X-XBT` `X-XLP` `X-XTA` |
| India, Afghanistan, Java (12) | `X-AFS` `X-IDV` `X-INC` `X-IND` `X-ING` `X-INH` `X-INJ` `X-INK` `X-INL` `X-INQ` `X-INS` `X-INV` |
| Caliphates, Egypt, Ethiopia, Eritrea (7) | `X-EGA` `X-ERT` `X-ETA` `X-XAD` `X-XAH` `X-XAK` `X-XAM` |
| Antiquity (2) | `X-XGK` `X-XSE` |
| Spanish America after independence (2) | `X-COR` `X-CRR` |

"No entry" means no heading or subject of its own; the atlas mentions some in passing. The first three groups (19) are the ones that a coin catalogue would lack too. That was an inference; the check of 2026-12-28 below bears it out where it was made.
Two more were missing from both sites but are on Numista: the Italian Somaliland lira (`X-SOL`) and the Albanian gold franc (`X-ALF`, as the franga ari of 5 lekë).

### Checked against Numista, 2026-12-28

With the user's own key, 121 requests, each for a named issuer or coin. Source: [Numista](https://en.numista.com/); its licence allows its numbers (N#) to be kept, not its descriptions.
A number is one coin of the right issuer and time, not proof that the unit's value is right.

| Result | Codes |
| ------ | ----- |
| **Italian states: found (14 of 15)** | `X-ITA` N#21513, `X-ITB` N#71090, `X-ITC` N#51306, `X-ITF` N#17810, `X-ITK` N#13400, `X-ITM` N#588782, `X-ITO` N#83098, `X-ITP` N#432835, `X-ITQ` N#42718, `X-ITS` N#18353, `X-ITT` N#2743, `X-ITU` N#54962, `X-ITV` N#38393, `X-XTF` N#31300 |
| **Rest of Europe: found (14 of 17)** | `X-BEB` N#99888, `X-BEG` N#98152, `X-CHG` N#24175, `X-CHZ` N#24075, `X-DKM` N#476681, `X-MTS` N#96668, `X-NLL` N#197756, `X-PLT` N#106796, `X-PTL` N#62612, `X-ROW` N#184288, `X-SEM` N#107528, `X-XBT` N#475840, `X-XLP` N#627546, `X-XTA` N#93285 |
| **India and Afghanistan: a coin found (7)** | `X-AFS` N#60371, `X-INC` N#58370, `X-IND` N#371218, `X-ING` N#470758, `X-INK` N#314039, `X-INQ` N#65622, `X-INV` N#429607 |
| **Caliphates, Egypt, Eritrea, antiquity, Spanish America: a coin found (8)** | `X-EGA` N#460417, `X-ERT` N#19047, `X-XAD` and `X-XAH` N#179112, `X-XAK` N#385183, `X-XGK` N#410133, `X-COR` N#48270, `X-CRR` N#77401 |
| **Issuer found, its coins not matched one by one** | `X-ETA`, `X-INH`, `X-INJ`, `X-INL`, `X-INS`, `X-XAM`, `X-XSE`; `X-IDV` (Java: only duits seen); `X-MDT` (Maryland: coins, no tobacco) |
| **Only tokens, or cut or countermarked coins, not the pound of account** | `X-AGC` (N#33215), `X-DMC`, `X-KNC`, `X-KNN`, `X-VCC`, `X-VGC` |
| **Not found by these searches** | `X-DEF`, `X-ESN`, `X-ESY`, `X-EUA`, `X-GAC`, `X-ITD`, `X-LBN`, `X-NHC` (one pattern copper of 1776) |
| **Not searched** | `X-XWG` and the other index and official units |

So nothing in table 3 looks like a currency that never existed. What stays unmatched is money of account, index units and notes, and four or so units whose names Numista files otherwise.
`X-CHG`: the report first said that Numista has no Geneva florin. It has a piece of 6 florins of 1795.

All of table 1 is on Numista too: `X-YEM` N#63080, `YER` before 1990 N#21722, `X-SDM` N#114505, `X-CNC` N#209310, `X-CNE` N#341308, `X-JPB` N#203393, `X-MUL` N#270778, `X-AZR` N#218937, `X-AMR` N#231227, `X-XTU` N#27101, `X-IDB` N#17296, `X-IDK` N#95951, `X-VNT` N#2339; the budju under the Regency of Algiers.

## What would settle the rest

- A coin catalogue compared in full: ask Numista whether its API may be used for one, which the user would send. The 74 were checked with a free key on 2026-12-28.
- For each currency in table 1: S1–S5, from a primary or scholarly source. The figures above come from tertiary pages.
