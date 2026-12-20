# R-129 handoff: currencies still missing, the Americas and Oceania

| Field                 | Value                                                                   |
| --------------------- | ----------------------------------------------------------------------- |
| Task                  | R-129                                                                   |
| From                  | Claude Code (Claude Opus 5.5)                                           |
| Date                  | 2026-12-19                                                              |
| Checkout and baseline | `main` at `4d4a6168`; committed data; no changes to the app or its data |
| Report                | [REPORT.md](REPORT.md)                                                  |

## Outcome

Seven currencies are drafted in full: Nova Scotia's dollar and pound, Buenos Aires's paper peso, Prince Edward Island's pound, New France's livre, Suriname's card-money guilder and the
Republic of Texas's dollar. Five silver pesos are ranked below them with what each still lacks. **Nothing is to be added until the user decides.**

## Acceptance criteria

| Criterion                           | Met?   | Evidence                                                                                                     |
| ----------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------ |
| Ranked list                         | yes    | REPORT.md, "Ranked list"                                                                                     |
| At least five proposed in full      | yes    | Seven, REPORT.md §§1–7                                                                                       |
| Others found on the way             | yes    | Nova Scotia, Prince Edward Island, the Peruvian and Dominican pesos, the Peruvian libra                      |
| Searches that failed are recorded   | yes    | REPORT.md, "Searched without result"                                                                         |
| Every figure read on the page image | partly | All proposed values. Not Shortt's introduction, the 1859 statutes' `£`, or what is listed under Gaps from a text layer        |
| A symbol only from its own country  | yes    | Four proposed; Suriname, Texas and New France go without                                                     |
| S1–S5                               | partly | As above; Wikipedia alone gives Buenos Aires's first and last days and the 25 to 1 link                      |

## Proposed changes

Entries are suggestions, to be checked against the code when integrating. All the codes are free. New `cite.ts` ids are needed for NS1864, PEI1868, Casarino, Pillado, Mulhall, Escuelas, Shortt,
Wolbers and Gouge, after a check that none is there already.

1. **Currencies.** `scripts/data/older-currencies.ts`, in `OLDER`. Region `americas`.

   | Id      | Name                           | Years     | Issuer | Symbol  | Units                     | Aliases                                                                   |
   | ------- | ------------------------------ | --------- | ------ | ------- | ------------------------- | ------------------------------------------------------------------------- |
   | `X-NSC` | Nova Scotian pound             | 1787–1860 | CA     | `£`     | 20 shillings of 12 pence  | Halifax currency, Nova Scotia, pound currency                             |
   | `X-NSD` | Nova Scotian dollar            | 1860–1871 | CA     | `$`     | 100 cents                 | Nova Scotia                                                               |
   | `X-ARC` | Buenos Aires paper peso        | 1826–1881 | AR     | `$ m/c` | 8 reales                  | peso moneda corriente, peso papel, Argentina, Buenos Ayres                |
   | `X-PIC` | Prince Edward Island pound     | 1785–1871 | CA     | `£`     | 20 shillings of 12 pence  | island currency, Prince Edward Island                                     |
   | `X-CAL` | New France livre               | 1662–1717 | CA     | none    | 20 sols of 12 deniers     | monnaie du pays, money of the country, card money, monnaie de carte, Canada, Quebec |
   | `X-SRC` | Suriname guilder (card money)  | 1761–1826 | SR     | none    | 20 stuivers               | kaartengeld, Surinaamsch courant, Dutch Guiana                            |
   | `X-TXD` | Republic of Texas dollar       | 1837–1845 | US     | none    | 100 cents                 | red backs, exchequer bills, Texas                                         |

   `X-NSC`, `X-NSD`, `X-PIC`, `X-CAL` and `X-TXD` must not become their country's main currency: add them to the `local` set in `scripts/data/build-history.ts`, as `X-NFD` is. Check `X-ARC` and
   `X-SRC` too: each was the only money of its place, but a province's and a colony's.

2. **Values**, with hub GBP unless stated. Quotes are in REPORT.md.

   | Id      | Where                        | Values                                                                                                                                                    |
   | ------- | ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
   | `X-NSC` | `curation.ts`, fixed rates   | 1.11111, 1787–1833, C; 1.25, 1834–1859, B                                                                                                                 |
   | `X-NSD` | `curation.ts`, fixed rate    | 5, 1860–1870, A                                                                                                                                           |
   | `X-ARC` | `sources/ancient.ts`, anchors | 1826 5.58; 1829 33.47; 1836 36.57; 1837 40.29; 1838 55.79; 1839 92.98; 1840 154.97; 1844 61.99; 1851 92.98; 1852 86.63; 1859 99.18, all C                   |
   | `X-ARC` | `curation.ts`, fixed rate    | 122.5, 1867–1875, B                                                                                                                                       |
   | `X-PIC` | `curation.ts`, fixed rates   | 1.11111, 1785–1824, C; 1.5, 1839–1848, C; 1.5, 1849–1870, B                                                                                               |
   | `X-CAL` | as `X-HTL`, on `X-XLT`       | 4/3, 1662–1679, C; 4/3, 1680–1717, B                                                                                                                      |
   | `X-SRC` | anchors                      | 1811 48 per GBP, C. On `NLG`: 1816 1.25, C; 1821 1.82, C; 1826 3.1, B. One hub is needed, so turn the last three into GBP at the app's own rates            |
   | `X-TXD` | anchors, per USD             | 1837 1, C; 1838 1.25, C; 1839 2.667, C; 1841 7.41, C; 1842 3.33, D                                                                                         |

   `X-ARC` moved tenfold within a few years. Don't interpolate across 1829–36, 1840–44, 1844–51 or 1852–67.

3. **Links.** `scripts/data/lineage.ts`, or `successors` in the entry. Ratios are old units per new.

   | From    | To      | Date       | Ratio            | Tier | Basis                                             |
   | ------- | ------- | ---------- | ---------------- | ---- | ------------------------------------------------- |
   | `X-XSD` | `X-NSC` | 1787       | 4, informational | C    | dollar at 5 s.; as the app's link to `X-CAP`      |
   | `X-NSC` | `X-NSD` | 1860       | 0.25             | A    | NS1864 p. 320                                     |
   | `X-NSD` | `CAD`   | 1871       | 75/73            | B    | Chalmers pp. 191–192                              |
   | `X-ARC` | `ARM`   | 1881-11-04 | 25               | C    | Wikipedia; Pillado p. 47 has par at 25 in 1881    |
   | `X-PIC` | `CAD`   | 1871       | 1/3.24           | B    | Chalmers p. 197                                   |
   | `X-XLT` | `X-CAL` | 1662       | 0.75, informational | B | Shortt pp. 5, 399                                 |
   | `X-CAL` | `X-XLT` | 1717       | 4/3              | B    | Shortt p. 399, art. 3                             |
   | `X-SRC` | `NLG`   | 1827-01-01 | 3.1              | B    | Wolbers p. 626                                    |

   `X-TXD` gets none. If a link in both directions between `X-XLT` and `X-CAL` is refused as a loop, keep the second.

4. **Histories.** `scripts/data/sources/histories.ts`, quoted.
   - `X-NSD` and `X-NSC`: NS1864 p. 320, §3: "The treasury notes for twenty shillings each shall hereafter be computed at the public departments at four dollars each." And Chalmers pp. 191–192: "When Nova
     Scotia was incorporated in the Dominion of Canada, old debts were to be paid at the rate of 73 cents of the new Canadian currency for every 75 cents of Nova Scotia currency."
   - `X-ARC`: Mulhall p. 71: "The emissions of 1837-39 amounted to 24,000,000, and in November of the latter year the currency stood at $300"; and Casarino p. 78: "Las oscilaciones del cambio eran notables y escapaban a todo cálculo."
   - `X-PIC`: Chalmers p. 195: "The money of account was depreciated by the excessive issue of irredeemable Treasury notes, 5 l., 2 l., 1 l., 10 s., and 5 s. each."
   - `X-CAL`: Shortt p. 399, art. 3, as in REPORT.md §5.
   - `X-SRC`: Wolbers p. 265 and p. 625, as in REPORT.md §6, with a translation.
   - `X-TXD`: Gouge p. 229: "When first issued, in the spring of 1839, they were worth thirty-seven and a-half cents in the dollar, but in 1841 they were worth no more than twelve to fifteen cents. In the winter
     of 1841–42, they fell to ten cents, to five cents, to four, to three, to two cents in the dollar. Finally, they became worth nothing in many parts of Texas."

5. **Pictures.** `scripts/data/overrides.ts`; links and licences in REPORT.md.

   | Id      | File                                                                        | Licence       | Shape |
   | ------- | --------------------------------------------------------------------------- | ------------- | ----- |
   | `X-NSC` | `NOVA SCOTIA, VICTORIA, 1856 -HALFPENNY TOKEN b - Flickr - woody1778a.jpg`  | CC BY-SA 2.0  | coin  |
   | `X-NSD` | `NOVA SCOTIA, VICTORIA, 1861 -ONE CENT a - Flickr - woody1778a.jpg`         | CC BY-SA 2.0  | coin  |
   | `X-ARC` | `Cinco pesos moneda corriente.jpg`                                          | public domain | note  |
   | `X-PIC` | `½ Penny Speed the Plough (52777823294).jpg`                                | CC BY 2.0     | coin  |
   | `X-CAL` | `Monnaie de carte, Canada, 1714.jpg` (captioned as a later copy)            | public domain | note  |
   | `X-SRC` | `Dutch Guiana-Suriname-1 Guilder (1801) card money.jpg`                     | public domain | note  |
   | `X-TXD` | `Republic of Texas 1839 five dollar bill.jpg`                               | public domain | note  |

## Proposed golden tests

All derived from the app's rates of 2026-12-19 ([data/derive.mjs](data/derive.mjs)). Units per US dollar in the same year.

| Case               | Expected           | Tolerance | Tier |
| ------------------ | ------------------ | --------- | ---- |
| 1 `X-NSC` → `X-NSD`, 1860 | 4           | exact     | A    |
| 1 GBP → `X-NSD`, 1865 | 5               | exact     | A    |
| 75 `X-NSD` → `CAD` by the link, 1871 | 73 | exact  | B    |
| 1 GBP → `X-PIC`, 1850 | 1.5             | exact     | B    |
| 1 GBP → `X-ARC`, 1840 | 154.97          | 0.5%      | C    |
| 1 USD → `X-ARC`, 1870 | 21.94           | 0.5%      | B    |
| 4 `X-CAL` → `X-XLT`, 1700 | 3           | exact     | B    |
| 310 `X-SRC` → `NLG` by the link, 1827 | 100 | exact | B    |
| 1 USD → `X-TXD`, 1839 | 2.667           | 0.5%      | C    |

## Quantitative impact

Seven new series and eight links; no present value changes. Not built, so not measured. The risk is in the country defaults: Canada has one main currency before 1858 (`X-CAP`) and must keep it. Building with the entries and
comparing `economies` before and after would settle it.

## Decisions needed

1. **Which to add.** Recommended: all seven. If fewer, take them in the order of the ranked list.
2. **Codes.** Recommended: those above. `X-PIC` avoids `PE`, which is Peru's ISO code; the rule for colonies would give `X-PEC`. `X-CAL` and `X-SRC` follow the rule of country code and letter.
3. **New France after 1717.** Recommended: end it in 1717. The other choice is to go on to 1763 at par with France's livre, with the collapse of the cards as an event.
4. **Suriname before 1811.** Recommended: no value. The other choice is par with the Dutch guilder from 1761, tier D, with Kelly's 20% against it.
5. **The silver pesos of Peru, Central America and Colombia.** Recommended: a separate task, since the three share one question, what stood between the Spanish dollar and the later national units.

## Documents to update

On adding: BACKLOG.md (R-129), INDEX.md, `m0-data-sources.md` (the new sources and a dated pass), `scripts/pictures/README.md`, and the note in R-030 that proposes a Buenos Aires peso for 1826–81.

## Not checked

- Agote's exchange table for 1873–83 (_Informe_, 1881, pp. 336–344), which would fill 1876–81 for `X-ARC`, and any source for 1853–58 and 1860–66.
- The day Nova Scotia's dollar ended, and the statute behind 73 to 75 cents.
- The years when New France's premium was an eighth or a quarter, 1664–80.
- A Texan or Surinamese page showing `$` or `ƒ`; the copyright status of Shortt (1925).
- No builder, test or app run was made: nothing in the app changed.

## Follow-up tasks

- The silver pesos of Peru (1822–63), Central America (1824 on) and Colombia (1819–37): their legal weights, and their links to the sol and the later pesos.
- The Curaçao piece of eight and the Dominican peso (1844–1905): dates, and rates for the paper of the 1860s and 1890s.

## Review (filled in by Claude Code)

**Integrated 2026-12-19,** all seven, as the user decided. Departures from the proposal:

- **Code:** Prince Edward Island's pound is `X-PEC`, not `X-PIC`, at the user's suggestion: the rule for the colonies' pounds. The tables above keep the old code.
- **New France's livre** doesn't end in 1717. The user asked that it end when it stopped being used. It is at par with France's livre in 1718–59, then six to the Spanish dollar from 1 January 1765, by the
  ordinance of 14 September 1764 (Chalmers p. 178). McCullough (1983, p. 86) has livres "in some accounts into the 1840s", so it ends in 1840, the last year that surely covers. 1760–64 have no
  value: the French paper was worthless or nearly so. It is tied to the Canadian pound at 24 livres, for reading only.
- **Suriname before 1811** has values after all. The proposal left them out because Wolbers's "par for a time" and Kelly's 20% disagree. It had missed Wolbers p. 483: the Spanish dollar "formerly never" cost
  more than 55 stuivers in cards. That gives 2.75 guilders to the dollar for 1761–91, at D since no year is given. In 1799 the same rate was fixed under British protection (p. 490), at C.
  55 stuivers is 7 to 8% above the Dutch price of the dollar, between the two statements (derived).
- **Texas** now joins the US dollar. Gouge prints the customs' values of exchequer bills: 60 cents at Galveston in late 1843, 75½ on average to July 1844, 89 from August 1844 to October 1845 (pp. 279–280). On
  13 May 1846 the state took them for taxes beside US coin (p. 286): one to one, B. So the Texas dollar ends in 1846. The older notes were settled from 1848 at par, 50 cents or 25 cents (pp. 191–192).
- **Nova Scotia's pound** starts in 1750, by Wikipedia; its values start in 1789, with the pound's rate to the dollar. McCullough (p. 89) confirms the par of £125, complete in 1837.
- **Links for reading only:** New France to the Canadian pound, Suriname to the Dutch guilder and Texas to the US dollar, since each newer money is the older of the two.
- **Where the values are:** all in `FX_PEGS`, one year at a time for Buenos Aires, so that nothing is filled in between; the years before the US dollar in `sources/ancient.ts`.
- **Still open:** as "Not checked" above, but for the rates, below. The silver pesos of Peru, Central America and Colombia are [R-136](../../BACKLOG.md#r-136).

**The missing years, 2026-12-19,** at the user's request. All read from page images.

- **Buenos Aires:** Agote's _Informe del Presidente del Crédito Público Nacional_, book 4 (1887, archive.org `informedelpresi02nacigoog`), pp. 378–379, has the onza's price by month and year for
  1826–63, and the gold peso's for 1863–67 and 1876–80; p. 380 has each day of 1881. It replaces the single quotations used before, some of which were year-ends or peaks: 1840 is 374, not 500.
  Every yearly mean was checked against its months. The printed 353⅓ for 1841 doesn't fit (308), nor do 30 for 1826 (28.9) and 24.35 for 1866 (25.06).
- **A mistake corrected:** the first version had 1.04 to the dollar for 1879 and 1880. That is Clio Infra's gold peso. It is now excluded.
- **Prince Edward Island:** read in McCullough (1984) and Graham (1988) on archive.org, on loan to the user. Both follow the provincial treasurer's evidence to the currency commission of 1847.
  - 1825–26: 1.156 (D), the middle of MacGregor's range (1833, vol. 1, p. 545), "always one tenth, and sometimes one sixth, less in value than British sterling".
  - 1827 and 1829–32: 1.32, **derived** as 5s 6d ÷ 4s 2d. The dollar "rose to 5s. 6d. currency in 1826 or 1827" (McCullough 1984, p. 192). Graham's table (p. 14) has the dollar at 4s 2d sterling.
  - 1828: 1.333, **derived** as 10/9 × 1.2. "Bills of exchange on England brought a 20% premium" (McCullough 1984, p. 191).
  - 1833: 1.325, from Lewellin (1833, p. 26), the sovereign at 26 to 27 shillings. McCullough (1984, p. 193) has the dollar at 6s from 1833, which would give 1.44.
  - 1834: 1.44, **derived** as 6s ÷ 4s 2d. "In 1833 or 1834 the dollar was again raised, to 6s currency" (Graham, p. 13).
  - 1835: 1.45, from McCullough (1983, p. 90), £140–50. Graham's table (p. 14) has £150 for a bill in October 1835, but says its rates "may represent some exceptional cases" (p. 13).
  - 1836–43: 1.444, **derived** as 10/9 × 1.3, from bills at "about a 30% premium" (McCullough 1984, p. 193). 1844–48: 1.5, the sovereign at 30 shillings (Graham, p. 14).
  - **Against it:** the Blue Books kept the dollar at 5s to at least 1835. McCullough takes that as the customary par, and 5s 6d as "the market exchange rate" (p. 192). A petition of 1829 asked for the
    sovereign at 22s 6d (Graham, p. 13). So these years are C.
  - Baldwin (_Acadiensis_) says the currency "was devalued at 38½ per cent" between 1829 and 1836, which can be read two ways, so it isn't used.
- **Suriname:** Wolbers pp. 555 (f 24, petition of March 1807), 566 (about f 40, October 1812) and 564 (f 25, letters to July 1813); Lans (1842, p. 178), 20% fourteen years before 1828; the colony's
  tariff of 9 December 1824 (_Gouvernements-Bladen_, p. 1092), 200%. The decree of 20 December 1826 (p. 273) confirms 210%.
- **Texas, 1840:** the auditor and comptroller's scale (Gouge p. 269): 25, 20 and 16⅔ cents, about 19 for the year.
- **New France, 1760–64:** Burton's placard for Trois-Rivières, October 1760 (_Règne militaire en Canada_, p. 154), has the dollar at six livres.
- **Suriname, second pass:**
  - 1816–23 and 1825: van Stipriaan, _Surinaams contrast_ (1993), appendix 6, p. 441 (archive.org `oapen-20.500.12657-34669`): 158, 175, 173, 185, 200, 250, 260, 280 and 301 to 100 Dutch guilders (B).
    The _Surinaamsche Almanak_ for 1827, p. 147 (dbnl.org), has 32 dated rates for 1816–27. Their yearly means (**derived**) are 158, 175, 172½, 185, 200, 250, 300 (1824) and 305 (1825). _Beyträge zur Kenntniß …
    der Kolonie Suriname_ (1823), p. 65, has 260 "im Laufe 1822".
  - These replace two of Wolbers's. His 25% at the handover of February 1816 was 45% on 1 March by the almanac. His 182 for 1821 was 250 in June.
  - 1824 stays at the government's 300; van Stipriaan has 308.
  - 1800–02: 12.6 to the pound, **derived** as 12 × 1.05. W. H. Eyma, a councillor, wrote in December 1802: "De wisselkoers was aanstonds ƒ 12— met 5 pc Agio en in Amsterdam circa ƒ 10—10", a loss of "meer dan
    ƒ 2" a pound (_West-Indische Gids_, 1941, p. 382). 12.60 less 10.50 is 2.10, so the reading holds. Teenstra (1835, vol. 1, p. 66) has the Spanish dollar at 2½ guilders and 2½% in 1800, about 8% less.
  - 1792–98: 1.2 (D), van Stipriaan's one figure for 1750–99. Friderici's report has coin 30% dearer than the cards by about 1798.
- **1806** was added later the same day: 24 to the pound (D). Fabius's article "Muntwezen" in the _Encyclopaedie van Nederlandsch West-Indië_ (1914–17, p. 486, on DBNL) says "In 1806 moest voor een pond sterling reeds ƒ24.- papier gegeven worden". His
  only source is Wolbers p. 555, our source for 1807, so this is not a second witness: only the year is his. Two publications of 1957 (_Schakels_ and _Economische voorlichting Suriname_, seen as search extracts) repeat his figures.
  He also puts the fall to 25 in 1814. Wolbers (p. 564) gives it no year, and his letters are of October 1812 and July 1813, so 25 stays in 1813. Our 1814 figure (Lans, 20% on Dutch money, D) is about half of that, so 1814 is uncertain.
- **Still without a value:** Suriname in 1803–05, 1808–10 and 1815. Van Stipriaan says the rate for 1800–09 "niet bekend is". Nothing in the _West-Indische Gids_, volumes 1–41, Sack (1810, 1821), Kunitz (1805), Teenstra (1835),
  _Suriname in deszelfs tegenwoordigen toestand_ (1823) or the Gouvernementsblad of 1816. The _Surinaamsche Courant_ on dloc.com (`AA00098218`) was read by eye on 2026-12-19 and gives no rate. The English column of dLOC's issues 2–100 (1 January to 30 December 1808) was read, with the supplements; issue 1 did not load. In a few January and February scans the edge of that column was cut off. The scans hold nothing for 1809–10 (issue 100 is 30 December 1808, issue 101 is 1 January 1811) or for 1815 (issue 428 is 30 December 1814, issue 429 is 2 January 1816).
  The British commissary and Ordnance Office asked for cash against sterling bills all through 1808 (for example £3,000 on 24 February, £2,000 on 1 June and 29 September, £700 on 26 November), but always by sealed tender, and no accepted price was printed. A Barbados oat contract of 29 February 1808 takes the dollar at 4s 8d sterling, without a guilder price. Unread leads: the commissary's and Ordnance accounts in the British archives, and Einaar's thesis on the British interregnum, 1804–1816 (1934), not found online (Internet Archive, Delpher, Google Books).

**Oceania revisited, 2026-12-19,** at the user's request. Quotations were read from page images, but for the BIS's, from its text layer.

- **Fijian pound, filled and corrected.** Source: Knapman, _Fiji's economic history, 1874–1939_ (ANU, 1987, open access).
  - 1930: equal to the Australian pound (C). It "depreciated with the Australian pound throughout 1930" (p. 109). The app had par with sterling.
  - 1931–32: £F111 to £100 sterling (B). "For two years, the Fiji exchange rate stayed at £F111:£stg100" (p. 103). It was 125 from 14 January 1931 and settled at 111 after 29 January (pp. 109, 111).
  - 1933: 1.136 (C), **derived** by days: (298 × 1.11 + 67 × 1.25) ÷ 365. 125 was announced on 20 January (p. 114) and 111 fixed on 28 March (p. 116). The banks followed by 19 April, so the mean may be slightly low.
  - 1934–66: 1.11, not Wikipedia's £1 2s 3d (1.1125). It "would last for thirty-four years" (p. 119). The IMF's 0.396429 to the dollar for 1950–67 is 1.11 ÷ 2.80 (derived).
- **New Hebrides franc, 1941–45, filled** (C). Sources: the BIS's annual reports. 176.625 to the pound was fixed for French Oceania in March 1941 (report for 1940–41, p. 40) and kept in "New Caledonia and other South Sea
  possessions" after February 1943 (1943–44, p. 32). The agreement of February 1944 made it 200 (p. 270). C, because the New Hebrides are not named; their notes were New Caledonia's, overprinted.
  January 1944 is not weighted. It meets the CFP franc of December 1945, which "conserva sa parité antérieure vis-à-vis du dollar", 49.6 (IEOM, _Le franc CFP_, 2014, chapter 1).
- **Against our Réunion event:** `X-REF` falls to 200 on 3 February 1943 by the Africa handbook, "Anglo-Free French agreement of 2 February 1943". The BIS puts that agreement in February 1944 for the Free French territories, and gives 1943 only for
  North and West Africa. It lists Madagascar but doesn't name Réunion. Not changed here.
- **Tonga, 1931–36:** 1936 is filled at 1.25 to the pound sterling, C. Read 2026-12-19: C. C. Little, _The Tongan Board of Commissioners of Currency (1935–1989)_ (Studies in Applied Economics 89, 2017), saved through Chrome from Johns Hopkins's library.
  - After the Treasury Notes Act of 1935, "the Commissioners of Currency decided to fix the Tongan pound to the Australian pound" (p. 3, from Tonga's annual report for 1935, p. 22). "It took 1.25 Australian pounds to buy a pound sterling." Their terms for changing
    money are in the government gazette of 2 February 1936 (p. 4). So all or nearly all of 1936 was at 1.25.
  - Little thinks it "possible" that the pound "in practice followed the Australian pound" from 1929 (p. 3). That supports the D for 1931–35.
  - The National Reserve Bank of Tonga: "Tongan pound was devalued to 1.25 Tonga pounds = 1 pound sterling", under 1936, without a month.
  - _The Dominions Office and Colonial Office List_ for 1939, p. 516 (page image, nla.obj-831729787): "The Treasury Notes Act, 1935, adopts the exchange standard system based on Australian currency." So the basis changed before the rate.
  - 1931–35 stays at par but goes from C to D. The par was nominal: _Pacific Islands Monthly_, 26 August 1932, p. 6 (nla.obj-311004145), says the Treasury paid its notes in Australian shillings, 20 of them "worth only 16½ shillings in New Zealand, and
    14 shillings in Britain". The issue of 25 January 1933, p. 9, says British, Australian and New Zealand money "remained at the same value for a surprisingly long time", and that silver imports were limited from 7 December 1932.
  - Still open: the day in 1935, which would settle 1935 itself. It should be in Tonga's annual report for 1935, p. 22, or the gazette. No scan was found. Papers Past (New Zealand) stops readers with a bot check, so it was left alone.
- **Samoa:** it issued no money of its own before 1914. The consular board's customs tariff of 1890 took the pound at $4.86, 20 marks at $4.76 and 7 Chilean dollars at 5 US dollars (_Foreign Relations of the United States_, 1894, appendix I).
  Nothing to add.
- **Tahiti:** Chile's peso was the usual coin, at about a US dollar until about 1885; then it fell fast and gave way to the franc, at 4.20 francs in a sale of 1889 (_Journal of Pacific History_ 40:2, 2005, search extract only, unverified).
  _L'Océanie française_ has the merchants fixing it at 3.50 francs (search extract; Gallica refuses scripts). It was Chile's coin, not a currency of Tahiti's own.
- **Japan's Oceania pound, 1942–45:** no rate found. Collectors' lists say only that it was tied to the yen. It can't be valued yet.

### New South Wales currency

Integrated 2026-12-19 as the user decided ("Add it"), as `X-AUC`. Departures from the proposal below:

- **Years 1800–1829,** not 1830. It starts with King's table of coins of 19 November 1800 (Chalmers, p. 243), which is the first date known, not a beginning (`data-starts.ts`). It ends on 15 August 1829, when the government stopped taking foreign coin
  (Butlin, p. 164). The link to sterling is 60/52, C: no law converted it.
- **1809 added:** 1.25, D. "In 1809 a shopkeeper gave 4s. in the pound discount to those who would pay “sterling”" (p. 72).
- **The coins are not a plain 5s and 15d.** The proclamation of 1 July 1813 rated both in sterling (Chalmers, pp. 244–245). Their worth in currency for 1813–15 is therefore **derived**: 0.25 and 0.0625 of a pound, times the year's rate (C).
  From the end of 1822 they passed for three-quarters and a quarter of a Spanish dollar (p. 247), which is 3s 9d and 1s 3d of currency at 5s to the dollar (B).
- **Prices:** Australia's index from 1818, marked as standing in (`economyProxy`). Whether its early years are in currency or sterling is still not known; the two differ by about 15 to 25 per cent.

The proposal, as written. Source: S. J. Butlin, _Foundations of the Australian Monetary System 1788–1851_ (1953; University of Sydney Library's e-text of the 1968 printing, whose own page numbers are used here). The site allows
no commercial use, so it is cited for facts with short quotes.

- **What it was:** the colony reckoned in two pounds. "Sterling" was Treasury bills and what could be changed for them. "Currency" was private notes, copper and, from the 1820s, dollars at 5s. "The pound “currency” was the pound Australian"
  (p. 100). The app has nothing for Australia before 1825.
- **Suggested entry:** `X-AUC`, "New South Wales currency", £, 20 shillings of 12 pence, issuer AU, about 1800–1830. It ends by giving way to sterling (`X-GBP-AU`). In late 1829 the dollar fell, and currency reckoning "declined rapidly" (p. 165).
- **Values,** in currency pounds to the pound sterling. The yearly means are **derived**:

| Years   | Value  | From                                                                                                                         | Tier |
| ------- | ------ | ---------------------------------------------------------------------------------------------------------------------------- | ---- |
| 1811    | 1.20   | the Sydney Hospital contractors' rates, 20% premium on sterling in September and December only (p. 100)                        | C    |
| 1812    | 1.3375 | the same, by quarters: 20, 25, 40, 50                                                                                        | C    |
| 1813    | 1.4375 | 50, 50, 50, 25                                                                                                               | C    |
| 1814    | 1.25   | 25 in each quarter                                                                                                           | C    |
| 1815    | 1.4375 | 25, 50, 50, 50                                                                                                               | C    |
| 1823    | 1.25   | May only, 25% (p. 179, from Chalmers p. 247)                                                                                 | D    |
| 1824    | 1.150  | premiums on London: July 15¾, October 14⅜, November 15 (p. 179)                                                            | C    |
| 1825    | 1.146  | March 14, April 13⅔, July 13⅓, October 14¾, November 17⅓ (p. 179)                                                        | C    |
| 1826–28 | 1.1538 | the dollar at 5s currency and 4s 4d sterling: "a premium of 15.38 per cent" (p. 179); the government took it so to August 1829 | B    |

- **No value:** before 1811 (Bligh speaks of 25 to 40%, p. 73, without a year); 1816, when the premium rose "throughout"; 1817–21; 1822, when it went from 2½% in June to 8–10% in November; and 1829, when the dollar fell in the last months.
- **Prices:** Clio Infra's for Australia start in 1818. They would serve from then (`economy: 'AU'`), but whether they are in currency or sterling has to be checked first.
- **For:** well sourced and local. It gives Australia seven more years and shows what wages and shop prices were quoted in. **Against:** it was notes of many issuers at different discounts, and Butlin warns that his rates "are not _the_ rate of
  exchange but the average rates at which the contractors made their payments" (p. 100).
